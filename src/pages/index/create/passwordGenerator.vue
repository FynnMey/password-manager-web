<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { usePasswordGeneratorStore } from '@/stores/passwordGeneratorStore'
import BasicCard from '@/components/common/card/BasicCard.vue'
import BasicIconBox from '@/components/common/icon/BasicIconBox.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'
import PasswordPreview from '@/components/passwordGenerator/PasswordPreview.vue'
import PasswordSettings from '@/components/passwordGenerator/PasswordSettings.vue'
import PasswordHistory from '@/components/passwordGenerator/PasswordHistory.vue'

const passwordGeneratorStore = usePasswordGeneratorStore()
const { currentPassword } = storeToRefs(passwordGeneratorStore)

onMounted(() => {
  if (!currentPassword.value) {
    passwordGeneratorStore.generatePassword()
  }
})
</script>

<template>
  <div class="column items-center q-gutter-y-lg">
    <basic-card max-width="600px">
      <div class="q-mb-lg">
        <basic-icon-box size="md" variant="gradient" class="q-mb-md">
          <basic-icon name="key" size="24px" color="white" />
        </basic-icon-box>
        <div class="card-title card-title--lg">Passwort Generator</div>
      </div>

      <div class="column q-gutter-y-lg">
        <password-preview />
        <password-settings />
      </div>
    </basic-card>

    <password-history />
  </div>
</template>
