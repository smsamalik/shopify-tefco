import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-lg">
        <div className="mb-6 flex items-center gap-2">
          <span className="text-lg font-extrabold text-navy">PENTACORE</span>
          <span className="text-xs font-semibold text-muted">ADMIN</span>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
