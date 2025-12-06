import { redirect } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { isAdmin } from "@/lib/auth"
import { getAllChallenges, getAllSubmissions } from "@/lib/challenges"
import { AdminDashboard } from "@/components/admin-dashboard"

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const adminCheck = await isAdmin()

  if (!adminCheck) {
    redirect("/login")
  }

  const challenges = await getAllChallenges()
  const submissions = await getAllSubmissions()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AdminDashboard challenges={challenges} submissions={submissions} />
      </main>
    </div>
  )
}
