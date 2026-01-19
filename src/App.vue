<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="container">
        <h1 class="title">
          <span class="icon">🎨</span>
          YouTube Thumbnail Extractor
        </h1>
        <p class="subtitle">Extract high-quality thumbnails and analyze dominant colors from any YouTube video instantly</p>
      </div>
    </header>
    
    <main class="main">
      <RouterView />
    </main>
    
    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 YouTube Thumbnail Extractor - Fast & Responsive</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  padding: 2rem 0;
  text-align: center;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.icon {
  font-size: 2rem;
}

.subtitle {
  font-size: 1.1rem;
  margin: 0.5rem 0 0 0;
  opacity: 0.9;
}

.main {
  flex: 1;
  padding: 2rem 0;
}

.footer {
  background: #2c3e50;
  color: white;
  padding: 1rem 0;
  text-align: center;
}

/* Responsive Design */
@media (max-width: 768px) {
  .title {
    font-size: 2rem;
    flex-direction: column;
    gap: 0.25rem;
  }
  
  .subtitle {
    font-size: 1rem;
  }
  
  .header {
    padding: 1.5rem 0;
  }
} 

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
