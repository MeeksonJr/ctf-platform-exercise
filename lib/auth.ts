import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import { sql, type User } from "./db"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-in-production")

const COOKIE_NAME = "ctf_session"

export interface JWTPayload {
  userId: string
  email: string
  username: string
  role: "user" | "admin"
  exp?: number
}

// Hash your password with bcrypt
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// Check if your password matches the hash
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// Create a JWT token for you
export async function createToken(user: User): Promise<string> {
  const token = await new SignJWT({
    userId: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET)

  return token
}

// Verify your JWT token
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as unknown as JWTPayload
  } catch {
    return null
  }
}

// Set your auth cookie (HttpOnly, Secure)
export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  })
}

// Remove your auth cookie
export async function removeAuthCookie(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}

// Get who you are from your cookie
export async function getCurrentUser(): Promise<JWTPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value

  if (!token) {
    return null
  }

  return verifyToken(token)
}

// Check if you're an admin
export async function isAdmin(): Promise<boolean> {
  const user = await getCurrentUser()
  return user?.role === "admin"
}

// Register a new user
export async function registerUser(
  email: string,
  username: string,
  password: string,
): Promise<{ success: boolean; error?: string; user?: User }> {
  try {
    // Check if this email or username is already taken
    const existing = await sql`
      SELECT id FROM public.users 
      WHERE email = ${email} OR username = ${username}
      LIMIT 1
    ` as Array<{ id: string }>

    if (existing.length > 0) {
      return { success: false, error: "Email or username already exists" }
    }

    const passwordHash = await hashPassword(password)

    const result = await sql`
      INSERT INTO public.users (email, username, password_hash, role)
      VALUES (${email}, ${username}, ${passwordHash}, 'user')
      RETURNING id, email, username, role, created_at, updated_at
    ` as User[]

    return { success: true, user: result[0] as User }
  } catch (error) {
    console.error("Registration error:", error)
    return { success: false, error: "Registration failed" }
  }
}

// Log you in
export async function loginUser(
  email: string,
  password: string,
): Promise<{ success: boolean; error?: string; user?: User }> {
  try {
    const result = await sql`
      SELECT id, email, username, password_hash, role, created_at, updated_at
      FROM public.users
      WHERE email = ${email}
      LIMIT 1
    ` as Array<{
      id: string
      email: string
      username: string
      password_hash: string
      role: string
      created_at: Date
      updated_at: Date
    }>

    if (result.length === 0) {
      return { success: false, error: "Invalid credentials" }
    }

    const user = result[0]
    const isValid = await verifyPassword(password, user.password_hash as string)

    if (!isValid) {
      return { success: false, error: "Invalid credentials" }
    }

    const { password_hash, ...userWithoutPassword } = user
    return { success: true, user: userWithoutPassword as User }
  } catch (error) {
    console.error("Login error:", error)
    // Log more details so you can debug
    if (error instanceof Error) {
      console.error("Error message:", error.message)
      console.error("Error stack:", error.stack)
    }
    return { success: false, error: `Login failed: ${error instanceof Error ? error.message : "Unknown error"}` }
  }
}
