
import axios from "axios";

const API = axios.create({
    baseURL: "https://winter-kqj9.onrender.com/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;
