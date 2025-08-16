<template>
  <div class="skeleton">
    <div v-for="n in 5" :key="n" class="skeleton-item"></div>
  </div>
</template>

<style scoped>
.skeleton {
  display: flex;
  flex-direction: column;
}

.skeleton-item {
  height: 20px;
  background-color: #ccc;
  margin-bottom: 10px;
}
</style>
