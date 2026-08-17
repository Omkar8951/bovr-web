import axios from 'axios';
import { logoutUser } from "../utils/logoutHandler";
import { toast } from "react-toastify";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

//response interceptors
api.interceptors.response.use(
    (response) => response,
    (error) => {

        const status = error.response?.status;
        const skipAuthErrorHandling =
            error.config?.skipAuthErrorHandling;

        if (status === 401 && !skipAuthErrorHandling) {

            toast.error("Your session has expired. Please login again.");

            void logoutUser();

        } else if (status !== 401) {

            const errorResponse = error.response?.data;

            if (errorResponse?.message) {
                toast.error(errorResponse.message);
            } else {
                toast.error("Something went wrong.");
            }
        }

        return Promise.reject(error);
    }
);//response interceptors

export default api;