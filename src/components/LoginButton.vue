<template>
  <div class="user-menu">
    <button
      class="btn btn--text user-menu__login-btn"
      @click="modal.open('auth')"
      v-if="!user.isAuthorized"
    >
      <span class="user-menu__login-btn-icon"
        ><IconComponent icon="person"></IconComponent
      ></span>
      <span class="user-menu__login-label">Войти</span>
    </button>
    <RouterLink
      to="/profile"
      class="user-menu__username"
      v-if="user.isAuthorized"
    >
      <span class="user-menu__username-icon"
        ><IconComponent icon="person" v-if="!user.isAuthorized" />
        <IconComponent icon="person-fill" v-if="user.isAuthorized" />
      </span>
      <span class="user-menu__username-label">{{
        user.profile.data?.name
      }}</span>
    </RouterLink>
  </div>
</template>
<script setup lang="ts">
import { useUserStore } from "@/stores/user";
import { useModalStore } from "@/stores/modal";
import IconComponent from "./ui/IconComponent.vue";
const modal = useModalStore();
const user = useUserStore();
</script>
<style lang="scss" scoped>
.user-menu {
  width: max-content;
  display: inline-block;
  margin-left: auto;
  margin-right: 0;

  &__login-btn {
    background: transparent;
    cursor: pointer;
    color: $color-white;
    border: 0;
    padding: 0;
    font-size: 24px;
    line-height: 32px;
    font-weight: 400;
  }
  &__username {
    font-weight: 400;
    font-size: 24px;
    line-height: 32px;
    position: relative;
    width: max-content;

    &.router-link-exact-active {
      @include active-link;
    }
  }

  &__login-label,
  &__username-label {
    @include vp-1023 {
      display: none;
    }
  }

  &__login-btn-icon,
  &__username-icon {
    display: none;

    @include vp-1023 {
      display: block;
    }
  }
}
</style>
