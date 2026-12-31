import {
  Button,
  Fieldset,
  Footer,
  Header,
  Heading,
  Icon,
  LayoutFlow,
  MenuBar,
  PageNumberNavigation,
  FormField,
} from '@nl-rvo/component-library-react';
import '../../common/filter.scss';
import { defaultFooterItems } from '../../common/defaultFooterItems';
import { defaultSecondaryFooterItems } from '../../common/defaultSecondaryFooterItems';
import { defaultCountries } from '../../common/defaultCountriesArray';

const Filter = () => {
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
          <main className="rvo-max-width-layout rvo-max-width-layout--sm">
            <Heading type="h1" noMargins={true}>
              Projects
            </Heading>
            <LayoutFlow gap="xl">
              <div className="rvo-content">
                <p className="rvo-text rvo-text--no-margins">
                  Data reported to the IATI registry since January 2015. Find open data on development aid projects
                  executed by the{' '}
                  <a href="https://english.rvo.nl" className="rvo-link">
                    Netherlands Enterprise Agency (RVO)
                  </a>{' '}
                  and funded by the Netherlands Ministry of Foreign Affairs e.a. Watch this video to discover how the
                  International Aid Transparency Initiative (IATI) helps make information about development and
                  humanitarian spending easier to access, use and understand.
                </p>
                <p className="rvo-text rvo-text--no-margins">
                  <strong>Disclaimer</strong>
                  <br />
                  This site is launched in February 2020 and is being updated constantly. The data is under constant
                  scrutiny and is by no means legally binding. The IATI datasets are updated daily. Questions about the
                  data and the projects?{' '}
                  <a href="mailto:iati@rvo.nl" className="rvo-link rvo-link--donkerblauw">
                    iati@rvo.nl
                  </a>
                </p>
              </div>
            </LayoutFlow>
          </main>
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
                      <LayoutFlow gap="md">
                        <FormField label="Search Project">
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
                        </LayoutFlow>

                        <details className="rvo-collapsible-filter">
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
                          <hr className="rvo-hr" />
                        </details>

                        <details className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Filter countries</summary>

                          <FormField label="Frequently used countries">
                            <FormField.CheckboxGroup
                              options={[
                                { id: 'Poland', label: 'Poland' },
                                { id: 'Peru', label: 'Peru' },
                                { id: 'Netherlands', label: 'Netherlands' },
                                { id: 'Angola', label: 'Angola' },
                                { id: 'Qatar', label: 'Qatar' },
                              ]}
                            />
                          </FormField>
                          <details className="rvo-collapsible-filter">
                            {' '}
                            <summary className="rvo-collapsible-filter-label">
                              <Icon icon="plus"></Icon>
                              All countries sorted alphabetically
                            </summary>
                            <FormField label="All countries">
                              <FormField.CheckboxGroup options={defaultCountries.splice(0, 10)} />
                            </FormField>
                          </details>
                          <hr className="rvo-hr" />
                        </details>

                        <details className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Filter sector</summary>
                          <FormField label="Frequently used sectors">
                            <FormField.CheckboxGroup
                              options={[
                                {
                                  id: 'Advanced technical and managerial training',
                                  label: 'Advanced technical and managerial training',
                                },
                                { id: 'Agrarian reform', label: 'Agrarian reform' },
                                {
                                  id: 'Agricultural alternative development',
                                  label: 'Agricultural alternative development',
                                },
                                { id: 'Agricultural co-operatives', label: 'Agricultural co-operatives' },
                                { id: 'Agricultural development', label: 'Agricultural development' },
                              ]}
                            />
                          </FormField>
                          <details className="rvo-collapsible-filter">
                            {' '}
                            <summary className="rvo-collapsible-filter-label">
                              <Icon icon="plus"></Icon>
                              All sectors sorted alphabetically
                            </summary>
                            <FormField label="Sector">
                              <FormField.CheckboxGroup
                                options={[
                                  {
                                    id: 'Advanced technical and managerial training',
                                    label: 'Advanced technical and managerial training',
                                  },
                                  { id: 'Agrarian reform', label: 'Agrarian reform' },
                                  {
                                    id: 'Agricultural alternative development',
                                    label: 'Agricultural alternative development',
                                  },
                                  { id: 'Agricultural co-operatives', label: 'Agricultural co-operatives' },
                                  { id: 'Agricultural development', label: 'Agricultural development' },
                                  { id: 'Agricultural co-operatives', label: 'Agricultural co-operatives' },
                                  { id: 'Agricultural education/training', label: 'Agricultural education/training' },
                                ]}
                              />
                            </FormField>
                          </details>
                          <hr className="rvo-hr" />
                        </details>

                        <details className="rvo-collapsible-filter">
                          <summary className="rvo-collapsible-filter-label">Project Partner organisation</summary>

                          <FormField label="Frequently used Project Partner organisations">
                            <FormField.CheckboxGroup
                              options={[
                                { id: '4 Fruit Company B.V.', label: '4 Fruit Company B.V.' },
                                { id: '4 Returns Partners B.V.', label: '4 Returns Partners B.V.' },
                                { id: '4Wieler', label: '4Wieler' },
                                { id: '21st Century Informatics BV', label: '21st Century Informatics BV' },
                                { id: '33 Asset Management B.V.', label: '33 Asset Management B.V.' },
                              ]}
                            />
                          </FormField>
                          <details className="rvo-collapsible-filter">
                            {' '}
                            <summary className="rvo-collapsible-filter-label">
                              <Icon icon="plus"></Icon>
                              All Project Partner organisations
                            </summary>
                            <FormField label="All Project Partner organisations">
                              <FormField.CheckboxGroup
                                options={[
                                  { id: 'Stichting Het Groene Woudt', label: 'Stichting Het Groene Woudt' },
                                  { id: '.FABRIC', label: '.FABRIC' },
                                  { id: '2Bglobal B.V.', label: '2Bglobal B.V.' },
                                  { id: '2BGlobal V.O.F.', label: '2BGlobal V.O.F.' },
                                  {
                                    id: '2M VIETNAM MEDIA JOINT STOCK COMPANY',
                                    label: '2M VIETNAM MEDIA JOINT STOCK COMPANY',
                                  },
                                  { id: '3hi Africa', label: '3hi Africa' },
                                  { id: '3StarLobby', label: '3StarLobby' },
                                  { id: '4 Fruit Company B.V.', label: '4 Fruit Company B.V.' },
                                  { id: '4 Returns Partners B.V.', label: '4 Returns Partners B.V.' },
                                  { id: '4Wieler', label: '4Wieler' },
                                  { id: '21st Century Informatics BV', label: '21st Century Informatics BV' },
                                  { id: '33 Asset Management B.V.', label: '33 Asset Management B.V.' },
                                ]}
                              />
                            </FormField>
                          </details>
                          <hr className="rvo-hr" />
                        </details>
                      </LayoutFlow>
                    </form>
                  </details>
                  <br />
                  <Button>Apply filters</Button>
                </Fieldset>
              </div>
              <div className="rvo-results">
                <Heading type="h2" fontWeightNormal={true} noMargins={true}>
                  <strong>4817</strong> projects found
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
                    <FormField label="Sort projects on">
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

export default Filter;
