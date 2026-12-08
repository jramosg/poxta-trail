export type Lang = 'eu' | 'es';

export const translations = {
  eu: {
    metaTitle:
      'Poxta Trail · Urnietako Mendi Lasterketa Herrikoia · Martxoak 20',
    metaDesc:
      'Poxta Trail 2027 Urnietan (Gipuzkoa). 7.9 km eta +318 m-ko mendi lasterketa herrikoia Besabitik Xoxokara, Onddi (543 m) eta Muliskotik barrena. Dortsalak agortuta. Strava #42525936 segmentua.',
    skipToContent: 'Joan eduki nagusira',
    navMenu: 'Menua',
    navCloseMenu: 'Itxi menua',
    theme: {
      label: 'Itxura',
      system: 'Sistema',
      light: 'Argia',
      dark: 'Iluna',
    },
    navRoute: 'Ibilbidea',
    navStrava: 'Strava',
    navInfo: 'Fitxa',
    navAccess: 'Nola Iritsi',
    navRules: 'Araudia',
    navCalendar: 'Egutegia',
    registrationSoldOut: 'Dortsalak agortuta',

    heroSubtitle:
      'Besabitik Xoxokara, Onddiko gailurretik eta Muliskoko harri zaharretatik barrena.',
    heroDateValue: '2027ko Martxoak 20 · Larunbata',
    heroCountdownTitle: 'LASTERKETARAKO ATZERAKO KONTAKETA',
    heroDays: 'EGUN',
    heroHours: 'ORDU',
    heroMins: 'MIN',
    heroSecs: 'SEG',
    heroCtaCalendar: 'Gehitu Egutegira',
    heroCtaRoute: 'Ikusi Ibilbidea',
    raceSummary: {
      title: 'Lasterketaren laburpena',
      distance: 'Distantzia',
      elevationGain: 'Desnibel positiboa',
      highestPoint: 'Kota maximoa',
      capacity: 'Dortsal kopurua',
    },
    heroPreview: {
      title: 'Probatu azaleko argazkiak',
      hint: 'Aldatu leihoaren zabalera bi formatuak ikusteko.',
      desktop: 'Ordenagailua',
      mobile: 'Mugikorra',
      topography: 'Hondo topografikoa',
      close: 'Itxi aurrebista',
    },

    tapeItems: [
      'POXTA TRAIL',
      'URNIETA',
      'MARTXOAK 20',
      'BESABI → ONDDI 543M → MULISKO → XOXOKA',
      '7.9 KM · +318 M',
      '350 DORTSAL · 15€',
    ],

    routeKicker: '01 · KARTOGRAFIA ETA PROFILA',
    routeTitle: 'BESABI → ONDDI → MULISKO → XOXOKA',
    routeLead:
      '201 puntuko GPX track ofiziala mapa errealean. Sakatu perfil altimetrikoan edo mugarrien gainean korrikalariaren kokapena eta malda zuzenean ikusteko.',
    routeTabSat: 'Satelitea',
    routeTabTopo: 'Topografikoa',
    routeTabWikiloc: 'Wikiloc Irudia',
    routePlay: 'Simulatu Ibilbidea',
    routePause: 'Gelditu',
    routeReset: 'Zentratu',
    routeDownloadGpx: 'Deskargatu GPX',
    routeWikilocBtn: 'Ikusi Wikiloc-en',
    routeStravaBtn: 'Ikusi ibilbidea Stravan',
    routeScrubHint: 'Mugitu saguarekin edo hatzarekin profilaren gainean',
    routeKmLabel: 'Distantzia',
    routeEleLabel: 'Altuera',
    routeGradeLabel: 'Malda',
    routeStatsDiffLabel: 'Zailtasuna',
    routeStatsDiffVal: 'Ertaina · TrailRank 24',
    routeStatsTypeLabel: 'Mota',
    routeStatsTypeVal: 'Ibilbide bakarra (One Way)',
    routeStatsLossLabel: 'Desnibel -',
    routeShowOnMap: 'Ikusi mapan',
    onddiPhotos: {
      adarra: {
        caption: 'Adarra mendia',
        alt: 'Adarrako gailur harritsua, pinudia eta belardia aurrean.',
      },
      donostia: {
        caption: 'Donostia eta Santa Klara',
        alt: 'Kanpaidun mendiko buzoia, Donostia, Santa Klara uhartea eta itsasoa atzean.',
      },
    },

    waypoints: {
      besabi: {
        title: 'Besabi · Irteera',
        tag: 'KM 0.0 · 296 M',
        desc: 'Irteera puntua Besabi aparkaleku eta jatetxe inguruan. Beroketa egin ondoren, Pardiola errekako basorantz abiatzen da lasterketa.',
      },
      pardiola: {
        title: 'Pardiola Erreka',
        tag: 'KM 0.95 · 312 M',
        desc: 'Lehen bidezidor itxia eta pago arteko giro hezea, Onddiko magalera igotzen hasi aurretik.',
      },
      onddi: {
        title: 'Onddi · Zorrozarri',
        tag: 'KM 2.73 · 543 M MAX',
        desc: 'Lasterketako teilatua! Igoera gogor baten ostean Urnieta, Donostialdea eta Leitzaran ibarraren gaineko ikuspegi zabala.',
      },
      mulisko: {
        title: 'Mulisko Gaina',
        tag: 'KM 3.40 · 417 M',
        desc: 'Monumentu megalitikoen santutegia: crómlech eta harri zaharren artetik pasabide tekniko eta magikoa.',
      },
      pardaki: {
        title: 'Pardaki Lepoa',
        tag: 'KM 5.56 · 433 M',
        desc: 'Azken igoera bihurria indarrak neurtzeko, Besabi aldera doan jaitsiera azkarrari ekin aurretik.',
      },
      xoxoka: {
        title: 'Xoxoka · Helmuga',
        tag: 'KM 7.90 · 236 M',
        desc: 'Helmuga arkuaren azpitik Xoxoka auzoan (GI-3721). Sari-banaketa eta herri giroa azken lasterkaria iritsi eta 15 minutura.',
      },
    },

    stravaTitle: 'Poxta Trail Stravan',
    stravaSegmentLabel: 'Lasterketako segmentua',
    stravaSegmentDesc:
      'Egin ibilbidea entrenamenduan eta alderatu zure denbora Stravako sailkapenean.',
    stravaLeaderboard: 'Ikusi sailkapena',
    stravaGpx: 'Deskargatu GPX-a',
    stravaClubLabel: 'Strava kluba',
    stravaClubDesc:
      'Partekatu zure entrenamenduak eta jarraitu Poxta Traileko korrikalarien jarduera.',
    stravaJoinClub: 'Sartu klubean',

    roadbookKicker: '03 · DORTSAL FITXA OFIZIALA',
    roadbookTitle: 'PROBAREN DATU TEKNIKOAK ETA EGUTEGIA',
    roadbookRecordBanner:
      '1. EDIZIOA · LEHEN ERREKORRA ZURE ZAIN DAGO (G. 00:00 / E. 00:00)',
    roadbookQuotaSoldOut: 'Agortuta',
    roadbookRows: {
      location: { label: 'Lekua', value: 'Urnieta (Besabi → Xoxoka)' },
      organizer: { label: 'Antolatzailea', value: 'Poxta Zahar' },
      distance: { label: 'Distantzia', value: '7.9 km' },
      regStart: { label: 'Izen-emate hasiera', value: '2026/11/16 · 12:00:00' },
      regEnd: {
        label: 'Aurreikusitako izen-emate amaiera',
        value: '2026/12/06 · 23:59:59',
      },
      price: { label: 'Prezioa', value: '15 €' },
      quota: { label: 'Kupoa', value: '350 dortsal' },
      minAge: { label: 'Gutxieneko adina', value: '11 urte' },
      cutoff: { label: 'Kontrol itxiera', value: '1 h 30 min irteeratik' },
      awards: { label: 'Sari-banaketa', value: 'Helmugan, azkenetik +15 min' },
      league: { label: 'Liga / Kopa', value: 'Ez (Herri lasterketa)' },
      timing: {
        label: 'Kronometrajea & Kontaktua',
        value: 'Herrikrosa.eus · poxtatrail@gmail.com',
      },
    },
    calBoxTitle: 'GORDE EGUTEGIAN BI KLIKETAN',
    calBoxDesc:
      'Deskargatu .ics fitxategia Apple/iOS/Outlook egutegirako edo gehitu zuzenean Google Calendar-era GPX eta Besabiko koordenatuekin.',
    calRaceBtn: 'Martxoak 20 · Lasterketa Eguna',

    accessKicker: '04 · LOGISTIKA ETA KOKAPENA',
    accessTitle: 'NOLA IRITSI IRTEERARA (BESABI) ETA HELMUGARA (XOXOKA)',
    accessLead:
      'Lasterketa lineala da (One Way): Besabin hasi eta Xoxokan bukatzen da (1,25 km-ra GI-3721 errepidetik). Antolatu autoa eta beroketa aurrez!',
    accessTipTitle: 'HERRIKO KONSEILUA KORRIKALARIENTZAT',
    accessTipBody:
      'Besabiko aparkalekua mugatua da. Gomendioa: autoa partekatu edo Xoxoka inguruan utzi, eta GI-3721 errepidetik Besabira oinez/trotean berotzen igo (~15 min). Helmugatik autoetara segituan egongo zara!',
    accessStartLabel: 'IRTEERA · BESABI',
    accessStartAddr:
      'Besabi aparkalekua, Urnieta · 43.221783, -1.974204 (296 m)',
    accessFinishLabel: 'HELMUGA · XOXOKA',
    accessFinishAddr:
      'Xoxoka auzoa (GI-3721), Urnieta · 43.227239, -1.985654 (236 m)',
    accessCopyGps: 'Kopiatu GPS',
    accessCopied: 'Kopiatuta!',
    accessByCar: 'Autoz (A-15 / GI-131)',
    accessByCarDesc:
      'Hartu Urnietako irteera eta jarraitu GI-3721 errepidetik Xoxoka eta Besabi norabidean (10 min herrigunetik).',
    accessByTrain: 'Trenez (Renfe)',
    accessByTrainDesc:
      'Donostia–Tolosa lineako Urnietako geltokia herrigunean dago. Handik auto partekatuan igo zaitezke. Geltokitik, berotzeko, oinez edo korrika joan zaitezke: Xoxokara, 2,8 km; Besabira, 4 km.',
    accessMapLegend: 'Urnieta → GI-3721 → Xoxoka (1.25 km) → Besabi',

    rulesKicker: '05 · ARAUDI OFIZIALA (HERRIKROSA.EUS)',
    rulesTitle: 'LASTERKETAREN ARAUDIA ETA SEGURTASUNA',
    rulesLead:
      'Herrikrosa.eus plataforman argitaratutako araudi ofiziala. Parte hartzeak artikulu guztien onarpena dakar.',
    rulesSourceUrl:
      'https://www.herrikrosa.eus/Euskera/informacion_poxta_trail_e.asp',
    rulesSourceLink: 'Ikusi fitxa ofiziala Herrikrosan',
    rulesList: [
      {
        title: 'Arau Orokorrak · Dortsala, Izen-ematea eta Kronometrajea',
        body: 'Parte-hartzaile guztiek dortsala bularrean ondo ikusteko moduan eraman beharko dute. Ibilbidea soilik behar bezala izena eman duten korrikalariek egin ahal izango dute. Izen-ematea ezinbestekoa izango da parte-hartzaile ofizialtzat hartzeko. Izena eman ez dutenek ez dute antolakuntzaren zerbitzuen laguntzarik jasoko. Helmuga zeharkatu ondoren, debekatuta dago dortsalarekin zirkuitura itzultzea. Hala egiten duen korrikalaria deskalifikatua izango da eta ez da sailkapenean agertuko. Denborak Herrikrosa.eus-ek kudeatutako kontrol informatikoaren bidez erregistratuko dira.',
      },
      {
        title: 'Derrigorrezkoa II (Segurtasuna)',
        body: 'Antolatzaileek probaren segurtasuna eta araudia betetzen dela ziurtatzeko, udaltzainen, boluntarioen eta sanitarioen laguntza izango du.',
      },
      {
        title: 'Neurriak eta Erantzukizuna',
        body: 'Antolakuntza ez da norberak bere buruari edota beste partehartzaile bati eragindako kalteen arduradun, ezta beste pertsona batek eragindako kalteen arduradun ere. Lasterketan parte hartzen duten korrikalariek proba honetako araudia onartzen dute.',
      },
      {
        title: 'Baldintza Bereziak (Asegurua)',
        body: 'Antolatzaileak lesioen arduradun dira eta horretarako istripu kolektiboen aseguru poliza du.',
      },
      {
        title: 'Gomendioak eta Datu Babesa (3/2018 Lege Organikoa)',
        body: 'Antolatzaileek saihestu egiten du froga honetan parte hartzeagatik, partehartzaileari, beste pertsonei eta are hirugarren pertsonek parte hartzaileari egin diezazkioten kalte, galera edo lesioengatik erantzukizun oro. Parte hartzen duten guztiek araudi hau onartzen dute eta bere oniritzia ematen dute Poxta Zahar bere kabuz edo hirugarren entitateen bidez, beraien datu pertsonalak, argazkiak, bideoak eta abar erabil ditzan, kirol, promozio zein komertzial helburuetarako. Abenduaren 5eko 3/2018 Lege Organikoaren arabera, partehartzaileak artxibo hauetara sartzeko eskubidea du hauen edukia zuzendu edo deusezteko helburuarekin. Ekintza hau aurrera eramateko idatziz eskatu beharko dio Poxta Zahar elkarteari.',
      },
      {
        title: 'Iruzurrezko Parte-hartzea eta Animaliak',
        body: 'Lasterkari batek dortsalik gabeko proban parte hartzen badu, edo beste pertsona baten dortsalarekin parte hartzen badu haren identitatea ordeztuz, antolakuntzak zigortu egingo ditu bai bera bai dortsalaren titularra, eta ez du parte hartuko ondorengo edizioetan, eta proba deskalifikatu egingo du. Ez dago animaliekin parte hartzerik (nahitaez behar dutenak izan ezik, kasu horietako bakoitza antolakuntzak aztertuko duelakoan).',
      },
      {
        title: 'Parte-hartzaileen Kopurua (350) eta Kontrol Itxiera',
        body: 'Gehienez 350 parte-hartzaile. Helmugako kontrola irteeratik ordu eta erdira itxiko da. Proba egiteko denbora gehiago behar duena kontroletik kanpo sartuko da.',
      },
      {
        title: 'Sari-banaketa',
        body: 'Sari banaketa helmuga bertan egingo da azken lasterkaria iritsi bezain pronto (15 minutu beranduago).',
      },
    ],

    sponsorsOrganizer: 'ANTOLATZAILEA',
    sponsorsCollab: 'BABESLE ETA LAGUNTZAILEAK',
    sponsorsTiming: 'KRONOMETRAJEA ETA IZEN-EMATEAK',
    footerTagline: 'Muttu ai Urnietar!',
    footerContact: 'Kontaktua',

    calModalTitle: 'Gehitu Egutegira',
    calModalSubtitle: 'Aukeratu zure egutegi aplikazioa.',
    calEventRaceTitle: 'Poxta Trail 2027 (Lasterketa Eguna)',
    calEventRaceDesc:
      '2027ko Martxoak 20 · Besabi → Onddi → Mulisko → Xoxoka (7.9 km)',
    calGoogle: 'Google Calendar',
    calOutlook: 'Outlook Web',
    calClose: 'Itxi',
  },

  es: {
    metaTitle:
      'Poxta Trail · Carrera Popular de Montaña en Urnieta · 20 de Marzo',
    metaDesc:
      'Poxta Trail 2027 en Urnieta (Gipuzkoa). 7.9 km y +318 m de trail popular de Besabi a Xoxoka pasando por Onddi (543 m) y Mulisko. Inscripciones agotadas. Segmento Strava #42525936.',
    skipToContent: 'Ir al contenido principal',
    navMenu: 'Menú',
    navCloseMenu: 'Cerrar menú',
    theme: {
      label: 'Apariencia',
      system: 'Sistema',
      light: 'Claro',
      dark: 'Oscuro',
    },
    navRoute: 'Recorrido',
    navStrava: 'Strava',
    navInfo: 'Ficha',
    navAccess: 'Cómo Llegar',
    navRules: 'Reglamento',
    navCalendar: 'Calendario',
    registrationSoldOut: 'Inscripciones agotadas',

    heroSubtitle:
      'De Besabi a Xoxoka, coronando las faldas del Onddi y los crómlech de Mulisko Gaina.',
    heroDateValue: 'Sábado, 20 de marzo de 2027',
    heroCountdownTitle: 'CUENTA ATRÁS PARA LA SALIDA',
    heroPreview: {
      title: 'Prueba las fotos de portada',
      hint: 'Cambia el ancho de la ventana para ver los dos formatos.',
      desktop: 'Escritorio',
      mobile: 'Móvil',
      topography: 'Fondo topográfico',
      close: 'Cerrar vista previa',
    },
    heroDays: 'DÍAS',
    heroHours: 'HORAS',
    heroMins: 'MIN',
    heroSecs: 'SEG',
    heroCtaCalendar: 'Añadir al Calendario',
    heroCtaRoute: 'Ver Recorrido',
    raceSummary: {
      title: 'Resumen de la carrera',
      distance: 'Distancia total',
      elevationGain: 'Desnivel positivo',
      highestPoint: 'Cota máxima',
      capacity: 'Dorsales',
    },

    tapeItems: [
      'POXTA TRAIL',
      'URNIETA',
      '20 DE MARZO',
      'BESABI → ONDDI 543M → MULISKO → XOXOKA',
      '7.9 KM · +318 M',
      '350 DORSALES · 15€',
    ],

    routeKicker: '01 · CARTOGRAFÍA Y PERFIL',
    routeTitle: 'BESABI → ONDDI → MULISKO → XOXOKA',
    routeLead:
      'Track GPX oficial de 201 puntos sobre mapa real. Recorre el perfil altimétrico o pulsa los hitos para sincronizar la posición y pendiente en el mapa.',
    routeTabSat: 'Satélite',
    routeTabTopo: 'Topográfico',
    routeTabWikiloc: 'Foto Wikiloc',
    routePlay: 'Simular Track',
    routePause: 'Pausar',
    routeReset: 'Centrar',
    routeDownloadGpx: 'Descargar GPX',
    routeWikilocBtn: 'Ver en Wikiloc',
    routeStravaBtn: 'Ver ruta en Strava',
    routeScrubHint: 'Desliza con el ratón o el dedo sobre el perfil',
    routeKmLabel: 'Distancia',
    routeEleLabel: 'Altitud',
    routeGradeLabel: 'Pendiente',
    routeStatsDiffLabel: 'Dificultad',
    routeStatsDiffVal: 'Moderada · TrailRank 24',
    routeStatsTypeLabel: 'Formato',
    routeStatsTypeVal: 'Lineal (One Way)',
    routeStatsLossLabel: 'Desnivel -',
    routeShowOnMap: 'Ver en el mapa',
    onddiPhotos: {
      adarra: {
        caption: 'Monte Adarra',
        alt: 'La cima rocosa de Adarra sobre un pinar y un prado verde.',
      },
      donostia: {
        caption: 'Donostia y Santa Clara',
        alt: 'Buzón de montaña con campana, con Donostia, la isla de Santa Clara y el mar al fondo.',
      },
    },

    waypoints: {
      besabi: {
        title: 'Besabi · Salida',
        tag: 'KM 0.0 · 296 M',
        desc: 'Punto de salida junto al área de Besabi. Tras calentar, el pelotón entra hacia el valle de Pardiola Erreka.',
      },
      pardiola: {
        title: 'Pardiola Erreka',
        tag: 'KM 0.95 · 312 M',
        desc: 'Primer sendero estrecho entre hayedos y regata antes de encarar la subida principal al Onddi.',
      },
      onddi: {
        title: 'Onddi · Zorrozarri',
        tag: 'KM 2.73 · 543 M MÁX',
        desc: '¡El techo de la carrera! Tras la subida más exigente, vistas panorámicas de Urnieta, Donostialdea y Leitzaran.',
      },
      mulisko: {
        title: 'Mulisko Gaina',
        tag: 'KM 3.40 · 417 M',
        desc: 'Santuario megalítico prehistórico: paso técnico y espectacular entre crómlech y cistas en la cresta.',
      },
      pardaki: {
        title: 'Collado de Pardaki',
        tag: 'KM 5.56 · 433 M',
        desc: 'Último repecho rompepiernas para medir fuerzas antes de lanzarse al descenso rápido hacia Besabi y Xoxoka.',
      },
      xoxoka: {
        title: 'Xoxoka · Meta',
        tag: 'KM 7.90 · 236 M',
        desc: 'Arco de meta en el barrio de Xoxoka (GI-3721). Entrega de premios 15 minutos después de llegar el último corredor.',
      },
    },

    stravaTitle: 'Poxta Trail en Strava',
    stravaSegmentLabel: 'Segmento de la carrera',
    stravaSegmentDesc:
      'Entrena en el recorrido y compara tu tiempo en la clasificación de Strava.',
    stravaLeaderboard: 'Ver clasificación',
    stravaGpx: 'Descargar GPX',
    stravaClubLabel: 'Club de Strava',
    stravaClubDesc:
      'Comparte tus entrenamientos y sigue la actividad de quienes corren la Poxta Trail.',
    stravaJoinClub: 'Únete al club',

    roadbookKicker: '03 · FICHA TÉCNICA DEL DORSAL',
    roadbookTitle: 'DATOS OFICIALES Y CALENDARIO',
    roadbookRecordBanner:
      '1ª EDICIÓN · EL PRIMER RÉCORD LLEVA TU NOMBRE (M. 00:00 / F. 00:00)',
    roadbookQuotaSoldOut: 'Agotado',
    roadbookRows: {
      location: { label: 'Lugar', value: 'Urnieta (Besabi → Xoxoka)' },
      organizer: { label: 'Organizador', value: 'Sociedad Poxta Zahar' },
      distance: { label: 'Distancia', value: '7.9 km' },
      regStart: {
        label: 'Apertura inscripción',
        value: '16/11/2026 · 12:00:00',
      },
      regEnd: {
        label: 'Cierre previsto de inscripción',
        value: '06/12/2026 · 23:59:59',
      },
      price: { label: 'Precio', value: '15 €' },
      quota: { label: 'Cupo máximo', value: '350 dorsales' },
      minAge: { label: 'Edad mínima', value: '11 años' },
      cutoff: {
        label: 'Cierre de control',
        value: '1 h 30 min tras la salida',
      },
      awards: {
        label: 'Entrega de premios',
        value: 'En meta, +15 min tras último',
      },
      league: { label: 'Liga / Copa', value: 'No (Prueba popular)' },
      timing: {
        label: 'Cronometraje y Contacto',
        value: 'Herrikrosa.eus · poxtatrail@gmail.com',
      },
    },
    calBoxTitle: 'GUÁRDALO EN TU CALENDARIO',
    calBoxDesc:
      'Descarga el archivo .ics para Apple/iOS/Outlook o añádelo directo a Google Calendar con las coordenadas de salida y enlace al GPX.',
    calRaceBtn: '20 Marzo 2027 · Día de Carrera',

    accessKicker: '04 · LOGÍSTICA Y UBICACIÓN',
    accessTitle: 'CÓMO LLEGAR A LA SALIDA (BESABI) Y META (XOXOKA)',
    accessLead:
      'Es una prueba lineal (One Way): sale en Besabi y termina en Xoxoka (a 1,25 km por la GI-3721). ¡Planifica el coche y el calentamiento!',
    accessTipTitle: 'CONSEJO LOGÍSTICO LOCAL',
    accessTipBody:
      'El parking de Besabi es limitado. Recomendamos compartir coche o aparcar por la zona de Xoxoka y subir trotando/andando suave hacia Besabi por la GI-3721 (~15 min de calentamiento). ¡Al cruzar la meta estarás junto al coche!',
    accessStartLabel: 'SALIDA · BESABI',
    accessStartAddr:
      'Parking de Besabi, Urnieta · 43.221783, -1.974204 (296 m)',
    accessFinishLabel: 'META · XOXOKA',
    accessFinishAddr:
      'Barrio de Xoxoka (GI-3721), Urnieta · 43.227239, -1.985654 (236 m)',
    accessCopyGps: 'Copiar GPS',
    accessCopied: '¡Copiado!',
    accessByCar: 'En coche (A-15 / GI-131)',
    accessByCarDesc:
      'Toma la salida hacia Urnieta y sube por la carretera GI-3721 dirección Xoxoka y Besabi (unos 10 min).',
    accessByTrain: 'En tren (Renfe)',
    accessByTrainDesc:
      'La estación de Urnieta (línea Donostia–Tolosa) te deja en el centro del pueblo. Desde ahí puedes subir en coche compartido. Desde la estación, puedes ir a pie o trotando para calentar: 2,8 km hasta Xoxoka y 4 km hasta Besabi.',
    accessMapLegend: 'Urnieta → GI-3721 → Xoxoka (1.25 km) → Besabi',

    rulesKicker: '05 · REGLAMENTO OFICIAL (HERRIKROSA.EUS)',
    rulesTitle: 'REGLAMENTO DE LA PRUEBA Y SEGURIDAD',
    rulesLead:
      'Reglamento oficial publicado en Herrikrosa.eus (traducción informativa al castellano; el texto oficial en euskara prevalece).',
    rulesSourceUrl:
      'https://www.herrikrosa.eus/Castellano/informacion_poxta_trail.asp',
    rulesSourceLink: 'Ver ficha oficial en Herrikrosa',
    rulesList: [
      {
        title: 'Normas Generales · Dorsal, Inscripción y Cronometraje',
        body: 'Todos los participantes deberán llevar el dorsal bien visible en el pecho. Solo podrán realizar el recorrido los corredores debidamente inscritos, siendo imprescindible para ser considerado participante oficial; quienes no estén inscritos no recibirán asistencia de la organización. Tras cruzar la meta está prohibido volver al circuito con el dorsal (motivo de descalificación). Los tiempos se registrarán mediante el control informático gestionado por Herrikrosa.eus.',
      },
      {
        title: 'Obligatorio II (Seguridad)',
        body: 'Para garantizar la seguridad de la prueba y el cumplimiento del reglamento, la organización contará con el apoyo de la policía municipal, voluntarios y personal sanitario.',
      },
      {
        title: 'Medidas y Responsabilidad',
        body: 'La organización no se hace responsable de los daños que el corredor se ocasione a sí mismo o a otro participante, ni de los causados por terceras personas. Al participar se acepta íntegramente este reglamento.',
      },
      {
        title: 'Condiciones Especiales (Seguro)',
        body: 'Los organizadores asumen la cobertura de lesiones mediante una póliza de seguro de accidentes colectivos.',
      },
      {
        title: 'Recomendaciones y Protección de Datos (LO 3/2018)',
        body: 'La organización declina toda responsabilidad por daños, pérdidas o lesiones derivados de la participación. Los participantes autorizan a Poxta Zahar al uso de datos personales, fotografías y vídeos con fines deportivos, promocionales o comerciales. Conforme a la Ley Orgánica 3/2018, de 5 de diciembre, pueden ejercer sus derechos de acceso, rectificación o supresión por escrito ante Poxta Zahar.',
      },
      {
        title: 'Participación Fraudulenta y Animales',
        body: 'Correr sin dorsal o suplantando la identidad de otra persona conlleva sanción para ambos corredores, descalificación y prohibición de participar en futuras ediciones. No está permitida la participación con animales (salvo casos de necesidad obligatoria valorados por la organización).',
      },
      {
        title: 'Cupo (350) y Cierre de Control',
        body: 'Máximo 350 participantes. El control de meta se cerrará una hora y media después de la salida; quien emplee más tiempo entrará fuera de control.',
      },
      {
        title: 'Entrega de Premios',
        body: 'La entrega de premios se realizará en la misma línea de meta 15 minutos después de la llegada del último corredor.',
      },
    ],

    sponsorsOrganizer: 'ORGANIZA',
    sponsorsCollab: 'COLABORAN Y PATROCINAN',
    sponsorsTiming: 'CRONOMETRAJE E INSCRIPCIONES',
    footerTagline: 'Muttu ai Urnietar!',
    footerContact: 'Contacto',

    calModalTitle: 'Añadir al Calendario',
    calModalSubtitle: 'Elige tu aplicación de calendario.',
    calEventRaceTitle: 'Poxta Trail 2027 (Día de Carrera)',
    calEventRaceDesc:
      '20 Marzo 2027 · Besabi → Onddi → Mulisko → Xoxoka (7.9 km)',
    calGoogle: 'Google Calendar',
    calOutlook: 'Outlook Web',
    calClose: 'Cerrar',
  },
} as const;
