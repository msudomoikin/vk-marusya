<template>
  <section class="hero-section">
    <HeroBlock
      :movie="moviesStore.randomMovie.data"
      @load-random-movie="moviesStore.loadRandomMovie()"
    >
      <template #loading>
        <Loader v-if="moviesStore.randomMovie.loading"></Loader>
      </template>
      <template #error>
        <ErrorMessage
          v-if="moviesStore.randomMovie.error"
          :callback="moviesStore.loadRandomMovie"
          :message="moviesStore.randomMovie.error"
        />
      </template>
    </HeroBlock>
  </section>

  <TheTopTen></TheTopTen>
</template>
<script lang="ts" setup>
import Loader from "@/components/ui/Loader.vue";
import HeroBlock from "@/components/HeroBlock.vue";
import TheTopTen from "@/components/TheTopTen.vue";
import ErrorMessage from "@/components/ui/ErrorMessage.vue";
import { useMoviesStore } from "@/stores/movies";
import { onMounted } from "vue";

const moviesStore = useMoviesStore();

onMounted(() => {
  moviesStore.loadRandomMovie();
});
</script>
