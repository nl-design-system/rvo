import {
  ActionGroup,
  Alert,
  Button,
  Checkbox,
  Fieldset,
  FormField,
  LayoutFlow,
  List,
} from '@nl-rvo/component-library-react';
import { FormEvent, useRef, useState } from 'react';
import { Bijenkast, setBijenkastenForPand } from './bijenkastenStorage';

export const BIJENKAST_TYPEN = [
  { id: 'langstroth', label: 'Langstroth kast' },
  { id: 'warre', label: 'Warré kast' },
  { id: 'topbar', label: 'Top-bar kast' },
];

interface TypeState {
  checked: boolean;
  aantalKasten: string;
  oppervlakte: string;
}

interface IBijenkastenFormulierProps {
  pandIndex: number;
  bijenkasten: Bijenkast[];
  onSaved: () => void;
  onCancel?: () => void;
}

interface FormError {
  id: string;
  anchor: string;
  message: string;
}

const toNumber = (value: string): number => Number(value.trim().replace(',', '.'));

export const BijenkastenFormulier = ({ pandIndex, bijenkasten, onSaved, onCancel }: IBijenkastenFormulierProps) => {
  const [state, setState] = useState<Record<string, TypeState>>(() =>
    Object.fromEntries(
      BIJENKAST_TYPEN.map((type) => {
        const existing = bijenkasten.find((b) => b.typeBijenkast === type.label);
        return [
          type.id,
          {
            checked: !!existing,
            aantalKasten: existing?.aantalKasten ?? '',
            oppervlakte: existing?.oppervlakte ?? '',
          },
        ];
      }),
    ),
  );
  const [errors, setErrors] = useState<FormError[]>([]);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const prefix = `pand-${pandIndex}`;

  const update = (id: string, change: Partial<TypeState>) =>
    setState((prev) => ({ ...prev, [id]: { ...prev[id], ...change } }));

  const errorFor = (id: string) => errors.find((error) => error.id === id)?.message;

  const validate = (): FormError[] => {
    const found: FormError[] = [];
    const checkedTypes = BIJENKAST_TYPEN.filter((type) => state[type.id].checked);

    if (checkedTypes.length === 0) {
      found.push({
        id: 'typen',
        anchor: `${prefix}-typen-label`,
        message: 'Kies minimaal één type bijenkast.',
      });
    }

    checkedTypes.forEach((type) => {
      const { aantalKasten, oppervlakte } = state[type.id];
      const aantal = toNumber(aantalKasten);
      if (!aantalKasten.trim() || !Number.isInteger(aantal) || aantal < 1) {
        found.push({
          id: `${type.id}-aantal`,
          anchor: `${prefix}-${type.id}-aantal-label`,
          message: `Vul bij ${type.label} het aantal bijenkasten in (minimaal 1).`,
        });
      }
      const m2 = toNumber(oppervlakte);
      if (!oppervlakte.trim() || isNaN(m2) || m2 <= 0) {
        found.push({
          id: `${type.id}-oppervlakte`,
          anchor: `${prefix}-${type.id}-oppervlakte-label`,
          message: `Vul bij ${type.label} de oppervlakte in m² in (meer dan 0).`,
        });
      }
    });

    return found;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (found.length > 0) {
      setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }
    setBijenkastenForPand(
      pandIndex,
      BIJENKAST_TYPEN.filter((type) => state[type.id].checked).map((type) => ({
        pandIndex,
        typeBijenkast: type.label,
        aantalKasten: String(toNumber(state[type.id].aantalKasten)),
        oppervlakte: state[type.id].oppervlakte.trim(),
      })),
    );
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <LayoutFlow gap="xl">
        {errors.length > 0 && (
          <div ref={errorSummaryRef} tabIndex={-1}>
            <Alert kind="error" padding="md">
              <strong>Er zijn velden niet of onjuist ingevuld. Herstel dit om door te gaan.</strong>
              <ul className="rvo-ul rvo-ul--no-margin rvo-ul--no-padding">
                {errors.map((error) => (
                  <li key={error.id}>
                    <a href={`#${error.anchor}`} className="rvo-link rvo-link--donkerblauw">
                      {error.message}
                    </a>
                  </li>
                ))}
              </ul>
            </Alert>
          </div>
        )}

        <FormField
          id={`${prefix}-typen`}
          label="Welke typen bijenkasten plaatst u op dit gebouw?"
          expandableHelperText={{ title: 'Wat zijn de typen bijenkasten?' }}
          helperText={
            <List
              type="unordered"
              bulletType="disc"
              items={[
                'Langstroth kast: een stapelbare kast met losse, rechthoekige raamkaders waaraan de bijen hun raat bouwen. Dit is wereldwijd het meest gebruikte type.',
                'Warré kast: een verticale kast van kleine, vierkante kasten die op elkaar staan. Bijen bouwen hun raat naar beneden en nieuwe kasten voegt u onderaan toe.',
                'Top-bar kast: een lage, horizontale kast met losse houten lamellen (top-bars) bovenin. Bijen bouwen hun raat vrij hangend aan deze lamellen.',
              ]}
            />
          }
          errorText={errorFor('typen')}
        >
          <div className="rvo-layout-column rvo-layout-gap--md">
            {BIJENKAST_TYPEN.map((type) => (
              <Checkbox
                key={type.id}
                id={`${prefix}-${type.id}`}
                name={`${prefix}-typen`}
                label={type.label}
                checked={state[type.id].checked}
                invalid={!!errorFor('typen')}
                onChange={(e) => update(type.id, { checked: e.target.checked })}
              />
            ))}
          </div>
        </FormField>

        {BIJENKAST_TYPEN.filter((type) => state[type.id].checked).map((type) => (
          <Fieldset key={type.id} legend={type.label}>
            <div className="rvo-layout-column rvo-layout-gap--xl">
              <FormField
                id={`${prefix}-${type.id}-aantal`}
                label="Aantal bijenkasten"
                errorText={errorFor(`${type.id}-aantal`)}
              >
                <FormField.Text
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  sizeInput="xs"
                  value={state[type.id].aantalKasten}
                  onChange={(e) => update(type.id, { aantalKasten: e.target.value.replace(/\D/g, '') })}
                  invalid={!!errorFor(`${type.id}-aantal`)}
                />
              </FormField>
              <FormField
                id={`${prefix}-${type.id}-oppervlakte`}
                label="Oppervlakte"
                errorText={errorFor(`${type.id}-oppervlakte`)}
              >
                <FormField.Text
                  type="text"
                  inputMode="decimal"
                  suffix="m²"
                  autoComplete="off"
                  sizeInput="xs"
                  value={state[type.id].oppervlakte}
                  onChange={(e) => update(type.id, { oppervlakte: e.target.value.replace(/[^\d,]/g, '') })}
                  invalid={!!errorFor(`${type.id}-oppervlakte`)}
                />
              </FormField>
            </div>
          </Fieldset>
        ))}

        <ActionGroup>
          <Button kind="primary" size="md" type="submit">
            Bijenkasten opslaan
          </Button>
          {onCancel && (
            <Button kind="secondary" size="md" type="button" onClick={onCancel}>
              Annuleren
            </Button>
          )}
        </ActionGroup>
      </LayoutFlow>
    </form>
  );
};
