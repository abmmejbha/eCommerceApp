"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useProfileMutation } from "@/lib/redux/api/usersApiSlice";
import { setCredentials } from "@/lib/redux/features/auth/authSlice";

export default function ProfilePage() {
  // <RequireAuth /> guarantees userInfo exists before this renders
  const { userInfo } = useSelector((state) => state.auth);
  const [username, setUsername] = useState(userInfo.username);
  const [email, setEmail] = useState(userInfo.email);

  const [updateProfile, { isLoading }] = useProfileMutation();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfile({ username, email }).unwrap();
      dispatch(setCredentials(res));
      alert("Profile updated successfully!");
    } catch (err) {
      alert(err?.data?.error || "Profile update error !");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex max-w-sm flex-col gap-3">
      <h1 className="text-2xl font-bold">Profile</h1>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="rounded border p-2"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="rounded border p-2"
      />
      <button
        disabled={isLoading}
        className="rounded bg-blue-600 p-2 text-white disabled:bg-blue-400"
      >
        {isLoading ? "Saving..." : "Update"}
      </button>
    </form>
  );
}
