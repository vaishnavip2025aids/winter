
import axios from "axios";

const API = axios.create({
    baseURL: "https://winter-kqj9.onrender.com/" || "http://localhost:3000/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;
