<template>
  <div class="error">
    <p>{{ message }}</p>
    <button class="btn btn--secondary" @click="callback()">
      Попробовать еще раз
    </button>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  callback: Function;
  message: string;
}>();
</script>
<style lang="scss">
.error {
  display: flex;
  gap: 16px;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
</style>
