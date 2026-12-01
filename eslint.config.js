const parser = require('@typescript-eslint/parser');
module.exports = [{
  files: ['**/*.{ts,tsx}'],
  languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } },
  rules: { 'no-unused-vars': 'off', 'no-undef': 'off' },
}, { ignores: ['node_modules/**', '.expo/**'] }];
