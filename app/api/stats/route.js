import { prisma } from "@/lib/prisma"

export async function GET() {
  const users = await prisma.user.count()

  return Response.json({
    users,
    revenue: users * 20,
    growth: "+12%"
  })
}