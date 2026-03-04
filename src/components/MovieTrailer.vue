<template>
  <div class="player">
    <div ref="playerContainer" class="player__container"></div>
    <div class="player__loader" v-show="loading">
      <IconComponent icon="spinner" />
    </div>
    <div class="player__error" v-show="error">
      При загрузке плеера произошла ошибка
    </div>
  </div>
</template>

<script setup lang="ts">
import YouTubePlayer from "youtube-player";
import IconComponent from "./ui/IconComponent.vue";
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps<{ trailerId: string }>();

let player: ReturnType<typeof YouTubePlayer> | null = null;

const playerContainer = ref<HTMLDivElement>();
const loading = ref(true);
const error = ref(false);

onMounted(() => {
  player = YouTubePlayer(playerContainer.value!, {
    playerVars: { color: "white", controls: 1, autoplay: 1 },
  });

  player.on("ready", () => {
    loading.value = false;
  });

  player.on("error", () => {
    loading.value = false;
    error.value = true;
  });

  player.loadVideoById(props.trailerId);
  player.playVideo();
});

onUnmounted(() => {
  if (player) {
    player.destroy();
  }
});
</script>

<style lang="scss" scoped>
.player {
  color: $color-white;

  position: relative;
  max-width: 800px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;

  &__loader {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      animation: spin 1s linear infinite;
    }
  }

  &__error {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
}
</style>
