import { PrismaClient } from "@prisma/client"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const prisma = new PrismaClient()

export async function POST(req) {
  const { email, password } = await req.json()

  const user = await prisma.user.findUnique({ where: { email } })

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 })
  }

  const valid = await bcrypt.compare(password, user.password)

  if (!valid) {
    return Response.json({ error: "Invalid password" }, { status: 401 })
  }

  // 🔥 Access token (court)
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  )

  // 🔥 Refresh token (long)
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  )

  // stock en DB
  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken }
  })

  return new Response(JSON.stringify({ success: true }), {
    headers: {
      "Set-Cookie": `
        accessToken=${accessToken}; HttpOnly; Path=/; Max-Age=900,
        refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=604800
      `
    }
  })
}