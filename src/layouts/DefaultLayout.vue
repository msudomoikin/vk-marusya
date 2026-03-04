<template>
  <div class="layout">
    <TheHeader />
    <main>
      <router-view :key="$route.fullPath" />
      <ModalComponent v-if="modal.state.auth"
        ><AuthForms></AuthForms
      ></ModalComponent>
    </main>
    <TheFooter />
  </div>
</template>
<script setup lang="ts">
import TheHeader from "@/components/TheHeader.vue";
import TheFooter from "@/components/TheFooter.vue";
import ModalComponent from "@/components/ui/ModalComponent.vue";
import AuthForms from "@/components/AuthForms.vue";

import { useModalStore } from "@/stores/modal";
const modal = useModalStore();
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

main {
  display: flex;
  flex: 1;
  flex-direction: column;
}
</style>
