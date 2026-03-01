import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";

export async function POST(req) {
  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return new Response("Invalid password", { status: 401 });
  }

  const token = signToken(user);

  return new Response("OK", {
    headers: {
      "Set-Cookie": `token=${token}; HttpOnly; Path=/;`,
    },
  });
}