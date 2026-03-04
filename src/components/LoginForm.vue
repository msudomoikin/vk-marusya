<template>
  <form class="login-form" ref="authForm">
    <CustomInput
      class="login-form__input-email"
      :class="{ error: r$.email.$error }"
      type="email"
      placeholder="Электронная почта"
      icon="email"
      name="email"
      required
      v-model="formObject.email"
    />

    <CustomInput
      class="login-form__input-password"
      :class="{ error: r$.password.$error }"
      type="password"
      placeholder="Пароль"
      icon="key"
      name="password"
      required
      v-model="formObject.password"
    />
    <div v-if="r$.$invalid || user.loginProcessState.error">
      <span class="login-form__auth-error" v-if="user.loginProcessState.error"
        >Не удалось войти. Проверьте правильность введеных данных.
      </span>
      <ul class="login-form__errors-list">
        <li v-for="error of r$.email.$errors" :key="error">
          {{ error }}
        </li>
        <li v-for="error of r$.password.$errors" :key="error">
          {{ error }}
        </li>
      </ul>
    </div>
    <button
      class="btn login-form__submit-btn"
      :disabled="user.loginProcessState.loading"
      type="submit"
      @click="submitAuthForm"
    >
      {{ user.loginProcessState.loading ? "Вход..." : "Войти" }}
    </button>
    <button
      class="btn btn--text login-form__switch-btn"
      type="button"
      @click="emit('switch-form', 'register')"
      :disabled="user.loginProcessState.loading"
    >
      Регистрация
    </button>
  </form>
</template>
<script lang="ts" setup>
import CustomInput from "./ui/CustomInput.vue";
import { onUnmounted, ref, useTemplateRef } from "vue";
import { useUserStore } from "@/stores/user";
import { useModalStore } from "@/stores/modal";
import { useRegle } from "@regle/core";
import { required, email, withMessage } from "@regle/rules";

const authForm = useTemplateRef("authForm");
const emit = defineEmits(["switch-form", "close"]);
const user = useUserStore();
const modal = useModalStore();

const formObject = ref<{ email: string; password: string }>({
  email: "",
  password: "",
});

const { r$ } = useRegle(formObject.value, {
  email: {
    required: withMessage(required, "Введите адрес электронной почты"),
    email: withMessage(email, "Введите корректный адрес электронной почты"),
  },
  password: { required: withMessage(required, "Введите пароль") },
});

const submitAuthForm = async (e: Event) => {
  e.preventDefault();

  if (r$.$invalid) {
    r$.$touch();
    return;
  }

  const formData = new FormData(authForm.value!);
  await user.login(formData);

  if (user.isAuthorized) {
    modal.close();
  }
};

onUnmounted(() => {
  user.clearLoginProcessState();
});
</script>
<style lang="scss" scoped>
.login-form {
  color: $color-black;
  width: 100%;

  &__input-email {
    margin-bottom: 12px;
  }

  &__input-password {
    margin-bottom: 24px;
  }

  &__submit-btn {
    width: 100%;
    margin-bottom: 24px;
  }
  &__switch-btn {
    width: 100%;
  }
}
</style>
