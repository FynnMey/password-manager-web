<script setup lang="ts">
import BasicInput from "@/components/common/input/BasicInput.vue";
import {reactive, ref} from "vue";
import BasicButton from "@/components/common/button/BasicButton.vue";
import {Http} from "@/services/http/Http";
import {useUserStore} from "@/stores/userStore";
import {useRouter} from "vue-router";

definePage({
  meta: {
    public: true
  }
})

const form = ref({
  firstname: '',
  lastname: '',
  account: '',
  password: '',
})

const http = new Http()
const user = useUserStore()

const router = useRouter()

const submit = async () => {
  const request = await http.post<boolean>('/api/admin/create', {
    name: form.value.firstname,
    lastname: form.value.lastname,
    email: form.value.account,
    password: form.value.password,
    isAdmin: true,
  })

  if (request.success && request.data) {
    await user.login(form.value.account, form.value.password)
    router.push('/')
  }
}
</script>

<template>
  <div>
    <basic-input v-model="form.firstname" label="Vorname" />
    <basic-input v-model="form.lastname" label="Nachname" />
    <basic-input v-model="form.account" label="Accountname" />
    <basic-input v-model="form.password" label="Password" type="password" />

    <basic-button label="Erstellen" icon="add" type="submit" class="q-mt-md" @click="submit" />
  </div>
</template>

<style scoped lang="scss">

</style>
