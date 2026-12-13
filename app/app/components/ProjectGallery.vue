<script setup lang="ts">
import { computed } from 'vue'
import { useNativeMedia } from '~/utils/native-media'

const props = defineProps<{
  section: {
    tag: string
    attributes: Record<string, string | boolean>
    markup: string
  }
  galleryType: 'featured' | 'projects'
}>()

const nativeMarkup = computed(() => {
  if (props.galleryType !== 'projects') return useNativeMedia(props.section.markup)

  return props.section.markup.replace(/<img\b[^>]*data-hook="gallery-item-image-img"[^>]*>/g, (image) =>
    image.replace(/\sloading="lazy"/, ' loading="eager"')
  )
})
</script>

<template>
  <component
    :is="props.section.tag"
    v-bind="props.section.attributes"
    :data-emcel-gallery="props.galleryType"
    v-html="nativeMarkup"
  />
</template>