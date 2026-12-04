<script setup lang="ts">
import {Http} from "@/services/http/Http";
import {ref} from "vue";
import BasicInput from "@/components/common/input/BasicInput.vue";
import BasicButton from "@/components/common/button/BasicButton.vue";

const http = new Http()

const form = ref({
  firstname: '',
  lastname: '',
  account: '',
  password: '',
  isAdmin: false,
})

const createUser = async () => {
  http.post('/api/user/create', {
    name: form.value.firstname,
    lastName: form.value.lastname,
    email: form.value.account,
    password: form.value.password,
    isAdmin: form.value.isAdmin,
  })
}
</script>

<template>
  <div>
    <basic-input v-model="form.firstname" label="Vorname" />
    <basic-input v-model="form.lastname" label="Nachname" />
    <basic-input v-model="form.account" label="Accaunt" />
    <basic-input v-model="form.password" label="Password" />
    <q-checkbox v-model="form.isAdmin" label="Admin" />
    <basic-button label="Erstellen" icon="add" type="submit" class="q-mt-md" @click="createUser" />
  </div>
</template>

<style scoped lang="scss">

</style>
