import axios from 'axios'

function getCookie(name) {
  const cookieString = document.cookie || ''
  const cookies = cookieString.split(';').map((cookie) => cookie.trim())
  const cookiePair = cookies.find((cookie) => cookie.startsWith(`${name}=`))
  return cookiePair ? decodeURIComponent(cookiePair.split('=')[1]) : null
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000',
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

api.interceptors.request.use((config) => {
  const token = getCookie('XSRF-TOKEN')
  if (token && config && config.headers) {
    config.headers['X-XSRF-TOKEN'] = token
  }
  return config
})

export function getCsrfCookie() {
  return api.get('/sanctum/csrf-cookie')
}

export function loginUser(payload) {
  return api.post('/api/login', payload)
}

export function registerUser(payload) {
  return api.post('/api/register', payload)
}

export function fetchCurrentUser() {
  return api.get('/api/user')
}

export function logoutUser() {
  return api.post('/api/logout')
}

export function fetchCategories() {
  return api.get('/api/categories')
}

export function createCategory(payload) {
  return api.post('/api/categories', payload)
}

export function removeCategory(id) {
  return api.delete(`/api/categories/${id}`)
}

export function fetchProducts() {
  return api.get('/api/products')
}

export function createProduct(payload) {
  return api.post('/api/products', payload)
}

export function removeProduct(id) {
  return api.delete(`/api/products/${id}`)
}
