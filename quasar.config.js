import { defineConfig } from '#q-app/wrappers'
import path from 'path'
import PrerenderSPAPlugin from 'prerender-spa-plugin'

export default defineConfig((/* ctx */) => {
  return {
    // ------------------------------------------------
    // App Section
    // ------------------------------------------------
    boot: ['i18n', 'google-analytics'],
    css: ['app.scss'],
    extras: ['mdi-v7', 'roboto-font', 'material-icons'],
    sourceFiles: {
      router: 'src/router/customRouter.js',
    },
    // ------------------------------------------------
    // Build Section
    // ------------------------------------------------
    build: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20',
      },
      vueRouterMode: 'history',
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['vue', 'vue-router', 'vue-i18n'],
            quasar: ['quasar'],
          },
        },
      },
      chunkSizeWarningLimit: 1000,
      assetsInlineLimit: 4096,
      cssCodeSplit: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info', 'console.debug'],
        },
      },
    },
    // ------------------------------------------------
    // Development Server Section
    // ------------------------------------------------
    devServer: {
      host: 'localhost',
      port: process.env.PORT || 9000,
      open: false,
      client: {
        overlay: {
          warnings: false,
          errors: true,
        },
      },
      proxy: {
        // Fix Google Fonts URLs
        '/https:fonts.gstatic.com': {
          target: 'https://fonts.gstatic.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/https:fonts\.gstatic\.com/, ''),
        },
      },
    },
    // ------------------------------------------------
    // Framework Section
    // ------------------------------------------------
    framework: {
      config: {
        brand: {
          primary: '#2468B2',
          secondary: '#040531',
          accent: '#32C689',
          dark: '#040531',
          positive: '#32C689',
          negative: '#C10015',
          info: '#2468B2',
          warning: '#F2C037',
        },
      },
      iconSet: 'material-icons',
      plugins: ['Meta', 'Notify', 'Loading'],
    },
    // ------------------------------------------------
    // Vite-specific configuration
    // ------------------------------------------------
    extendViteConf(viteConf, { isClient, isServer }) {
      viteConf.optimizeDeps = {
        ...viteConf.optimizeDeps,
        include: ['vue', 'vue-router', 'vue-i18n', 'quasar'],
        exclude: ['postcss', 'source-map-js', 'fs', 'path', 'url', 'sanitize-html'], // Exclude problematic dependencies
      }

      if (isClient) {
        viteConf.build = viteConf.build || {}
        viteConf.build.commonjsOptions = viteConf.build.commonjsOptions || {}
        viteConf.build.commonjsOptions.exclude = [
          /node_modules\/postcss\//,
          /node_modules\/source-map-js\//,
          /node_modules\/sanitize-html\//,
        ]
      }

      if (isClient && process.env.NODE_ENV === 'production') {
        if (!viteConf.plugins) viteConf.plugins = []

        viteConf.plugins.push(
          new PrerenderSPAPlugin({
            staticDir: path.join(__dirname, 'dist/spa'),
            routes: prerenderRoutes,
            minify: {
              collapseBooleanAttributes: true,
              collapseWhitespace: true,
              decodeEntities: true,
              keepClosingSlash: true,
              sortAttributes: true,
              removeComments: true,
            },
            renderer: new PrerenderSPAPlugin.PuppeteerRenderer({
              headless: 'new',
              args: ['--no-sandbox', '--disable-setuid-sandbox'],
              renderAfterDocumentEvent: 'render-event',
              renderAfterTime: 5000,
              injectProperty: 'isPrerendering',
              injectValue: true,
            }),
          }),
        )
      }
    },
    vitePlugins: [
      [
        'vite-plugin-checker',
        {
          eslint: {
            lintCommand: 'eslint -c ./eslint.config.js "./src/**/*.{js,mjs,cjs,vue}"',
            useFlatConfig: true,
          },
        },
        { server: false },
      ],
      [
        'vite-plugin-imagemin',
        {
          gifsicle: { optimizationLevel: 7 },
          mozjpeg: { quality: 85 },
          pngquant: { quality: [0.65, 0.8] },
          svgo: {
            plugins: [
              { name: 'removeViewBox', active: false },
              { name: 'removeEmptyAttrs', active: false },
            ],
          },
          webp: { quality: 85 },
        },
      ],
    ],
    animations: [],
    // ------------------------------------------------
    pwa: {
      workboxMode: 'GenerateSW',
      workboxOptions: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|webp|avif|gif)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: /\.(?:css|js)$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'static-resources-cache',
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 7 },
            },
          },
          {
            urlPattern: ({ url }) => url.pathname.includes('/api/'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
        ],
      },
    },
    // ------------------------------------------------
    // Other Modes
    // ------------------------------------------------
    ssr: {
      pwa: false,
      prodPort: 3000,
      maxAge: 1000 * 60 * 60 * 24 * 30,
      middlewares: ['render'],
    },
    cordova: {},
    capacitor: {
      hideSplashscreen: true,
    },
    electron: {
      preloadScripts: ['electron-preload'],
      inspectPort: 5858,
      bundler: 'packager',
      packager: {},
      builder: {
        appId: 'ecomonGMBH_website',
      },
    },
    bex: {
      contentScripts: ['my-content-script'],
    },
  }
})
