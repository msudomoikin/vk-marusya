<template>
  <header class="header">
    <div class="container">
      <div class="header__content">
        <RouterLink to="/">
          <img
            class="header__logo"
            src="@/assets/images/logo-white.png"
            srcset="@/assets/images/logo-white@2x.png 2x"
            alt="ВК Маруся"
            width="143"
            height="32"
          />
        </RouterLink>
        <div class="header__nav-search-wrapper">
          <nav class="header__nav">
            <ul class="header__nav-list">
              <li class="header__nav-item header__nav-item--hidden-home">
                <RouterLink class="header__nav-link" to="/">Главная</RouterLink>
              </li>
              <li class="header__nav-item">
                <RouterLink
                  class="header__nav-link"
                  :to="{ name: 'genres' }"
                  :class="{ 'router-link-exact-active': isGenres }"
                >
                  <span class="header__nav-icon"
                    ><IconComponent icon="genres"
                  /></span>
                  <span class="header__nav-label">Жанры</span>
                </RouterLink>
              </li>
            </ul>
          </nav>
          <div class="header__search">
            <button
              class="header__open-search-btn"
              @click="search.isSearchBarOpen = !search.isSearchBarOpen"
            >
              <IconComponent icon="search"></IconComponent>
            </button>

            <div
              :class="[
                'header__search-bar',
                { 'header__search-bar--open': search.isSearchBarOpen },
              ]"
            >
              <SearchBar></SearchBar>
            </div>
          </div>
        </div>
        <LoginButton></LoginButton>
      </div>
    </div>
  </header>
</template>
<script lang="ts" setup>
import { useRoute } from "vue-router";
import SearchBar from "./SearchBar.vue";
import LoginButton from "./LoginButton.vue";
import IconComponent from "./ui/IconComponent.vue";
import { computed, ref } from "vue";
import { useSearchStore } from "@/stores/search";
const isGenres = computed(() => route.name === "genre");
const route = useRoute();
const search = useSearchStore();
</script>
<style lang="scss" scoped>
.header {
  &__content {
    padding: 24px 0;
    display: grid;
    grid-template-columns: 143px minmax(400px, 907px) auto;
    align-items: center;
    gap: 80px;
    justify-content: space-between;

    @include vp-1023 {
      display: flex;
      gap: 20px;
    }

    @include vp-767 {
      padding: 16px 0;
    }
  }

  &__logo {
    width: 143px;
    height: 32px;

    @include vp-767 {
      width: 80px;
      height: auto;
      flex-shrink: 0;
    }
  }

  &__nav-search-wrapper {
    display: flex;
    gap: 40px;
    align-items: center;
    flex-grow: 1;
    @include vp-1023 {
      gap: 20px;
      justify-content: flex-end;
    }
  }

  &__nav-list {
    list-style-type: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 40px;
  }

  &__nav-item {
    &--hidden-home {
      @include vp-1023 {
        display: none;
      }
    }
  }

  &__nav-link {
    font-size: 24px;
    line-height: 32px;
    position: relative;

    &.router-link-exact-active {
      @include active-link;
    }
  }

  &__nav-icon {
    display: none;
    @include vp-1023 {
      display: block;
    }
  }

  &__nav-label {
    @include vp-1023 {
      display: none;
    }
  }

  &__search {
    width: 100%;
    height: 48px;

    @include vp-1023 {
      height: 32px;
      width: unset;
    }
  }

  &__open-search-btn {
    background: transparent;
    cursor: pointer;
    color: $color-white;
    border: 0;
    padding: 0;
    display: none;

    @include vp-1023 {
      display: block;
    }
  }

  &__search-bar {
    height: 100%;

    @include vp-1023 {
      height: 56px;
      display: none;
    }
    &--open {
      @include vp-1023 {
        display: block;
        position: absolute;
        left: 20px;
        right: 20px;
        top: 16px;
        z-index: 10;
      }
    }
  }
}
</style>
