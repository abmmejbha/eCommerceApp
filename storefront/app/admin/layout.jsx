import RequireAuth from "@/components/RequireAuth";
import AdminMenu from "@/components/AdminMenu";

// Everything under /admin needs an admin user (old <AdminRoute />).
export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <RequireAuth adminOnly>
      <main className="mx-auto w-full max-w-5xl px-4 py-6">
        <AdminMenu />
        {children}
      </main>
    </RequireAuth>
  );
}
