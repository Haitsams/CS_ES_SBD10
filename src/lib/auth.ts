import { api } from "./api";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  balance: number;
}

export interface LoginPayload { email: string; password: string }
export interface RegisterPayload {
  name: string; username: string; email: string;
  phone: string; password: string; balance?: number;
}

export async function loginUser(data: LoginPayload) {
  const res = await api.post("/auth/login", data);
  // sesuai PDF: payload: { token, user }
  const { token, user } = res.data.payload;
  if (typeof window !== "undefined") {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  }
  return { token, user } as { token: string; user: User };
}

export async function registerUser(data: RegisterPayload) {
  const res = await api.post("/user/register", data);
  return res.data.payload as User;
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("user");
  return raw ? (JSON.parse(raw) as User) : null;
}
