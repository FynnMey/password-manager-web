<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAdminUserStore } from '@/stores/adminUserStore'
import { useAdminUsers } from '@/composabiles/useAdminUsers'
import BasicDialog from '@/components/common/dialog/BasicDialog.vue'
import BasicButton from '@/components/common/button/BasicButton.vue'
import BasicErrorBanner from '@/components/common/error/BasicErrorBanner.vue'

const adminUserStore = useAdminUserStore()
const { userPendingDisable, disablingUserId } = storeToRefs(adminUserStore)
const { disableAccount } = useAdminUsers()

const model = computed({
  get: () => userPendingDisable.value !== null,
  set: (value: boolean) => {
    if (!value) adminUserStore.requestDisableUser(null)
  },
})

const fullName = computed(() =>
  userPendingDisable.value ? adminUserStore.getFullName(userPendingDisable.value) : ''
)

const isLoading = computed(() =>
  userPendingDisable.value !== null && disablingUserId.value === userPendingDisable.value.id
)

const handleConfirm = async () => {
  if (!userPendingDisable.value) return
  await disableAccount(userPendingDisable.value.id)
}
</script>

<template>
  <basic-dialog
    v-model="model"
    title="Account deaktivieren"
    subtitle="Diese Aktion sperrt den Zugriff auf das Benutzerkonto."
    icon="person_off"
    max-width="460px"
  >
    <div v-if="userPendingDisable" class="q-gutter-y-md">
      <div class="default-content-box border-subtle q-pa-md">
        <div class="list-item-title">{{ fullName }}</div>
        <div class="list-item-caption q-mt-xs">{{ userPendingDisable.email }}</div>
      </div>

      <basic-error-banner
        message="Möchtest du dieses Benutzerkonto wirklich deaktivieren? Der Benutzer kann sich anschließend nicht mehr anmelden."
      />
    </div>

    <template #actions>
      <div class="row q-col-gutter-sm">
        <div class="col-12 col-sm-6">
          <basic-button
            label="Abbrechen"
            variant="ghost"
            type="button"
            size="md"
            :disable="isLoading"
            @click="model = false"
          />
        </div>
        <div class="col-12 col-sm-6">
          <basic-button
            label="Deaktivieren"
            icon="person_off"
            variant="danger"
            type="button"
            size="md"
            :loading="isLoading"
            @click="handleConfirm"
          />
        </div>
      </div>
    </template>
  </basic-dialog>
</template>
