"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { cookies } from "next/headers";

export async function registerUser(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });
    if (existingUser) {
      return { error: "Bu e-posta adresi sistemde zaten kayıtlı!" };
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: hashedPassword,
      },
    });
    return { success: "Kayıt işlemi başarıyla tamamlandı!" };

  } catch (error) {
console.error("KAYIT HATASI DETAYI:", error); 
    return { error: "Bir hata oluştu, lütfen tekrar deneyin." };
  }
}
export async function loginUser(formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const user = await prisma.user.findUnique({ where: { email: email } });
    if (!user) {
      return { error: "Bu e-posta adresiyle kayıtlı bir hesap bulunamadı." };
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return { error: "Şifre hatalı, lütfen tekrar deneyin." };
    }

    const secretKey = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = await new SignJWT({ 
      id: user.id, 
      name: user.name, 
      email: user.email, 
      role: user.role 
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(secretKey);

    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true, 
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: "Giriş başarılı! Yönlendiriliyorsunuz..." };

  } catch (error) {
    console.error("GİRİŞ HATASI DETAYI:", error);
    return { error: "Giriş yapılırken bir hata oluştu." };
  }
}