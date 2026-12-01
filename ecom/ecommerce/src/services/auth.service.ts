import { authApi } from "../api/auth.api";
import { LoginRequest } from "../types/auth.type";
import axios, { AxiosError } from "axios";

export const authService = {
    async login(credential: LoginRequest) {
        try {
            const response = await authApi.login(credential);
            if (response.data.status === "success") localStorage.setItem("token", response.data.token);

            return {
                success: true,
                data: response.data,
                message: 'Login successful',
            }
        } catch (error: unknown) {
            const message = "something went wrong";

            if (axios.isAxiosError(error)) message = response?.data?.message || error.message || message;
            else if (error instanceof Error) message = error.message;
            console.error("Login failed:", error);

            return {
                success: false,
                data: null,
                message,
            }
        }
    }
}