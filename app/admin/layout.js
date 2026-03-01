export default function AdminLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: "250px", padding: "20px", background: "#111", color: "#fff" }}>
        <h2>Admin Panel</h2>
        <ul>
          <li><a href="/admin">Dashboard</a></li>
          <li><a href="/admin/users">Users</a></li>
          <li><a href="/admin/settings">Settings</a></li>
        </ul>
      </aside>

      <main style={{ padding: "20px", flex: 1 }}>
        {children}
      </main>
    </div>
  );
}