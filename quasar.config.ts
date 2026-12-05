import { defineConfig } from '#q-app'
import fs from 'node:fs'

export default defineConfig((ctx) => {
  return {
    boot: [
      'appHasVersion',
      'auth',
      'isAdminAvailable',
      'refetchToken',
      'openVault',
      'getAllVaultFields',
      'i18n',
      'darkmode',
      'passkey'
    ],
    css: [
      'app.scss',
      ...(ctx.mode.bex ? ['bex-only.scss'] : [])
    ],
    extras: [
      'roboto-font',
      'material-icons',
    ],

    build: {
      typescript: {
        strict: true,
        vueShim: true
      },

      filenameBasedRouting: true,

      vueRouterMode: 'hash',

      vitePlugins: [
        ['@intlify/unplugin-vue-i18n/vite', {
          ssr: ctx.mode.ssr || ctx.mode.ssg,

          include: [ ctx.appPaths.resolve.app('src/i18n') ]
        }]
      ]
    },

    devServer: {
      open: true,
      ...(ctx.dev
        ? {
            https: {
              key: fs.readFileSync('dev/cert-key.pem'),
              cert: fs.readFileSync('dev/cert.pem')
            }
          }
        : {})
    },

    framework: {
      config: {},
      plugins: [
        'Notify',
        'Platform'
      ]
    },

    animations: [],

    ssr: {
      prodPort: 3000,
      middlewares: [
        'render'
      ],
    },

    pwa: {
      workboxMode: 'GenerateSW'
    },

    cordova: {},

    capacitor: {
      hideSplashscreen: true
    },

    electron: {
      preloadScripts: [ 'electron-preload' ],

      inspectPort: 5858,

      bundler: 'packager',

      builder: {
        appId: 'password-manager-web'
      }
    },
    bex: {
      extraScripts: [],

      extendBexScriptsConf (rolldownConfig) {
        if (process.platform === 'win32') {
          rolldownConfig.resolve = rolldownConfig.resolve ?? {}
          rolldownConfig.resolve.alias = {
            '#q-app/bex/background': '@quasar/app-vite/bex/background',
            '#q-app/bex/content': '@quasar/app-vite/bex/content',
            ...rolldownConfig.resolve.alias
          }
        }
      }
    }
  }
});
