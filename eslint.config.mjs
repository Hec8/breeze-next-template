import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettierConfig from 'eslint-config-prettier'

export default defineConfig([
    ...nextVitals,
    {
        rules: {
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            semi: ['error', 'never'],
        },
    },
    prettierConfig,
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
