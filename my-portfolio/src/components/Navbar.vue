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
 background: linear-gradient(90deg, #a18cd1, #fbc2eb);
  padding: 1.2rem 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  margin: 0 25px;
}

a {
  text-decoration: none;
  color: #ffffff;
  font-weight: 700;
  font-size: 1.2rem;
  letter-spacing: 0.6px;
  transition: color 0.3s ease, transform 0.3s ease, border-bottom 0.3s ease;
  padding-bottom: 4px;
}

a:hover {
  color: #ffd966;
  border-bottom: 2px solid #ffd966;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .navbar-items {
    flex-direction: column;
    padding: 1rem;
  }
  ul {
    flex-direction: column;
    gap: 12px;
  }
  li {
    margin: 0;
  }
  a {
    font-size: 1.1rem;
  }
}
</style>
