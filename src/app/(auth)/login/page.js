"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [message, setMessage] = useState({ type: "", text: "" });
  const router = useRouter(); 

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage({ type: "", text: "" });

    const formData = new FormData(event.currentTarget);
    const response = await loginUser(formData);

    if (response.error) {
      setMessage({ type: "error", text: response.error });
    } else if (response.success) {
      setMessage({ type: "success", text: response.success });
      
      setTimeout(() => {
        router.push("/");
      }, 1000);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Hoş Geldin</h1>
          <p className="text-slate-500">Hesabına giriş yap</p>
        </div>

        {message.text && (
          <div className={`p-4 mb-6 rounded-md text-sm font-medium ${message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">E-posta Adresi</Label>
            <Input id="email" name="email" type="email" placeholder="ornek@mail.com" required />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Şifre</Label>
              <a href="#" className="text-xs text-blue-600 hover:underline">Şifremi Unuttum</a>
            </div>
            <Input id="password" name="password" type="password" placeholder="••••" required />
          </div>

          <Button type="submit" className="w-full text-md py-6">
            Giriş Yap
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Henüz hesabın yok mu? <a href="/register" className="text-blue-600 hover:underline font-semibold">Kayıt Ol</a>
        </div>
      </div>
    </div>
  );
}