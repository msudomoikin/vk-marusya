<template>
  <section class="movie" v-if="moviesStore.movie.data">
    <HeroBlock
      :display-random-button="false"
      :display-about-button="false"
      :display-random-movie="false"
      :clamp-description="false"
      :movie="moviesStore.movie.data"
    >
    </HeroBlock>
    <MovieInfo :movie="moviesStore.movie.data" />
    <ErrorMessage
      v-if="moviesStore.movie.error"
      :callback="() => moviesStore.loadMovie(Number(route.params.id))"
      :message="moviesStore.movie.error"
    />
  </section>
</template>
<style lang="scss" scoped></style>

<script lang="ts" setup>
import HeroBlock from "@/components/HeroBlock.vue";
import MovieInfo from "@/components/MovieInfo.vue";
import ErrorMessage from "@/components/ui/ErrorMessage.vue";
import { useRoute } from "vue-router";
import { useMoviesStore } from "@/stores/movies";
import { onMounted } from "vue";

const route = useRoute();
const moviesStore = useMoviesStore();

onMounted(() => {
  const movieId = Number(route.params.id);
  if (!isNaN(movieId)) {
    moviesStore.loadMovie(movieId);
  }
});
</script>
