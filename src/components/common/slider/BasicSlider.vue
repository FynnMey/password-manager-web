<script setup lang="ts">
import BasicIcon from '@/components/common/icon/BasicIcon.vue'
import BasicBadge from '@/components/common/badge/BasicBadge.vue'

const model = defineModel<number>({ required: true })

withDefaults(
  defineProps<{
    label?: string
    icon?: string
    min?: number
    max?: number
    step?: number
    valueSuffix?: string
    disable?: boolean
  }>(),
  {
    min: 1,
    max: 100,
    step: 1,
    valueSuffix: '',
    disable: false,
  }
)

defineEmits<{
  change: [value: number]
}>()
</script>

<template>
  <div :class="['basic-slider', { 'basic-slider--disabled': disable }]">
    <div class="row items-center justify-between q-mb-sm">
      <div class="row items-center q-gutter-xs no-wrap">
        <basic-icon v-if="icon" :name="icon" size="16px" color="secondary" />
        <span v-if="label" class="basic-slider__label">{{ label }}</span>
      </div>
      <basic-badge
        color="primary"
        :label="valueSuffix ? `${model} ${valueSuffix}` : `${model}`"
      />
    </div>

    <q-slider
      v-model="model"
      :min="min"
      :max="max"
      :step="step"
      :disable="disable"
      color="primary"
      thumb-color="secondary"
      track-color="grey-9"
      dark
      @change="(val: number) => $emit('change', val)"
    />

    <div class="row items-center justify-between basic-slider__bounds">
      <span>{{ min }}</span>
      <span>{{ max }}</span>
    </div>

    <slot />
  </div>
</template>

<style scoped lang="scss">
.basic-slider {
  border-radius: 12px;
  background: rgba(26, 29, 39, 0.8);
  border: 1px solid $border;
  padding: 14px 16px;
  transition: border-color 0.2s ease;

  &:hover:not(.basic-slider--disabled) {
    border-color: rgba($primary, 0.4);
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &__label {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
  }

  &__bounds {
    font-size: 11px;
    color: $text-muted;
    margin-top: -4px;
  }
}
</style>
