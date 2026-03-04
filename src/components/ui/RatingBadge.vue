<template>
  <span
    class="badge"
    :class="[backgroundColor, { 'badge--small': size === 'small' }]"
  >
    <svg
      class="badge__icon"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        fill="#fff"
        d="m8.001 12.173-4.702 2.633 1.05-5.286L.393 5.861l5.35-.634L8.002.333l2.257 4.894 5.352.634-3.957 3.659 1.05 5.286-4.702-2.633Z"
      />
    </svg>
    <span class="badge__text">{{ Math.floor(rating * 10) / 10 }}</span>
  </span>
</template>
<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  rating: number;
  size?: "default" | "small";
}>();

const backgroundColor = computed(() => {
  if (props.rating < 6) return "badge--red";
  if (props.rating >= 6 && props.rating < 7) return "badge--gray";
  if (props.rating >= 7 && props.rating < 8) return "badge--green";
  if (props.rating >= 8) return "badge--gold";
});
</script>

<style lang="scss" scoped>
.badge {
  min-width: 70px;
  padding: 4px 12px;
  display: inline-flex;
  gap: 4px;
  justify-content: center;
  align-items: center;
  border-radius: 16px;

  @include vp-767 {
    padding: 2px 8px;
    gap: 3px;
    min-width: 47px;
  }

  &__icon {
    width: 16px;
    height: 16px;

    @include vp-767 {
      width: 10px;
      height: 10px;
    }
  }

  &__text {
    font-weight: bold;
    font-size: 18px;
    line-height: 24px;

    @include vp-767 {
      font-size: 12px;
      line-height: 16px;
    }
  }

  &--small {
    min-width: 47px;
    padding: 2px 8px;
    .badge__icon {
      width: 10px;
      height: 10px;
    }
    .badge__text {
      font-size: 12px;
      line-height: 16px;
    }
  }

  &--red {
    background-color: $color-lionheart;
  }

  &--gold {
    background-color: $color-romaine-green;
  }

  &--green {
    background-color: $color-temperamental-green;
  }

  &--gray {
    background-color: $color-lucky-gray;
  }
}
</style>
