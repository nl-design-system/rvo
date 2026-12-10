import { ActionGroup, Alert, Button, Card, Dialog, Heading, LayoutFlow, Link } from '@nl-rvo/component-library-react';
import { useEffect, useState } from 'react';
import { BijenkastenFormulier } from './BijenkastenFormulier';
import { Bijenkast, getBijenkasten, removeBijenkast, removeBijenkastenForPand } from './bijenkastenStorage';
import { Paginakop, Paginavoet, StappenLayout } from './Gemeenschappelijk';
import { getPanden, Pand, removePand, saveEditPandIndex } from './pandenStorage';
import { useTaal } from './taal/taal';
import { useDialogFocus } from './useDialogFocus';
import { useDemoControls } from './useDemoControls';
import { URL_DOCUMENTEN, URL_PAND_TOEVOEGEN, URL_PAND_WIJZIGEN, URL_PROJECTGEGEVENS } from './urls';

const PandenOverzicht = () => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.panden;
  const [panden, setPanden] = useState<Pand[]>([]);
  const [bijenkasten, setBijenkasten] = useState<Bijenkast[]>([]);
  const [dialogOpenIndex, setDialogOpenIndex] = useState<number | null>(null);
  const [bijenkastDialogIndex, setBijenkastDialogIndex] = useState<number | null>(null);
  const [editing, setEditing] = useState<Record<number, boolean>>({});
  useDialogFocus(dialogOpenIndex !== null || bijenkastDialogIndex !== null);

  useEffect(() => {
    setPanden(getPanden());
    setBijenkasten(getBijenkasten());
  }, []);

  const handleDeleteConfirm = () => {
    if (dialogOpenIndex !== null) {
      removeBijenkastenForPand(dialogOpenIndex);
      removePand(dialogOpenIndex);
      setEditing({});
      setPanden(getPanden());
      setBijenkasten(getBijenkasten());
      setDialogOpenIndex(null);
    }
  };

  const handleDeleteBijenkastConfirm = () => {
    if (bijenkastDialogIndex !== null) {
      removeBijenkast(bijenkastDialogIndex);
      setBijenkasten(getBijenkasten());
      setBijenkastDialogIndex(null);
    }
  };

  const finishEditing = (index: number) => {
    setBijenkasten(getBijenkasten());
    setEditing((prev) => ({ ...prev, [index]: false }));
  };

  const pandLabel = (pand: Pand) => `${pand.straatnaam} ${pand.huisnummer}, ${pand.plaatsnaam}`;
  const pandBijenkasten = (pandIndex: number) =>
    bijenkasten
      .map((bijenkast, index) => ({ bijenkast, index }))
      .filter(({ bijenkast }) => bijenkast.pandIndex === pandIndex);
  const bijenkastNaam = (bijenkast: Bijenkast) =>
    t.bijenkastTitel(
      bijenkast.aantalKasten,
      t.bijenkastTypen[bijenkast.typeBijenkast] ?? { een: bijenkast.typeBijenkast, meer: bijenkast.typeBijenkast },
    );

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} />

      <StappenLayout t={t} huidig="panden">
        <LayoutFlow gap="xl">
          <div>
            <Link href={URL_PROJECTGEGEVENS} iconPlacement="left" icon="terug" noUnderline={true}>
              {t.vorigeStap}
            </Link>
            <Heading type="h1">{tekst.kop}</Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">{tekst.intro}</p>
          </div>

          {panden.length > 0 && (
            <LayoutFlow gap="3xl">
              {panden.map((pand, index) => (
                <LayoutFlow key={index} gap="sm">
                  <Card outline={true} padding="md" title={pandLabel(pand)} headingProps={{ type: 'h2' }}>
                    <LayoutFlow gap="md">
                      <div className="rvo-layout-row rvo-layout-gap--md">
                        <Link
                          href={URL_PAND_WIJZIGEN}
                          iconPlacement="left"
                          icon="bewerken"
                          noUnderline={true}
                          onClick={() => saveEditPandIndex(index)}
                        >
                          {tekst.wijzigGebouw}
                        </Link>
                        <Button
                          kind="warning-subtle"
                          size="sm"
                          icon="verwijderen"
                          iconPlacement="left"
                          onClick={() => setDialogOpenIndex(index)}
                        >
                          {tekst.verwijderGebouw}
                        </Button>
                      </div>

                      <hr className="rvo-hr" />

                      <Heading type="h3" noMargins={true}>
                        {tekst.bijenkasten}
                      </Heading>

                      {pandBijenkasten(index).length === 0 || editing[index] ? (
                        <BijenkastenFormulier
                          t={t}
                          pandIndex={index}
                          bijenkasten={pandBijenkasten(index).map(({ bijenkast }) => bijenkast)}
                          onSaved={() => finishEditing(index)}
                          onCancel={
                            pandBijenkasten(index).length > 0
                              ? () => setEditing((prev) => ({ ...prev, [index]: false }))
                              : undefined
                          }
                        />
                      ) : (
                        <LayoutFlow gap="md">
                          {pandBijenkasten(index).map(({ bijenkast, index: bijenkastIndex }) => (
                            <div key={bijenkastIndex}>
                              <Heading type="h4" noMargins={true}>
                                {bijenkastNaam(bijenkast)}
                              </Heading>
                              <p className="rvo-paragraph rvo-paragraph--no-spacing">
                                {tekst.oppervlakte}: {bijenkast.oppervlakte} m²
                              </p>
                              <div className="rvo-margin-block-start--xs">
                                <Button
                                  kind="warning-subtle"
                                  size="sm"
                                  icon="verwijderen"
                                  iconPlacement="left"
                                  onClick={() => setBijenkastDialogIndex(bijenkastIndex)}
                                >
                                  {tekst.verwijderBijenkast}
                                </Button>
                              </div>
                            </div>
                          ))}
                          <div>
                            <Button
                              kind="secondary"
                              size="sm"
                              icon="bewerken"
                              iconPlacement="left"
                              onClick={() => setEditing((prev) => ({ ...prev, [index]: true }))}
                            >
                              {tekst.wijzigBijenkasten}
                            </Button>
                          </div>
                        </LayoutFlow>
                      )}
                    </LayoutFlow>
                  </Card>
                </LayoutFlow>
              ))}
              <div>
                <Link href={URL_PAND_TOEVOEGEN} callToAction={true} outline={true} iconPlacement="left" icon="plus">
                  {tekst.nogEenGebouw}
                </Link>
              </div>
            </LayoutFlow>
          )}

          <div className="rvo-action-group">
            {panden.length === 0 && (
              <Link href={URL_PAND_TOEVOEGEN} callToAction={true} outline={true} iconPlacement="left" icon="plus">
                {tekst.eenGebouw}
              </Link>
            )}
            {panden.length > 0 && bijenkasten.length > 0 && (
              <Button
                kind="primary"
                size="md"
                onClick={() => {
                  window.location.href = URL_DOCUMENTEN;
                }}
              >
                {t.volgendeStap}
              </Button>
            )}
          </div>
        </LayoutFlow>
      </StappenLayout>

      <Paginavoet t={t} />

      {dialogOpenIndex !== null && (
        <Dialog
          isOpen={true}
          onClose={() => setDialogOpenIndex(null)}
          actionGroup={
            <ActionGroup>
              <Button kind="warning" size="md" icon="verwijderen" iconPlacement="left" onClick={handleDeleteConfirm}>
                {pandBijenkasten(dialogOpenIndex).length > 0
                  ? tekst.gebouwEnBijenkastenVerwijderen
                  : tekst.gebouwVerwijderen}
              </Button>
              <Button kind="secondary" size="md" onClick={() => setDialogOpenIndex(null)}>
                {tekst.gebouwNietVerwijderen}
              </Button>
            </ActionGroup>
          }
        >
          <Heading type="h2">{tekst.gebouwVerwijderen}</Heading>
          <p className="rvo-paragraph">
            {tekst.zekerWeten.voor}
            <strong>{pandLabel(panden[dialogOpenIndex])}</strong>
            {tekst.zekerWeten.na}
          </p>
          {pandBijenkasten(dialogOpenIndex).length > 0 && (
            <div className="rvo-margin-block-end--xl">
              <Alert kind="warning" padding="md">
                <strong>{tekst.letOp}</strong>
                <ul className="rvo-ul rvo-ul--no-margin rvo-ul--no-padding">
                  {pandBijenkasten(dialogOpenIndex).map(({ bijenkast, index }) => (
                    <li key={index}>{bijenkastNaam(bijenkast)}</li>
                  ))}
                </ul>
              </Alert>
            </div>
          )}
        </Dialog>
      )}

      {bijenkastDialogIndex !== null && (
        <Dialog
          isOpen={true}
          onClose={() => setBijenkastDialogIndex(null)}
          actionGroup={
            <ActionGroup>
              <Button
                kind="warning"
                size="md"
                icon="verwijderen"
                iconPlacement="left"
                onClick={handleDeleteBijenkastConfirm}
              >
                {tekst.bijenkastVerwijderen}
              </Button>
              <Button kind="secondary" size="md" onClick={() => setBijenkastDialogIndex(null)}>
                {tekst.bijenkastNietVerwijderen}
              </Button>
            </ActionGroup>
          }
        >
          <Heading type="h2">{tekst.bijenkastVerwijderen}</Heading>
          <p className="rvo-paragraph">
            {tekst.zekerWeten.voor}
            <strong>{bijenkastNaam(bijenkasten[bijenkastDialogIndex])}</strong>
            {tekst.zekerWeten.na}
          </p>
        </Dialog>
      )}
    </body>
  );
};

export default PandenOverzicht;
