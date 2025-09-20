<template>
  <nav class="navbar-items">
    <ul>
      <li v-for="(page, index) in pages" :key="index">
        <router-link :to="page.path">{{ page.name }}</router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup>
const pages = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Contacts", path: "/contacts" }
];
</script>

<style scoped>
.navbar-items {
  display: flex;
  justify-content: center;
  background-color: #357efd;
  padding: 15px;
}
ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  margin: 0 15px;
}
a {
  text-decoration: none;
  color: white;
  font-weight: bold;
}
a:hover {
  text-decoration: underline;
}
</style>
