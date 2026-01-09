<template>
  <div>
    <v-navigation-drawer :color="colors.darkMain" floating>
      <v-list-item title="Word Category" height="60">
        <template #title="{ title }">
          <div class="font-bold text-lg">
            {{ title }}
          </div>
        </template>
      </v-list-item>
      <v-divider></v-divider>
      <v-item-group :selected-class="`bg-white`" v-model="wordCategory">
        <v-item value="noun" v-slot="{ isSelected, selectedClass, toggle }">
          <div :class="[selectedClass, 'h-10 leading-10']" @click="toggle">
            <span :class="[isSelected ? `text-[${colors.main}]` : '', 'ml-10']">Nouns</span>
          </div>
        </v-item>
        <v-item value="adjective" v-slot="{ isSelected, selectedClass, toggle }">
          <div :class="[selectedClass, 'h-10 leading-10']" @click="toggle">
            <span :class="[isSelected ? `text-[${colors.main}]` : '', 'ml-10']">Adjectives</span>
          </div>
        </v-item>
        <v-item value="verb" v-slot="{ isSelected, selectedClass, toggle }">
          <div :class="[selectedClass, 'h-10 leading-10']" @click="toggle">
            <span :class="[isSelected ? `text-[${colors.main}]` : '', 'ml-10']">Verbs</span>
          </div>
        </v-item>
        <v-item value="adverb" v-slot="{ isSelected, selectedClass, toggle }">
          <div :class="[selectedClass, 'h-10 leading-10']" @click="toggle">
            <span :class="[isSelected ? `text-[${colors.main}]` : '', 'ml-10']">Adverbs</span>
          </div>
        </v-item>
        <v-item value="preposition" v-slot="{ isSelected, selectedClass, toggle }">
          <div :class="[selectedClass, 'h-10 leading-10']" @click="toggle">
            <span :class="[isSelected ? `text-[${colors.main}]` : '', 'ml-10']">Preposition</span>
          </div>
        </v-item>
      </v-item-group>

    </v-navigation-drawer>

    <noun v-model:page="page" @passed-sign="snackBar = true" v-if="wordCategory === 'noun'"></noun>
    <adjective v-model:page="page" @passed-sign="snackBar = true" v-if="wordCategory === 'adjective'"></adjective>
    <verb v-model:page="page" @passed-sign="snackBar = true" v-if="wordCategory === 'verb'"></verb>
    <adverb v-model:page="page" @passed-sign="snackBar = true" v-if="wordCategory === 'adverb'"></adverb>
    <preposition v-model:page="page" @passed-sign="snackBar = true" v-if="wordCategory === 'preposition'"></preposition>

    <v-snackbar :color="colors.main" v-model="snackBar" :timeout="2000" location="top center">Passed</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import colors from '@/constants/color';
import { ref, watch } from 'vue';
import noun from '@/components/spanish/noun.vue';
import adjective from '@/components/spanish/adjective.vue';
import verb from '@/components/spanish/verb.vue';
import adverb from '@/components/spanish/adverb.vue';
import preposition from '@/components/spanish/preposition.vue';
const wordCategory = ref('noun');
const wordCategoryNo = ref(1); // 1 for noun, 2 for adjective, 3 for verb, 4 for adverb, 5 for preposition
watch(wordCategoryNo, v => {
  page.value = 0;
  if (v === 1) {
    wordCategory.value = 'noun';
  }
  if (v === 2) {
    wordCategory.value = 'adjective';
  }
  if (v === 3) {
    wordCategory.value = 'verb';
  }
  if (v === 4) {
    wordCategory.value = 'adverb';
  }
  if (v === 5) {
    wordCategory.value = 'preposition';
  }
})

const snackBar = ref(false);

document.addEventListener('keydown', (e) => {
  if (e.key === ',') {
    e.preventDefault();
    if (wordCategoryNo.value > 1) {
      wordCategoryNo.value--;
    }
  }
  if (e.key === '.') {
    e.preventDefault();
    if (wordCategoryNo.value < 5) {
      wordCategoryNo.value++;
    }
  }
})

const page = ref(0); // for carousel page

// ---------------------Noun---------------------

// ---------------------Noun---------------------

// ---------------------Adjective---------------------

// ---------------------Adjective---------------------

// ------------------------Verb-----------------------

// ------------------------Verb-----------------------

// ----------------------Adverb-----------------------

// ----------------------Adverb-----------------------

// -------------------Preposition---------------------

// -------------------Preposition---------------------

</script>
