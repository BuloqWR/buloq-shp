'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Eye, EyeOff } from 'lucide-react';

function Notification({ message, type = 'error', onClose }: { message: string; type?: 'error' | 'success'; onClose: () => void }) {
    return (
        <div
            className={`fixed top-4 right-4 px-4 py-2 rounded shadow text-white ${type === 'error' ? 'bg-red-600' : 'bg-green-600'
                }`}
            onClick={onClose}
            style={{ cursor: 'pointer', zIndex: 9999 }}
        >
            {message}
        </div>
    );
}

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [notification, setNotification] = useState<{ message: string; type?: 'error' | 'success' } | null>(null);

    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setNotification(null);

        if (password !== confirmPassword) {
            setNotification({ message: "Parollar mos emas", type: 'error' });
            return;
        }

        try {
            // Ro'yxatdan o'tish API chaqiruvini amalga oshirish
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, name, password }),
            });

            if (res.ok) {
                // Ro'yxatdan o'tish muvaffaqiyatli bo'lsa, login qilamiz
                await login(email, password);
                setNotification({ message: "Ro'yxatdan o'tdingiz!", type: 'success' });
                setTimeout(() => router.push('/dashboard'), 1500);
            } else if (res.status === 400) {
                setNotification({ message: "Bu email bilan ro'yxatdan o'tilgan. Iltimos, tizimga kiring.", type: 'error' });
                setTimeout(() => router.push('/login'), 1500);
            } else {
                setNotification({ message: "Xatolik yuz berdi", type: 'error' });
            }
        } catch (error) {
            setNotification({ message: "Server bilan bog'lanishda muammo yuz berdi", type: 'error' });
            console.error(error);
        }
    };

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-background px-4">
                <Card className="w-full max-w-md shadow-xl border border-border">
                    <CardHeader>
                        <CardTitle className="text-center text-2xl font-bold">Ro‘yxatdan o‘tish</CardTitle>
                    </CardHeader>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="name">Ism</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Ismingiz"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Parol</Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="********"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-2 top-1/2 -translate-y-1/2"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Parolni qayta kiriting</Label>
                                <Input
                                    id="confirmPassword"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="********"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" size="lg">Ro‘yxatdan o‘tish</Button>
                        </CardContent>
                        <CardFooter className="flex flex-col space-y-2 text-sm text-muted-foreground">
                            <p>
                                Akkountingiz bormi?{' '}
                                <Link href="/login" className="text-primary hover:underline">Kirish</Link>
                            </p>
                        </CardFooter>
                    </form>
                </Card>
            </div>

            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={() => setNotification(null)}
                />
            )}
        </>
    );
}
