import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-a6c7415f.up.railway.app"
});

export default api;
