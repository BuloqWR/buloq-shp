"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import DirectorHome from "@/components/DirectorHome";

export default function DirectorDashboard() {
    const { user } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState<{ totalUsers: number; totalSales: number; inventoryStatus: string } | null>(null);
    const { logout } = useAuth();


    useEffect(() => {
        if (user === undefined) return; // ma'lumot hali yuklanmoqda

        if (user === null) {
            router.push("/login");
            return;
        }

        if (user.role !== "director") {
            router.push("/dashboard/default");
            return;
        }

        // Statistikani olish
        setStats({
            totalUsers: 150,
            totalSales: 23000,
            inventoryStatus: "Barqaror",
        });
    }, [user, router]);

    if (user === undefined || !stats) {
        return <p>Yuklanmoqda...</p>;
    }

    if (user === null || user.role !== "director") {
        // Yo'naltirish useEffect ichida bajariladi, shu yerda null qaytariladi
        return null;
    }

    return (<div className="flex min-h-screen">
        <nav className="w-64 bg-blue-800 text-white flex flex-col justify-between p-6">
            <div>
                <h2 className="text-3xl font-bold mb-10 cursor-pointer" onClick={() => router.push("/dashboard/director")}>
                    Direktor Panel
                </h2>

                <ul className="space-y-4">
                    <li
                        className="cursor-pointer hover:bg-gray-700 rounded px-3 py-2"
                        onClick={() => router.push("/dashboard/director")}
                    >
                        Bosh sahifa
                    </li>
                    <li
                        className="cursor-pointer hover:bg-gray-700 rounded px-3 py-2"
                        onClick={() => router.push("/dashboard/director/users")}
                    >
                        Xodimlar ro'yxati
                    </li>
                    <li
                        className="cursor-pointer hover:bg-gray-700 rounded px-3 py-2"
                        onClick={() => router.push("/dashboard/director/users/new")}
                    >
                        Yangi xodim qo'shish
                    </li>
                    <li
                        className="cursor-pointer hover:bg-gray-700 rounded px-3 py-2"
                        onClick={() => router.push("/dashboard/director/reports/financial")}
                    >
                        Moliyaviy hisobotlar
                    </li>
                    <li
                        className="cursor-pointer hover:bg-gray-700 rounded px-3 py-2"
                        onClick={() => router.push("/dashboard/director/reports/sales")}
                    >
                        Sotuvlar hisobotlari
                    </li>
                    <li
                        className="cursor-pointer hover:bg-gray-700 rounded px-3 py-2"
                        onClick={() => router.push("/dashboard/director/settings")}
                    >
                        Sozlamalar
                    </li>
                </ul>
            </div>

            <button
                onClick={() => {
                    logout();
                    router.push("/login");
                }}
                className="bg-red-600 rounded px-4 py-2 hover:bg-red-700"
            >
                Chiqish
            </button>
        </nav>
        <main className="flex-1 p-6 bg-blue-300">
            <DirectorHome stats={stats} />
        </main>
    </div>
    );
}
