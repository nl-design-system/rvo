const PROJECT_KEY = 'bijen-op-het-dak-project';
const PANDEN_KEY = 'bijen-op-het-dak-panden';
const BIJENKASTEN_KEY = 'bijen-op-het-dak-bijenkasten';
const OFFERTES_KEY = 'bijen-op-het-dak-offertes';
const TEKENINGEN_KEY = 'bijen-op-het-dak-tekeningen';

// Eight weeks from now, so the demo start date is always after the 6 week assessment period.
const getDemoStartdatum = (): string => {
  const date = new Date();
  date.setDate(date.getDate() + 56);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const fillDemoData = (): void => {
  sessionStorage.setItem(
    PROJECT_KEY,
    JSON.stringify({
      naam: 'Bijenproject Energieweg',
      omschrijving: 'Plaatsing van bijenkasten op het dak van ons bedrijfsgebouw aan de Energieweg in Rotterdam.',
      startdatum: getDemoStartdatum(),
    }),
  );

  sessionStorage.setItem(
    PANDEN_KEY,
    JSON.stringify([
      {
        straatnaam: 'Energieweg',
        huisnummer: '42',
        postcode: '2909 LV',
        plaatsnaam: 'Rotterdam',
        daktype: 'plat',
        dakoppervlak: '250',
        bereikbaar: 'ja',
      },
      {
        straatnaam: 'Havenstraat',
        huisnummer: '8',
        postcode: '2909 BL',
        plaatsnaam: 'Rotterdam',
        daktype: 'plat',
        dakoppervlak: '180',
        bereikbaar: 'ja',
      },
    ]),
  );

  sessionStorage.setItem(
    BIJENKASTEN_KEY,
    JSON.stringify([
      {
        pandIndex: 0,
        aantalKasten: '3',
        typeBijenkast: 'langstroth',
        oppervlakte: '6',
      },
      {
        pandIndex: 0,
        aantalKasten: '2',
        typeBijenkast: 'warre',
        oppervlakte: '4',
      },
      {
        pandIndex: 1,
        aantalKasten: '4',
        typeBijenkast: 'langstroth',
        oppervlakte: '8',
      },
    ]),
  );

  sessionStorage.setItem(OFFERTES_KEY, JSON.stringify([{ bestandsnaam: 'offerte-plaatsing-bijenkasten.pdf' }]));

  sessionStorage.setItem(
    TEKENINGEN_KEY,
    JSON.stringify([{ bestandsnaam: 'tekeningen-dak-energieweg-havenstraat.pdf' }]),
  );
};
