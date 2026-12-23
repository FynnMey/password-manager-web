<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { copyToClipboard } from 'quasar'
import { usePasswordGeneratorStore } from '@/stores/passwordGeneratorStore'
import { useNotificationAdapter } from '@/composabiles/adapter/notification/useNotificationAdapter'
import BasicIconButton from '@/components/common/button/BasicIconButton.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'

const passwordGeneratorStore = usePasswordGeneratorStore()
const { currentPassword, length, options } = storeToRefs(passwordGeneratorStore)
const notify = useNotificationAdapter()

const copyPassword = async () => {
  if (!currentPassword.value) return
  try {
    await copyToClipboard(currentPassword.value)
    notify.success('Passwort kopiert')
  } catch {
    try {
      await navigator.clipboard.writeText(currentPassword.value)
      notify.success('Passwort kopiert')
    } catch {
      notify.error('Passwort konnte nicht kopiert werden')
    }
  }
}
</script>

<template>
  <div class="password-preview default-content-box q-pa-md">
    <div class="row items-center justify-between q-mb-sm">
      <div class="result-label-text q-mb-none">
        <basic-icon name="vpn_key" size="14px" color="secondary" />
        <span>Generiertes Passwort</span>
      </div>
    </div>

    <div class="row items-center justify-between no-wrap q-gutter-sm">
      <div
        class="password-preview__value mono col"
        :class="{ 'text-muted': !currentPassword }"
      >
        {{ currentPassword || 'Keine Zeichenart ausgewählt' }}
      </div>

      <div class="row items-center q-gutter-xs no-wrap">
        <basic-icon-button
          icon="refresh"
          tooltip="Neu generieren"
          @click="passwordGeneratorStore.generatePassword()"
        />
        <basic-icon-button
          icon="content_copy"
          color="secondary"
          tooltip="Passwort kopieren"
          :disable="!currentPassword"
          @click="copyPassword"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.password-preview {
  border: 1px solid rgba($primary, 0.25);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: rgba($primary, 0.45);
    box-shadow: 0 0 20px rgba($primary, 0.1);
  }

  &__value {
    font-size: 18px;
    font-weight: 600;
    color: $text-primary;
    letter-spacing: 0.04em;
    user-select: all;
    line-height: 1.5;
  }
}
</style>
