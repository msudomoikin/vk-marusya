<template>
  <RouterLink class="movie-card__link" :to="`/movies/${movie.id}`">
    <div class="movie-card">
      <MovieImage
        :src="movie.posterUrl"
        :alt="`постер &quot;${movie.title}&quot;`"
        image-class="movie-card__image"
        :show-fallback-text="false"
      />
    </div>
  </RouterLink>
</template>
<script setup lang="ts">
import type { IMovie } from "@/types/movie";
import MovieImage from "./ui/MovieImage.vue";

const props = defineProps<{
  movie: IMovie;
}>();
</script>
<style lang="scss" scoped>
.movie-card {
  width: 100%;
  height: 100%;
  border-radius: 16px;
  border-width: 1px;
  box-shadow: 0px 0px 80px 0px #ffffff54;
  overflow: hidden;
  &:hover {
    outline: 1px solid $color-white;
  }
  &__image {
    position: relative;
    height: 100%;
    width: 100%;
  }
}
</style>
