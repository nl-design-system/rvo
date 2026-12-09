export interface Bijenkast {
  pandIndex: number;
  aantalKasten: string;
  typeBijenkast: string;
  oppervlakte: string;
}

const STORAGE_KEY = 'bijen-op-het-dak-bijenkasten';

export const getBijenkasten = (): Bijenkast[] => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Bijenkast[]) : [];
  } catch {
    return [];
  }
};

export const setBijenkastenForPand = (pandIndex: number, bijenkasten: Bijenkast[]): void => {
  const others = getBijenkasten().filter((b) => b.pandIndex !== pandIndex);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...others, ...bijenkasten]));
};

export const removeBijenkast = (index: number): void => {
  const bijenkasten = getBijenkasten();
  bijenkasten.splice(index, 1);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(bijenkasten));
};

export const removeBijenkastenForPand = (deletedPandIndex: number): void => {
  const updated = getBijenkasten()
    .filter((b) => b.pandIndex !== deletedPandIndex)
    .map((b) => (b.pandIndex > deletedPandIndex ? { ...b, pandIndex: b.pandIndex - 1 } : b));
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const bijenkastTitle = (aantalKasten: string, typeBijenkast: string): string =>
  `${aantalKasten} ${Number(aantalKasten) === 1 ? typeBijenkast : typeBijenkast.replace(/kast$/, 'kasten')}`;
