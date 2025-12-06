"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createChallengeAction, updateChallengeAction, deleteChallengeAction } from "@/app/actions/challenges"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Shield, Plus, Pencil, Trash2, Flag, Users, CheckCircle, XCircle, Loader2 } from "lucide-react"
import type { Challenge, Submission } from "@/lib/db"

interface AdminDashboardProps {
  challenges: Challenge[]
  submissions: (Submission & { username: string; challenge_title: string })[]
}

const difficultyColors = {
  easy: "bg-easy/20 text-easy border-easy/30",
  medium: "bg-medium/20 text-medium border-medium/30",
  hard: "bg-hard/20 text-hard border-hard/30",
  expert: "bg-expert/20 text-expert border-expert/30",
}

export function AdminDashboard({ challenges, submissions }: AdminDashboardProps) {
  const router = useRouter()
  const [createOpen, setCreateOpen] = useState(false)
  const [editingChallenge, setEditingChallenge] = useState<Challenge | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleCreate(formData: FormData) {
    setLoading(true)
    setError(null)

    const result = await createChallengeAction(formData)

    if (result.error) {
      setError(result.error)
      setLoading(false)
      return
    }

    setLoading(false)
    setCreateOpen(false)
    router.refresh()
  }

  async function handleUpdate(formData: FormData) {
    if (!editingChallenge) return

    setLoading(true)
    setError(null)

    const result = await updateChallengeAction(editingChallenge.id, formData)

    if (result.error) {
      setError(result.error)
      setLoading(false)
      return
    }

    setLoading(false)
    setEditingChallenge(null)
    router.refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this challenge?")) return

    const result = await deleteChallengeAction(id)

    if (result.error) {
      alert(result.error)
      return
    }

    router.refresh()
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            Admin Dashboard
          </h1>
          <p className="mt-2 text-muted-foreground">Manage challenges and view submissions</p>
        </div>
      </div>

      <Tabs defaultValue="challenges" className="space-y-6">
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger
            value="challenges"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Flag className="mr-2 h-4 w-4" />
            Challenges ({challenges.length})
          </TabsTrigger>
          <TabsTrigger
            value="submissions"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Users className="mr-2 h-4 w-4" />
            Submissions ({submissions.length})
          </TabsTrigger>
        </TabsList>

        {/* Challenges Tab */}
        <TabsContent value="challenges" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Challenge
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-foreground">Create Challenge</DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Add a new challenge to the platform
                  </DialogDescription>
                </DialogHeader>
                <ChallengeForm onSubmit={handleCreate} loading={loading} error={error} />
              </DialogContent>
            </Dialog>
          </div>

          {challenges.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center">
              <Flag className="mx-auto h-12 w-12 text-muted-foreground" />
              <h2 className="mt-4 text-lg font-semibold text-foreground">No Challenges</h2>
              <p className="mt-2 text-muted-foreground">Create your first challenge to get started</p>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Title</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Difficulty</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Points</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {challenges.map((challenge) => (
                      <tr key={challenge.id} className="hover:bg-secondary/50">
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-foreground">{challenge.title}</span>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className="border-border text-muted-foreground">
                            {challenge.category}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className={difficultyColors[challenge.difficulty]}>
                            {challenge.difficulty}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-sm font-bold text-primary">{challenge.points}</span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Badge
                            variant="outline"
                            className={
                              challenge.is_active
                                ? "bg-primary/20 text-primary border-primary/30"
                                : "bg-muted text-muted-foreground border-border"
                            }
                          >
                            {challenge.is_active ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Dialog
                              open={editingChallenge?.id === challenge.id}
                              onOpenChange={(open) => setEditingChallenge(open ? challenge : null)}
                            >
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-muted-foreground hover:text-foreground"
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="bg-card border-border max-w-lg">
                                <DialogHeader>
                                  <DialogTitle className="text-foreground">Edit Challenge</DialogTitle>
                                  <DialogDescription className="text-muted-foreground">
                                    Update challenge details
                                  </DialogDescription>
                                </DialogHeader>
                                <ChallengeForm
                                  challenge={challenge}
                                  onSubmit={handleUpdate}
                                  loading={loading}
                                  error={error}
                                />
                              </DialogContent>
                            </Dialog>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(challenge.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Submissions Tab */}
        <TabsContent value="submissions">
          {submissions.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center">
              <Users className="mx-auto h-12 w-12 text-muted-foreground" />
              <h2 className="mt-4 text-lg font-semibold text-foreground">No Submissions Yet</h2>
              <p className="mt-2 text-muted-foreground">Submissions will appear here when users attempt challenges</p>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">User</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Challenge</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Submitted Flag</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Result</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {submissions.map((submission) => (
                      <tr key={submission.id} className="hover:bg-secondary/50">
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-foreground">{submission.username}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-muted-foreground">{submission.challenge_title}</span>
                        </td>
                        <td className="px-6 py-4">
                          <code className="rounded bg-secondary px-2 py-1 text-xs font-mono text-foreground">
                            {submission.submitted_flag.substring(0, 30)}
                            {submission.submitted_flag.length > 30 ? "..." : ""}
                          </code>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {submission.is_correct ? (
                            <Badge className="bg-primary/20 text-primary border-primary/30">
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Correct
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="bg-destructive/20 text-destructive border-destructive/30"
                            >
                              <XCircle className="mr-1 h-3 w-3" />
                              Wrong
                            </Badge>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm text-muted-foreground">
                            {new Date(submission.submitted_at).toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ChallengeForm({
  challenge,
  onSubmit,
  loading,
  error,
}: {
  challenge?: Challenge
  onSubmit: (formData: FormData) => Promise<void>
  loading: boolean
  error: string | null
}) {
  return (
    <form action={onSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="title" className="text-foreground">
          Title
        </Label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={challenge?.title}
          className="bg-secondary border-border text-foreground"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-foreground">
          Description
        </Label>
        <Textarea
          id="description"
          name="description"
          required
          rows={4}
          defaultValue={challenge?.description}
          className="bg-secondary border-border text-foreground"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="flag" className="text-foreground">
          Flag
        </Label>
        <Input
          id="flag"
          name="flag"
          required
          placeholder="CTF{...}"
          defaultValue={challenge?.flag}
          className="bg-secondary border-border text-foreground font-mono"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category" className="text-foreground">
            Category
          </Label>
          <Input
            id="category"
            name="category"
            required
            placeholder="web, crypto, misc..."
            defaultValue={challenge?.category}
            className="bg-secondary border-border text-foreground"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="points" className="text-foreground">
            Points
          </Label>
          <Input
            id="points"
            name="points"
            type="number"
            required
            min={1}
            defaultValue={challenge?.points || 100}
            className="bg-secondary border-border text-foreground"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="difficulty" className="text-foreground">
            Difficulty
          </Label>
          <Select name="difficulty" defaultValue={challenge?.difficulty || "easy"}>
            <SelectTrigger className="bg-secondary border-border text-foreground">
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
              <SelectItem value="expert">Expert</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {challenge && (
          <div className="space-y-2">
            <Label htmlFor="is_active" className="text-foreground">
              Status
            </Label>
            <Select name="is_active" defaultValue={challenge.is_active ? "true" : "false"}>
              <SelectTrigger className="bg-secondary border-border text-foreground">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="true">Active</SelectItem>
                <SelectItem value="false">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : challenge ? (
          "Update Challenge"
        ) : (
          "Create Challenge"
        )}
      </Button>
    </form>
  )
}
