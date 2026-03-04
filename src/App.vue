<template>
  <RouterView v-if="!user.isCheckingAuth" />
  <div v-else class="loading">
    <img
      src="@/assets/images/logo-white.png"
      srcset="@/assets/images/logo-white@2x.png 2x"
      alt="ВК Маруся"
      width="156"
      height="35"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useUserStore } from "./stores/user";

const user = useUserStore();

onMounted(() => {
  user.checkAuth();
});
</script>
<style lang="scss" scoped>
.loading {
  position: fixed;
  align-self: center;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
