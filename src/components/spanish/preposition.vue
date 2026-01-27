<template>
  <v-form class="w-full h-[800px] mx-5 flex items-center" validate-on="submit" ref="formPrep">
    <div class="mx-auto w-[70%]">
      <v-carousel :continuous="false" hide-delimiters v-model="page">
        <template #next="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$next"></v-btn>
        </template>
        <template #prev="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$prev"></v-btn>
        </template>
        <v-carousel-item v-for="item, index in randomPreps" :key="item.id">
          <div>
            <div class="absolute right-4 top-0">
              <v-dialog width="50%">
                <template #activator="{ props }">
                  <v-btn :color="colors.main" v-bind="props" icon="mdi-plus" title="Add New Word"></v-btn>
                </template>
                <template #default="{ isActive }">
                  <v-card>
                    <v-card-title class="bg-[#248A3D] text-white">Add New Word</v-card-title>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdv.english">
                        <template #prepend>
                          <div class="w-20">English</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdv.spanish">
                        <template #prepend>
                          <div class="w-20">Español</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="addNewPrep(); isActive.value = false">Confirm</v-btn>
                      <v-btn :color="colors.main" variant="flat" @click="isActive.value = false;">Cancel</v-btn>
                    </v-card-actions>
                  </v-card>
                </template>
              </v-dialog>
              <v-dialog width="50%">
                <template #activator="{ props }">
                  <v-btn :color="colors.main" v-bind="props" icon="mdi-wrench" title="Modify"></v-btn>
                </template>
                <template #default="{ isActive }">
                  <v-card>
                    <v-card-title class="bg-[#248A3D] text-white">Modify Preposition</v-card-title>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.english">
                        <template #prepend>
                          <div class="w-20">English</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.spanish">
                        <template #prepend>
                          <div class="w-20">Español</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="modifyPrep(item); isActive.value = false">Confirm</v-btn>
                      <v-btn :color="colors.main" variant="flat" @click="isActive.value = false;">Cancel</v-btn>
                    </v-card-actions>
                  </v-card>
                </template>
              </v-dialog>
              <v-dialog width="50%">
                <template #activator="{ props }">
                  <v-btn :color="colors.main" v-bind="props" icon="mdi-magnify" title="Search"></v-btn>
                </template>
                <template #default="{ isActive }">
                  <v-card>
                    <v-card-title class="bg-[#248A3D] text-white">
                      <div class="flex justify-between">
                        <div class="leading-10">Search Preposition</div>
                        <v-btn variant="text" icon="mdi-close" @click="isActive.value = false" size="40"></v-btn>
                      </div>
                    </v-card-title>
                    <div class="mx-auto w-[70%] mt-4">
                      <v-autocomplete placeholder="Search Preposition" :items="allPreps" item-title="spanish">
                        <template v-slot:item="{ item }">
                          <v-list-item>
                            <template v-slot:title>
                              <div>
                                <span><strong>{{ item.raw.spanish }},&nbsp;</strong></span>
                                <span>{{ item.raw.english }}</span>
                              </div>
                            </template>
                          </v-list-item>
                        </template>
                      </v-autocomplete>
                    </div>
                  </v-card>
                </template>
              </v-dialog>
            </div>
            <div class="text-2xl font-bold mx-auto w-[70%] flex justify-center mb-10">{{ item.english }}</div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testSpanish" :ref="el => item.testSpanishField = el as VTextField"
                :rules="index === page ? [compareAnswer(item.testSpanish, item.spanish)] : []">
                <template #prepend>
                  <div class="w-20">Español</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="flex gap-2 justify-center mx-auto w-[70%]">
              <v-btn :color="colors.main" @click="pickPreps">Pick</v-btn>
              <v-btn :color="colors.main" @click="checkPreps(item)">Check</v-btn>
              <v-btn :color="colors.main" @click="retestPreps">Re-test</v-btn>
            </div>
          </div>
        </v-carousel-item>
      </v-carousel>
    </div>
  </v-form>
</template>
<script setup lang="ts">
import { SpanishPrepApi } from '@/api/req';
import colors from '@/constants/color';
import type { SpanishPrepositionData, TestSpanishPreposition } from '@/constants/spanish/preposition';
import { compareAnswer } from '@/utilities/rule';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { VForm, VTextField } from 'vuetify/components';
import SpanishTextField from './SpanishTextField.vue';
import { promptMessage } from '@/utilities/prompt';
onMounted(async () => {
  await pickPreps();
  allPreps.value = (await SpanishPrepApi.getSpanishPreps())!.sort((a, b) => a.spanish.localeCompare(b.spanish));
  document.addEventListener('keydown', handleKeyDown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown);
})
// -------------- event --------------------
async function handleKeyDown(e: KeyboardEvent) {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    await checkPreps(randomPreps.value[page.value]!);
  }
  if (e.altKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    await pickPreps();
  }
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    retestPreps();
  }
}
// -------------- end event ----------------

// --------------- fields ------------------------
const page = defineModel<number>('page', { required: true });
const randomPreps = ref<TestSpanishPreposition[]>([]);
const formPrep = ref<VForm | null>(null);
const allPreps = ref<SpanishPrepositionData[]>([]);
// --------------- end fields --------------------

// ------------- function --------------
const emits = defineEmits(['passedSign']);
function passedSign() {
  emits('passedSign');
}
const prepValidated = ref(true);
async function checkPreps(item: TestSpanishPreposition) {
  try {
    const validation = await formPrep.value!.validate();
    if (validation.valid) {
      passedSign();
      page.value = (page.value + 1) % randomPreps.value.length;
      await nextTick();
      randomPreps.value[page.value]?.testSpanishField?.focus();
      if (prepValidated.value) {
        item.wrongTimes > 0 ? item.wrongTimes-- : item.wrongTimes = 0;
      }
      prepValidated.value = true;
    } else {
      prepValidated.value = false;
      item.wrongTimes++;
    }
    const { testSpanish, testSpanishField, ...rest } = item;
    await SpanishPrepApi.putSpanishPrep(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to save the preposition.\n${error}`,
      color: 'error'
    })
  }
}
function retestPreps() {
  formPrep.value!.reset();
  randomPreps.value[page.value]?.testSpanishField?.focus();
}
async function pickPreps() {
  try {
    // formNoun.value!.reset();
    randomPreps.value.splice(0);
    page.value = 0;
    const nouns = await SpanishPrepApi.getRandomSpanishPrep();
    Object.assign(randomPreps.value, nouns);
    await nextTick();
    randomPreps.value[0]?.testSpanishField?.focus();
  } catch (error) {
    promptMessage({
      message: `Failed to pick prepositions.\n${error}`,
      color: 'error',
    })
  }
}
// --------------end function --------------
// ---------------- add new prep ---------------------
const newAdv = ref<SpanishPrepositionData>({ id: 0, english: '', spanish: '', wrongTimes: 5 });
async function addNewPrep() {
  try {
    await SpanishPrepApi.postSpanishPrep(newAdv.value);
    newAdv.value.id = 0;
    newAdv.value.english = '';
    newAdv.value.spanish = '';
    newAdv.value.wrongTimes = 0;
  } catch (error) {
    promptMessage({
      message: `Failed to add a new preposition.\n${error}`,
      color: 'error',
    })
  }
}
// --------------- end add new prep -------------------

// --------------- modify prep ----------------------
async function modifyPrep(item: TestSpanishPreposition) {
  try {
    const { testSpanish, testSpanishField, ...rest } = item;
    await SpanishPrepApi.putSpanishPrep(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to modify the preposition.\n${error}`,
      color: 'error'
    })
  }
}
// ---------------- end modify prep ---------------
</script>
