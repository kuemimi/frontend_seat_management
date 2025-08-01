import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { addIcons, OhVueIcon } from 'oh-vue-icons'
import {
  BiEnvelopePaperFill,
  BiMapFill,
  CoExpandRight,
  FaUsersCog,
  HiSolidUserCircle,
  IoPeople,
  MdDashboard,
  MdNavigatenextSharp,
  OiSidebarCollapse,
  FaPlus,
  BiTriangleFill,
  MdResettv,
  MdAddtoqueueRound,
} from 'oh-vue-icons/icons'

addIcons(
  MdDashboard,
  CoExpandRight,
  BiMapFill,
  BiEnvelopePaperFill,
  IoPeople,
  FaUsersCog,
  HiSolidUserCircle,
  OiSidebarCollapse,
  MdNavigatenextSharp,
  FaPlus,
  BiTriangleFill,
  MdResettv,
  MdAddtoqueueRound,
)

const app = createApp(App)
app.component('v-icon', OhVueIcon)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.mount('#app')
