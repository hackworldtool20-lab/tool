import jwt from "jsonwebtoken"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function POST(req) {
  const cookie = req.headers.get("cookie") || ""
  const refreshToken = cookie.split("refreshToken=")[1]?.split(";")[0]

  if (!refreshToken) {
    return Response.json({ error: "No token" }, { status: 401 })
  }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    )

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    })

    if (!user || user.refreshToken !== refreshToken) {
      return Response.json({ error: "Invalid token" }, { status: 403 })
    }

    const newAccessToken = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    )

    return new Response(JSON.stringify({ success: true }), {
      headers: {
        "Set-Cookie": `accessToken=${newAccessToken}; HttpOnly; Path=/; Max-Age=900`
      }
    })

  } catch {
    return Response.json({ error: "Invalid token" }, { status: 403 })
  }
}