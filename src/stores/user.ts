import { defineStore } from 'pinia'
import { ref } from 'vue'
import { postData, fetchData } from '@/api/api'
import type { IApiResponse, ILoginResult, IRegistrationResult } from '@/types/response'
import { API_URL, RESPONSE_DATA_TEMPLATE } from '@/api/config'
import { type IUser } from '@/types/user'
import { useRouter } from 'vue-router'

export const useUserStore = defineStore('user', () => {

  const router = useRouter()

  const isCheckingAuth = ref(true);
  const isAuthorized = ref(false)
  const profile = ref<IApiResponse<IUser>>({ ...RESPONSE_DATA_TEMPLATE })
  const loginProcessState = ref<IApiResponse<ILoginResult>>({ ...RESPONSE_DATA_TEMPLATE })
  const registrationProcessState = ref<IApiResponse<IRegistrationResult>>({ ...RESPONSE_DATA_TEMPLATE })

  async function logout() {
    loginProcessState.value.loading = true

    try {
      await fetchData<ILoginResult>(`${API_URL}/auth/logout`)
      loginProcessState.value = { data: null, error: null, loading: false }
      isAuthorized.value = false;
      router.push({ name: 'home' })
    } catch (err: any) {
      console.error('Logout error:', err)
      loginProcessState.value.loading = false
    }
  }

  async function login(creds: FormData): Promise<void> {
    loginProcessState.value = { data: null, error: null, loading: true }

    try {
      const data = await postData<ILoginResult>(`${API_URL}/auth/login`, creds)
      loginProcessState.value = { data, error: null, loading: false }
      await loadProfile()
      isAuthorized.value = true;
    } catch (err: any) {
      console.error('Login error:', err)
      loginProcessState.value = { data: null, error: err.message, loading: false }
    }
  }

  async function register(creds: FormData): Promise<void> {
    registrationProcessState.value = { data: null, error: null, loading: true }
    try {
      const data = await postData<IRegistrationResult>(`${API_URL}/user`, creds)
      registrationProcessState.value = { data, error: null, loading: false }
    } catch (err: any) {
      console.error('Registration error:', err)
      registrationProcessState.value = { data: null, error: err.message, loading: false }
    }
  }

  /**
   * Загружает профиль пользователя из API и обновляет состояние profile.
   *
   * @param silent - Если `true`, функция не будет устанавливать состояние загрузки и обычно используется
   *                 для тихой проверки авторизации (например, проверки куки в браузере при запуске приложения).
   *                 Если `false`, будет установлено состояние загрузки для отображения процесса загрузки.
   * @throws Выбрасывает ошибку, если профиль не удалось загрузить.
   */
  async function loadProfile(silent = false): Promise<void> {
    if (!silent) {
      profile.value.loading = true
    }

    try {
      const data = await fetchData<IUser>(`${API_URL}/profile`)
      profile.value = { data, error: null, loading: false }
    } catch (err: any) {

      if (!silent) {
        console.error('Load user error:', err)
        profile.value = { data: null, error: err.message, loading: false }
        throw new Error(err)
      }
    }
  }

  async function checkAuth(): Promise<void> {
    isCheckingAuth.value = true;
    const silent = true
    await loadProfile(silent);
    if (profile.value.data) {
      isAuthorized.value = true;
    }
    isCheckingAuth.value = false;
  }

  function clearLoginProcessState() {
    loginProcessState.value = { ...RESPONSE_DATA_TEMPLATE }
  }

  function clearRegistrationProcessState() {
    registrationProcessState.value = { ...RESPONSE_DATA_TEMPLATE }
  }

  return {
    isAuthorized,
    profile,
    loginProcessState,
    registrationProcessState,
    login,
    logout,
    register,
    loadProfile,
    clearLoginProcessState,
    clearRegistrationProcessState,
    checkAuth,
    isCheckingAuth,
  }
})

