<script setup lang="ts">
import BasicDivider from "@/components/common/divider/BasicDivider.vue"
import BasicCard from "@/components/common/card/BasicCard.vue"
import {useRouter} from "vue-router";
import {useUserStore} from "@/stores/userStore";
import {storeToRefs} from "pinia";
import BasicIcon from "@/components/common/icon/BasicIcon.vue";
import BasicIconBox from "@/components/common/icon/BasicIconBox.vue";
import BasicButton from "@/components/common/button/BasicButton.vue";

const router = useRouter()

const userStore = useUserStore()
const { isPremium } = storeToRefs(userStore)

const goToPremium = () => {
  router.push('/premium')
}
</script>

<template>
  <basic-card max-width="100%">
    <div class="card-title q-mb-sm">Mitgliedschaft & Plan</div>
    <div class="card-subtitle q-mb-md">Verwalte dein Abonnement und erweiterte Sicherheits-Features</div>

    <basic-divider label="Premium-Status" class="q-mb-md" />

    <div class="default-content-box q-pa-md q-mb-md">
      <div class="row items-center justify-between q-col-gutter-md">
        <div class="row items-center q-gutter-md col-12 col-sm-8 no-wrap">
          <basic-icon-box size="md" variant="gradient">
            <basic-icon name="workspace_premium" size="24px" color="white" />
          </basic-icon-box>
          <div>
            <div class="card-title">
              {{ isPremium ? 'Premium-Mitgliedschaft aktiv' : 'VaultGuard Premium' }}
            </div>
            <div class="card-subtitle q-mt-xs">
              {{
                isPremium
                  ? 'Dein Premium-Zugang ist aktiviert. Du genießt unbegrenzten Tresor-Speicher und alle Pro-Features.'
                  : 'Schalte unbegrenzte Passwörter, sichere Backups und Prioritäts-Funktionen frei.'
              }}
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-4 text-right">
          <basic-button
            label="Premium aktivieren"
            icon="workspace_premium"
            variant="primary"
            type="button"
            @click="goToPremium"
          />
        </div>
      </div>
    </div>
  </basic-card>
</template>

<style scoped lang="scss">

</style>
