"use client";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";  
import { addToCart } from "@/redux/cartSlice";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  // گرفتن تعداد کل آیتم‌ها برای نمایش روی آیکون سبد خرید
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  // اضافه کردن به سبد خرید با فرمت مناسب برای cartSlice
  const handleAddToCart = (product) => {
    const item = {
      id: product.id || product._id,
      title: product.name,
      price: product.price,
      image: product.image,
    };
    dispatch(addToCart(item));
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-300 font-sans relative overflow-hidden">

      {/* پس‌زمینه موجی در پایین صفحه */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-[url('/wave.svg')] bg-repeat-x bg-bottom opacity-60 pointer-events-none" />

      {/* هدر بالا */}
      <header className="flex justify-between items-center px-8 py-6 bg-white/60 backdrop-blur-md shadow-md">
        <h1 className="flex items-center space-x-3 text-3xl font-bold text-blue-900 tracking-wide">
          <span>💠 Diamond Kala</span>
        </h1>
        <div className="space-x-4 flex items-center">
          {/* آیکون سبد خرید */}
          <a href="/cart" className="relative">
            <span className="text-blue-800 text-2xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-1 text-xs">
              {totalQuantity}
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

      {/* محتوای اصلی */}
      <section className="mt-28 text-center z-10 relative px-4">
        <h2 className="text-5xl font-bold text-blue-800 mb-6 animate-bounce">
          به فروشگاه دایمند کالا خوش آمدید 💎
        </h2>
        <p className="text-lg text-blue-700 mb-12">
          حس خریدی آرامش‌بخش و جادویی رو تجربه کن 🌊🐚
        </p>

        {/* بخش محصولات */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {loading ? (
            <p className="text-blue-800 text-xl">در حال بارگذاری محصولات...</p>
          ) : products.length === 0 ? (
            <p className="text-blue-800 text-xl">هیچ محصولی موجود نیست.</p>
          ) : (
            products.map((product) => (
              <div
                key={product._id || product.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="mx-auto mb-4 w-32 h-32 object-contain"
                />
                <h3 className="text-xl font-semibold text-blue-800">{product.name}</h3>
                <p className="text-blue-600 mt-2">{product.price.toLocaleString()} تومان</p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-lg py-2 hover:from-cyan-500 hover:to-blue-700 transition"
                >
                  خرید
                </button>
              </div>
            ))
          )}
        </div>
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
