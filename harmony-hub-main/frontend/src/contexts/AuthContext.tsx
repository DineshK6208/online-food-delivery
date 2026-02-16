import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { User } from "@/types/food";
import { authApi } from "@/lib/api";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    register: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    updateProfile: (updates: Partial<Pick<User, "name" | "phone">>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // On mount, check if a token exists and fetch the profile
    useEffect(() => {
        const token = localStorage.getItem("quickbite-token");
        if (token) {
            authApi
                .getProfile()
                .then((res) => setUser(res.data))
                .catch(() => {
                    localStorage.removeItem("quickbite-token");
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        try {
            const res = await authApi.login({ email, password });
            localStorage.setItem("quickbite-token", res.data.token);
            setUser(res.data.user);
            return { success: true };
        } catch (err: any) {
            const data = err.response?.data;
            let error = "Login failed";
            if (data) {
                if (data.email) error = data.email[0] || data.email;
                else if (data.password) error = data.password[0] || data.password;
                else if (data.non_field_errors) error = data.non_field_errors[0];
            }
            return { success: false, error };
        }
    }, []);

    const register = useCallback(async (name: string, email: string, phone: string, password: string) => {
        try {
            const res = await authApi.register({ name, email, phone, password });
            localStorage.setItem("quickbite-token", res.data.token);
            setUser(res.data.user);
            return { success: true };
        } catch (err: any) {
            const data = err.response?.data;
            let error = "Registration failed";
            if (data) {
                if (data.email) error = Array.isArray(data.email) ? data.email[0] : data.email;
                else if (data.password) error = Array.isArray(data.password) ? data.password[0] : data.password;
                else if (data.non_field_errors) error = data.non_field_errors[0];
            }
            return { success: false, error };
        }
    }, []);

    const logout = useCallback(() => {
        authApi.logout().catch(() => { });
        localStorage.removeItem("quickbite-token");
        setUser(null);
    }, []);

    const updateProfile = useCallback(async (updates: Partial<Pick<User, "name" | "phone">>) => {
        const res = await authApi.updateProfile(updates);
        setUser(res.data);
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};
