<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { usePasswordGeneratorStore } from '@/stores/passwordGeneratorStore'
import BasicCard from '@/components/common/card/BasicCard.vue'
import BasicIconBox from '@/components/common/icon/BasicIconBox.vue'
import BasicIcon from '@/components/common/icon/BasicIcon.vue'
import BasicBadge from '@/components/common/badge/BasicBadge.vue'
import BasicButton from '@/components/common/button/BasicButton.vue'
import BasicIconButton from '@/components/common/button/BasicIconButton.vue'
import LabelAndTextCard from '@/components/common/card/LabelAndTextCard.vue'

const MAX_VISIBLE_COLLAPSED = 3

const passwordGeneratorStore = usePasswordGeneratorStore()
const { history } = storeToRefs(passwordGeneratorStore)

const isExpanded = ref(false)

const recentHistory = computed(() => history.value.slice(0, MAX_VISIBLE_COLLAPSED))
const olderHistory = computed(() => history.value.slice(MAX_VISIBLE_COLLAPSED))
const hasMore = computed(() => olderHistory.value.length > 0)

const handleClearHistory = () => {
  passwordGeneratorStore.clearHistory()
  isExpanded.value = false
}
</script>

<template>
  <basic-card max-width="600px">
    <div class="row items-center justify-between q-mb-md">
      <div class="row items-center q-gutter-sm no-wrap">
        <basic-icon-box size="sm" variant="soft">
          <basic-icon name="history" size="18px" color="secondary" />
        </basic-icon-box>
        <div>
          <div class="row items-center q-gutter-xs">
            <span class="card-title">Verlauf</span>
            <basic-badge
              v-if="history.length > 0"
              :label="`${history.length}`"
              color="primary"
            />
          </div>
          <div class="card-subtitle">
            Zuletzt generierte Passwörter
          </div>
        </div>
      </div>

      <basic-icon-button
        v-if="history.length > 0"
        icon="delete_sweep"
        tooltip="Verlauf leeren"
        @click="handleClearHistory"
      />
    </div>

    <div v-if="history.length === 0" class="empty-state-text q-py-md">
      Noch keine Passwörter im Verlauf vorhanden.
    </div>

    <div v-else class="column q-gutter-y-sm">
      <label-and-text-card
        v-for="(item, index) in recentHistory"
        :key="`recent-${index}-${item}`"
        :label="`#${index + 1} · ${item.length} Zeichen`"
        :text="item"
        tooltip="Passwort kopieren"
      />

      <q-slide-transition>
        <div v-show="isExpanded" class="column q-gutter-y-sm">
          <label-and-text-card
            v-for="(item, index) in olderHistory"
            :key="`older-${index + MAX_VISIBLE_COLLAPSED}-${item}`"
            :label="`#${index + MAX_VISIBLE_COLLAPSED + 1} · ${item.length} Zeichen`"
            :text="item"
            tooltip="Passwort kopieren"
          />
        </div>
      </q-slide-transition>

      <div v-if="hasMore" class="q-pt-xs">
        <basic-button
          variant="ghost"
          size="sm"
          type="button"
          :label="isExpanded ? 'Weniger anzeigen' : `Mehr anzeigen (${olderHistory.length} weitere)`"
          :icon-right="isExpanded ? 'expand_less' : 'expand_more'"
          @click="isExpanded = !isExpanded"
        />
      </div>
    </div>
  </basic-card>
</template>
