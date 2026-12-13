<script setup lang="ts">
import { computed } from 'vue'
import { useNativeMedia } from '~/utils/native-media'

const props = defineProps<{
  attributes: Record<string, string | boolean>
  markup: string
}>()

const nativeMarkup = computed(() => useNativeMedia(props.markup))
</script>

<template>
  <footer v-bind="props.attributes" v-html="nativeMarkup" />
</template>