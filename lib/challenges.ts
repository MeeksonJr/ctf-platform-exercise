import { sql, type Challenge, type PublicChallenge, type Submission } from "./db"

// Get all active challenges (without flags)
export async function getPublicChallenges(): Promise<PublicChallenge[]> {
  const result = await sql`
    SELECT id, title, description, difficulty, points, category, is_active, created_at, updated_at
    FROM public.challenges
    WHERE is_active = true
    ORDER BY points ASC, created_at DESC
  `
  return result as PublicChallenge[]
}

// Get all challenges for admin (with flags)
export async function getAllChallenges(): Promise<Challenge[]> {
  const result = await sql`
    SELECT *
    FROM public.challenges
    ORDER BY created_at DESC
  `
  return result as Challenge[]
}

// Get single challenge by ID (admin only - includes flag)
export async function getChallengeById(id: string): Promise<Challenge | null> {
  const result = await sql`
    SELECT * FROM public.challenges WHERE id = ${id} LIMIT 1
  `
  return result[0] as Challenge | null
}

// Create new challenge
export async function createChallenge(data: {
  title: string
  description: string
  flag: string
  difficulty: Challenge["difficulty"]
  points: number
  category: string
  created_by?: string
}): Promise<Challenge> {
  const result = await sql`
    INSERT INTO public.challenges (title, description, flag, difficulty, points, category, created_by)
    VALUES (${data.title}, ${data.description}, ${data.flag}, ${data.difficulty}, ${data.points}, ${data.category}, ${data.created_by || null})
    RETURNING *
  `
  return result[0] as Challenge
}

// Update challenge
export async function updateChallenge(
  id: string,
  data: Partial<Omit<Challenge, "id" | "created_at">>,
): Promise<Challenge | null> {
  const result = await sql`
    UPDATE public.challenges
    SET 
      title = COALESCE(${data.title || null}, title),
      description = COALESCE(${data.description || null}, description),
      flag = COALESCE(${data.flag || null}, flag),
      difficulty = COALESCE(${data.difficulty || null}, difficulty),
      points = COALESCE(${data.points || null}, points),
      category = COALESCE(${data.category || null}, category),
      is_active = COALESCE(${data.is_active ?? null}, is_active),
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `
  return result[0] as Challenge | null
}

// Delete challenge
export async function deleteChallenge(id: string): Promise<boolean> {
  const result = await sql`
    DELETE FROM public.challenges WHERE id = ${id} RETURNING id
  `
  return result.length > 0
}

// Submit flag
export async function submitFlag(
  userId: string,
  challengeId: string,
  submittedFlag: string,
): Promise<{ success: boolean; correct: boolean; message: string; alreadySolved?: boolean }> {
  try {
    // Get the challenge
    const challenge = await sql`
      SELECT flag FROM public.challenges WHERE id = ${challengeId} AND is_active = true LIMIT 1
    `

    if (challenge.length === 0) {
      return { success: false, correct: false, message: "Challenge not found" }
    }

    // Check if already solved
    const existingSolve = await sql`
      SELECT id FROM public.solves 
      WHERE user_id = ${userId} AND challenge_id = ${challengeId}
      LIMIT 1
    `

    if (existingSolve.length > 0) {
      return { success: true, correct: true, message: "Already solved!", alreadySolved: true }
    }

    const isCorrect = challenge[0].flag === submittedFlag.trim()

    // Record the submission
    await sql`
      INSERT INTO public.submissions (user_id, challenge_id, submitted_flag, is_correct)
      VALUES (${userId}, ${challengeId}, ${submittedFlag}, ${isCorrect})
    `

    // If correct, record the solve
    if (isCorrect) {
      await sql`
        INSERT INTO public.solves (user_id, challenge_id)
        VALUES (${userId}, ${challengeId})
        ON CONFLICT DO NOTHING
      `
      return { success: true, correct: true, message: "Correct! Flag captured!" }
    }

    return { success: true, correct: false, message: "Incorrect flag. Try again!" }
  } catch (error) {
    console.error("Submit flag error:", error)
    return { success: false, correct: false, message: "Submission failed" }
  }
}

// Get user's solved challenges
export async function getUserSolves(userId: string): Promise<string[]> {
  const result = await sql`
    SELECT challenge_id FROM public.solves WHERE user_id = ${userId}
  `
  return result.map((r) => r.challenge_id as string)
}

// Get user stats
export async function getUserStats(userId: string): Promise<{
  totalSolves: number
  totalPoints: number
  rank: number
}> {
  const stats = await sql`
    SELECT 
      COUNT(s.id) as total_solves,
      COALESCE(SUM(c.points), 0) as total_points
    FROM public.solves s
    JOIN public.challenges c ON s.challenge_id = c.id
    WHERE s.user_id = ${userId}
  `

  const totalPoints = Number(stats[0]?.total_points) || 0

  // Calculate rank
  const rankResult = await sql`
    SELECT COUNT(*) + 1 as rank
    FROM (
      SELECT user_id, SUM(c.points) as points
      FROM public.solves s
      JOIN public.challenges c ON s.challenge_id = c.id
      GROUP BY user_id
      HAVING SUM(c.points) > ${totalPoints}
    ) as higher_ranked
  `

  return {
    totalSolves: Number(stats[0]?.total_solves) || 0,
    totalPoints,
    rank: Number(rankResult[0]?.rank) || 1,
  }
}

// Get all submissions for admin
export async function getAllSubmissions(): Promise<(Submission & { username: string; challenge_title: string })[]> {
  const result = await sql`
    SELECT 
      s.*,
      u.username,
      c.title as challenge_title
    FROM public.submissions s
    JOIN public.users u ON s.user_id = u.id
    JOIN public.challenges c ON s.challenge_id = c.id
    ORDER BY s.submitted_at DESC
    LIMIT 100
  `
  return result as (Submission & { username: string; challenge_title: string })[]
}

// Get leaderboard
export async function getLeaderboard(): Promise<{ username: string; points: number; solves: number }[]> {
  const result = await sql`
    SELECT 
      u.username,
      COALESCE(SUM(c.points), 0) as points,
      COUNT(s.id) as solves
    FROM public.users u
    LEFT JOIN public.solves s ON u.id = s.user_id
    LEFT JOIN public.challenges c ON s.challenge_id = c.id
    WHERE u.role = 'user'
    GROUP BY u.id, u.username
    ORDER BY points DESC, solves DESC
    LIMIT 50
  `
  return result.map((r) => ({
    username: r.username as string,
    points: Number(r.points),
    solves: Number(r.solves),
  }))
}
