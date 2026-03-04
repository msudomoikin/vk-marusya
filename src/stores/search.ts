import { ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchData } from '@/api/api'
import { API_URL, RESPONSE_DATA_TEMPLATE } from '@/api/config'
import type { IMovie } from '@/types/movie'
import type { IApiResponse } from '@/types/response'

export const useSearchStore = defineStore('search', () => {
    const isSearchBarOpen = ref(false)
    const results = ref<IApiResponse<IMovie[]>>({ ...RESPONSE_DATA_TEMPLATE })
    const inputValue = ref('')

    async function byTitle(title: string) {
        console.log('trigger search');
        clear();
        results.value.loading = true

        try {
            const data: IMovie[] = await fetchData<IMovie[]>(`${API_URL}/movie?title=${title}&count=5`);

            if (!Array.isArray(data)) {
                throw new Error('Сервер вернул некорректные данные');
            }

            results.value = { data, error: null, loading: false }
        } catch (err: any) {
            console.error('Search error:', err);
            results.value = { data: null, error: err.message, loading: false }
        }
    }

    function clear() {
        results.value = { ...RESPONSE_DATA_TEMPLATE }
    }

    function closeSearchBar() {
        isSearchBarOpen.value = false;
        inputValue.value = '';
        clear();
    }

    return {
        byTitle,
        results,
        clear,
        isSearchBarOpen,
        closeSearchBar,
        inputValue
    }
})