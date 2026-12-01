import axios from 'axios';
import {
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse
} from "axios"

export default class ApiClient {
    private client: AxiosInstance;

    constructor(baseURL: string) {
        this.client = axios.create({
            baseURL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        })

        this.client.interceptors.request.use((config:AxiosRequestConfig) => {
            const token = localStorage.getItem('accesstoken')
            if (token) {
                config.headers.set(
                    "Authorization",
                    `Bearer ${token}`
                )
            }
            return AxiosRequestConfig;
        })

        this.client.interceptors.response.use(
            (response: AxiosResponse) => response,
            (error) => {
                console.log("Error! =" , error.message)
                return Promise.reject(error)}
        )

    }

    get<T>(path: string, config?: AxiosRequestConfig) {
        return this.client.get<T>(path, config)
    }

    post<TResponse, ZData = unknown>(path: string, data?: ZData, config?: AxiosRequestConfig) {
        return this.client.post<TResponse>(path, data, config)
    }

    patch<TResponse, ZData = unknown>(path: string, data?: ZData, config?: AxiosRequestConfig) {
        return this.client.patch<TResponse>(path, data, config)
    }

    put<TResponse, ZData = unknown>(path: string, data?: ZData, config?: AxiosRequestConfig) {
        return this.client.put<TResponse>(path, data, config)
    }

    delete<T>(path: string, config?: AxiosRequestConfig) {
        return this.client.delete<T>(path, config)
    }
}

export const apiClient = new ApiClient('http://fake-shop-api.ap-south-1.elasticbeanstalk.com/app/v1/')