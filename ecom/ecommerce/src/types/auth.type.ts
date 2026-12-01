interface LoginRequest {
    email: string,
    password:string
}

interface LoginResponse {
    status:string,
    token:string
}

export {
    LoginRequest,
    LoginResponse
}