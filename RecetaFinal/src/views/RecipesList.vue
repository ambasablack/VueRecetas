<template>
  <div class="container">

    <h1>
      Recetario
    </h1>
  <!------------------ Buscador ----------------->   
    <section>
      <div class="container mt-4">
    <!-- Campo de búsqueda -->
    <div class="input-group mb-3">
      <input
        type="text"
        class="form-control"
        placeholder="Introduce una receta"
        v-model="nombreBusqueda"
        @input="realizarBusqueda"
        @keyup.enter="realizarBusqueda"
      />
      <button class="btn btn-primary" @click="realizarBusqueda">Buscar</button>
    </div>

    <!-- Resultados de búsqueda -->
    <div v-if="resultados.length">
      <h4>Resultados de búsqueda:</h4>
      <ul class="list-group">
        <RecipeCardList v-for="receta in resultados" :key="receta.id" :recipe="receta" />
      </ul>
    </div>
    <div v-else-if="busquedaRealizada">
      <p>No se encontraron recetas.</p>
    </div>
  </div>
    </section>
 <!----------------- Final Buscador ----------------->  

 <!----------------- Carga las card ----------------->   


    <div v-if="!loading" class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
      <RecipeCardList v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" />
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { db } from '@/utils/firebase';
import { collection, getDocs } from 'firebase/firestore';
import RecipesListSkeleton from '@/components/RecipesListSkeleton.vue';
import RecipeCardList from '@/components/RecipeCardList.vue';
import type { Recipe } from '@/type/interface';
import { useRouter } from 'vue-router';
import { marked } from "marked";
// import { buscarRecetas } from '@/utils/recetas';

// Obtener el objeto router
const router = useRouter();

const recipes = ref<Recipe[]>([]);
const loading = ref(true);

const fetchRecipes = async () => {
  const querySnapshot = await getDocs(collection(db, 'recipes'));

  querySnapshot.forEach((doc) => {
    const data = doc.data() as Recipe; // Asegúrate de usar la estructura que esperas
    recipes.value.push({ id: doc.id, ...data } as Recipe);

  });

  loading.value = false;
  cargar();

};

const cargar = async () => {
  if (loading.value = false) {
    router.push({ name: 'RecipesList' });

  }
}

// Array de recetas ya cargado desde Firebase

// Función de filtrado local
const nombreBusqueda = ref('');
const resultados = ref<any[]>([]);
const busquedaRealizada = ref(false);

// Búsqueda instantánea al escribir (sin debounce)
function realizarBusqueda() {
  const termino = nombreBusqueda.value.trim().toLowerCase();
  
  if (!termino) {
    resultados.value = [];
    return;
  }

  resultados.value = recipes.value.filter(receta => 
    receta.name.toLowerCase().includes(termino)
  );
}

onMounted(() => {
  fetchRecipes();
})

// onMounted(fetchRecipes);

</script>

<style scoped>

</style>