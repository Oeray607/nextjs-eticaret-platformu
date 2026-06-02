import Link from "next/link";
import { getUser } from "@/lib/session";

export default async function Navbar() {
  const user = await getUser();

  return (
    <nav className="bg-white border-b border-slate-200 p-4 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        <Link href="/" className="text-2xl font-black text-slate-900 tracking-tighter">
          NB<span className="text-blue-600">.</span>
        </Link>

        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/profile" className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">
                Merhaba, {user.name}
              </Link>
              {user.role === "SELLER" && (
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">Magaza Panel</span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                Giriş Yap
              </Link>
              <Link href="/register" className="text-sm font-medium text-white bg-slate-900 px-4 py-2 rounded-md hover:bg-slate-800">
                Kayıt Ol
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}