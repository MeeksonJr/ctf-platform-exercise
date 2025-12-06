import { Navbar } from "@/components/navbar"
import { ChallengeCard } from "@/components/challenge-card"
import { getCurrentUser } from "@/lib/auth"
import { getPublicChallenges, getUserSolves, getUserStats } from "@/lib/challenges"
import { Flag, Trophy, Target, Zap } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function ChallengesPage() {
  const user = await getCurrentUser()
  const challenges = await getPublicChallenges()
  const solvedIds = user ? await getUserSolves(user.userId) : []
  const stats = user ? await getUserStats(user.userId) : null

  // Group challenges by category
  const challengesByCategory = challenges.reduce(
    (acc, challenge) => {
      if (!acc[challenge.category]) {
        acc[challenge.category] = []
      }
      acc[challenge.category].push(challenge)
      return acc
    },
    {} as Record<string, typeof challenges>,
  )

  const categories = Object.keys(challengesByCategory).sort()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Challenges</h1>
          <p className="mt-2 text-muted-foreground">Solve challenges to earn points and climb the leaderboard</p>
        </div>

        {/* User Stats */}
        {user && stats && (
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Solved</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stats.totalSolves}/{challenges.length}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Points</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalPoints}</p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rank</p>
                  <p className="text-2xl font-bold text-foreground">#{stats.rank}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Challenges by Category */}
        {challenges.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <Flag className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-lg font-semibold text-foreground">No Challenges Yet</h2>
            <p className="mt-2 text-muted-foreground">Check back later for new challenges</p>
          </div>
        ) : (
          <div className="space-y-8">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="mb-4 text-xl font-semibold text-foreground capitalize flex items-center gap-2">
                  <Flag className="h-5 w-5 text-primary" />
                  {category}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {challengesByCategory[category].map((challenge) => (
                    <ChallengeCard
                      key={challenge.id}
                      challenge={challenge}
                      isSolved={solvedIds.includes(challenge.id)}
                      isLoggedIn={!!user}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
