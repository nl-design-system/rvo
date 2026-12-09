import { ActionGroup, DataList, Heading, LayoutFlow, Link } from '@nl-rvo/component-library-react';
import { Paginakop, Paginavoet, StappenLayout } from './Gemeenschappelijk';
import { useTaal } from './taal/taal';
import { useDemoControls } from './useDemoControls';
import { URL_PROJECTGEGEVENS, URL_VOORBEREIDING } from './urls';

const ControleerGegevens = () => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.controleerGegevens;

  const wijzigGegeven = (label: string, waarde: string) => (
    <>
      <dt>{label}</dt>
      <dd className="rvo-layout-column rvo-layout-gap--2xs">
        <span>{waarde}</span>
        <Link href="#" iconPlacement="left" icon="bewerken" noUnderline={true}>
          {tekst.wijzigen}
        </Link>
      </dd>
    </>
  );

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} />

      <StappenLayout t={t} huidig="gegevens">
        <LayoutFlow gap="xl">
          <div>
            <Link href={URL_VOORBEREIDING} iconPlacement="left" icon="terug" noUnderline={true}>
              {t.vorigeStap}
            </Link>
            <Heading type="h1">{tekst.kop}</Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">{tekst.intro}</p>
          </div>

          <LayoutFlow gap="sm">
            <Heading type="h2" noMargins={true}>
              {tekst.zelfWijzigen}
            </Heading>
            <dl className="rvo-data-list">
              {wijzigGegeven(tekst.email, 'marja.debie@powerbod.nl')}
              {wijzigGegeven(tekst.iban, 'NL91 ABNA 0417 1643 00')}
            </dl>
            <p className="rvo-paragraph rvo-paragraph--no-spacing">{tekst.bronMijnRvo}</p>
          </LayoutFlow>

          <LayoutFlow gap="sm">
            <Heading type="h2" noMargins={true}>
              {tekst.nietZelfWijzigen}
            </Heading>
            <DataList>
              <DataList.Item label={tekst.bedrijfsnaam} value="Powerbod B.V." />
              <DataList.Item label={tekst.adres} value="Energieweg 42, 2909 LV Rotterdam" />
              <DataList.Item label={tekst.kvk} value="63847291" />
            </DataList>
            <p className="rvo-paragraph rvo-paragraph--no-spacing">{tekst.bronKvk}</p>
            <p className="rvo-paragraph rvo-paragraph--no-spacing">
              <Link href="#">{tekst.contactLink}</Link>
              {tekst.contactNa}
            </p>
          </LayoutFlow>

          <ActionGroup>
            <Link href={URL_PROJECTGEGEVENS} callToAction={true}>
              {t.volgendeStap}
            </Link>
          </ActionGroup>
        </LayoutFlow>
      </StappenLayout>

      <Paginavoet t={t} />
    </body>
  );
};

export default ControleerGegevens;
