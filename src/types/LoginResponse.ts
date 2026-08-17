import type { User } from "./User";

export interface LoginResponse {
    requestStatus: string;
    message: string;
    token: string;
    user: User | null;
}