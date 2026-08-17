import {
    createContext,
    useState,
    useEffect
} from "react";

import type { ReactNode } from "react";

import type { User } from "../types/User";
import type { LoginResponse } from "../types/LoginResponse";
import { setLogoutFunction } from "../utils/logoutHandler";
import { getCurrentUser } from "../service/authService";
import { logout as logoutApi } from "../service/authService";

export interface AuthContextType {

    user: User | null;
    isAuthenticated: boolean;
    login: (response: LoginResponse) => void;
    logout: () => Promise<void>;
}
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {

    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = (response: LoginResponse) => {

        setUser(response.user);

        localStorage.setItem(
            "user",
            JSON.stringify(response.user)
        );
    };

    const logout = async () => {
        //console.log("AuthContext logout called");
        try {

            await logoutApi();

        } catch (error) {

            //console.log("Logout API failed");

        } finally {

            setUser(null);

            localStorage.removeItem("user");

        }

    };

    const checkCurrentUser = async () => {

        try {

            const currentUser = await getCurrentUser();

            setUser(currentUser);

        } catch (error) {

            // console.log("No active session");

            setUser(null);

        }

    };

    useEffect(() => {

        setLogoutFunction(logout);
        checkCurrentUser();

    }, []);

    return (

        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: user !== null,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>

    );

};