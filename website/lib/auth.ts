import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const COOKIE_NAME = "pentacore_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) {
    throw new Error(
      "SESSION_SECRET is missing or too short. Set a long random string in your environment."
    );
  }
  return s;
}

export type AdminSession = { email: string };

export async function verifyAdminCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedEmail || !passwordHash) return false;
  if (email.trim().toLowerCase() !== expectedEmail.trim().toLowerCase()) return false;
  return bcrypt.compare(password, passwordHash);
}

export function signSessionToken(session: AdminSession) {
  return jwt.sign(session, secret(), { expiresIn: SESSION_TTL_SECONDS });
}

export async function createAdminSession(email: string) {
  const token = signSessionToken({ email });
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function destroyAdminSession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, secret());
    if (typeof payload === "object" && payload && "email" in payload) {
      return { email: String((payload as Record<string, unknown>).email) };
    }
    return null;
  } catch {
    return null;
  }
}
