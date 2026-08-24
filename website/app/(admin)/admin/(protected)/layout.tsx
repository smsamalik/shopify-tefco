import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import { LogoutButton } from "./LogoutButton";

// This layout guards every route nested under it (dashboard, bookings,
// operators, content). It deliberately does NOT wrap /admin/login — that
// page lives one level up, outside this (protected) route group, so an
// unauthenticated visitor can actually reach the login form instead of
// bouncing in an infinite redirect loop back to itself.
export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const NAV = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/bookings", label: "Shipment Requests" },
    { href: "/admin/operators", label: "Owner-Operators" },
    { href: "/admin/content", label: "Content" },
  ];

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 border-e border-line bg-navy text-white md:block">
        <div className="p-5">
          <span className="text-lg font-extrabold">PENTACORE</span>
          <span className="ms-1.5 text-xs font-semibold text-white/60">ADMIN</span>
        </div>
        <nav className="mt-4 flex flex-col gap-0.5 px-3">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-line bg-white px-6 py-3">
          <span className="text-sm text-muted">Signed in as {session.email}</span>
          <LogoutButton />
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
