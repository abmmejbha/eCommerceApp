import RequireAuth from "@/components/RequireAuth";

// Everything inside (account)/ needs a logged-in user (old <PrivateRoute />).
// The folder name in parentheses is a route group: it is NOT part of the URL.
export const metadata = {
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }) {
  return (
    <RequireAuth>
      <main className="mx-auto w-full max-w-5xl px-4 py-6">{children}</main>
    </RequireAuth>
  );
}
