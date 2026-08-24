import { verifyAdminCredentials, createAdminSession } from "@/lib/auth";
import { isRateLimited, clientKeyFromRequest } from "@/lib/rate-limit";
import { jsonError } from "@/lib/api-helpers";

export async function POST(request: Request) {
  if (isRateLimited(`admin-login:${clientKeyFromRequest(request)}`)) {
    return jsonError("Too many attempts. Please try again later.", 429);
  }

  const fd = await request.formData();
  const email = String(fd.get("email") || "");
  const password = String(fd.get("password") || "");

  const valid = await verifyAdminCredentials(email, password);
  if (!valid) {
    return jsonError("Invalid email or password.", 401);
  }

  await createAdminSession(email);
  return Response.json({ ok: true });
}
