<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAdminUserStore } from '@/stores/adminUserStore'
import { useUserStore } from '@/stores/userStore'
import { useDate } from '@/composabiles/useDate'
import BasicDialog from '@/components/common/dialog/BasicDialog.vue'
import BasicButton from '@/components/common/button/BasicButton.vue'
import BasicBadge from '@/components/common/badge/BasicBadge.vue'
import BasicDivider from '@/components/common/divider/BasicDivider.vue'
import BasicIconBox from '@/components/common/icon/BasicIconBox.vue'
import LabelAndTextCard from '@/components/common/card/LabelAndTextCard.vue'

const adminUserStore = useAdminUserStore()
const { selectedUser, disablingUserId } = storeToRefs(adminUserStore)

const userStore = useUserStore()
const { id: currentUserId } = storeToRefs(userStore)

const { formatDate } = useDate()

const model = computed({
  get: () => selectedUser.value !== null,
  set: (value: boolean) => {
    if (!value) adminUserStore.selectUser(null)
  },
})

const fullName = computed(() =>
  selectedUser.value ? adminUserStore.getFullName(selectedUser.value) : ''
)

const initials = computed(() =>
  selectedUser.value ? adminUserStore.getUserInitials(selectedUser.value) : ''
)

const hasActivePremium = computed(() =>
  selectedUser.value ? adminUserStore.hasActivePremium(selectedUser.value) : false
)

const isCurrentUser = computed(() =>
  selectedUser.value !== null &&
  currentUserId.value !== null &&
  String(currentUserId.value) === selectedUser.value.id
)

const isDisabling = computed(() =>
  selectedUser.value !== null && disablingUserId.value === selectedUser.value.id
)

const formattedCreatedAt = computed(() =>
  selectedUser.value ? (formatDate(selectedUser.value.createdAt) ?? '–') : '–'
)

const formattedUpdatedAt = computed(() =>
  selectedUser.value ? (formatDate(selectedUser.value.updatedAt) ?? '–') : '–'
)

const premiumStatusText = computed(() => {
  if (!selectedUser.value?.premiumUntil) return 'Kein Premium'
  const formatted = formatDate(selectedUser.value.premiumUntil)
  if (!formatted) return 'Kein Premium'
  return hasActivePremium.value ? `Aktiv bis ${formatted}` : `Abgelaufen (${formatted})`
})
</script>

<template>
  <basic-dialog
    v-model="model"
    max-width="580px"
    padding="q-pa-lg"
  >
    <template v-if="selectedUser" #header>
      <div class="row items-center q-gutter-md no-wrap">
        <basic-icon-box size="md" :variant="selectedUser.isAdmin ? 'gradient' : 'soft'">
          <span class="text-weight-bold text-primary">{{ initials }}</span>
        </basic-icon-box>

        <div class="col overflow-hidden">
          <div class="card-title card-title--lg ellipsis">{{ fullName }}</div>
          <div class="card-subtitle ellipsis">{{ selectedUser.email || 'Keine E-Mail' }}</div>
        </div>
      </div>
    </template>

    <div v-if="selectedUser">
      <div class="row items-center q-gutter-xs q-mb-md">
        <basic-badge
          :label="selectedUser.isDisabled ? 'Deaktiviert' : 'Aktiv'"
          :color="selectedUser.isDisabled ? 'negative' : 'positive'"
          :icon="selectedUser.isDisabled ? 'block' : undefined"
          :dot="!selectedUser.isDisabled"
        />
        <basic-badge
          :label="selectedUser.isAdmin ? 'Administrator' : 'Benutzer'"
          :icon="selectedUser.isAdmin ? 'verified_user' : 'person_outline'"
          :color="selectedUser.isAdmin ? 'primary' : 'grey'"
        />
        <basic-badge
          :label="hasActivePremium ? 'Premium' : 'Kostenlos'"
          :icon="hasActivePremium ? 'workspace_premium' : 'person_outline'"
          :color="hasActivePremium ? 'info' : 'grey'"
        />
        <basic-badge
          v-if="isCurrentUser"
          label="Eigenes Konto"
          icon="account_circle"
          color="info"
        />
      </div>

      <basic-divider label="Persönliche Daten" class="q-my-md" />

      <div class="row q-col-gutter-sm">
        <div class="col-12 col-sm-6">
          <label-and-text-card label="Vorname" :text="selectedUser.name || '–'" />
        </div>
        <div class="col-12 col-sm-6">
          <label-and-text-card label="Nachname" :text="selectedUser.lastName || '–'" />
        </div>
        <div class="col-12">
          <label-and-text-card label="E-Mail" :text="selectedUser.email || '–'" />
        </div>
        <div class="col-12">
          <label-and-text-card label="Benutzer-ID" :text="selectedUser.id" />
        </div>
      </div>

      <basic-divider label="Sicherheit & Abo" class="q-my-md" />

      <div class="row q-col-gutter-sm">
        <div class="col-12 col-sm-6">
          <label-and-text-card label="Premium-Status" :text="premiumStatusText" />
        </div>
        <div class="col-12 col-sm-6">
          <label-and-text-card
            label="Fehlgeschlagene Logins"
            :text="String(selectedUser.failedLoginAttempts)"
          />
        </div>
      </div>

      <basic-divider label="Zeitstempel" class="q-my-md" />

      <div class="row q-col-gutter-sm">
        <div class="col-12 col-sm-6">
          <label-and-text-card label="Erstellt am" :text="formattedCreatedAt" />
        </div>
        <div class="col-12 col-sm-6">
          <label-and-text-card label="Zuletzt aktualisiert" :text="formattedUpdatedAt" />
        </div>
      </div>
    </div>

    <template v-if="selectedUser" #actions>
      <div class="row q-col-gutter-sm">
        <div class="col-12 col-sm-6">
          <basic-button
            label="Schließen"
            variant="ghost"
            type="button"
            size="md"
            @click="model = false"
          />
        </div>
        <div class="col-12 col-sm-6">
          <basic-button
            :label="selectedUser.isDisabled ? 'Bereits deaktiviert' : 'Account deaktivieren'"
            icon="person_off"
            variant="danger"
            type="button"
            size="md"
            :disable="selectedUser.isDisabled || isCurrentUser"
            :loading="isDisabling"
            @click="adminUserStore.requestDisableUser(selectedUser.id)"
          />
        </div>
      </div>
    </template>
  </basic-dialog>
</template>
