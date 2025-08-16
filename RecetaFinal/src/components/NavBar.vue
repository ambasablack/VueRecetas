<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container-fluid">
      <div class="d-flex align-items-center">
        <div class="me-2
              position-relative d-flex justify-content-end
              align-items-end px-4">
          <img src="../assets/miranda.png" class="avatar-l
              rounded-circle border border-2" alt="Image">
        </div>
        <div class="d-flex align-items-center">
          <router-link class="navbar-brand align-middle" to="/recetas">
            <h2 class="sofia">
              Miranda's Cooking
            </h2>
          </router-link>
        </div>
      </div>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse " id="navbarNav">
        <ul class="navbar-nav ms-auto px-4">

          
          <!-- <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Salsas | Fondos</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Entrantes | Guarniciones</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Purés | Cremas | Sopas | Potages</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Ensaladas</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Arroces</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Pastas</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Pescados | Mariscos</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Carnes</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Pastelería</router-link>
          </li> -->

          <!-- Recetas -->
          <li class="nav-item dropdown px-2">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Recetas
            </a>
            <ul class="dropdown-menu">
              <li><router-link class="nav-link" to="/starter">Entrantes | Tortas | Guarniciones</router-link></li>
              <li><router-link class="nav-link" to="/soup">Purés | Cremas | Sopas | Potages</router-link></li>
              <li><router-link class="nav-link" to="/sauces">Salsas | Fondos</router-link></li>
              <li><router-link class="nav-link" to="/salad">Ensaladas</router-link></li>
              <li><router-link class="nav-link" to="/rice">Arroces</router-link></li>
              <li><router-link class="nav-link" to="/pasta">Pastas</router-link></li>
              <li><router-link class="nav-link" to="/fish">Pescados | Mariscos</router-link></li>
              <li><router-link class="nav-link" to="/meat">Carnes</router-link></li>
              <li><router-link class="nav-link" to="/pastry">Pastelería</router-link></li>
            </ul>
          </li> 

          <!-- Pastelería
          <li class="nav-item dropdown px-2">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Pastelería
            </a>
            <ul class="dropdown-menu">
              <li><router-link class="nav-link" to="/bakery">Recetas</router-link></li>
              <li><router-link class="nav-link" to="/dough">Masas</router-link></li>
              <li><router-link class="nav-link" to="/pastry">Repostería</router-link></li>
            </ul>
          </li> -->
          <!-- Conceptos básicos 
          <li class="nav-item dropdown px-2">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Conceptos básicos
            </a>
            <ul class="dropdown-menu">
              <li><router-link class="nav-link" to="/techniques">Técnicas culinarias</router-link></li>
              <li><router-link class="nav-link" to="/cuts">Cortes</router-link></li>
              <li><router-link class="nav-link" to="/sauces">Salsas</router-link></li>
              <li><router-link class="nav-link" to="/Flavor">Fondos</router-link></li>
            </ul>
          </li> -->
          <!-- Añadir receta solo visible si el usuario está logueado -->
          <li class="nav-item" v-if="isLoggedIn">
            <router-link class="nav-link" to="/add-recipe">Añadir receta</router-link>
          </li>
          <li class="nav-item" v-else>
            <router-link class="btn btn-outline-dark" to="/login" >Añadir receta</router-link>
          </li>
          <li class="nav-item px-2">
            <router-link class="nav-link" to="/about">Sobre mí</router-link>
          </li>
        </ul>


      <!--   <form @submit.prevent="search" class="d-flex" role="search">
          <input class="form-control me-2" type="search" v-model="searchQuery" placeholder="Búsqueda"
            aria-label="Search">
          <button class="btn btn-outline-success" type="submit">Buscar</button>
        </form> -->
      </div>

    </div>

  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

// Variables reactivas para el estado de login, campos y autenticación
const isLoggedIn = ref(false);


/* // Estado reactivo para la búsqueda
const searchQuery = ref<string>("");
const recipes = ref<Array<{ name: string; description: string }>>([

]);
const filteredRecipes = ref<Array<{ name: string; description: string }>>([...recipes.value]);

// Función para buscar
const search = () => {
  if (searchQuery.value) {
    filteredRecipes.value = recipes.value.filter(recipe =>
      recipe.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  } else {
    filteredRecipes.value = [...recipes.value]; // Muestra todas las recetas si la búsqueda está vacía
  }
} */

// Verificar el estado de autenticación al cargar el componente
onMounted(() => {
  const auth = getAuth()
  onAuthStateChanged(auth, (user) => {
    isLoggedIn.value = !!user
  })
})
</script>

<style scoped>
.audiowide {
  font-family: "Audiowide", sans-serif;
}

.sofia {
  font-family: "Sofia", sans-serif;
}

.trirong {
  font-family: "Trirong", serif;
}

.navbar {
  padding: 1rem;
}

.avatar-l {
  height: 3.5rem;
  width: 3.5rem;
}
</style>
