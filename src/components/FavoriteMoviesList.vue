<template>
  <div class="favorite-movies">
    <div v-if="favorites.movies.loading">Загрузка избранных фильмов...</div>
    <ErrorMessage
      v-else-if="favorites.movies.error"
      :message="favorites.movies.error"
      :callback="retryLoad"
    />
    <div v-else-if="favorites.movies.data">
      <ul class="favorite-movies__list">
        <li
          class="favorite-movies__item"
          v-for="movie in favorites.movies.data"
          :key="movie.id"
        >
          <button
            class="favorite-movies__remove-btn btn btn--round"
            @click="favorites.remove(movie.id)"
          >
            <IconComponent icon="cross" />
          </button>
          <MovieCard class="favorite-movies__card" :movie="movie" />
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useFavoritesStore } from "@/stores/favorites";
import { useUserStore } from "@/stores/user";
import MovieCard from "@/components/MovieCard.vue";
import ErrorMessage from "@/components/ui/ErrorMessage.vue";
import IconComponent from "./ui/IconComponent.vue";

const favorites = useFavoritesStore();
const user = useUserStore();

const retryLoad = () => {
  if (user.profile.data?.favorites) {
    favorites.load(false);
  }
};

onMounted(() => {
  if (user.profile.data?.favorites) {
    favorites.load(false);
  }
});
</script>

<style lang="scss" scoped>
.favorite-movies {
  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 32px;
    list-style: none;
    padding: 0;
    margin: 0;
    overflow: scroll;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding: 100px;
    margin: -100px;

    @include vp-767 {
      display: flex;
    }
  }
  &__item {
    position: relative;

    &:hover > .favorite-movies__remove-btn {
      opacity: 1;
    }

    @include vp-767 {
      min-width: 224px;
      height: 336px;
    }
  }

  &__remove-btn {
    opacity: 0;
    position: absolute;
    z-index: 10;
    right: 0;
    top: 0;
    color: $color-black;
    transform: translate(50%, -50%);
  }
}
</style>
