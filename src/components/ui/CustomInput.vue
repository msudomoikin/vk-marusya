<template>
  <div
    :class="['custom-input', props.theme ? `custom-input--${props.theme}` : '']"
  >
    <IconComponent
      :icon="props.icon"
      v-if="props.icon"
      class="custom-input__icon"
      :opacity="iconOpacity"
    />
    <input
      class="custom-input__field"
      :type="props.type"
      :placeholder="props.placeholder"
      :name="props.name"
      :autocomplete="props.autocomplete"
      :theme="props.theme"
      :required="props.required"
      v-model="model"
    />
  </div>
</template>
<script setup lang="ts">
//https://ru.vuejs.org/guide/components/v-model.html#usage-with-v-model
import IconComponent from "@/components/ui/IconComponent.vue";
import { watch } from "vue";

const emit = defineEmits(["input", "blur"]);
const model = defineModel();

const props = defineProps({
  icon: {
    type: String,
    required: false,
  },
  autocomplete: {
    type: String,
    required: false,
    default: "off",
  },
  iconOpacity: {
    type: Number,
    required: false,
    default: 0.4,
  },
  type: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    required: false,
  },
  name: {
    type: String,
    required: false,
  },
  theme: {
    type: String,
    required: false,
  },
  required: {
    type: Boolean,
    required: false,
  },
});

watch(model, (newValue) => {
  emit("input", newValue);
});
</script>
<style lang="scss" scoped>
.custom-input {
  position: relative;
  color: $color-black;
  height: 100%;

  &__icon {
    position: absolute;
    top: 50%;
    left: 16px;
    transform: translateY(-50%);
  }

  &__field {
    padding: 12px 16px 12px 52px;
    border: 0;
    border-radius: 8px;
    width: 100%;
    height: 100%;
    border: 1px solid $color-black-40;

    &::placeholder {
      color: $color-black-40;
      font-size: 18px;
      line-height: 24px;
    }

    &:focus-within {
      outline: none;
    }
  }

  &--dark {
    color: $color-white;

    .custom-input__field {
      border: none;
      background-color: $color-montana;
      color: $color-white;

      &::placeholder {
        color: $color-white-50;
      }
    }
  }

  &.error {
    .custom-input__icon {
      color: $color-retro-coral;
    }
    .custom-input__field {
      border-color: $color-retro-coral;
      &::placeholder {
        color: $color-retro-coral;
      }
    }
  }
}
</style>
