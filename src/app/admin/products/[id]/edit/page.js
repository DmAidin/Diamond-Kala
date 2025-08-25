/*
"use client";
import { useEffect, useState } from "react";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // گرفتن محصولات از API
  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  // حذف محصول (مثلا)
  const handleDelete = async (id) => {
    if (!confirm("آیا از حذف این محصول مطمئن هستید؟")) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter(p => p._id !== id));
      } else {
        alert("خطا در حذف محصول");
      }
    } catch (error) {
      alert("خطا در حذف محصول");
    }
  };

  if (loading) return <p>در حال بارگذاری محصولات...</p>;

  return (
    <main className="min-h-screen p-8 bg-gradient-to-tr from-cyan-200 via-sky-300 to-blue-200 text-blue-900 font-sans relative overflow-hidden">
      <h1 className="text-3xl font-bold mb-6">مدیریت محصولات</h1>
      {products.length === 0 ? (
        <p>محصولی وجود ندارد.</p>
      ) : (
        <table className="w-full bg-white rounded-xl shadow p-4">
          <thead>
            <tr className="text-left border-b border-blue-400">
              <th className="p-2">نام محصول</th>
              <th className="p-2">قیمت</th>
              <th className="p-2">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} className="border-b border-blue-200 hover:bg-blue-50 cursor-pointer">
                <td className="p-2">{product.name}</td>
                <td className="p-2">{product.price}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    حذف
                  </button>
                  
                  <a href={`/admin/products/${product._id}/edit`} className="text-blue-600 hover:text-blue-800 transition">
                    ویرایش
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
*/