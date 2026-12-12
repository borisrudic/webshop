import axios from 'axios'
import { message } from 'ant-design-vue'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000'
})

api.interceptors.request.use(config => {
    const user = JSON.parse(localStorage.getItem('user'))
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`
    return config
})

api.interceptors.response.use(response => response.data, error => {
    if (error.response?.status === 401 && error.config.url.startsWith('/products')) {
        localStorage.removeItem('user')
        window.location.replace('/login')
    } else if (error.config?.method === 'get') {
        message.error('Učitavanje podataka nije uspelo.')
    }
    return Promise.reject(error)
})

export default api
