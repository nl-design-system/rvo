import {
  ActionGroup,
  Alert,
  Button,
  Dialog,
  Footer,
  Grid,
  Header,
  Heading,
  MaxWidthLayout,
  MenuBar,
  ProgressTracker,
  SkipLink,
} from '@nl-rvo/component-library-react';
import { ReactNode, Ref, useEffect, useState } from 'react';
import { getBijenkasten } from './bijenkastenStorage';
import { getOffertes, getTekeningen } from './documentenStorage';
import { getPanden } from './pandenStorage';
import { getProject } from './projectStorage';
import type { Vertalingen } from './taal/nl';
import {
  URL_CONTROLEREN,
  URL_DOCUMENTEN,
  URL_GEGEVENS,
  URL_PAND_TOEVOEGEN,
  URL_PAND_WIJZIGEN,
  URL_PANDEN,
  URL_PROJECTGEGEVENS,
  URL_VOORBEREIDING,
} from './urls';

interface TekstProps {
  t: Vertalingen;
}

/** Skip links, header and menu bar that every page of the example starts with. */
export const Paginakop = ({
  t,
  voorbereidingUrl = URL_VOORBEREIDING,
  skipLinks = true,
}: TekstProps & { voorbereidingUrl?: string; skipLinks?: boolean }) => (
  <>
    {skipLinks && (
      <>
        <SkipLink textContent={t.skipLinks.stappen} anchorLink="#stappen" />
        <SkipLink textContent={t.skipLinks.inhoud} anchorLink="#inhoud" />
      </>
    )}
    <Header />
    <div className="rvo-padding-inline-end--sm rvo-padding-inline-start--sm">
      <MenuBar
        items={[
          { label: t.titel, link: voorbereidingUrl },
          { align: 'right', label: t.menu.hulp, link: '#' },
          { align: 'right', label: t.menu.taalWisselen, icon: 'wereldbol', link: '#taal' },
          { align: 'right', label: t.menu.gebruiker, link: '#', icon: 'user' },
        ]}
        size="lg"
        useIcons={true}
        iconPlacement="before"
        maxWidth="md"
        horizontalRule={true}
      />
    </div>
  </>
);

export const Paginavoet = ({ t }: TekstProps) => (
  <Footer
    secondaryMenu={[
      { content: t.voet.contact, link: 'https://www.rvo.nl/onderwerpen/contact' },
      { content: t.voet.privacy, link: 'https://www.rvo.nl/onderwerpen/privacy' },
      { content: t.voet.cookies, link: 'https://www.rvo.nl/onderwerpen/cookies' },
      { content: t.voet.toegankelijkheid, link: '#' },
      { content: t.voet.proclaimer, link: 'https://www.rvo.nl/onderwerpen/proclaimer' },
      { content: t.voet.kwetsbaarheid, link: 'https://www.rvo.nl/onderwerpen/kwetsbaarheid' },
      { content: t.voet.demo, link: '#demo' },
      { content: t.voet.reset, link: '#reset' },
    ]}
    maxWidth="md"
  />
);

export type Stap = 'gegevens' | 'project' | 'panden' | 'documenten' | 'controleren';

type StapState = 'completed' | 'incomplete' | 'doing';

/** The progress tracker of the application steps. The step you are on is marked as the current step. */
export const Stappen = ({ t, huidig, substap }: TekstProps & { huidig: Stap; substap?: 'toevoegen' | 'wijzigen' }) => {
  const klaar: Record<Stap, boolean> = {
    gegevens: true,
    project: !!getProject(),
    panden: getPanden().length > 0 && getBijenkasten().length > 0,
    documenten: getOffertes().length > 0 && getTekeningen().length > 0,
    controleren: false,
  };
  const state = (stap: Stap): StapState => (stap === huidig ? 'doing' : klaar[stap] ? 'completed' : 'incomplete');

  const applicationSteps = [
    { stap: 'gegevens' as const, label: t.stappen.gegevens, link: URL_GEGEVENS },
    { stap: 'project' as const, label: t.stappen.project, link: URL_PROJECTGEGEVENS },
    { stap: 'panden' as const, label: t.stappen.panden, link: URL_PANDEN },
    { stap: 'documenten' as const, label: t.stappen.documenten, link: URL_DOCUMENTEN },
    { stap: 'controleren' as const, label: t.stappen.controleren, link: URL_CONTROLEREN },
  ].flatMap(({ stap, label, link }) => {
    const heeftSubstap = stap === 'panden' && substap !== undefined;
    const hoofdstap = {
      state: state(stap),
      label,
      link,
      size: 'md' as const,
      line: heeftSubstap ? ('substep-start' as const) : ('straight' as const),
    };
    if (!heeftSubstap) return [hoofdstap];
    return [
      hoofdstap,
      {
        state: 'doing' as const,
        label: substap === 'toevoegen' ? t.stappen.pandToevoegen : t.stappen.pandWijzigen,
        link: substap === 'toevoegen' ? URL_PAND_TOEVOEGEN : URL_PAND_WIJZIGEN,
        size: 'sm' as const,
        line: 'substep-end' as const,
      },
    ];
  });

  // The start step names the steps, the end step is the confirmation after sending
  const steps = [
    { state: 'start' as const, label: t.stappen.start, size: 'md' as const, line: 'straight' as const },
    ...applicationSteps,
    { state: 'end' as const, label: t.stappen.einde, size: 'md' as const, line: 'none' as const },
  ];

  return (
    <aside id="stappen" tabIndex={-1}>
      <ProgressTracker steps={steps} />
    </aside>
  );
};

/** Layout of the application steps: progress tracker next to the content. */
export const StappenLayout = ({
  t,
  huidig,
  substap,
  children,
}: TekstProps & { huidig: Stap; substap?: 'toevoegen' | 'wijzigen'; children: ReactNode }) => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1020);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 1020);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <MaxWidthLayout size="md" className="rvo-padding-block-start--2xl rvo-padding-block-end--3xl">
      <Grid
        columns={isDesktop ? 'two' : 'one'}
        gap="2xl"
        division={isDesktop ? '1fr 3fr' : undefined}
        className="rvo-padding-inline-start--md rvo-padding-inline-end--md"
      >
        <Stappen t={t} huidig={huidig} substap={substap} />
        <main id="inhoud" tabIndex={-1}>
          {children}
        </main>
      </Grid>
    </MaxWidthLayout>
  );
};

export interface FieldError {
  before: string;
  linkLabel: string;
  after: string;
  fieldText: string;
  anchor: string;
}

/** Builds a field error from a translated error text. */
export const maakFout = (tekst: { voor: string; link: string; na: string }, anchor: string): FieldError => ({
  before: tekst.voor,
  linkLabel: tekst.link,
  after: tekst.na,
  fieldText: `${tekst.voor}${tekst.link}${tekst.na}`,
  anchor,
});

export const FoutOverzicht = ({
  t,
  errors,
  innerRef,
}: TekstProps & { errors: Record<string, FieldError>; innerRef: Ref<HTMLDivElement> }) => (
  <div ref={innerRef} tabIndex={-1}>
    <Alert kind="error" padding="md">
      <strong>{t.foutOverzicht}</strong>
      <ul className="rvo-ul rvo-ul--no-margin rvo-ul--no-padding">
        {Object.entries(errors).map(([key, err]) => (
          <li key={key}>
            {err.before}
            <a href={`#${err.anchor}`} className="rvo-link rvo-link--donkerblauw">
              {err.linkLabel}
            </a>
            {err.after}
          </li>
        ))}
      </ul>
    </Alert>
  </div>
);

export const SluitDialoog = ({
  t,
  onClose,
  leaveTarget,
  voorbereidingUrl = URL_VOORBEREIDING,
}: TekstProps & { onClose: () => void; leaveTarget: string; voorbereidingUrl?: string }) => (
  <Dialog
    isOpen={true}
    onClose={onClose}
    isModal={true}
    actionGroup={
      <ActionGroup>
        <Button
          kind="primary"
          size="md"
          onClick={() => {
            window.location.href = voorbereidingUrl;
          }}
        >
          {t.sluitDialoog.opslaanEnSluiten}
        </Button>
        <Button kind="secondary" size="md" onClick={onClose}>
          {t.sluitDialoog.terug}
        </Button>
        <Button
          kind="warning"
          size="md"
          onClick={() => {
            window.location.href = leaveTarget;
          }}
        >
          {t.sluitDialoog.sluitenZonderOpslaan}
        </Button>
      </ActionGroup>
    }
  >
    <Heading type="h2">{t.sluitDialoog.titel}</Heading>
    <p className="rvo-paragraph">{t.sluitDialoog.tekst}</p>
  </Dialog>
);
