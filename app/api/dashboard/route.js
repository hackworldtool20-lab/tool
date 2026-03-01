import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const token = req.cookies.get("token")?.value;
    const decoded = verifyToken(token);

    const users = await prisma.user.count({
      where: { tenantId: decoded.tenantId },
    });

    const stats = {
      users,
      revenue: users * 29, // exemple SaaS MRR
      projects: users * 2,
      chart: [
        { name: "Jan", value: 200 },
        { name: "Fév", value: 400 },
        { name: "Mar", value: 900 },
      ],
    };

    return NextResponse.json({
      user: decoded,
      stats,
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}