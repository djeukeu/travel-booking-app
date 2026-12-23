import js from '@eslint/js';
import globals from 'globals';
import eslintReact from '@eslint-react/eslint-plugin';
import docker from '@eslint/docker';
import eslintConfigPrettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import-x';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import { defineConfig } from 'eslint/config';

export default defineConfig([
    {
        files: ['**/*.{js,mjs,cjs,jsx}'],
        plugins: { js },
        extends: ['js/recommended'],
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
    },
    {
        ...eslintReact.configs.recommended,
        files: ['**/*.{js,jsx}'],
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
    eslintConfigPrettier,
    {
        ...eslintPluginPrettierRecommended,
        files: ['**/*.{js,mjs,cjs,jsx}'],
    },
    {
        files: ['**/*.{js,jsx}'],
        extends: [importPlugin.flatConfigs['react']],
        rules: {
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
                            pattern: 'react',
                            group: 'external',
                            position: 'before',
                        },
                    ],
                    pathGroupsExcludedImportTypes: ['react'],
                    alphabetize: {
                        order: 'asc',
                        caseInsensitive: true,
                    },
                },
            ],
        },
    },
    {
        rules: {
            semi: ['error', 'always'],
            'linebreak-style': ['error', 'unix'],
            'react/prop-types': ['off'],
            'no-console': 'warn',
            'react/display-name': 'off',
        },
        settings: {
            react: {
                version: 'detect',
            },
            'import-x/resolver': {
                node: {
                    extensions: ['.js', '.jsx', '.json', '.css'],
                    moduleDirectory: ['node_modules'],
                },
            },
        },
    },
]);
