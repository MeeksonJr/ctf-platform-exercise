import { Navbar } from "@/components/navbar"
import { getLeaderboard } from "@/lib/challenges"
import { Trophy, Medal, Award } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function LeaderboardPage() {
  const leaderboard = await getLeaderboard()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Trophy className="h-8 w-8 text-primary" />
            Leaderboard
          </h1>
          <p className="mt-2 text-muted-foreground">Top hackers ranked by points earned</p>
        </div>

        {leaderboard.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <Trophy className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-lg font-semibold text-foreground">No Rankings Yet</h2>
            <p className="mt-2 text-muted-foreground">Be the first to solve a challenge!</p>
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Player</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Points</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Solves</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {leaderboard.map((player, index) => (
                    <tr
                      key={player.username}
                      className={`transition-colors hover:bg-secondary/50 ${index < 3 ? "bg-primary/5" : ""}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {index === 0 && <Trophy className="h-5 w-5 text-yellow-500" />}
                          {index === 1 && <Medal className="h-5 w-5 text-gray-400" />}
                          {index === 2 && <Award className="h-5 w-5 text-amber-600" />}
                          <span className={`text-sm font-medium ${index < 3 ? "text-primary" : "text-foreground"}`}>
                            #{index + 1}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-foreground">{player.username}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className="text-sm font-bold text-primary">{player.points}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className="text-sm text-muted-foreground">{player.solves}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
