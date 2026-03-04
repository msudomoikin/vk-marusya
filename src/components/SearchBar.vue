<template>
  <div class="search-bar">
    <form class="search-bar__form" role="search">
      <button
        type="button"
        class="search-bar__close-btn"
        @click="search.closeSearchBar()"
        v-if="search.inputValue || display.isTablet || display.isTablet"
      >
        <IconComponent icon="cross"></IconComponent>
      </button>
      <CustomInput
        class="search-bar__input"
        type="search"
        icon="search"
        name="search-input"
        placeholder="Поиск"
        theme="dark"
        v-model="search.inputValue"
      ></CustomInput>
      <div class="search-bar__results" v-if="search.results.data">
        <SearchResult
          v-if="search.results.data && search.results.data?.length > 0"
          v-for="(movie, index) in search.results.data"
          :movie="movie"
          :key="index"
        ></SearchResult>
        <span v-else>Ничего не найдено</span>
      </div>
    </form>
  </div>
</template>
<script setup lang="ts">
import CustomInput from "./ui/CustomInput.vue";
import SearchResult from "./SearchResult.vue";
import IconComponent from "./ui/IconComponent.vue";
import { useSearchStore } from "@/stores/search";
import { useDisplayStore } from "@/stores/display";
import { useDebounceFn } from "@vueuse/core";
import { watch } from "vue";

const search = useSearchStore();
const display = useDisplayStore();

const searchHandler = useDebounceFn((value: string) => {
  search.byTitle(value.trim());
}, 1000);

watch(
  () => search.inputValue,
  (newValue) => {
    const trimmedValue = newValue.trim();

    if (trimmedValue === "") {
      search.clear();
      return;
    }

    searchHandler(trimmedValue);
  }
);
</script>
<style lang="scss">
.search-bar {
  position: relative;
  display: block;
  height: 100%;

  &__form {
    height: 100%;
  }

  &__results {
    padding: 8px;
    background-color: $color-montana;
    position: absolute;
    border-radius: 6px;
    right: 0;
    top: 60px;
    width: 559px;
    z-index: 50;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;

    @include vp-1023 {
      width: 100%;
    }

    @include vp-767 {
      padding: 24px 20px;
      display: flex;
      gap: 16px;
    }
  }

  &__input {
    input[type="search"]::-webkit-search-cancel-button,
    input[type="search"]::-webkit-search-decoration,
    input[type="search"]::-webkit-search-results-button,
    input[type="search"]::-webkit-search-results-decoration {
      display: none;
    }
  }

  &__close-btn {
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    z-index: 220;
    background: transparent;
    cursor: pointer;
    color: $color-white;
    border: 0;
    padding: 0;
    position: absolute;
  }
}
</style>
