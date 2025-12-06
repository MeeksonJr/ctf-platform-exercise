"use server"

import { redirect } from "next/navigation"
import { registerUser, loginUser, createToken, setAuthCookie, removeAuthCookie, getCurrentUser } from "@/lib/auth"

export async function register(formData: FormData) {
  const email = formData.get("email") as string
  const username = formData.get("username") as string
  const password = formData.get("password") as string

  if (!email || !username || !password) {
    return { error: "All fields are required" }
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters" }
  }

  if (username.length < 3 || username.length > 20) {
    return { error: "Username must be between 3 and 20 characters" }
  }

  const result = await registerUser(email, username, password)

  if (!result.success || !result.user) {
    return { error: result.error || "Registration failed" }
  }

  const token = await createToken(result.user)
  await setAuthCookie(token)

  redirect("/challenges")
}

export async function login(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { error: "All fields are required" }
  }

  const result = await loginUser(email, password)

  if (!result.success || !result.user) {
    return { error: result.error || "Login failed" }
  }

  const token = await createToken(result.user)
  await setAuthCookie(token)

  // Redirect you to admin dashboard if you're admin, otherwise to challenges
  if (result.user.role === "admin") {
    redirect("/admin")
  }

  redirect("/challenges")
}

export async function logout() {
  await removeAuthCookie()
  redirect("/")
}

export async function getSession() {
  return getCurrentUser()
}
