import { createRouter, createWebHistory } from 'vue-router';
import RecipesList from '@/views/RecipesList.vue';
import RecipesDetail from '@/views/RecipesDetail.vue';
import AddRecipe from '@/views/AddRecipe.vue';
import Pasta from '@/views/Pasta.vue';
import Pastry from '@/views/Pastry.vue';
import Sauces from '@/views/Sauces.vue';
import Rice from '@/views/Rice.vue';
import Salad from '@/views/Salad.vue';
import Fish from '@/views/Fish.vue';
import Meat from '@/views/Meat.vue';
import Starter from '@/views/Starter.vue';
import Login from '@/views/Login.vue';
import About from '@/views/About.vue';
import Soup from '@/views/Soup.vue';

import { getAuth } from 'firebase/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/recetas',
    name: 'RecipesList',
    component: RecipesList
  },
  {
    path: '/recipe/:id',
    name: 'RecipesDetail',
    component: RecipesDetail
  },
  {
    path: '/add-recipe', // New route for adding recipes
    name: 'AddRecipe',
    component: AddRecipe,
    meta: { requiresAuth: true } // Ensure user is authenticated
  },
  {
    path: '/sauces',
    name: 'Sauces',
    component: Sauces
  },
  {
    path: '/pasta',
    name: 'Pasta',
    component: Pasta
  },
  {
    path: '/pastry',
    name: 'Pastry',
    component: Pastry
  },
  {
    path: '/rice',
    name: 'Rice',
    component: Rice
  },
  {
    path: '/salad',
    name: 'Salad',
    component: Salad
  },
  {
    path: '/pastry',
    name: 'Pastry',
    component: Pastry
  },
  {
    path: '/starter',
    name: 'Starter',
    component: Starter
  },
  {
    path: '/meat',
    name: 'Meat',
    component: Meat
  },
  {
    path: '/fish',
    name: 'Fish',
    component: Fish
  },
    {
    path: '/soup',
    name: 'Soup',
    component: Soup
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const auth = getAuth()
  const isAuthenticated = !!auth.currentUser

  if (requiresAuth && !isAuthenticated) {
    next('/add-recipe')
  } else {
    next()
  }
})


export default router;

