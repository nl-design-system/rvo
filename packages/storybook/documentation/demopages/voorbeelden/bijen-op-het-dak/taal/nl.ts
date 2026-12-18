/**
 * Dutch texts of the Bijen op het dak example. The English file must have exactly the same shape.
 */

interface FoutTekst {
  voor: string;
  link: string;
  na: string;
}

export const nl = {
  titel: 'Bijen op het dak subsidie (FSSBD)',
  vorigeStap: 'Vorige stap',
  volgendeStap: 'Volgende stap',
  annuleren: 'Annuleren',

  menu: {
    hulp: 'Hulp & Contact',
    taalWisselen: 'English',
    gebruiker: 'Marja de Bie',
  },

  voet: {
    contact: 'Contact',
    privacy: 'Privacy',
    cookies: 'Cookies en anti-spam',
    toegankelijkheid: 'Toegankelijkheid',
    proclaimer: 'Proclaimer',
    kwetsbaarheid: 'Kwetsbaarheid op website',
    demo: 'Demo',
    reset: 'Reset',
  },

  skipLinks: {
    stappen: 'Ga naar stappen',
    inhoud: 'Ga naar inhoud',
  },

  stappen: {
    start: 'Stappen',
    gegevens: 'Controleer gegevens',
    project: 'Projectgegevens',
    panden: 'Gebouwen',
    documenten: 'Documenten',
    controleren: 'Controleren en versturen',
    pandToevoegen: 'Gebouw toevoegen',
    pandWijzigen: 'Gebouw wijzigen',
    einde: 'Bevestiging',
  },

  foutOverzicht: 'Er zijn velden niet of onjuist ingevuld. Herstel dit om door te gaan.',

  sluitDialoog: {
    titel: 'Wilt u het formulier sluiten?',
    tekst: 'Uw wijzigingen zijn nog niet opgeslagen. Als u sluit zonder op te slaan, gaan uw wijzigingen verloren.',
    opslaanEnSluiten: 'Opslaan en sluiten',
    terug: 'Terug',
    sluitenZonderOpslaan: 'Sluiten zonder opslaan',
  },

  bijenkastTypen: {
    langstroth: { een: 'Langstroth kast', meer: 'Langstroth kasten' },
    warre: { een: 'Warré kast', meer: 'Warré kasten' },
    topbar: { een: 'Top-bar kast', meer: 'Top-bar kasten' },
  } as Record<string, { een: string; meer: string }>,
  bijenkastTitel: (aantal: string, type: { een: string; meer: string }): string =>
    `${aantal} ${Number(aantal) === 1 ? type.een : type.meer}`,
  daktypen: { plat: 'Plat dak', schuin: 'Schuin dak' } as Record<string, string>,
  jaNee: { ja: 'Ja', nee: 'Nee' } as Record<string, string>,
  nietIngevuld: 'Niet ingevuld',

  voordatUBegint: {
    openstaandFormulier:
      'U heeft een nog niet verzonden formulier voor het aanvragen van de Bijen op het dak subsidie (FSSBD) openstaan.',
    gaVerder: 'Ga verder',
    kop: 'Voordat u begint met aanvragen',
    intro:
      'Een goede voorbereiding maakt uw aanvraag sneller en makkelijker. Zorg dat u alle benodigde informatie bij de hand heeft voordat u begint. Zo voorkomt u dat u de aanvraag tussentijds moet onderbreken.',
    voorbereidingen: 'Voorbereidingen',
    voorbereidingenIntro: 'Zet deze stappen voordat u start met de aanvraag:',
    stap1: {
      voor: 'Controleer via de subsidiewijzer op de FSSBD-subsidiepagina ',
      link: 'of u in aanmerking komt',
      na: '.',
    },
    stap2: { voor: 'Controleer of u ', link: 'aan alle voorwaarden voldoet', na: '.' },
    stap3: { voor: 'Heeft u alle benodigde onderdelen bij de hand? ', link: 'Bekijk wat u nodig heeft', na: '.' },
    stap4: 'Zorg dat u de offerte en tekeningen als PDF-, JPG-, PNG- of GIF-bestand bij de hand heeft om te uploaden.',
    start: 'Start aanvraag',
  },

  controleerGegevens: {
    kop: 'Controleer uw gegevens',
    intro:
      'Omdat u bent ingelogd, hebben wij de volgende gegevens al van u. Kloppen deze niet meer? Wijzig ze dan voordat u verdergaat met aanvragen.',
    zelfWijzigen: 'Gegevens die u zelf kunt wijzigen',
    email: 'E-mailadres',
    iban: 'IBAN rekeningnummer',
    wijzigen: 'Wijzigen',
    bronMijnRvo: 'Bron: uw gegevens in Mijn RVO',
    nietZelfWijzigen: 'Gegevens die u niet zelf kunt wijzigen',
    bedrijfsnaam: 'Bedrijfsnaam',
    adres: 'Adres',
    kvk: 'KVK-nummer',
    bronKvk: 'Bron: Handelsregister van de Kamer van Koophandel (KVK)',
    contactLink: 'Neem contact met ons op',
    contactNa: ' als u deze gegevens wilt wijzigen.',
  },

  projectgegevens: {
    kop: 'Projectgegevens',
    naam: 'Naam van uw project',
    omschrijving: 'Beschrijving van uw project (niet verplicht)',
    omschrijvingHelper: 'Beschrijf kort het doel en de aanpak van uw bijenproject.',
    startdatumLegend: 'Wanneer wilt u starten?',
    startdatumHelper: 'U mag pas starten na goedkeuring van uw aanvraag. Wij beoordelen uw aanvraag in 6 weken.',
    dag: 'Dag',
    maand: 'Maand',
    jaar: 'Jaar',
    waarschuwingStart:
      'Wij beoordelen uw aanvraag in 6 weken. Op deze datum is uw aanvraag mogelijk nog niet goedgekeurd. U mag pas starten na goedkeuring.',
    fouten: {
      naamLeeg: {
        voor: 'Het veld ',
        link: 'Naam van uw project',
        na: ' is niet ingevuld, maar wel verplicht. Vul de naam van uw project in.',
      },
      startLeeg: {
        voor: 'Het veld ',
        link: 'Startdatum',
        na: ' is niet ingevuld, maar wel verplicht. Vul een dag, maand en jaar in.',
      },
      startOngeldig: {
        voor: '',
        link: 'Startdatum',
        na: ' is geen geldige datum. Vul een bestaande dag, maand en jaar in, bijvoorbeeld 1 3 2026.',
      },
      startVerleden: {
        voor: '',
        link: 'Startdatum',
        na: ' ligt in het verleden. Vul een datum in die nog moet komen.',
      },
    } satisfies Record<string, FoutTekst>,
  },

  panden: {
    kop: 'Gebouwen',
    intro:
      'Voeg de gebouwen toe waarop u bijenkasten wilt plaatsen. Geef direct na het toevoegen van een gebouw aan welke typen bijenkasten u daar plaatst.',
    wijzigGebouw: 'Wijzig gebouw',
    verwijderGebouw: 'Verwijder gebouw',
    bijenkasten: 'Bijenkasten',
    oppervlakte: 'Oppervlakte',
    wijzigBijenkasten: 'Wijzig bijenkasten',
    verwijderBijenkast: 'Verwijder bijenkast',
    nogEenGebouw: 'Voeg nog een gebouw toe',
    eenGebouw: 'Voeg een gebouw toe',
    gebouwVerwijderen: 'Gebouw verwijderen',
    gebouwEnBijenkastenVerwijderen: 'Gebouw en bijenkasten verwijderen',
    gebouwNietVerwijderen: 'Gebouw niet verwijderen',
    zekerWeten: { voor: 'Weet u zeker dat u ', na: ' wilt verwijderen?' },
    letOp: 'Let op: de bijenkasten van dit gebouw worden ook verwijderd.',
    bijenkastVerwijderen: 'Bijenkast verwijderen',
    bijenkastNietVerwijderen: 'Bijenkast niet verwijderen',
  },

  bijenkastenFormulier: {
    vraag: 'Welke typen bijenkasten plaatst u op dit gebouw?',
    uitleg: 'Wat zijn de typen bijenkasten?',
    uitlegItems: [
      'Langstroth kast: een stapelbare kast met losse, rechthoekige raamkaders waaraan de bijen hun raat bouwen. Dit is wereldwijd het meest gebruikte type.',
      'Warré kast: een verticale kast van kleine, vierkante kasten die op elkaar staan. Bijen bouwen hun raat naar beneden en nieuwe kasten voegt u onderaan toe.',
      'Top-bar kast: een lage, horizontale kast met losse houten lamellen (top-bars) bovenin. Bijen bouwen hun raat vrij hangend aan deze lamellen.',
    ],
    aantal: 'Aantal bijenkasten',
    oppervlakte: 'Oppervlakte',
    opslaan: 'Bijenkasten opslaan',
    annuleren: 'Annuleren',
    geenType: 'Kies minimaal één type bijenkast.',
    aantalFout: (type: string): string => `Vul bij ${type} het aantal bijenkasten in (minimaal 1).`,
    oppervlakteFout: (type: string): string => `Vul bij ${type} de oppervlakte in m² in (meer dan 0).`,
  },

  pand: {
    kopToevoegen: 'Gebouw toevoegen',
    introToevoegen: 'Voer de gegevens in van het gebouw waarop u bijenkasten wilt plaatsen.',
    kopWijzigen: 'Gebouw wijzigen',
    introWijzigen: 'Pas de gegevens aan van het gebouw waarop u bijenkasten wilt plaatsen.',
    locatie: 'Locatie van het gebouw',
    land: 'Land',
    nederland: 'Nederland',
    landWaarschuwing: 'Alleen gebouwen in Nederland komen in aanmerking.',
    postcode: 'Postcode',
    huisnummer: 'Huisnummer',
    straatnaam: 'Straatnaam',
    plaatsnaam: 'Plaatsnaam',
    auto: 'Deze is automatisch ingevuld op basis van postcode en huisnummer.',
    autoLeeg: 'Wordt automatisch ingevuld op basis van postcode en huisnummer.',
    infoDak: 'Informatie over het dak',
    typeDak: 'Type dak',
    dakoppervlak: 'Dakoppervlak',
    dakoppervlakHelper: 'Het beschikbare dakoppervlak waarop de bijenkasten worden geplaatst.',
    bereikbaar: 'Is het dak bereikbaar voor onderhoud?',
    bereikbaarHelper: 'Het dak moet minimaal 2 keer per jaar bereikbaar zijn voor de imker.',
    opslaanEnNog: 'Opslaan en nog een gebouw toevoegen',
    fouten: {
      postcode: { voor: 'Vul een geldige ', link: 'postcode', na: ' in (bijvoorbeeld: 1234 AB).' },
      huisnummer: {
        voor: 'Het veld ',
        link: 'Huisnummer',
        na: ' is niet ingevuld, maar wel verplicht. Vul uw huisnummer in.',
      },
      daktype: {
        voor: 'Het veld ',
        link: 'Type dak',
        na: ' is niet ingevuld, maar wel verplicht. Maak een keuze.',
      },
      dakoppervlakLeeg: {
        voor: 'Het veld ',
        link: 'Dakoppervlak',
        na: ' is niet ingevuld, maar wel verplicht. Vul het dakoppervlak in.',
      },
      dakoppervlakGetal: {
        voor: 'Vul bij ',
        link: 'Dakoppervlak',
        na: ' een getal in dat groter is dan 0.',
      },
      bereikbaar: {
        voor: 'Het veld ',
        link: 'Bereikbaar voor onderhoud',
        na: ' is niet ingevuld, maar wel verplicht. Maak een keuze.',
      },
    } satisfies Record<string, FoutTekst>,
  },

  documenten: {
    kop: 'Documenten',
    intro:
      'Upload de benodigde documenten voor uw aanvraag. Elk bestand mag maximaal 10 MB zijn (PDF, JPG, PNG of GIF).',
    offertes: 'Offertes',
    offertesIntro: 'Upload de offerte(s) van uw installateur voor de plaatsing van de bijenkasten.',
    offerteUploaden: 'Offerte uploaden',
    offerteHelper: [
      'Het bestand is een PDF, JPG, PNG of GIF en maximaal 10 MB.',
      'De offerte is opgesteld door een gecertificeerde installateur.',
      'De offerte bevat een specificatie van de bijenkasten en de plaatsingskosten.',
    ],
    nogEenOfferte: 'Voeg nog een offerte toe',
    tekeningen: 'Tekeningen',
    tekeningenIntro: 'Upload de tekeningen of plattegronden van de gebouwen waarop u bijenkasten wilt plaatsen.',
    tekeningUploaden: 'Tekening uploaden',
    tekeningHelper: [
      'Het bestand is een PDF, JPG, PNG of GIF en maximaal 10 MB.',
      'De tekening toont een bovenaanzicht van het dak.',
      'De locatie van de bijenkasten is duidelijk aangegeven.',
    ],
    nogEenTekening: 'Voeg nog een tekening toe',
    verwijderBestand: 'Verwijder bestand',
    bestandVerwijderen: 'Bestand verwijderen',
    bestandNietVerwijderen: 'Bestand niet verwijderen',
    zekerWeten: { voor: 'Weet u zeker dat u ', na: ' wilt verwijderen?' },
  },

  controleren: {
    kop: 'Controleren en versturen',
    intro:
      'Controleer uw gegevens voordat u de aanvraag indient. Kloppen de gegevens niet? Pas ze dan aan via de knoppen hieronder.',
    versturen: 'Aanvraag versturen',
    onvolledig: 'De aanvraag is niet compleet. Vul de ontbrekende gegevens in om de aanvraag te versturen.',
    ontbreekt: {
      project: 'Vul de projectgegevens in',
      pand: 'Voeg een gebouw toe',
      bijenkast: 'Voeg een bijenkast toe aan een gebouw',
      offerte: 'Voeg een offerte toe',
      tekening: 'Voeg een tekening toe',
    },
    projectgegevens: 'Projectgegevens',
    naam: 'Naam van uw project',
    beschrijving: 'Beschrijving van uw project',
    startdatum: 'Startdatum',
    geenProject: 'Geen projectgegevens opgegeven.',
    projectWijzigen: 'Projectgegevens wijzigen',
    gebouwen: 'Gebouwen',
    daktype: 'Daktype',
    dakoppervlak: 'Dakoppervlak',
    bereikbaar: 'Bereikbaar',
    gebouwenWijzigen: 'Gebouwen wijzigen',
    gebouwToevoegen: 'Gebouw toevoegen',
    bijenkasten: 'Bijenkasten',
    gebouw: 'Gebouw',
    type: 'Type',
    oppervlakte: 'Oppervlakte',
    aantal: 'Aantal',
    kast: 'kast',
    kasten: 'kasten',
    bijenkastenWijzigen: 'Bijenkasten wijzigen',
    documenten: 'Documenten',
    offertes: 'Offertes',
    geenOffertes: 'Er zijn nog geen offertes geüpload.',
    tekeningen: 'Tekeningen',
    geenTekeningen: 'Er zijn nog geen tekeningen geüpload.',
    documentenWijzigen: 'Documenten wijzigen',
  },

  bevestiging: {
    verstuurd: 'Uw aanvraag is verstuurd.',
    kop: 'Aanvraag ontvangen',
    intro: 'Uw aanvraag voor de subsidie Bijen op het dak (FSSBD) is succesvol verstuurd.',
    nummerKop: 'Uw aanvraagnummer',
    nummerTekst:
      'Bewaar dit nummer voor uw administratie. U heeft ook een bevestiging ontvangen op het e-mailadres dat bekend is bij RVO.',
    watNuKop: 'Wat gebeurt er nu?',
    watNu: [
      'Wij beoordelen uw aanvraag. Dit duurt maximaal 13 weken na de sluitingsdatum van de openstellingsperiode.',
      'U ontvangt een brief of e-mail met onze beslissing over uw aanvraag. Hierin staat ook het subsidiebedrag als de aanvraag is goedgekeurd.',
      'Na goedkeuring kunt u beginnen met de plaatsing van de bijenkasten. Bewaar alle facturen en betalingsbewijzen.',
      'Na afronding van het project dient u een vaststellingsverzoek in via Mijn RVO. Hierna ontvangt u de subsidie uitbetaald.',
    ],
    vragenKop: 'Vragen?',
    vragen: {
      voor: 'Heeft u vragen over uw aanvraag? Neem dan contact op via ',
      link: 'Hulp & Contact',
      na: ' of bel 088 042 42 42 (maandag t/m vrijdag 8.30–17.00 uur).',
    },
    naarAanvragen: 'Ga naar Mijn aanvragen',
  },
};

export type Vertalingen = typeof nl;
