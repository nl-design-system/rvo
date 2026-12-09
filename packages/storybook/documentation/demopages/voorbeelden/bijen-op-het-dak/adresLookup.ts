export interface Adres {
  straatnaam: string;
  plaatsnaam: string;
}

// Fake address lookup for the demo: always returns the same address, whatever postcode and house number are entered.
export const lookupAdres = (postcode: string, huisnummer: string): Adres | null =>
  postcode.trim() && huisnummer.trim() ? { straatnaam: 'Energieweg', plaatsnaam: 'Rotterdam' } : null;

export const AUTO = 'Deze is automatisch ingevuld op basis van postcode en huisnummer.';
export const AUTO_LEEG = 'Wordt automatisch ingevuld op basis van postcode en huisnummer.';
