import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { createSession, deleteSession, findUserByEmail, getSessionUser } from "@/lib/db";

export const adminCookie = "phoenix_admin_session";
export const studentCookie = "phoenix_student_session";

export async function loginUser(email: string, password: string, role: "admin" | "student") {
  const user = findUserByEmail(email, role);
  if (!user) return null;

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return null;

  const session = createSession(user.id, role);
  const cookieStore = await cookies();
  cookieStore.set(role === "admin" ? adminCookie : studentCookie, session.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(session.expiresAt),
  });

  return user;
}

export async function getCurrentAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(adminCookie)?.value ?? "";
  return getSessionUser(token, "admin");
}

export async function getCurrentStudent() {
  const cookieStore = await cookies();
  const token = cookieStore.get(studentCookie)?.value ?? "";
  return getSessionUser(token, "student");
}

export async function logout(role: "admin" | "student") {
  const cookieStore = await cookies();
  const name = role === "admin" ? adminCookie : studentCookie;
  const token = cookieStore.get(name)?.value;
  if (token) deleteSession(token);
  cookieStore.delete(name);
}
