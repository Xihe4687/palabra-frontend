// cSpell:ignore Gungseo Español
<script setup lang="ts">
import { ref, watch, } from 'vue';
import colors from './constants/color';
import router from './router';
import Prompts from './components/Prompts.vue';
import promptList from './utilities/prompt';
const language = ref([]);
const languages = ref([
  'English',
  'Español',
  '古文',
  '日本語',
])
watch(language, v => {
  router.push({ name: v[0] })
})
</script>

<template>
  <v-app class="default-text">
    <v-app-bar :color="colors.darkMain" height="80">
      <template #prepend>
        <v-icon size="40">mdi-book-open-variant-outline</v-icon>
      </template>
      <v-app-bar-title>
        <div class="youth-touch text-5xl">
          Word Remember
        </div>
      </v-app-bar-title>
      <template #append>
        <v-menu open-on-hover>
          <template #activator="{ props }">
            <v-btn icon="mdi-menu" v-bind="props"></v-btn>
          </template>
          <template #default>
            <v-list :items="languages" v-model:selected="language" :color="colors.main">

            </v-list>
          </template>
        </v-menu>
      </template>
    </v-app-bar>

    <v-main>
      <router-view></router-view>
    </v-main>
  </v-app>
  <prompts :list="promptList"></prompts>
</template>

<style scoped>
.default-text {
  font-family: "Gungseo", sans-serif;
}

.youth-touch {
  font-family: 'YouthTouch', sans-serif;
}
</style>
