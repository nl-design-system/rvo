import {
  ActionGroup,
  Alert,
  Button,
  DataList,
  Footer,
  Grid,
  Header,
  Heading,
  LayoutFlow,
  Link,
  List,
  MaxWidthLayout,
  MenuBar,
  ProgressTracker,
  SkipLink,
} from '@nl-rvo/component-library-react';
import { defaultSecondaryFooterItems } from '../../common/defaultSecondaryFooterItems';
import { useEffect, useRef, useState } from 'react';
import { bijenkastTitle, getBijenkasten } from './bijenkastenStorage';
import { getOffertes, getTekeningen } from './documentenStorage';
import { getPanden } from './pandenStorage';
import { getProject } from './projectStorage';
import { useDemoControls } from './useDemoControls';

const URL_VOORBEREIDING =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-voordat-u-begint-met-aanvragen--default&viewMode=story';
const URL_GEGEVENS = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-controleer-gegevens--default&viewMode=story';
const URL_PROJECTGEGEVENS =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-projectgegevens--default&viewMode=story';
const URL_PANDEN = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-panden--default&viewMode=story';
const URL_PAND_TOEVOEGEN =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-pand-toevoegen--default&viewMode=story';
const URL_DOCUMENTEN = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-documenten--default&viewMode=story';
const URL_CONTROLEREN =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-controleren-en-versturen--default&viewMode=story';
const URL_BEVESTIGING = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-bevestiging--default&viewMode=story';

const formatDate = (iso: string): string => {
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
};

interface SubmitError {
  label: string;
  href: string;
}

const ControlerenIndienen = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1020);
  useDemoControls();
  const [showErrors, setShowErrors] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const project = getProject();
  const panden = getPanden();
  const bijenkasten = getBijenkasten();
  const offertes = getOffertes();
  const tekeningen = getTekeningen();

  const submitErrors: SubmitError[] = [
    ...(!project ? [{ label: 'Vul de projectgegevens in', href: URL_PROJECTGEGEVENS }] : []),
    ...(panden.length === 0 ? [{ label: 'Voeg een gebouw toe', href: URL_PAND_TOEVOEGEN }] : []),
    ...(panden.length > 0 && bijenkasten.length === 0
      ? [{ label: 'Voeg een bijenkast toe aan een gebouw', href: URL_PANDEN }]
      : []),
    ...(offertes.length === 0 ? [{ label: 'Voeg een offerte toe', href: URL_DOCUMENTEN }] : []),
    ...(tekeningen.length === 0 ? [{ label: 'Voeg een tekening toe', href: URL_DOCUMENTEN }] : []),
  ];

  const handleVersturen = () => {
    if (submitErrors.length > 0) {
      setShowErrors(true);
      setTimeout(() => errorSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      return;
    }
    window.location.href = URL_BEVESTIGING;
  };

  const progressSteps = [
    {
      state: 'completed' as const,
      label: 'Controleer gegevens',
      link: URL_GEGEVENS,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (project ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Projectgegevens',
      link: URL_PROJECTGEGEVENS,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (panden.length > 0 && bijenkasten.length > 0 ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Gebouwen',
      link: URL_PANDEN,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (offertes.length > 0 && tekeningen.length > 0 ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Documenten',
      link: URL_DOCUMENTEN,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: 'doing' as const,
      label: 'Controleren en versturen',
      link: URL_CONTROLEREN,
      size: 'md' as const,
      line: 'none' as const,
    },
  ];

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 1020);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <body className="rvo-theme rvo-responsive">
      <SkipLink textContent="Ga naar stappen" anchorLink="#stappen" />
      <SkipLink textContent="Ga naar inhoud" anchorLink="#inhoud" />
      <Header />
      <div className="rvo-padding-inline-end--sm rvo-padding-inline-start--sm">
        <MenuBar
          items={[
            { label: 'Bijen op het dak subsidie (FSSBD)', link: URL_VOORBEREIDING },
            { align: 'right', label: 'Hulp & Contact', link: '#' },
            { align: 'right', label: 'English', icon: 'wereldbol', link: '#' },
            { align: 'right', label: 'Marja de Bie', link: '#', icon: 'user' },
          ]}
          size="lg"
          useIcons={true}
          iconPlacement="before"
          maxWidth="md"
          horizontalRule={true}
        />
      </div>

      <MaxWidthLayout size="md" className="rvo-padding-block-start--2xl rvo-padding-block-end--3xl">
        <Grid
          columns={isDesktop ? 'two' : 'one'}
          gap="2xl"
          division={isDesktop ? '1fr 3fr' : undefined}
          className="rvo-padding-inline-start--md rvo-padding-inline-end--md"
        >
          <aside id="stappen" tabIndex={-1}>
            <ProgressTracker steps={progressSteps} />
          </aside>

          <main id="inhoud" tabIndex={-1}>
            <LayoutFlow gap="xl">
              <div>
                <Link href={URL_DOCUMENTEN} iconPlacement="left" icon="terug" noUnderline={true}>
                  Vorige stap
                </Link>
                <Heading type="h1">Controleren en versturen</Heading>
                <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">
                  Controleer uw gegevens voordat u de aanvraag indient. Kloppen de gegevens niet? Pas ze dan aan via de
                  knoppen hieronder.
                </p>
              </div>

              {showErrors && submitErrors.length > 0 && (
                <div ref={errorSummaryRef} tabIndex={-1}>
                  <Alert kind="error" padding="md">
                    <strong>
                      De aanvraag is niet compleet. Vul de ontbrekende gegevens in om de aanvraag te versturen.
                    </strong>
                    <ul className="rvo-ul rvo-ul--no-margin rvo-ul--no-padding">
                      {submitErrors.map((err, i) => (
                        <li key={i}>
                          <a href={err.href} className="rvo-link rvo-link--donkerblauw">
                            {err.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </Alert>
                </div>
              )}

              <LayoutFlow gap="lg">
                <div>
                  <Heading type="h2">Projectgegevens</Heading>
                  {project ? (
                    <DataList>
                      <DataList.Item label="Naam van uw project" value={project.naam} />
                      <DataList.Item
                        label="Beschrijving van uw project"
                        value={project.omschrijving || 'Niet ingevuld'}
                      />
                      <DataList.Item label="Startdatum" value={formatDate(project.startdatum)} />
                    </DataList>
                  ) : (
                    <Alert kind="warning" padding="md">
                      Geen projectgegevens opgegeven.
                    </Alert>
                  )}
                  <div className="rvo-margin-block-start--md">
                    <Link href={URL_PROJECTGEGEVENS} iconPlacement="left" icon="bewerken" noUnderline={true}>
                      Projectgegevens wijzigen
                    </Link>
                  </div>
                </div>

                <hr className="rvo-hr" />

                <div>
                  <Heading type="h2">Gebouwen</Heading>
                  {panden.length > 0 ? (
                    <LayoutFlow gap="md">
                      {panden.map((pand, index) => (
                        <div key={index}>
                          <Heading type="h3">
                            {pand.straatnaam} {pand.huisnummer}, {pand.postcode} {pand.plaatsnaam}
                          </Heading>
                          <DataList>
                            <DataList.Item label="Daktype" value={pand.daktype} />
                            <DataList.Item label="Dakoppervlak" value={`${pand.dakoppervlak} m²`} />
                            <DataList.Item label="Bereikbaar" value={pand.bereikbaar} />
                          </DataList>
                        </div>
                      ))}
                    </LayoutFlow>
                  ) : null}
                  <div className="rvo-margin-block-start--md">
                    {panden.length > 0 ? (
                      <Link href={URL_PANDEN} iconPlacement="left" icon="bewerken" noUnderline={true}>
                        Gebouwen wijzigen
                      </Link>
                    ) : (
                      <Link href={URL_PAND_TOEVOEGEN} iconPlacement="left" icon="plus" noUnderline={true}>
                        Gebouw toevoegen
                      </Link>
                    )}
                  </div>
                </div>

                <hr className="rvo-hr" />

                <div>
                  <Heading type="h2">Bijenkasten</Heading>
                  {bijenkasten.length > 0 ? (
                    <LayoutFlow gap="md">
                      {bijenkasten.map((bijenkast, index) => (
                        <div key={index}>
                          <Heading type="h3">{bijenkastTitle(bijenkast.aantalKasten, bijenkast.typeBijenkast)}</Heading>
                          <DataList>
                            <DataList.Item
                              label="Gebouw"
                              value={`${panden[bijenkast.pandIndex].straatnaam} ${panden[bijenkast.pandIndex].huisnummer}, ${panden[bijenkast.pandIndex].plaatsnaam}`}
                            />
                            <DataList.Item label="Type" value={bijenkast.typeBijenkast} />
                            <DataList.Item label="Oppervlakte" value={`${bijenkast.oppervlakte} m²`} />
                            <DataList.Item
                              label="Aantal"
                              value={`${bijenkast.aantalKasten} ${Number(bijenkast.aantalKasten) === 1 ? 'kast' : 'kasten'}`}
                            />
                          </DataList>
                        </div>
                      ))}
                    </LayoutFlow>
                  ) : null}
                  <div className="rvo-margin-block-start--md">
                    <Link href={URL_PANDEN} iconPlacement="left" icon="bewerken" noUnderline={true}>
                      Bijenkasten wijzigen
                    </Link>
                  </div>
                </div>

                <hr className="rvo-hr" />

                <div>
                  <Heading type="h2">Documenten</Heading>
                  <LayoutFlow gap="md">
                    <div>
                      <Heading type="h3">Offertes</Heading>
                      {offertes.length > 0 ? (
                        <List type="unordered" noMargin={true} items={offertes.map((doc) => doc.bestandsnaam)} />
                      ) : (
                        <Alert kind="warning" padding="md">
                          Er zijn nog geen offertes geüpload.
                        </Alert>
                      )}
                    </div>
                    <div>
                      <Heading type="h3">Tekeningen</Heading>
                      {tekeningen.length > 0 ? (
                        <List type="unordered" noMargin={true} items={tekeningen.map((doc) => doc.bestandsnaam)} />
                      ) : (
                        <Alert kind="warning" padding="md">
                          Er zijn nog geen tekeningen geüpload.
                        </Alert>
                      )}
                    </div>
                  </LayoutFlow>
                  <div className="rvo-margin-block-start--md">
                    <Link href={URL_DOCUMENTEN} iconPlacement="left" icon="bewerken" noUnderline={true}>
                      Documenten wijzigen
                    </Link>
                  </div>
                </div>
              </LayoutFlow>

              <ActionGroup>
                <Button kind="primary" size="md" onClick={handleVersturen}>
                  Aanvraag versturen
                </Button>
              </ActionGroup>
            </LayoutFlow>
          </main>
        </Grid>
      </MaxWidthLayout>

      <Footer
        secondaryMenu={[
          ...defaultSecondaryFooterItems,
          { content: 'Demo', link: '#demo' },
          { content: 'Reset', link: '#reset' },
        ]}
        maxWidth="md"
      />
    </body>
  );
};

export default ControlerenIndienen;
