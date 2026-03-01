'use client'

export default function StatsCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:scale-105 transition">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-2xl mt-2">{value}</p>
    </div>
  )
}