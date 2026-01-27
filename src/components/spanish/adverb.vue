<template>
  <v-form class="w-full h-[800px] mx-5 flex items-center" validate-on="submit" ref="formAdv">
    <div class="mx-auto w-[70%]">
      <v-carousel :continuous="false" hide-delimiters v-model="page">
        <template #next="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$next"></v-btn>
        </template>
        <template #prev="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$prev"></v-btn>
        </template>
        <v-carousel-item v-for="item, index in randomAdvs" :key="item.id">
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
                        @click="addNewAdv(); isActive.value = false">Confirm</v-btn>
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
                    <v-card-title class="bg-[#248A3D] text-white">Modify Adverb</v-card-title>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.english">
                        <template #prepend>
                          <div class="w-20">English</div>
                        </template>
                      </spanish-text-field>>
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
                        @click="modifyAdv(item); isActive.value = false">Confirm</v-btn>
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
                        <div class="leading-10">Search Adverb</div>
                        <v-btn variant="text" icon="mdi-close" @click="isActive.value = false" size="40"></v-btn>
                      </div>
                    </v-card-title>
                    <div class="mx-auto w-[70%] mt-4">
                      <v-autocomplete placeholder="Search Adverb" :items="allAdvs" item-title="spanish">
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
              <v-btn :color="colors.main" @click="pickAdvs">Pick</v-btn>
              <v-btn :color="colors.main" @click="checkAdvs(item)">Check</v-btn>
              <v-btn :color="colors.main" @click="retestAdvs">Re-test</v-btn>
            </div>
          </div>
        </v-carousel-item>
      </v-carousel>
    </div>
  </v-form>
</template>
<script setup lang="ts">
import { SpanishAdverbApi } from '@/api/req';
import colors from '@/constants/color';
import type { SpanishAdverbData, TestSpanishAdverb } from '@/constants/spanish/adverb';
import { compareAnswer } from '@/utilities/rule';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { VForm, VTextField } from 'vuetify/components';
import SpanishTextField from './SpanishTextField.vue';
import { promptMessage } from '@/utilities/prompt';
onMounted(async () => {
  await pickAdvs();
  allAdvs.value = (await SpanishAdverbApi.getSpanishAdvs())!.sort((a, b) => a.spanish.localeCompare(b.spanish));
  document.addEventListener('keydown', handleKeyDown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown);
})
// -------------- event --------------------
async function handleKeyDown(e: KeyboardEvent) {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    await checkAdvs(randomAdvs.value[page.value]!);
  }
  if (e.altKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    await pickAdvs();
  }
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    retestAdvs();
  }
}
// -------------- end event ----------------

// --------------- fields ------------------------
const page = defineModel<number>('page', { required: true });
const randomAdvs = ref<TestSpanishAdverb[]>([]);
const formAdv = ref<VForm | null>(null);
const allAdvs = ref<SpanishAdverbData[]>([]);
// --------------- end fields --------------------

// ------------- function --------------
const emits = defineEmits(['passedSign']);
function passedSign() {
  emits('passedSign');
}
const advValidated = ref(true);
async function checkAdvs(item: TestSpanishAdverb) {
  try {
    const validation = await formAdv.value!.validate();
    if (validation.valid) {
      passedSign();
      page.value = (page.value + 1) % randomAdvs.value.length;
      await nextTick();
      randomAdvs.value[page.value]?.testSpanishField?.focus();
      if (advValidated.value) {
        item.wrongTimes > 0 ? item.wrongTimes-- : item.wrongTimes = 0;
      }
      advValidated.value = true;
    } else {
      advValidated.value = false;
      item.wrongTimes++;
    }
    const { testSpanish, testSpanishField, ...rest } = item;
    await SpanishAdverbApi.putSpanishAdverb(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to save the adverb.\n${error}`,
      color: 'error',
    })
  }
}
function retestAdvs() {
  formAdv.value!.reset();
  randomAdvs.value[page.value]?.testSpanishField?.focus();
}
async function pickAdvs() {
  try {
    // formNoun.value!.reset();
    randomAdvs.value.splice(0);
    page.value = 0;
    const nouns = await SpanishAdverbApi.getRandomSpanishAdv();
    Object.assign(randomAdvs.value, nouns);
    await nextTick();
    randomAdvs.value[0]?.testSpanishField?.focus();
  } catch (error) {
    promptMessage({
      message: `Failed to pick adverbs.\n${error}`,
      color: 'error'
    })
  }
}
// --------------end function --------------
// ---------------- add new adv ---------------------
const newAdv = ref<SpanishAdverbData>({ id: 0, english: '', spanish: '', wrongTimes: 5 });
async function addNewAdv() {
  try {
    await SpanishAdverbApi.postSpanishAdverb(newAdv.value);
    newAdv.value.id = 0;
    newAdv.value.english = '';
    newAdv.value.spanish = '';
  } catch (error) {
    promptMessage({
      message: `Failed to add a new adverb,\n${error}`,
      color: 'error'
    })
  }
}
// --------------- end add new adv -------------------

// --------------- modify adv ----------------------
async function modifyAdv(item: TestSpanishAdverb) {
  try {
    const { testSpanish, testSpanishField, ...rest } = item;
    await SpanishAdverbApi.putSpanishAdverb(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to  modify the adverb.\n${error}`,
      color: 'error'
    })
  }
}
// ---------------- end modify adv ---------------
</script>
