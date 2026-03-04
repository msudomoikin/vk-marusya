import { defineStore } from 'pinia'
import { fetchData } from '@/api/api'
import { API_URL, RESPONSE_DATA_TEMPLATE } from '@/api/config'
import type { Genre } from '@/types/genres'
import { ref } from 'vue'
import type { IApiResponse } from '@/types/response'
import type { IMovie } from '@/types/movie'

interface IGenreMovies {
    movies: IApiResponse<IMovie[]>
    displayCount: number
    currentPage: number
    hasMore: boolean
    loadingMore: boolean
}

const GENRE_MOVIES_TEMPLATE = {
    movies: { ...RESPONSE_DATA_TEMPLATE },
    displayCount: 0,
    currentPage: 0,
    hasMore: true,
    loadingMore: false
}

const COUNT = 15

export const useGenresStore = defineStore('genres', () => {

    const genres = ref<Record<string, IGenreMovies>>({})

    const names: Genre[] = [
        {
            id: 1,
            slug: "drama",
            nameRu: "Драма",
        },
        {
            id: 2,
            slug: "comedy",
            nameRu: "Комедия",
        },
        {
            id: 3,
            slug: "mystery",
            nameRu: "Детектив",
        },
        {
            id: 4,
            slug: "family",
            nameRu: "Семейное",
        },
        {
            id: 5,
            slug: "history",
            nameRu: "Историческое",
        },
        {
            id: 6,
            slug: "thriller",
            nameRu: "Триллер",
        },
        {
            id: 7,
            slug: "scifi",
            nameRu: "Фантастика",
        },
        {
            id: 8,
            slug: "adventure",
            nameRu: "Приключения",
        },
    ];


    async function loadMovies(genreSlug: string): Promise<void> {



        if (!genres.value[genreSlug]) {
            genres.value[genreSlug] = { ...GENRE_MOVIES_TEMPLATE }
        }

        const genre = genres.value[genreSlug];
        genre.movies.loading = true;

        try {
            const data: IMovie[] = await fetchData<IMovie[]>(`${API_URL}/movie?count=${COUNT}&genre=${genreSlug}&page=${genre.currentPage}`);

            if (!Array.isArray(data)) {
                throw new Error('Сервер вернул некорректные данные');
            }

            genre.movies = { data, error: null, loading: false }
        } catch (err: any) {
            console.error(`Error loading movies for genre ${genreSlug}:`, err);
            genre.movies = { data: null, error: err.message, loading: false }
        }
        genre.displayCount += 15;
        genre.currentPage++
    }

    async function loadMoreMovies(genreSlug: string) {
        console.log(genreSlug);
        const genre = genres.value[genreSlug]
        console.log(genre);

        if (!genre || genre.loadingMore || !genre.hasMore || !genre.movies.data) {
            console.log('some not right early exit')
            return
        }

        const { movies, displayCount, currentPage } = genre

        const availableToShow = movies.data!.length - displayCount

        if (availableToShow < 10) {
            genre.loadingMore = true

            try {
                const newMovies: IMovie[] = await fetchData<IMovie[]>(
                    `${API_URL}/movie?count=15&page=${currentPage}&genre=${genreSlug}`
                )

                if (!Array.isArray(newMovies)) {
                    throw new Error('Сервер вернул некорректные данные')
                }

                // Добавляем в буфер
                genre.movies.data.push(...newMovies)
                genre.currentPage++

                // Если получили меньше 15 - это конец
                if (newMovies.length < 15) {
                    genre.hasMore = false
                }

                genre.loadingMore = false
            } catch (err: any) {
                console.error(`Error loading more movies:`, err)
                genre.movies.error = err.message
                genre.loadingMore = false
                genre.hasMore = false
                return
            }
        }

        const newDisplayCount = Math.min(
            displayCount + 10,
            genre.movies.data.length
        )

        genre.displayCount = newDisplayCount

        if (newDisplayCount >= genre.movies.data.length && !genre.hasMore) {
            genre.hasMore = false
        }
    }



    function getMoviesByGenre(slug: string): IGenreMovies {
        return genres.value[slug] || GENRE_MOVIES_TEMPLATE
    }

    return {
        names,
        genres,
        loadMovies,
        getMoviesByGenre,
        loadMoreMovies
    }
})
