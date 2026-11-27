<script setup>
import { Sun, Moon } from 'lucide-vue-next'
const dark = defineModel('dark', { type: Boolean, default: true })
</script>
<template>
<header class="navbar fixed-top">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">HTML semântico</RouterLink>
      <div class="d-flex align-items-center gap-2">
      <Sun :size="18" aria-hidden="true" />
      <div class="form-check form-switch">
        <input class="form-check-input"
          type="checkbox"
          role="switch"
          id="theme-toggle"
          v-model="dark"
          aria-label="Tema escuro">
      </div>
      <Moon :size="18" aria-hidden="true" />
      </div>    
    </div>
  </header>
</template>