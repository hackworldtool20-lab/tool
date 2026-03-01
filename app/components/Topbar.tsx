"use client"

import { LogOut } from "lucide-react"

export default function Topbar() {
  return (
    <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6">
      <h2 className="font-semibold">Dashboard</h2>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400">admin@test.com</span>

        <button className="flex items-center gap-2 text-red-400 hover:text-red-300">
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  )
}