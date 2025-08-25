'use client';

import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [error, setError] = useState(null);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      adminKey: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("نام الزامی است"),
      email: Yup.string().email("ایمیل نامعتبر").required("ایمیل الزامی است"),
      password: Yup.string()
        .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
        .required("رمز عبور الزامی است"),
      adminKey: Yup.string(),
    }),
    onSubmit: async (values) => {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        let message = "ثبت‌نام ناموفق بود";

        if (!res.ok) {
          try {
            const errorData = await res.json();
            message = errorData.message || message;
          } catch (_) {}

          throw new Error(message);
        }

        router.push("/auth/login");
      } catch (err) {
        setError(err.message);
      }
    },
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-300 font-sans relative overflow-hidden flex items-center justify-center p-6">
      {/* پس‌زمینه موجی پایین */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-[url('/wave.svg')] bg-repeat-x bg-bottom opacity-60 pointer-events-none" />

      <div className="relative max-w-md w-full bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-10 shadow-lg border border-white border-opacity-30">
        <h2 className="text-4xl font-extrabold text-blue-900 text-center mb-10 tracking-wide">
          ثبت‌نام
        </h2>

        {error && (
          <div className="mb-6 p-4 bg-red-600 bg-opacity-80 text-white rounded-lg text-center font-semibold shadow">
            {error}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-7">
          {/* name */}
          <div>
            <label htmlFor="name" className="block mb-2 text-blue-900 font-semibold tracking-wide">
              نام
            </label>
            <input
              id="name"
              name="name"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              placeholder="نام خود را وارد کنید"
              className={`w-full px-5 py-3 rounded-xl focus:outline-none transition-shadow ${
                formik.touched.name && formik.errors.name
                  ? "ring-2 ring-red-500"
                  : "ring-1 ring-blue-800 ring-opacity-50 focus:ring-4 focus:ring-cyan-400"
              } bg-white bg-opacity-80 placeholder-blue-400 placeholder-opacity-70 text-blue-900 font-medium`}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="mt-1 text-red-500 text-sm">{formik.errors.name}</p>
            )}
          </div>

          {/* email */}
          <div>
            <label htmlFor="email" className="block mb-2 text-blue-900 font-semibold tracking-wide">
              ایمیل
            </label>
            <input
              id="email"
              name="email"
              type="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              placeholder="example@example.com"
              className={`w-full px-5 py-3 rounded-xl focus:outline-none transition-shadow ${
                formik.touched.email && formik.errors.email
                  ? "ring-2 ring-red-500"
                  : "ring-1 ring-blue-800 ring-opacity-50 focus:ring-4 focus:ring-cyan-400"
              } bg-white bg-opacity-80 placeholder-blue-400 placeholder-opacity-70 text-blue-900 font-medium`}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-red-500 text-sm">{formik.errors.email}</p>
            )}
          </div>

          {/* password */}
          <div>
            <label htmlFor="password" className="block mb-2 text-blue-900 font-semibold tracking-wide">
              رمز عبور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              placeholder="رمز عبور خود را وارد کنید"
              className={`w-full px-5 py-3 rounded-xl focus:outline-none transition-shadow ${
                formik.touched.password && formik.errors.password
                  ? "ring-2 ring-red-500"
                  : "ring-1 ring-blue-800 ring-opacity-50 focus:ring-4 focus:ring-cyan-400"
              } bg-white bg-opacity-80 placeholder-blue-400 placeholder-opacity-70 text-blue-900 font-medium`}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-red-500 text-sm">{formik.errors.password}</p>
            )}
          </div>

          {/* adminKey */}
          <div>
            <label htmlFor="adminKey" className="block mb-2 text-blue-900 font-semibold tracking-wide">
              کلید ادمین (اختیاری)
            </label>
            <input
              id="adminKey"
              name="adminKey"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.adminKey}
              placeholder="کلید ادمین را وارد کنید (در صورت وجود)"
              className={`w-full px-5 py-3 rounded-xl focus:outline-none transition-shadow ${
                formik.touched.adminKey && formik.errors.adminKey
                  ? "ring-2 ring-red-500"
                  : "ring-1 ring-blue-800 ring-opacity-50 focus:ring-4 focus:ring-cyan-400"
              } bg-white bg-opacity-80 placeholder-blue-400 placeholder-opacity-70 text-blue-900 font-medium`}
            />
            {formik.touched.adminKey && formik.errors.adminKey && (
              <p className="mt-1 text-red-500 text-sm">{formik.errors.adminKey}</p>
            )}
          </div>

          {/* submit button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-lg font-bold shadow-lg hover:from-cyan-500 hover:to-blue-700 transition"
          >
            ثبت‌نام
          </button>
        </form>

<button
  type="button"
  onClick={() => router.push('/')}
  className="w-full py-3 mt-6 rounded-full bg-gray-500 hover:bg-gray-600 transition text-white text-lg font-bold shadow-lg"
>
  بازگشت به صفحه اصلی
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
          />
        ))}
      </div>
    </main>
  );
}
