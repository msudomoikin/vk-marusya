<template>
  <RouterLink class="genre-card" :to="`/genres/${genre.slug}`">
    <img
      class="genre-card__image"
      :src="getImgUrl(genre.slug)"
      :alt="`постер жанра &quot;${genre.nameRu}&quot;`"
      width="290"
      height="220"
    />
    <div class="genre-card__title-wrapper">
      <h3 class="genre-card__title">{{ genre.nameRu }}</h3>
    </div>
  </RouterLink>
</template>
<script setup lang="ts">
import { type Genre } from "@/types/genres";

const getImgUrl = (slug: string) =>
  new URL(`../assets/images/genres/${slug}.jpg`, import.meta.url).href;

const props = defineProps<{
  genre: Genre;
}>();
</script>
<style lang="scss" scoped>
.genre-card {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  overflow: hidden;
  border-width: 1px;
  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);
  position: relative;

  &__image {
    min-height: 220px;
    width: 100%;
  }

  &__title-wrapper {
    background-color: $color-black;
    text-align: center;
    padding: 22px 20px 30px;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
  }

  &__title {
    margin: 0;
    text-align: center;
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
  }
}
</style>
