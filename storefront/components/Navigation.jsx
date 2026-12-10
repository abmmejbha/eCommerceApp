"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import Logo from "@/components/Logo";
import { logout } from "@/lib/redux/features/auth/authSlice";
import { useLogoutMutation } from "@/lib/redux/api/usersApiSlice";
import { apiSlice } from "@/lib/redux/api/apiSlice";

export default function Navigation() {
  const { userInfo, hydrated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const [logoutApiCall] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApiCall().unwrap();
    } catch {
      // even if the request fails, clear the local session
    }
    dispatch(logout());
    dispatch(apiSlice.util.resetApiState());
    router.push("/login");
  };

  const linkClass = "font-medium text-white hover:text-brand-ink";

  return (
    <nav className="bg-brand-navy text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link href="/" aria-label="Gizmora home">
            <Logo height={32} />
          </Link>
          <Link href="/" className={linkClass}>
            Home
          </Link>
          <Link href="/shop" className={linkClass}>
            Shop
          </Link>
          <Link href="/cart" className={linkClass}>
            Cart
          </Link>
        </div>

        {/* Auth links only render after the saved login is loaded (no flicker) */}
        {hydrated && (
          <div className="flex items-center gap-4">
            {userInfo ? (
              <>
                {userInfo.isAdmin && (
                  <Link href="/admin/dashboard" className={linkClass}>
                    Admin
                  </Link>
                )}
                <Link href="/profile" className={linkClass}>
                  {userInfo.username}
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded bg-red-500 px-3 py-1 text-sm transition hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className={linkClass}>
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded bg-brand-blue px-3 py-1 text-sm transition hover:bg-brand-sky"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
