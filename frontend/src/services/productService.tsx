import axios from "axios"

const baseURL = "http://localhost:3001/products"

const api = axios.create({baseURL})

const getProducts = async () => {
  try {
    const res = await api.get("/products")
    return res.data
  } catch (error) {
    console.error("Error fetching products:", error)
    throw error
  }
}

export { getProducts }