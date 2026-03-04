<template>
  <section class="top-ten">
    <div class="container" v-if="moviesStore.topTen.loading">
      <loader></loader>
    </div>
    <div class="container">
      <h2 class="top-ten__title">Топ 10 фильмов</h2>
      <ul class="top-ten__list">
        <li
          class="top-ten__item"
          v-for="(movie, index) in moviesStore.topTen.data"
          :key="movie.id"
        >
          <span class="top-ten__badge">{{ index + 1 }}</span>
          <MovieCard :movie="movie" />
        </li>
      </ul>
      <ErrorMessage
        v-if="moviesStore.topTen.error"
        :callback="moviesStore.loadTopTenMovies"
        :message="moviesStore.topTen.error"
      ></ErrorMessage>
    </div>
  </section>
</template>
<script lang="ts" setup>
import MovieCard from "./MovieCard.vue";
import Loader from '@/components/ui/Loader.vue'
import { onMounted } from "vue";
import { useMoviesStore } from "@/stores/movies";
import ErrorMessage from "./ui/ErrorMessage.vue";

const moviesStore = useMoviesStore();

onMounted(() => {
  moviesStore.loadTopTenMovies();
});
</script>

<style lang="scss" scoped>
.loader {
  background: lime;
  min-height: 100%;
  width: 100%;
}

.top-ten {
  padding: 40px 0 120px 0;

  &__title {
    margin: 0 0 64px 0;
    font-weight: 700;
    font-size: 40px;
    line-height: 48px;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
    }
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 64px 40px;
    list-style: none;
    padding: 0;
    margin: 0;

    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    margin: -100px;
    padding: 100px;

    @include vp-1023 {
      grid-template-columns: repeat(10, 224px);
      gap: 40px 20px;
    }
  }

  &__item {
    position: relative;
    height: 336px;

    &:last-child .top-ten__badge {
      left: 26px;
    }
  }

  &__badge {
    padding: 8px 24px;
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    color: $color-circumorbital-ring;
    background: $color-white;
    border-radius: 50px;
    position: absolute;
    z-index: 2;
    top: 12px;
    left: 18px;
    transform: translate(-50%, -50%);
  }
}
</style>
