<template>
  <v-form class="w-full h-[865px] mx-5 flex items-center" validate-on="submit" ref="formVerb">
    <div class="mx-auto w-[70%]">
      <v-carousel :continuous="false" hide-delimiters v-model="page" height="100%">
        <template #next="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$next"></v-btn>
        </template>
        <template #prev="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$prev"></v-btn>
        </template>
        <v-carousel-item v-for="item, index in randomVerbs" :key="item.id">
          <div>
            <div class="absolute right-4 top-0">
              <v-dialog width="50%">
                <template #activator="{ props }">
                  <v-btn :color="colors.main" v-bind="props" icon="mdi-plus" title="Add New Word"></v-btn>
                </template>
                <template #default="{ isActive }">
                  <v-card>
                    <v-card-title class="bg-[#248A3D] text-white">Add New Word</v-card-title>
                    <div class="flex flex-wrap gap-5 justify-center mt-5">
                      <div class="w-[40%]">
                        <spanish-text-field v-model="newVerb.english">
                          <template #prepend>
                            <div class="w-20">English</div>
                          </template>
                        </spanish-text-field>
                      </div>
                      <div v-for="value in testAnsPairs" class="w-[40%]">
                        <spanish-text-field v-model="newVerb[value]">
                          <template #prepend>
                            <div class="w-20">{{ value }}</div>
                          </template>
                        </spanish-text-field>
                      </div>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="addNewVerb(); isActive.value = false">Confirm</v-btn>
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
                    <v-card-title class="bg-[#248A3D] text-white">Modify Verb</v-card-title>
                    <div class="flex flex-wrap gap-5 justify-center mt-5">
                      <div v-for="value in testAnsPairs" class="w-[40%]">
                        <spanish-text-field v-model="item[value]">
                          <template #prepend>
                            <div class="w-20">{{ value }}</div>
                          </template>
                        </spanish-text-field>
                      </div>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="modifyVerb(item); isActive.value = false">Confirm</v-btn>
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
                        <div class="leading-10">Search Verb</div>
                        <v-btn variant="text" icon="mdi-close" @click="isActive.value = false" size="40"></v-btn>
                      </div>
                    </v-card-title>
                    <div class="mx-auto w-[70%] mt-4">
                      <v-autocomplete placeholder="Search Verb" :items="allVerbs" item-title="infinity">
                        <template v-slot:item="{ item }">
                          <v-list-item>
                            <template v-slot:title>
                              <div>
                                <span><strong>{{ item.raw.infinity }},&nbsp;</strong></span>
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
            <div class="absolute left-4 top-0">
              <v-checkbox label="lazy" v-model="lazy" :color="colors.main"></v-checkbox>
            </div>
            <div class="text-2xl font-bold mx-auto w-[70%] flex justify-center mb-10">{{ item.english }}</div>
            <div class="flex flex-wrap gap-x-10 gap-y-5 justify-center">
              <div class="w-[40%]" v-for="(value, key) in testAnsPairs" :key="key">
                <spanish-text-field v-model="item[key]"
                  :ref="el => value === 'infinity' ? item.testSpanishField = el as VTextField : undefined"
                  :rules="(index === page && !lazy) || (index === page && lazy && key === 'testInfinity') ? [compareAnswer(item[key], item[value])] : []">
                  <template #prepend>
                    <div class="w-20">{{ value }}</div>
                  </template>
                </spanish-text-field>
              </div>
            </div>

            <div class="flex gap-2 justify-center mx-auto w-[70%]">
              <v-btn :color="colors.main" @click="pickVerbs">Pick</v-btn>
              <v-btn :color="colors.main" @click="checkVerbs(item)">Check</v-btn>
              <v-btn :color="colors.main" @click="retestVerbs">Re-test</v-btn>
            </div>
          </div>
        </v-carousel-item>
      </v-carousel>
    </div>
  </v-form>
</template>
<script setup lang="ts">
import { SpanishVerbApi } from '@/api/req';
import colors from '@/constants/color';
import type { SpanishVerb, TestSpanishVerb } from '@/constants/spanish/verb';
import { compareAnswer } from '@/utilities/rule';
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import { VForm, VTextField } from 'vuetify/components';
import { testAnsPairs } from '@/constants/spanish/verb';
import type { Common } from '@/constants/common';
import SpanishTextField from './SpanishTextField.vue';
import { promptMessage } from '@/utilities/prompt';
onMounted(async () => {
  allVerbs.value = (await SpanishVerbApi.getSpanishVerbs()).sort((a, b) => a.infinity.localeCompare(b.infinity));
  await pickVerbs();
  document.addEventListener('keydown', handleKeyDown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown);
})
// -------------- event --------------------
async function handleKeyDown(e: KeyboardEvent) {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    await checkVerbs(randomVerbs.value[page.value]!);
  }
  if (e.altKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    await pickVerbs();
  }
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    retestVerbs();
  }
  if (e.altKey && e.key.toLowerCase() === 'l') {
    e.preventDefault();
    lazy.value = !lazy.value;
  }
}
// -------------- end event ----------------

// --------------- fields ------------------------
const page = defineModel<number>('page', { required: true });
const randomVerbs = ref<TestSpanishVerb[]>([]);
const formVerb = ref<VForm | null>(null);
const allVerbs = ref<(SpanishVerb & Common)[]>([]);
// --------------- end fields --------------------
// ------------- function --------------
const emits = defineEmits(['passedSign']);
function passedSign() {
  emits('passedSign');
}
const lazy = ref(false);
const verbValidated = ref(true);
async function checkVerbs(item: TestSpanishVerb) {
  try {
    const validation = (await formVerb.value!.validate()).valid;
    if (validation) {
      passedSign();
      page.value = (page.value + 1) % randomVerbs.value.length;
      await nextTick();
      randomVerbs.value[page.value]?.testSpanishField?.focus();
      if (verbValidated.value) {
        item.wrongTimes > 0 ? item.wrongTimes-- : item.wrongTimes = 0;
      }
      verbValidated.value = true;
    } else {
      verbValidated.value = false;
      item.wrongTimes++;
    }
    const { testInfinity, testHave, testIng, testPast1, testPast1s, testPast3, testPast3s, testPresent1, testPresent1s, testPresent3, testPresent3s, testSpanishField, ...rest } = item;
    await SpanishVerbApi.putSpanishVerb(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to save the verb.\n${error}`,
      color: 'error'
    })
  }
}

function retestVerbs() {
  formVerb.value!.reset();
  randomVerbs.value[page.value]?.testSpanishField?.focus();
}

async function pickVerbs() {
  try {
    // retestAdjectives();
    randomVerbs.value.splice(0);
    page.value = 0;
    const verbs = await SpanishVerbApi.getRandomSpanishVerb();
    Object.assign(randomVerbs.value, verbs);
    await nextTick();
    randomVerbs.value[0]?.testSpanishField?.focus();
  } catch (error) {
    promptMessage({
      message: `Failed to pick verbs.\n${error}`,
      color: 'error'
    })
  }
}
// --------------end function --------------
// ---------------- add new noun ---------------------
const newVerb = ref<SpanishVerb & Common>({ id: 0, english: '', infinity: '', wrongTimes: 5 });
async function addNewVerb() {
  try {
    await SpanishVerbApi.postSpanishVerb(newVerb.value);
    newVerb.value.id = 0;
    newVerb.value.english = '';
    newVerb.value.infinity = '';
  } catch (error) {
    promptMessage({
      message: `Failed to add a new verb.\n${error}`,
      color: 'error',
    })
  }
}
// --------------- end add new noun -------------------

// --------------- modify noun ----------------------
async function modifyVerb(item: TestSpanishVerb) {
  try {
    const { testInfinity, testHave, testIng, testPast1, testPast1s, testPast3, testPast3s, testPresent1, testPresent1s, testPresent3, testPresent3s, testSpanishField, ...rest } = item;
    await SpanishVerbApi.putSpanishVerb(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to modify the verb.\n${error}`,
      color: 'error'
    })
  }
}
// ---------------- end modify noun ---------------
</script>
