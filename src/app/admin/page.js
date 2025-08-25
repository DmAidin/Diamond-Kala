// src/app/admin/page.js
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/login");
  if (session.user.role !== "admin") redirect("/unauthorized");

  const stats = {
    usersCount: 256,
    productsCount: 34,
    ordersCount: 78,
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-cyan-200 via-sky-300 to-blue-200 text-blue-900 font-sans relative overflow-hidden">
      {/* حباب‌های تزئینی */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-white/40 rounded-full animate-bubble shadow"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${4 + Math.random() * 5}s`,
              animationDelay: `${Math.random() * 3}s`,
              bottom: `-${Math.random() * 20}px`,
            }}
          ></div>
        ))}
      </div>

      {/* Main Content رو اول قرار دادیم */}
      <main className="flex-1 p-8 space-y-10 relative z-10">
        {/* Header */}
        <header className="flex justify-between items-start border-b border-blue-300/50 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold text-blue-900 flex items-center gap-2">
              📊 <span>داشبورد ادمین</span>
            </h1>
            <p className="text-base text-blue-700 mt-1">خوش آمدی، {session.user.name} 👋</p>
          </div>
          <div className="text-right">
            <p className="text-sm">{session.user.email}</p>
            <p className="text-xs text-sky-600">({session.user.role})</p>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-start justify-between">
            <p className="text-xl font-semibold text-blue-800 mb-2">👥 کاربران</p>
            <p className="text-4xl font-bold text-sky-700">{stats.usersCount}</p>
          </div>
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-start justify-between">
            <p className="text-xl font-semibold text-blue-800 mb-2">📦 محصولات</p>
            <p className="text-4xl font-bold text-sky-700">{stats.productsCount}</p>
          </div>
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-xl shadow-md hover:shadow-xl transition flex flex-col items-start justify-between">
            <p className="text-xl font-semibold text-blue-800 mb-2">🛒 سفارش‌ها</p>
            <p className="text-4xl font-bold text-sky-700">{stats.ordersCount}</p>
          </div>
        </section>
      </main>

      {/* Sidebar راست‌چین و سمت راست */}
      <aside className="w-64 bg-white/60 backdrop-blur-lg shadow-lg p-6 hidden md:flex flex-col rounded-l-3xl z-10 text-right">
        <h2 className="text-2xl font-extrabold text-blue-800 mb-10 flex items-center justify-end gap-2">
          <span>منو ادمین</span> 🧭
        </h2>
        <nav className="space-y-6 text-blue-800 font-medium">
      
<a href="/" className="flex items-center justify-end gap-2 hover:text-sky-700 transition">
            <span>صفحه اصلی</span> 🏠
          </a>
      
          <a href="/admin/products" className="flex items-center justify-end gap-2 hover:text-sky-700 transition">
            <span>محصولات</span> 📦
          </a>
          <a href="/admin/users" className="flex items-center justify-end gap-2 hover:text-sky-700 transition">
            <span>کاربران</span> 👥
          </a>
          <a href="/admin/orders" className="flex items-center justify-end gap-2 hover:text-sky-700 transition">
            <span>سفارش‌ها</span> 🛒
          </a>
          <form action="/api/auth/signout" method="POST">
            <button type="submit" className="flex items-center justify-end gap-2 text-red-500 hover:text-red-600 transition w-full">
              <span>خروج</span> 🚪
            </button>
          </form>
        </nav>
      </aside>
    </div>
  );
}
