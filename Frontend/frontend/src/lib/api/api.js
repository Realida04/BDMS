// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: "https://localhost:7129/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default axiosInstance;


export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest(endPoint, options ={}){
    const res = await fetch(`${API_BASE_URL}${endPoint}`,{
        headers:{
            "Content-Type" : "application/json",
            ...options.headers
        },
        credentials:"include",
        ...options,
  body: options.body ? JSON.stringify(options.body) : undefined,
    })
    const data  = await res.json().catch(()=>({}))
    if(!res.ok){
        throw new Error(data.message || "Something went wrong")
    }
    return data;
} 