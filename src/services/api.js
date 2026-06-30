import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor untuk logging
api.interceptors.request.use(
  config => {
    console.log(`📤 Request: ${config.method.toUpperCase()} ${config.url}`)
    return config
  },
  error => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  response => {
    console.log(`📥 Response: ${response.status} ${response.config.url}`)
    return response
  },
  error => {
    console.error('❌ Response Error:', error.response?.status || error.message)
    return Promise.reject(error)
  }
)

export default api