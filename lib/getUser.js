import { cookies } from "next/headers";
import { verifyToken } from "./auth";

export function getUser() {
  const token = cookies().get("token")?.value;

  if (!token) return null;

  return verifyToken(token);
}