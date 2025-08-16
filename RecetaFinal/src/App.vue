<template>
  <div id="app">
    <div>
      <NavBar />
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
// Import the Navbar component
import NavBar from './components/NavBar.vue';

</script>
