<script setup lang="ts">
import { ref } from 'vue'
import BasicCard from '@/components/common/card/BasicCard.vue'
import BasicInput from '@/components/common/input/BasicInput.vue'
import BasicButton from '@/components/common/button/BasicButton.vue'
import BasicIconBox from '@/components/common/icon/BasicIconBox.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'
import BasicDivider from '@/components/common/divider/BasicDivider.vue'
import BasicForm from "@/components/common/form/BasicForm.vue"
import {Http} from "@/services/http/Http"
import {useNotificationAdapter} from "@/composabiles/adapter/notification/useNotificationAdapter";
import {useUserStore} from "@/stores/userStore";
import {storeToRefs} from "pinia";
import {useRouter} from "vue-router";

const key = ref('')
const isLoading = ref(false)

const router = useRouter()

const http = new Http()

const userStore = useUserStore()
const { isPremium } = storeToRefs(userStore)

const { success, error } = useNotificationAdapter()

const handleActivate = async () => {
  await http.post<boolean>('/api/premium/activate', {
    code: key.value
  }).then(result => {
    if (result.success) {
      if (result.data) {
        success('Premium aktiviert')
        isPremium.value = true

        router.push('/profile')
        return
      }
    }

    error("Fehler")
  })
}
</script>

<template>
  <div class="flex flex-center default-page">
    <basic-card max-width="540px" class="premium-card">
      <div class="text-center q-mb-lg">
        <basic-icon-box size="lg" variant="gradient" class="q-mx-auto q-mb-md">
          <basic-icon name="workspace_premium" size="32px" color="white" />
        </basic-icon-box>
        <div class="page-title gradient-text">Premium aktivieren</div>
        <div class="card-subtitle q-mt-xs">
          Schalte alle Vorteile und erweiterten Sicherheitsfunktionen von VaultGuard frei
        </div>
      </div>

      <basic-divider label="Aktivierungscode" class="q-mb-md" />

      <basic-form @submit.prevent="handleActivate" class="flex q-gutter-y-md">
        <div class="key-input-section full-width">
          <basic-input
            v-model="key"
            label="Aktivierungsschlüssel"
            icon="vpn_key"
            :disable="isLoading"
            class="mono-input"
          />
        </div>

        <div class="full-width">
          <basic-button
            label="Premium aktivieren"
            icon="workspace_premium"
            type="submit"
            :loading="isLoading"
            :disable="!key.trim()"
            full-width
          />
        </div>
      </basic-form>

      <div class="q-mt-lg">
        <basic-divider label="Sicherheit" />
        <div class="row items-center justify-center q-mt-md q-gutter-xs">
          <basic-icon name="shield" size="14px" color="positive" />
          <span class="security-label">Sofortige Freischaltung • End-to-End gesichert</span>
        </div>
      </div>
    </basic-card>
  </div>
</template>

<style scoped lang="scss">
.security-label {
  color: $text-muted;
  font-size: 12px;
}
</style>
