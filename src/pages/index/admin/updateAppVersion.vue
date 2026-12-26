<script setup lang="ts">
import BasicInput from "@/components/common/input/BasicInput.vue"
import {ref} from "vue"
import BasicButton from "@/components/common/button/BasicButton.vue"
import {Http} from "@/services/http/Http";

const version = ref(import.meta.env.QCLI_App_VERSION)

const http = new Http()
const changeVersion = () => {
  http.post('/api/version/change', {version: version.value})
}
</script>

<template>
Updatet die mobile app version setzen der aktuellen version auf github
  <basic-input v-model="version" label="Version" />

  <basic-button label="Update" @click="changeVersion" />
</template>

<style scoped lang="scss">

</style>
