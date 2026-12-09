import {
  ActionGroup,
  DataList,
  Footer,
  Grid,
  Header,
  Heading,
  LayoutFlow,
  Link,
  MaxWidthLayout,
  MenuBar,
  ProgressTracker,
  SkipLink,
} from '@nl-rvo/component-library-react';
import { defaultSecondaryFooterItems } from '../../common/defaultSecondaryFooterItems';
import { useEffect, useState } from 'react';
import { getBijenkasten } from './bijenkastenStorage';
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
const URL_DOCUMENTEN = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-documenten--default&viewMode=story';
const URL_CONTROLEREN =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-controleren-en-versturen--default&viewMode=story';

const ControleerGegevens = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1020);
  useDemoControls();

  const projectCompleted = !!getProject();
  const pandenCompleted = getPanden().length > 0 && getBijenkasten().length > 0;
  const documentenCompleted = getOffertes().length > 0 && getTekeningen().length > 0;

  const progressSteps = [
    {
      state: 'doing' as const,
      label: 'Controleer gegevens',
      link: URL_GEGEVENS,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (projectCompleted ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Projectgegevens',
      link: URL_PROJECTGEGEVENS,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (pandenCompleted ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Gebouwen',
      link: URL_PANDEN,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (documentenCompleted ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Documenten',
      link: URL_DOCUMENTEN,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: 'incomplete' as const,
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
                <Link href={URL_VOORBEREIDING} iconPlacement="left" icon="terug" noUnderline={true}>
                  Vorige stap
                </Link>
                <Heading type="h1">Controleer uw gegevens</Heading>
                <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">
                  Omdat u bent ingelogd, hebben wij de volgende gegevens al van u. Kloppen deze niet meer? Wijzig ze dan
                  voordat u verdergaat met aanvragen.
                </p>
              </div>

              <LayoutFlow gap="sm">
                <Heading type="h2" noMargins={true}>
                  Gegevens die u zelf kunt wijzigen
                </Heading>
                <dl className="rvo-data-list">
                  <dt>E-mailadres</dt>
                  <dd className="rvo-layout-column rvo-layout-gap--2xs">
                    <span>marja.debie@powerbod.nl</span>
                    <Link href="#" iconPlacement="left" icon="bewerken" noUnderline={true}>
                      Wijzigen
                    </Link>
                  </dd>
                  <dt>IBAN rekeningnummer</dt>
                  <dd className="rvo-layout-column rvo-layout-gap--2xs">
                    <span>NL91 ABNA 0417 1643 00</span>
                    <Link href="#" iconPlacement="left" icon="bewerken" noUnderline={true}>
                      Wijzigen
                    </Link>
                  </dd>
                </dl>
                <p className="rvo-paragraph rvo-paragraph--no-spacing">Bron: uw gegevens in Mijn RVO</p>
              </LayoutFlow>

              <LayoutFlow gap="sm">
                <Heading type="h2" noMargins={true}>
                  Gegevens die u niet zelf kunt wijzigen
                </Heading>
                <DataList>
                  <DataList.Item label="Bedrijfsnaam" value="Powerbod B.V." />
                  <DataList.Item label="Adres" value="Energieweg 42, 2909 LV Rotterdam" />
                  <DataList.Item label="KVK-nummer" value="63847291" />
                </DataList>
                <p className="rvo-paragraph rvo-paragraph--no-spacing">
                  Bron: Handelsregister van de Kamer van Koophandel (KVK)
                </p>
                <p className="rvo-paragraph rvo-paragraph--no-spacing">
                  <Link href="#">Neem contact met ons op</Link> als u deze gegevens wilt wijzigen.
                </p>
              </LayoutFlow>

              <ActionGroup>
                <Link href={URL_PROJECTGEGEVENS} callToAction={true}>
                  Volgende stap
                </Link>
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

export default ControleerGegevens;
