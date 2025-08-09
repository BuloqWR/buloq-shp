'use client';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';

export default function Sidebar() {
    const { user } = useAuth();

    const menu = {
        director: [
            { name: 'Statistika', href: '/dashboard' },
            { name: 'Foydalanuvchilar', href: '/dashboard/users' },
            { name: 'Do‘konlar', href: '/dashboard/stores' },
            { name: 'Mahsulotlar', href: '/dashboard/products' },
        ],
        manager: [
            { name: 'Mahsulotlar', href: '/dashboard/products' },
            { name: 'Buyurtmalar', href: '/dashboard/orders' },
        ],
        cashier: [
            { name: 'Kassa', href: '/dashboard/cash' },
            { name: 'Buyurtmalar', href: '/dashboard/orders' },
        ],
    };

    if (!user) return null;

    return (
        <aside className="w-64 bg-card border-r p-4">
            <nav className="space-y-2">
                {menu[user.role].map((item) => (
                    <Link key={item.href} href={item.href} className="block p-2 rounded hover:bg-muted">
                        {item.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
