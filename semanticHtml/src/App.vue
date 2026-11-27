<script setup>
import Sidebar from './components/common/Sidebar.vue'
import Navbar from './components/common/Navbar.vue'
</script>
<template>
  <div class="css-theme-dark">
  <Navbar />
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