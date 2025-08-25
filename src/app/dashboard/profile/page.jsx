"use client";
export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-200 via-sky-300 to-blue-200 p-6 text-blue-900">
      <h1 className="text-3xl font-bold mb-6">پروفایل من</h1>
      <div className="bg-white/50 backdrop-blur-md rounded-lg p-4 shadow max-w-md">
        <p>نام و ایمیل کاربر اینجا نمایش داده می‌شوند...</p>
      </div>
    </div>
  );
}
