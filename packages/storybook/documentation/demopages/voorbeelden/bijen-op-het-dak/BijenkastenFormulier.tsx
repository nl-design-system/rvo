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
import type { Vertalingen } from './taal/nl';

export const BIJENKAST_TYPEN = ['langstroth', 'warre', 'topbar'];

interface TypeState {
  checked: boolean;
  aantalKasten: string;
  oppervlakte: string;
}

interface IBijenkastenFormulierProps {
  t: Vertalingen;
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

export const BijenkastenFormulier = ({ t, pandIndex, bijenkasten, onSaved, onCancel }: IBijenkastenFormulierProps) => {
  const tekst = t.bijenkastenFormulier;
  const [state, setState] = useState<Record<string, TypeState>>(() =>
    Object.fromEntries(
      BIJENKAST_TYPEN.map((type) => {
        const existing = bijenkasten.find((b) => b.typeBijenkast === type);
        return [
          type,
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
    const checkedTypes = BIJENKAST_TYPEN.filter((type) => state[type].checked);

    if (checkedTypes.length === 0) {
      found.push({ id: 'typen', anchor: `${prefix}-typen-label`, message: tekst.geenType });
    }

    checkedTypes.forEach((type) => {
      const { aantalKasten, oppervlakte } = state[type];
      const naam = t.bijenkastTypen[type].een;
      const aantal = toNumber(aantalKasten);
      if (!aantalKasten.trim() || !Number.isInteger(aantal) || aantal < 1) {
        found.push({
          id: `${type}-aantal`,
          anchor: `${prefix}-${type}-aantal-label`,
          message: tekst.aantalFout(naam),
        });
      }
      const m2 = toNumber(oppervlakte);
      if (!oppervlakte.trim() || isNaN(m2) || m2 <= 0) {
        found.push({
          id: `${type}-oppervlakte`,
          anchor: `${prefix}-${type}-oppervlakte-label`,
          message: tekst.oppervlakteFout(naam),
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
      BIJENKAST_TYPEN.filter((type) => state[type].checked).map((type) => ({
        pandIndex,
        typeBijenkast: type,
        aantalKasten: String(toNumber(state[type].aantalKasten)),
        oppervlakte: state[type].oppervlakte.trim(),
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
              <strong>{t.foutOverzicht}</strong>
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
          label={tekst.vraag}
          expandableHelperText={{ title: tekst.uitleg }}
          helperText={<List type="unordered" bulletType="disc" items={tekst.uitlegItems} />}
          errorText={errorFor('typen')}
        >
          <div className="rvo-layout-column rvo-layout-gap--md">
            {BIJENKAST_TYPEN.map((type) => (
              <Checkbox
                key={type}
                id={`${prefix}-${type}`}
                name={`${prefix}-typen`}
                label={t.bijenkastTypen[type].een}
                checked={state[type].checked}
                invalid={!!errorFor('typen')}
                onChange={(e) => update(type, { checked: e.target.checked })}
              />
            ))}
          </div>
        </FormField>

        {BIJENKAST_TYPEN.filter((type) => state[type].checked).map((type) => (
          <Fieldset key={type} legend={t.bijenkastTypen[type].een}>
            <div className="rvo-layout-column rvo-layout-gap--xl">
              <FormField id={`${prefix}-${type}-aantal`} label={tekst.aantal} errorText={errorFor(`${type}-aantal`)}>
                <FormField.Text
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  sizeInput="xs"
                  value={state[type].aantalKasten}
                  onChange={(e) => update(type, { aantalKasten: e.target.value.replace(/\D/g, '') })}
                  invalid={!!errorFor(`${type}-aantal`)}
                />
              </FormField>
              <FormField
                id={`${prefix}-${type}-oppervlakte`}
                label={tekst.oppervlakte}
                errorText={errorFor(`${type}-oppervlakte`)}
              >
                <FormField.Text
                  type="text"
                  inputMode="decimal"
                  suffix="m²"
                  autoComplete="off"
                  sizeInput="xs"
                  value={state[type].oppervlakte}
                  onChange={(e) => update(type, { oppervlakte: e.target.value.replace(/[^\d,]/g, '') })}
                  invalid={!!errorFor(`${type}-oppervlakte`)}
                />
              </FormField>
            </div>
          </Fieldset>
        ))}

        <ActionGroup>
          <Button kind="primary" size="md" type="submit">
            {tekst.opslaan}
          </Button>
          {onCancel && (
            <Button kind="secondary" size="md" type="button" onClick={onCancel}>
              {tekst.annuleren}
            </Button>
          )}
        </ActionGroup>
      </LayoutFlow>
    </form>
  );
};
