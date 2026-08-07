import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@/components': path.resolve(__dirname, './src/components'),
            '@/api': path.resolve(__dirname, './src/core'),
            '@/hooks': path.resolve(__dirname, './src/hooks'),
            '@/assets': path.resolve(__dirname, './src/assets'),
            '@/providers': path.resolve(__dirname, './src/providers'),
            '@/pages': path.resolve(__dirname, './src/pages'),
            '@/lib/utiles': path.resolve(__dirname, './src/lib/utils'),
            '@/shared': path.resolve(__dirname, './src/shared'),
        },
    },
    server: {
        watch: {
            ignored: ['**/db.json5'],
        },
    },
});
