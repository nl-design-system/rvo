import { Alert, Heading, LayoutFlow, Link, MaxWidthLayout } from '@nl-rvo/component-library-react';
import { Paginakop, Paginavoet } from './Gemeenschappelijk';
import { useTaal } from './taal/taal';
import { useDemoControls } from './useDemoControls';

const Bevestiging = () => {
  useDemoControls();
  const { t } = useTaal();

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} skipLinks={false} />

      <MaxWidthLayout
        size="sm"
        className="rvo-max-width-layout-inline-padding--md rvo-padding-block-start--2xl rvo-padding-block-end--3xl"
      >
        <LayoutFlow gap="xl">
          <Alert kind="success" padding="md">
            <strong>{t.bevestiging.verstuurd}</strong>
          </Alert>

          <LayoutFlow gap="xs">
            <Heading type="h1" noMargins={true}>
              {t.bevestiging.kop}
            </Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">{t.bevestiging.intro}</p>
          </LayoutFlow>

          <LayoutFlow gap="xs">
            <Heading type="h2" noMargins={true}>
              {t.bevestiging.nummerKop}
            </Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-text--bold rvo-paragraph--lg">FSSBD-2026-00547</p>
            <p className="rvo-paragraph rvo-paragraph--no-spacing">{t.bevestiging.nummerTekst}</p>
          </LayoutFlow>

          <LayoutFlow gap="sm">
            <Heading type="h2" noMargins={true}>
              {t.bevestiging.watNuKop}
            </Heading>
            <ol className="rvo-ol rvo-ol--no-margin rvo-ol--no-padding">
              {t.bevestiging.watNu.map((tekst) => (
                <li key={tekst}>{tekst}</li>
              ))}
            </ol>
          </LayoutFlow>

          <LayoutFlow gap="xs">
            <Heading type="h2" noMargins={true}>
              {t.bevestiging.vragenKop}
            </Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing">
              {t.bevestiging.vragen.voor}
              <a href="#" className="rvo-link">
                {t.bevestiging.vragen.link}
              </a>
              {t.bevestiging.vragen.na}
            </p>
          </LayoutFlow>

          <Link href="#" iconPlacement="left" icon="terug" noUnderline={true}>
            {t.bevestiging.naarAanvragen}
          </Link>
        </LayoutFlow>
      </MaxWidthLayout>

      <Paginavoet t={t} />
    </body>
  );
};

export default Bevestiging;
