<template>
  <div id="app-wrapper">
    <Navbar />
    
    <main class="main-viewport-content">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
</script>

<style>
/* Global Variable Framework Defaults */
:root {
  --cream: #fdf8f1;
  --cream2: #f5ece0;
  --brown: #3b1f04;
  --brown-dark: #2a1500;
  --gold: #c8832a;
  --gold2: #d4944a;
  --text: #3b1f04;
  --muted: #7a5c3a;
  --card-bg: #ffffff;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--cream);
  color: var(--text);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

/* Page Transition Animations */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>