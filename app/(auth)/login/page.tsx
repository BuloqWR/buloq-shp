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

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [notification, setNotification] = useState<{ message: string; type?: 'error' | 'success' } | null>(null);

    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setNotification(null);

        try {
            await login(email, password);
            setNotification({ message: "Tizimga muvaffaqiyatli kirdingiz!", type: 'success' });
            setTimeout(() => router.push('/dashboard'), 1500);
        } catch {
            setNotification({ message: "Email yoki parol noto‘g‘ri", type: 'error' });
        }
    };

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-background px-4">
                <Card className="w-full max-w-md shadow-xl border border-border">
                    <CardHeader>
                        <CardTitle className="text-center text-2xl font-bold">Tizimga kirish</CardTitle>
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
                            <Button type="submit" className="w-full" size="lg">Kirish</Button>
                        </CardContent>
                        <CardFooter className="flex flex-col space-y-2 text-sm text-muted-foreground">
                            <p>
                                Akkountingiz yo‘qmi?{' '}
                                <Link href="/register" className="text-primary hover:underline">Ro‘yxatdan o‘tish</Link>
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
