import { apiClient } from './apiClient'

const normalizeEmail = (email = '') => email.trim().toLowerCase()

export async function registerRequest({ name, email, password }) {
  const { data } = await apiClient.post('/auth/register', {
    name,
    email: normalizeEmail(email),
    password,
  })

  if (!data?.success) {
    throw new Error(data?.message || 'Registration failed')
  }

  return {
    token: data.token,
    user: data.user,
  }
}

export async function loginRequest({ email, password }) {
  const { data } = await apiClient.post('/auth/login', {
    email: normalizeEmail(email),
    password,
  })

  if (!data?.success) {
    throw new Error(data?.message || 'Login failed')
  }

  return {
    token: data.token,
    user: data.user,
  }
}

export async function googleLoginRequest({ credential }) {
  const { data } = await apiClient.post('/auth/google', {
    credential,
  })

  if (!data?.success) {
    throw new Error(data?.message || 'Google login failed')
  }

  return {
    token: data.token,
    user: data.user,
  }
}

export async function getProfileRequest() {
  const { data } = await apiClient.get('/user/profile')
  if (!data?.success) {
    throw new Error(data?.message || 'Unable to load profile')
  }
  return data.user
}

export async function updateProfileRequest(payload) {
  const nextPayload = {
    ...payload,
    email: payload.email ? normalizeEmail(payload.email) : payload.email,
  }
  const { data } = await apiClient.put('/user/profile', nextPayload)
  if (!data?.success) {
    throw new Error(data?.message || 'Unable to update profile')
  }
  return data.user
}
