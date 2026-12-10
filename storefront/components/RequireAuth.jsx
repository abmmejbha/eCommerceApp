"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Loader from "@/components/Loader";

// Replacement for the old PrivateRoute / AdminRoute (react-router <Outlet/>).
// NOTE: this only controls what the UI shows. The real protection is the
// `authenticate` / `authorizeAdmin` middleware on the Express backend.
export default function RequireAuth({ children, adminOnly = false }) {
  const router = useRouter();
  const { userInfo, hydrated } = useSelector((state) => state.auth);
  const allowed = Boolean(userInfo && (!adminOnly || userInfo.isAdmin));

  useEffect(() => {
    if (hydrated && !allowed) router.replace("/login");
  }, [hydrated, allowed, router]);

  if (!hydrated || !allowed) {
    return (
      <div className="flex justify-center p-10">
        <Loader />
      </div>
    );
  }

  return children;
}
