import "../../globals.css";

// This is the root layout for the entire /admin/* tree (both the public
// login page and the authenticated dashboard nested under (protected)).
// It intentionally does NOT check auth — that guard lives one level down
// in (protected)/layout.tsx so the login page itself stays reachable.
export const metadata = { robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper antialiased" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
