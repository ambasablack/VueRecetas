<script setup lang="ts">
import { defineProps } from 'vue';
import type { Recipe } from '../type/interface';

const props = defineProps<{
 recipe: Recipe;
}>();
</script>

<template>
  <div class="col">
   <div class="card">
    <div class="video-container">
      <iframe 
      :src="recipe.youtubeUrl" 
      title="YouTube video player" 
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      referrerpolicy="strict-origin-when-cross-origin" 
      allowfullscreen>
      </iframe>
      <!-- <img :src="recipe.image" alt="Recipe Image" class="zoom-image"/> -->
      </div> 
      <div class="card-body text-center">
       <router-link class="card-img-top" :to="`/recipe/${recipe.id}`">
         <h3 class="text-uppercase">{{ recipe.name }}</h3>
         <p>{{ recipe.description }}</p>
        </router-link>
     </div> 
   
  </div>
 </div>
</template>



<style scoped>
.video-container {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
}
.video-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
a {
    text-decoration: none;
    color: inherit;
    text-align: center;
}
</style>
