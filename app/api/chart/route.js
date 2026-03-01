export async function GET() {
  return Response.json([
    { name: "Jan", users: 10 },
    { name: "Feb", users: 30 },
    { name: "Mar", users: 55 },
    { name: "Apr", users: 80 },
    { name: "May", users: 120 },
  ])
}