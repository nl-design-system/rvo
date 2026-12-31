import {
  Button,
  FormField,
  Fieldset,
  Footer,
  Header,
  Heading,
  LayoutFlow,
  MenuBar,
  PageNumberNavigation,
} from '@nl-rvo/component-library-react';
import { useEffect } from 'react';
import '../../common/filter.scss';
import { defaultFooterItems } from '../../common/defaultFooterItems';
import { defaultSecondaryFooterItems } from '../../common/defaultSecondaryFooterItems';
import { defaultCountries } from '../../common/defaultCountriesArray';

const Subsidiewijzer = () => {
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 800;
      const details = document.querySelectorAll('.rvo-filter .rvo-collapsible-filter');
      const filterElement = document.querySelector('.rvo-filter');
      const resultsElement = document.querySelector('.rvo-results');
      const introP = resultsElement?.querySelector('p.rvo-paragraph');
      const layoutRow = document.querySelector('.rvo-filter-wrapper > .rvo-layout-row');

      // Handle open state for details
      details.forEach((detail) => {
        if (isMobile) {
          detail.removeAttribute('open');
        } else {
          detail.setAttribute('open', '');
        }
      });

      // Reposition filter on mobile
      if (isMobile && filterElement && introP && resultsElement) {
        // Insert filter after intro paragraph
        introP.parentElement?.insertBefore(filterElement, introP.nextElementSibling);
      } else if (!isMobile && filterElement && layoutRow) {
        // Move back to original position
        if (layoutRow && filterElement.parentElement !== layoutRow) {
          layoutRow.insertBefore(filterElement, layoutRow.firstChild);
        }
      }
    };

    // Add a small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      handleResize();
      window.addEventListener('resize', handleResize);
    }, 100);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <body className="rvo-theme rvo-filter-body">
      <Header link="#" />
      <LayoutFlow gap="xl">
        <LayoutFlow gap="xl">
          <MenuBar
            items={[
              {
                label: 'Home',
                link: '/iframe.html?id=demo-pagina-s-projects-rvo-nl-home--default&viewMode=story',
              },
              {
                label: 'Onderwerpen',
                link: '#',
              },
              {
                label: 'Subsidies en financiering',
                link: '#',
              },
              {
                label: 'Over ons',
                link: '#',
              },
              {
                label: 'Contact',
                link: '#',
              },
              {
                align: 'right',
                label: 'Mijn RVO',
                link: '#',
              },
              {
                align: 'right',
                icon: 'zoek',
                label: 'Search',
                link: '#',
              },
            ]}
            size="lg"
            useIcons={true}
            iconPlacement="left"
            maxWidth="md"
          />

          <div className="rvo-filter-wrapper rvo-max-width-layout rvo-max-width-layout--md">
            <LayoutFlow row={true} gap="2xl">
              <div className="rvo-filter">
                <Fieldset legend="">
                  <details open className="rvo-collapsible-filter">
                    <summary className="rvo-collapsible-filter-label rvo-collapsible-filter-header">
                      <Heading type="h3" noMargins>
                        Filters
                      </Heading>
                    </summary>

                    <form className="rvo-form">
                      <LayoutFlow gap="2xl">
                        <FormField label="Zoek subsidies en financiering">
                          <FormField.Text value="wbso" />
                        </FormField>
                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Ik ben/werk bij</summary>
                          <FormField label="">
                            <FormField.CheckboxGroup
                              options={[
                                { id: 'Financier', label: 'Financier' },
                                { id: 'Grootbedrijf', label: 'Grootbedrijf' },
                                {
                                  id: 'Land- en tuinbouw / Natuur / Visserij',
                                  label: 'Land- en tuinbouw / Natuur / Visserij',
                                },
                                { id: 'MKB (ook zzp)', label: 'MKB (ook zzp)' },
                                { id: 'Non-profit / NGO', label: 'Non-profit / NGO' },
                                { id: 'Overheid', label: 'Overheid' },
                                {
                                  id: 'Particulier / Vereniging / (Ver)huurder',
                                  label: 'Particulier / Vereniging / (Ver)huurder',
                                },
                                { id: 'Producentenorganisatie', label: 'Producentenorganisatie' },
                                { id: 'School / Kennisinstelling', label: 'School / Kennisinstelling' },
                              ]}
                            />
                          </FormField>

                          <a
                            className="rvo-link rvo-link--with-icon rvo-link--no-underline rvo-link--lintblauw"
                            href="#"
                          >
                            <span
                              className="utrecht-icon rvo-icon rvo-icon-plus rvo-icon--md rvo-icon--lintblauw rvo-link__icon--before"
                              role="img"
                              aria-label="Plus"
                            ></span>
                            Toon meer
                          </a>
                        </details>

                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Ik zoek geld voor</summary>
                          <div className="rvo-collapsible-filter--scroll">
                            <FormField label="">
                              <FormField.CheckboxGroup
                                options={[
                                  {
                                    id: 'Compensatie zoals energiekosten en TVL',
                                    label: 'Compensatie zoals energiekosten en TVL',
                                  },
                                  { id: 'Duurzaam en circulair ondernemen', label: 'Duurzaam en circulair ondernemen' },
                                  { id: 'Energie besparen', label: 'Energie besparen' },
                                  { id: 'Energie produceren', label: 'Energie produceren' },
                                  { id: 'Gebouwen renoveren en bouwen', label: 'Gebouwen renoveren en bouwen' },
                                  { id: 'Groeien met mijn bedrijf', label: 'Groeien met mijn bedrijf' },
                                  { id: 'Infrastructuur verbeteren', label: 'Infrastructuur verbeteren' },
                                  { id: 'Investeren', label: 'Investeren' },
                                  {
                                    id: 'Maatschappelijke vraagstukken oplossen',
                                    label: 'Maatschappelijke vraagstukken oplossen',
                                  },
                                  {
                                    id: 'Milieu en natuur beschermen of beheren',
                                    label: 'Milieu en natuur beschermen of beheren',
                                  },
                                  { id: 'Onderzoeken en ontwikkelen (R&D)', label: 'Onderzoeken en ontwikkelen (R&D)' },
                                  { id: 'Overnemen van een bedrijf', label: 'Overnemen van een bedrijf' },
                                  { id: 'Vervoer verduurzamen', label: 'Vervoer verduurzamen' },
                                  { id: 'Zakendoen in het buitenland', label: 'Zakendoen in het buitenland' },
                                ]}
                              />
                            </FormField>
                          </div>
                        </details>

                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">In de sector</summary>
                          <div className="rvo-collapsible-filter--scroll">
                            <FormField label="">
                              <FormField.CheckboxGroup
                                options={[
                                  { id: 'Agro en visserij', label: 'Agro en visserij' },
                                  { id: 'Biotechnologie', label: 'Biotechnologie' },
                                  {
                                    id: 'Bosbouw en hout(bewerkings)industrie',
                                    label: 'Bosbouw en hout(bewerkings)industrie',
                                  },
                                  { id: 'Bouw en infrastructuur', label: 'Bouw en infrastructuur' },
                                  { id: 'Chemie en kunststoffen', label: 'Chemie en kunststoffen' },
                                  { id: 'Chemische industrie', label: 'Chemische industrie' },
                                  {
                                    id: 'Consumentengoederen en detailhandel',
                                    label: 'Consumentengoederen en detailhandel',
                                  },
                                  { id: 'Creatieve industrie', label: 'Creatieve industrie' },
                                  { id: 'Dienstensector', label: 'Dienstensector' },
                                  { id: 'Elektronica-industrie', label: 'Elektronica-industrie' },
                                  { id: 'Energiesector', label: 'Energiesector' },
                                  { id: 'Grafische en papierindustrie', label: 'Grafische en papierindustrie' },
                                  { id: 'ICT', label: 'ICT' },
                                  { id: 'Kleding en textiel', label: 'Kleding en textiel' },
                                  { id: 'Machine-industrie', label: 'Machine-industrie' },
                                  { id: 'Medische sector', label: 'Medische sector' },
                                  { id: 'Metaal(bewerkings)industrie', label: 'Metaal(bewerkings)industrie' },
                                  { id: 'Mijnbouw en petrochemie', label: 'Mijnbouw en petrochemie' },
                                  { id: 'Milieusector', label: 'Milieusector' },
                                  { id: 'Onderwijs en opvang', label: 'Onderwijs en opvang' },
                                  { id: 'Overheid', label: 'Overheid' },
                                  { id: 'Toerisme recreatie en horeca', label: 'Toerisme recreatie en horeca' },
                                  { id: 'Transportmiddelenindustrie', label: 'Transportmiddelenindustrie' },
                                  { id: 'Verpakkingsindustrie', label: 'Verpakkingsindustrie' },
                                  { id: 'Vervoer en logistiek', label: 'Vervoer en logistiek' },
                                  { id: 'Voedings- en genotmiddelen', label: 'Voedings- en genotmiddelen' },
                                  { id: 'Watersector', label: 'Watersector' },
                                  { id: 'Waterstofsector', label: 'Waterstofsector' },
                                  { id: 'Woning- en projectinrichting', label: 'Woning- en projectinrichting' },
                                ]}
                              />
                            </FormField>
                          </div>
                        </details>

                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">In het land</summary>
                          <FormField label="Typ land om te zoeken">
                            <FormField.Text />
                          </FormField>
                          <div className="rvo-collapsible-filter--scroll">
                            <FormField label="">
                              <FormField.CheckboxGroup options={defaultCountries.splice(0, 10)} />
                            </FormField>
                          </div>
                        </details>

                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Filter op status</summary>
                          <FormField label="">
                            <FormField.CheckboxGroup
                              options={[
                                { id: 'Bijna open voor aanvragen', label: 'Bijna open voor aanvragen' },
                                { id: 'Gesloten voor aanvragen', label: 'Gesloten voor aanvragen' },
                                { id: 'Open voor aanvragen', label: 'Open voor aanvragen' },
                                { id: 'Tijdelijk gesloten voor aanvragen', label: 'Tijdelijk gesloten voor aanvragen' },
                              ]}
                            />
                          </FormField>
                        </details>
                      </LayoutFlow>
                    </form>
                  </details>
                </Fieldset>
              </div>
              <div className="rvo-results">
                <Heading type="h1" fontWeightNormal={true} noMargins={true}>
                  <strong>Subsidie- en financieringswijzer</strong>{' '}
                </Heading>
                <LayoutFlow>
                  <p className="rvo-paragraph rvo-paragraph--zwart rvo-paragraph--lg rvo-paragraph--no-spacing">
                    Onze Subsidie- en financieringswijzer helpt u financiële ondersteuning voor uw plannen te vinden.
                    Geef aan wie u bent en wat u zoekt, en u krijgt een overzicht met regelingen op maat.
                    <br />
                    <a className="rvo-link" href="#">
                      Lees meer over onze Subsidie- en financieringswijzer
                    </a>
                  </p>
                  <LayoutFlow gap="xl">
                    <LayoutFlow gap="2xs">
                      <LayoutFlow row={true} gap="sm" wrap={true}>
                        <strong className="rvo-results-active-filters">Actieve filters</strong>
                        <Button kind="warning-subtle" size="xs" icon="foutmelding" iconPlacement="left">
                          Reset filters
                        </Button>
                      </LayoutFlow>
                      <LayoutFlow row={true} gap="sm" wrap={true}>
                        <div className="rvo-tag rvo-tag--with-icon rvo-tag--info">
                          <span>
                            Zoekterm <strong> wbso</strong>
                          </span>
                          <span
                            className="utrecht-icon rvo-icon rvo-icon-kruis rvo-icon--sm  rvo-link__icon--after"
                            role="img"
                            aria-label="Kruis"
                          ></span>
                        </div>
                        <div className="rvo-tag rvo-tag--with-icon rvo-tag--info">
                          <span>
                            Sector<strong> Biotechnologie</strong>
                          </span>
                          <span
                            className="utrecht-icon rvo-icon rvo-icon-kruis rvo-icon--sm  rvo-link__icon--after"
                            role="img"
                            aria-label="Kruis"
                          ></span>
                        </div>

                        <div className="rvo-tag rvo-tag--with-icon rvo-tag--info">
                          <span>
                            Status<strong> Open voor aanvragen</strong>
                          </span>
                          <span
                            className="utrecht-icon rvo-icon rvo-icon-kruis rvo-icon--sm  rvo-link__icon--after"
                            role="img"
                            aria-label="Kruis"
                          ></span>
                        </div>
                      </LayoutFlow>
                    </LayoutFlow>
                    <LayoutFlow gap="2xs" row={true} justifyContent="space-between">
                      <div className="rvo-results">
                        <strong>166</strong> resultaten
                      </div>
                      <div className="rvo-inline-sort">
                        <FormField label="Sorteer resultaten op">
                          <FormField.Select
                            options={[
                              {
                                value: 'Meest relevant',
                                label: 'Meest relevant',
                              },
                              {
                                value: 'Meest recente openingsdatum',
                                label: 'Meest recente openingsdatum',
                              },
                              {
                                value: 'Van A tot Z',
                                label: 'Van A tot Z',
                              },
                            ]}
                          />
                        </FormField>
                      </div>
                    </LayoutFlow>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Partners for International Business (PIB)
                            </a>
                          </Heading>
                          <div className="rvo-project-details">
                            <LayoutFlow gap="xs" row={true}>
                              <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                              <strong>Open voor aanvragen</strong> vanaf 2 januari 2024 tot en met 27 september 2024
                            </LayoutFlow>
                          </div>
                          <span>
                            Programma waarmee Nederlandse bedrijven in een publiek-private samenwerking hun
                            internationale ambities kunnen realiseren.
                          </span>
                        </div>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Borgstelling MKB-kredieten (BMKB)
                            </a>
                          </Heading>

                          <LayoutFlow gap="sm" row={true}>
                            <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                            <strong>Open voor aanvragen </strong> tot 1 juli 2027.
                          </LayoutFlow>
                          <span>
                            Borgstelling voor mkb inclusief starters, om een lening te verkrijgen voor investeringen.
                            Ook voor investeerders die het mkb willen ondersteunen.
                          </span>
                        </div>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Eurostars: subsidie internationale marktgerichte R&D
                            </a>
                          </Heading>

                          <LayoutFlow gap="sm" row={true}>
                            <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                            <strong>Open voor aanvragen</strong> 12 juli 2024 tot en met 12 september 2024
                          </LayoutFlow>
                          <span>
                            Subsidie voor mkb-ondernemers die samen met Europese partners marktgerichte, nieuwe
                            technologieën ontwikkelen.
                          </span>
                        </div>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Eureka: programma internationale marktgerichte R&D
                            </a>
                          </Heading>

                          <LayoutFlow gap="sm" row={true}>
                            <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                            <strong>Open voor aanvragen</strong> Periode van indienen verschilt per call.
                          </LayoutFlow>
                          <span>
                            Financiering voor bedrijven en organisaties die met marktgerichte R&D bijdragen aan
                            economische groei en aan strategische en maatschappelijke oplossingen.
                          </span>
                        </div>

                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Groeifaciliteit
                            </a>
                          </Heading>

                          <LayoutFlow gap="sm" row={true}>
                            <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                            <strong>Open voor aanvragen</strong> 1 januari 2020 tot en met 31 december 2024
                          </LayoutFlow>
                          <span>
                            Garantstelling voor financiers om risicodragende financieringen te verstrekken aan
                            ondernemers.
                          </span>
                        </div>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Garantie Ondernemingsfinanciering (GO)
                            </a>
                          </Heading>

                          <LayoutFlow gap="sm" row={true}>
                            <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                            <strong>Open voor aanvragen</strong> 1 januari 2022 tot en met 13 juni 2025
                          </LayoutFlow>
                          <span>
                            Garantstelling voor (middel)grote ondernemingen die krediet nodig hebben. De GO geeft banken
                            een 50% staatsgarantie op middelgrote en grote leningen.
                          </span>
                        </div>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <div className="rvo-card rvo-card--outline rvo-card--padding-lg">
                      <div className="rvo-card--with-link-indicator">
                        <div className="rvo-card__content rvo-layout-column rvo-layout-gap--xs">
                          <Heading type="h3" noMargins>
                            <a
                              className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                              href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                            >
                              Subsidieregeling praktijkleren
                            </a>
                          </Heading>

                          <LayoutFlow gap="sm" row={true}>
                            <div className="rvo-status-indicator rvo-status-indicator--groen"></div>
                            <strong>Open voor aanvragen</strong> 3 juni 2024 tot en met 17 september 2024
                          </LayoutFlow>
                          <span>
                            Subsidie voor ondernemers die een praktijk- of werkleerplaats aanbieden. De subsidie is een
                            tegemoetkoming in de kosten die een werkgever maakt voor de begeleiding van een leerling of
                            student. Hierdoor krijgen ondernemers beter opgeleid personeel en zijn studenten beter
                            voorbereid op de arbeidsmarkt.
                          </span>
                        </div>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                          role="img"
                          aria-label="Delta naar rechts"
                        ></span>
                      </div>
                    </div>
                    <PageNumberNavigation numberOfPages={30} activePage={1} />
                  </LayoutFlow>
                </LayoutFlow>
              </div>
            </LayoutFlow>
          </div>
        </LayoutFlow>
        <Footer primaryMenu={defaultFooterItems} secondaryMenu={defaultSecondaryFooterItems} maxWidth="lg" />
      </LayoutFlow>
    </body>
  );
};

export default Subsidiewijzer;
