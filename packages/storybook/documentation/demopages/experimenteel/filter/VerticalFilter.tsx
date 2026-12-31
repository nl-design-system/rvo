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
import '../../common/filter.scss';
import { defaultFooterItems } from '../../common/defaultFooterItems';
import { defaultSecondaryFooterItems } from '../../common/defaultSecondaryFooterItems';
import { defaultCountries } from '../../common/defaultCountriesArray';

const VerticalFilter = () => {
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
                label: 'Programmes',

                link: '#',
              },
              {
                label: 'Projects',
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
            <LayoutFlow row={true}>
              <div className="rvo-filter">
                <Fieldset legend="">
                  <details open className="rvo-collapsible-filter">
                    <summary className="rvo-collapsible-filter-label rvo-collapsible-filter-header">
                      <Heading type="h3" noMargins>
                        Filter projects
                      </Heading>
                    </summary>

                    <form className="rvo-form">
                      <LayoutFlow gap="xl">
                        <FormField label="Search projects">
                          <FormField.Text value="study" />
                        </FormField>

                        <LayoutFlow row={true} gap="sm" alignItems="start">
                          <FormField label="From (year)">
                            <FormField.Select
                              options={[
                                {
                                  value: '1998',
                                  label: '1998',
                                },
                                {
                                  value: '1999',
                                  label: '1999',
                                },
                                {
                                  value: '2000',
                                  label: '2000',
                                },
                                {
                                  value: '2001',
                                  label: '2001',
                                },
                                {
                                  value: '2002',
                                  label: '2002',
                                },
                                {
                                  value: '2003',
                                  label: '2003',
                                },
                              ]}
                            />
                          </FormField>
                          <FormField label="Till (year)">
                            <FormField.Select
                              options={[
                                {
                                  value: '1998',
                                  label: '1998',
                                },
                                {
                                  value: '1999',
                                  label: '1999',
                                },
                                {
                                  value: '2000',
                                  label: '2000',
                                },
                                {
                                  value: '2001',
                                  label: '2001',
                                },
                                {
                                  value: '2002',
                                  label: '2002',
                                },
                                {
                                  value: '2003',
                                  label: '2003',
                                },
                              ]}
                            />
                          </FormField>
                          <Button />
                        </LayoutFlow>

                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Filter status</summary>
                          <FormField label="Status">
                            <FormField.CheckboxGroup
                              options={[
                                { id: 'Cancelled', label: 'Cancelled' },
                                { id: 'Closed', label: 'Closed' },
                                { id: 'Finalised', label: 'Finalised' },
                                { id: 'Implementation', label: 'Implementation' },
                                { id: 'Pipeline/identification', label: 'Pipeline/identification' },
                              ]}
                            />
                          </FormField>
                        </details>

                        <details open className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Filter countries</summary>
                          <FormField label="Search countries">
                            <FormField.Text />
                          </FormField>
                          <div className="rvo-collapsible-filter--scroll">
                            <FormField label="Countries">
                              <FormField.CheckboxGroup options={defaultCountries.splice(0, 10)} />
                            </FormField>
                          </div>
                        </details>
                      </LayoutFlow>
                    </form>
                  </details>
                </Fieldset>
              </div>
              <div className="rvo-results">
                <Heading type="h1" fontWeightNormal={true} noMargins={true}>
                  <strong>Projects</strong> <span className="rvo-text rvo-text--subtle rvo-text--md">1487 results</span>
                </Heading>
                <LayoutFlow>
                  <LayoutFlow gap="2xs">
                    <LayoutFlow row={true} gap="sm" wrap={true}>
                      <strong className="rvo-results-active-filters">Active filters</strong>
                      <Button kind="warning-subtle" size="xs" icon="foutmelding" iconPlacement="left">
                        Reset all filters
                      </Button>
                    </LayoutFlow>
                    <LayoutFlow row={true} gap="sm" wrap={true}>
                      <div className="rvo-tag rvo-tag--with-icon rvo-tag--info">
                        <span>
                          Search <strong> study</strong>
                        </span>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-kruis rvo-icon--sm  rvo-link__icon--after"
                          role="img"
                          aria-label="Kruis"
                        ></span>
                      </div>
                      <div className="rvo-tag rvo-tag--with-icon rvo-tag--info">
                        <span>
                          Country<strong> Congo</strong>
                        </span>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-kruis rvo-icon--sm  rvo-link__icon--after"
                          role="img"
                          aria-label="Kruis"
                        ></span>
                      </div>

                      <div className="rvo-tag rvo-tag--with-icon rvo-tag--info">
                        <span>
                          Status<strong> Finalised</strong>
                        </span>
                        <span
                          className="utrecht-icon rvo-icon rvo-icon-kruis rvo-icon--sm  rvo-link__icon--after"
                          role="img"
                          aria-label="Kruis"
                        ></span>
                      </div>
                    </LayoutFlow>
                  </LayoutFlow>
                  <div className="rvo-inline-sort">
                    <FormField label="Sort project on">
                      <FormField.Select
                        options={[
                          {
                            value: 'startdate-closest-now',
                            label: 'Startdate closest to now',
                          },
                          {
                            value: 'startdate-furthest-now',
                            label: 'Startdate furthest from now',
                          },
                          {
                            value: 'lowest-budget-first',
                            label: 'Lowest budget first',
                          },
                          {
                            value: 'biggest-budget-first',
                            label: 'Biggest budget first',
                          },
                        ]}
                      />
                    </FormField>
                  </div>
                  <div className="rvo-card rvo-card--outline rvo-card--padding-sm">
                    <div className="rvo-card--with-link-indicator">
                      <div className="rvo-card__content">
                        <a
                          className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link"
                          href="iframe.html?args=&id=demo-pagina-s-projects-rvo-nl-project--default&viewMode=story"
                        >
                          Sector Study Poultry Democratic Republic of the Congo (DR Congo)
                        </a>
                        <div className="rvo-project-details">
                          <span>Programme: </span>
                          <strong>PSD Toolkit – Phase 1</strong>
                          <br />
                          <span>Country: </span>
                          <strong>Congo (the Democratic Republic of the)</strong>
                          <br />
                          <span>Total budget: </span>
                          <strong>€36,300</strong>
                          <br />
                          <span>Status: </span>
                          <strong>Finalized</strong>
                        </div>
                      </div>
                      <span
                        className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                        role="img"
                        aria-label="Delta naar rechts"
                      ></span>
                    </div>
                  </div>
                  <div className="rvo-card rvo-card--outline rvo-card--padding-sm">
                    <div className="rvo-card--with-link-indicator">
                      <div className="rvo-card__content">
                        <a className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link" href="#">
                          Orange Corners Strategy Days
                        </a>
                        <div className="rvo-project-details">
                          <span>Programme: </span>
                          <strong>PSD Toolkit – Phase 2</strong>
                          <br />
                          <span>Country: </span>
                          <strong>
                            Angola, Congo (the Democratic Republic of the), Côte d'Ivoire, Algeria, Egypt, Ghana, Iraq,
                            Morocco, Mozambique, Nigeria, Sudan (the), Senegal, South Africa
                          </strong>
                          <br />
                          <span>Total budget: </span>
                          <strong>€0</strong>
                          <br />
                          <span>Status: </span>
                          <strong>Cancelled</strong>
                        </div>
                      </div>
                      <span
                        className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                        role="img"
                        aria-label="Delta naar rechts"
                      ></span>
                    </div>
                  </div>
                  <div className="rvo-card rvo-card--outline rvo-card--padding-sm">
                    <div className="rvo-card--with-link-indicator">
                      <div className="rvo-card__content">
                        <a className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link" href="#">
                          Pilot Access to Finance – Digitalisation Guarantee Fund
                        </a>
                        <div className="rvo-project-details">
                          <span>Programme: </span>
                          <strong>PSD Toolkit – Phase 2</strong>
                          <br />
                          <span>Country: </span>
                          <strong>Congo (the Democratic Republic of the)</strong>
                          <br />
                          <span>Total budget: </span>
                          <strong>€24,990</strong>
                          <br />
                          <span>Status: </span>
                          <strong>Implementation</strong>
                        </div>
                      </div>
                      <span
                        className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--sm rvo-icon--hemelblauw rvo-card__link-indicator"
                        role="img"
                        aria-label="Delta naar rechts"
                      ></span>
                    </div>
                  </div>
                  <div className="rvo-card rvo-card--outline rvo-card--padding-sm">
                    <div className="rvo-card--with-link-indicator">
                      <div className="rvo-card__content">
                        <a className="rvo-link rvo-card__link rvo-link--no-underline rvo-card__full-card-link" href="#">
                          K2K Entrepreneurship curriculum DR Congo
                        </a>
                        <div className="rvo-project-details">
                          <span>Programme: </span>
                          <strong>PSD Toolkit – Phase 2</strong>
                          <br />
                          <span>Country: </span>
                          <strong>Congo (the Democratic Republic of the)</strong>
                          <br />
                          <span>Total budget: </span>
                          <strong>€107,500</strong>
                          <br />
                          <span>Status: </span>
                          <strong>Finalized</strong>
                        </div>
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
              </div>
            </LayoutFlow>
          </div>
        </LayoutFlow>
        <Footer primaryMenu={defaultFooterItems} secondaryMenu={defaultSecondaryFooterItems} maxWidth="lg" />
      </LayoutFlow>
    </body>
  );
};

export default VerticalFilter;
