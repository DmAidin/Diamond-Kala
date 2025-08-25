"use client";

import { signIn } from "next-auth/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState(null);

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("ایمیل نامعتبر است")
        .required("ایمیل الزامی است"),
      password: Yup.string().required("رمز عبور الزامی است"),
    }),
    onSubmit: async (values) => {
      const res = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: values.password,
        callbackUrl: "/redirect-after-login", // صفحه تعیین مسیر نهایی
      });

      if (res.ok) {
        router.push(res.url); // می‌فرستد به صفحه‌ی redirect
      } else {
        setError("ورود ناموفق بود. لطفاً ایمیل و رمز عبور را بررسی کنید.");
      }
    },
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-300 font-sans relative overflow-hidden flex items-center justify-center p-6">
      <div className="absolute bottom-0 left-0 w-full h-40 bg-[url('/wave.svg')] bg-repeat-x bg-bottom opacity-60 pointer-events-none" />

      <div className="relative max-w-md w-full bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-10 shadow-lg border border-white border-opacity-30">
        <h2 className="text-4xl font-extrabold text-blue-900 text-center mb-10 tracking-wide">
          ورود
        </h2>

        {error && (
          <div className="mb-6 p-4 bg-red-600 bg-opacity-80 text-white rounded-lg text-center font-semibold shadow">
            {error}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-7">
          <div>
            <label htmlFor="email" className="block mb-2 text-blue-900 font-semibold tracking-wide">
              ایمیل
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="example@example.com"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className={`w-full px-5 py-3 rounded-xl focus:outline-none transition-shadow
                ${formik.touched.email && formik.errors.email
                  ? "ring-2 ring-red-500"
                  : "ring-1 ring-blue-800 ring-opacity-50 focus:ring-4 focus:ring-cyan-400"
                }
                bg-white bg-opacity-80 placeholder-blue-400 placeholder-opacity-70 text-blue-900 font-medium
              `}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-red-500 text-sm">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 text-blue-900 font-semibold tracking-wide">
              رمز عبور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="رمز عبور خود را وارد کنید"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className={`w-full px-5 py-3 rounded-xl focus:outline-none transition-shadow
                ${formik.touched.password && formik.errors.password
                  ? "ring-2 ring-red-500"
                  : "ring-1 ring-blue-800 ring-opacity-50 focus:ring-4 focus:ring-cyan-400"
                }
                bg-white bg-opacity-80 placeholder-blue-400 placeholder-opacity-70 text-blue-900 font-medium
              `}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-red-500 text-sm">{formik.errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-lg font-bold shadow-lg hover:from-cyan-500 hover:to-blue-700 transition"
          >
            ورود
          </button>
        </form>

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/redirect-after-login" })}
          className="w-full py-3 mt-6 rounded-full bg-red-600 hover:bg-red-700 transition text-white text-lg font-bold shadow-lg flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 488 512" fill="currentColor">
            <path d="M488 261.8c0-17.8-1.6-35-4.7-51.6H249v97.8h135.9c-5.9 31.8-23.4 58.6-49.7 76.6v63.5h80.6c47.2-43.5 74.2-107.6 74.2-186.3z" />
            <path d="M249 508c66.4 0 122-22 162.7-59.8l-80.6-63.5c-22.3 14.8-51 23.5-82.1 23.5-63 0-116.5-42.5-135.6-99.8H30.3v62.7C70.7 457.6 152.5 508 249 508z" />
            <path d="M113.4 308.4c-4.8-14.2-7.6-29.4-7.6-45s2.7-30.8 7.6-45V155.6H30.3C11.3 192.2 0 234.3 0 269.4s11.3 77.2 30.3 113.8l83.1-64.8z" />
            <path d="M249 104.1c36 0 68.2 12.4 93.6 36.7l70.3-70.3C368.9 27.5 314.3 0 249 0 152.5 0 70.7 50.4 30.3 155.6l83.1 64.8c19.1-57.3 72.6-99.8 135.6-99.8z" />
          </svg>
          ورود با گوگل
        </button>

<button
  type="button"
  onClick={() => router.push('/')}
  className="w-full py-3 mt-6 rounded-full bg-gray-500 hover:bg-gray-600 transition text-white text-lg font-bold shadow-lg"
>
  بازگشت به صفحه اصلی
</button>


      </div>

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
