import js from '@eslint/js';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
        ...globals.jest,
      },
    },
    rules: {
      'no-unused-vars': 'error', // Proíbe variáveis declaradas sem uso
      'no-var': 'error',         // Exige let ou const no lugar de var
      eqeqeq: 'error',           // Exige === em vez de ==
    },
  },
  eslintConfigPrettier, // Sempre por último para prevalecer sobre conflitos
];