/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import prettier from '@prettier/sync';
import { createHighlighterCoreSync } from 'shiki/core';
import html from 'shiki/dist/langs/html.mjs';
import githubLight from 'shiki/dist/themes/github-light.mjs';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

/*
 * Both functions are synchronous, because React 18 renders synchronously on the server.
 * `ComponentExample` formats and highlights while it renders, so no visitor downloads Prettier.
 */

const highlighter = createHighlighterCoreSync({
  themes: [githubLight],
  langs: [html],
  engine: createJavaScriptRegexEngine(),
});

/** Formats rendered HTML the same way as `formatHTML` in the Docusaurus `ComponentExample`. */
export const formatHTML = (raw: string): string => {
  try {
    // React outputs compressed HTML, so force line breaks between tags before formatting.
    return prettier.format(raw.replace(/></g, '>\n<'), { parser: 'html' }).trim();
  } catch (error) {
    console.error('formatHTML failed:', error);
    return '<!-- Formatting error -->';
  }
};

/** Highlighted HTML code block. The Prism theme of Docusaurus (`rvoLightTheme`) is not ported yet. */
export const highlightHTML = (code: string): string =>
  highlighter.codeToHtml(code, { lang: 'html', theme: 'github-light' });
