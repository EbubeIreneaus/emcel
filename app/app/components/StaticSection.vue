<script setup lang="ts">
import { computed } from 'vue'
import { useNativeMedia } from '~/utils/native-media'

const props = defineProps<{
  section: {
    tag: string
    attributes: Record<string, string | boolean>
    markup: string
  }
}>()

const markup = computed(() => useNativeMedia(props.section.markup))
</script>

<template>
  <component :is="props.section.tag" v-bind="props.section.attributes" v-html="markup" />
</template>