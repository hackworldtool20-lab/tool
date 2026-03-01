'use client'

import Link from "next/link"
import { Home, Settings, Users, CreditCard } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 p-4">
      <h1 className="text-xl font-bold mb-6">My SaaS</h1>

      <nav className="space-y-2">
        <Link href="/dashboard" className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded">
          <Home size={18} /> Dashboard
        </Link>

        <Link href="/dashboard/team" className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded">
          <Users size={18} /> Team
        </Link>

        <Link href="/dashboard/billing" className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded">
          <CreditCard size={18} /> Billing
        </Link>

        <Link href="/dashboard/settings" className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded">
          <Settings size={18} /> Settings
        </Link>
      </nav>
    </aside>
  )
}