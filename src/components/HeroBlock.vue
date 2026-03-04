<template>
  <div class="hero">
    <slot name="loading"></slot>
    <div class="container">
      <div class="hero__content" v-if="movie">
        <div class="hero__info">
          <div class="hero__details">
            <MovieStats :movie="movie"></MovieStats>
            <h2 class="hero__title">{{ movie.title }}</h2>
            <p
              :class="[
                'hero__description',
                { 'hero__description--clamp': clampDescription },
              ]"
            >
              {{ movie.plot }}
            </p>
          </div>
          <div class="hero__buttons">
            <button
              class="btn hero__button-trailer"
              href="#"
              @click="modal.open('trailer')"
            >
              Трейлер
            </button>
            <RouterLink
              class="btn btn--secondary"
              v-if="displayAboutButton"
              :to="`/movies/${movie.id}`"
              >О фильме</RouterLink
            >
            <FavoriteButton :movie-id="movie.id" />
            <button
              v-if="displayRandomButton"
              class="btn btn--icon"
              aria-label="Выбрать случайный фильм"
              @click="emit('load-random-movie')"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
              >
                <path
                  fill="#fff"
                  d="M12 4a7.992 7.992 0 0 1 6.616 3.5H16v2h6v-6h-2V6a9.984 9.984 0 0 0-8-4C6.477 2 2 6.477 2 12h2a8 8 0 0 1 8-8Zm8 8a8 8 0 0 1-14.616 4.5H8v-2H2v6h2V18a9.984 9.984 0 0 0 8 4c5.523 0 10-4.477 10-10h-2Z"
                />
              </svg>
            </button>
          </div>
        </div>
        <MovieImage
          :src="movie.backdropUrl"
          :alt="`Постер фильма &quot;${movie.title}&quot;`"
          image-class="hero__image"
          :width="680"
          :height="552"
        />
      </div>
      <slot name="error"></slot>
    </div>
    <ModalComponent v-if="modal.state.trailer && movie" :is-movie="true"
      ><MovieTrailer :trailerId="movie?.trailerYouTubeId"></MovieTrailer
    ></ModalComponent>
  </div>
</template>

<script setup lang="ts">
import type { IMovie } from "@/types/movie";
import { useModalStore } from "@/stores/modal";
import MovieTrailer from "./MovieTrailer.vue";
import ModalComponent from "./ui/ModalComponent.vue";
import MovieStats from "./MovieStats.vue";
import FavoriteButton from "./ui/FavoriteButton.vue";
import MovieImage from "./ui/MovieImage.vue";

const modal = useModalStore();
const emit = defineEmits(["load-random-movie"]);

const {
  displayRandomButton = true,
  displayAboutButton = true,
  clampDescription = true,
  movie = null,
} = defineProps<{
  displayRandomButton?: boolean;
  displayAboutButton?: boolean;
  clampDescription?: boolean;
  movie: IMovie | null;
}>();
</script>

<style lang="scss">
.hero {
  padding-top: 32px;

  &__content {
    display: grid;
    grid-template-columns: 600px 1fr;
    align-items: flex-start;

    @media screen and (max-width: 1200px) {
      width: 100%;
      grid-template-columns: 1fr;
      gap: 24px;

      & .hero__image {
        grid-row-start: -1;
        object-fit: cover;
        width: 100%;
      }
    }
  }

  &__details {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 60px;

    @include vp-767 {
      gap: 12px;
      margin-bottom: 32px;
    }
  }

  &__info {
    padding-top: 74px;
    padding-right: 20px;
    @media screen and (max-width: 1200px) {
      padding-top: 0;
      padding-right: 0;
    }
  }

  &__title {
    font-weight: 700;
    font-size: 48px;
    line-height: 56px;
    margin: 0;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
    }
  }

  &__description {
    color: $color-white-70;
    font-size: 24px;
    line-height: 32px;
    margin: 0;

    &--clamp {
      -webkit-line-clamp: 2;
      line-clamp: 2;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    @include vp-767 {
      font-size: 18px;
      line-height: 24px;
      margin-bottom: 32px;
    }
  }

  &__image {
    border-radius: 16px;
    height: 552px;

    @include vp-767 {
      height: 234px;
    }
  }

  &__buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: flex-start;
  }

  &__button-trailer {
    @include vp-767 {
      width: 100%;
    }
  }
}
</style>
