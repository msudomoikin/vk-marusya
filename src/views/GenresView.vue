<template>
  <section class="genres">
    <div class="container">
      <h2 class="genres__title">Жанры фильмов</h2>
      <ul class="genres__list">
        <li
          class="genres__item"
          v-for="genre in genres.names"
          :key="genre.slug"
        >
          <GenreCard :genre="genre" />
        </li>
      </ul>
    </div>
  </section>
</template>
<script lang="ts" setup>
import GenreCard from "@/components/GenreCard.vue";
import { useGenresStore } from "@/stores/genres";

const genres = useGenresStore();
</script>
<style scoped lang="scss">
.genres {
  padding-top: 64px;
  padding-bottom: 160px;

  @include vp-767 {
    padding-top: 16px;
    padding-bottom: 40px;
  }

  &__title {
    font-weight: 700;
    font-size: 48px;
    line-height: 56px;
    margin: 0 0 64px 0;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
      margin: 0 0 40px 0;
    }
  }

  &__list {
    display: grid;
    margin: 0;
    list-style: none;
    padding: 0;
    grid-template-columns: repeat(4, 1fr);
    gap: 64px 40px;

    @include vp-1023 {
      grid-template-columns: repeat(2, 1fr);
    }

    @include vp-767 {
      grid-template-columns: 1fr;
      row-gap: 24px;
    }
  }

  &__item {
    height: 304px;
  }
}
</style>
