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
    <v-form class="w-full h-full mx-5" v-if="wordCategory === 'noun'" validate-on="submit" ref="formNoun">
      <div class="flex gap-10 my-5">
        <div class="w-70 font-bold">English</div>
        <div class="w-20 font-bold">Gender</div>
        <div class="w-90 font-bold">Español</div>
        <div class="w-90 font-bold">Plural</div>
        <div class="w-90 font-bold">Irregular</div>
      </div>
      <div class="flex gap-10 my-3" v-for="item, index in randomNouns" :key="item.spanish">
        <div class="w-70 leading-11">{{ item.english }}</div>
        <div>
          <v-text-field v-model="item.testGender" width="80" :ref="el => item.testSpanishField = el as VTextField"
            :rules="[compareAnswer(item.testGender, item.gender)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testSpanish" width="360" @keydown="spaceJumpField($event, index, randomNouns)"
            :rules="[compareAnswer(item.testSpanish, item.spanish)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testPlural" width="360"
            :rules="[compareAnswer(item.testPlural, item.plural)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testIrregular" width="360"
            :rules="[compareAnswer(item.testIrregular, item.irregular)]"></v-text-field>
        </div>
      </div>
      <div class="flex flex-row-reverse mr-12 gap-2">
        <v-btn :color="colors.main" @click="checkNouns">Check</v-btn>
        <v-btn :color="colors.main" @click="retestNouns">Re-test</v-btn>
        <v-btn :color="colors.main" @click="pickNouns">Pick</v-btn>
      </div>
    </v-form>

    <v-form class="w-full h-full mx-5" v-if="wordCategory === 'adjective'" validate-on="submit" ref="formAdjective">
      <div class="flex gap-10 my-5">
        <div class="w-[190px] font-bold">English</div>
        <div class="w-[190px] font-bold">Español</div>
        <div class="w-[190px] font-bold">Masculine</div>
        <div class="w-[190px] font-bold">Feminine</div>
        <div class="w-[190px] font-bold">Masculine Plural</div>
        <div class="w-[190px] font-bold">Feminine Plural</div>
        <div class="w-[190px] font-bold">Irregular</div>
      </div>
      <div class="flex gap-10 my-3" v-for="item, index in randomAdjectives" :key="item.spanish">
        <div class="w-[190px] leading-11">{{ item.english }}</div>
        <div>
          <v-text-field v-model="item.testSpanish" width="190"
            @keydown="spaceJumpField($event, index, randomAdjectives)"
            :ref="el => item.testSpanishField = el as VTextField"
            :rules="[compareAnswer(item.testSpanish, item.spanish)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testMasculine" width="190"
            :rules="[compareAnswer(item.testMasculine, item.masculine)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.feminine" width="190"
            :rules="[compareAnswer(item.testFeminine, item.feminine)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testMasculinePlural" width="190"
            :rules="[compareAnswer(item.testMasculinePlural, item.masculinePlural)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testFemininePlural" width="190"
            :rules="[compareAnswer(item.testFemininePlural, item.femininePlural)]"></v-text-field>
        </div>
        <div>
          <v-text-field v-model="item.testIrregular" width="190"
            :rules="[compareAnswer(item.testIrregular, item.irregular)]"></v-text-field>
        </div>
      </div>
      <div class="flex flex-row-reverse mr-16 gap-2">
        <v-btn :color="colors.main" @click="checkAdjectives">Check</v-btn>
        <v-btn :color="colors.main" @click="retestAdjectives">Re-test</v-btn>
        <v-btn :color="colors.main" @click="pickAdjectives">Pick</v-btn>
      </div>
    </v-form>

    <v-form v-if="wordCategory === 'verb'" validate-on="submit" class="w-full h-full mx-5" ref="formVerb">
      <div class="flex gap-10 my-5 border-b-1 border-dashed" v-for="item, index in randomVerbs" :key="item.infinity">
        <div class="w-[200px] font-bold">{{ item.english }}</div>
        <div class="flex flex-wrap gap-x-10 gap-y-3">
          <div class="w-[200px]">
            <div>infinity</div>
            <v-text-field v-model="item.testInfinity" @keydown="spaceJumpField($event, index, randomVerbs)"
              :rules="[compareAnswer(item.testInfinity, item.infinity)]"
              :ref="el => item.testSpanishField = el as VTextField"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Past 1</div>
            <v-text-field v-model="item.testPast1" :rules="[compareAnswer(item.testPast1, item.past1)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Past 3</div>
            <v-text-field v-model="item.testPast3" :rules="[compareAnswer(item.testPast3, item.past3)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Past 1s</div>
            <v-text-field v-model="item.testPast1s"
              :rules="[compareAnswer(item.testPast1s, item.past1s)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Past 3s</div>
            <v-text-field v-model="item.testPast3s"
              :rules="[compareAnswer(item.testPast3s, item.past3s)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Ing</div>
            <v-text-field v-model="item.testIng" :rules="[compareAnswer(item.testIng, item.ing)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Have</div>
            <v-text-field v-model="item.testHave" :rules="[compareAnswer(item.testHave, item.have)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Present 1</div>
            <v-text-field v-model="item.testPresent1"
              :rules="[compareAnswer(item.testPresent1, item.present1)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Present 3</div>
            <v-text-field v-model="item.testPresent3"
              :rules="[compareAnswer(item.testPresent3, item.present3)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Present 1s</div>
            <v-text-field v-model="item.testPresent1s"
              :rules="[compareAnswer(item.testPresent1s, item.present1s)]"></v-text-field>
          </div>
          <div class="w-[200px]">
            <div>Present 3s</div>
            <v-text-field v-model="item.testPresent3s"
              :rules="[compareAnswer(item.testPresent3s, item.present3s)]"></v-text-field>
          </div>
        </div>
      </div>
      <div class="flex flex-row-reverse mr-16 gap-2">
        <v-btn :color="colors.main" @click="checkVerbs">Check</v-btn>
        <v-btn :color="colors.main" @click="retestVerbs">Re-test</v-btn>
        <v-btn :color="colors.main" @click="pickVerbs">Pick</v-btn>
      </div>
    </v-form>

    <v-form class="w-full h-full mx-5" v-if="wordCategory === 'adverb'" validate-on="submit" ref="formAdverb">
      <div class="flex flex-wrap gap-x-10 gap-y-3 my-5">
        <div class="flex w-[47%]" v-for="item in randomAdverbs" :key="item.spanish">
          <div class="w-[250px] leading-10">{{ item.english }}</div>
          <v-text-field v-model="item.testSpanish" :ref="el => item.testSpanishField = el as VTextField"
            :rules="[compareAnswer(item.testSpanish, item.spanish)]"></v-text-field>
        </div>
      </div>
      <div class="flex flex-row-reverse mr-12 gap-2">
        <v-btn :color="colors.main" @click="checkAdverbs">Check</v-btn>
        <v-btn :color="colors.main" @click="retestAdverbs">Re-test</v-btn>
        <v-btn :color="colors.main" @click="pickAdverbs">Pick</v-btn>
      </div>
    </v-form>

    <v-form class="w-full h-full mx-5" v-if="wordCategory === 'preposition'" validate-on="submit" ref="formPreposition">
      <div class="flex flex-wrap gap-x-10 gap-y-3 my-5">
        <div class="flex w-[47%]" v-for="item in randomPrepositions" :key="item.spanish">
          <div class="w-[250px] leading-10">{{ item.english }}</div>
          <v-text-field v-model="item.testSpanish" :ref="el => item.testSpanishField = el as VTextField"
            :rules="[compareAnswer(item.testSpanish, item.spanish)]"></v-text-field>
        </div>
      </div>
      <div class="flex flex-row-reverse mr-12 gap-2">
        <v-btn :color="colors.main" @click="checkPrepositions">Check</v-btn>
        <v-btn :color="colors.main" @click="retestPrepositions">Re-test</v-btn>
        <v-btn :color="colors.main" @click="pickPrepositions">Pick</v-btn>
      </div>
    </v-form>

    <v-snackbar :color="colors.main" v-model="snackBar" :timeout="2000" location="top center">Passed</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import colors from '@/constants/color';
import { nextTick, ref, watch, type Ref } from 'vue';
import _ from 'lodash'
import spanishNouns from '@/constants/spanish/nouns';
import type { SpanishNoun } from '@/constants/spanish/nouns';
import { VForm, VTextField } from 'vuetify/components';
import type { SpanishAdjective } from '@/constants/spanish/adjective';
import spanishAdjectives from '@/constants/spanish/adjective';
import type { SpanishVerb } from '@/constants/spanish/verb';
import spanishVerbs from '@/constants/spanish/verb';
import type { SpanishAdverb } from '@/constants/spanish/adverb';
import spanishAdverbs from '@/constants/spanish/adverb';
import type { SpanishPreposition } from '@/constants/spanish/preposition';
import spanishPrepositions from '@/constants/spanish/preposition';
const wordCategory = ref('noun');
const wordCategoryNo = ref(1); // 1 for noun, 2 for adjective, 3 for verb, 4 for adverb, 5 for preposition
watch(wordCategoryNo, v => {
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

const compareAnswer = (test: string | undefined, answer: string | undefined) => {
  if (test !== answer && answer) return answer;
  return true;
}

function spaceJumpField(e: KeyboardEvent, index: number, words: TestSpanishAdjective[] | TestSpanishNoun[] | TestSpanishVerb[]) {
  if (e.code === 'Space') {
    e.preventDefault();
    if (words.length > 1 && index < words.length - 1) {
      words[index + 1]!.testSpanishField?.focus();
      words[index + 1]!.testSpanishField?.scrollIntoView({
        block: 'center'
      })
    }
  }
}
const snackBar = ref(false);

document.addEventListener('keydown', (e) => {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    if (wordCategory.value === 'noun') {
      checkNouns();
    } else if (wordCategory.value === 'adjective') {
      checkAdjectives();
    } else if (wordCategory.value === 'verb') {
      checkVerbs();
    } else if (wordCategory.value === 'adverb') {
      checkAdverbs();
    } else if (wordCategory.value === 'preposition') {
      checkPrepositions();
    }
  }
  if (e.altKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    if (wordCategory.value === 'noun') {
      pickNouns();
    } else if (wordCategory.value === 'adjective') {
      pickAdjectives();
    } else if (wordCategory.value === 'verb') {
      pickVerbs();
    } else if (wordCategory.value === 'adverb') {
      pickAdverbs();
    } else if (wordCategory.value === 'preposition') {
      pickPrepositions();
    }
  }
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    if (wordCategory.value === 'noun') {
      retestNouns();
    } else if (wordCategory.value === 'adjective') {
      retestAdjectives();
    } else if (wordCategory.value === 'verb') {
      retestVerbs();
    } else if (wordCategory.value === 'adverb') {
      retestAdverbs();
    } else if (wordCategory.value === 'preposition') {
      retestPrepositions();
    }
  }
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

// ---------------------Noun---------------------
const formNoun = ref<VForm | null>(null);
type TestSpanishNoun = SpanishNoun & {
  testGender?: 'el' | 'la',
  testSpanish?: string,
  testSpanishField?: VTextField,
  testPlural?: string,
  testIrregular?: string,
}
const randomNouns = ref<TestSpanishNoun[]>([]);
async function checkNouns() {
  const validation = await formNoun.value!.validate();
  if (validation.valid) {
    snackBar.value = true;
  }
}
function retestNouns() {
  formNoun.value!.reset();
  randomNouns.value[0]?.testSpanishField?.focus();
}
async function pickNouns() {
  formNoun.value!.reset();
  randomNouns.value.splice(0);
  Object.assign(randomNouns.value, _.sampleSize(spanishNouns, 10));
  await nextTick();
  randomNouns.value[0]?.testSpanishField?.focus();
}
// ---------------------Noun---------------------

// ---------------------Adjective---------------------
const formAdjective = ref<VForm | null>(null);
type TestSpanishAdjective = SpanishAdjective & {
  testSpanish?: string,
  testSpanishField?: VTextField,
  testMasculine?: string,
  testFeminine?: string,
  testMasculinePlural?: string,
  testFemininePlural?: string,
  testIrregular?: string,
}
const randomAdjectives = ref<TestSpanishAdjective[]>([]);
async function checkAdjectives() {
  const validation = await formAdjective.value!.validate();
  if (validation.valid) {
    snackBar.value = true;
  }
}

function retestAdjectives() {
  formAdjective.value!.reset();
  randomAdjectives.value[0]?.testSpanishField?.focus();
}

async function pickAdjectives() {
  retestAdjectives();
  randomAdjectives.value.splice(0);
  Object.assign(randomAdjectives.value, _.sampleSize(spanishAdjectives, 10));
  await nextTick();
  randomAdjectives.value[0]?.testSpanishField?.focus();
}

// ---------------------Adjective---------------------

// ------------------------Verb-----------------------
const formVerb = ref<VForm | null>(null);
type TestSpanishVerb = SpanishVerb & {
  testInfinity?: string,
  testSpanishField?: VTextField,
  testPast1?: string,
  testPast3?: string,
  testPast1s?: string,
  testPast3s?: string,
  testIng?: string,
  testHave?: string,
  testPresent1?: string,
  testPresent3?: string,
  testPresent1s?: string,
  testPresent3s?: string
}
const randomVerbs = ref<TestSpanishVerb[]>([]);
async function pickVerbs() {
  retestVerbs();
  randomVerbs.value.splice(0);
  Object.assign(randomVerbs.value, _.sampleSize(spanishVerbs, 10));
  await nextTick();
  randomVerbs.value[0]?.testSpanishField?.focus();
}
function retestVerbs() {
  formVerb.value!.reset();
  randomVerbs.value[0]?.testSpanishField?.focus();
}
async function checkVerbs() {
  const validation = await formVerb.value!.validate();
  if (validation.valid) {
    snackBar.value = true;
  }
}
// ------------------------Verb-----------------------

// ----------------------Adverb-----------------------
const formAdverb = ref<VForm | null>(null);
type TestSpanishAdverb = SpanishAdverb & {
  testSpanish?: string,
  testSpanishField?: VTextField
}
const randomAdverbs = ref<TestSpanishAdverb[]>([]);
async function pickAdverbs() {
  retestAdverbs();
  randomAdverbs.value.splice(0);
  Object.assign(randomAdverbs.value, _.sampleSize(spanishAdverbs, 10));
  await nextTick();
  randomAdverbs.value[0]?.testSpanishField?.focus();
}
function retestAdverbs() {
  formAdverb.value!.reset();
  randomAdverbs.value[0]?.testSpanishField?.focus();
}
async function checkAdverbs() {
  const validation = await formAdverb.value!.validate();
  if (validation.valid) {
    snackBar.value = true;
  }
}
// ----------------------Adverb-----------------------

// -------------------Preposition---------------------
const formPreposition = ref<VForm | null>(null);
type TestSpanishPreposition = SpanishPreposition & {
  testSpanish?: string,
  testSpanishField?: VTextField,
}
const randomPrepositions = ref<TestSpanishPreposition[]>([]);
async function pickPrepositions() {
  retestPrepositions();
  randomPrepositions.value.splice(0);
  Object.assign(randomPrepositions.value, _.sampleSize(spanishPrepositions, 10));
  await nextTick();
  randomPrepositions.value[0]?.testSpanishField?.focus();
}
function retestPrepositions() {
  formPreposition.value!.reset();
  randomPrepositions.value[0]?.testSpanishField?.focus();
}
async function checkPrepositions() {
  const validation = await formPreposition.value!.validate();
  if (validation.valid) {
    snackBar.value = true;
  }
}
// -------------------Preposition---------------------

</script>
