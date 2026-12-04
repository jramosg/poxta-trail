#!/usr/bin/env python3
"""Validate a Poxta Trail archive and activate static releases."""

import argparse
import fcntl
import gzip
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import sys
import tarfile
import tempfile

MAX_ARCHIVE_BYTES = 64 * 1024 * 1024
MAX_MEMBERS = 4096
RELEASE_ID = r"[0-9a-f]{40}-[1-9][0-9]*-[1-9][0-9]*"
PATH_PART = re.compile(r"[A-Za-z0-9_][A-Za-z0-9_.-]*")
REQUIRED_FILES = {
    "index.html",
    "404.html",
    "favicon.svg",
    "track/poxta-trail.gpx",
}
STATIC_EXTENSIONS = {
    ".html", ".css", ".js", ".json", ".svg", ".png", ".webp", ".avif",
    ".jpg", ".jpeg", ".ico", ".woff", ".woff2", ".gpx",
}


def copy_bounded(source, target):
    total = 0
    while chunk := source.read(1024 * 1024):
        total += len(chunk)
        if total > MAX_ARCHIVE_BYTES:
            raise ValueError("archive exceeds the 64 MiB limit")
        target.write(chunk)
    target.seek(0)


def extract(source, directory):
    # Bound the compressed upload and the expanded tar before parsing headers.
    with tempfile.TemporaryFile() as compressed, tempfile.TemporaryFile() as raw:
        copy_bounded(source, compressed)
        with gzip.GzipFile(fileobj=compressed) as archive:
            copy_bounded(archive, raw)

        seen = set()
        with tarfile.open(fileobj=raw, mode="r:") as archive:
            for index, member in enumerate(archive):
                if index >= MAX_MEMBERS:
                    raise ValueError("too many archive entries")
                name = member.name.removeprefix("./")
                if name == "." and member.isdir():
                    continue
                path = PurePosixPath(name)
                if (not path.parts or
                        not all(PATH_PART.fullmatch(part)
                                for part in name.split("/")) or path in seen):
                    raise ValueError(f"invalid or duplicate path: {member.name!r}")
                seen.add(path)
                output = directory / path
                if member.isdir():
                    output.mkdir(parents=True, exist_ok=True)
                elif (member.isfile() and member.sparse is None and
                      path.suffix in STATIC_EXTENSIONS):
                    output.parent.mkdir(parents=True, exist_ok=True)
                    with archive.extractfile(member) as content, output.open("xb") as file:
                        shutil.copyfileobj(content, file)
                else:
                    raise ValueError(f"unsupported archive entry: {member.name!r}")

    for name in sorted(REQUIRED_FILES):
        file = directory / name
        if not file.is_file() or file.stat().st_size == 0:
            raise ValueError(f"missing or empty file: {name}")
    if not any((directory / "_astro").glob("*.webp")):
        raise ValueError("missing Astro-generated WebP assets")


def activate(root, release):
    # The temporary symlink lives on the same filesystem as current.
    with tempfile.TemporaryDirectory(prefix=".switch-", dir=root) as temporary:
        link = Path(temporary) / "current"
        link.symlink_to(Path("releases") / release, target_is_directory=True)
        os.replace(link, root / "current")
    print(f"Active release: {release}")


def receive(root):
    request = os.environ.get("SSH_ORIGINAL_COMMAND", "")
    match = re.fullmatch(rf"deploy poxta-trail ({RELEASE_ID})", request)
    if not match:
        raise ValueError("expected: deploy poxta-trail <release-id>")
    release = match[1]
    releases = root / "releases"
    with tempfile.TemporaryDirectory(prefix=".incoming-", dir=releases) as temporary:
        stage = Path(temporary) / "site"
        stage.mkdir()
        extract(sys.stdin.buffer, stage)
        with (root / ".publish.lock").open("a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            destination = releases / release
            if destination.exists() or destination.is_symlink():
                raise ValueError("release already exists")
            stage.rename(destination)
            activate(root, release)


def rollback(root, release):
    if not re.fullmatch(RELEASE_ID, release):
        raise ValueError("invalid release ID")
    with (root / ".publish.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        target = root / "releases" / release
        if target.is_symlink() or not (target / "index.html").is_file():
            raise ValueError("release not found")
        activate(root, release)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path("/var/www/poxta-trail"))
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("validate")
    commands.add_parser("receive")
    commands.add_parser("rollback").add_argument("release")
    args = parser.parse_args()
    # Service account owns the publish tree. Nginx needs read/traverse only.
    os.umask(0o022)
    try:
        if args.command == "validate":
            with tempfile.TemporaryDirectory() as temporary:
                extract(sys.stdin.buffer, Path(temporary))
        elif args.command == "receive":
            receive(args.root)
        else:
            rollback(args.root, args.release)
    except (OSError, ValueError, EOFError, tarfile.TarError) as error:
        parser.exit(1, f"Static release: {error}\n")


if __name__ == "__main__":
    main()
