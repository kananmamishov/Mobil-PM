import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const XETA = 'Cavab alınmadı. Bir az sonra yenidən yazın.'

// @n8n/chat bu mətnləri i18n ayarına vermir, ona görə build zamanı əvəz olunur.
// Paket yenilənib mətn tapılmasa, build xəta verir və bura düzəldilməlidir.
const EVEZLER = [
  [/Error: Failed to receive response/, () => XETA],
  [/&lt;Empty response&gt;/, () => XETA],
  // n8n xəta kodu qaytaranda onun ingiliscə mətni yox, yuxarıdakı mətn görünsün.
  [
    /try \{\s*\w+ = await (\w+)\.clone\(\)\.json\(\);/,
    (m, cavab) => `if (!${cavab}.ok) throw Error("HTTP " + ${cavab}.status);\n\t${m}`,
  ],
]

const chatAzerbaycanca = {
  name: 'chat-azerbaycanca',
  transform(code, id) {
    if (!id.replaceAll('\\', '/').includes('@n8n/chat/dist/chat.es.js')) return
    for (const [axtar, evez] of EVEZLER) {
      if (!axtar.test(code)) throw new Error(`@n8n/chat dəyişib, tapılmadı: ${axtar}`)
      code = code.replace(axtar, evez)
    }
    return { code, map: null }
  },
}

export default defineConfig({
  plugins: [chatAzerbaycanca, react()],
  optimizeDeps: { exclude: ['@n8n/chat'] },
  server: { port: 5173, proxy: { '/api': 'http://127.0.0.1:3000' } },
})
