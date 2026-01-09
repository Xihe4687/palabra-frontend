<!-- <template>
  <v-text-field v-bind="$props">
    <template v-for="(item, key, index) in $slots" :key="index" v-slot:[key]>
      <slot :name="key"></slot>
    </template>
  </v-text-field>
</template> -->
<script lang="ts">
import { defineComponent, h, ref } from 'vue';
import { VTextField } from 'vuetify/components';

const SpanishTextField = defineComponent({
  name: 'SpanishTextField',
  extends: VTextField,
  props: {
    variant: {
      default: 'solo',
    },
    density: {
      default: 'compact'
    },
    bgColor: {
      default: '#F0F8FF'
    },
    autocomplete: {
      default: 'off'
    }
  },
  setup: (props, ctx) => {
    const textFieldRef = ref();
    ctx.expose({
      // methods
      focus: () => textFieldRef.value?.focus(),
      blur: () => textFieldRef.value?.blur(),
      resetValidation: () => textFieldRef.value?.resetValidation(),
      validate: () => textFieldRef.value?.validate(),
      reset: () => textFieldRef.value?.reset?.(), select: () => textFieldRef.value?.select?.(),

      // fields
      get isFocused() { return textFieldRef.value?.isFocused },
      get isDirty() { return textFieldRef.value?.isDirty },
      get errorMessages() { return textFieldRef.value?.errorMessages },
      get valid() { return textFieldRef.value?.valid },
      get value() { return textFieldRef.value?.modelValue }
    })
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === "A") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'á');
      }
      if (e.shiftKey && e.key === "a") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'Á');
      }
      if (e.shiftKey && e.key === "E") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'é');
      }
      if (e.shiftKey && e.key === "e") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'É');
      }
      if (e.shiftKey && e.key === "I") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'í');
      }
      if (e.shiftKey && e.key === "i") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'Í');
      }
      if (e.shiftKey && e.key === "O") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'ó');
      }
      if (e.shiftKey && e.key === "o") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'Ó');
      }
      if (e.shiftKey && e.key === "U") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'ú');
      }
      if (e.shiftKey && e.key === "u") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'Ú');
      }
      if (e.shiftKey && e.key === "N") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'ñ');
      }
      if (e.shiftKey && e.key === "n") {
        e.preventDefault();
        ctx.emit('update:modelValue', (props.modelValue ?? '') + 'Ñ');
      }
    }
    return () => h(
      VTextField,
      {
        ref: textFieldRef,
        ...props,
        'onUpdate:modelValue': (val: string) => ctx.emit('update:modelValue', val),
        onKeydown: handleKeyDown,
        ...ctx.attrs,
      },
      ctx.slots,
    )
    // return {
    //   handleKeyDown
    // }
  },
}) as typeof VTextField;
export default SpanishTextField;
</script>
