<template>
  <div class="site-shell">
    <header class="topbar glass-card">
      <router-link to="/" class="brand">NEONFOLIO</router-link>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/upload">上传文章</router-link>
      </nav>
    </header>

    <main class="main-wrap">
      <router-view />
    </main>

    <footer class="footer">Built with Vue 3 · Local First · {{ year }}</footer>
  </div>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
