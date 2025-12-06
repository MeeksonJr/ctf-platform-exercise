import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Flag, Shield, Trophy, Terminal, Code, Lock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
              <Terminal className="h-4 w-4" />
              Capture The Flag
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
              Test Your
              <span className="text-primary"> Hacking </span>
              Skills
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              A platform for security enthusiasts to practice their skills through hands-on challenges. Solve puzzles,
              capture flags, and climb the leaderboard.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/challenges">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Flag className="mr-2 h-5 w-5" />
                  Start Hacking
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="border-border hover:bg-secondary bg-transparent">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">Why Choose Our Platform?</h2>
            <p className="mt-4 text-muted-foreground">Everything you need to sharpen your cybersecurity skills</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-8">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Diverse Challenges</h3>
              <p className="text-muted-foreground">
                From web exploitation to cryptography, explore challenges across multiple security domains.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-8">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Competitive Rankings</h3>
              <p className="text-muted-foreground">
                Compete with other players, earn points, and see how you stack up on the global leaderboard.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-8">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Learn by Doing</h3>
              <p className="text-muted-foreground">
                Hands-on experience is the best way to learn. Practice real-world security scenarios safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 text-center">
          <Shield className="mx-auto h-12 w-12 text-primary mb-6" />
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Begin?</h2>
          <p className="mx-auto max-w-xl text-muted-foreground mb-8">
            Join thousands of security researchers and enthusiasts. Start solving challenges today.
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Terminal className="h-5 w-5" />
              <span className="text-sm">CTF Platform</span>
            </div>
            <p className="text-sm text-muted-foreground">Built for security enthusiasts</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
