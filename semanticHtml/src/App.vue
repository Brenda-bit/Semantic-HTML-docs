<script setup>
import { ref, watch, provide } from 'vue'
import Sidebar from './components/common/Sidebar.vue'
import Navbar from './components/common/Navbar.vue'


const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme:dark)').matches
const isDark = ref(saved ? saved === 'dark' : prefersDark)
provide('isDark', isDark)

watch(isDark,(value) => {
  localStorage.setItem('theme', value? 'dark':'light')
})
</script>
<template>
  <div :class="isDark ? 'css-theme-dark' : 'css-theme-light'">
  <Navbar v-model:dark="isDark" />
  <Sidebar />
  <main class="container-fluid main-content py-4 px-5">
  <div class="content">
    <RouterView />
  </div>
  </main>
  </div>
</template>
<style>

.main-content {
  margin-left: var(--sidebar-width);      
  padding-top: var(--navbar-height);      
}

.content {
  max-width: 75ch;                        
  margin: 0 auto;                         
  padding: 2rem 1.5rem;
}
</style>