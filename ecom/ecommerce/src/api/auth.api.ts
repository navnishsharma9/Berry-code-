import {apiClient} from './api-client'
import {LoginRequest,LoginRespone} from '../types/auth.type'
import {API_ENDPOINTS} from './endpoints'

export const authApi = {
    login(credential: LoginRequest){
        return apiClient.post<LoginRespone, LoginRequest>(API_ENDPOINTS.LOGIN_USER, credential)
    }
}