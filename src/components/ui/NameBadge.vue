<template>
  <div class="name-badge" v-if="name && surname">
    <span class="name-badge__initial">{{ name[0].toUpperCase() }}</span>
    <span class="name-badge__initial">{{ surname[0].toUpperCase() }}</span>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  name?: string;
  surname?: string;
}>();
</script>
<style lang="scss" scoped>
.name-badge {
  @include vp-767 {
    width: 48px;
    height: 48px;
    padding: 8px;
  }

  &__initial {
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    color: $color-white;
  }
}
</style>
