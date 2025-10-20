import axios from 'axios'
import { useAuthStore } from './store'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth interceptor
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface GenerateRequest {
  prompt: string
  max_tokens?: number
  model?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
}

export const authAPI = {
  login: async (data: LoginRequest) => {
    const response = await api.post('/auth/login', data)
    return response.data
  },
  register: async (data: RegisterRequest) => {
    const response = await api.post('/auth/register', data)
    return response.data
  },
  verifyToken: async () => {
    const response = await api.post('/auth/verify-token')
    return response.data
  },
}

export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/users/me')
    return response.data
  },
  getStats: async () => {
    const response = await api.get('/users/stats')
    return response.data
  },
}

export const aiAPI = {
  generate: async (data: GenerateRequest) => {
    const response = await api.post('/ai/generate', data)
    return response.data
  },
  getModels: async () => {
    const response = await api.get('/ai/models')
    return response.data
  },
}

export const generateContent = aiAPI.generate