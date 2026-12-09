const story = (id: string): string =>
  `iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-${id}--default&viewMode=story`;

export const URL_VOORBEREIDING = story('voordat-u-begint-met-aanvragen');
export const URL_GEGEVENS = story('controleer-gegevens');
export const URL_PROJECTGEGEVENS = story('projectgegevens');
export const URL_PANDEN = story('panden');
export const URL_PAND_TOEVOEGEN = story('pand-toevoegen');
export const URL_PAND_WIJZIGEN = story('pand-wijzigen');
export const URL_DOCUMENTEN = story('documenten');
export const URL_CONTROLEREN = story('controleren-en-versturen');
export const URL_BEVESTIGING = story('bevestiging');
