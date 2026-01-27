// cSpell:ignore vuetify materialdesignicons
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import '@fortawesome/fontawesome-free/css/all.css'
import 'vuetify/styles/main.css'
import { mdi } from 'vuetify/iconsets/mdi'
import { fa } from 'vuetify/iconsets/fa'

import App from './App.vue'
import router from './router'

const app = createApp(App)
const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    sets: {
      mdi,
      fa
    }
  },
  defaults: {
    VTextField: {
      variant: 'solo',
      bgColor: '#F0F8FF',
      density: 'compact',
      autoComplete: 'off'
    },
    VAutocomplete: {
      variant: 'solo',
      bgColor: '#F0F8FF',
      density: 'compact',
      autoComplete: 'off'
    },

  }
})

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')
