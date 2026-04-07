import { createRouter, createWebHistory } from 'vue-router';
import LoginForm from '../views/LoginForm.vue';
import Inscription from '../views/Inscription.vue';
import Accueil from '../views/Accueil.vue';
import Profil from '../views/Profil.vue';
import Messages from '../views/Messages.vue';
import Deconnexion from '../views/Deconnexion.vue';
import ModifProfil from '../views/ModifProfil.vue';
import { components } from 'daisyui/imports';

const routes = [
  {
    path: '/',
    name: 'LoginForm',
    component: LoginForm
  },  

  {
    path: '/inscription',
    name: 'Inscription',
    component: () => import('@/views/Inscription.vue')
  },

  {
    path: '/accueil',
    name: 'Accueil',
    component: () => import('@/views/Accueil.vue')
  },

  {
    path: '/profil',
    name: 'Profil',
    component: () => import('@/views/Profil.vue')
  },

  {
    path: '/messages',
    name: 'Messages',
    component: () => import('@/views/Messages.vue')
  },

  {
    path: '/deconnexion',
    name: 'Deconnexion',
    component: () => import('@/views/Deconnexion.vue')
  },

  {
    path: '/modifier',
    name: 'ModifProfil',
    component: () => import('@/views/ModifProfil.vue')
  },
];


const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
