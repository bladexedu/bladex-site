import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import path from 'node:path'

const localOnly = {
  host: '127.0.0.1',
  allowedHosts: ['localhost'],
  cors: false,
  strictPort: true,
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'VITE_')
  const url = env.VITE_SUPABASE_URL
  const key = env.VITE_SUPABASE_ANON_KEY
  if (url && !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) {
    throw new Error('VITE_SUPABASE_URL must be a Supabase HTTPS project origin.')
  }
  if (key && !/^sb_publishable_[\w-]+$/.test(key)) {
    throw new Error('VITE_SUPABASE_ANON_KEY must be a public Supabase publishable key.')
  }

  return {
    plugins: [react()],
    // Expose only explicitly approved fields, even if other VITE_ variables exist.
    envPrefix: [],
    define: {
      'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(url || ''),
      'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(key || ''),
    },
    server: {
      ...localOnly,
      fs: {
        strict: true,
        allow: [import.meta.dirname],
        deny: [
          '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml',
          '**/.git/**', '**/.claude/**', '**/.codex/**', '**/.ssh/**', '**/tmp/**', '**/skills/**',
        ],
      },
      proxy: url
        ? {
            '^/sb/(?:rest/v1/consultants(?:[?]|$)|storage/v1/object/(?:public/consultant-photos|sign/Team)/)': {
              target: url,
              changeOrigin: true,
              rewrite: (p) => p.replace(/^\/sb/, ''),
              bypass(req) {
                if (!['GET', 'HEAD'].includes(req.method)) return false
              },
            },
          }
        : undefined,
    },
    preview: { ...localOnly },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
  }
})
