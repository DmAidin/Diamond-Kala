/* 
"use client";
import { useState } from "react";

export default function CreateProductPage() {
  const [form, setForm] = useState({ title: "", price: "" });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-sky-300 to-blue-200 p-6 text-blue-900">
      <h1 className="text-3xl font-bold mb-6">افزودن محصول جدید</h1>
      <form className="bg-white/60 backdrop-blur-md p-6 rounded-lg shadow max-w-md">
        <div className="mb-4">
          <label className="block font-semibold mb-1">عنوان</label>
          <input className="w-full p-2 rounded border" name="title" />
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">قیمت</label>
          <input className="w-full p-2 rounded border" name="price" />
        </div>
        <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">ثبت</button>
      </form>
    </div>
  );
}
*/