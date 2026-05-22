import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Events from '../pages/Events.vue'
import EventDetail from '../pages/EventDetail.vue'
import Register from '../pages/Register.vue'
import Admin from '../pages/Admin.vue'
import Login from '../pages/Login.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/events', component: Events },
  { path: '/events/:id', component: EventDetail },
  { path: '/register/:id', component: Register },
  { path: '/admin', component: Admin },
  { path: '/login', component: Login }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
