'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <h1 className="text-2xl font-bold">BuloqShP</h1>
          <nav className="flex items-center gap-6">
            <Link href="#branches" className="hover:text-primary">Filiallar</Link>
            <Link href="#features" className="hover:text-primary">Afzalliklar</Link>
            <Link href="/login">
              <Button variant="outline">Kirish</Button>
            </Link>
            <Link href="/register">
              <Button>Ro‘yxatdan o‘tish</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto flex flex-col items-center justify-center text-center py-20 px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">BuloqShP – Do‘konlar tarmog‘imizga xush kelibsiz</h2>
        <p className="max-w-2xl text-muted-foreground mb-6">
          Sifatli mahsulotlar, qulay joylashuv va do‘stona xizmat – hammasi siz uchun.
        </p>
        <Button size="lg" asChild>
          <Link href="#branches">Filiallarni ko‘rish</Link>
        </Button>
      </section>

      {/* Branches */}
      <section id="branches" className="container mx-auto py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-10">Filiallarimiz</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "BuloqShP Central", address: "Toshkent, Chilonzor", img: "/branch1.jpg" },
            { name: "BuloqShP North", address: "Toshkent, Yunusobod", img: "/branch2.jpg" },
            { name: "BuloqShP South", address: "Toshkent, Sergeli", img: "/branch3.jpg" },
          ].map((branch, idx) => (
            <Card key={idx} className="overflow-hidden">
              {/* <Image src={branch.img} alt={branch.name} className="w-full h-48 object-cover" /> */}
              <CardContent className="p-4">
                <h4 className="font-semibold text-lg">{branch.name}</h4>
                <p className="text-muted-foreground flex items-center gap-2">
                  <MapPin size={16} /> {branch.address}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-muted py-16">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-10">Nega aynan biz?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <ShoppingCart size={32} />, title: "Keng tanlov", desc: "Har xil turdagi mahsulotlar." },
              { icon: <MapPin size={32} />, title: "Qulay joylashuv", desc: "Shahringizning markazida." },
              { icon: <Star size={32} />, title: "Sifatli xizmat", desc: "Har bir mijoz biz uchun muhim." },
            ].map((feature, idx) => (
              <div key={idx} className="text-center space-y-2">
                <div className="flex justify-center text-primary">{feature.icon}</div>
                <h4 className="font-semibold text-lg">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2025 BuloqShP. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#">Facebook</Link>
            <Link href="#">Instagram</Link>
            <Link href="#">Telegram</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
