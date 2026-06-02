import { Button } from "@/components/ui/button";
import { Montserrat } from "next/font/google";
import Image from "next/image";

export default function Home() {
  return (
<main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 gap-6">
      
      <h1 className="text-4xl font-bold text-blue-600">
        Neredeyse Bedava
      </h1>
      <Button size="lg" className="text-lg px-8">
        Mağazayı Keşfet
      </Button>
    </main>
  );
}
