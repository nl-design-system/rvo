import { ActionGroup, Alert, Button, DataList, Heading, LayoutFlow, Link, List } from '@nl-rvo/component-library-react';
import { useRef, useState } from 'react';
import { getBijenkasten } from './bijenkastenStorage';
import { getOffertes, getTekeningen } from './documentenStorage';
import { Paginakop, Paginavoet, StappenLayout } from './Gemeenschappelijk';
import { getPanden } from './pandenStorage';
import { getProject } from './projectStorage';
import { useTaal } from './taal/taal';
import { useDemoControls } from './useDemoControls';
import { URL_BEVESTIGING, URL_DOCUMENTEN, URL_PAND_TOEVOEGEN, URL_PANDEN, URL_PROJECTGEGEVENS } from './urls';

const formatDate = (iso: string): string => {
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
};

interface SubmitError {
  label: string;
  href: string;
}

const ControlerenIndienen = () => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.controleren;
  const [showErrors, setShowErrors] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const project = getProject();
  const panden = getPanden();
  const bijenkasten = getBijenkasten();
  const offertes = getOffertes();
  const tekeningen = getTekeningen();

  const submitErrors: SubmitError[] = [
    ...(!project ? [{ label: tekst.ontbreekt.project, href: URL_PROJECTGEGEVENS }] : []),
    ...(panden.length === 0 ? [{ label: tekst.ontbreekt.pand, href: URL_PAND_TOEVOEGEN }] : []),
    ...(panden.length > 0 && bijenkasten.length === 0 ? [{ label: tekst.ontbreekt.bijenkast, href: URL_PANDEN }] : []),
    ...(offertes.length === 0 ? [{ label: tekst.ontbreekt.offerte, href: URL_DOCUMENTEN }] : []),
    ...(tekeningen.length === 0 ? [{ label: tekst.ontbreekt.tekening, href: URL_DOCUMENTEN }] : []),
  ];

  const handleVersturen = () => {
    if (submitErrors.length > 0) {
      setShowErrors(true);
      setTimeout(() => errorSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      return;
    }
    window.location.href = URL_BEVESTIGING;
  };

  const bijenkastNaam = (aantal: string, type: string) =>
    t.bijenkastTitel(aantal, t.bijenkastTypen[type] ?? { een: type, meer: type });

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} />

      <StappenLayout t={t} huidig="controleren">
        <LayoutFlow gap="xl">
          <div>
            <Link href={URL_DOCUMENTEN} iconPlacement="left" icon="terug" noUnderline={true}>
              {t.vorigeStap}
            </Link>
            <Heading type="h1">{tekst.kop}</Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">{tekst.intro}</p>
          </div>

          {showErrors && submitErrors.length > 0 && (
            <div ref={errorSummaryRef} tabIndex={-1}>
              <Alert kind="error" padding="md">
                <strong>{tekst.onvolledig}</strong>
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
              <Heading type="h2">{tekst.projectgegevens}</Heading>
              {project ? (
                <DataList>
                  <DataList.Item label={tekst.naam} value={project.naam} />
                  <DataList.Item label={tekst.beschrijving} value={project.omschrijving || t.nietIngevuld} />
                  <DataList.Item label={tekst.startdatum} value={formatDate(project.startdatum)} />
                </DataList>
              ) : (
                <Alert kind="warning" padding="md">
                  {tekst.geenProject}
                </Alert>
              )}
              <div className="rvo-margin-block-start--md">
                <Link href={URL_PROJECTGEGEVENS} iconPlacement="left" icon="bewerken" noUnderline={true}>
                  {tekst.projectWijzigen}
                </Link>
              </div>
            </div>

            <hr className="rvo-hr" />

            <div>
              <Heading type="h2">{tekst.gebouwen}</Heading>
              {panden.length > 0 ? (
                <LayoutFlow gap="md">
                  {panden.map((pand, index) => (
                    <div key={index}>
                      <Heading type="h3">
                        {pand.straatnaam} {pand.huisnummer}, {pand.postcode} {pand.plaatsnaam}
                      </Heading>
                      <DataList>
                        <DataList.Item label={tekst.daktype} value={t.daktypen[pand.daktype] ?? pand.daktype} />
                        <DataList.Item label={tekst.dakoppervlak} value={`${pand.dakoppervlak} m²`} />
                        <DataList.Item label={tekst.bereikbaar} value={t.jaNee[pand.bereikbaar] ?? pand.bereikbaar} />
                      </DataList>
                    </div>
                  ))}
                </LayoutFlow>
              ) : null}
              <div className="rvo-margin-block-start--md">
                {panden.length > 0 ? (
                  <Link href={URL_PANDEN} iconPlacement="left" icon="bewerken" noUnderline={true}>
                    {tekst.gebouwenWijzigen}
                  </Link>
                ) : (
                  <Link href={URL_PAND_TOEVOEGEN} iconPlacement="left" icon="plus" noUnderline={true}>
                    {tekst.gebouwToevoegen}
                  </Link>
                )}
              </div>
            </div>

            <hr className="rvo-hr" />

            <div>
              <Heading type="h2">{tekst.bijenkasten}</Heading>
              {bijenkasten.length > 0 ? (
                <LayoutFlow gap="md">
                  {bijenkasten.map((bijenkast, index) => {
                    const pand = panden[bijenkast.pandIndex];
                    return (
                      <div key={index}>
                        <Heading type="h3">{bijenkastNaam(bijenkast.aantalKasten, bijenkast.typeBijenkast)}</Heading>
                        <DataList>
                          <DataList.Item
                            label={tekst.gebouw}
                            value={pand ? `${pand.straatnaam} ${pand.huisnummer}, ${pand.plaatsnaam}` : ''}
                          />
                          <DataList.Item
                            label={tekst.type}
                            value={t.bijenkastTypen[bijenkast.typeBijenkast]?.een ?? bijenkast.typeBijenkast}
                          />
                          <DataList.Item label={tekst.oppervlakte} value={`${bijenkast.oppervlakte} m²`} />
                          <DataList.Item
                            label={tekst.aantal}
                            value={`${bijenkast.aantalKasten} ${Number(bijenkast.aantalKasten) === 1 ? tekst.kast : tekst.kasten}`}
                          />
                        </DataList>
                      </div>
                    );
                  })}
                </LayoutFlow>
              ) : null}
              <div className="rvo-margin-block-start--md">
                <Link href={URL_PANDEN} iconPlacement="left" icon="bewerken" noUnderline={true}>
                  {tekst.bijenkastenWijzigen}
                </Link>
              </div>
            </div>

            <hr className="rvo-hr" />

            <div>
              <Heading type="h2">{tekst.documenten}</Heading>
              <LayoutFlow gap="md">
                <div>
                  <Heading type="h3">{tekst.offertes}</Heading>
                  {offertes.length > 0 ? (
                    <List type="unordered" noMargin={true} items={offertes.map((doc) => doc.bestandsnaam)} />
                  ) : (
                    <Alert kind="warning" padding="md">
                      {tekst.geenOffertes}
                    </Alert>
                  )}
                </div>
                <div>
                  <Heading type="h3">{tekst.tekeningen}</Heading>
                  {tekeningen.length > 0 ? (
                    <List type="unordered" noMargin={true} items={tekeningen.map((doc) => doc.bestandsnaam)} />
                  ) : (
                    <Alert kind="warning" padding="md">
                      {tekst.geenTekeningen}
                    </Alert>
                  )}
                </div>
              </LayoutFlow>
              <div className="rvo-margin-block-start--md">
                <Link href={URL_DOCUMENTEN} iconPlacement="left" icon="bewerken" noUnderline={true}>
                  {tekst.documentenWijzigen}
                </Link>
              </div>
            </div>
          </LayoutFlow>

          <ActionGroup>
            <Button kind="primary" size="md" onClick={handleVersturen}>
              {tekst.versturen}
            </Button>
          </ActionGroup>
        </LayoutFlow>
      </StappenLayout>

      <Paginavoet t={t} />
    </body>
  );
};

export default ControlerenIndienen;
