import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import mkcert from 'vite-plugin-mkcert';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), mkcert(), tailwindcss()],
  test: {
    environment: "happy-dom",
    globals: true,
    setupFiles: ['./test/setup.js'],
  },
  server: {
    https: true,
    proxy: {
      '/api': {
        target: 'https://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
