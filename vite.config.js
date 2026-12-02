import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_SUPABASE_URL } = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [react()],
    server: {
      host: true,
      proxy: VITE_SUPABASE_URL
        ? {
            '/sb': {
              target: VITE_SUPABASE_URL,
              changeOrigin: true,
              rewrite: (p) => p.replace(/^\/sb/, ''),
            },
          }
        : undefined,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});
