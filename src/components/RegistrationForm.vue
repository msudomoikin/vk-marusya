<template>
  <form class="reg-form" ref="regForm" v-if="!regComplete">
    <h3 class="reg-form__title">Регистрация</h3>
    <fieldset class="reg-form__fieldset">
      <CustomInput
        class="reg-form__input-email"
        :class="{ error: r$.email.$error }"
        type="email"
        placeholder="sample@domain.ru"
        icon="email"
        name="email"
        required
        v-model="formObject.email"
      />
      <CustomInput
        class="reg-form__input-name"
        :class="{ error: r$.name.$error }"
        type="text"
        placeholder="Имя"
        icon="person"
        name="name"
        required
        v-model="formObject.name"
      />
      <CustomInput
        class="reg-form__input-surname"
        :class="{ error: r$.surname.$error }"
        type="text"
        placeholder="Фамилия"
        icon="person"
        name="surname"
        required
        v-model="formObject.surname"
      />
      <CustomInput
        class="reg-form__input-password"
        :class="{ error: r$.password.$error }"
        type="password"
        placeholder="Пароль"
        icon="key"
        name="password"
        required
        v-model="formObject.password"
      />
      <CustomInput
        class="reg-form__input-password"
        :class="{ error: r$.passwordConfirmation.$error }"
        type="password"
        placeholder="Подтвердите пароль"
        icon="key"
        name="passwordConfirmation"
        required
        v-model="formObject.passwordConfirmation"
      />
    </fieldset>
    <div v-if="r$.$invalid || userStore.registrationProcessState.error">
      <span
        class="reg-form__auth-error"
        v-if="userStore.registrationProcessState.error"
        >{{ userStore.registrationProcessState.error }}</span
      >
      <ul class="reg-form__errors-list">
        <li v-for="error of r$.email.$errors" :key="error">
          {{ error }}
        </li>
        <li v-for="error of r$.name.$errors" :key="error">
          {{ error }}
        </li>
        <li v-for="error of r$.surname.$errors" :key="error">
          {{ error }}
        </li>
        <li v-for="error of r$.password.$errors" :key="error">
          {{ error }}
        </li>
        <li v-for="error of r$.passwordConfirmation.$errors" :key="error">
          {{ error }}
        </li>
      </ul>
    </div>
    <button
      class="btn reg-form__submit-btn"
      type="submit"
      :disabled="userStore.registrationProcessState.loading"
      @click="submitRegForm"
    >
      {{
        userStore.registrationProcessState.loading
          ? "Регистрация..."
          : "Создать аккаунт"
      }}
    </button>
    <button
      class="btn btn--text reg-form__switch-btn"
      type="button"
      :disabled="userStore.registrationProcessState.loading"
      @click="emit('switch-form', 'login')"
    >
      У меня есть пароль
    </button>
  </form>
  <div class="reg-complete" v-if="regComplete">
    <h3 class="reg-complete__title">Регистрация завершена</h3>
    <p class="reg-complete__text">
      Используйте вашу электронную почту для входа
    </p>

    <button
      class="btn reg-complete__btn"
      type="submit"
      @click="emit('switch-form', 'login')"
    >
      Войти
    </button>
  </div>
</template>
<script lang="ts" setup>
import CustomInput from "./ui/CustomInput.vue";
import { useTemplateRef, ref, onMounted, computed } from "vue";
import { useUserStore } from "@/stores/user";
import { useRegle } from "@regle/core";
import { required, email, withMessage, sameAs } from "@regle/rules";

const emit = defineEmits(["switch-form"]);
const regForm = useTemplateRef("regForm");
const userStore = useUserStore();

const regComplete = computed(
  () => userStore.registrationProcessState.data?.success === true
);

onMounted(() => {
  userStore.clearRegistrationProcessState();
});

const formObject = ref<{
  email: string;
  password: string;
  passwordConfirmation: string;
  name: string;
  surname: string;
}>({
  email: "",
  password: "",
  passwordConfirmation: "",
  name: "",
  surname: "",
});

const { r$ } = useRegle(formObject.value, {
  email: {
    required: withMessage(required, "Введите адрес электронной почты"),
    email: withMessage(email, "Введите корректный адрес электронной почты"),
  },
  name: {
    required: withMessage(required, "Введите имя"),
  },
  surname: {
    required: withMessage(required, "Введите фамилию"),
  },
  password: { required: withMessage(required, "Введите пароль") },
  passwordConfirmation: {
    required: withMessage(required, "Подтвердите пароль"),
    sameAs: withMessage(
      sameAs(() => formObject.value.password),
      "Пароли не совпадают"
    ),
  },
});

const submitRegForm = async (e: Event) => {
  e.preventDefault();

  if (r$.$invalid) {
    r$.$touch();
    return;
  }

  const formData = new FormData(regForm.value!);
  formData.delete("passwordConfirmation");

  await userStore.register(formData);
};
</script>
<style lang="scss" scoped>
.reg-form {
  width: 100%;
  color: $color-black;

  &__title {
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    margin-bottom: 24px;
    text-align: center;
    color: black;
    margin: 0 0 24px 0;
  }

  &__fieldset {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
    flex-direction: column;
    margin: 0 0 24px 0;
    border: none;
    padding: 0;
  }

  &__submit-btn {
    width: 100%;
    margin-bottom: 24px;
  }
  &__switch-btn {
    width: 100%;
  }
}

.reg-complete {
  color: $color-black;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;

  &__title {
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    text-align: center;
    color: black;
    margin: 0;
  }

  &__text {
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    text-align: center;
    margin: 0;
  }

  &__btn {
    width: 100%;
  }
}
</style>
