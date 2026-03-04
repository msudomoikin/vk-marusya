import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { modal } from '@/types/modals'

export const useModalStore = defineStore('modal', () => {

    const state = ref({
        auth: false,
        trailer: false,
    })

    const currentOpened = ref<modal | null>(null)

    const close = () => {
        if (currentOpened.value) {
            state.value[currentOpened.value] = false
        }
    }

    const open = (modal: modal) => {
        state.value[modal] = true
        currentOpened.value = modal
    }

    return { state, close, open }

})