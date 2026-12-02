/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import {
  ActionGroup,
  Alert,
  Button,
  Card,
  CheckBoxFilter,
  Fieldset,
  FormField,
  Footer,
  Grid,
  Header,
  Heading,
  Icon,
  LayoutFlow,
  MaxWidthLayout,
  MenuBar,
  PageNumberNavigation,
  Select,
  StatusIcon,
  Tag,
  TextInput,
} from '@nl-rvo/component-library-react';
import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { defaultFooterItems } from '../../../demopages/common/defaultFooterItems';
import { defaultSecondaryFooterItems } from '../../../demopages/common/defaultSecondaryFooterItems';

const bedrijfsmiddelen = [
  { title: '(Biologische) ontzwavelingsinstallatie', code: 'D 4325', regeling: 'MIA\\Vamil' },
  {
    title: '(Zeer) duurzaam utiliteitsgebouw conform Milieulijst 2023, 2024 of 2025',
    code: 'D 5230',
    regeling: 'MIA\\Vamil',
  },
  {
    title: '3D-printer voor het vervangen van (industriële) productieapparatuur',
    code: 'B 1211',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Accu (batterij) voor opslag van duurzaam opgewekte elektriciteit [W]', code: '251118', regeling: 'EIA' },
  { title: 'Accu voor stroomvoorziening van lokale activiteiten', code: 'D 4316', regeling: 'MIA\\Vamil' },
  { title: 'Adiabatische luchtkoeling in stallen', code: '210208', regeling: 'EIA' },
  { title: 'Aerodynamische aanhanger [W]', code: '241228', regeling: 'EIA' },
  { title: 'Aerodynamische vrachtwagencabine [W]', code: '241229', regeling: 'EIA' },
  { title: 'Agrarische drone', code: '221233', regeling: 'EIA' },
  { title: 'Akoestische afschrikkingsapparatuur aan visnetten', code: 'F 2510', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur of voorziening voor demontage ten behoeve van hergebruik of recycling',
    code: 'F 1301',
    regeling: 'MIA\\Vamil',
  },
  {
    title:
      'Apparatuur of voorzieningen voor gescheiden opvang van mest en urine in varkens- of rundveestallen (aanpassen bestaande situatie)',
    code: 'F 2206',
    regeling: 'MIA\\Vamil',
  },
  {
    title: 'Apparatuur of voorzieningen voor het combineren van akkerbouw of veeteelt met bomen en struiken',
    code: 'A 2300',
    regeling: 'MIA\\Vamil',
  },
  {
    title: 'Apparatuur of voorzieningen voor het voorkomen van plastics in het milieu',
    code: 'F 1760',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor beheer van metaalbewerkingsvloeistoffen', code: 'G 1230', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur voor de chemische recycling van kunststof afvalstoffen',
    code: 'F 1409',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor de winning van blad-eiwit', code: 'F 2714', regeling: 'MIA\\Vamil' },
  { title: 'Apparatuur voor de winning van eiwit', code: 'F 2715', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur voor elektrificatie van processen in de chemische industrie',
    code: 'F 4111',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor emissiereductie van lachgas en methaan', code: 'F 4200', regeling: 'MIA\\Vamil' },
  { title: 'Apparatuur voor het afvangen van CO₂ voor nuttige toepassing', code: 'F 4101', regeling: 'MIA\\Vamil' },
  { title: 'Apparatuur voor het binden van CO₂', code: 'F 4103', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur voor het opwaarderen van plantaardige (rest)stromen tot voedingsmiddelen',
    code: 'F 2605',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor het opwerken van plantenresten tot grondstof', code: 'F 2150', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur voor het transport van afgevangen CO₂ voor nuttige toepassing',
    code: 'F 4102',
    regeling: 'MIA\\Vamil',
  },
  {
    title: 'Apparatuur voor het verminderen van ammoniak- en methaanemissies tijdens uitrijden van dierlijke mest',
    code: 'B 2652',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor het verwijderen van zwavelhoudende geuremissies', code: 'A 4682', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur voor het voorkomen of vervangen van gefluoreerde broeikasgassen',
    code: 'F 4201',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor het voorkomen van CO₂-vorming', code: 'F 4100', regeling: 'MIA\\Vamil' },
  { title: 'Apparatuur voor natte NOₓ-verwijdering', code: 'F 4306', regeling: 'MIA\\Vamil' },
  {
    title: 'Apparatuur voor procesgeïntegreerde emissiereductie (aanpassen bestaande situatie)',
    code: 'F 4002',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Apparatuur voor rugpapiervrije etiketten', code: 'D 1215', regeling: 'MIA\\Vamil' },
  {
    title:
      'Apparatuur voor verminderd gebruik van grondwater als gietwater in de glastuinbouw (aanpassing bestaande situatie)',
    code: 'D 2812',
    regeling: 'MIA\\Vamil',
  },
  {
    title: 'Apparatuur voor vermindering van emissies tijdens niet-reguliere bedrijfsvoering',
    code: 'F 4003',
    regeling: 'MIA\\Vamil',
  },
  {
    title: 'Automatisch meetsysteem voor het continu meten van ammoniakemissie in een stal',
    code: 'F 2207',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Bandenspanningregelsysteem [W]', code: '240906', regeling: 'EIA' },
  { title: 'Belichtingssysteem voor tuinbouwgewassen [W]', code: '220503', regeling: 'EIA' },
  { title: 'Beregeningsboom met lage waterdruk voor het beregenen van gewassen [W]', code: '221228', regeling: 'EIA' },
  { title: 'Besparingssysteem voor klimaatinstallaties [W]', code: '210906', regeling: 'EIA' },
  { title: 'Biobased isolatie voor bestaande constructies [W]', code: '210404', regeling: 'EIA' },
  {
    title: 'Biodiversiteitversterkende voorzieningen voor het aquatisch milieu',
    code: 'F 5140',
    regeling: 'MIA\\Vamil',
  },
  {
    title: 'Biogas- of biopropaanaggregaat voor stroomvoorziening van lokale activiteiten',
    code: 'F 4317',
    regeling: 'MIA\\Vamil',
  },
  { title: 'Biologische waterzuiveringsinstallatie voor een vaartuig', code: 'E 3340', regeling: 'MIA\\Vamil' },
  { title: 'Biotricklingsysteem voor het verwijderen van VOS', code: 'E 4585', regeling: 'MIA\\Vamil' },
  { title: 'Boiler gestookt met ijzerbrandstof [W]', code: '270405', regeling: 'EIA' },
  { title: 'Boomkor vervangende visinstallatie op een bestaand visserijschip', code: 'F 2511', regeling: 'MIA\\Vamil' },
  { title: 'Boosterinstallatie voor het benutten van overtollig groen gas', code: '260403', regeling: 'EIA' },
  { title: 'Brandstofcel in transportmiddelen [W]', code: '240618', regeling: 'EIA' },
  { title: 'Brandstofcelsysteem voor waterstof [W]', code: '270404', regeling: 'EIA' },
  {
    title: 'Cadmium- en fluorvrije zonnepanelen met terugnamegarantie en losmaakbare zonnecellen',
    code: 'C 1250',
    regeling: 'MIA\\Vamil',
  },
];

const investeerInOpties = [
  { id: 'agro-visserij', label: 'Agro en visserij', checked: false },
  { id: 'bouw-infra', label: 'Bouw en infrastructuur', checked: false },
  { id: 'groot-detail', label: 'Groot- en detailhandel', checked: false },
  { id: 'industrie', label: 'Industrie', checked: false },
  { id: 'milieusector', label: 'Milieusector', checked: false },
  { id: 'toerisme', label: 'Toerisme recreatie en horeca', checked: false },
  { id: 'vervoer', label: 'Vervoer en logistiek', checked: false },
];

const milieudoelOpties = [
  { id: 'afvalwater', label: 'Afval(water) verwerken', checked: false },
  { id: 'bodem', label: 'Bodem beschermen', checked: false },
  { id: 'broeikasgassen', label: 'Broeikasgassen reduceren', checked: false },
  { id: 'circulair', label: 'Circulair ondernemen', checked: false },
  { id: 'energie', label: 'Energie besparen', checked: false },
  { id: 'energietransitie', label: 'Energietransitie bevorderen', checked: false },
  { id: 'veiligheid', label: 'Externe veiligheid bevorderen', checked: false },
  { id: 'geluid', label: 'Geluidshinder beperken', checked: false },
  { id: 'grondstoffen', label: 'Grondstoffen besparen', checked: false },
  { id: 'hernieuwbaar', label: 'Hernieuwbare grondstoffen gebruiken', checked: false },
  { id: 'klimaatadaptatie', label: 'Klimaatadaptatie bevorderen', checked: false },
  { id: 'lucht', label: 'Luchtkwaliteit verbeteren', checked: false },
  { id: 'natuur', label: 'Natuurbescherming en biodiversiteit bevorderen', checked: false },
  { id: 'water', label: 'Water beheren en beschermen', checked: false },
];

const regelingOpties = [
  { id: 'eia', label: 'EIA', checked: false },
  { id: 'mia-vamil', label: 'MIA\\Vamil', checked: false },
];

interface IResultaat {
  title: string;
  code: string;
  regeling: string;
  sectoren: string[];
  doelen: string[];
  verantwoording?: string;
}

const adviseurResultaten: IResultaat[] = [
  {
    title: 'Adiabatische luchtkoeling in stallen',
    code: '210208',
    sectoren: ['agro-visserij'],
    doelen: ['energie'],
    regeling: 'EIA',
    verantwoording:
      'Deze luchtkoelingstechniek verlaagt het energieverbruik voor klimaatbeheersing, wat aansluit bij uw doel om energie te besparen. Daarom valt dit bedrijfsmiddel onder de EIA.',
  },
  {
    title: 'Apparatuur voor het afvangen van CO₂ voor nuttige toepassing',
    code: 'F 4101',
    sectoren: ['agro-visserij', 'industrie'],
    doelen: ['broeikasgassen'],
    regeling: 'MIA\\Vamil',
    verantwoording:
      'Deze apparatuur legt CO₂ vast voor hergebruik, bijvoorbeeld als meststof voor uw tomatenteelt, en draagt direct bij aan het verminderen van broeikasgassen. Daarom valt dit bedrijfsmiddel onder de MIA\\Vamil.',
  },
  {
    title: 'Apparatuur voor het binden van CO₂',
    code: 'F 4103',
    sectoren: ['agro-visserij', 'industrie', 'milieusector'],
    doelen: ['broeikasgassen'],
    regeling: 'MIA\\Vamil',
    verantwoording:
      'Deze apparatuur bindt CO₂ structureel, wat bijdraagt aan de reductie van broeikasgassen in uw bedrijfsvoering. Daarom valt dit bedrijfsmiddel onder de MIA\\Vamil.',
  },
  {
    title: 'Apparatuur voor het voorkomen van CO₂-vorming',
    code: 'F 4100',
    sectoren: ['agro-visserij', 'industrie'],
    doelen: ['broeikasgassen'],
    regeling: 'MIA\\Vamil',
    verantwoording:
      'Deze apparatuur voorkomt het ontstaan van CO₂-uitstoot bij uw processen, wat aansluit bij uw doel om broeikasgassen te reduceren. Daarom valt dit bedrijfsmiddel onder de MIA\\Vamil.',
  },
  {
    title:
      'Apparatuur voor verminderd gebruik van grondwater als gietwater in de glastuinbouw (aanpassing bestaande situatie)',
    code: 'D 2812',
    sectoren: ['agro-visserij'],
    doelen: ['water'],
    regeling: 'MIA\\Vamil',
    verantwoording:
      'Deze apparatuur is specifiek ontwikkeld voor de glastuinbouw en vermindert het gebruik van grondwater als gietwater, passend bij uw sector en milieudoelen. Daarom valt dit bedrijfsmiddel onder de MIA\\Vamil.',
  },
  {
    title: 'Belichtingssysteem voor tuinbouwgewassen [W]',
    code: '220503',
    sectoren: ['agro-visserij'],
    doelen: ['energie'],
    regeling: 'EIA',
    verantwoording:
      'Dit energiezuinige belichtingssysteem is specifiek bedoeld voor tuinbouwgewassen zoals tomaten en verlaagt uw energieverbruik. Daarom valt dit bedrijfsmiddel onder de EIA.',
  },
  {
    title: 'Beregeningsboom met lage waterdruk voor het beregenen van gewassen [W]',
    code: '221228',
    sectoren: ['agro-visserij'],
    doelen: ['energie', 'water'],
    regeling: 'EIA',
    verantwoording:
      'Dit systeem beregent gewassen met lage waterdruk, wat energie bespaart bij de watervoorziening van uw tomatenteelt. Daarom valt dit bedrijfsmiddel onder de EIA.',
  },
  {
    title: 'Besparingssysteem voor klimaatinstallaties [W]',
    code: '210906',
    sectoren: ['agro-visserij'],
    doelen: ['energie'],
    regeling: 'EIA',
    verantwoording:
      'Dit besparingssysteem verlaagt het energieverbruik van klimaatinstallaties in uw kas, wat direct bijdraagt aan uw doel om energie te besparen. Daarom valt dit bedrijfsmiddel onder de EIA.',
  },
  {
    title: 'Accu (batterij) voor opslag van duurzaam opgewekte elektriciteit [W]',
    code: '251118',
    regeling: 'EIA',
    sectoren: ['agro-visserij', 'bouw-infra', 'industrie'],
    doelen: ['energie', 'energietransitie'],
  },
  {
    title: 'Aerodynamische aanhanger [W]',
    code: '241228',
    regeling: 'EIA',
    sectoren: ['vervoer'],
    doelen: ['energie', 'broeikasgassen'],
  },
  {
    title: 'Aerodynamische vrachtwagencabine [W]',
    code: '241229',
    regeling: 'EIA',
    sectoren: ['vervoer'],
    doelen: ['energie', 'broeikasgassen'],
  },
  {
    title: 'Bandenspanningregelsysteem [W]',
    code: '240906',
    regeling: 'EIA',
    sectoren: ['vervoer'],
    doelen: ['energie'],
  },
  {
    title: '(Biologische) ontzwavelingsinstallatie',
    code: 'D 4325',
    regeling: 'MIA\\Vamil',
    sectoren: ['industrie', 'milieusector'],
    doelen: ['lucht'],
  },
  {
    title: 'Akoestische afschrikkingsapparatuur aan visnetten',
    code: 'F 2510',
    regeling: 'MIA\\Vamil',
    sectoren: ['agro-visserij'],
    doelen: ['natuur'],
  },
  {
    title: 'Apparatuur voor demontage ten behoeve van hergebruik of recycling',
    code: 'F 1301',
    regeling: 'MIA\\Vamil',
    sectoren: ['industrie', 'milieusector'],
    doelen: ['circulair', 'grondstoffen'],
  },
];

const DEFAULT_VRAAG =
  'Wij zijn een glastuinbouwbedrijf gespecialiseerd in tomatenteelt. We zoeken mogelijkheden om energie te besparen en onze CO₂-uitstoot te verminderen.';

const GREETING_HELP =
  'Stel een vervolgvraag om het advies te verfijnen, bijvoorbeeld "Ook water besparen" of "Alleen EIA".';

interface ISelectedFilters {
  investeer: string[];
  milieu: string[];
  regeling: string[];
}

interface IMessage {
  id: number;
  sender: 'gebruiker' | 'assistent';
  text: string;
}

const noFilters: ISelectedFilters = { investeer: [], milieu: [], regeling: [] };

// Keywords the assistant recognises in a question, per filter option
const investeerKeywords: Record<string, string[]> = {
  'agro-visserij': [
    'agro',
    'landbouw',
    'tuinbouw',
    'glastuinbouw',
    'kas',
    'tomaat',
    'tomaten',
    'teelt',
    'vee',
    'stal',
    'visserij',
    'vis',
  ],
  'bouw-infra': ['bouw', 'infrastructuur', 'aannemer'],
  'groot-detail': ['groothandel', 'detailhandel', 'winkel', 'handel'],
  industrie: ['industrie', 'fabriek', 'productie'],
  milieusector: ['milieusector', 'afvalverwerking', 'recycling'],
  toerisme: ['toerisme', 'recreatie', 'horeca', 'hotel', 'restaurant'],
  vervoer: ['vervoer', 'transport', 'logistiek', 'vrachtwagen', 'chauffeur'],
};

const milieuKeywords: Record<string, string[]> = {
  afvalwater: ['afvalwater', 'afval verwerken'],
  bodem: ['bodem'],
  broeikasgassen: ['broeikas', 'co2', 'co₂', 'uitstoot', 'emissie'],
  circulair: ['circulair', 'hergebruik', 'recycl'],
  energie: ['energie', 'stroom', 'zuinig', 'besparen op energie'],
  energietransitie: ['energietransitie', 'duurzame energie', 'zonnepanelen'],
  veiligheid: ['veiligheid'],
  geluid: ['geluid'],
  grondstoffen: ['grondstof'],
  hernieuwbaar: ['hernieuwbare', 'biobased'],
  klimaatadaptatie: ['klimaatadaptatie'],
  lucht: ['lucht', 'stikstof', 'ammoniak', 'fijnstof'],
  natuur: ['natuur', 'biodiversiteit'],
  water: ['water'],
};

const regelingKeywords: Record<string, string[]> = {
  eia: ['eia', 'energie-investeringsaftrek'],
  'mia-vamil': ['mia', 'vamil', 'milieu-investeringsaftrek'],
};

const findMatches = (text: string, keywords: Record<string, string[]>): string[] =>
  Object.keys(keywords).filter((id) =>
    keywords[id].some((keyword) =>
      // Keywords match at the start of a word, so "bouw" does not match "glastuinbouw".
      // Short keywords must match a whole word, so "vis" does not match "visueel".
      new RegExp(`(^|[^a-zà-ÿ0-9])${keyword}${keyword.length <= 3 ? '($|[^a-zà-ÿ0-9])' : ''}`).test(text),
    ),
  );

const joinLabels = (labels: string[]): string =>
  labels.length > 1 ? `${labels.slice(0, -1).join(', ')} en ${labels[labels.length - 1]}` : labels[0];

const filterResultaten = (selected: ISelectedFilters): IResultaat[] =>
  adviseurResultaten.filter(
    (item) =>
      (selected.investeer.length === 0 || item.sectoren.some((id) => selected.investeer.includes(id))) &&
      (selected.milieu.length === 0 || item.doelen.some((id) => selected.milieu.includes(id))) &&
      (selected.regeling.length === 0 || selected.regeling.includes(item.regeling === 'EIA' ? 'eia' : 'mia-vamil')),
  );

const hasFilters = (selected: ISelectedFilters): boolean =>
  selected.investeer.length > 0 || selected.milieu.length > 0 || selected.regeling.length > 0;

// Splits a message on blank lines; only paragraphs followed by another paragraph get a bottom margin
const MessageText = ({ text }: { text: string }) => {
  const paragraphs = text.split('\n\n');
  return (
    <div>
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className={`rvo-paragraph rvo-paragraph--lg rvo-margin-block-start--none ${
            index < paragraphs.length - 1 ? 'rvo-margin-block-end--md' : 'rvo-margin-block-end--none'
          }`}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
};

const MilieuEnEnergielijst = () => {
  const [selected, setSelected] = useState<ISelectedFilters>(noFilters);
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [question, setQuestion] = useState(DEFAULT_VRAAG);
  const [inputKey, setInputKey] = useState(0);
  const [vraagError, setVraagError] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [sorteerValue, setSorteerValue] = useState('title-asc');
  const nextId = useRef(0);
  const timeoutRef = useRef<number>();

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const hasAdvice = messages.length > 0;
  const filtersActive = hasFilters(selected);
  const showAdviceResults = hasAdvice || filtersActive;
  const resultaten = showAdviceResults ? filterResultaten(selected) : [];

  const addMessage = (sender: IMessage['sender'], text: string) => {
    setMessages((previous) => [...previous, { id: nextId.current++, sender, text }]);
  };

  // Applies the filters found in the question. The first question sets the filters, a follow-up adds to them
  // unless it says "alleen" (only), which replaces the matching filter group.
  const applyQuestion = (text: string): { next: ISelectedFilters; answer: string } => {
    const lowerCaseText = text.toLowerCase();
    const found: ISelectedFilters = {
      investeer: findMatches(lowerCaseText, investeerKeywords),
      milieu: findMatches(lowerCaseText, milieuKeywords),
      regeling: findMatches(lowerCaseText, regelingKeywords),
    };
    const isFirstQuestion = !hasAdvice;
    const replace = isFirstQuestion || /\b(alleen|enkel|in plaats van)\b/.test(lowerCaseText);
    const merge = (current: string[], matches: string[]) =>
      replace ? (matches.length > 0 || isFirstQuestion ? matches : current) : [...new Set([...current, ...matches])];
    const next: ISelectedFilters = {
      investeer: merge(selected.investeer, found.investeer),
      milieu: merge(selected.milieu, found.milieu),
      regeling: merge(selected.regeling, found.regeling),
    };

    if (!hasFilters(found)) {
      return {
        next: isFirstQuestion ? noFilters : selected,
        answer:
          'Ik kon uit uw vraag geen filters afleiden. Noem bijvoorbeeld uw sector en wat u wilt bereiken, zoals "energie besparen in de glastuinbouw".',
      };
    }

    const label = (options: typeof investeerInOpties, ids: string[]) =>
      joinLabels(ids.map((id) => options.find((option) => option.id === id)!.label));
    const parts = [
      next.investeer.length > 0 && `de sector ${label(investeerInOpties, next.investeer)}`,
      next.milieu.length > 0 && `de milieudoelen ${label(milieudoelOpties, next.milieu)}`,
      next.regeling.length > 0 && `de regeling ${label(regelingOpties, next.regeling)}`,
    ].filter(Boolean) as string[];
    const count = filterResultaten(next).length;
    const result =
      count > 0
        ? count === 1
          ? 'Hieronder ziet u het bedrijfsmiddel dat mogelijk voor u in aanmerking komt.'
          : `Hieronder ziet u de ${count} bedrijfsmiddelen die mogelijk voor u in aanmerking komen.`
        : 'Er zijn geen bedrijfsmiddelen die aan al deze filters voldoen. Verwijder een filter of stel een andere vervolgvraag.';
    return {
      next,
      answer: `Ik heb de filters ingesteld op ${joinLabels(parts)}. ${result}${
        isFirstQuestion ? `\n\n${GREETING_HELP}` : ''
      }`,
    };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) {
      setVraagError(true);
      return;
    }
    setVraagError(false);
    addMessage('gebruiker', trimmed);
    setQuestion('');
    // The Textarea component does not support a controlled value, so it is remounted to clear it
    setInputKey((previous) => previous + 1);
    setIsTyping(true);
    const { next, answer } = applyQuestion(trimmed);
    timeoutRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setSelected(next);
      setSorteerValue('relevance');
      addMessage('assistent', answer);
    }, 800);
  };

  const handleOpnieuw = () => {
    window.clearTimeout(timeoutRef.current);
    setMessages([]);
    setSelected(noFilters);
    setQuestion(DEFAULT_VRAAG);
    setVraagError(false);
    setInputKey((previous) => previous + 1);
    setIsTyping(false);
    setSorteerValue('title-asc');
  };

  const removeTag = (group: keyof ISelectedFilters, id: string) => {
    setSelected((previous) => ({ ...previous, [group]: previous[group].filter((item) => item !== id) }));
  };

  const resetFilters = (e: React.MouseEvent) => {
    e.preventDefault();
    setSelected(noFilters);
  };

  const withChecked = (options: typeof investeerInOpties, ids: string[]) =>
    options.map((option) => ({ ...option, checked: ids.includes(option.id) }));

  const activeTags = [
    ...selected.investeer.map((id) => ({
      id,
      label: investeerInOpties.find((o) => o.id === id)!.label,
      group: 'investeer' as const,
      prefix: 'Ik wil duurzaam investeren in',
    })),
    ...selected.milieu.map((id) => ({
      id,
      label: milieudoelOpties.find((o) => o.id === id)!.label,
      group: 'milieu' as const,
      prefix: 'Mijn milieudoel is',
    })),
    ...selected.regeling.map((id) => ({
      id,
      label: regelingOpties.find((o) => o.id === id)!.label,
      group: 'regeling' as const,
      prefix: 'Regeling',
    })),
  ];

  return (
    <body className="rvo-theme">
      <Header />
      <div className="rvo-padding-inline-end--sm rvo-padding-inline-start--sm">
        <MenuBar
          items={[
            { label: 'Home', link: '#' },
            { label: 'Onderwerpen', link: '#' },
            { label: 'Subsidie- en financieringswijzer', link: '#' },
            { label: 'Over ons', link: '#' },
            { label: 'Contact', link: '#' },
            { align: 'right', label: 'Mijn RVO', link: '#', icon: 'user' },
            { align: 'right', label: 'English', icon: 'wereldbol', link: '#' },
            { align: 'right', label: 'Zoeken', icon: 'zoek', link: '#' },
          ]}
          size="lg"
          useIcons={true}
          iconPlacement="left"
          maxWidth="lg"
          horizontalRule={true}
        />
      </div>

      <MaxWidthLayout size="sm" className="rvo-padding-block-start--2xl rvo-padding-block-end--lg">
        <div className="rvo-padding-inline-start--md rvo-padding-inline-end--md">
          <ol className="rvo-breadcrumbs rvo-breadcrumbs--sm">
            <li className="rvo-breadcrumbs-item">
              <a href="#" className="rvo-link rvo-link--no-underline">
                Home
              </a>
            </li>
            <li className="rvo-breadcrumbs-item">
              <span
                className="utrecht-icon rvo-icon rvo-icon-delta-naar-rechts rvo-icon--xs rvo-icon--hemelblauw"
                role="img"
                aria-label="Delta naar rechts"
              ></span>
              <span className="rvo-breadcrumb-current-page">Milieu- en Energielijst 2026</span>
            </li>
          </ol>

          <Heading type="h1" noMargins={true}>
            Milieu- en Energielijst 2026
          </Heading>
          <p className="rvo-paragraph rvo-margin-block-start--xs">
            <i>De inhoud van deze pagina is gecontroleerd op 5 maart 2026</i>
          </p>
          <p className="rvo-paragraph">
            De Milieu- en Energielijst bevat alle bedrijfsmiddelen die in aanmerking komen voor EIA en MIA\Vamil. Op
            deze pagina zoekt u naar bedrijfsmiddelen in deze lijsten.
          </p>

          <div className="rvo-margin-block-start--md">
            <p className="rvo-paragraph rvo-paragraph--no-spacing">
              <strong>Zie ook</strong>
            </p>
            <ul className="rvo-ul rvo-ul--no-margin rvo-ul--no-padding">
              <li>
                <a href="#" className="rvo-link">
                  Investeringsmogelijkheden per sector
                </a>{' '}
                (industrie, landbouw, gebouwde omgeving en mobiliteit)
              </li>
              <li>
                <a href="#" className="rvo-link">
                  Brochure EIA - Energielijst 2026
                </a>{' '}
                (pdf)
              </li>
              <li>
                <a href="#" className="rvo-link">
                  Brochure MIA\Vamil - Milieulijst 2026
                </a>{' '}
                (pdf)
              </li>
            </ul>
          </div>
        </div>
      </MaxWidthLayout>

      <main className="rvo-padding-block-start--2xl rvo-padding-block-end--3xl">
        <MaxWidthLayout size="md">
          <div className="rvo-padding-inline-start--md rvo-padding-inline-end--md">
            <Grid gap="xl" division="1fr 2fr" columns="two">
              <form onSubmit={(e) => e.preventDefault()}>
                <Fieldset legend="Filters">
                  <div className="rvo-margin-block-start--sm rvo-margin-block-end--md">
                    <LayoutFlow gap="xs" row={true}>
                      <TextInput placeholder="Zoeken" />
                      <Button kind="primary" size="md">
                        Zoek
                      </Button>
                    </LayoutFlow>
                  </div>
                  <LayoutFlow gap="md">
                    <CheckBoxFilter
                      label="Ik wil duurzaam investeren in"
                      options={withChecked(investeerInOpties, selected.investeer)}
                      optionsOnChange={(ids: string[]) => setSelected((previous) => ({ ...previous, investeer: ids }))}
                      limit={20}
                    />
                    <CheckBoxFilter
                      label="Mijn milieudoel is"
                      options={withChecked(milieudoelOpties, selected.milieu)}
                      optionsOnChange={(ids: string[]) => setSelected((previous) => ({ ...previous, milieu: ids }))}
                      limit={20}
                    />
                    <CheckBoxFilter
                      label="Regeling"
                      options={withChecked(regelingOpties, selected.regeling)}
                      optionsOnChange={(ids: string[]) => setSelected((previous) => ({ ...previous, regeling: ids }))}
                    />
                  </LayoutFlow>
                </Fieldset>
              </form>

              <div>
                <form onSubmit={handleSubmit} className="rvo-margin-block-end--lg">
                  <Fieldset legend="Op maat advies">
                    <LayoutFlow gap="md" className="rvo-margin-block-start--sm">
                      {hasAdvice && (
                        <section aria-label="Gesprek met de digitale assistent">
                          <div aria-live="polite">
                            <LayoutFlow gap="md">
                              {messages.map((message) =>
                                message.sender === 'assistent' ? (
                                  <Card key={message.id} background="color" backgroundColor="grijs-100" padding="md">
                                    <LayoutFlow gap="sm">
                                      <span className="rvo-text--bold">
                                        <Icon icon="ster" size="sm" color="hemelblauw" /> Digitale assistent
                                      </span>
                                      <MessageText text={message.text} />
                                    </LayoutFlow>
                                  </Card>
                                ) : (
                                  <Card
                                    key={message.id}
                                    background="color"
                                    backgroundColor="lichtblauw-150"
                                    padding="md"
                                  >
                                    <LayoutFlow gap="sm">
                                      <span className="rvo-text--bold">U</span>
                                      <MessageText text={message.text} />
                                    </LayoutFlow>
                                  </Card>
                                ),
                              )}
                              {isTyping && (
                                <p className="rvo-paragraph rvo-text--subtle rvo-text--italic">De assistent typt…</p>
                              )}
                            </LayoutFlow>
                          </div>
                        </section>
                      )}
                      {!hasAdvice && isTyping && (
                        <p className="rvo-paragraph rvo-text--subtle rvo-text--italic">De assistent typt…</p>
                      )}
                      {hasAdvice && (
                        <Alert kind="warning" padding="md">
                          <p className="rvo-paragraph rvo-paragraph--no-spacing">
                            Dit advies is met AI gemaakt.{' '}
                            <a href="#" className="rvo-link rvo-link--lintblauw">
                              Lees de volledige disclaimer
                            </a>
                          </p>
                        </Alert>
                      )}
                      <FormField
                        id="vraag"
                        label={hasAdvice ? 'Uw vervolgvraag' : 'Omschrijf uw bedrijfsactiviteiten'}
                        helperText={
                          hasAdvice
                            ? 'Vraag door om het advies te verfijnen. De filters worden aangepast aan uw vraag.'
                            : 'Vul zo compleet mogelijk in wat uw bedrijf doet en wij helpen u met het instellen van de filters om bedrijfsmiddelen te tonen die mogelijk in aanmerking komen.'
                        }
                        errorText={vraagError ? 'Vul een vraag in om door te gaan.' : undefined}
                      >
                        <FormField.TextArea
                          key={inputKey}
                          rows={hasAdvice ? 3 : 6}
                          maxLengthIndicator={false}
                          defaultValue={hasAdvice ? '' : DEFAULT_VRAAG}
                          invalid={vraagError}
                          onChange={(event) => {
                            setQuestion(event.currentTarget.value);
                            if (vraagError) setVraagError(false);
                          }}
                        />
                      </FormField>
                      <ActionGroup>
                        <Button kind="primary" type="submit" size="md">
                          {hasAdvice ? 'Verstuur' : 'Geef advies'}
                        </Button>
                        {hasAdvice && (
                          <Button
                            type="button"
                            kind="warning"
                            size="md"
                            icon="refresh"
                            iconPlacement="left"
                            onClick={handleOpnieuw}
                          >
                            Opnieuw advies krijgen
                          </Button>
                        )}
                      </ActionGroup>
                    </LayoutFlow>
                  </Fieldset>
                </form>

                {activeTags.length > 0 && (
                  <div className="rvo-margin-block-end--md">
                    <LayoutFlow gap="xs">
                      <LayoutFlow row={true} gap="sm" alignItems="center">
                        <span className="rvo-text--md rvo-text--bold">Actieve filters</span>
                        <a
                          href="#"
                          className="rvo-link rvo-link--no-underline rvo-link--with-icon rvo-text--rood"
                          onClick={resetFilters}
                        >
                          <StatusIcon type="foutmelding" size="sm" /> Reset filters
                        </a>
                      </LayoutFlow>
                      <LayoutFlow gap="md" row={true} wrap={true}>
                        {activeTags.map((tag) => (
                          <Tag
                            key={`${tag.group}-${tag.id}`}
                            type="info"
                            icon="kruis"
                            iconPlacement="right"
                            onClick={() => removeTag(tag.group, tag.id)}
                          >
                            {tag.prefix} <strong>{tag.label}</strong>
                          </Tag>
                        ))}
                      </LayoutFlow>
                    </LayoutFlow>
                  </div>
                )}

                <div className="rvo-margin-block-end--sm">
                  <LayoutFlow row={true} justifyContent="space-between" alignItems="center">
                    <p className="rvo-paragraph rvo-paragraph--no-spacing">
                      <strong>{showAdviceResults ? resultaten.length : 347}</strong>{' '}
                      {showAdviceResults && resultaten.length === 1 ? 'resultaat' : 'resultaten'} gevonden
                    </p>
                    <LayoutFlow gap="2xs">
                      <label htmlFor="sorteer" className="rvo-text--md rvo-text--bold">
                        Sorteer resultaten op
                      </label>
                      <Select
                        id="sorteer"
                        options={[
                          { label: 'A-Z', value: 'title-asc' },
                          { label: 'Z-A', value: 'title-desc' },
                          { label: 'Nieuwste eerst', value: 'newest' },
                          { label: 'Oudste eerst', value: 'oldest' },
                          { label: 'Relevantie', value: 'relevance' },
                        ]}
                        value={sorteerValue}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSorteerValue(e.target.value)}
                        size="sm"
                      />
                    </LayoutFlow>
                  </LayoutFlow>
                </div>

                {showAdviceResults && resultaten.length === 0 && (
                  <p className="rvo-paragraph">Er zijn geen bedrijfsmiddelen die aan alle filters voldoen.</p>
                )}

                <LayoutFlow gap="sm">
                  {(showAdviceResults ? resultaten : bedrijfsmiddelen).map((item, i) => (
                    <div key={i}>
                      <div className="rvo-card rvo-card--outline rvo-card--padding-md">
                        <div className="rvo-card--with-link-indicator">
                          <div className="rvo-card__content">
                            <Heading type="h3" noMargins={true}>
                              <a href="#" className="rvo-link rvo-link--no-underline">
                                {item.title}
                              </a>
                            </Heading>
                            <p className="rvo-paragraph rvo-paragraph--no-spacing rvo-margin-block-start--2xs">
                              Bedrijfsmiddelcode: {item.code}&nbsp;&nbsp;Regeling: {item.regeling}
                            </p>
                          </div>
                          <Icon icon="delta-naar-rechts" size="md" color="hemelblauw" />
                        </div>
                      </div>
                      {hasAdvice && (item as IResultaat).verantwoording && (
                        <div
                          className="rvo-margin-block-start--custom rvo-margin-block-end--sm"
                          style={{ '--space-block-start': 'calc(var(--rvo-space-sm) / 2)' } as React.CSSProperties}
                        >
                          <Alert kind="info" heading="Waarom dit middel? (Met AI gemaakt)" padding="md">
                            <p className="rvo-paragraph rvo-paragraph--no-spacing">
                              {(item as IResultaat).verantwoording}
                            </p>
                          </Alert>
                        </div>
                      )}
                    </div>
                  ))}
                </LayoutFlow>

                {!showAdviceResults && (
                  <div className="rvo-margin-block-start--xl">
                    <PageNumberNavigation numberOfPages={7} activePage={1} nextLabel="Volgende" />
                  </div>
                )}
              </div>
            </Grid>
          </div>
        </MaxWidthLayout>
      </main>

      <Footer primaryMenu={defaultFooterItems} secondaryMenu={defaultSecondaryFooterItems} maxWidth="lg" />
    </body>
  );
};

export { MilieuEnEnergielijst };
