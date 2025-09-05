import axios from "axios";

const api = axios.create({
  baseURL: "http://54.89.57.10:5000/api",  // ✅ correct
});

export default api;   // <-- ✅ ADD THIS LINE
