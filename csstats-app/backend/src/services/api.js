import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const api = axios.create({
  baseURL: API_URL
})

export async function fetchPlayerData(input) {
  const { data } = await api.get(`/api/player/${encodeURIComponent(input)}`)
  return data
}