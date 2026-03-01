import { getUser } from "@/lib/getUser";

export default function AdminPage() {
  const user = getUser();

  return (
    <div>
      <h1>Admin Panel</h1>

      <p>Tenant: {user.tenantId}</p>

      <h3>Gestion utilisateurs</h3>
      <p>Seulement pour ce tenant</p>
    </div>
  );
}