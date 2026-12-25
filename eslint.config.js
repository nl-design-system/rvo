const { defineConfig, globalIgnores } = require('eslint/config');

module.exports = defineConfig([
  globalIgnores([
    // Ignore 3rd party files
    '**/node_modules/',
    '**/vendor/',

    // Ignore minified files
    '**/*.min.js',

    // Ignore generated files
    '**/build',
    '**/coverage',
    '**/dist',
    '**/tmp',
    '**/.docusaurus',

    // Ignore assets package
    'proprietary/assets',
  ]),
]);
