<script setup lang="ts">
//https://dev.to/geowrgetudor/dealing-with-svg-icons-in-vue-vite-an9

import { defineAsyncComponent } from "vue";

const props = defineProps({
  icon: {
    type: String,
    required: true,
  },
  opacity: { type: Number, required: false },
});

const icon = defineAsyncComponent(
  () => import(`@/assets/icons/${props.icon}.svg`)
);
</script>

<template>
  <component
    :is="icon"
    :style="{
      opacity: opacity ? opacity : '1',
    }"
  ></component>
</template>
