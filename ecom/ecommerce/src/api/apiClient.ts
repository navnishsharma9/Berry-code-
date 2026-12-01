import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

export default class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({
      baseURL,
      timeout: 8000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        console.error('API Error:', error?.message ?? error);
        return Promise.reject(error);
      }
    );
  }

  get<T>(path: string, config?: AxiosRequestConfig) {
    return this.client.get<T>(path, config);
  }

  post<TResponse, TData = unknown>(
    path: string,
    data?: TData,
    config?: AxiosRequestConfig
  ) {
    return this.client.post<TResponse>(path, data, config);
  }

  patch<TResponse, TData = unknown>(
    path: string,
    data?: TData,
    config?: AxiosRequestConfig
  ) {
    return this.client.patch<TResponse>(path, data, config);
  }

  put<TResponse, TData = unknown>(
    path: string,
    data?: TData,
    config?: AxiosRequestConfig
  ) {
    return this.client.put<TResponse>(path, data, config);
  }

  delete<T>(path: string, config?: AxiosRequestConfig) {
    return this.client.delete<T>(path, config);
  }
}

export const apiClient = new ApiClient(
  'http://fake-shop-api.ap-south-1.elasticbeanstalk.com/app/v1/'
);
