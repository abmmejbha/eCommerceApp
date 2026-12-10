import Link from "next/link";

export default function AdminMenu() {
  const linkClass = "text-brand-blue hover:underline";
  return (
    <div className="mb-6 flex flex-wrap gap-4 border-b pb-3">
      <Link href="/admin/dashboard" className={linkClass}>
        Dashboard
      </Link>
      <Link href="/admin/productlist" className={linkClass}>
        Products
      </Link>
      <Link href="/admin/categorylist" className={linkClass}>
        Categories
      </Link>
      <Link href="/admin/orderlist" className={linkClass}>
        Orders
      </Link>
      <Link href="/admin/userlist" className={linkClass}>
        Users
      </Link>
    </div>
  );
}
