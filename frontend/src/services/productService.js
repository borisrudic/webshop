import api from './api'

export const getAllProducts = () => api.get('/products')
export const getAllCategories = () => api.get('/products/getAllCategories')
export const getProductsHistory = () => api.get('/products/getProductsHistory')
export const getTotalProfits = () => api.get('/products/getTotalProfits')
export const getByCategory = category => api.get(`/products/getByCategory/${encodeURIComponent(category)}`)
export const searchProducts = query => api.get('/products/search', { params: { query } })
export const sortByLeastExpensive = () => api.get('/products/sortByLeastExpensive')
export const sortByMostExpensive = () => api.get('/products/sortByMostExpensive')
export const updateProduct = (id, action) => api.put('/products/updateProduct', { id, action })
