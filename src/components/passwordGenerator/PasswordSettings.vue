<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { usePasswordGeneratorStore } from '@/stores/passwordGeneratorStore'
import { PasswordOptions } from '@/types/passwordGenerator/PasswordOptions'
import BasicSlider from '@/components/common/slider/BasicSlider.vue'
import BasicChip from '@/components/common/chip/BasicChip.vue'
import BasicDivider from '@/components/common/divider/BasicDivider.vue'
import CheckboxCard from '@/components/common/checkbox/CheckboxCard.vue'

const passwordGeneratorStore = usePasswordGeneratorStore()
const { length, options } = storeToRefs(passwordGeneratorStore)

const lengthPresets = [12, 16, 24, 32]

const optionItems: Array<{
  key: keyof PasswordOptions
  label: string
  caption: string
  icon: string
}> = [
  {
    key: 'capitalLetters',
    label: 'Großbuchstaben',
    caption: 'A – Z',
    icon: 'title',
  },
  {
    key: 'smallLetters',
    label: 'Kleinbuchstaben',
    caption: 'a – z',
    icon: 'text_fields',
  },
  {
    key: 'numbers',
    label: 'Zahlen',
    caption: '0 – 9',
    icon: 'pin',
  },
  {
    key: 'specialCharacters',
    label: 'Sonderzeichen',
    caption: '!@#$%&*...',
    icon: 'tag',
  },
]

const activeOptionCount = computed(
  () => Object.values(options.value).filter(Boolean).length
)

const isLastActiveOption = (key: keyof PasswordOptions) =>
  options.value[key] && activeOptionCount.value <= 1

const lengthModel = computed({
  get: () => length.value,
  set: (val: number) => {
    passwordGeneratorStore.setLength(val, false)
  },
})

const handleLengthCommit = () => {
  passwordGeneratorStore.commitCurrentToHistory()
}

const selectPreset = (preset: number) => {
  passwordGeneratorStore.setLength(preset, true)
}

const toggleOption = (key: keyof PasswordOptions, value: boolean) => {
  passwordGeneratorStore.setOption(key, value)
}
</script>

<template>
  <div class="column q-gutter-y-md">
    <basic-divider label="Länge" />

    <basic-slider
      v-model="lengthModel"
      label="Passwortlänge"
      icon="straighten"
      :min="6"
      :max="64"
      value-suffix="Zeichen"
      @change="handleLengthCommit"
    >
      <div class="row items-center q-gutter-xs q-pt-sm">
        <span class="text-caption text-muted q-mr-xs">Schnellauswahl:</span>
        <basic-chip
          v-for="preset in lengthPresets"
          :key="preset"
          :label="`${preset}`"
          :active="length === preset"
          @click="selectPreset(preset)"
        />
      </div>
    </basic-slider>

    <basic-divider label="Zeichenarten" />

    <div class="row q-col-gutter-sm">
      <div
        v-for="item in optionItems"
        :key="item.key"
        class="col-12 col-sm-6"
      >
        <checkbox-card
          :model-value="options[item.key]"
          :label="item.label"
          :caption="item.caption"
          :icon="item.icon"
          :disable="isLastActiveOption(item.key)"
          @update:model-value="(val: boolean) => toggleOption(item.key, val)"
        />
      </div>
    </div>
  </div>
</template>
