import { getUser } from "@/lib/getUser";

export default function Dashboard() {
  const user = getUser();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Users" value="128" />
        <Card title="Revenue" value="$4,320" />
        <Card title="Projects" value="12" />
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-2">Tenant</h2>
        <p>{user.tenantId}</p>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}