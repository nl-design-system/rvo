import type { Decorator, Preview } from '@storybook/react-webpack5';
import prettierBabel from 'prettier/parser-babel';
import prettier from 'prettier/standalone';
import * as ReactDOMServer from 'react-dom/server';
import { useEffect } from 'react';
import { useArgs } from 'storybook/preview-api';
import './preview.scss';
import theme from './theme';

import '@nl-rvo/assets/fonts/index.css';
import '@nl-rvo/assets/icons/index.css';
import '@nl-rvo/assets/images/index.css';
import '@nl-rvo/design-tokens/dist/index.css';

import '@nl-rvo/utility-background/dist/index.css';
import '@nl-rvo/utility-border/dist/index.css';
import '@nl-rvo/utility-text/dist/index.css';
import '@nl-rvo/utility-text-types/dist/index.css';
import '@nl-rvo/utility-margin/dist/index.css';
import '@nl-rvo/utility-padding/dist/index.css';

// Configure @etchteam/storybook-addon-status
const addonStatus = {
  status: {
    statuses: {
      PRODUCTION: {
        background: '#088008',
        color: '#ffffff',
        description:
          'Used in production in a variety of situations, well tested, stable APIs, mostly patches and minor releases.',
      },
      BETA: {
        background: '#3065ee',
        color: '#ffffff',
        description:
          'Used in production in a specific situation, evolving APIs based on feedback, breaking changes are still likely.',
      },
      ALPHA: {
        background: '#e0bc2e',
        color: '#000000',
        description:
          'Used in prototypes and in projects that are still in development, breaking changes occur frequently and are not communicated.',
      },
      'WORK IN PROGRESS': {
        background: '#cc0000',
        color: '#ffffff',
        description:
          'Do not use in production. Does not follow semantic versioning and any published packages are for internal use only.',
      },
      HIDDEN: {
        background: '#cccccc',
        color: '#ffffff',
        description: 'Hidden from sidebar.',
      },
    },
  },
};

const parameters = {
  options: {
    storySort: {
      method: 'alphabetical',
      order: [
        'Introductie',
        'Aan de slag',
        'Aan de slag (React)',
        'Laatste package versies',
        'Veelgestelde vragen',
        'Hoe wij werken met ROOS bij RVO',
        'Nieuw component of patroon aanvragen',
        'Overzicht van aangesloten websites en applicaties',
        'Brand (huisstijl)',
        ['Colour (kleuren)', 'Fonts (lettertype)', 'Size (grootte)', 'Space (ruimte)', 'Border radius (afronding)'],
        'Informatie',
        ['Toestemming voor gebruik', 'Open source licentie'],
        'Componenten',
        'Experimentele componenten',
        'Experimentele Componenten',
        'Layout',
        'Utilities',
        "Pagina's",
        'Prototypes',
      ],
    },
  },
  controls: {
    expanded: false,
    sort: 'requiredFirst',
    hideNoControlsWarning: true,
  },
  docs: {
    codePanel: true,
    theme,
    source: {
      state: 'open',
      language: 'html',
      transform: (src: any, storyContext: { args: any; originalStoryFn: (arg0: any, arg1: any) => any }) => {
        // Ensure valid HTML in the Preview source
        let currentStoryArgs = storyContext.args;
        if (storyContext.originalStoryFn) {
          return prettier
            .format(ReactDOMServer.renderToStaticMarkup(storyContext.originalStoryFn(currentStoryArgs, storyContext)), {
              parser: 'babel',
              plugins: [prettierBabel],
            })
            .replace(/\{" "\}/gm, ' ')
            .replace(/(;)[^;]*$/g, '');
        }
        return src;
      },
    },
  },
  ...addonStatus,
  layout: 'fullscreen',
  html: {
    root: '#storybook-root',
    removeEmptyComments: true,
  },
  viewport: {
    options: {
      Chromatic: {
        name: 'Chromatic',
        styles: {
          width: '1200px',
          height: '900px',
        },
      },
      mobile1: {
        name: 'Small mobile',
        styles: {
          width: '320px',
          height: '568px',
        },
      },
      mobile2: {
        name: 'Large mobile',
        styles: {
          width: '414px',
          height: '896px',
        },
      },
      tablet: {
        name: 'Tablet',
        styles: {
          width: '834px',
          height: '1112px',
        },
      },
    },
  },
};

const withUpdateArgs: Decorator = (Story, context) => {
  const [, updateArgs] = useArgs();

  return (
    <Story
      {...context}
      parameters={{
        ...context.parameters,
        updateArgs,
      }}
    />
  );
};

/**
 * A link to `iframe.html?id=...&viewMode=story#section` does not scroll to `#section` when the story opens in a new
 * page, because the story has not rendered yet when the browser handles the fragment. This decorator scrolls to the
 * fragment after the story has rendered. Stories without a fragment in the URL are not affected.
 */
const withScrollToHash: Decorator = (Story, context) => {
  useEffect(() => {
    const hash = window.location.hash;

    if (hash.length < 2) {
      return;
    }

    const target = document.getElementById(decodeURIComponent(hash.slice(1)));

    if (!target) {
      return;
    }

    requestAnimationFrame(() => target.scrollIntoView());
  }, [context.id]);

  return <Story />;
};

const preview: Preview = {
  parameters,
  decorators: [withUpdateArgs, withScrollToHash],
};

export default preview;
