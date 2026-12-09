
import axios from "axios";

const API = axios.create({
    baseURL: "https://winter-frontent.vercel.app" || "http://localhost:3000/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;
