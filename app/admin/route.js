export async function GET() {
  return Response.json({
    users: 124,
    tenants: 8,
  });
}