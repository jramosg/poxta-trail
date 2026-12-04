export type Lang = 'eu' | 'es';

export const translations = {
  eu: {
    metaTitle: 'Poxta Trail · Urnietako Mendi Lasterketa Herrikoia · Martxoak 20',
    metaDesc:
      'Poxta Trail 2027 Urnietan (Gipuzkoa). 7.9 km eta +318 m-ko mendi lasterketa herrikoia Besabitik Xoxokara, Onddi (543 m) eta Muliskotik barrena. Dortsalak agortuta. Strava #42525936 segmentua.',
    skipToContent: 'Joan eduki nagusira',
    navRoute: 'Ibilbidea',
    navStrava: 'Strava Pikea',
    navInfo: 'Fitxa',
    navGear: 'Ekipamendua',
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
    routeStravaBtn: 'Strava Segmentua',
    routeScrubHint: 'Mugitu saguarekin edo hatzarekin profilaren gainean',
    routeKmLabel: 'Distantzia',
    routeEleLabel: 'Altuera',
    routeGradeLabel: 'Malda',
    routeStatsDiffLabel: 'Zailtasuna',
    routeStatsDiffVal: 'Ertaina · TrailRank 24',
    routeStatsTypeLabel: 'Mota',
    routeStatsTypeVal: 'Ibilbide bakarra (One Way)',
    routeStatsLossLabel: 'Desnibel -',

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

    stravaKicker: '02 · STRAVA PIKE GUNEA · SEGMENT #42525936',
    stravaTitle: 'NOR DA ONDDIKO ERREGE EDO ERREGINA?',
    stravaLead:
      'Ibilbidea jada Stravan dago! Deskargatu GPX-a zure erlojurako, atera entrenatzera Besabitik Xoxokara eta sartu sailkapen orokorrean martxoaren 20a baino lehen giroa berotzeko.',
    stravaBadge: 'SEGMENTU OFIZIALA #42525936',
    stravaChallengeTitle: 'KOM / QOM Koroa Lehian',
    stravaChallengeDesc:
      '1. Edizioa da: errekor ofizialak hutsik daude (00:00). Baina Stravako 42525936 segmentuan dagoeneko kronoak neurtzen ari dira. Zein denboratan jaitsiko duzu?',
    stravaCtaLeaderboard: 'Ikusi Sailkapena Stravan',
    stravaCtaGpx: 'GPX Erlojurako',
    stravaSimTitle: 'ERRITMO ETA DENBORA SIMULAGAILUA',
    stravaSimDesc:
      'Aukeratu zure bataz besteko erritmoa (aldapen arabera egokitua GPX profilarekin) mugarrietako denborak kalkulatzeko:',
    stravaBasePace: 'Oinarrizko erritmoa',
    stravaEstFinish: 'Aurreikusitako Helmuga',
    stravaCutoffOk: 'KONTROL BARRUAN (< 01:00:00)',
    stravaCutoffWarn: 'KONTUZ: 01:00:00 MUGATIK GERTU/KANPO',
    stravaPresetKom: 'KOM Ehiztaria',
    stravaPresetSub40: 'Sub-40 Pikea',
    stravaPresetTrail: 'Mendi Erritmoa',
    stravaPresetSocial: 'Poxta Giroa',
    stravaSplitColPoint: 'Mugarria',
    stravaSplitColKm: 'Km',
    stravaSplitColEle: 'Altuera',
    stravaSplitColTime: 'Denbora',

    roadbookKicker: '03 · DORTSAL FITXA OFIZIALA',
    roadbookTitle: 'PROBAREN DATU TEKNIKOAK ETA EGUTEGIA',
    roadbookRecordBanner: '1. EDIZIOA · LEHEN ERREKORRA ZURE ZAIN DAGO (G. 00:00 / E. 00:00)',
    roadbookRows: {
      location: { label: 'Lekua', value: 'Urnieta (Besabi → Xoxoka)' },
      organizer: { label: 'Antolatzailea', value: 'Poxta Zahar' },
      distance: { label: 'Distantzia', value: '7.9 km (8 km ofiziala)' },
      regStart: { label: 'Izen-emate hasiera', value: '2026/11/16 · 12:00:00' },
      regEnd: { label: 'Aurreikusitako izen-emate amaiera', value: '2026/12/06 · 23:59:59' },
      price: { label: 'Prezioa / Txartela', value: '15 € / 15 €' },
      quota: { label: 'Kupoa', value: '350 dortsal (Iaz: 0)' },
      minAge: { label: 'Gutxieneko adina', value: '11 urte' },
      cutoff: { label: 'Kontrol itxiera', value: '01:00h irteera ondoren' },
      awards: { label: 'Sari-banaketa', value: 'Helmugan, azkenetik +15 min' },
      league: { label: 'Liga / Kopa', value: 'Ez (Herri lasterketa)' },
      timing: { label: 'Kronometrajea & Kontaktua', value: 'Herrikrosa.eus · poxtatrail@gmail.com' },
    },
    calBoxTitle: 'GORDE EGUTEGIAN BI KLIKETAN',
    calBoxDesc:
      'Deskargatu .ics fitxategia Apple/iOS/Outlook egutegirako edo gehitu zuzenean Google Calendar-era GPX eta Besabiko koordenatuekin.',
    calRaceBtn: 'Martxoak 20 · Lasterketa Eguna',

    gearKicker: '04 · EKIPAMENDUA ETA IDENTITATEA',
    gearTitle: 'LURRA, EGURRA ETA TINTA: POXTA ESTILOA',
    gearLead:
      'Urnietako mendietako kota lerroak kamixetan, egurrezko medaila artisaua helmugan eta gure kartelak herriko kaleetan.',
    gearShirtTitle: 'Kamixeta Teknikoa (42K)',
    gearShirtDesc:
      'Onddiko sestra-kurba topografikoekin diseinatutako kamixeta teknikoa. Kamixeta bilketa San Juan Plazan.',
    gearMedalTitle: 'Egurrezko Medaila Artisaua',
    gearMedalDesc:
      'Urnietako mendi lerroekin grabatutako finisher medaila naturala eta Poxta Trail zinta ehundua.',
    gearCourseTitle: 'Mendi Balizak eta Helmugako Arkua',
    gearCourseDesc:
      'Zinta laranja-kremaz eta banderiñaz markatutako ibilbidea, azken esprinterako arku ofizialarekin.',
    gearPosterTitle: '@poxtatrail · Herriko Giroa',
    gearPosterDesc:
      'Instagramen zabaldutako kartelak eta deialdiak. Muttu ai Urnietar! Jarraitu azken albisteak.',
    gearIgCta: 'Ikusi @poxtatrail Instagramen',

    accessKicker: '05 · LOGISTIKA ETA KOKAPENA',
    accessTitle: 'NOLA IRITSI IRTEERARA (BESABI) ETA HELMUGARA (XOXOKA)',
    accessLead:
      'Lasterketa lineala da (One Way): Besabin hasi eta Xoxokan bukatzen da (1,25 km-ra GI-3721 errepidetik). Antolatu autoa eta beroketa aurrez!',
    accessTipTitle: 'HERRIKO KONSEILUA KORRIKALARIENTZAT',
    accessTipBody:
      'Besabiko aparkalekua mugatua da. Gomendioa: autoa partekatu edo Xoxoka inguruan utzi, eta GI-3721 errepidetik Besabira oinez/trotean berotzen igo (~15 min). Helmugatik autoetara segituan egongo zara!',
    accessStartLabel: 'IRTEERA · BESABI',
    accessStartAddr: 'Besabi aparkalekua, Urnieta · 43.221783, -1.974204 (296 m)',
    accessFinishLabel: 'HELMUGA · XOXOKA',
    accessFinishAddr: 'Xoxoka auzoa (GI-3721), Urnieta · 43.227239, -1.985654 (236 m)',
    accessCopyGps: 'Kopiatu GPS',
    accessCopied: 'Kopiatuta!',
    accessByCar: 'Autoz (A-15 / GI-131)',
    accessByCarDesc:
      'Hartu Urnietako irteera, gurutzatu San Juan Plaza aldea eta jarraitu GI-3721 errepidetik Xoxoka eta Besabi norabidean (10 min herrigunetik).',
    accessByTrain: 'Trenez (Renfe Aldiriak C1)',
    accessByTrainDesc:
      'Donostia–Tolosa lineako Urnietako geltokia herrigunean dago. Handik auto partekatuan edo mendiko martxan igo zaitezke Xoxoka/Besabira.',
    accessMapLegend: 'Urnieta → GI-3721 → Xoxoka (1.25 km) → Besabi',

    rulesKicker: '06 · ARAUDI OFIZIALA (HERRIKROSA.EUS)',
    rulesTitle: 'LASTERKETAREN ARAUDIA ETA SEGURTASUNA',
    rulesLead:
      'Herrikrosa.eus plataforman argitaratutako araudi ofiziala. Parte hartzeak artikulu guztien onarpena dakar.',
    rulesSourceLink: 'Ikusi fitxa ofiziala Herrikrosan',
    rulesList: [
      {
        title: 'Arau Orokorrak · Dortsala, Izen-ematea eta Kronometrajea',
        body: 'Parte-hartzaile guztiek dortsala bularrean ondo ikusteko moduan eraman beharko dute. Ibilbidea soilik behar bezala izena eman duten korrikalariek egin ahal izango dute. Izen-ematea ezinbestekoa izango da parte-hartzaile ofizialtzat hartzeko. Izena eman ez dutenek ez dute antolakuntzaren zerbitzuen laguntzarik jasoko. Helmuga zeharkatu ondoren, debekatuta dago dortsalarekin zirkuitura itzultzea. Hala egiten duen korrikalaria deskalifikatua izango da eta ez da sailkapenean agertuko. Denborak Herrikrosa.eus-ek kudeatutako kontrol informatikoaren bidez erregistratuko dira.',
      },
      {
        title: '4. Artikulua · Derrigorrezkoa II (Segurtasuna)',
        body: 'Antolatzaileek probaren segurtasuna eta araudia betetzen dela ziurtatzeko, udaltzainen, boluntarioen eta sanitarioen laguntza izango du.',
      },
      {
        title: '5. Artikulua · Neurriak eta Erantzukizuna',
        body: 'Antolakuntza ez da norberak bere buruari edota beste partehartzaile bati eragindako kalteen arduradun, ezta beste pertsona batek eragindako kalteen arduradun ere. Lasterketan parte hartzen duten korrikalariek proba honetako araudia onartzen dute.',
      },
      {
        title: '6. Artikulua · Baldintza Bereziak (Asegurua)',
        body: 'Antolatzaileak lesioen arduradun dira eta horretarako istripu kolektiboen aseguru poliza du.',
      },
      {
        title: '7. Artikulua · Gomendioak eta Datu Babesa (3/2018 Lege Organikoa)',
        body: 'Antolatzaileek saihestu egiten du froga honetan parte hartzeagatik, partehartzaileari, beste pertsonei eta are hirugarren pertsonek parte hartzaileari egin diezazkioten kalte, galera edo lesioengatik erantzukizun oro. Parte hartzen duten guztiek araudi hau onartzen dute eta bere oniritzia ematen dute Poxta Zahar bere kabuz edo hirugarren entitateen bidez, beraien datu pertsonalak, argazkiak, bideoak eta abar erabil ditzan, kirol, promozio zein komertzial helburuetarako. Abenduaren 5eko 3/2018 Lege Organikoaren arabera, partehartzaileak artxibo hauetara sartzeko eskubidea du hauen edukia zuzendu edo deusezteko helburuarekin. Ekintza hau aurrera eramateko idatziz eskatu beharko dio Poxta Zahar elkarteari.',
      },
      {
        title: '8. Artikulua · Iruzurrezko Parte-hartzea eta Animaliak',
        body: 'Lasterkari batek dortsalik gabeko proban parte hartzen badu, edo beste pertsona baten dortsalarekin parte hartzen badu haren identitatea ordeztuz, antolakuntzak zigortu egingo ditu bai bera bai dortsalaren titularra, eta ez du parte hartuko ondorengo edizioetan, eta proba deskalifikatu egingo du. Ez dago animaliekin parte hartzerik (nahitaez behar dutenak izan ezik, kasu horietako bakoitza antolakuntzak aztertuko duelakoan).',
      },
      {
        title: '9. Artikulua · Parte-hartzaileen Kopurua (350) eta Kontrol Itxiera',
        body: 'Gehienez 350 parte-hartzaile. Helmugako kontrola 01:00etan itxiko da, irteera eman eta gero. Proba egiteko denbora gehiago behar duena kontroletik kanpo sartuko da.',
      },
      {
        title: '10. Artikulua · Sari-banaketa',
        body: 'Sari banaketa helmuga bertan egingo da azken lasterkaria iritsi bezain pronto (15 minutu beranduago).',
      },
    ],

    sponsorsOrganizer: 'ANTOLATZAILEA',
    sponsorsCollab: 'BABESLE ETA LAGUNTZAILEAK',
    sponsorsTiming: 'KRONOMETRAJEA ETA IZEN-EMATEAK',
    footerTagline: 'Urnietako bihotzetik mendira · Muttu ai Urnietar!',
    footerContact: 'Kontaktua',

    calModalTitle: 'Gehitu Egutegira',
    calModalSubtitle: 'Aukeratu zure egutegi aplikazioa.',
    calEventRaceTitle: 'Poxta Trail 2027 (Lasterketa Eguna)',
    calEventRaceDesc: '2027ko Martxoak 20 · Besabi → Onddi → Mulisko → Xoxoka (7.9 km)',
    calGoogle: 'Google Calendar',
    calOutlook: 'Outlook Web',
    calClose: 'Itxi',
  },

  es: {
    metaTitle: 'Poxta Trail · Carrera Popular de Montaña en Urnieta · 20 de Marzo',
    metaDesc:
      'Poxta Trail 2027 en Urnieta (Gipuzkoa). 7.9 km y +318 m de trail popular de Besabi a Xoxoka pasando por Onddi (543 m) y Mulisko. Inscripciones agotadas. Segmento Strava #42525936.',
    skipToContent: 'Ir al contenido principal',
    navRoute: 'Recorrido',
    navStrava: 'Reto Strava',
    navInfo: 'Ficha',
    navGear: 'Equipamiento',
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
    routeStravaBtn: 'Segmento Strava',
    routeScrubHint: 'Desliza con el ratón o el dedo sobre el perfil',
    routeKmLabel: 'Distancia',
    routeEleLabel: 'Altitud',
    routeGradeLabel: 'Pendiente',
    routeStatsDiffLabel: 'Dificultad',
    routeStatsDiffVal: 'Moderada · TrailRank 24',
    routeStatsTypeLabel: 'Formato',
    routeStatsTypeVal: 'Lineal (One Way)',
    routeStatsLossLabel: 'Desnivel -',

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

    stravaKicker: '02 · ZONA DE PIQUE STRAVA · SEGMENTO #42525936',
    stravaTitle: '¿QUIÉN SE LLEVA LA CORONA DEL ONDDI?',
    stravaLead:
      '¡El segmento ya está activo en Strava! Descarga el GPX en tu reloj, sal a reconocer el trazado de Besabi a Xoxoka y ve marcando tiempo antes del 20 de marzo.',
    stravaBadge: 'SEGMENTO OFICIAL #42525936',
    stravaChallengeTitle: 'Corona KOM / QOM en Juego',
    stravaChallengeDesc:
      'Al ser la 1ª edición, los récords oficiales de la prueba están vacíos (00:00), pero el segmento 42525936 de Strava ya está ardiendo. ¿En cuánto eres capaz de bajarlo?',
    stravaCtaLeaderboard: 'Ver Clasificación en Strava',
    stravaCtaGpx: 'GPX para Reloj',
    stravaSimTitle: 'CALCULADORA DE RITMO Y PARCIALES',
    stravaSimDesc:
      'Ajusta tu ritmo llano equivalente (ponderado con las rampas reales del GPX) para estimar tu paso por cada punto:',
    stravaBasePace: 'Ritmo base equivalente',
    stravaEstFinish: 'Tiempo Estimado en Meta',
    stravaCutoffOk: 'DENTRO DE CONTROL (< 01:00:00)',
    stravaCutoffWarn: 'OJO: CERCA O FUERA DEL CIERRE (01:00:00)',
    stravaPresetKom: 'Caza KOM/QOM',
    stravaPresetSub40: 'Pique Sub-40',
    stravaPresetTrail: 'Ritmo Montaña',
    stravaPresetSocial: 'Modo Popular',
    stravaSplitColPoint: 'Punto clave',
    stravaSplitColKm: 'Km',
    stravaSplitColEle: 'Cota',
    stravaSplitColTime: 'Paso',

    roadbookKicker: '03 · FICHA TÉCNICA DEL DORSAL',
    roadbookTitle: 'DATOS OFICIALES Y CALENDARIO',
    roadbookRecordBanner: '1ª EDICIÓN · EL PRIMER RÉCORD LLEVA TU NOMBRE (M. 00:00 / F. 00:00)',
    roadbookRows: {
      location: { label: 'Lugar', value: 'Urnieta (Besabi → Xoxoka)' },
      organizer: { label: 'Organizador', value: 'Sociedad Poxta Zahar' },
      distance: { label: 'Distancia', value: '7.9 km (8 km nominal)' },
      regStart: { label: 'Apertura inscripción', value: '16/11/2026 · 12:00:00' },
      regEnd: { label: 'Cierre previsto de inscripción', value: '06/12/2026 · 23:59:59' },
      price: { label: 'Precio / Con tarjeta', value: '15 € / 15 €' },
      quota: { label: 'Cupo máximo', value: '350 dorsales (Año ant.: 0)' },
      minAge: { label: 'Edad mínima', value: '11 años' },
      cutoff: { label: 'Cierre de control', value: '01:00h tras la salida' },
      awards: { label: 'Entrega de premios', value: 'En meta, +15 min tras último' },
      league: { label: 'Liga / Copa', value: 'No (Prueba popular)' },
      timing: { label: 'Cronometraje y Contacto', value: 'Herrikrosa.eus · poxtatrail@gmail.com' },
    },
    calBoxTitle: 'GUÁRDALO EN TU CALENDARIO',
    calBoxDesc:
      'Descarga el archivo .ics para Apple/iOS/Outlook o añádelo directo a Google Calendar con las coordenadas de salida y enlace al GPX.',
    calRaceBtn: '20 Marzo 2027 · Día de Carrera',

    gearKicker: '04 · EQUIPAMIENTO E IDENTIDAD',
    gearTitle: 'TIERRA, MADERA Y TINTA: ESTILO POXTA',
    gearLead:
      'Las curvas de nivel de nuestros montes en la camiseta técnica, medalla de madera grabada y los carteles por todo Urnieta.',
    gearShirtTitle: 'Camiseta Técnica (42K)',
    gearShirtDesc:
      'Diseño degradado en terracota y azul pizarra con las curvas topográficas del Onddi. Recogida en San Juan Plaza.',
    gearMedalTitle: 'Medalla Artesanal de Madera',
    gearMedalDesc:
      'Medalla de finisher grabada en madera con el perfil de los montes y cinta oficial Poxta Trail.',
    gearCourseTitle: 'Balizaje y Arco de Meta',
    gearCourseDesc:
      'Recorrido señalizado con banderines y cinta oficial hasta el arco hinchable en Xoxoka.',
    gearPosterTitle: '@poxtatrail · Ambiente Local',
    gearPosterDesc:
      'Cartelería impresa y publicaciones en Instagram. ¡Muttu ai Urnietar! Sigue las novedades de última hora.',
    gearIgCta: 'Ver @poxtatrail en Instagram',

    accessKicker: '05 · LOGÍSTICA Y UBICACIÓN',
    accessTitle: 'CÓMO LLEGAR A LA SALIDA (BESABI) Y META (XOXOKA)',
    accessLead:
      'Es una prueba lineal (One Way): sale en Besabi y termina en Xoxoka (a 1,25 km por la GI-3721). ¡Planifica el coche y el calentamiento!',
    accessTipTitle: 'CONSEJO LOGÍSTICO LOCAL',
    accessTipBody:
      'El parking de Besabi es limitado. Recomendamos compartir coche o aparcar por la zona de Xoxoka y subir trotando/andando suave hacia Besabi por la GI-3721 (~15 min de calentamiento). ¡Al cruzar la meta estarás junto al coche!',
    accessStartLabel: 'SALIDA · BESABI',
    accessStartAddr: 'Parking de Besabi, Urnieta · 43.221783, -1.974204 (296 m)',
    accessFinishLabel: 'META · XOXOKA',
    accessFinishAddr: 'Barrio de Xoxoka (GI-3721), Urnieta · 43.227239, -1.985654 (236 m)',
    accessCopyGps: 'Copiar GPS',
    accessCopied: '¡Copiado!',
    accessByCar: 'En coche (A-15 / GI-131)',
    accessByCarDesc:
      'Toma la salida hacia Urnieta, atraviesa la zona de San Juan Plaza y sube por la carretera GI-3721 dirección Xoxoka y Besabi (unos 10 min).',
    accessByTrain: 'En tren (Renfe Cercanías C1)',
    accessByTrainDesc:
      'La estación de Urnieta (línea Donostia–Tolosa) te deja en el centro del pueblo. Desde ahí puedes subir en coche compartido o caminando al monte.',
    accessMapLegend: 'Urnieta → GI-3721 → Xoxoka (1.25 km) → Besabi',

    rulesKicker: '06 · REGLAMENTO OFICIAL (HERRIKROSA.EUS)',
    rulesTitle: 'REGLAMENTO DE LA PRUEBA Y SEGURIDAD',
    rulesLead:
      'Reglamento oficial publicado en Herrikrosa.eus (traducción informativa al castellano; el texto oficial en euskara prevalece).',
    rulesSourceLink: 'Ver ficha oficial en Herrikrosa',
    rulesList: [
      {
        title: 'Normas Generales · Dorsal, Inscripción y Cronometraje',
        body: 'Todos los participantes deberán llevar el dorsal bien visible en el pecho. Solo podrán realizar el recorrido los corredores debidamente inscritos, siendo imprescindible para ser considerado participante oficial; quienes no estén inscritos no recibirán asistencia de la organización. Tras cruzar la meta está prohibido volver al circuito con el dorsal (motivo de descalificación). Los tiempos se registrarán mediante el control informático gestionado por Herrikrosa.eus.',
      },
      {
        title: 'Artículo 4 · Obligatorio II (Seguridad)',
        body: 'Para garantizar la seguridad de la prueba y el cumplimiento del reglamento, la organización contará con el apoyo de la policía municipal, voluntarios y personal sanitario.',
      },
      {
        title: 'Artículo 5 · Medidas y Responsabilidad',
        body: 'La organización no se hace responsable de los daños que el corredor se ocasione a sí mismo o a otro participante, ni de los causados por terceras personas. Al participar se acepta íntegramente este reglamento.',
      },
      {
        title: 'Artículo 6 · Condiciones Especiales (Seguro)',
        body: 'Los organizadores asumen la cobertura de lesiones mediante una póliza de seguro de accidentes colectivos.',
      },
      {
        title: 'Artículo 7 · Recomendaciones y Protección de Datos (LO 3/2018)',
        body: 'La organización declina toda responsabilidad por daños, pérdidas o lesiones derivados de la participación. Los participantes autorizan a Poxta Zahar al uso de datos personales, fotografías y vídeos con fines deportivos, promocionales o comerciales. Conforme a la Ley Orgánica 3/2018, de 5 de diciembre, pueden ejercer sus derechos de acceso, rectificación o supresión por escrito ante Poxta Zahar.',
      },
      {
        title: 'Artículo 8 · Participación Fraudulenta y Animales',
        body: 'Correr sin dorsal o suplantando la identidad de otra persona conlleva sanción para ambos corredores, descalificación y prohibición de participar en futuras ediciones. No está permitida la participación con animales (salvo casos de necesidad obligatoria valorados por la organización).',
      },
      {
        title: 'Artículo 9 · Cupo (350) y Cierre de Control',
        body: 'Máximo 350 participantes. El control de meta se cerrará 01:00 hora después de darse la salida; quien emplee más tiempo entrará fuera de control.',
      },
      {
        title: 'Artículo 10 · Entrega de Premios',
        body: 'La entrega de premios se realizará en la misma línea de meta 15 minutos después de la llegada del último corredor.',
      },
    ],

    sponsorsOrganizer: 'ORGANIZA',
    sponsorsCollab: 'COLABORAN Y PATROCINAN',
    sponsorsTiming: 'CRONOMETRAJE E INSCRIPCIONES',
    footerTagline: 'Del corazón de Urnieta a la cima · ¡Muttu ai Urnietar!',
    footerContact: 'Contacto',

    calModalTitle: 'Añadir al Calendario',
    calModalSubtitle: 'Elige tu aplicación de calendario.',
    calEventRaceTitle: 'Poxta Trail 2027 (Día de Carrera)',
    calEventRaceDesc: '20 Marzo 2027 · Besabi → Onddi → Mulisko → Xoxoka (7.9 km)',
    calGoogle: 'Google Calendar',
    calOutlook: 'Outlook Web',
    calClose: 'Cerrar',
  },
} as const;
