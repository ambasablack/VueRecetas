<template>
  <div class="container">

    <h1>
      Purés | Cremas | Sopas | Potages
    </h1>
    <div v-if="loading">
      <RecipesListSkeleton />
    </div>
    <div v-else>
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        <RecipeCardList v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { db } from '@/utils/firebase';
import { collection, getDocs } from 'firebase/firestore';
import RecipesListSkeleton from '@/components/RecipesListSkeleton.vue';
import RecipeCardList from '@/components/RecipeCardList.vue';
import type { Recipe } from '@/type/interface';


const recipes = ref<Recipe[]>([]);
const loading = ref(true);

const fetchRecipes = async () => {
  const querySnapshot = await getDocs(collection(db, 'recipes'));

  querySnapshot.forEach((doc) => {
    const data = doc.data() as Recipe;

    // Filtrar por categoría (asegúrate de que el campo 'category' esté presente en la receta)
    if (data.category === 'Purés | Cremas | Sopas | Potages') {
      recipes.value.push({ id: doc.id, ...data } as Recipe);
    }
  });

  loading.value = false;
};

onMounted(fetchRecipes);
</script>