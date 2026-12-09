import { Alert, Heading, LayoutFlow, Link } from '@nl-rvo/component-library-react';
import { getBijenkasten } from './bijenkastenStorage';
import { getOffertes, getTekeningen } from './documentenStorage';
import { Paginakop, Paginavoet } from './Gemeenschappelijk';
import { getPanden } from './pandenStorage';
import { getProject } from './projectStorage';
import { useTaal } from './taal/taal';
import { useDemoControls } from './useDemoControls';
import { URL_CONTROLEREN, URL_DOCUMENTEN, URL_GEGEVENS, URL_PANDEN } from './urls';

const SUBSIDIEPAGINA = 'iframe.html?args=&id=pagina-s-voorbeelden-www-subsidiepagina--default&viewMode=story';

const getLastActiveUrl = (): string => {
  const project = getProject();
  if (!project) return URL_GEGEVENS;
  if (getPanden().length === 0) return URL_PANDEN;
  if (getBijenkasten().length === 0) return URL_PANDEN;
  if (getOffertes().length === 0 || getTekeningen().length === 0) return URL_DOCUMENTEN;
  return URL_CONTROLEREN;
};

const VoordatUBegint = () => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.voordatUBegint;

  const project = getProject();
  const hasExistingData = !!project || getPanden().length > 0 || getBijenkasten().length > 0;

  const externeLink = (anker: string, label: string) => (
    <a href={`${SUBSIDIEPAGINA}#${anker}`} className="rvo-link" target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} voorbereidingUrl="#" skipLinks={false} />

      <main className="rvo-max-width-layout rvo-max-width-layout--sm rvo-max-width-layout-inline-padding--md rvo-padding-block-end--3xl rvo-padding-block-start--2xl">
        <LayoutFlow gap="xl">
          {hasExistingData && (
            <Alert kind="warning" padding="md">
              {tekst.openstaandFormulier}{' '}
              <a href={getLastActiveUrl()} className="rvo-link rvo-link--donkerblauw">
                {tekst.gaVerder}
              </a>
            </Alert>
          )}

          <LayoutFlow gap="xs">
            <Heading type="h1" noMargins={true}>
              {t.titel}
            </Heading>
            <Heading type="h2" noMargins={true}>
              {tekst.kop}
            </Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--zwart rvo-paragraph--lg rvo-text--bold">
              {tekst.intro}
            </p>
          </LayoutFlow>

          <LayoutFlow gap="sm">
            <Heading type="h3" noMargins={true}>
              {tekst.voorbereidingen}
            </Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing">{tekst.voorbereidingenIntro}</p>
            <ol className="rvo-ol rvo-ol--no-margin rvo-ol--no-padding">
              <li>
                {tekst.stap1.voor}
                {externeLink('krijgt-u-subsidie', tekst.stap1.link)}
                {tekst.stap1.na}
              </li>
              <li>
                {tekst.stap2.voor}
                {externeLink('voorwaarden', tekst.stap2.link)}
                {tekst.stap2.na}
              </li>
              <li>
                {tekst.stap3.voor}
                {externeLink('uw-aanvraag-voorbereiden', tekst.stap3.link)}
                {tekst.stap3.na}
              </li>
              <li>{tekst.stap4}</li>
            </ol>
          </LayoutFlow>

          <div className="rvo-action-group">
            <Link href={URL_GEGEVENS} callToAction={true}>
              {tekst.start}
            </Link>
          </div>
        </LayoutFlow>
      </main>

      <Paginavoet t={t} />
    </body>
  );
};

export default VoordatUBegint;
