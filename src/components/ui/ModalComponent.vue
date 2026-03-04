<template v-if="modal.isOpen">
  <Teleport to="body">
    <div :class="['modal', { 'modal--movie': isMovie }]">
      <div class="modal__wrapper">
        <button class="modal__close-btn btn btn--round" @click="modal.close()">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"
              fill="black"
            />
          </svg>
        </button>
        <div class="modal__content">
          <slot></slot>
        </div>
      </div>
      <div class="backdrop" @click="modal.close()"></div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { lockScroll, unlockScroll } from "@/utils/scroll";
import { useModalStore } from "@/stores/modal";

const modal = useModalStore();
const props = defineProps({
  isMovie: {
    type: Boolean,
    required: false,
  },
});

onMounted(() => {
  lockScroll();
});

onUnmounted(() => {
  unlockScroll();
});
</script>
<style lang="scss" scoped>
@import "@/assets/scss/blocks/btn";

.modal {
  top: 0;
  left: 0;
  position: fixed;
  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  z-index: 100;

  &__wrapper {
    position: relative;
    z-index: 1000;
    border-radius: 24px;
    background-color: $color-white;
    z-index: 200;
    @include vp-767 {
      width: 90%;
    }

    &--movie-preview {
      border: 1px solid $color-white-50;
      border-radius: 0;
    }
  }

  &__close-btn {
    position: absolute;
    top: 0;
    right: -72px;
    z-index: 101;

    @include vp-767 {
      right: 8px;
      top: 8px;
    }
  }

  &__content {
    padding: 64px 40px;
    overflow: auto;
    max-height: 90dvh;

    @include vp-767 {
      padding: 64px 20px 32px;
    }
  }

  &--movie {
    .modal__wrapper {
      border: 1px solid $color-white-50;
      border-radius: 0;
      background-color: $color-montana;
    }
    .modal__content {
      padding: 0;
    }
  }
}

.backdrop {
  position: fixed;
  height: 100vh;
  width: 100vw;
  background-color: $color-black-50;
}
</style>
