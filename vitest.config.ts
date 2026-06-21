import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
    define: {
        'process.env.NODE_ENV': '"production"',
    },
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        setupFiles: ['vitest.setup.ts'],
        coverage: {
            provider: 'istanbul',
            exclude: ['src/utils/**'],
        },
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }, { browser: 'firefox' }],
        },
    },
});
