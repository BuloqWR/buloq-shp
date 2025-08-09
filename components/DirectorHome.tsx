// components/DirectorHome.tsx
import React from "react";

type Stats = {
    totalUsers: number;
    totalSales: number;
    inventoryStatus: string;
};

interface DirectorHomeProps {
    stats: Stats;
}

export default function DirectorHome({ stats }: DirectorHomeProps) {
    return (
        <section className="p-6 bg-green-500 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4">Umumiy Statistikalar</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Foydalanuvchilar soni: {stats.totalUsers}</li>
                <li>Jami savdo: ${stats.totalSales.toLocaleString()}</li>
                <li>Inventar holati: {stats.inventoryStatus}</li>
            </ul>
        </section>
    );
}
