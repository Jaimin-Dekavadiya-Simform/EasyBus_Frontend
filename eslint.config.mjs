import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

export default [
  js.configs.recommended,

  ...tseslint.configs.recommendedTypeChecked,

  react.configs.recommended,
  jsxA11y.configs.recommended,
  importPlugin.configs.recommended,

  {
    ignores: ['dist', 'node_modules'],
  },

  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      react,
      'react-hooks': reactHooks,
      prettier: prettierPlugin,
      import: importPlugin,
    },
    languageOptions: {
      parserOptions: {
        project: true,
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      'react/react-in-jsx-scope': 'off',

      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      'prettier/prettier': 'error',

      'import/order': ['warn', { 'newlines-between': 'always' }],
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  prettier,
];
