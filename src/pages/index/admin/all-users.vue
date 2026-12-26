<script setup lang="ts">
import { onMounted } from 'vue'
import { useAdminUsers } from '@/composabiles/useAdminUsers'
import UserFilterSidebar from '@/components/admin/users/UserFilterSidebar.vue'
import UserList from '@/components/admin/users/UserList.vue'
import UserDetailsDialog from '@/components/admin/users/UserDetailsDialog.vue'
import DisableUserConfirmDialog from '@/components/admin/users/DisableUserConfirmDialog.vue'

const { fetchUsers } = useAdminUsers()

onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div class="default-page">
    <div class="page-header row items-center justify-between">
      <div>
        <div class="page-title">Benutzerverwaltung</div>
        <div class="page-subtitle q-mt-xs">
          Übersicht aller registrierten Konten, Berechtigungen und Sicherheitsstatus
        </div>
      </div>
    </div>

    <div class="row q-col-gutter-lg">
      <user-filter-sidebar />
      <user-list />
    </div>

    <user-details-dialog />
    <disable-user-confirm-dialog />
  </div>
</template>
