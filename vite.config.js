import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { handleChat } from './server/chat.js'

// Serves POST /api/chat (Groq) in `npm run dev` and `npm run preview`,
// so one command is enough. The key is read from .env (GROQ_API_KEY).
function chatApi(env) {
  const middleware = (req, res, next) => {
    if (req.url && req.url.split('?')[0] === '/api/chat') return handleChat(req, res, env)
    next()
  }
  return {
    name: 'wanderly-chat-api',
    // Braces matter: returning the result of use() would make Vite treat it as a post-hook.
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [vue(), vueDevTools(), chatApi(env)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
