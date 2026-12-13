<script setup lang="ts">
defineProps<{
  attributes: Record<string, string | boolean>
  sections: Array<{
    tag: string
    attributes: Record<string, string | boolean>
    markup: string
    galleryType: 'featured' | 'projects' | null
  }>
}>()
</script>

<template>
  <main v-bind="attributes">
    <template v-for="(section, index) in sections" :key="index">
      <ProjectGallery v-if="section.galleryType" :section="section" :gallery-type="section.galleryType" />
      <StaticSection v-else :section="section" />
    </template>
  </main>
</template>