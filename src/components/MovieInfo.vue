<template>
  <div class="container">
    <div class="movie-info">
      <h3 class="movie-info__title">О фильме</h3>
      <div class="movie-info__table">
        <div class="movie-info__row">
          <div class="movie-info__label-wrapper">
            <span class="movie-info__label">Язык оригинала</span>
            <div class="movie-info__dashline"></div>
          </div>
          <span class="movie-info__value">{{
            displayValue(movie.language)
          }}</span>
        </div>
        <div class="movie-info__row">
          <div class="movie-info__label-wrapper">
            <span class="movie-info__label">Бюджет</span>
            <div class="movie-info__dashline"></div>
          </div>
          <span class="movie-info__value">{{
            displayValue(movie.budget)
          }}</span>
        </div>
        <div class="movie-info__row">
          <div class="movie-info__label-wrapper">
            <span class="movie-info__label">Выручка</span>
            <div class="movie-info__dashline"></div>
          </div>
          <span class="movie-info__value">{{
            displayValue(movie.revenue)
          }}</span>
        </div>
        <div class="movie-info__row">
          <div class="movie-info__label-wrapper">
            <span class="movie-info__label">Режиссёр</span>
            <div class="movie-info__dashline"></div>
          </div>
          <span class="movie-info__value">{{
            displayValue(movie.director)
          }}</span>
        </div>
        <div class="movie-info__row">
          <div class="movie-info__label-wrapper">
            <span class="movie-info__label">Продакшен</span>
            <div class="movie-info__dashline"></div>
          </div>
          <span class="movie-info__value">{{
            displayValue(movie.production)
          }}</span>
        </div>
        <div class="movie-info__row">
          <div class="movie-info__label-wrapper">
            <span class="movie-info__label">Награды</span>
            <div class="movie-info__dashline"></div>
          </div>
          <span class="movie-info__value">{{
            displayValue(movie.awardsSummary)
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { IMovie } from "@/types/movie";

const props = defineProps<{
  movie: IMovie;
}>();

const displayValue = (value: any): string => {
  return value === null || value === undefined || value === ""
    ? "—"
    : String(value);
};
</script>

<style lang="scss" scoped>
.movie-info {
  padding-top: 40px;

  &__title {
    margin: 0 0 64px 0;
    font-weight: 700;
    font-size: 40px;
    line-height: 48px;

    @include vp-767 {
    margin: 0 0 40px 0;
      
      font-size: 24px;
      line-height: 32px;
    }
  }

  &__table {
    @include vp-767 {
      display: flex;
      gap: 12px;
      flex-direction: column;
    }
  }

  &__row {
    display: flex;
    
    @include vp-767 {
      flex-direction: column;
      gap: 4px;
    }
  }

  &__label {
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    display: inline-block;
    @include vp-767 {
      font-size: 14px;
      line-height: 20px;
      color: $color-white-50;
    }
  }

  &__value {
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    display: inline-block;
    @include vp-767 {
      display: block;
      font-size: 18px;
      line-height: 24px;
    }
  }

  &__label-wrapper {
    width: 320px;
    align-items: baseline;
    display: flex;
  }

  &__dashline {
    flex-grow: 1;
    border-bottom: 1px dashed $color-white-50;
    margin-right: 8px;
    margin-left: 8px;

    @include vp-767 {
      display: none;
    }
  }
}
</style>
