import axios from "axios"

const baseURL = "http://localhost:3001/products"

const getAll = async () => {
  try {
    const res = await axios.get(baseURL)
    return res.data
  } catch (error) {
    console.error("Error fetching products:", error)
    throw error
  }
}

const add = async (data) => {
  try {
    const res = await axios.post(baseURL, data)
    return res.data
  } catch (error) {
    console.error("Error adding product: ", error)
    throw error
  }
}

export default { getAll, add }