import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const PLACEHOLDER = 'https://maharty.example.com'

// يبدّل الدومين المؤقت بالدومين الحقيقي في index.html وملفات SEO جوه فولدر الـ build
const siteUrlPlugin = (siteUrl) => ({
  name: 'maharty-site-url',
  transformIndexHtml: (html) => html.replaceAll(PLACEHOLDER, siteUrl),
  async writeBundle({ dir }) {
    for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
      const target = path.join(dir, file)
      await writeFile(target, (await readFile(target, 'utf8')).replaceAll(PLACEHOLDER, siteUrl))
    }
  },
})

// الصفحات العامة بتتحمل lazy: من غير السطر ده المتصفح بيستنى ملف التطبيق يخلص الأول وبعدين يطلب ملف الصفحة.
// بنحط في index.html سكريبت صغير قبل ملفات CSS يطلب ملف الصفحة المفتوحة فورًا
const ROUTE_CHUNKS = {
  services: 'pages/servicesexplore.jsx',
  providers: 'pages/providerprofile.jsx',
  login: 'pages/login.jsx',
  signup: 'pages/signup.jsx',
  about: 'pages/PublicPages.jsx',
  join: 'pages/PublicPages.jsx',
  faq: 'pages/PublicPages.jsx',
  terms: 'pages/PublicPages.jsx',
}
const routePreloadPlugin = () => ({
  name: 'maharty-route-preload',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk')
      const entry = chunks.find((c) => c.isEntry)
      const map = {}
      for (const [route, page] of Object.entries(ROUTE_CHUNKS)) {
        const chunk = chunks.find((c) => c.facadeModuleId?.replaceAll('\\', '/').endsWith('/src/' + page))
        if (!chunk) throw new Error(`routePreloadPlugin: لا يوجد ملف للصفحة ${page}`)
        map[route] = [chunk.fileName, ...chunk.imports.filter((f) => f !== entry.fileName && !entry.imports.includes(f))]
      }
      const script = `(${JSON.stringify(map)}[location.pathname.split("/")[1]]||[]).forEach(function(f){var l=document.createElement("link");l.rel="modulepreload";l.crossOrigin="";l.href="/"+f;document.head.appendChild(l)})`
      return html.replace(/<meta name="viewport"[^>]*>/, (tag) => `${tag}\n    <script>${script}</script>`)
    },
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), 'VITE_') }
  if (mode === 'production') {
    if (!env.VITE_API_URL) {
      throw new Error('VITE_API_URL is required for production builds')
    }

    let apiUrl
    try {
      apiUrl = new URL(env.VITE_API_URL)
    } catch {
      throw new Error('VITE_API_URL must be a valid HTTPS origin')
    }
    if (apiUrl.protocol !== 'https:' || apiUrl.pathname !== '/' || apiUrl.search || apiUrl.hash) {
      throw new Error('VITE_API_URL must be a valid HTTPS origin')
    }
  }

  // VITE_SITE_URL لو عندك دومين خاص، وإلا دومين الـ production اللي Vercel بيوفره وقت الـ build
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  const siteUrl = (env.VITE_SITE_URL || vercelUrl || PLACEHOLDER).replace(/\/+$/, '')

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl), routePreloadPlugin()],
    build: {
      rolldownOptions: {
        output: {
          // React والراوتر في ملف لوحدهم: بيفضلوا في كاش المتصفح مع كل تحديث للموقع
          codeSplitting: {
            groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ }],
          },
        },
      },
    },
  }
})
