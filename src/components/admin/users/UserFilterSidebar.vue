<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAdminUserStore } from '@/stores/adminUserStore'
import { useAdminUsers } from '@/composabiles/useAdminUsers'
import { UserFilterType } from '@/types/store/AdminUserStore'
import BasicCard from '@/components/common/card/BasicCard.vue'
import BasicInput from '@/components/common/input/BasicInput.vue'
import BasicButton from '@/components/common/button/BasicButton.vue'
import BasicChip from '@/components/common/chip/BasicChip.vue'
import BasicDivider from '@/components/common/divider/BasicDivider.vue'
import BasicBadge from '@/components/common/badge/BasicBadge.vue'

const adminUserStore = useAdminUserStore()
const { searchQuery, activeFilter, stats, isLoading } = storeToRefs(adminUserStore)
const { fetchUsers } = useAdminUsers()

const filterOptions: Array<{ value: UserFilterType; label: string; icon: string }> = [
  { value: 'all', label: 'Alle', icon: 'groups' },
  { value: 'active', label: 'Aktiv', icon: 'check_circle_outline' },
  { value: 'disabled', label: 'Deaktiviert', icon: 'block' },
  { value: 'admin', label: 'Admins', icon: 'verified_user' },
  { value: 'premium', label: 'Premium', icon: 'workspace_premium' },
]
</script>

<template>
  <div class="col-12 col-md-4">
    <basic-card variant="flat" padding="q-pa-md" max-width="100%">
      <div class="q-mb-md">
        <div class="section-label q-mb-sm">Durchsuchen</div>
        <basic-input
          v-model="searchQuery"
          label="Name, E-Mail oder ID"
          icon="search"
          :required="false"
        />
      </div>

      <div class="q-mb-md">
        <div class="section-label q-mb-sm">Filter</div>
        <div class="row q-gutter-xs">
          <basic-chip
            v-for="option in filterOptions"
            :key="option.value"
            :label="option.label"
            :icon="option.icon"
            :active="activeFilter === option.value"
            size="sm"
            @click="adminUserStore.setFilter(option.value)"
          />
        </div>
      </div>

      <div class="column q-gutter-y-sm q-mb-md">
        <basic-button
          label="Neuer Benutzer"
          icon="person_add"
          to="/create/user"
          type="button"
          size="md"
        />
        <basic-button
          label="Aktualisieren"
          icon="refresh"
          variant="ghost"
          type="button"
          size="sm"
          :loading="isLoading"
          @click="fetchUsers"
        />
      </div>

      <basic-divider label="Übersicht" class="q-my-md" />

      <div class="default-content-box border-subtle q-pa-md q-gutter-y-sm">
        <div class="row items-center justify-between">
          <span class="text-caption text-muted">Gesamt</span>
          <basic-badge :label="String(stats.total)" color="grey" />
        </div>
        <div class="row items-center justify-between">
          <span class="text-caption text-muted">Aktive Konten</span>
          <basic-badge :label="String(stats.active)" color="positive" />
        </div>
        <div class="row items-center justify-between">
          <span class="text-caption text-muted">Deaktiviert</span>
          <basic-badge :label="String(stats.disabled)" color="negative" />
        </div>
        <div class="row items-center justify-between">
          <span class="text-caption text-muted">Premium</span>
          <basic-badge :label="String(stats.premium)" color="info" />
        </div>
        <div class="row items-center justify-between">
          <span class="text-caption text-muted">Administratoren</span>
          <basic-badge :label="String(stats.admins)" color="primary" />
        </div>
      </div>
    </basic-card>
  </div>
</template>
