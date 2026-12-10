"use client";

import { useGetUsersQuery } from "@/lib/redux/api/usersApiSlice";

export default function UserListPage() {
  const { data: users, isLoading, error } = useGetUsersQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <p>Error: {error?.data?.message || error.error}</p>;
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Users</h1>
      <table className="w-full text-left">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Admin?</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.isAdmin ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
