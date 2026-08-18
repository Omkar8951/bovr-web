import api from "./api";
import type { LoginRequest } from "../types/LoginRequest";
import type { LoginResponse } from "../types/LoginResponse";

export const login = async (
    request: LoginRequest
): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
        "/login",
        request
    );
    return response.data;
};

export const getCurrentUser = async () => {
    console.log("calling auth me");
    const response = await api.get("/auth/me", {
        skipAuthErrorHandling: true,
    });

    return response.data;
};

export const logout = async (): Promise<void> => {

    await api.post("/logout");

};