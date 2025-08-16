<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { db } from '@/utils/firebase';
import { doc, getDoc } from 'firebase/firestore';
import RecipeCard from '@/components/RecipeCard.vue';

const route = useRoute();
const recipe = ref<Recipe>({
  
  id: '',
  name: '',
  category: '',
  description: '',
  youtubeUrl: '',
  image: '',
  ingredients: [{ name: '', quantity: null, unit: '' }], // Objeto de ingrediente por defecto
  prep_time: 0,
  time: 0,
  temperature: 0,
  servings: 0,
  instructions: '',
  observations: ''
});

interface Ingredient {
  name: string;
  quantity: number | null; // Permitir null para el valor inicial
  unit: string;
}
interface Recipe {
  id?: string;
  name: string;
  category: string;
  description: string;
  youtubeUrl: string;
  image: string;
  ingredients: Ingredient[];
  prep_time: number;
  time: number;
  temperature: number;
  servings: number;
  instructions: string;
  observations: string;
}

const fetchRecipe = async () => {
  const docRef = doc(db, 'recipes', route.params.id as string);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    recipe.value = docSnap.data() as Recipe;
  } else {
    console.log('No such document!');
  }
};

onMounted(fetchRecipe);
</script>

<template>
   <div>
    <RecipeCard :recipe="recipe" />
  </div>
</template>

<style scoped>
#content-to-export {
  background-color: white;
  padding: 20px;
  border: 1px solid #ccc;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
  margin-bottom: 20px;
}
.no-pdf {
  display: '';
}
#pdfContent {
  background-color: white; /* Asegúrate de que sea blanco */
  padding: 20px; /* Opcional: para evitar que el contenido toque los bordes */
  border: 1px solid transparent; /* Opcional: para un borde blanco */
}
</style>