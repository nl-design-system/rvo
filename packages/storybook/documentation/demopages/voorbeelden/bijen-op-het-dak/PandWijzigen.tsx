import {
  ActionGroup,
  Alert,
  Button,
  Dialog,
  Fieldset,
  Footer,
  FormField,
  Grid,
  Header,
  Heading,
  LayoutFlow,
  Link,
  MaxWidthLayout,
  MenuBar,
  ProgressTracker,
  SkipLink,
} from '@nl-rvo/component-library-react';
import { defaultSecondaryFooterItems } from '../../common/defaultSecondaryFooterItems';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { clearEditPandIndex, getEditPandIndex, getPanden, updatePand } from './pandenStorage';
import { getProject } from './projectStorage';
import { toNumericInput } from './numericInput';
import { AUTO, AUTO_LEEG, lookupAdres } from './adresLookup';
import { useDemoControls } from './useDemoControls';
import { useFormLeaveGuard } from './useFormLeaveGuard';

const URL_VOORBEREIDING =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-voordat-u-begint-met-aanvragen--default&viewMode=story';
const URL_PANDEN = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-panden--default&viewMode=story';
const URL_PAND_WIJZIGEN = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-pand-wijzigen--default&viewMode=story';

const URL_GEGEVENS = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-controleer-gegevens--default&viewMode=story';
const URL_PROJECTGEGEVENS =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-projectgegevens--default&viewMode=story';
const URL_DOCUMENTEN = 'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-documenten--default&viewMode=story';
const URL_CONTROLEREN =
  'iframe.html?id=pagina-s-voorbeelden-bijen-op-het-dak-controleren-en-versturen--default&viewMode=story';

const PandWijzigen = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1020);
  useDemoControls();
  const { showLeaveDialog, leaveTarget, dismissLeaveDialog } = useFormLeaveGuard(URL_VOORBEREIDING);

  const editIndex = getEditPandIndex();
  const existingPand = editIndex !== null ? getPanden()[editIndex] : null;

  const [straatnaam, setStraatnaam] = useState(existingPand?.straatnaam ?? '');
  const [huisnummer, setHuisnummer] = useState(existingPand?.huisnummer ?? '');
  const [postcode, setPostcode] = useState(existingPand?.postcode ?? '');
  const [plaatsnaam, setPlaatsnaam] = useState(existingPand?.plaatsnaam ?? '');
  const [daktype, setDaktype] = useState(existingPand?.daktype ?? '');
  const [dakoppervlak, setDakoppervlak] = useState(existingPand?.dakoppervlak ?? '');
  const [bereikbaar, setBereikbaar] = useState(existingPand?.bereikbaar ?? '');

  const [dakoppervlakError, setDakoppervlakError] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const fillAdres = (nextPostcode: string, nextHuisnummer: string) => {
    const adres = lookupAdres(nextPostcode, nextHuisnummer);
    if (!adres) return;
    setStraatnaam(adres.straatnaam);
    setPlaatsnaam(adres.plaatsnaam);
  };

  const projectCompleted = !!getProject();
  const progressSteps = [
    {
      state: 'completed' as const,
      label: 'Controleer gegevens',
      link: URL_GEGEVENS,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: (projectCompleted ? 'completed' : 'incomplete') as 'completed' | 'incomplete',
      label: 'Projectgegevens',
      link: URL_PROJECTGEGEVENS,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: 'doing' as const,
      label: 'Gebouwen',
      link: URL_PANDEN,
      size: 'md' as const,
      line: 'substep-start' as const,
    },
    {
      state: 'doing' as const,
      label: 'Gebouw wijzigen',
      link: URL_PAND_WIJZIGEN,
      size: 'sm' as const,
      line: 'substep-end' as const,
    },
    {
      state: 'incomplete' as const,
      label: 'Documenten',
      link: URL_DOCUMENTEN,
      size: 'md' as const,
      line: 'straight' as const,
    },
    {
      state: 'incomplete' as const,
      label: 'Controleren en versturen',
      link: URL_CONTROLEREN,
      size: 'md' as const,
      line: 'none' as const,
    },
  ];

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 1020);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const area = Number(dakoppervlak.replace(',', '.'));
    if (!dakoppervlak.trim()) {
      setDakoppervlakError('Het veld Dakoppervlak is niet ingevuld, maar wel verplicht. Vul het dakoppervlak in.');
    } else if (!(area > 0)) {
      setDakoppervlakError('Vul bij Dakoppervlak een getal in dat groter is dan 0.');
    } else {
      setDakoppervlakError(null);
    }
    if (!dakoppervlak.trim() || !(area > 0)) {
      setTimeout(() => errorSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
      return;
    }
    if (editIndex !== null) {
      updatePand(editIndex, { straatnaam, huisnummer, postcode, plaatsnaam, daktype, dakoppervlak, bereikbaar });
      clearEditPandIndex();
    }
    window.location.href = URL_PANDEN;
  };

  return (
    <body className="rvo-theme rvo-responsive">
      <SkipLink textContent="Ga naar stappen" anchorLink="#stappen" />
      <SkipLink textContent="Ga naar inhoud" anchorLink="#inhoud" />
      <Header />
      <div className="rvo-padding-inline-end--sm rvo-padding-inline-start--sm">
        <MenuBar
          items={[
            { label: 'Bijen op het dak subsidie (FSSBD)', link: URL_VOORBEREIDING },
            { align: 'right', label: 'Hulp & Contact', link: '#' },
            { align: 'right', label: 'English', icon: 'wereldbol', link: '#' },
            { align: 'right', label: 'Marja de Bie', link: '#', icon: 'user' },
          ]}
          size="lg"
          useIcons={true}
          iconPlacement="before"
          maxWidth="md"
          horizontalRule={true}
        />
      </div>

      <MaxWidthLayout size="md" className="rvo-padding-block-start--2xl rvo-padding-block-end--3xl">
        <Grid
          columns={isDesktop ? 'two' : 'one'}
          gap="2xl"
          division={isDesktop ? '1fr 3fr' : undefined}
          className="rvo-padding-inline-start--md rvo-padding-inline-end--md"
        >
          <aside id="stappen" tabIndex={-1}>
            <ProgressTracker steps={progressSteps} />
          </aside>

          <main id="inhoud" tabIndex={-1}>
            <div className="rvo-form">
              <LayoutFlow gap="sm">
                <div>
                  <Link href={URL_PANDEN} iconPlacement="left" icon="terug" noUnderline={true}>
                    Vorige stap
                  </Link>
                  <Heading type="h1">Gebouw wijzigen</Heading>
                  <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-paragraph--lg">
                    Pas de gegevens aan van het gebouw waarop u bijenkasten wilt plaatsen.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <LayoutFlow gap="xl">
                    {dakoppervlakError && (
                      <div ref={errorSummaryRef} tabIndex={-1}>
                        <Alert kind="error" padding="md">
                          <strong>Er zijn velden niet of onjuist ingevuld. Herstel dit om door te gaan.</strong>
                          <ul className="rvo-ul rvo-ul--no-margin rvo-ul--no-padding">
                            <li>
                              <a href="#dakoppervlak-label" className="rvo-link rvo-link--donkerblauw">
                                {dakoppervlakError}
                              </a>
                            </li>
                          </ul>
                        </Alert>
                      </div>
                    )}

                    <Fieldset legend="Locatie van het gebouw">
                      <FormField label="Land" warningText="Alleen gebouwen in Nederland komen in aanmerking.">
                        <FormField.Text disabled={true} value="Nederland" />
                      </FormField>
                      <FormField label="Postcode">
                        <FormField.Text
                          sizeInput="sm"
                          maxLength={7}
                          value={postcode}
                          onChange={(e) => {
                            setPostcode(e.target.value);
                            fillAdres(e.target.value, huisnummer);
                          }}
                        />
                      </FormField>
                      <FormField label="Huisnummer">
                        <FormField.Text
                          sizeInput="sm"
                          value={huisnummer}
                          onChange={(e) => {
                            setHuisnummer(e.target.value);
                            fillAdres(postcode, e.target.value);
                          }}
                        />
                      </FormField>
                      <FormField label="Straatnaam" helperText={straatnaam ? AUTO : AUTO_LEEG}>
                        <FormField.Text value={straatnaam} disabled={true} />
                      </FormField>
                      <FormField label="Plaatsnaam" helperText={plaatsnaam ? AUTO : AUTO_LEEG}>
                        <FormField.Text value={plaatsnaam} disabled={true} />
                      </FormField>
                    </Fieldset>

                    <div className="rvo-layout-column rvo-layout-gap--xs">
                      <Heading type="h2" noMargins>
                        Informatie over het dak
                      </Heading>
                      <div className="rvo-layout-column rvo-layout-gap--xl">
                        <div
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setDaktype(e.target.id === 'plat-dak' ? 'Plat dak' : 'Schuin dak')
                          }
                        >
                          <FormField id="daktype" label="Type dak">
                            <FormField.RadioButtonGroup
                              name="daktype"
                              options={[
                                { id: 'plat-dak', label: 'Plat dak', checked: daktype === 'Plat dak' },
                                { id: 'schuin-dak', label: 'Schuin dak', checked: daktype === 'Schuin dak' },
                              ]}
                            />
                          </FormField>
                        </div>
                        <FormField
                          id="dakoppervlak"
                          label="Dakoppervlak"
                          helperText="Het beschikbare dakoppervlak waarop de bijenkasten worden geplaatst."
                          errorText={dakoppervlakError ?? undefined}
                        >
                          <FormField.Text
                            inputMode="decimal"
                            autoComplete="off"
                            suffix="m²"
                            invalid={!!dakoppervlakError}
                            value={dakoppervlak}
                            onChange={(e) => setDakoppervlak(toNumericInput(e.target.value))}
                          />
                        </FormField>
                        <div
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setBereikbaar(e.target.id === 'bereikbaar-ja' ? 'Ja' : 'Nee')
                          }
                        >
                          <FormField
                            id="bereikbaar"
                            label="Is het dak bereikbaar voor onderhoud?"
                            helperText="Het dak moet minimaal 2 keer per jaar bereikbaar zijn voor de imker."
                          >
                            <FormField.RadioButtonGroup
                              name="dak-bereikbaar"
                              options={[
                                { id: 'bereikbaar-ja', label: 'Ja', checked: bereikbaar === 'Ja' },
                                { id: 'bereikbaar-nee', label: 'Nee', checked: bereikbaar === 'Nee' },
                              ]}
                            />
                          </FormField>
                        </div>
                      </div>
                    </div>

                    <ActionGroup>
                      <Button kind="primary" size="md" type="submit">
                        Volgende stap
                      </Button>
                    </ActionGroup>
                  </LayoutFlow>
                </form>
              </LayoutFlow>
            </div>
          </main>
        </Grid>
      </MaxWidthLayout>

      <Footer
        secondaryMenu={[
          ...defaultSecondaryFooterItems,
          { content: 'Demo', link: '#demo' },
          { content: 'Reset', link: '#reset' },
        ]}
        maxWidth="md"
      />
      {showLeaveDialog && (
        <Dialog
          isOpen={true}
          onClose={dismissLeaveDialog}
          isModal={true}
          actionGroup={
            <ActionGroup>
              <Button
                kind="primary"
                size="md"
                onClick={() => {
                  window.location.href = URL_VOORBEREIDING;
                }}
              >
                Opslaan en sluiten
              </Button>
              <Button kind="secondary" size="md" onClick={dismissLeaveDialog}>
                Terug
              </Button>
              <Button
                kind="warning"
                size="md"
                onClick={() => {
                  window.location.href = leaveTarget;
                }}
              >
                Sluiten zonder opslaan
              </Button>
            </ActionGroup>
          }
        >
          <Heading type="h2">Wilt u het formulier sluiten?</Heading>
          <p className="rvo-paragraph">
            Uw wijzigingen zijn nog niet opgeslagen. Als u sluit zonder op te slaan, gaan uw wijzigingen verloren.
          </p>
        </Dialog>
      )}
    </body>
  );
};

export default PandWijzigen;
