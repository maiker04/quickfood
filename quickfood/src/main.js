import { createApp } from 'vue'
import './styles/main.css'

// Fonts
import '@fontsource/source-sans-pro';
import '@fontsource/open-sans';
import './styles/fonts.css'

// Components
import App from './App.vue'

// Router
import { router } from './router/router'

// Vuetify
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Vuex
import { store } from './store/store'

const icons = {
    defaultSet: 'mdi',
    aliases,
    sets: {
        mdi,
    }
}

const vuetify = createVuetify({
    components,
    directives,
    icons,
})

const app = createApp(App)
app.use(router)
app.use(vuetify)
app.use(store)
app.mount('#app')
