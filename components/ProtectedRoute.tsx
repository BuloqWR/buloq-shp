// components/ProtectedRoute.tsx
'use client'
import React, { ReactNode, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

interface Props {
    children: ReactNode;
    allowedRoles: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push('/login');
        } else if (!allowedRoles.includes(user.role)) {
            router.push('/unauthorized'); // bu sahifa yaratishingiz mumkin
        }
    }, [user, router, allowedRoles]);

    if (!user || !allowedRoles.includes(user.role)) {
        return null; // loading yoki boshqa ko‘rsatish mumkin
    }

    return <>{children}</>;
}
