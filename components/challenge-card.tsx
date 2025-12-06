"use client"

import type React from "react"

import { useState } from "react"
import { submitFlagAction } from "@/app/actions/challenges"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Flag, CheckCircle, XCircle, Loader2, Lock } from "lucide-react"
import type { PublicChallenge } from "@/lib/db"

interface ChallengeCardProps {
  challenge: PublicChallenge
  isSolved: boolean
  isLoggedIn: boolean
}

const difficultyColors = {
  easy: "bg-easy/20 text-easy border-easy/30",
  medium: "bg-medium/20 text-medium border-medium/30",
  hard: "bg-hard/20 text-hard border-hard/30",
  expert: "bg-expert/20 text-expert border-expert/30",
}

export function ChallengeCard({ challenge, isSolved, isLoggedIn }: ChallengeCardProps) {
  const [open, setOpen] = useState(false)
  const [flag, setFlag] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{
    correct: boolean
    message: string
  } | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!flag.trim()) return

    setLoading(true)
    setResult(null)

    const response = await submitFlagAction(challenge.id, flag)

    setLoading(false)
    setResult({
      correct: response.correct,
      message: response.message || response.error || "Unknown error",
    })

    if (response.correct) {
      setFlag("")
    }
  }

  return (
    <div
      className={`rounded-lg border bg-card p-6 transition-all hover:border-primary/50 ${
        isSolved ? "border-primary/50 bg-primary/5" : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className={difficultyColors[challenge.difficulty]}>
              {challenge.difficulty}
            </Badge>
            <Badge variant="outline" className="border-border text-muted-foreground">
              {challenge.category}
            </Badge>
            {isSolved && (
              <Badge className="bg-primary/20 text-primary border-primary/30">
                <CheckCircle className="mr-1 h-3 w-3" />
                Solved
              </Badge>
            )}
          </div>
          <h3 className="text-lg font-semibold text-foreground truncate">{challenge.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{challenge.description}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-2xl font-bold text-primary">{challenge.points}</div>
          <div className="text-xs text-muted-foreground">points</div>
        </div>
      </div>

      <div className="mt-4">
        {isLoggedIn ? (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                variant={isSolved ? "outline" : "default"}
                className={
                  isSolved
                    ? "w-full border-primary/50 text-primary hover:bg-primary/10"
                    : "w-full bg-primary text-primary-foreground hover:bg-primary/90"
                }
              >
                <Flag className="mr-2 h-4 w-4" />
                {isSolved ? "View Challenge" : "Submit Flag"}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">{challenge.title}</DialogTitle>
                <DialogDescription className="text-muted-foreground">{challenge.description}</DialogDescription>
              </DialogHeader>

              {/* Hidden comment for the "Hidden in Plain Sight" challenge */}
              {/* FLAG: CTF{inspect_element_ftw} */}

              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Input
                    value={flag}
                    onChange={(e) => setFlag(e.target.value)}
                    placeholder="CTF{...}"
                    disabled={loading}
                    className="bg-secondary border-border text-foreground font-mono placeholder:text-muted-foreground"
                  />
                </div>

                {result && (
                  <div
                    className={`flex items-center gap-2 rounded-lg p-3 text-sm ${
                      result.correct
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "bg-destructive/10 text-destructive border border-destructive/20"
                    }`}
                  >
                    {result.correct ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    {result.message}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading || !flag.trim()}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <Flag className="mr-2 h-4 w-4" />
                      Submit Flag
                    </>
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        ) : (
          <Button variant="outline" className="w-full border-border text-muted-foreground bg-transparent" disabled>
            <Lock className="mr-2 h-4 w-4" />
            Login to Submit
          </Button>
        )}
      </div>
    </div>
  )
}
