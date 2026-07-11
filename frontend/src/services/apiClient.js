import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
})

apiClient.interceptors.request.use(
  (config) => {
    const stored = window.localStorage.getItem('wijaya_auth')
    if (stored) {
      try {
        const { token } = JSON.parse(stored)
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      } catch {
        // ignore
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const isUnauthorized = error?.response?.status === 401
    const isAuthRequest = error?.config?.url?.startsWith('/auth/')

    if (isUnauthorized && !isAuthRequest) {
      window.localStorage.removeItem('wijaya_auth')
      window.dispatchEvent(new Event('wijaya:auth-expired'))
    }

    return Promise.reject(error)
  },
)
