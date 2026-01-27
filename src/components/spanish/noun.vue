<template>
  <v-form class="w-full h-[800px] mx-5 flex items-center" validate-on="submit" ref="formNoun">
    <div class="mx-auto w-[70%]">
      <v-carousel :continuous="false" hide-delimiters v-model="page">
        <template #next="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$next"></v-btn>
        </template>
        <template #prev="{ props }">
          <v-btn :color="colors.main" @click="props.onClick" icon="$prev"></v-btn>
        </template>
        <v-carousel-item v-for="item, index in randomNouns" :key="item.id">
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
                      <spanish-text-field v-model="newNoun.english">
                        <template #prepend>
                          <div class="w-20">English</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newNoun.gender">
                        <template #prepend>
                          <div class="w-20">Gender</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newNoun.spanish">
                        <template #prepend>
                          <div class="w-20">Español</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newNoun.plural">
                        <template #prepend>
                          <div class="w-20">Plural</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="newNoun.irregular">
                        <template v-slot:prepend>
                          <div class="w-20">Irregular</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <v-card-actions>
                      <v-btn :color="colors.main" variant="flat"
                        @click="addNewNoun(); isActive.value = false">Confirm</v-btn>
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
                    <v-card-title class="bg-[#248A3D] text-white">Modify Noun</v-card-title>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.english">
                        <template #prepend>
                          <div class="w-20">English</div>
                        </template>
                      </spanish-text-field>
                    </div>
                    <div class="w-[70%] mx-auto my-5">
                      <spanish-text-field v-model="item.gender">
                        <template #prepend>
                          <div class="w-20">Gender</div>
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
                      <spanish-text-field v-model="item.plural">
                        <template #prepend>
                          <div class="w-20">Plural</div>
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
                        @click="modifyNoun(item); isActive.value = false">Confirm</v-btn>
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
                        <div class="leading-10">Search Noun</div>
                        <v-btn variant="text" icon="mdi-close" @click="isActive.value = false" size="40"></v-btn>
                      </div>
                    </v-card-title>
                    <div class="mx-auto w-[70%] mt-4">
                      <v-autocomplete placeholder="Search Noun" :items="allNouns" item-title="spanish">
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
              <spanish-text-field v-model="item.testGender" :ref="el => item.testSpanishField = el as VTextField"
                :rules="index === page ? [compareAnswer(item.testGender, item.gender)] : []">
                <template #prepend>
                  <div class="w-20">Gender</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testSpanish"
                :rules="index === page ? [compareAnswer(item.testSpanish, item.spanish)] : []">
                <template #prepend>
                  <div class="w-20">Español</div>
                </template>
              </spanish-text-field>
            </div>
            <div class="w-[70%] mx-auto my-5">
              <spanish-text-field v-model="item.testPlural"
                :rules="index === page ? [compareAnswer(item.testPlural, item.plural)] : []">
                <template #prepend>
                  <div class="w-20">Plural</div>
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
              <v-btn :color="colors.main" @click="pickNouns">Pick</v-btn>
              <v-btn :color="colors.main" @click="checkNouns(item)">Check</v-btn>
              <v-btn :color="colors.main" @click="retestNouns">Re-test</v-btn>
            </div>
          </div>
        </v-carousel-item>
      </v-carousel>
    </div>
  </v-form>
</template>
<script setup lang="ts">
import { SpanishNounApi } from '@/api/req';
import colors from '@/constants/color';
import type { SpanishNoun, TestSpanishNoun } from '@/constants/spanish/nouns';
import { compareAnswer } from '@/utilities/rule';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { VForm, VTextField } from 'vuetify/components';
import SpanishTextField from './SpanishTextField.vue';
import { promptMessage } from '@/utilities/prompt';
onMounted(async () => {
  await pickNouns();
  allNouns.value = (await SpanishNounApi.getSpanishNouns())!.sort((a, b) => a.spanish.localeCompare(b.spanish));
  document.addEventListener('keydown', handleKeyDown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown);
})
// -------------- event --------------------
async function handleKeyDown(e: KeyboardEvent) {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    await checkNouns(randomNouns.value[page.value]!);
  }
  if (e.altKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    await pickNouns();
  }
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    retestNouns();
  }
}
// -------------- end event ----------------

// --------------- fields ------------------------
const page = defineModel<number>('page', { required: true });
const randomNouns = ref<TestSpanishNoun[]>([]);
const formNoun = ref<VForm | null>(null);
const allNouns = ref<SpanishNoun[]>([]);
// --------------- end fields --------------------

// ------------- function --------------
const emits = defineEmits(['passedSign']);
function passedSign() {
  emits('passedSign');
}
const nounValidated = ref(true);
async function checkNouns(item: TestSpanishNoun) {
  try {
    const validation = await formNoun.value!.validate();
    if (validation.valid) {
      passedSign();
      page.value = (page.value + 1) % randomNouns.value.length;
      await nextTick();
      randomNouns.value[page.value]?.testSpanishField?.focus();
      if (nounValidated.value) {
        item.wrongTimes > 0 ? item.wrongTimes-- : item.wrongTimes = 0;
      }
      nounValidated.value = true;
    } else {
      nounValidated.value = false;
      item.wrongTimes++;
    }
    const { testGender, testSpanish, testSpanishField, testPlural, testIrregular, ...rest } = item;
    await SpanishNounApi.putSpanishNoun(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to save the noun.\n${error}`,
      color: 'error',
    })
  }
}
function retestNouns() {
  formNoun.value!.reset();
  randomNouns.value[page.value]?.testSpanishField?.focus();
}
async function pickNouns() {
  try {
    // formNoun.value!.reset();
    randomNouns.value.splice(0);
    page.value = 0;
    const nouns = await SpanishNounApi.getRandomSpanishNouns();
    Object.assign(randomNouns.value, nouns);
    await nextTick();
    randomNouns.value[0]?.testSpanishField?.focus();
  } catch (error) {
    promptMessage({
      message: `Failed to pick nouns.\n${error}`,
      color: 'error',
    })
  }
}
// --------------end function --------------
// ---------------- add new noun ---------------------
const newNoun = ref<SpanishNoun>({ id: 0, english: '', spanish: '', wrongTimes: 5 });
async function addNewNoun() {
  try {
    await SpanishNounApi.postSpanishNoun(newNoun.value);
    newNoun.value.id = 0;
    newNoun.value.english = '';
    newNoun.value.spanish = '';
    newNoun.value.gender = undefined;
  } catch (error) {
    promptMessage({
      message: `Failed to add a new noun.\n${error}`,
      color: 'error',
    })
  }
}
// --------------- end add new noun -------------------

// --------------- modify noun ----------------------
async function modifyNoun(item: TestSpanishNoun) {
  try {
    const { testSpanish, testGender, testPlural, testIrregular, testSpanishField, ...rest } = item;
    await SpanishNounApi.putSpanishNoun(rest);
  } catch (error) {
    promptMessage({
      message: `Failed to modify the noun.\n${error}`,
      color: 'error',
    })
  }
}
// ---------------- end modify noun ---------------
</script>
