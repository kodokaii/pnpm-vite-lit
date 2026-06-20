import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import lit from 'eslint-plugin-lit';

export default defineConfig([
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        plugins: { lit },
        rules: { ...lit.configs.recommended.rules },
    },
    {
        files: ['src/pages/page.ts'],
        rules: {
            'lit/binding-positions': 'off',
            'lit/no-invalid-html': 'off',
        },
    },
    {
        ignores: ['node_modules/**', 'docs/**', 'dist/**'],
    },
]);
