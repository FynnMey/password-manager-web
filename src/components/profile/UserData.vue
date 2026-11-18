<script setup lang="ts">
import {useUserStore} from "@/stores/userStore";
import {storeToRefs} from "pinia";
import LabelAndTextCard from "@/components/common/card/LabelAndTextCard.vue";
import BasicDivider from "@/components/common/divider/BasicDivider.vue";
import BasicCard from "@/components/common/card/BasicCard.vue";

const userStore = useUserStore()
const { name, lastName, email } = storeToRefs(userStore)
</script>

<template>
  <basic-card max-width="100%">
    <div class="card-title q-mb-sm">Kontoinformationen</div>
    <div class="card-subtitle q-mb-md">Deine hinterlegten persönlichen Profilangaben</div>

    <basic-divider label="Persönliche Daten" class="q-mb-md" />

    <div class="row q-col-gutter-sm">
      <div class="col-12 col-sm-6">
        <label-and-text-card label="Vorname" :text="name || '–'" />
      </div>
      <div class="col-12 col-sm-6">
        <label-and-text-card label="Nachname" :text="lastName || '–'" />
      </div>
      <div class="col-12">
        <label-and-text-card label="Account" :text="email || '–'" />
      </div>
    </div>
  </basic-card>
</template>

<style scoped lang="scss">
</style>
