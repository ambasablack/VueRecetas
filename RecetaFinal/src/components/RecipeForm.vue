<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { collection, addDoc, updateDoc, deleteDoc, getDocs, doc } from 'firebase/firestore';
import { db } from '@/utils/firebase';
import { uploadImageToStorage } from '@/utils/uploadImage'; // Función de subida de imagen
import type { Recipe } from '@/type/interface';

const recipe = ref<Recipe>({
  name: '',
  category: '',
  description: '',
  youtubeUrl: '',
  image: '',
  ingredients: [{ name: '', quantity: 0, unit: '' }],
  prep_time: 0,
  time: 0,
  temperature: 0,
  servings: 0,
  instructions: '',
  observations: ''
});

const recipes = ref<Recipe[]>([]);
const loading = ref(true);
const isEditing = ref(false);
const selectedRecipeId = ref<string | null>(null);

const router = useRouter();

// Obtener recetas desde Firestore
const fetchRecipes = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'recipes'));
    recipes.value = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Recipe[];
  } catch (error) {
    console.error('Error fetching recipes:', error);
  } finally {
    loading.value = false;
  }
};

// Enviar nueva receta o actualizar la existente
const submitRecipe = async () => {
  try {
    if (isEditing.value && selectedRecipeId.value) {
      // Editar receta
      const recipeRef = doc(db, 'recipes', selectedRecipeId.value);
      await updateDoc(recipeRef, recipe.value);
      console.log('Recipe updated successfully!');
    } else {
      // Crear nueva receta
      const docRef = await addDoc(collection(db, 'recipes'), recipe.value);
      console.log('Recipe added successfully!', docRef.id);
    }
    resetForm();
    await fetchRecipes(); // Actualizar lista de recetas después de crear/editar
  } catch (error) {
    console.error('Error submitting recipe:', error);
  }
};

// Función para eliminar una receta
const deleteRecipe = async (id: string) => {
  if (confirm('Are you sure you want to delete this recipe?')) {
    try {
      await deleteDoc(doc(db, 'recipes', id));
      console.log('Recipe deleted successfully!');
      await fetchRecipes(); // Actualizar lista de recetas después de eliminar
    } catch (error) {
      console.error('Error deleting recipe:', error);
    }
  }
};

// Función para editar una receta (prepara el formulario)
const editRecipe = (recipeToEdit: Recipe) => {
  recipe.value = { ...recipeToEdit }; // Copiar los valores de la receta seleccionada al formulario
  selectedRecipeId.value = recipeToEdit.id || null;
  isEditing.value = true;
};

// Función para manejar la carga de imágenes
const handleFileChange = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    const imageUrl = await uploadImageToStorage(file); // Subir imagen a Firebase Storage
    recipe.value.image = imageUrl;
    console.log("Imagen subida con éxito");
  }
};

// Función para resetear el formulario
const resetForm = () => {
  recipe.value = {
  name: '',
  category: '',
  description: '',
  youtubeUrl: '',
  image: '',
  ingredients: [{ name: '', quantity: 0, unit: '' }],
  prep_time: 0,
  time: 0,
  temperature: 0,
  servings: 0,
  instructions: '',
  observations: ''
  };
  
  isEditing.value = false;
  selectedRecipeId.value = null;
};

// Añadir y eliminar ingredientes
const addIngredient = () => {
  recipe.value.ingredients.push({ name: '', quantity: 0, unit: '' });
};

const removeIngredient = (index: number) => {
  recipe.value.ingredients.splice(index, 1);
};

// Obtener las recetas al montar el componente
onMounted(fetchRecipes);
</script>

<template>
  <div class="container">
    <!-- Formulario de Creación / Edición de Recetas -->
    <h2>{{ isEditing ? 'Editar receta' : 'Añadir una nueva receta' }}</h2>
    <form @submit.prevent="submitRecipe">
      <!-- Campos del formulario -->
      <div class="mb-3">
        <label for="name" class="form-label">Receta</label>
        <input type="text" id="name" v-model="recipe.name" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="category" class="form-label">Categoría</label>
        <select id="category" v-model="recipe.category" class="form-select" required>
          <option disabled value="">Selecciona una categoría</option>
          <option value="Salsas | Fondos">Salsas | Fondos</option>
          <option value="Entrantes | Tortas | Guarniciones">Entrantes | Tortas | Guarniciones</option>
          <option value="Purés | Cremas | Sopas | Potages">Purés | Cremas | Sopas | Potages</option>
          <option value="Ensaladas">Ensaladas</option>
          <option value="Arroces">Arroces</option>
          <option value="Pastas">Pastas</option>
          <option value="Pescados | Mariscos">Pastelería</option>
          <option value="Carnes">Carnes</option>
          <option value="Pastelería">Pastelería</option>
        </select>
      </div>

      <div class="mb-3">
        <label for="category" class="form-label">Origen | Tipo</label>
        <select id="category" v-model="recipe.description" class="form-select" required>
          <option disabled value="">Selecciona un origen o tipo</option>
          <option value="Internacional">Internacional</option>
          <option value="Europea">Europea</option>
          <option value="Española">Española</option>
          <option value="Gallega">Gallega</option>
          <option value="Dieta">Dieta</option>
          <option value="Vegetariano">Vegetariano</option>
        </select>
      </div>

        <div class="mb-3">
        <label for="name" class="form-label">YouTube URL</label>
        <input type="text" id="name" v-model="recipe.youtubeUrl" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="image" class="form-label">Imagen</label>
        <input type="file" @change="handleFileChange" class="form-control" />
      </div>

 

       <!-- Ingredientes -->
       <div>
        <h3>Ingredientes</h3>
        <div v-for="(ingredient, index) in recipe.ingredients" :key="index" class="ingredient-group">
          <div class="mb-3">
            <input type="text" v-model="ingredient.name" placeholder="Nombre de ingrediente" class="form-control"
              required />
          </div>
          <div class="mb-3">
            <input type="number" v-model="ingredient.quantity" placeholder="Cantidad" class="form-control" required />
          </div>

          <div class="mb-3">
        <label for="category" class="form-label">Origen | Tipo</label>
        <select id="category" v-model="ingredient.unit" class="form-select" required>
          <option disabled value="">Selecciona el tipo de unidad</option>
          <option value="g">Gramos</option>
          <option value="u">Unidad</option>
          <option value="ml">Mililitros</option>
          <option value="c/c">Cucharadita (5ml)</option>
          <option value="c/s">Cuchara sopera</option>
        </select>
      </div>


          <!-- <div class="mb-3">
            <input type="text" v-model="ingredient.unit" placeholder="Unidades (gramos, unidad, al gusto)"
              class="form-control" required />
          </div> -->


          <button type="button" @click="removeIngredient(index)" class="btn btn-danger">Eliminar ingrediente</button>
        </div>
        <button type="button" @click="addIngredient" class="btn btn-secondary">Añadir ingrediente</button>
        <div class="p-4"></div>
      </div>

      <div class="mb-3">
        <label for="instructions" class="form-label">Elaboración</label>
        <textarea id="instructions" v-model="recipe.instructions" class="form-control" required></textarea>
      </div>
      <div class="mb-3">
        <label for="instructions" class="form-label">Observaciones</label>
        <textarea id="instructions" v-model="recipe.observations" class="form-control" required></textarea>
      </div>

      <div class="mb-3">
        <label for="instructions" class="form-label">Temperatura</label>
        <textarea id="instructions" v-model="recipe.temperature" class="form-control" required></textarea>
      </div>

      <div class="mb-3">
        <label for="instructions" class="form-label">Tiempo de cocinado (minutos)</label>
        <textarea id="instructions" v-model="recipe.time" class="form-control" required></textarea>
      </div>

      <div class="mb-3">
        <label for="prep_time" class="form-label">Tiempo de elaboración (minutes)</label>
        <input type="number" id="prep_time" v-model="recipe.prep_time" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="servings" class="form-label">Número de comensales</label>
        <input type="number" id="servings" v-model="recipe.servings" class="form-control" required />
      </div>

   

     

  <!-- Botón Añadir o Actualizar receta -->

      <button type="submit" class="btn btn-primary">{{ isEditing ? 'Actualizar receta' : 'Añadir receta' }}</button>
      <div class="m-4"></div>


      <button v-if="isEditing" @click="isEditing = !isEditing; resetForm();" class="btn btn-primary">Volver a
        añadir</button>
    </form>

    <!-- Tabla para listar recetas con opciones de editar/eliminar -->
    <h2 class="mt-5">Recipes List</h2>
    <table class="table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Categoría</th>
          <th>ID</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="recipe in recipes" :key="recipe.id">
          <td>{{ recipe.name }}</td>
          <td>{{ recipe.category }}</td>
          <td>{{ recipe.id }}</td>
          <td>
            <button @click="editRecipe(recipe)" class="btn btn-warning mx-4">Editar</button>
            <button @click="deleteRecipe(recipe.id ?? '')" class="btn btn-danger">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="loading" class="spinner-border" role="status">
      <span class="sr-only">Loading...</span>
    </div>
  </div>
</template>



<style scoped>
.container {
  max-width: 800px;
  margin: auto;
}

.ingredient-group {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 10px;
}
</style>
