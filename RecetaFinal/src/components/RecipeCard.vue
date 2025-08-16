<script setup lang="ts">
import { defineProps } from 'vue';
import type { Recipe } from '@/type/interface';

import { computed, reactive } from "vue";
import { marked } from "marked";
import DOMPurify from "dompurify";


const props = defineProps<{
  recipe: Recipe;
}>();

const renderedInstructions = computed(() => {
  const md = props.recipe?.instructions || "";
  return DOMPurify.sanitize(marked(md) as string);
});
</script>

<template>
  <div class="recipe-card">
    <div class="video-wrapper">
    <iframe 
    width="560" height="315"
    :src="recipe.youtubeUrl" 
    title="YouTube video player" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    eferrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen>
    </iframe>
  </div>
    <img :src="recipe.image" alt="Recipe Image" class="recipe-image" />
    <div claså="recipe-details">
      <h2>{{ recipe.name }}</h2>
      <p>{{ recipe.description }}</p>
      <div class="d-flex flex-row bd-highlight ">
        <p class="fw-bold mx-3">Temperatura: {{ recipe.temperature }}º</p>
        <p class="fw-bold mx-3">Cocinado: {{ recipe.time }} minutos</p>
        <p class="fw-bold mx-3">Preparación: {{ recipe.prep_time }} minutos</p>
      </div>
      <div>
        <p class="fs-5 fw-bold">Ingredientes:</p>
        <ul>
          <li v-for="ingredient in recipe.ingredients" :key="ingredient.name">
            {{ ingredient.quantity }} {{ ingredient.unit }} of {{ ingredient.name }}
          </li>
        </ul>
        <p class="fs-5 fw-bold">Elaboración:</p>
         <p><span v-html="renderedInstructions"></span></p>
        <!-- <p><span v-html="recipe.instructions"></span></p> -->
        <div class="bd-highlight ">
          <p class="fs-5 fw-bold">Observaciones:</p>
          <p><span v-html="recipe.observations"></span></p>
        </div>
      </div>
    </div>
  </div>
</template>



<style scoped>
.recipe-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
  margin: 20px;
  padding: 15px;
}
.video-wrapper {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* Proporción 16:9 */
  height: 0;
}

.video-wrapper iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.recipe-image {
  width: 100%;
  /* Set fixed width */
  height: 300px;
  /* Set fixed height */
}

.recipe-details {
  padding: 10px;
}
</style>