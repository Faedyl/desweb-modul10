import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Navbar from './components/Navbar/index.vue'
import Overview from './components/Overview/index.vue'
import Hero from './components/Hero/index.vue'
import Footer from './components/Footer/index.vue'
import InfoMaps from './components/InfoMaps/index.vue'
import './style/main.css'

const app = createApp(App)

app.use(router)
app.component('Navbar', Navbar)
app.component('Overview', Overview)
app.component('Footer', Footer)
app.component('Hero', Hero)
app.component('InfoMaps', InfoMaps)
app.mount('#app')
