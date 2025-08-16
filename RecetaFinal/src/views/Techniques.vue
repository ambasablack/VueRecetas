<template>
  <div class="container my-5">
    <h1 class="text-center mb-4">Técnicas Culinarias</h1>
    <div class="row">
      <div v-for="technique in culinaryTechniques" :key="technique.name" class="col-md-4 mb-4">
        <div class="card h-100">
          <img :src="technique.image" class="card-img-top" alt="Imagen Técnica Culinaria">
          <div class="card-body">
            <h5 class="card-title">{{ technique.name }}</h5>
            <p class="card-text">{{ technique.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// Datos simulados para las técnicas culinarias
const culinaryTechniques = ref([
  {
    name: 'Saltear',
    description: 'Cocinar en una sartén con un poco de grasa a fuego alto.',
    image: 'https://via.placeholder.com/150', // Imagen de ejemplo
  },
  {
    name: 'Brasear',
    description: 'Dorar los alimentos y luego cocerlos a fuego lento en un líquido.',
    image: 'https://via.placeholder.com/150',
  },
  {
    name: 'Blanquear',
    description: 'Escaldar los alimentos y luego enfriarlos rápidamente en agua helada.',
    image: 'https://via.placeholder.com/150',
  },
  {
    name: 'Freír',
    description: 'Cocinar los alimentos sumergiéndolos en aceite caliente.',
    image: 'https://via.placeholder.com/150',
  },
  {
    name: 'Cocción a baja temperatura',
    description: 'Método de cocción lenta a temperaturas precisas y controladas.',
    image: 'https://via.placeholder.com/150',
  },
  {
    name: 'Gratinar',
    description: 'Cocinar en el horno hasta que la parte superior esté dorada y crujiente.',
    image: 'https://via.placeholder.com/150',
  },
]);
</script>

<style scoped>
.container {
  max-width: 1200px;
}

.card-img-top {
  height: 200px;
  object-fit: cover;
}
</style>