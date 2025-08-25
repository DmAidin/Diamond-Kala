"use client";
import { useSelector } from "react-redux";
import Link from "next/link";

export default function OrdersPage() {
  // گرفتن محصولات داخل کارت از ریداکس
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-sky-300 to-blue-200 p-6 text-blue-900">
      <h1 className="text-3xl font-bold mb-6">سفارش‌ها</h1>

      <div className="bg-white/50 backdrop-blur-md rounded-lg p-4 shadow mb-6">
        {cartItems.length === 0 ? (
          <p>سبد خرید خالی است.</p>
        ) : (
          <table className="w-full text-blue-900 text-center">
            <thead>
              <tr>
                <th className="py-2">نام محصول</th>
                <th>تعداد</th>
                <th>قیمت</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, idx) => (
                <tr key={idx} className="border-b border-blue-300/60">
                  <td className="py-2">{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* دکمه‌ها */}
      <div className="text-center space-y-4">
        {/* دکمه پرداخت */}
        <button
          
          className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-all duration-300"
        >
          پرداخت
        </button>

        <br />

        {/* دکمه بازگشت به داشبورد */}
        <Link
          href="/dashboard"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg transition-all duration-300"
        >
          بازگشت به داشبورد
        </Link>
      </div>
    </div>
  );
}
