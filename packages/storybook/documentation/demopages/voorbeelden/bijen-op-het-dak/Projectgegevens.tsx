import {
  ActionGroup,
  Alert,
  Button,
  Feedback,
  Fieldset,
  FormField,
  Heading,
  LayoutFlow,
} from '@nl-rvo/component-library-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  FieldError,
  FoutOverzicht,
  maakFout,
  Paginakop,
  Paginavoet,
  SluitDialoog,
  StappenLayout,
} from './Gemeenschappelijk';
import { clearProjectDraft, getProject, getProjectDraft, saveProject, saveProjectDraft } from './projectStorage';
import { useTaal } from './taal/taal';
import { useDemoControls } from './useDemoControls';
import { useFormLeaveGuard } from './useFormLeaveGuard';
import { URL_PANDEN, URL_VOORBEREIDING } from './urls';

const isValidDate = (dag: string, maand: string, jaar: string): boolean => {
  if (!/^\d{1,2}$/.test(dag.trim()) || !/^\d{1,2}$/.test(maand.trim()) || !/^\d{4}$/.test(jaar.trim())) return false;
  const d = Number(dag);
  const m = Number(maand);
  const y = Number(jaar);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
};

const BEOORDELINGSTERMIJN_DAGEN = 42;

// Keeps digits only and ignores input above the maximum, so a day cannot exceed 31 and a month cannot exceed 12.
const limitNumber = (value: string, previous: string, max: number): string => {
  const digits = value.replace(/\D/g, '');
  return digits !== '' && Number(digits) > max ? previous : digits;
};

const Projectgegevens = () => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.projectgegevens;
  const { showLeaveDialog, leaveTarget, dismissLeaveDialog } = useFormLeaveGuard(URL_VOORBEREIDING);
  const stored = getProject();
  const draft = getProjectDraft();
  const [storedJaar, storedMaand, storedDag] = (stored?.startdatum ?? '').split('-');
  const [naam, setNaam] = useState(draft?.naam ?? stored?.naam ?? '');
  const [omschrijving, setOmschrijving] = useState(draft?.omschrijving ?? stored?.omschrijving ?? '');
  const [dag, setDag] = useState(draft?.dag ?? (storedDag ? String(Number(storedDag)) : ''));
  const [maand, setMaand] = useState(draft?.maand ?? (storedMaand ? String(Number(storedMaand)) : ''));
  const [jaar, setJaar] = useState(draft?.jaar ?? storedJaar ?? '');
  const [errors, setErrors] = useState<Record<string, FieldError>>({});

  // Keep unsaved input, so it survives leaving the page through the progress tracker or the browser back button.
  useEffect(() => {
    saveProjectDraft({ naam, omschrijving, dag, maand, jaar });
  }, [naam, omschrijving, dag, maand, jaar]);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const validate = (): Record<string, FieldError> => {
    const newErrors: Record<string, FieldError> = {};

    if (!naam.trim()) {
      newErrors.naam = maakFout(tekst.fouten.naamLeeg, 'naam-label');
    }

    if (!dag.trim() && !maand.trim() && !jaar.trim()) {
      newErrors.startdatum = maakFout(tekst.fouten.startLeeg, 'startdatum-dag-label');
    } else if (!isValidDate(dag, maand, jaar)) {
      newErrors.startdatum = maakFout(tekst.fouten.startOngeldig, 'startdatum-dag-label');
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(Number(jaar), Number(maand) - 1, Number(dag));
      if (chosen < today) {
        newErrors.startdatum = maakFout(tekst.fouten.startVerleden, 'startdatum-dag-label');
      }
    }

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTimeout(() => errorSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      return;
    }
    const startdatum = `${jaar.trim()}-${maand.trim().padStart(2, '0')}-${dag.trim().padStart(2, '0')}`;
    saveProject({ naam, omschrijving, startdatum });
    clearProjectDraft();
    window.location.href = URL_PANDEN;
  };

  const startdatumWaarschuwing = (() => {
    if (!isValidDate(dag, maand, jaar)) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const earliest = new Date(today);
    earliest.setDate(earliest.getDate() + BEOORDELINGSTERMIJN_DAGEN);
    const chosen = new Date(Number(jaar), Number(maand) - 1, Number(dag));
    return chosen >= today && chosen < earliest ? tekst.waarschuwingStart : null;
  })();

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} />

      <StappenLayout t={t} huidig="project">
        <div className="rvo-form">
          <LayoutFlow gap="sm">
            <div>
              <Heading type="h1">{tekst.kop}</Heading>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <LayoutFlow gap="xl">
                {hasErrors && <FoutOverzicht t={t} errors={errors} innerRef={errorSummaryRef} />}

                <div className="rvo-layout-column rvo-layout-gap--xl">
                  <FormField id="naam" label={tekst.naam} errorText={errors.naam?.fieldText}>
                    <FormField.Text value={naam} onChange={(e) => setNaam(e.target.value)} invalid={!!errors.naam} />
                  </FormField>
                  <FormField id="omschrijving" label={tekst.omschrijving} helperText={tekst.omschrijvingHelper}>
                    <FormField.TextArea value={omschrijving} onChange={(e) => setOmschrijving(e.target.value)} />
                  </FormField>
                  <Fieldset legend={tekst.startdatumLegend}>
                    <div className="rvo-layout-column rvo-layout-gap--xs">
                      <div className="utrecht-form-field-description">{tekst.startdatumHelper}</div>
                      {errors.startdatum && <Feedback type="foutmelding">{errors.startdatum.fieldText}</Feedback>}
                      <div className="rvo-layout-row rvo-layout-gap--xs rvo-layout--wrap rvo-layout-align-items-start">
                        <FormField id="startdatum-dag" label={tekst.dag}>
                          <FormField.Text
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            sizeInput="xs"
                            size={2}
                            maxLength={2}
                            value={dag}
                            onChange={(e) => setDag((prev) => limitNumber(e.target.value, prev, 31))}
                            invalid={!!errors.startdatum}
                          />
                        </FormField>
                        <FormField id="startdatum-maand" label={tekst.maand}>
                          <FormField.Text
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            sizeInput="xs"
                            size={2}
                            maxLength={2}
                            value={maand}
                            onChange={(e) => setMaand((prev) => limitNumber(e.target.value, prev, 12))}
                            invalid={!!errors.startdatum}
                          />
                        </FormField>
                        <FormField id="startdatum-jaar" label={tekst.jaar}>
                          <FormField.Text
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            sizeInput="sm"
                            size={4}
                            maxLength={4}
                            value={jaar}
                            onChange={(e) => setJaar(e.target.value.replace(/\D/g, ''))}
                            invalid={!!errors.startdatum}
                          />
                        </FormField>
                      </div>
                    </div>
                  </Fieldset>
                  {!errors.startdatum && startdatumWaarschuwing && (
                    <Alert kind="warning" padding="md">
                      {startdatumWaarschuwing}
                    </Alert>
                  )}
                </div>

                <ActionGroup>
                  <Button kind="primary" size="md" type="submit">
                    {t.volgendeStap}
                  </Button>
                </ActionGroup>
              </LayoutFlow>
            </form>
          </LayoutFlow>
        </div>
      </StappenLayout>

      <Paginavoet t={t} />
      {showLeaveDialog && <SluitDialoog t={t} onClose={dismissLeaveDialog} leaveTarget={leaveTarget} />}
    </body>
  );
};

export default Projectgegevens;
