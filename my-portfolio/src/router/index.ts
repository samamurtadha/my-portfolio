import { createRouter, createWebHistory } from 'vue-router';
import Home from '../Views/Home.vue';
import Projects from '../Views/Projects.vue';
import Contacts from '../Views/Contact.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/projects', name: 'Projects', component: Projects },
  { path: '/contacts', name: 'Contacts', component: Contacts }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
