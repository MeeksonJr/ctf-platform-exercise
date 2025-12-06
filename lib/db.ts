import { neon } from "@neondatabase/serverless"

// Create a SQL client for database operations
export const sql = neon(process.env.DATABASE_URL!)

// Type definitions for our database models
export interface User {
  id: string
  email: string
  username: string
  role: "user" | "admin"
  created_at: Date
  updated_at: Date
}

export interface Challenge {
  id: string
  title: string
  description: string
  flag: string
  difficulty: "easy" | "medium" | "hard" | "expert"
  points: number
  category: string
  is_active: boolean
  created_by: string | null
  created_at: Date
  updated_at: Date
}

export interface Submission {
  id: string
  user_id: string
  challenge_id: string
  submitted_flag: string
  is_correct: boolean
  submitted_at: Date
}

export interface Solve {
  id: string
  user_id: string
  challenge_id: string
  solved_at: Date
}

// Challenge without the flag (for public display)
export type PublicChallenge = Omit<Challenge, "flag">
