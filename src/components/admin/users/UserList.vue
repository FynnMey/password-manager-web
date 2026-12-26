<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAdminUserStore } from '@/stores/adminUserStore'
import BasicCard from '@/components/common/card/BasicCard.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'
import BasicIconBox from '@/components/common/icon/BasicIconBox.vue'
import BasicErrorBanner from '@/components/common/error/BasicErrorBanner.vue'
import UserListItem from '@/components/admin/users/UserListItem.vue'

const adminUserStore = useAdminUserStore()
const { users, filteredUsers, isLoading, errorMessage } = storeToRefs(adminUserStore)
</script>

<template>
  <div class="col-12 col-md-8">
    <basic-error-banner v-if="errorMessage" :message="errorMessage" class="q-mb-md" />

    <basic-card v-if="isLoading" variant="flat" max-width="100%" padding="q-pa-xl">
      <div class="column items-center justify-center q-gutter-y-md">
        <q-spinner-dots color="primary" size="36px" />
        <div class="empty-state-text">Benutzer werden geladen…</div>
      </div>
    </basic-card>

    <basic-card v-else-if="filteredUsers.length" variant="flat" max-width="100%" padding="q-pa-sm">
      <div class="row items-center justify-between q-px-sm q-pt-xs q-pb-sm">
        <span class="section-label">Benutzerliste</span>
        <span class="text-caption text-muted">
          {{ filteredUsers.length }} von {{ users.length }} angezeigt
        </span>
      </div>

      <div class="column q-gutter-y-sm">
        <user-list-item
          v-for="user in filteredUsers"
          :key="user.id"
          :user="user"
        />
      </div>
    </basic-card>

    <basic-card v-else variant="flat" max-width="100%" padding="q-pa-xl">
      <div class="column items-center justify-center">
        <basic-icon-box size="lg" variant="soft" class="q-mb-md">
          <basic-icon name="group_off" size="32px" color="muted" />
        </basic-icon-box>
        <div class="card-title q-mb-xs">
          {{ users.length > 0 ? 'Keine Treffer gefunden' : 'Noch keine Benutzer vorhanden' }}
        </div>
        <div class="empty-state-text">
          {{
            users.length > 0
              ? 'Passe deine Suchanfrage oder den ausgewählten Filter an.'
              : 'Sobald Benutzer erstellt wurden, werden sie hier aufgelistet.'
          }}
        </div>
      </div>
    </basic-card>
  </div>
</template>
