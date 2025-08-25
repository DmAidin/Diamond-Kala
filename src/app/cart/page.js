"use client";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/redux/productsSlice";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/redux/cartSlice";
import { useRouter } from "next/navigation";  // اضافه کردن useRouter

export default function CartPage() {
  const dispatch = useDispatch();
  const router = useRouter();  // استفاده از هوک
  const { items: products, status } = useSelector((state) => state.products);
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    if (products.length === 0 && status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length, status]);

  // اگر سبد خرید خالی بود پیام نشون بده
  if (!cart.items.length) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-300 font-sans relative overflow-hidden">
        <header className="flex justify-between items-center px-8 py-6 bg-white/60 backdrop-blur-md shadow-md">
          <h1 className="flex items-center space-x-3 text-3xl font-bold text-blue-900 tracking-wide">
            <span>💠 Diamond Kala</span>
          </h1>
          <div className="space-x-4 flex items-center">
            <a href="/cart" className="relative">
              <span className="text-blue-800 text-2xl">🛒</span>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-1 text-xs">
                {cart.totalQuantity}
              </span>
            </a>
            <a
              href="/auth/login"
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-full shadow-lg hover:from-blue-600 hover:to-blue-800 transition"
            >
              ورود
            </a>
            <a
              href="/auth/register"
              className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition"
            >
              ثبت‌نام
            </a>
          </div>
        </header>

        <section className="mt-28 text-center z-10 relative px-4">
          <p className="text-blue-800 text-xl">سبد خرید شما خالی است.</p>
        </section>

        {/* حباب‌ها */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-5 h-5 bg-white/60 rounded-full animate-bubble shadow-md"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${4 + Math.random() * 6}s`,
                animationDelay: `${Math.random() * 4}s`,
                bottom: `-${Math.random() * 20}px`,
              }}
            ></div>
          ))}
        </div>
      </main>
    );
  }

  const totalPrice = cart.items.reduce((total, item) => {
    const product = products.find((p) => p._id === item.id);
    return total + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-300 font-sans relative overflow-hidden p-8">

      {/* هدر مثل صفحه اصلی */}
      <header className="flex justify-between items-center px-8 py-6 bg-white/60 backdrop-blur-md shadow-md mb-10">
        <h1 className="flex items-center space-x-3 text-3xl font-bold text-blue-900 tracking-wide">
          <span>💠 Diamond Kala</span>
        </h1>
        <div className="space-x-4 flex items-center">
          <a href="/cart" className="relative">
            <span className="text-blue-800 text-2xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-1 text-xs">
              {cart.totalQuantity}
            </span>
          </a>
          <a
            href="/auth/login"
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-full shadow-lg hover:from-blue-600 hover:to-blue-800 transition"
          >
            ورود
          </a>
          <a
            href="/auth/register"
            className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition"
          >
            ثبت‌نام
          </a>
        </div>
      </header>

      <h1 className="text-3xl font-bold text-blue-800 mb-6">🛒 سبد خرید شما</h1>

      <div className="bg-white shadow rounded-xl p-6 space-y-6 max-w-4xl mx-auto">
        {cart.items.map((item) => {
          const product = products.find((p) => p._id === item.id);
          if (!product) return null;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between border-b last:border-b-0 pb-4"
            >
              <div className="flex items-center gap-6">
                <img
                  src={product.image || "/no-image.png"}
                  alt={product.name}
                  className="w-24 h-24 object-contain rounded"
                />
                <div>
                  <h3 className="text-xl font-semibold text-blue-800">
                    {product.name}
                  </h3>
                  <p className="text-blue-600 mt-1">
                    {product.price.toLocaleString()} تومان
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="w-8 h-8 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                  aria-label="کاهش تعداد"
                >
                  ➖
                </button>
                <span className="text-lg font-medium">{item.quantity}</span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="w-8 h-8 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                  aria-label="افزایش تعداد"
                >
                  ➕
                </button>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-600 text-xl hover:text-red-700 transition ml-4"
                  aria-label="حذف محصول"
                >
                  🗑️
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto text-right mt-8 text-2xl font-bold text-gray-800">
        مجموع: {totalPrice.toLocaleString()} تومان
      </div>

      {/* دکمه رفتن به داشبورد */}
      <div className="max-w-4xl mx-auto mt-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition text-white text-lg font-bold shadow-lg"
        >
          رفتن به داشبورد
        </button>
      </div>

      {/* حباب‌ها */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-5 h-5 bg-white/60 rounded-full animate-bubble shadow-md"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${4 + Math.random() * 6}s`,
              animationDelay: `${Math.random() * 4}s`,
              bottom: `-${Math.random() * 20}px`,
            }}
          ></div>
        ))}
      </div>
    </main>
  );
}
