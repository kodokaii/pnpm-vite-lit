import { defineConfig } from 'vite';
import { ViteToml } from 'vite-plugin-toml';

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [ViteToml()],
});
