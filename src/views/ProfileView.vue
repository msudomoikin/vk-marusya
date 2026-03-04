<template>
  <section class="profile">
    <div class="container">
      <h2 class="profile__title">Мой аккаунт</h2>
      <div class="profile__buttons">
        <button
          :class="[
            'btn',
            'btn--text',
            'profile__button',
            { 'profile__button--active': mode === 'favs' },
          ]"
          @click="mode = 'favs'"
        >
          <IconComponent icon="heart"></IconComponent>
          {{ favsTitle }}
        </button>
        <button
          :class="[
            'btn',
            'btn--text',
            'profile__button',
            { 'profile__button--active': mode === 'account' },
          ]"
          @click="mode = 'account'"
        >
          <IconComponent icon="person"></IconComponent>
          {{ accountTitle }}
        </button>
      </div>
      <div class="profile__movies-info" v-if="mode === 'favs'">
        <FavoriteMoviesList />
      </div>
      <div class="profile__account-info" v-if="mode === 'account'">
        <div class="profile__info-wrapper">
          <div class="profile__info-icon">
            <NameBadge :name="name" :surname="surname"></NameBadge>
          </div>
          <div class="profile__info-right">
            <span class="profile__info-label">Имя Фамилия</span>
            <span class="profile__info-value">{{ name }} {{ surname }}</span>
          </div>
        </div>
        <div class="profile__info-wrapper">
          <div class="profile__info-icon">
            <IconComponent icon="email"></IconComponent>
          </div>
          <div class="profile__info-right">
            <span class="profile__info-label">Электронная почта</span>
            <span class="profile__info-value">{{ email }}</span>
          </div>
        </div>
        <button class="btn profile__logout-button" @click="user.logout">
          Выйти из аккаунта
        </button>
      </div>
      <ErrorMessage
        v-if="user.profile.error"
        message="Не удалось загрузить данные пользователя"
        :callback="user.loadProfile"
      ></ErrorMessage>
    </div>
  </section>
</template>
<script setup lang="ts">
import { useUserStore } from "@/stores/user";
import { onMounted, ref, computed } from "vue";
import { useModalStore } from "@/stores/modal";
import ErrorMessage from "@/components/ui/ErrorMessage.vue";
import FavoriteMoviesList from "@/components/FavoriteMoviesList.vue";
import NameBadge from "@/components/ui/NameBadge.vue";
import IconComponent from "@/components/ui/IconComponent.vue";
import { useDisplayStore } from "@/stores/display";

const display = useDisplayStore();

const mode = ref<"favs" | "account">("favs");
const modal = useModalStore();
const user = useUserStore();

const name = computed(() => {
  return user.profile.data?.name;
});

const surname = computed(() => {
  return user.profile.data?.surname;
});

const email = computed(() => {
  return user.profile.data?.email;
});

const favsTitle = computed(() => {
  return display.isMobile ? "Избранное" : "Избранные фильмы";
});

const accountTitle = computed(() => {
  return display.isMobile ? "Настройки" : "Настройки аккаунта";
});

onMounted(() => {
  if (!user.isAuthorized) {
    modal.open("auth");
  }
});
</script>

<style lang="scss" scoped>
.profile {
  padding-top: 64px;
  padding-bottom: 160px;

  @include vp-767 {
    padding-top: 16px;
    padding-bottom: 152px;
  }

  &__authorize-btn {
    display: inline;
    color: $color-white;
  }

  &__title {
    font-weight: 700;
    font-size: 48px;
    line-height: 56px;
    margin: 0 0 64px 0;

    @include vp-767 {
      font-size: 24px;
      line-height: 32px;
      margin-bottom: 40px;
    }
  }

  &__buttons {
    display: flex;
    gap: 64px;
    margin-bottom: 64px;

    @include vp-767 {
      gap: 24px;
      margin-bottom: 48px;
    }
  }

  &__button {
    color: $color-white;
    display: flex;
    gap: 8px;

    &--active {
      position: relative;
      @include active-link;
    }
  }

  &__account-info {
    display: flex;
    gap: 40px;
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 64px;
  }

  &__logout-button {
    @include vp-767 {
      width: 100%;
    }
  }

  &__info-wrapper {
    display: flex;
    gap: 16px;
  }

  &__info-icon {
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 14px;
    background-color: $color-white-50;
    border-radius: 100%;
    color: $color-white;
  }

  &__info-right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @include vp-767 {
      gap: 4px;
      justify-content: unset;
    }
  }

  &__info-label {
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    color: $color-white-50;

    @include vp-767 {
      font-size: 14px;
      line-height: 20px;
    }
  }

  &__info-value {
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;

    @include vp-767 {
      font-size: 18px;
      line-height: 24px;
    }
  }
}
</style>
