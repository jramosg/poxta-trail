# Static deployment to the VPS

GitHub Actions builds Astro inside Docker and exports the contents of
`dist/`. The production job sends the checked archive to a restricted SSH
receiver. The VPS's main Nginx serves `/var/www/poxta-trail/current` directly.
Docker, Node.js, and build tools are only used in CI or local verification.

## Prepare the release directory and SSH receiver

Use a dedicated Linux account. Replace `DEPLOY_ACCOUNT` with its local name.
The directory layout is:

```text
/var/www/poxta-trail/
  current -> releases/<commit>-<run-id>-<attempt>
  releases/
    <commit>-<run-id>-<attempt>/
```

Keep any existing site files and vhost config as a migration backup. Schedule
the Nginx root change and the first publish together if this hostname is already
live. The new root will serve a custom 404 once the first release is active.

Run these commands as a VPS administrator, with the reviewed files from this
repository available locally on the VPS:

```sh
deploy_user='DEPLOY_ACCOUNT'
site_root='/var/www/poxta-trail'

sudo install -d -o root -g root -m 0755 /var/empty/poxta-trail
sudo useradd --system --no-create-home --home-dir /var/empty/poxta-trail \
  --shell /bin/sh "$deploy_user"
sudo install -d -o "$deploy_user" -m 0755 "$site_root" "$site_root/releases"
sudo install -d -o root -g root -m 0755 /usr/local/libexec /etc/ssh/authorized_keys
sudo install -o root -g root -m 0755 deploy/static-release.py \
  /usr/local/libexec/poxta-trail-static-release
```

Use Python 3.9 or later. Give the deployment account ownership of the release
tree and keep it out of sudo groups. Nginx only needs to read and traverse this
tree. Keep the receiver and SSH configuration root-owned.

Generate a separate Ed25519 key pair on a trusted administration machine. GitHub
Actions uses the private key without an interactive passphrase. Keep it out of
the repository and terminal output.

```sh
ssh-keygen -t ed25519 -N '' -f ~/.ssh/poxta-trail-actions -C poxta-trail-actions
sudoedit "/etc/ssh/authorized_keys/$deploy_user"
sudo chown root:root "/etc/ssh/authorized_keys/$deploy_user"
sudo chmod 644 "/etc/ssh/authorized_keys/$deploy_user"
```

Put one line in the root-owned authorized keys file, replacing the placeholder
with the public key's base64 field:

```text
restrict ssh-ed25519 DEPLOY_PUBLIC_KEY_BASE64 poxta-trail-actions
```

Add the following to the effective OpenSSH server configuration. Place it after
global options and use the actual account name. Keep the administrative session
open while testing the new configuration.

```sshconfig
Match User DEPLOY_ACCOUNT
    AuthenticationMethods publickey
    AuthorizedKeysFile /etc/ssh/authorized_keys/%u
    AuthorizedKeysCommand none
    PasswordAuthentication no
    KbdInteractiveAuthentication no
    DisableForwarding yes
    PermitTTY no
    ForceCommand /usr/bin/python3 -I /usr/local/libexec/poxta-trail-static-release receive
```

Check the system's config include order for existing `Match` blocks.
Run `sudo sshd -t`, then reload the SSH service using its systemd unit name
(`ssh` or `sshd`, depending on the distribution). Test with the dedicated key
from the administration machine. A plain session or a command such as `id`
must return the receiver's usage error. The receiver accepts only
`deploy poxta-trail <commit>-<run-id>-<attempt>` with a gzip-compressed tar on
stdin. It validates the archive in staging before atomically replacing
`current` under a lock. Existing releases stay available for rollback.
If SSH rejects the key before invoking the receiver, check the service log for
account or PAM restrictions and keep authentication restricted to public keys.

## Configure the main Nginx

Install the shared configuration included by the local smoke-test image:

```sh
sudo install -o root -g root -m 0644 deploy/nginx-static.inc \
  /etc/nginx/poxta-trail-static.inc
```

Use [the virtual host template](nginx-vps.conf.example) or update the existing
HTTPS virtual host. Replace `SITE_HOSTNAME` with the public hostname. Set
`root /var/www/poxta-trail/current;` in the serving block and add the shared
include. Remove any proxy or duplicate location blocks for the same site.
Keep the existing certificate configuration and HTTP-to-HTTPS redirect where
applicable. If the host enforces symlink restrictions, ensure this root can
follow the release link. Use a separate port 80 redirect or ACME block if your
TLS setup needs one.

Point the hostname's DNS records at the VPS. Add an AAAA record only if IPv6
is configured and reachable. Issue or renew a certificate with the VPS's
existing TLS tooling and check that HTTPS works for the public hostname.
Run `sudo nginx -t` and `sudo systemctl reload nginx`. Nginx needs a reload
when its configuration changes. Publishing or rolling back only changes the
release symlink.

## Configure GitHub and publish

In **Settings → Environments → production**, choose **Selected branches and
tags** and add `main` as a branch rule. Keep the `main` ruleset active and
configure a required reviewer if the repository uses deploy approval.
Set the environment **variable** `SITE_URL` to the public HTTPS origin,
for example `https://pre-poxta.example.com`, without a trailing slash.
Use the same hostname in DNS, the Nginx `server_name`, and the TLS certificate.
Put these values in the environment's **secrets**:

| Secret            | Value                                                                         |
| ----------------- | ----------------------------------------------------------------------------- |
| `DEPLOY_SSH_KEY`  | Full dedicated private key, including header and footer                       |
| `VPS_HOST`        | SSH hostname or IPv4 address, using port 22                                   |
| `VPS_USER`        | Dedicated deployment account                                                  |
| `VPS_KNOWN_HOSTS` | Verified OpenSSH entry, such as `SSH_HOST ssh-ed25519 HOST_PUBLIC_KEY_BASE64` |

For `VPS_KNOWN_HOSTS`, obtain the host public key from a trusted VPS console.
Verify its fingerprint with
`sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` and use the exact
`VPS_HOST` label in the entry. If you collect the entry with `ssh-keyscan`,
compare it against that trusted fingerprint before saving it. Remove the old
`VPS_KNOWN_HOSTS` variable and `DEPLOY_TO_VPS` variable if previously configured.

Pushes to `main` deploy automatically; to redeploy, open
**Actions → CI → Run workflow** and select `main`. Pull requests, merge queues
and other branches run validation only and never reach the `production`
environment or its secrets. Add required reviewers or a `main`-only branch
policy to the `production` environment for a manual gate. The production job waits
for both checks, verifies the archive checksum and that the run still matches
the tip of `main`, then publishes over SSH. It fetches the HTTPS homepage with
a release-specific query string and compares it with the archived page.
After a successful migration, retire the former deployment entry and key for
this site in the VPS's previous deployment system.

[GitHub environment protection rules](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)

After the first release, verify the site from your administration machine:

```sh
site='https://SITE_HOSTNAME'
curl -fsSI "$site/"
curl -fsSLo /dev/null "$site/track/poxta-trail.gpx"
curl -sS -o /dev/null -w '%{http_code}\n' "$site/this-page-does-not-exist"
```

Expect HTTP 200 for the homepage and GPX and HTTP 404 for the missing page.
Check that a hashed `/_astro/` asset gets the immutable cache header and
that the custom 404 page has a `no-store` cache header.

## Roll back

Before a release, record the output of
`readlink /var/www/poxta-trail/current`. If a health check fails after the
receiver activates a release, run the following from the VPS administrator's
session. Use the previous ID, without the `releases/` prefix.

```sh
sudo -u DEPLOY_ACCOUNT /usr/bin/python3 -I \
  /usr/local/libexec/poxta-trail-static-release rollback PREVIOUS_RELEASE_ID
readlink /var/www/poxta-trail/current
```

Repeat the HTTP checks. For the first release, restore the saved vhost if
there is no previous release yet. Remove old inactive release directories
during maintenance when no publish is running. Keep the releases you want
to be able to restore.

## Reproduce the build locally

Use a fresh output directory so an earlier export can't leave stale files:

```sh
release=$(mktemp -d)
docker buildx build --target static --output "type=local,dest=$release/dist" .
COPYFILE_DISABLE=1 tar --format=ustar -czf "$release/poxta-trail.tar.gz" \
  -C "$release/dist" .
python3 deploy/static-release.py validate < "$release/poxta-trail.tar.gz"
docker build -t poxta-trail:check .
bash scripts/smoke-docker.sh poxta-trail:check "$release/dist"
```
