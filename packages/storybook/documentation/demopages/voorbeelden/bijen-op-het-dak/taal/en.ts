/**
 * English texts of the Bijen op het dak example. Must have exactly the same shape as the Dutch file.
 */
import type { Vertalingen } from './nl';

export const en: Vertalingen = {
  titel: 'Bees on the roof subsidy (FSSBD)',
  vorigeStap: 'Previous step',
  volgendeStap: 'Next step',
  annuleren: 'Cancel',

  menu: {
    hulp: 'Help & Contact',
    taalWisselen: 'Nederlands',
    gebruiker: 'Marja de Bie',
  },

  voet: {
    contact: 'Contact',
    privacy: 'Privacy',
    cookies: 'Cookies and anti-spam',
    toegankelijkheid: 'Accessibility',
    proclaimer: 'Disclaimer',
    kwetsbaarheid: 'Vulnerability on website',
    demo: 'Demo',
    reset: 'Reset',
  },

  skipLinks: {
    stappen: 'Go to steps',
    inhoud: 'Go to content',
  },

  stappen: {
    gegevens: 'Check your details',
    project: 'Project details',
    panden: 'Buildings',
    documenten: 'Documents',
    controleren: 'Check and submit',
    pandToevoegen: 'Add building',
    pandWijzigen: 'Change building',
  },

  foutOverzicht: 'Some fields are missing or incorrect. Fix them to continue.',

  sluitDialoog: {
    titel: 'Do you want to close the form?',
    tekst: 'Your changes have not been saved yet. If you close without saving, your changes will be lost.',
    opslaanEnSluiten: 'Save and close',
    terug: 'Back',
    sluitenZonderOpslaan: 'Close without saving',
  },

  bijenkastTypen: {
    langstroth: { een: 'Langstroth hive', meer: 'Langstroth hives' },
    warre: { een: 'Warré hive', meer: 'Warré hives' },
    topbar: { een: 'Top-bar hive', meer: 'Top-bar hives' },
  },
  bijenkastTitel: (aantal, type) => `${aantal} ${Number(aantal) === 1 ? type.een : type.meer}`,
  daktypen: { plat: 'Flat roof', schuin: 'Pitched roof' },
  jaNee: { ja: 'Yes', nee: 'No' },
  nietIngevuld: 'Not filled in',

  voordatUBegint: {
    openstaandFormulier: 'You have an unsent form for applying for the Bees on the roof subsidy (FSSBD).',
    gaVerder: 'Continue',
    kop: 'Before you start applying',
    intro:
      'Good preparation makes your application faster and easier. Make sure you have all the information you need before you start. This way you do not have to interrupt the application halfway.',
    voorbereidingen: 'Preparations',
    voorbereidingenIntro: 'Take these steps before you start the application:',
    stap1: { voor: 'Use the subsidy guide on the FSSBD subsidy page to check ', link: 'whether you qualify', na: '.' },
    stap2: { voor: 'Check whether you ', link: 'meet all the conditions', na: '.' },
    stap3: { voor: 'Do you have everything you need at hand? ', link: 'See what you need', na: '.' },
    stap4: 'Make sure you have the quote and drawings at hand as a PDF, JPG, PNG or GIF file to upload.',
    start: 'Start application',
  },

  controleerGegevens: {
    kop: 'Check your details',
    intro:
      'Because you are logged in, we already have the following details from you. Are they no longer correct? Change them before you continue with your application.',
    zelfWijzigen: 'Details you can change yourself',
    email: 'Email address',
    iban: 'IBAN bank account number',
    wijzigen: 'Change',
    bronMijnRvo: 'Source: your details in Mijn RVO',
    nietZelfWijzigen: 'Details you cannot change yourself',
    bedrijfsnaam: 'Company name',
    adres: 'Address',
    kvk: 'Chamber of Commerce number (KVK)',
    bronKvk: 'Source: Trade Register of the Chamber of Commerce (KVK)',
    contactLink: 'Contact us',
    contactNa: ' if you want to change these details.',
  },

  projectgegevens: {
    kop: 'Project details',
    naam: 'Name of your project',
    omschrijving: 'Description of your project (optional)',
    omschrijvingHelper: 'Briefly describe the goal and approach of your bee project.',
    startdatumLegend: 'When do you want to start?',
    startdatumHelper:
      'You may only start after your application has been approved. We assess your application in 6 weeks.',
    dag: 'Day',
    maand: 'Month',
    jaar: 'Year',
    waarschuwingStart:
      'We assess your application in 6 weeks. On this date your application may not have been approved yet. You may only start after approval.',
    fouten: {
      naamLeeg: {
        voor: 'The field ',
        link: 'Name of your project',
        na: ' is empty, but required. Enter the name of your project.',
      },
      startLeeg: {
        voor: 'The field ',
        link: 'Start date',
        na: ' is empty, but required. Enter a day, month and year.',
      },
      startOngeldig: {
        voor: '',
        link: 'Start date',
        na: ' is not a valid date. Enter an existing day, month and year, for example 1 3 2026.',
      },
      startVerleden: {
        voor: '',
        link: 'Start date',
        na: ' is in the past. Enter a date that is still to come.',
      },
    },
  },

  panden: {
    kop: 'Buildings',
    intro:
      'Add the buildings where you want to place beehives. Right after adding a building, state which types of beehives you will place there.',
    wijzigGebouw: 'Change building',
    verwijderGebouw: 'Delete building',
    bijenkasten: 'Beehives',
    oppervlakte: 'Area',
    wijzigBijenkasten: 'Change beehives',
    verwijderBijenkast: 'Delete beehive',
    nogEenGebouw: 'Add another building',
    eenGebouw: 'Add a building',
    gebouwVerwijderen: 'Delete building',
    gebouwEnBijenkastenVerwijderen: 'Delete building and beehives',
    gebouwNietVerwijderen: 'Do not delete building',
    zekerWeten: { voor: 'Are you sure you want to delete ', na: '?' },
    letOp: 'Note: the beehives of this building will also be deleted.',
    bijenkastVerwijderen: 'Delete beehive',
    bijenkastNietVerwijderen: 'Do not delete beehive',
  },

  bijenkastenFormulier: {
    vraag: 'Which types of beehives will you place on this building?',
    uitleg: 'What are the types of beehives?',
    uitlegItems: [
      'Langstroth hive: a stackable hive with loose, rectangular frames on which the bees build their comb. This is the most widely used type worldwide.',
      'Warré hive: a vertical hive made of small, square boxes stacked on top of each other. Bees build their comb downwards and you add new boxes at the bottom.',
      'Top-bar hive: a low, horizontal hive with loose wooden bars (top-bars) along the top. Bees build their comb hanging freely from these bars.',
    ],
    aantal: 'Number of beehives',
    oppervlakte: 'Area',
    opslaan: 'Save beehives',
    annuleren: 'Cancel',
    geenType: 'Choose at least one type of beehive.',
    aantalFout: (type) => `For ${type}, enter the number of beehives (at least 1).`,
    oppervlakteFout: (type) => `For ${type}, enter the area in m² (more than 0).`,
  },

  pand: {
    kopToevoegen: 'Add building',
    introToevoegen: 'Enter the details of the building where you want to place beehives.',
    kopWijzigen: 'Change building',
    introWijzigen: 'Change the details of the building where you want to place beehives.',
    locatie: 'Location of the building',
    land: 'Country',
    nederland: 'Netherlands',
    landWaarschuwing: 'Only buildings in the Netherlands qualify.',
    postcode: 'Postcode',
    huisnummer: 'House number',
    straatnaam: 'Street name',
    plaatsnaam: 'City',
    auto: 'This has been filled in automatically based on the postcode and house number.',
    autoLeeg: 'Will be filled in automatically based on the postcode and house number.',
    infoDak: 'Information about the roof',
    typeDak: 'Type of roof',
    dakoppervlak: 'Roof area',
    dakoppervlakHelper: 'The available roof area where the beehives will be placed.',
    bereikbaar: 'Is the roof accessible for maintenance?',
    bereikbaarHelper: 'The roof must be accessible to the beekeeper at least 2 times a year.',
    opslaanEnNog: 'Save and add another building',
    fouten: {
      postcode: { voor: 'Enter a valid ', link: 'postcode', na: ' (for example: 1234 AB).' },
      huisnummer: {
        voor: 'The field ',
        link: 'House number',
        na: ' is empty, but required. Enter your house number.',
      },
      daktype: {
        voor: 'The field ',
        link: 'Type of roof',
        na: ' is empty, but required. Make a choice.',
      },
      dakoppervlakLeeg: {
        voor: 'The field ',
        link: 'Roof area',
        na: ' is empty, but required. Enter the roof area.',
      },
      dakoppervlakGetal: {
        voor: 'For ',
        link: 'Roof area',
        na: ', enter a number greater than 0.',
      },
      bereikbaar: {
        voor: 'The field ',
        link: 'Accessible for maintenance',
        na: ' is empty, but required. Make a choice.',
      },
    },
  },

  documenten: {
    kop: 'Documents',
    intro: 'Upload the documents needed for your application. Each file may be 10 MB at most (PDF, JPG, PNG or GIF).',
    offertes: 'Quotes',
    offertesIntro: 'Upload the quote(s) from your installer for placing the beehives.',
    offerteUploaden: 'Upload quote',
    offerteHelper: [
      'The file is a PDF, JPG, PNG or GIF and 10 MB at most.',
      'The quote was drawn up by a certified installer.',
      'The quote contains a specification of the beehives and the installation costs.',
    ],
    nogEenOfferte: 'Add another quote',
    tekeningen: 'Drawings',
    tekeningenIntro: 'Upload the drawings or floor plans of the buildings where you want to place beehives.',
    tekeningUploaden: 'Upload drawing',
    tekeningHelper: [
      'The file is a PDF, JPG, PNG or GIF and 10 MB at most.',
      'The drawing shows a top view of the roof.',
      'The location of the beehives is clearly marked.',
    ],
    nogEenTekening: 'Add another drawing',
    verwijderBestand: 'Delete file',
    bestandVerwijderen: 'Delete file',
    bestandNietVerwijderen: 'Do not delete file',
    zekerWeten: { voor: 'Are you sure you want to delete ', na: '?' },
  },

  controleren: {
    kop: 'Check and submit',
    intro:
      'Check your details before you submit the application. Are the details not correct? Change them with the buttons below.',
    versturen: 'Submit application',
    onvolledig: 'The application is not complete. Fill in the missing details to submit the application.',
    ontbreekt: {
      project: 'Fill in the project details',
      pand: 'Add a building',
      bijenkast: 'Add a beehive to a building',
      offerte: 'Add a quote',
      tekening: 'Add a drawing',
    },
    projectgegevens: 'Project details',
    naam: 'Name of your project',
    beschrijving: 'Description of your project',
    startdatum: 'Start date',
    geenProject: 'No project details provided.',
    projectWijzigen: 'Change project details',
    gebouwen: 'Buildings',
    daktype: 'Roof type',
    dakoppervlak: 'Roof area',
    bereikbaar: 'Accessible',
    gebouwenWijzigen: 'Change buildings',
    gebouwToevoegen: 'Add building',
    bijenkasten: 'Beehives',
    gebouw: 'Building',
    type: 'Type',
    oppervlakte: 'Area',
    aantal: 'Number',
    kast: 'hive',
    kasten: 'hives',
    bijenkastenWijzigen: 'Change beehives',
    documenten: 'Documents',
    offertes: 'Quotes',
    geenOffertes: 'No quotes have been uploaded yet.',
    tekeningen: 'Drawings',
    geenTekeningen: 'No drawings have been uploaded yet.',
    documentenWijzigen: 'Change documents',
  },

  bevestiging: {
    verstuurd: 'Your application has been submitted.',
    kop: 'Application received',
    intro: 'Your application for the Bees on the roof subsidy (FSSBD) has been submitted successfully.',
    nummerKop: 'Your application number',
    nummerTekst:
      'Keep this number for your records. You have also received a confirmation at the email address known to RVO.',
    watNuKop: 'What happens now?',
    watNu: [
      'We assess your application. This takes 13 weeks at most after the closing date of the application period.',
      'You will receive a letter or email with our decision about your application. If the application is approved, it also states the subsidy amount.',
      'After approval you can start placing the beehives. Keep all invoices and proofs of payment.',
      'After finishing the project you submit a request for final determination via Mijn RVO. After that you receive the subsidy payment.',
    ],
    vragenKop: 'Questions?',
    vragen: {
      voor: 'Do you have questions about your application? Please contact us via ',
      link: 'Help & Contact',
      na: ' or call +31 88 042 42 42 (Monday to Friday, 8:30 am–5:00 pm).',
    },
    naarAanvragen: 'Go to My applications',
  },
};
