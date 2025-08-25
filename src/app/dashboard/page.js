import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/login");

  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-cyan-200 via-sky-300 to-blue-200 text-blue-900 font-sans relative overflow-hidden">

      {/* حباب‌های تزئینی */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-5 h-5 bg-white/40 rounded-full animate-bubble shadow-lg"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${4 + Math.random() * 5}s`,
              animationDelay: `${Math.random() * 3}s`,
              bottom: `-${Math.random() * 30}px`,
            }}
          ></div>
        ))}
      </div>

      {/* Sidebar راست‌چین شده و سمت راست صفحه */}
      <aside className="w-72 bg-white/70 backdrop-blur-lg shadow-xl p-8 hidden md:flex flex-col rounded-l-3xl z-10 text-right" style={{order: 1}}>
        <h2 className="text-3xl font-extrabold text-blue-800 mb-12 flex items-center justify-end gap-3 tracking-wide">
          <span>منو</span> 🧭
        </h2>
        <nav className="flex flex-col gap-8 text-blue-800 font-semibold text-lg">
        <Link href="/"
           className="flex items-center gap-3 justify-end hover:text-sky-700 transition-all duration-300">
            <span>محصولات</span> 🏠
          
        </Link>
          <button className="flex items-center gap-3 justify-end hover:text-sky-700 transition-all duration-300">
            <span>پروفایل</span> 👤
          </button>
          <button className="flex items-center gap-3 justify-end hover:text-sky-700 transition-all duration-300">
            <span>تنظیمات</span> ⚙️
          </button>

<Link
  href="/dashboard/orders"
  className="flex items-center gap-3 justify-end text-blue-800 hover:text-blue-900 transition-all duration-300 font-bold"
>
  <span>سفارشات</span> 📦
</Link>

          <form action="/api/auth/signout" method="POST">
            <button type="submit" className="flex items-center justify-end gap-2 text-red-500 hover:text-red-600 transition w-full">
              <span>خروج</span> 🚪
            </button>
          </form>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 space-y-12 relative z-10 max-w-7xl mx-auto" style={{order: 0}}>
        
        {/* Header */}
        <header className="flex justify-between items-center border-b border-blue-300/60 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold text-blue-900 flex items-center gap-3 tracking-wide">
              📊 <span>داشبورد</span>
            </h1>
            <p className="text-base text-blue-700 mt-2 tracking-tight">خوش آمدی، {session.user.name} 👋</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{session.user.email}</p>
            <p className="text-xs text-sky-600 italic">({session.user.role || "کاربر"})</p>
          </div>
        </header>

        {/* Cards (بدون بخش کاربران) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[ 
            { label: "🔔 اعلان‌ها", value: 5 },
            { label: "📦 سفارش‌ها", value: 32 },
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-lg p-7 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow flex flex-col items-start justify-between"
            >
              <p className="text-2xl font-semibold text-blue-800 mb-3">{card.label}</p>
              <p className="text-5xl font-extrabold text-sky-700">{card.value}</p>
            </div>
          ))}
        </section>

        {/* Table */}
        <section>
          <h2 className="text-3xl font-bold text-blue-900 mb-8 flex items-center gap-3 tracking-wide">
            🕓 <span>فعالیت‌های اخیر</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl bg-white/60 backdrop-blur-md p-6 shadow-lg">
            <table className="w-full text-base text-blue-900 text-center rounded-lg">
              <thead>
                <tr className="border-b border-blue-300/60 text-blue-800 font-semibold tracking-wide">
                  <th className="py-4">تاریخ</th>
                  <th>عملیات</th>
                  <th>وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-100/70">
                <tr className="hover:bg-white/50 transition-colors duration-300 cursor-pointer rounded-lg">
                  <td className="py-4">امروز</td>
                  <td>ورود به سیستم</td>
                  <td className="text-green-600 font-bold">موفق</td>
                </tr>
                <tr className="hover:bg-white/50 transition-colors duration-300 cursor-pointer rounded-lg">
                  <td className="py-4">دیروز</td>
                  <td>تغییر رمز عبور</td>
                  <td className="text-yellow-600 font-bold">در انتظار</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
