import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
// Naye tareeqe se Prettier plugins ko import karein
import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintConfigPrettier from 'eslint-config-prettier'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      eslintConfigPrettier, // Ye ESLint ke formatting rules ko band karega taaki Prettier se conflict na ho
    ],
    languageOptions: {
      globals: globals.browser,
    },
    // Prettier plugin ko register karein
    plugins: {
      prettier: eslintPluginPrettier,
    },
    // Prettier ke violations ko ESLint error ki tarah dikhane ke liye rule add karein
    rules: {
      // 'prettier/prettier': 'warn',
      '@typescript-eslint/no-unused-vars': 'off',
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])