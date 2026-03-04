<template>
  <section class="genre">
    <div class="container">
      <RouterLink :to="{ name: 'genres' }">
        <h2 class="genre__title">
          <IconComponent class="genre__icon" icon="chevrone"></IconComponent>
          {{ genreTitle }}
        </h2>
      </RouterLink>

      <div v-if="currentGenreMovies.movies.loading" class="genre__loading">
        Загрузка фильмов...
      </div>

      <ErrorMessage
        v-else-if="currentGenreMovies.movies.error"
        :message="currentGenreMovies.movies.error"
        :callback="() => genres.loadMovies(genreTitle)"
      />
      <div v-else-if="currentGenreMovies.movies.data">
        <ul class="genre__list">
          <li
            class="genre__item"
            v-for="movie in displayedMovies"
            :key="movie.id"
          >
            <MovieCard :movie="movie" />
          </li>
        </ul>
        <button
          v-if="currentGenreMovies.hasMore"
          class="btn genre__load-more-btn"
          @click="genres.loadMoreMovies(slug)"
          :disabled="currentGenreMovies.loadingMore"
        >
          {{ currentGenreMovies.loadingMore ? "Загрузка..." : "Показать еще" }}
        </button>
      </div>
    </div>
  </section>
</template>
<script lang="ts" setup>
import { useGenresStore } from "@/stores/genres";
import { useRoute } from "vue-router";
import { computed, onMounted } from "vue";
import IconComponent from "@/components/ui/IconComponent.vue";
import ErrorMessage from "@/components/ui/ErrorMessage.vue";
import MovieCard from "@/components/MovieCard.vue";

const route = useRoute();
const genres = useGenresStore();

const slug = computed(() => route.params.slug as string);

const genreTitle = computed(() => {
  const genre = genres.names.find((g) => g.slug === slug.value);
  return genre ? genre.nameRu : slug.value;
});

const currentGenreMovies = computed(() => {
  return genres.getMoviesByGenre(slug.value);
});

const genre = computed(() => {
  return genres.getMoviesByGenre(slug.value);
});

const displayedMovies = computed(() => {
  const { movies, displayCount } = genre.value;
  if (!movies.data) return [];
  return movies.data.slice(0, displayCount);
});

onMounted(() => {
  genres.loadMovies(slug.value);
});
</script>
<style lang="scss" scoped>
.genre {
  padding: 64px 0 160px;

  @include vp-767 {
    padding: 16px 0 40px;
  }

  &__icon {
    @include vp-767 {
      width: 32px;
      height: 32px;
    }
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 16px;
    font-weight: 700;
    font-size: 48px;
    line-height: 56px;
    margin: 0 0 64px 0;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
      margin-bottom: 40px;
    }
  }

  &__loading {
    font-size: 18px;
    padding: 32px 0;
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(224px, 1fr));
    gap: 64px 32px;
    list-style: none;
    padding: 0;
    margin: 0;
    margin-bottom: 64px;

    @include vp-767 {
      margin-bottom: 40px;
      row-gap: 24px;
    }
  }

  &__load-more-btn {
    margin: 0 auto;

    @include vp-767 {
      width: 100%;
    }
  }
}
</style>
