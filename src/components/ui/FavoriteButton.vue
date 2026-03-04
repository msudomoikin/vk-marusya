<template>
  <button
    class="btn btn--icon"
    aria-label="Добавить фильм в избранное"
    @click="handleClick"
  >
    <IconComponent icon="heart" v-show="!isFavorite"></IconComponent>
    <IconComponent icon="heart-fill" v-show="isFavorite"></IconComponent>
  </button>
</template>

<script setup lang="ts">
import { useFavoritesStore } from "@/stores/favorites";
import { useUserStore } from "@/stores/user";
import { useModalStore } from "@/stores/modal";
import { computed } from "vue";
import IconComponent from "./IconComponent.vue";

const user = useUserStore();
const favorites = useFavoritesStore();
const modal = useModalStore();

const props = defineProps<{
  movieId: number;
}>();

const isFavorite = computed(() => {
  return favorites.isFavorite(props.movieId);
});

const handleClick = async () => {
  if (!user.isAuthorized) {
    modal.open("auth");
  }

  if (isFavorite.value) {
    await favorites.remove(props.movieId);
    return;
  } else {
    await favorites.add(props.movieId);
    return;
  }
};
</script>