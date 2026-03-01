// app/api/signup/route.js
import { PrismaClient } from "@prisma/client"
import bcrypt from "bcrypt"

const prisma = new PrismaClient()

export async function POST(req) {
  const { email, password } = await req.json()

  const hashed = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
      memberships: {
        create: {
          organization: {
            create: {
              name: "My Workspace"
            }
          },
          role: "owner"
        }
      }
    }
  })

  return Response.json(user)
}