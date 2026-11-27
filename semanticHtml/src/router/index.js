import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../components/HomePage.vue'
import InteractionSemantic from '../components/InteractionSemantic.vue'
import MediaData from '../components/MediaData.vue'
import PageOrganizer from '../components/PageOrganizer.vue'
import PageStructure from '../components/PageStructure.vue'
import SemanticList from '../components/SemanticList.vue'
import SemanticText from '../components/SemanticText.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/interaction', component: InteractionSemantic },
    { path: '/medias', component: MediaData },
    { path: '/organizer', component: PageOrganizer },
    { path: '/structure', component: PageStructure },
    { path: '/lists', component: SemanticList },
    { path: '/texts', component: SemanticText }
  ]
})

export default router