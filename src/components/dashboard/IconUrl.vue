<script setup lang="ts">
import { useIconStore } from "@/stores/iconStore"
import { ref, watch } from "vue"
import BasicIconBox from "@/components/common/icon/BasicIconBox.vue"
import BasicIcon from "@/components/common/icon/BasicIcon.vue"
const props = defineProps<{
  url: string | undefined
  height?: string
  width?: string
  noFullWidth?: boolean
}>()
const image = ref<null | string>(null)
const iconStore = useIconStore()
watch(
  () => props.url,
  (newUrl) => {
    if (!newUrl) {
      image.value = null
      return
    }
    iconStore.getIcon(newUrl).then(icon => {
      if (props.url === newUrl) image.value = icon
    })
  },
  { immediate: true }
)
</script>

<template>
  <div v-if="image" :class="[noFullWidth ? '' : 'full-width', 'full-height q-pa-sm']">
    <q-img :src="image" fit="cover" class="q-pa-sm" :height="height" :width="width" />
  </div>

  <basic-icon-box v-else size="xs" variant="soft">
    <basic-icon name="public" size="16px" />
  </basic-icon-box>
</template>

<style scoped lang="scss">

</style>
