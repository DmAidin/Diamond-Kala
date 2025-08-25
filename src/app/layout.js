import "./globals.css";
import Script from "next/script";
import { ReduxProvider } from "../store/provider";

export const metadata = {
  title: "My Next.js App",
  description: "Mini JWT Authentication Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>My App</title>
        {/* CDN Tailwind */}
        <link
          href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.3/dist/tailwind.min.css"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-100">
        {/* اتصال Redux */}
        <ReduxProvider>
          {children}
        </ReduxProvider>
        {/* لود Tailwind Script (اختیاری) */}
        <Script src="https://cdn.tailwindcss.com" />
      </body>
    </html>
  );
}
