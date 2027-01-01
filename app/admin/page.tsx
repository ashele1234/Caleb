import { isAdmin } from "@/lib/auth";
import { readDb } from "@/lib/store";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdmin();
  if (!authed) return <AdminLogin />;

  const data = await readDb();
  return <AdminDashboard data={data} />;
}
