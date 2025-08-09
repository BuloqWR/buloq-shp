"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
    id: string;
    email: string;
    role: "director" | "manager" | "cashier" | "customer" | null;
    name?: string;
}

interface AuthContextType {
    user: User | null | undefined;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null | undefined>(undefined);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("user");
            if (storedUser && storedUser !== "undefined") {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        } catch (e) {
            console.error("Error parsing user from localStorage", e);
            localStorage.removeItem("user");
            setUser(null);
        }
    }, []);

    const login = async (email: string, password: string) => {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Login failed");
        }

        const data = await res.json();

        const safeUser: User = {
            id: data.id,
            email: data.email,
            role: data.role || null,
            name: data.name || "",
        };

        setUser(safeUser);
        localStorage.setItem("user", JSON.stringify(safeUser));
    };


    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
