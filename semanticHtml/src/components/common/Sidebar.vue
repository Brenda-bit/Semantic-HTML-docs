<script setup>
import Navbar from './Navbar.vue'
import { PanelsTopLeft, TextQuote ,TypeOutline, List, Images ,ClipboardList, HomeIcon } from 'lucide-vue-next';
</script>
<template>
  <aside>
    <nav class="sidebar p-3">
        <ul class="navbar-nav pe-3">
          <li class="nav-item">
            <RouterLink  class="nav-link" to="/">
              <HomeIcon :size="20" class="icon"/>
                Início
            </RouterLink>
         </li>
         <li class="nav-item">
            <RouterLink  class="nav-link" to="/structure">
             <PanelsTopLeft :size="20" class="icon"/>
              Estrutura principal
            </RouterLink>
         </li>
         <li class="nav-item">
            <RouterLink  class="nav-link" to="/organizer" >
             <TextQuote :size="20" class="icon" />
              Organização do conteúdo
            </RouterLink>
         </li>
         <li class="nav-item">
            <RouterLink  class="nav-link" to="/texts">
             <TypeOutline :size="20" class="icon" />
              Textos de significado semântico
            </RouterLink>
         </li>
         <li class="nav-item">
            <RouterLink  class="nav-link" to="/lists">
             <List :size="20" class="icon" />
              Listas semânticas
            </RouterLink>
         </li>
         <li class="nav-item">
            <RouterLink  class="nav-link" to="/medias">
             <Images :size="20" class="icon" />
              Mídias e dados
            </RouterLink>
         </li>
         <li class="nav-item">
            <RouterLink  class="nav-link" to="/interaction">
              <ClipboardList :size="20" class="icon"/>
                Interação semântica
            </RouterLink>
         </li>
        </ul>
      </nav>
  </aside>
</template>
<style scoped>

.sidebar {
  position: fixed;
  top: 55px;
  left: 0;
  bottom: 0;
  width: 250px;
  overflow-y: auto;
  text-align: left;
}

.sidebar .nav-item {
  margin: 0;
}

.sidebar .nav-link {
  display: flex;
  align-items: center; 
  gap: 10px;
  padding: 8px 0;
  margin: 0;
  line-height: 1.3;
  font-size: 12px
}

.sidebar .icon {
  flex-shrink: 0;
  margin: 0;
}
</style>
