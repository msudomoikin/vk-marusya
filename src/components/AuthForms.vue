<template>
  <div class="auth">
    <img
      class="auth__logo"
      src="@/assets/images/logo-black.png"
      srcset="@/assets/images/logo-black@2x.png 2x"
      alt="ВК Маруся"
      width="156"
      height="35"
    />
    <LoginForm
      v-if="mode === 'login'"
      @close="emit('close')"
      @switch-form="mode = $event"
    />
    <RegisterForm v-if="mode === 'register'" @switch-form="mode = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import LoginForm from "./LoginForm.vue";
import RegisterForm from "./RegistrationForm.vue";

const emit = defineEmits(["close"]);

const mode = ref<"login" | "register">("login");
</script>

<style lang="scss" scoped>
.auth {
  width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;

  &__logo {
    margin-bottom: 40px;

    @include vp-767 {
      width: 134px;
      height: 30px;
      margin-bottom: 32px;
    }
  }

  @include vp-767 {
    width: 100%;
  }
}
</style>
