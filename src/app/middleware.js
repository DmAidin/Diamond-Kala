import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const adminPaths = ["/admin"];
const userPaths = ["/dashboard"];

export async function middleware(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // اگر لاگین نکرده بود
  if (!token) {
    // صفحات عمومی رو آزاد بذار
    if (
      pathname.startsWith("/auth") ||
      pathname === "/" ||
      pathname.startsWith("/api")
    ) {
      return NextResponse.next();
    }
    // هدایت به صفحه لاگین
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // ادمین میخواد وارد مسیر ادمین بشه؟
  if (adminPaths.some((path) => pathname.startsWith(path))) {
    if (token.role !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
  }

  // کاربر میخواد وارد مسیر داشبورد بشه؟
  if (userPaths.some((path) => pathname.startsWith(path))) {
    if (token.role !== "user" && token.role !== "admin") {
      // فقط یوزر و ادمین می‌تونن وارد بشن
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
  }

  // بقیه مسیرها اوکی هستن
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/auth/:path*", "/unauthorized"],
};
