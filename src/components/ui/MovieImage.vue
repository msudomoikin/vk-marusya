<template>
  <img
    v-if="src"
    :src="src"
    :alt="alt"
    class="movie-image"
    :class="imageClass"
    @error="handleError"
    :width="width"
    :height="height"
  />
  <div v-else class="movie-image__fallback" :class="imageClass">
    <IconComponent
      icon="film"
      class="movie-image__fallback-icon"
      :style="{
        width: `${fallbackIconSize}px`,
        height: `${fallbackIconSize}px`,
      }"
    />
    <span v-if="showFallbackText" class="movie-image__fallback-text">
      {{ fallbackText }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import IconComponent from "./IconComponent.vue";

interface Props {
  src?: string;
  alt: string;
  imageClass?: string;
  width?: number | string;
  height?: number | string;
  fallbackText?: string;
  showFallbackText?: boolean;
  fallbackIconSize?: number;
}

const props = withDefaults(defineProps<Props>(), {
  src: "",
  imageClass: "",
  fallbackText: "Изображение недоступно",
  showFallbackText: true,
  fallbackIconSize: 48,
});

const hasError = ref(false);

const handleError = () => {
  hasError.value = true;
};
</script>

<style lang="scss" scoped>
.movie-image {
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &--error {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
  }

  &__fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 20px;
    color: rgba(255, 255, 255, 0.5);
    text-align: center;
    outline: 1px solid;
    backdrop-filter: blur(9px);
  }

  &__fallback-icon {
    opacity: 0.5;
  }

  &__fallback-text {
    font-size: 14px;
    font-weight: 400;
    line-height: 1.4;
  }
}
</style>
