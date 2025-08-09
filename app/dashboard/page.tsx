"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";

export default function DashboardPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push("/login");
            return;
        }

        // Role bo'lmasa default sahifaga
        if (!user.role) {
            router.push("/dashboard/default");
            return;
        }

        // Role bo'yicha yo'naltirish
        switch (user.role) {
            case "cashier":
                router.push("/dashboard/cashier");
                break;
            case "manager":
                router.push("/dashboard/manager");
                break;
            case "director":
                router.push("/dashboard/director");
                break;
            default:
                router.push("/dashboard/default");
        }
    }, [user, router]);

    return null; // Routing davomida hech nima ko'rsatilmaydi
}
