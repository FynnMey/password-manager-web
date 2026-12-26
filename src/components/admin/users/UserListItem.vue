<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { AdminUser } from '@/types/AdminUser'
import { useAdminUserStore } from '@/stores/adminUserStore'
import { useUserStore } from '@/stores/userStore'
import { useDate } from '@/composabiles/useDate'
import BasicBadge from '@/components/common/badge/BasicBadge.vue'
import BasicIconBox from '@/components/common/icon/BasicIconBox.vue'
import BasicIconButton from '@/components/common/button/BasicIconButton.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'

const props = defineProps<{
  user: AdminUser
}>()

const adminUserStore = useAdminUserStore()
const { disablingUserId } = storeToRefs(adminUserStore)

const userStore = useUserStore()
const { id: currentUserId } = storeToRefs(userStore)

const { formatDate } = useDate()

const fullName = computed(() => adminUserStore.getFullName(props.user))
const initials = computed(() => adminUserStore.getUserInitials(props.user))
const hasActivePremium = computed(() => adminUserStore.hasActivePremium(props.user))
const isCurrentUser = computed(() =>
  currentUserId.value !== null && String(currentUserId.value) === props.user.id
)
const isDisabling = computed(() => disablingUserId.value === props.user.id)

const formattedCreatedAt = computed(() => formatDate(props.user.createdAt) ?? '–')
const formattedPremiumUntil = computed(() =>
  props.user.premiumUntil ? formatDate(props.user.premiumUntil) : null
)
</script>

<template>
  <div
    :class="[
      'user-list-item bg-surface border-subtle rounded-borders q-pa-md cursor-pointer non-selectable',
      { 'user-list-item--disabled': user.isDisabled },
    ]"
    @click="adminUserStore.selectUser(user.id)"
  >
    <div class="row items-center justify-between q-col-gutter-sm no-wrap">
      <div class="row items-center q-gutter-md col overflow-hidden no-wrap">
        <basic-icon-box size="md" :variant="user.isAdmin ? 'gradient' : 'soft'">
          <span class="text-weight-bold text-primary">{{ initials }}</span>
        </basic-icon-box>

        <div class="col overflow-hidden">
          <div class="row items-center q-gutter-xs no-wrap">
            <span class="list-item-title ellipsis">{{ fullName }}</span>
            <basic-badge v-if="isCurrentUser" label="Du" color="info" />
          </div>

          <div class="list-item-caption ellipsis q-mt-xs">
            {{ user.email || 'Keine E-Mail hinterlegt' }}
          </div>
        </div>
      </div>

      <div class="row items-center q-gutter-xs no-wrap" @click.stop>
        <basic-icon-button
          v-if="!user.isDisabled"
          icon="person_off"
          color="negative"
          :disable="isCurrentUser || isDisabling"
          :tooltip="isCurrentUser ? 'Eigenes Konto kann nicht deaktiviert werden' : 'Account deaktivieren'"
          @click="adminUserStore.requestDisableUser(user.id)"
        />
        <basic-icon-button
          icon="chevron_right"
          tooltip="Details anzeigen"
          @click="adminUserStore.selectUser(user.id)"
        />
      </div>
    </div>

    <div class="row items-center q-gutter-xs q-mt-sm">
      <basic-badge
        :label="user.isDisabled ? 'Deaktiviert' : 'Aktiv'"
        :color="user.isDisabled ? 'negative' : 'positive'"
        :icon="user.isDisabled ? 'block' : undefined"
        :dot="!user.isDisabled"
      />

      <basic-badge
        v-if="user.isAdmin"
        label="Admin"
        icon="verified_user"
        color="primary"
      />

      <basic-badge
        v-if="hasActivePremium"
        :label="formattedPremiumUntil ? `Premium bis ${formattedPremiumUntil}` : 'Premium'"
        icon="workspace_premium"
        color="info"
      />
      <basic-badge
        v-else
        label="Kostenlos"
        icon="person_outline"
        color="grey"
      />

      <basic-badge
        v-if="user.failedLoginAttempts > 0"
        :label="`${user.failedLoginAttempts} Fehlversuche`"
        icon="gpp_maybe"
        :color="user.failedLoginAttempts >= 3 ? 'negative' : 'warning'"
      />
    </div>

    <div class="row items-center justify-between q-gutter-x-md q-gutter-y-xs q-mt-sm text-caption text-muted">
      <span class="row items-center q-gutter-xs">
        <basic-icon name="schedule" size="13px" color="muted" />
        <span>Erstellt: {{ formattedCreatedAt }}</span>
      </span>
      <span class="mono text-subtle ellipsis">ID: {{ user.id }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.user-list-item {
  border-radius: 14px;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: rgba($primary, 0.35);
    background: rgba($primary, 0.05);
  }

  &--disabled {
    opacity: 0.72;
  }
}
</style>
