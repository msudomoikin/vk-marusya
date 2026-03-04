<template>
  <RouterLink class="search-result" :to="`/movies/${movie.id}`">
    <div class="search-result__wrapper">
      <MovieImage
        :src="movie.backdropUrl"
        :alt="`${movie.title} cover art`"
        image-class="search-result__image"
        :width="40"
        :height="52"
        :show-fallback-text="false"
        :fallback-icon-size="24"
      />
      <div class="search-result__wrapper-right">
        <MovieStats :movie="movie" size="small"></MovieStats>
        <span class="search-result__title">
          {{ movie.title }}
        </span>
      </div>
    </div>
  </RouterLink>
</template>
<script setup lang="ts">
import MovieStats from "./MovieStats.vue";
import MovieImage from "./ui/MovieImage.vue";
import type { IMovie } from "@/types/movie";
import { RouterLink } from "vue-router";

const props = defineProps<{
  movie: IMovie;
}>();
</script>
<style lang="scss" scoped>
.search-result {
  padding: 20px 8px;
  display: block;
  border-radius: 6px;

  &:hover {
    outline: 1px solid $color-white-50;
  }

  @include vp-767 {
    padding: unset;
    min-width: 220px;
  }

  &__wrapper {
    display: flex;
    gap: 16px;

    @include vp-767 {
      flex-direction: column;
    }
  }

  &__wrapper-right {
    gap: 8px;
    display: flex;
    flex-direction: column;
  }

  &__title {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
  }

  &__image {
    width: 40px;
    height: 52px;

    @include vp-767 {
      width: 158px;
      height: 208px;
    }
  }
}
</style>
