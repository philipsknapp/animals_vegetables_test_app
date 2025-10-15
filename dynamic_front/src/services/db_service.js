const baseURL = "/api"
import axios from "axios"

async function getAll(path) {
  const data = await axios.get(baseURL + path)
  return data
}

async function create(path, reqData) {
  const data = await axios.post(baseURL + path, reqData)
  return data
}

export default { getAll, create }