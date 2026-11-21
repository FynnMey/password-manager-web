<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import BasicCard from '@/components/common/card/BasicCard.vue'
import BasicButton from '@/components/common/button/BasicButton.vue'
import BasicBadge from '@/components/common/badge/BasicBadge.vue'
import BasicDivider from '@/components/common/divider/BasicDivider.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'
import PremiumCard from "@/components/profile/PremiumCard.vue"
import UserData from "@/components/profile/UserData.vue"
import DataManagment from "@/components/profile/DataManagment.vue";

const userStore = useUserStore()
const { name, lastName, email, isPremium, isAdmin, canaryValue } = storeToRefs(userStore)

const fullName = computed(() => {
  const parts = [name.value, lastName.value].filter(Boolean)
  return parts.length > 0 ? parts.join(' ') : 'Benutzer'
})
</script>

<template>
  <div class="default-page">
    <div class="page-header row items-center justify-between">
      <div>
        <div class="page-title">Profil</div>
        <div class="page-subtitle q-mt-xs">
          Verwalte deine Kontoinformationen, Einstellungen und Datensicherungen
        </div>
      </div>
    </div>

    <div class="row q-col-gutter-lg">
      <div class="col-12 col-md-4">
        <basic-card max-width="100%" class="column items-center text-center">
          <div class="card-title card-title--lg">{{ fullName }}</div>
          <div class="card-subtitle q-mt-xs ellipsis full-width">{{ email || 'Keine E-Mail angegeben' }}</div>

          <div class="row items-center justify-center q-gutter-xs q-mt-md">
            <basic-badge
              v-if="isPremium"
              label="Premium"
              icon="workspace_premium"
              color="positive"
              dot
            />
            <basic-badge
              v-else
              label="Kostenlos"
              icon="person_outline"
              color="grey"
            />

            <basic-badge
              v-if="isAdmin"
              label="Admin"
              icon="verified_user"
              color="primary"
            />
          </div>

          <basic-divider class="q-my-lg full-width" />

          <div class="full-width text-left q-gutter-y-sm">
            <div class="section-label q-mb-xs">Sicherheitsstatus</div>

            <div class="row items-center justify-between profile-info-row">
              <span class="text-caption text-muted">Master-Passwort</span>
              <basic-badge
                :label="canaryValue ? 'Eingerichtet' : 'Nicht gesetzt'"
                :color="canaryValue ? 'positive' : 'warning'"
                :icon="canaryValue ? 'check_circle' : 'warning'"
              />
            </div>

            <div class="row items-center justify-between profile-info-row">
              <span class="text-caption text-muted">Verschlüsselung</span>
              <span class="text-caption text-weight-medium text-primary">AES-256 GCM</span>
            </div>

            <div class="row items-center justify-between profile-info-row">
              <span class="text-caption text-muted">Status</span>
              <span class="text-caption text-weight-medium text-positive">Aktiv</span>
            </div>
          </div>
        </basic-card>
      </div>

      <div class="col-12 col-md-8 column q-gutter-y-lg">
        <user-data />

        <premium-card />

        <data-managment />


      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.profile-info-row {
  padding: 6px 0;
  border-bottom: 1px solid rgba($border, 0.4);

  &:last-child {
    border-bottom: none;
  }
}



.security-label {
  color: $text-muted;
  font-size: 12px;
}
</style>
