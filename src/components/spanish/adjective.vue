<template>
  <v-form class="w-full h-[865px] mx-5 flex items-center" validate-on="submit" ref="formAdjective">
    <div class="mx-auto w-[70%]">
      <v-carousel :continuous="false" hide-delimiters v-model="page" height="100%">
        <template #next="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$next"></v-btn>
        </template>
        <template #prev="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$prev"></v-btn>
        </template>
        <v-carousel-item v-for="item, index in randomAdjectives" :key="item.id">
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
                      <spanish-text-field v-model="newAdj.english">
                        <template #prepend>
                          <div class="w-20">English</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdj.spanish">
                        <template #prepend>
                          <div class="w-20">Español</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdj.masculine">
                        <template #prepend>
                          <div class="w-20">Masculine</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdj.masculinePlural">
                        <template #prepend>
                          <div class="w-20">Masculine Plural</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdj.feminine">
                        <template #prepend>
                          <div class="w-20">Feminine</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdj.femininePlural">
                        <template v-slot:prepend>
                          <div class="w-20">femininePlural</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newAdj.irregular">
                        <template v-slot:prepend>
                          <div class="w-20">Irregular</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="addNewAdj(); isActive.value = false">Confirm</v-btn>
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
                    <v-card-title class="bg-[#248A3D] text-white">Modify Adjective</v-card-title>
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
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.masculine">
                        <template #prepend>
                          <div class="w-20">Masculine</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.masculinePlural">
                        <template v-slot:prepend>
                          <div class="w-20">Masculine Plural</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.feminine">
                        <template v-slot:prepend>
                          <div class="w-20">Feminine</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.femininePlural">
                        <template v-slot:prepend>
                          <div class="w-20">Feminine Plural</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.irregular">
                        <template v-slot:prepend>
                          <div class="w-20">Irregular</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="modifyAdj(item); isActive.value = false">Confirm</v-btn>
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
                        <div class="leading-10">Search Adjective</div>
                        <v-btn variant="text" icon="mdi-close" @click="isActive.value = false" size="40"></v-btn>
                      </div>
                    </v-card-title>
                    <div class="mx-auto w-[70%] mt-4">
                      <v-autocomplete placeholder="Search Adjective" :items="allAdjs" item-title="spanish">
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
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testMasculine"
                :rules="index === page ? [compareAnswer(item.testMasculine, item.masculine)] : []">
                <template #prepend>
                  <div class="w-20">Masculine</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testMasculinePlural"
                :rules="index === page ? [compareAnswer(item.testMasculinePlural, item.masculinePlural)] : []">
                <template #prepend>
                  <div class="w-20">Masculine Plural</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testFeminine"
                :rules="index === page ? [compareAnswer(item.testFeminine, item.feminine)] : []">
                <template #prepend>
                  <div class="w-20">Feminine</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testFemininePlural"
                :rules="index === page ? [compareAnswer(item.testFemininePlural, item.femininePlural)] : []">
                <template #prepend>
                  <div class="w-20">Feminine Plural</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testIrregular"
                :rules="index === page ? [compareAnswer(item.testIrregular, item.irregular)] : []">
                <template v-slot:prepend>
                  <div class="w-20">Irregular</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="flex gap-2 justify-center mx-auto w-[70%]">
              <v-btn :color="colors.main" @click="pickAdjectives">Pick</v-btn>
              <v-btn :color="colors.main" @click="checkAdjectives(item)">Check</v-btn>
              <v-btn :color="colors.main" @click="retestAdjectives">Re-test</v-btn>
            </div>
          </div>
        </v-carousel-item>
      </v-carousel>
    </div>
  </v-form>
</template>
<script setup lang="ts">
import { SpanishAdjApi } from '@/api/req';
import colors from '@/constants/color';
import type { SpanishAdjective, TestSpanishAdjective } from '@/constants/spanish/adjective';
import { compareAnswer } from '@/utilities/rule';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { VForm, VTextField } from 'vuetify/components';
import SpanishTextField from './SpanishTextField.vue';
import { promptMessage } from '@/utilities/prompt';
onMounted(async () => {
  await pickAdjectives();
  allAdjs.value = (await SpanishAdjApi.getSpanishAdjs())!.sort((a, b) => a.spanish.localeCompare(b.spanish));
  document.addEventListener('keydown', handleKeyDown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown);
})
// -------------- event --------------------
async function handleKeyDown(e: KeyboardEvent) {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    await checkAdjectives(randomAdjectives.value[page.value]!);
  }
  if (e.altKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    await pickAdjectives();
  }
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    retestAdjectives();
  }
}
// -------------- end event ----------------

// --------------- fields ------------------------
const page = defineModel<number>('page', { required: true });
const randomAdjectives = ref<TestSpanishAdjective[]>([]);
const formAdjective = ref<VForm | null>(null);
const allAdjs = ref<SpanishAdjective[]>([]);
// --------------- end fields --------------------

// ------------- function --------------
const emits = defineEmits(['passedSign']);
function passedSign() {
  emits('passedSign');
}
const adjValidated = ref(true);
async function checkAdjectives(item: TestSpanishAdjective) {
  try {
    const validation = await formAdjective.value!.validate();
    if (validation.valid) {
      passedSign();
      page.value = (page.value + 1) % randomAdjectives.value.length;
      await nextTick();
      randomAdjectives.value[page.value]?.testSpanishField?.focus();
      if (adjValidated.value) {
        item.wrongTimes > 0 ? item.wrongTimes-- : item.wrongTimes = 0;
      }
      adjValidated.value = true;
    } else {
      adjValidated.value = false;
      item.wrongTimes++;
    }
    const { testMasculine, testMasculinePlural, testFeminine, testFemininePlural, testSpanish, testSpanishField, testIrregular, ...rest } = item;
    await SpanishAdjApi.putSpanishAdj(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to save the adjective.\n${error}`,
      color: 'error',
    })
  }
}

function retestAdjectives() {
  formAdjective.value!.reset();
  randomAdjectives.value[page.value]?.testSpanishField?.focus();
}

async function pickAdjectives() {
  try {
    // retestAdjectives();
    randomAdjectives.value.splice(0);
    page.value = 0;
    const adjs = await SpanishAdjApi.getRandomSpanishAdjs();
    Object.assign(randomAdjectives.value, adjs);
    await nextTick();
    randomAdjectives.value[0]?.testSpanishField?.focus();
  } catch (error) {
    promptMessage({
      message: `Failed to pick adjectives.\n${error}`,
      color: 'error',
    })
  }
}
// --------------end function --------------
// ---------------- add new noun ---------------------
const newAdj = ref<SpanishAdjective>({ id: 0, english: '', spanish: '', wrongTimes: 5 });
async function addNewAdj() {
  try {
    await SpanishAdjApi.postSpanishAdj(newAdj.value);
    newAdj.value.id = 0;
    newAdj.value.english = '';
    newAdj.value.spanish = '';
  } catch (error) {
    promptMessage({
      message: `Failed to add a new adjective.\n${error}`,
      color: 'error'
    })
  }
}
// --------------- end add new noun -------------------

// --------------- modify noun ----------------------
async function modifyAdj(item: TestSpanishAdjective) {
  try {
    const { testMasculine, testMasculinePlural, testFeminine, testFemininePlural, testSpanish, testSpanishField, testIrregular, ...rest } = item;
    await SpanishAdjApi.putSpanishAdj(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to modify the adjective.\n${error}`,
      color: 'error',
    })
  }
}
// ---------------- end modify noun ---------------
</script>
