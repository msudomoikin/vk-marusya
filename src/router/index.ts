import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user';
import { useModalStore } from '@/stores/modal';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/HomeView.vue'),
        },
        {
          path: 'genres',
          name: 'genres',
          component: () => import('@/views/GenresView.vue')
        },
        {
          path: 'genres/:slug',
          name: 'genre',
          component: () => import('@/views/GenreView.vue'),
        },
        {
          path: 'movies/:id',
          name: 'movie',
          component: () => import('@/views/MovieView.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          meta: { requiresAuth: true },
          component: () => import('@/views/ProfileView.vue'),
        },
        {
          name: 'not-found',
          path: '/:pathMatch(.*)*',
          component: () => import('@/views/NotFoundView.vue'),
        }
      ]
    },

  ],
})


router.beforeEach(async (to, from, next) => {
  const user = useUserStore();

  // Проверяем авторизацию только один раз
  if (user.isCheckingAuth) {
    await user.checkAuth();
  }

  if (to.meta.requiresAuth && !user.isAuthorized) {
    next(from.path || '/'); // Перенаправляем обратно
  } else {
    next();
  }
});

export default router