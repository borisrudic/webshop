import api from './api'

async function submit(path, email, password) {
    try {
        return await api.post(path, { email, password })
    } catch (error) {
        return { error: error.response?.data?.error || 'Server nije dostupan.' }
    }
}

export async function login(email, password) {
    const user = await submit('/auth/login', email, password)
    if (user.token) localStorage.setItem('user', JSON.stringify(user))
    return user
}

export function register(email, password) {
    return submit('/auth/register', email, password)
}
