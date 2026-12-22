import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import docker from '@eslint/docker';
import { defineConfig } from 'eslint/config';
import { importX } from 'eslint-plugin-import-x';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default defineConfig([
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
    },
    {
        files: [
            '**/Dockerfile',
            '**/Dockerfile.*',
            '**/*.dockerfile',
            '**/Containerfile',
        ],
        plugins: { docker },
        language: 'docker/dockerfile',
        extends: ['docker/recommended'],
    },
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            importX.flatConfigs.recommended,
            importX.flatConfigs.typescript,
        ],
        rules: {
            'import-x/no-unresolved': [
                'error',
                { ignore: ['^src/generated/prisma'] },
            ],
            'import-x/order': [
                'error',
                {
                    'newlines-between': 'always',
                    groups: [
                        ['builtin', 'external'],
                        ['internal', 'parent', 'sibling', 'index'],
                    ],
                    pathGroups: [
                        {
                            pattern: 'src/generated/prisma/**',
                            group: 'internal',
                            position: 'after',
                        },
                    ],
                    pathGroupsExcludedImportTypes: ['builtin'],
                },
            ],
        },
    },
    {
        ...js.configs.recommended,
        files: ['**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mts,cts}'],
    },
    tseslint.configs.recommended,
    eslintConfigPrettier,
    {
        ...eslintPluginPrettierRecommended,
        files: ['**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mts,cts}'],
    },
    {
        files: ['**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mts,cts}'],
        rules: {
            'prettier/prettier': 'error',
            'linebreak-style': ['error', 'unix'],
            'no-console': 'warn',
        },
    },
    {
        settings: {
            'import-x/parsers': {
                '@typescript-eslint/parser': ['.ts'],
            },
            'import-x/resolver': {
                typescript: {
                    alwaysTryTypes: true,
                    project: './tsconfig.json',
                },
            },
        },
    },
]);
