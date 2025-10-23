import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

http.interceptors.request.use((config) => {
  // attach token if needed
  const token = localStorage.getItem('token')
  if (token) {
    config.headers = config.headers || {}
    ;(config.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    // simple error normalization
    const message = error?.response?.data?.message || error.message || 'Unknown error'
    return Promise.reject(new Error(message))
  }
)

export default http
