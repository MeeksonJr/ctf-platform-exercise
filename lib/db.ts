import { neon } from "@neondatabase/serverless"

// I initialize the SQL client lazily so it doesn't break during build
let sqlClient: ReturnType<typeof neon> | null = null

const getSql = () => {
  if (!sqlClient) {
    const url = process.env.DATABASE_URL
    // If you're building and DATABASE_URL isn't set, I'll use a dummy connection
    if (!url) {
      if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE === "phase-production-build") {
        sqlClient = neon("postgresql://dummy:dummy@localhost:5432/dummy")
      } else {
        console.error("DATABASE_URL is not set! Current NODE_ENV:", process.env.NODE_ENV)
        throw new Error("DATABASE_URL environment variable is not set")
      }
    } else {
      console.log("Initializing database connection with URL:", url.replace(/:[^:@]+@/, ":****@"))
      sqlClient = neon(url)
    }
  }
  return sqlClient
}

// I create a proxy so you can import this module without connecting to the database right away
const createSqlProxy = (): ReturnType<typeof neon> => {
  const handler = {
    apply(_target: any, _thisArg: any, argumentsList: any[]) {
      const client = getSql()
      return (client as any)(...(argumentsList as [TemplateStringsArray, ...any[]]))
    },
    get(_target: any, prop: string | symbol) {
      const client = getSql()
      const value = (client as any)[prop]
      if (typeof value === "function") {
        return value.bind(client)
      }
      return value
    },
  }
  
  const sqlFunction = function (strings: TemplateStringsArray, ...values: any[]): any {
    return getSql()(strings, ...values)
  }
  
  return new Proxy(sqlFunction, handler) as ReturnType<typeof neon>
}

export const sql = createSqlProxy()

// Database model types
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
