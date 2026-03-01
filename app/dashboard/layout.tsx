import Sidebar from "@/components/sidebar"
import Topbar from "@/components/topbar"

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}