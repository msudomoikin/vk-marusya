<template>
  <div
    :class="['movie-stats', { 'movie-stats--small': size === 'small' }]"
    v-if="movie"
  >
    <RatingBadge
      class="movie-stats__rating"
      :rating="props.movie.tmdbRating"
      :size="size"
    ></RatingBadge>
    <span class="movie-stats__year">{{ props.movie.releaseYear }}</span>
    <span class="movie-stats__genre">{{ props.movie.genres.join(", ") }}</span>
    <span class="movie-stats__duration"
      >{{ Math.floor(props.movie.runtime / 60) }} ч
      {{ Math.floor(props.movie.runtime % 60) }} мин</span
    >
  </div>
</template>
<script setup lang="ts">
import { type IMovie } from "@/types/movie";
import RatingBadge from "./ui/RatingBadge.vue";

const props = defineProps<{
  movie: IMovie;
  size?: "default" | "small";
}>();
</script>
<style lang="scss" scoped>
.movie-stats {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;

  &__year,
  &__genre,
  &__duration {
    font-size: 18px;
    line-height: 24px;
    color: $color-white-70;

    @include vp-767 {
      font-size: 14px;
      line-height: 20px;
    }
  }

  &__duration {
    flex-shrink: 0;
  }

  &--small {
    .movie-stats__year,
    .movie-stats__genre,
    .movie-stats__duration {
      font-size: 14px;
      line-height: 20px;
    }
  }
}
</style>
