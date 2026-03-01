import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function POST(req) {
  const cookie = req.headers.get("cookie") || ""
  const refreshToken = cookie.split("refreshToken=")[1]?.split(";")[0]

  if (refreshToken) {
    await prisma.user.updateMany({
      where: { refreshToken },
      data: { refreshToken: null }
    })
  }

  return new Response(JSON.stringify({ success: true }), {
    headers: {
      "Set-Cookie": `
        accessToken=; HttpOnly; Path=/; Max-Age=0,
        refreshToken=; HttpOnly; Path=/; Max-Age=0
      `
    }
  })
}