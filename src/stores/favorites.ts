import { API_URL } from "@/api/config";
import { defineStore } from "pinia";
import { ref } from "vue";
import { postData, deleteData } from "@/api/api";
import type { IMovie } from "@/types/movie";
import type { IApiResponse } from "@/types/response";
import { RESPONSE_DATA_TEMPLATE } from "@/api/config";
import { useUserStore } from "@/stores/user";
import { useMoviesStore } from "./movies";
import { useModalStore } from "./modal";

const modal = useModalStore()
const user = useUserStore();

export const useFavoritesStore = defineStore("favorites", () => {
    const movies = ref<IApiResponse<IMovie[]>>({ ...RESPONSE_DATA_TEMPLATE })

    async function add(movieId: number) {
        if (!user.isAuthorized) {
            modal.open('auth')
            return
        }

        try {
            await postData(`${API_URL}/favorites`, { id: movieId.toString() });
            await user.loadProfile();
        } catch (err) {
            console.error("Failed to add favorite:", err);
            throw new Error("Error adding favorite");
        }
    }

    async function remove(movieId: number) {
        if (!user.isAuthorized) {
            modal.open('auth')
            return
        }

        try {
            await deleteData(`${API_URL}/favorites/${movieId.toString()}`, {});

            // Убираем фильм из локального стейта, чтобы уи выглядел ок
            if (movies.value.data) {
                movies.value.data = movies.value.data.filter(movie => movie.id !== movieId);
            }

            // Обновляем профиль
            user.loadProfile()
        } catch (err) {
            console.error("Failed to remove favorite:", err);
            throw new Error("Error removing favorite");
        }
    }

    const isFavorite = (movieId: number) => {
        const favorites = user.profile.data?.favorites;

        if (!favorites) {
            return false;
        }
        return Object.values(favorites).includes(movieId.toString());
    };

    async function load(remove: boolean): Promise<void> {
        const ids = user.profile.data?.favorites;

        if (!ids || ids.length === 0) {
            movies.value = { data: [], error: null, loading: false };
            return;
        }

        //cache
        if (movies.value.data && movies.value.data?.length > 0 && !remove) {
            return
        }

        try {
            movies.value.loading = true;
            const moviesStore = useMoviesStore();
            const moviePromises = ids.map(id => moviesStore.getMovieById(Number(id)));
            const data = await Promise.all(moviePromises);
            movies.value = { data, error: null, loading: false };
        } catch (err: any) {
            movies.value = { data: null, error: 'Не удалось загрузить избранные фильмы', loading: false };
        }
    }

    return {
        add,
        remove,
        isFavorite,
        load,
        movies,
    };
});