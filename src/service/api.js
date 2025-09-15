import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:1328/doc_v1", 
  headers: {
    "Content-Type": "application/json",
  },
})

export default api
