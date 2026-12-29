import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const token = env.JUNTOSSEFAZ_TOKEN

  return {
    devtools: { apply: 'serve' },
    plugins: [react()],
    server: {
      proxy: {
        '/__juntossefaz': {
          target: 'https://www.juntosefaz.com.br',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/__juntossefaz/, '/gateway/api/v1'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (token) proxyReq.setHeader('Authorization', `Bearer ${token}`)
            })
          },
        },
      },
    },
  }
})
