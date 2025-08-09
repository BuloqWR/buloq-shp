"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DefaultDashboard() {
  const [time, setTime] = useState(new Date());
  const { user } = useAuth();
  const router = useRouter();



  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);


  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Xush kelibsiz!</h1>
      <p className="text-xl">
        Hozirgi vaqt: {time.toLocaleTimeString()}
      </p>
    </div>
  );
}
