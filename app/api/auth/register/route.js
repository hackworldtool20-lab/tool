import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req) {
  const { email, password, tenantName } = await req.json();

  const hashed = await bcrypt.hash(password, 10);

  const tenant = await prisma.tenant.create({
    data: { name: tenantName },
  });

  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
      tenantId: tenant.id,
      role: "ADMIN",
    },
  });

  return Response.json({ message: "User created" });
}