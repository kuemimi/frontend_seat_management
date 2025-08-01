import api from './api'

export const healthCheck = () => api.get('/')
