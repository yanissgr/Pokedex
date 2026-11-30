import axios from "axios"

export const api = axios.create({ baseURL: "https://pokeapi.co/api/v2/pokemon" })

export const commentsApi = axios.create({ baseURL: "https://jsonplaceholder.typicode.com" })
