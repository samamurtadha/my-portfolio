<script setup lang="ts">
import Navbar from './components/Navbar.vue';
</script>

<template>
  <div class="pages">
    <Navbar />
    <router-view />
  </div>
</template>

<style scoped>
.pages {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(180deg, #f9f9f9 0%, #eef3ff 100%);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

/* existing logo styles improved */
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter, transform;
  transition: filter 300ms ease, transform 300ms ease;
  display: block;
  margin: 0 auto;
}

.logo:hover {
  filter: drop-shadow(0 0 1.5em #646cffaa);
  transform: scale(1.05);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 1.5em #42b883aa);
}
</style>
