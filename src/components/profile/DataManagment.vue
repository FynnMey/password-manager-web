<script setup lang="ts">
import BasicButton from "@/components/common/button/BasicButton.vue"
import BasicIcon from "@/components/common/icon/BasicIcon.vue"
import BasicDivider from "@/components/common/divider/BasicDivider.vue"
import BasicCard from "@/components/common/card/BasicCard.vue"
import { ref } from "vue"
import {Http} from "@/services/http/Http";
import {useEntry} from "@/composabiles/useEntry";

const filefield = ref<HTMLInputElement | null>(null)

const handleImport = () => {
  filefield.value?.click()
}

const http = new Http()

const { createEntry } = useEntry()

const onFileSelected = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    // import nordpass
    await file.text()
      .then(text => text.split('\n')
        .map(line => {
          const currentFields = line.split(',')
          if (currentFields[22] === "password") {
            createEntry({
              id: '',
              account: currentFields[3] ?? '',
              password: currentFields[4] ?? '',
              name: currentFields[0] ?? '',
              website: currentFields[1] ?? '',
              note: currentFields[5] ?? '',
              createdAt: '',
              editedAt: ''
            })
          }
        }))
  }

  if (target.value) target.value = ''
}

const handleExport = () => {
  // Macht erstmal noch nichts
}
</script>

<template>
  <basic-card max-width="100%">
    <div class="card-title q-mb-sm">Datensicherung & Verwaltung</div>
    <div class="card-subtitle q-mb-md">
      Exportiere deine verschlüsselten Tresordaten oder importiere Passwörter aus anderen Managern
    </div>

    <basic-divider label="Tresor-Transfer" class="q-mb-md" />

    <div class="row q-col-gutter-md">
      <div class="col-12 col-sm-6">
        <basic-button
          label="Import Passwörter"
          icon="file_upload"
          variant="secondary"
          type="button"
          @click="handleImport"
        />
      </div>
      <div class="col-12 col-sm-6">
        <basic-button
          label="Export Passwörter"
          icon="file_download"
          variant="ghost"
          type="button"
          @click="handleExport"
        />
      </div>
    </div>

    <div class="row items-center justify-center q-gutter-xs q-mt-lg">
      <basic-icon name="shield" size="14px" color="positive" />
      <span class="security-label">End-to-End verschlüsselt</span>
    </div>
  </basic-card>

  <input
    type="file"
    ref="filefield"
    accept=".csv"
    style="display: none"
    @change="onFileSelected"
  />
</template>

<style scoped lang="scss">
</style>
