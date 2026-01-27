<template>
  <div>
    <v-snackbar v-for="(item, index) in props.list" :key="index" class="puretext" v-model="item.isActive"
      @input="close(index)" :timeout="item.timeout" :color="item.color" :location="item.location">
      {{ item.message }}

      <template v-slot:actions>
        <v-btn variant="text" @click="close(index)">
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { closePrompt } from '@/utilities/prompt';
import type { PromptParams } from '@/utilities/prompt';
const props = defineProps<{ list: PromptParams[] }>()

function close(index: number) {
  closePrompt(index);
}
</script>

<style scoped>
.puretext {
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: inherit;
  top: 80px;
}
</style>
