"use client";
import { useState, useEffect } from "react";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", price: "", image: "" });
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("خطا در دریافت محصولات");
      const data = await res.json();
      setProducts(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((f) => ({ ...f, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = async (id) => {
    if (!confirm("آیا از حذف این محصول مطمئن هستید؟")) return;

    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("خطا در حذف محصول");
      setProducts(products.filter((p) => p._id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm({ name: "", price: "", image: "" });
      }
    } catch (e) {
      alert(e.message);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setAdding(true);
    setError(null);

    if (!form.name.trim() || !form.price.toString().trim() || !form.image.trim()) {
      setError("نام، قیمت و تصویر محصول را وارد کنید.");
      setAdding(false);
      return;
    }

    try {
      if (editingId) {
        const res = await fetch(`/api/products?id=${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            price: Number(form.price),
            image: form.image,
          }),
        });

        if (!res.ok) throw new Error("خطا در به‌روزرسانی محصول");

        const updatedProduct = await res.json();
        setProducts(products.map(p => (p._id === editingId ? updatedProduct : p)));

        setEditingId(null);
        setForm({ name: "", price: "", image: "" });
      } else {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            price: Number(form.price),
            image: form.image,
          }),
        });

        if (!res.ok) throw new Error("خطا در افزودن محصول");

        const newProduct = await res.json();
        setProducts([...products, newProduct]);
        setForm({ name: "", price: "", image: "" });
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setAdding(false);
    }
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({ name: product.name, price: product.price, image: product.image || "" });
    setError(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", price: "", image: "" });
    setError(null);
  };

  if (loading) return <p>در حال بارگذاری محصولات...</p>;
  if (error && !adding) return <p className="text-red-600">{error}</p>;

  return (
    <main className="min-h-screen p-8 bg-gradient-to-tr from-cyan-200 via-sky-300 to-blue-200 text-blue-900 font-sans relative overflow-hidden" dir="rtl">
      <div className="flex justify-between items-center mb-6 border-b border-blue-400 pb-3">
        <h1 className="text-3xl font-extrabold text-right">مدیریت محصولات</h1>
        <a
          href="http://localhost:3000/admin"
          className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-semibold"
        >
          بازگشت به مدیریت
        </a>
      </div>

      <form
        onSubmit={handleAddProduct}
        className="mb-8 p-6 bg-white/90 rounded-2xl shadow-lg max-w-lg mx-auto text-right"
      >
        <h2 className="text-2xl font-bold mb-5 text-blue-800">{editingId ? "ویرایش محصول" : "افزودن محصول جدید"}</h2>

        <div className="mb-5">
          <label className="block mb-2 font-semibold text-blue-700">نام محصول</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
            disabled={adding}
            placeholder=""
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold text-blue-700">قیمت (تومان)</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
            disabled={adding}
            placeholder=""
            min={0}
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold text-blue-700">تصویر محصول</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={adding}
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-100 file:text-blue-700
              hover:file:bg-blue-200
            "
          />
          {form.image && (
            <img
              src={form.image}
              alt="preview"
              className="mt-4 w-40 h-40 object-cover rounded-xl border border-blue-300 shadow"
            />
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={adding}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50 font-semibold"
          >
            {adding ? (editingId ? "در حال ویرایش..." : "در حال اضافه کردن...") : editingId ? "ذخیره تغییرات" : "افزودن محصول"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="px-6 py-3 bg-gray-400 text-white rounded-xl hover:bg-gray-500 transition disabled:opacity-50 font-semibold"
              disabled={adding}
            >
              انصراف
            </button>
          )}
        </div>

        {error && <p className="text-red-600 mt-4 font-semibold">{error}</p>}
      </form>

      {products.length === 0 ? (
        <p className="text-center text-blue-700 text-lg">محصولی وجود ندارد.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/90 rounded-2xl shadow-lg border border-blue-300">
            <thead>
              <tr className="bg-blue-100 text-blue-900 text-right">
                <th className="py-3 px-6 font-semibold border-b border-blue-300">نام محصول</th>
                <th className="py-3 px-6 font-semibold border-b border-blue-300">قیمت (تومان)</th>
                <th className="py-3 px-6 font-semibold border-b border-blue-300">تصویر</th>
                <th className="py-3 px-6 font-semibold border-b border-blue-300">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b border-blue-200 hover:bg-blue-50 cursor-pointer text-right"
                >
                  <td className="py-4 px-6">{product.name}</td>
                  <td className="py-4 px-6">{product.price.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-lg border border-blue-300 shadow-sm"
                      />
                    ) : (
                      <span className="text-gray-400">بدون تصویر</span>
                    )}
                  </td>
                  <td className="py-4 px-6 space-x-3 whitespace-nowrap">
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="text-red-600 hover:text-red-800 font-semibold transition"
                    >
                      حذف
                    </button>
                    <button
                      onClick={() => startEdit(product)}
                      className="text-blue-600 hover:text-blue-800 font-semibold transition"
                    >
                      ویرایش
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
