import { computed } from "vue";
import { defineStore } from "pinia";
import { useWindowSize as vueUseWindowSize } from "@vueuse/core";

const TABLET_WIDTH = 1024;
const MOBILE_WIDTH = 767;

export const useDisplayStore = defineStore("display", () => {
    const { width: windowWidth } = vueUseWindowSize();

    const isTablet = computed(() => {
        return windowWidth.value < TABLET_WIDTH && windowWidth.value > MOBILE_WIDTH;
    });

    const isMobile = computed(() => {
        return windowWidth.value < MOBILE_WIDTH;
    });

    const isDesktop = computed(() => {
        return windowWidth.value >= TABLET_WIDTH;
    });

    return {
        windowWidth,
        isTablet,
        isMobile,
        isDesktop,
    };
});