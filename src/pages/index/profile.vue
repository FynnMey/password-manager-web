<script setup lang="ts">
import PremiumCard from "@/components/profile/PremiumCard.vue"
import UserData from "@/components/profile/UserData.vue"
import DataManagment from "@/components/profile/DataManagment.vue"
import SiteMenu from "@/components/profile/SiteMenu.vue";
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
      <site-menu />

      <div class="col-12 col-md-8 column q-gutter-y-lg">
        <user-data />

        <premium-card />

        <data-managment />


      </div>
    </div>
  </div>
</template>
