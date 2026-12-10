import { ActionGroup, Button, Fieldset, FormField, Heading, LayoutFlow, Link } from '@nl-rvo/component-library-react';
import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { lookupAdres } from './adresLookup';
import {
  FieldError,
  FoutOverzicht,
  maakFout,
  Paginakop,
  Paginavoet,
  SluitDialoog,
  StappenLayout,
} from './Gemeenschappelijk';
import { toNumericInput } from './numericInput';
import { Pand } from './pandenStorage';
import { useTaal } from './taal/taal';
import { useDemoControls } from './useDemoControls';
import { useFormLeaveGuard } from './useFormLeaveGuard';
import { URL_PANDEN, URL_VOORBEREIDING } from './urls';

interface IPandFormulierProps {
  modus: 'toevoegen' | 'wijzigen';
  bestaandPand?: Pand | null;
  onOpslaan: (pand: Pand) => void;
}

/** Form to add a building or to change an existing one. */
export const PandFormulier = ({ modus, bestaandPand, onOpslaan }: IPandFormulierProps) => {
  useDemoControls();
  const { t } = useTaal();
  const tekst = t.pand;
  const { showLeaveDialog, leaveTarget, dismissLeaveDialog } = useFormLeaveGuard(URL_VOORBEREIDING);

  const [straatnaam, setStraatnaam] = useState(bestaandPand?.straatnaam ?? '');
  const [huisnummer, setHuisnummer] = useState(bestaandPand?.huisnummer ?? '');
  const [postcode, setPostcode] = useState(bestaandPand?.postcode ?? '');
  const [plaatsnaam, setPlaatsnaam] = useState(bestaandPand?.plaatsnaam ?? '');
  const [daktype, setDaktype] = useState(bestaandPand?.daktype ?? '');
  const [dakoppervlak, setDakoppervlak] = useState(bestaandPand?.dakoppervlak ?? '');
  const [bereikbaar, setBereikbaar] = useState(bestaandPand?.bereikbaar ?? '');
  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const fillAdres = (nextPostcode: string, nextHuisnummer: string) => {
    const adres = lookupAdres(nextPostcode, nextHuisnummer);
    if (!adres) return;
    setStraatnaam(adres.straatnaam);
    setPlaatsnaam(adres.plaatsnaam);
  };

  const validate = (): Record<string, FieldError> => {
    const newErrors: Record<string, FieldError> = {};

    if (!/^\d{4}\s?[A-Za-z]{2}$/.test(postcode.trim())) {
      newErrors.postcode = maakFout(tekst.fouten.postcode, 'postcode-label');
    }
    if (!huisnummer.trim()) {
      newErrors.huisnummer = maakFout(tekst.fouten.huisnummer, 'huisnummer-label');
    }
    if (!daktype) {
      newErrors.daktype = maakFout(tekst.fouten.daktype, 'daktype-label');
    }
    if (!dakoppervlak.trim()) {
      newErrors.dakoppervlak = maakFout(tekst.fouten.dakoppervlakLeeg, 'dakoppervlak-label');
    } else if (!(Number(dakoppervlak.replace(',', '.')) > 0)) {
      newErrors.dakoppervlak = maakFout(tekst.fouten.dakoppervlakGetal, 'dakoppervlak-label');
    }
    if (!bereikbaar) {
      newErrors.bereikbaar = maakFout(tekst.fouten.bereikbaar, 'bereikbaar-label');
    }

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setTimeout(() => errorSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      return;
    }
    onOpslaan({ straatnaam, huisnummer, postcode, plaatsnaam, daktype, dakoppervlak, bereikbaar });
    window.location.href = URL_PANDEN;
  };

  const hasErrors = Object.keys(errors).length > 0;
  const toevoegen = modus === 'toevoegen';

  return (
    <body className="rvo-theme rvo-responsive">
      <Paginakop t={t} />

      <StappenLayout t={t} huidig="panden" substap={modus}>
        <div className="rvo-form">
          <LayoutFlow gap="sm">
            <div>
              <Link href={URL_PANDEN} iconPlacement="left" icon="terug" noUnderline={true}>
                {t.vorigeStap}
              </Link>
              <Heading type="h1">{toevoegen ? tekst.kopToevoegen : tekst.kopWijzigen}</Heading>
              <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">
                {toevoegen ? tekst.introToevoegen : tekst.introWijzigen}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <LayoutFlow gap="xl">
                {hasErrors && <FoutOverzicht t={t} errors={errors} innerRef={errorSummaryRef} />}

                <Fieldset legend={tekst.locatie}>
                  <FormField label={tekst.land} warningText={tekst.landWaarschuwing}>
                    <FormField.Text disabled={true} value={tekst.nederland} />
                  </FormField>
                  <FormField id="postcode" label={tekst.postcode} errorText={errors.postcode?.fieldText}>
                    <FormField.Text
                      sizeInput="sm"
                      maxLength={7}
                      value={postcode}
                      onChange={(e) => {
                        setPostcode(e.target.value);
                        fillAdres(e.target.value, huisnummer);
                      }}
                      invalid={!!errors.postcode}
                    />
                  </FormField>
                  <FormField id="huisnummer" label={tekst.huisnummer} errorText={errors.huisnummer?.fieldText}>
                    <FormField.Text
                      sizeInput="sm"
                      value={huisnummer}
                      onChange={(e) => {
                        setHuisnummer(e.target.value);
                        fillAdres(postcode, e.target.value);
                      }}
                      invalid={!!errors.huisnummer}
                    />
                  </FormField>
                  <FormField
                    id="straatnaam"
                    label={tekst.straatnaam}
                    helperText={straatnaam ? tekst.auto : tekst.autoLeeg}
                  >
                    <FormField.Text value={straatnaam} disabled={true} />
                  </FormField>
                  <FormField
                    id="plaatsnaam"
                    label={tekst.plaatsnaam}
                    helperText={plaatsnaam ? tekst.auto : tekst.autoLeeg}
                  >
                    <FormField.Text value={plaatsnaam} disabled={true} />
                  </FormField>
                </Fieldset>

                <div className="rvo-layout-column rvo-layout-gap--xs">
                  <Heading type="h2" noMargins>
                    {tekst.infoDak}
                  </Heading>
                  <div className="rvo-layout-column rvo-layout-gap--xl">
                    <div
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setDaktype(e.target.id === 'plat-dak' ? 'plat' : 'schuin')
                      }
                    >
                      <FormField id="daktype" label={tekst.typeDak} errorText={errors.daktype?.fieldText}>
                        <FormField.RadioButtonGroup
                          name="daktype"
                          invalid={!!errors.daktype}
                          options={[
                            { id: 'plat-dak', label: t.daktypen.plat, checked: daktype === 'plat' },
                            { id: 'schuin-dak', label: t.daktypen.schuin, checked: daktype === 'schuin' },
                          ]}
                        />
                      </FormField>
                    </div>
                    <FormField
                      id="dakoppervlak"
                      label={tekst.dakoppervlak}
                      helperText={tekst.dakoppervlakHelper}
                      errorText={errors.dakoppervlak?.fieldText}
                    >
                      <FormField.Text
                        sizeInput="sm"
                        inputMode="decimal"
                        autoComplete="off"
                        suffix="m²"
                        value={dakoppervlak}
                        onChange={(e) => setDakoppervlak(toNumericInput(e.target.value))}
                        invalid={!!errors.dakoppervlak}
                      />
                    </FormField>
                    <div
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setBereikbaar(e.target.id === 'bereikbaar-ja' ? 'ja' : 'nee')
                      }
                    >
                      <FormField
                        id="bereikbaar"
                        label={tekst.bereikbaar}
                        helperText={tekst.bereikbaarHelper}
                        errorText={errors.bereikbaar?.fieldText}
                      >
                        <FormField.RadioButtonGroup
                          name="dak-bereikbaar"
                          invalid={!!errors.bereikbaar}
                          options={[
                            { id: 'bereikbaar-ja', label: t.jaNee.ja, checked: bereikbaar === 'ja' },
                            { id: 'bereikbaar-nee', label: t.jaNee.nee, checked: bereikbaar === 'nee' },
                          ]}
                        />
                      </FormField>
                    </div>
                  </div>
                </div>

                <ActionGroup>
                  <Button kind="primary" size="md" type="submit">
                    {t.volgendeStap}
                  </Button>
                  {toevoegen && (
                    <Button kind="secondary" size="md" icon="plus" iconPlacement="left">
                      {tekst.opslaanEnNog}
                    </Button>
                  )}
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
