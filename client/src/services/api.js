import axios from "axios";
export const API = axios.create({baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000"});
API.interceptors.request.use(config => {try {const user=JSON.parse(localStorage.getItem("user"));if(user?.token)config.headers.Authorization=`Bearer ${user.token}`;}catch{} return config;});
API.interceptors.response.use(r=>r,e=>{if(e.response?.status===401 && !e.config?.url?.startsWith('/auth/')){localStorage.removeItem('user');window.location.assign('/login');}return Promise.reject(e);});
