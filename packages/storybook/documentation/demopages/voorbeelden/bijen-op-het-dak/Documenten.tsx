import {
  ActionGroup,
  Button,
  Dialog,
  FormField,
  Heading,
  Hr,
  LayoutFlow,
  Link,
  List,
} from '@nl-rvo/component-library-react';
import { ChangeEvent, useEffect, useState } from 'react';
import {
  addOfferte,
  addTekening,
  DocumentInfo,
  getOffertes,
  getTekeningen,
  removeOfferte,
  removeTekening,
} from './documentenStorage';
import { Paginakop, Paginavoet, StappenLayout } from './Gemeenschappelijk';
import { useTaal } from './taal/taal';
import { useDialogFocus } from './useDialogFocus';
import { useDemoControls } from './useDemoControls';
import { URL_CONTROLEREN, URL_PANDEN } from './urls';

const URL_VOORBEELD_PDF = 'bijen-op-het-dak-voorbeeld.pdf';

interface DeleteTarget {
  type: 'offerte' | 'tekening';
  index: number;
}

interface IDocumentSectieProps {
  titel: string;
  intro: string;
  uploadLabel: string;
  helperItems: string[];
  nogEenLabel: string;
  annuleerLabel: string;
  verwijderLabel: string;
  idPrefix: string;
  documenten: DocumentInfo[];
  toonFormulier: boolean;
  setToonFormulier: (toon: boolean) => void;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onVerwijder: (index: number) => void;
}

const DocumentSectie = ({
  titel,
  intro,
  uploadLabel,
  helperItems,
  nogEenLabel,
  annuleerLabel,
  verwijderLabel,
  idPrefix,
  documenten,
  toonFormulier,
  setToonFormulier,
  onChange,
  onVerwijder,
}: IDocumentSectieProps) => (
  <div className="rvo-layout-column rvo-layout-gap--xs">
    <Heading type="h2" noMargins>
      {titel}
    </Heading>
    <LayoutFlow gap="sm">
      <p className="rvo-paragraph rvo-paragraph--no-spacing">{intro}</p>

      {documenten.length > 0 && (
        <LayoutFlow gap="md">
          {documenten.map((doc, index) => (
            <div key={index}>
              <p className="rvo-paragraph rvo-paragraph--no-spacing">
                <Link
                  href={URL_VOORBEELD_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  iconPlacement="left"
                  icon="document-blanco"
                  noUnderline={true}
                >
                  {doc.bestandsnaam}
                </Link>
              </p>
              <div className="rvo-layout-row rvo-layout-gap--md rvo-margin-block-start--xs">
                <Button
                  kind="warning-subtle"
                  size="sm"
                  icon="verwijderen"
                  iconPlacement="left"
                  onClick={() => onVerwijder(index)}
                >
                  {verwijderLabel}
                </Button>
              </div>
            </div>
          ))}
        </LayoutFlow>
      )}

      {toonFormulier ? (
        <LayoutFlow gap="xs">
          <FormField
            id={`${idPrefix}-upload-${documenten.length}`}
            label={uploadLabel}
            helperText={<List type="unordered" bulletType="disc" items={helperItems} />}
          >
            <FormField.FileInput accept=".pdf,.jpg,.jpeg,.png,.gif" onChange={onChange} />
          </FormField>
          {documenten.length > 0 && (
            <Link
              href="#"
              color="donkerblauw"
              iconPlacement="left"
              icon="kruis"
              noUnderline={true}
              onClick={(e) => {
                e.preventDefault();
                setToonFormulier(false);
              }}
            >
              {annuleerLabel}
            </Link>
          )}
        </LayoutFlow>
      ) : (
        <div>
          <Button kind="secondary" size="md" icon="plus" iconPlacement="left" onClick={() => setToonFormulier(true)}>
            {nogEenLabel}
          </Button>
        </div>
      )}
    </LayoutFlow>
  </div>
);

const Documenten = () => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.documenten;
  const [offertes, setOffertes] = useState<DocumentInfo[]>([]);
  const [tekeningen, setTekeningen] = useState<DocumentInfo[]>([]);
  const [showOfferteForm, setShowOfferteForm] = useState(true);
  const [showTekeningForm, setShowTekeningForm] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  useDialogFocus(deleteTarget !== null);

  useEffect(() => {
    const storedOffertes = getOffertes();
    const storedTekeningen = getTekeningen();
    setOffertes(storedOffertes);
    setTekeningen(storedTekeningen);
    setShowOfferteForm(storedOffertes.length === 0);
    setShowTekeningForm(storedTekeningen.length === 0);
  }, []);

  const handleOfferteChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    addOfferte({ bestandsnaam: file.name });
    setOffertes(getOffertes());
    setShowOfferteForm(false);
  };

  const handleTekeningChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    addTekening({ bestandsnaam: file.name });
    setTekeningen(getTekeningen());
    setShowTekeningForm(false);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'offerte') {
      removeOfferte(deleteTarget.index);
      const updated = getOffertes();
      setOffertes(updated);
      if (updated.length === 0) setShowOfferteForm(true);
    } else {
      removeTekening(deleteTarget.index);
      const updated = getTekeningen();
      setTekeningen(updated);
      if (updated.length === 0) setShowTekeningForm(true);
    }
    setDeleteTarget(null);
  };

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} />

      <StappenLayout t={t} huidig="documenten">
        <LayoutFlow gap="xl">
          <div>
            <Link href={URL_PANDEN} iconPlacement="left" icon="terug" noUnderline={true}>
              {t.vorigeStap}
            </Link>
            <Heading type="h1">{tekst.kop}</Heading>
            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">{tekst.intro}</p>
          </div>

          <DocumentSectie
            titel={tekst.offertes}
            intro={tekst.offertesIntro}
            uploadLabel={tekst.offerteUploaden}
            helperItems={tekst.offerteHelper}
            nogEenLabel={tekst.nogEenOfferte}
            annuleerLabel={t.annuleren}
            verwijderLabel={tekst.verwijderBestand}
            idPrefix="offerte"
            documenten={offertes}
            toonFormulier={showOfferteForm}
            setToonFormulier={setShowOfferteForm}
            onChange={handleOfferteChange}
            onVerwijder={(index) => setDeleteTarget({ type: 'offerte', index })}
          />

          <Hr />

          <DocumentSectie
            titel={tekst.tekeningen}
            intro={tekst.tekeningenIntro}
            uploadLabel={tekst.tekeningUploaden}
            helperItems={tekst.tekeningHelper}
            nogEenLabel={tekst.nogEenTekening}
            annuleerLabel={t.annuleren}
            verwijderLabel={tekst.verwijderBestand}
            idPrefix="tekening"
            documenten={tekeningen}
            toonFormulier={showTekeningForm}
            setToonFormulier={setShowTekeningForm}
            onChange={handleTekeningChange}
            onVerwijder={(index) => setDeleteTarget({ type: 'tekening', index })}
          />

          <ActionGroup>
            <Button
              kind="primary"
              size="md"
              onClick={() => {
                window.location.href = URL_CONTROLEREN;
              }}
            >
              {t.volgendeStap}
            </Button>
          </ActionGroup>
        </LayoutFlow>
      </StappenLayout>

      <Paginavoet t={t} />

      {deleteTarget !== null && (
        <Dialog
          isOpen={true}
          onClose={() => setDeleteTarget(null)}
          actionGroup={
            <ActionGroup>
              <Button kind="warning" size="md" icon="verwijderen" iconPlacement="left" onClick={handleDeleteConfirm}>
                {tekst.bestandVerwijderen}
              </Button>
              <Button kind="secondary" size="md" onClick={() => setDeleteTarget(null)}>
                {tekst.bestandNietVerwijderen}
              </Button>
            </ActionGroup>
          }
        >
          <Heading type="h2">{tekst.bestandVerwijderen}</Heading>
          <p className="rvo-paragraph">
            {tekst.zekerWeten.voor}
            <strong>
              {deleteTarget.type === 'offerte'
                ? offertes[deleteTarget.index]?.bestandsnaam
                : tekeningen[deleteTarget.index]?.bestandsnaam}
            </strong>
            {tekst.zekerWeten.na}
          </p>
        </Dialog>
      )}
    </body>
  );
};

export default Documenten;
