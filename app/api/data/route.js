import { verifyToken } from "@/lib/auth";

export async function GET(req) {
  const token = req.cookies.get("token")?.value;
  const user = verifyToken(token);

  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  // 🔥 filtrage tenant
  const data = {
    tenantId: user.tenantId,
    projects: ["proj1", "proj2"],
  };

  return Response.json(data);
}