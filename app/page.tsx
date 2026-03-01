import StatsCard from './components/StatsCard'

async function getData() {
  return {
    users: Math.floor(Math.random() * 200),
    courses: Math.floor(Math.random() * 100),
    files: Math.floor(Math.random() * 500),
  }
}

export default async function Home() {
  const data = await getData()

  return (
    <div>
      <h2 className="text-2xl font-bold">📊 Dashboard</h2>

      <div className="grid grid-cols-3 gap-6 mt-6">
        <StatsCard title="Utilisateurs" value={data.users} />
        <StatsCard title="Cours" value={data.courses} />
        <StatsCard title="Fichiers" value={data.files} />
      </div>
    </div>
  )
}
