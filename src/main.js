import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
//import bootstrap
import BootstrapVueNext from 'bootstrap-vue-next'

// import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'

const app = createApp(App)

app.use(router)
app.use(BootstrapVueNext)

import research from './fixtures/research.json'
import people from './fixtures/people.json'
import labs from './fixtures/labs.json'
import items from './fixtures/items.json'
import meals from './fixtures/meals.json'
import more from './fixtures/more.json'

app.config.globalProperties.research = research;
app.config.globalProperties.people = people;
app.config.globalProperties.labs = labs;
app.config.globalProperties.items = items;
app.config.globalProperties.meals = meals;
app.config.globalProperties.more = more;

app.config.globalProperties.baseDir = import.meta.env.BASE_URL;

app.mount('#app')
