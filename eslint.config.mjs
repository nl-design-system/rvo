import { defineConfig, globalIgnores } from 'eslint/config';
import markdown from 'eslint-plugin-markdown';
import globals from 'globals';
import _import from 'eslint-plugin-import';
import { fixupPluginRules } from '@eslint/compat';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

// One shared instance, so the plugin isn't defined twice for the same file
const importPlugin = fixupPluginRules(_import);

export default defineConfig([
  globalIgnores([
    '**/node_modules/',
    '**/vendor/',
    '**/*.min.js',
    '**/*.md/*.json',
    '**/build',
    '**/coverage',
    '**/dist',
    '**/tmp',
    '**/.docusaurus',
    'proprietary/assets',
  ]),
  {
    extends: compat.extends('plugin:storybook/recommended'),

    plugins: {
      markdown,
    },

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },

      ecmaVersion: 'latest',
      sourceType: 'module',

      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        version: '17.0.2',
      },
    },
  },
  {
    files: ['**/*.md'],
    extends: compat.extends('plugin:markdown/recommended-legacy'),
    processor: 'markdown/markdown',
  },
  {
    files: ['**/*.json'],
    extends: compat.extends('plugin:json/recommended'),
  },
  {
    files: ['**/*.mdx'],

    extends: compat.extends(
      'plugin:mdx/recommended',
      'plugin:react/recommended',
      'eslint-config-prettier',
      './.eslintrc.js.json',
      './.eslintrc.react.json',
      './.eslintrc.mdx.json',
    ),

    plugins: {
      import: importPlugin,
    },
  },
  {
    files: ['**/*.js', '**/*.jsx'],

    extends: compat.extends(
      'plugin:react/recommended',
      'eslint-config-prettier',
      './.eslintrc.js.json',
      './.eslintrc.react.json',
    ),

    plugins: {
      import: importPlugin,
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],

    extends: compat.extends(
      'plugin:react/recommended',
      'eslint-config-prettier',
      './.eslintrc.js.json',
      './.eslintrc.react.json',
    ),

    plugins: {
      '@typescript-eslint': typescriptEslint,
      import: importPlugin,
    },

    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',

      parserOptions: {
        project: [
          'utilities/tsconfig.json',
          'components/tsconfig.json',
          'documentation/tsconfig.json',
          'packages/component-library-react/tsconfig.json',
          'packages/component-library-react/tsconfig.test.json',
          'packages/docusaurus/tsconfig.json',
          'packages/storybook/tsconfig.json',
        ],
        tsconfigRootDir: __dirname,
      },
    },

    rules: {
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  {
    files: ['**/*.test.{js,jsx,ts,tsx}', '**/jest.setup.{js,ts}'],

    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
  {
    files: ['**/*.cjs'],

    languageOptions: {
      sourceType: 'commonjs',
    },
  },
  {
    // Code blocks in Markdown aren't part of any tsconfig; keep this last
    files: ['**/*.md/*.{ts,tsx}'],

    languageOptions: {
      parserOptions: {
        project: null,
        projectService: false,
      },
    },

    rules: {
      ...typescriptEslint.configs['disable-type-checked'].rules,
    },
  },
  {
    // Snippets often use components without importing them
    files: ['**/*.md/*.{js,jsx,ts,tsx}'],

    rules: {
      'react/jsx-no-undef': 'off',
    },
  },
]);
