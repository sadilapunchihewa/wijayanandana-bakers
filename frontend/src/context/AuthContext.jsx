import { useCallback, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import {
  getProfileRequest,
  googleLoginRequest,
  loginRequest,
  registerRequest,
  updateProfileRequest,
} from '../services/authService'
import { isAdminEmail } from '../config/admin'
import { AuthContext } from './authContextCore'

const STORAGE_KEY = 'wijaya_auth'

function readStoredAuth() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { token: null, user: null }

    const parsed = JSON.parse(raw)
    return {
      token: parsed?.token ?? null,
      user: parsed?.user ?? null,
    }
  } catch {
    return { token: null, user: null }
  }
}

export function AuthProvider({ children }) {
  const [initialAuth] = useState(readStoredAuth)
  const [token, setToken] = useState(initialAuth.token)
  const [user, setUser] = useState(initialAuth.user)
  const [loading, setLoading] = useState(Boolean(initialAuth.token))

  useEffect(() => {
    if (!initialAuth.token) return undefined

    let active = true

    getProfileRequest()
      .then((freshUser) => {
        if (!active) return
        setUser(freshUser)
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ token: initialAuth.token, user: freshUser }),
        )
      })
      .catch((error) => {
        if (error?.response?.status === 401) {
          window.localStorage.removeItem(STORAGE_KEY)
          setToken(null)
          setUser(null)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [initialAuth.token])

  useEffect(() => {
    const handleExpiredSession = () => {
      setToken(null)
      setUser(null)
    }

    window.addEventListener('wijaya:auth-expired', handleExpiredSession)
    return () => window.removeEventListener('wijaya:auth-expired', handleExpiredSession)
  }, [])

  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials)
    const payload = {
      token: response.token,
      user: response.user,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    setToken(response.token)
    setUser(response.user)
    return response
  }, [])

  const loginWithGoogle = useCallback(async (credential) => {
    const response = await googleLoginRequest({ credential })
    const payload = {
      token: response.token,
      user: response.user,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    setToken(response.token)
    setUser(response.user)
    return response
  }, [])

  const register = useCallback(async (credentials) => {
    const response = await registerRequest(credentials)
    const payload = {
      token: response.token,
      user: response.user,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    setToken(response.token)
    setUser(response.user)
    return response
  }, [])

  const refreshProfile = useCallback(async () => {
    const freshUser = await getProfileRequest()
    setUser(freshUser)
    if (token) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ token, user: freshUser }),
      )
    }
    return freshUser
  }, [token])

  const updateProfile = useCallback(async (payload) => {
    const freshUser = await updateProfileRequest(payload)
    setUser(freshUser)
    if (token) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ token, user: freshUser }),
      )
    }
    return freshUser
  }, [token])

  const logout = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      isAdmin: Boolean(token && isAdminEmail(user?.email)),
      login,
      loginWithGoogle,
      register,
      refreshProfile,
      updateProfile,
      logout,
    }),
    [login, loading, loginWithGoogle, logout, refreshProfile, register, token, updateProfile, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
}
