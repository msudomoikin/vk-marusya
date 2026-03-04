import { ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchData } from '@/api/api'
import { API_URL, RESPONSE_DATA_TEMPLATE } from '@/api/config'
import type { IMovie } from '@/types/movie'
import type { IApiResponse } from '@/types/response'

export const useMoviesStore = defineStore('movies', () => {

    const topTen = ref<IApiResponse<IMovie[]>>({ ...RESPONSE_DATA_TEMPLATE })
    const randomMovie = ref<IApiResponse<IMovie>>({ ...RESPONSE_DATA_TEMPLATE })
    const movie = ref<IApiResponse<IMovie>>({ ...RESPONSE_DATA_TEMPLATE })

    async function getMovieById(id: number): Promise<IMovie> {
        try {
            const data: IMovie = await fetchData<IMovie>(`${API_URL}/movie/${id}`);
            return data;
        } catch (err: any) {
            console.error(`Error fetching movie ${id}:`, err);
            throw err;
        }
    }

    async function loadTopTenMovies(): Promise<void> {
        topTen.value.loading = true

        try {
            const data: IMovie[] = await fetchData<IMovie[]>(`${API_URL}/movie/top10`);

            if (!Array.isArray(data)) {
                throw new Error('Сервер вернул некорректные данные');
            }

            topTen.value = { data, error: null, loading: false }
        } catch (err: any) {
            console.error('Top ten error:', err);
            topTen.value = { data: null, error: err.message, loading: false }
        }
    }

    async function loadRandomMovie(): Promise<void> {
        randomMovie.value.loading = true
        try {
            const data: IMovie = await fetchData<IMovie>(`${API_URL}/movie/random`);
            randomMovie.value = { data, error: null, loading: false }
        } catch (err: any) {
            console.error(err);
            randomMovie.value = { data: null, error: err.message, loading: false }
        }
    }

    async function loadMovie(id: number): Promise<void> {
        movie.value.loading = true
        //check cache
        if (randomMovie.value.data?.id === id) {
            movie.value = { ...randomMovie.value };
            return;
        }

        if (movie.value.data?.id === id) {
            return;
        }

        //request if not in cache
        try {
            const data = await getMovieById(id);
            movie.value = { data, error: null, loading: false }
        } catch (err: any) {
            console.error('Error', err);
            movie.value = { data: null, error: err.message, loading: false }
        }
    }

    return {
        loadTopTenMovies,
        loadRandomMovie,
        loadMovie,
        getMovieById,
        randomMovie,
        movie,
        topTen,
    }
})