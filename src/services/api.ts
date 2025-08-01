import axios from 'axios'
import { API_BASE_URL } from '../config'

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Optional: if your backend uses cookies/sessions
})

export default api
