"use client";

import { useState } from "react";
import { registerUser } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const [message, setMessage] = useState({ type: "", text: "" });


  async function handleSubmit(event) {
    event.preventDefault();
    setMessage({ type: "", text: "" });

    const formData = new FormData(event.currentTarget);
    const response = await registerUser(formData);

    if (response.error) {
      setMessage({ type: "error", text: response.error });
    } else if (response.success) {
      setMessage({ type: "success", text: response.success });
      event.target.reset();
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Aramıza Katıl</h1>
          <p className="text-slate-500">Neredeyse Bedava (NB) dünyasına adım at!</p>
        </div>

        {message.text && (
          <div className={`p-4 mb-6 rounded-md text-sm font-medium ${message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-2">
            <Label htmlFor="name">Ad Soyad</Label>

            <Input id="name" name="name" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-posta Adresi</Label>
            <Input id="email" name="email" type="email" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Şifre</Label>
            <Input id="password" name="password" type="password" placeholder="••••" required />
          </div>

          <Button type="submit" className="w-full text-md py-6">
            Kayıt Ol
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Zaten hesabın var mı? <a href="/login" className="text-blue-600 hover:underline font-semibold">Giriş Yap</a>
        </div>
      </div>
    </div>
  );
}