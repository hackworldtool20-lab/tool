"use client"

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function Chart({ data }) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl h-80">
      <h3 className="mb-4">User Growth</h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#888" />
          <Tooltip />
          <Line type="monotone" dataKey="users" stroke="#fff" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}