import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Flag, Shield, Trophy, Terminal, Code, Lock, Sparkles } from "lucide-react"

// Force dynamic rendering since Navbar uses database
export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20 dark:from-blue-500/10 dark:via-purple-500/10 dark:to-pink-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-400/30 via-transparent to-transparent dark:from-blue-500/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-400/30 via-transparent to-transparent dark:from-purple-500/20" />
        
        {/* Glowing orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl dark:bg-blue-500/20" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl dark:bg-purple-500/20" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-300 mb-6 shadow-lg shadow-blue-500/20">
              <Terminal className="h-4 w-4" />
              <Sparkles className="h-3 w-3" />
              Capture The Flag
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl md:text-6xl lg:text-7xl text-balance">
              Test Your
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent"> Hacking </span>
              Skills
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 text-pretty">
              A platform for security enthusiasts to practice their skills through hands-on challenges. Solve puzzles,
              capture flags, and climb the leaderboard.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              <Link href="/challenges" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-all duration-300 text-base sm:text-lg px-8 py-6"
                >
                  <Flag className="mr-2 h-5 w-5" />
                  Start Hacking
                </Button>
              </Link>
              <Link href="/register" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto border-2 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-base sm:text-lg px-8 py-6"
                >
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative border-t border-slate-200/50 dark:border-slate-800/50 bg-gradient-to-b from-white/80 to-slate-50/80 dark:from-slate-900/80 dark:to-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50">Why Choose Our Platform?</h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">Everything you need to sharpen your cybersecurity skills</p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 sm:p-8 shadow-lg hover:shadow-xl hover:shadow-blue-500/20 dark:hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 dark:from-blue-500/30 dark:to-blue-600/30 p-3 group-hover:scale-110 transition-transform duration-300">
                <Code className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 mb-2">Diverse Challenges</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                From web exploitation to cryptography, explore challenges across multiple security domains.
              </p>
            </div>

            <div className="group rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 sm:p-8 shadow-lg hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-pink-500/20 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 dark:from-purple-500/30 dark:to-purple-600/30 p-3 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 mb-2">Competitive Rankings</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                Compete with other players, earn points, and see how you stack up on the global leaderboard.
              </p>
            </div>

            <div className="group rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 sm:p-8 shadow-lg hover:shadow-xl hover:shadow-pink-500/20 dark:hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 dark:from-pink-500/30 dark:to-pink-600/30 p-3 group-hover:scale-110 transition-transform duration-300">
                <Lock className="h-6 w-6 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 mb-2">Learn by Doing</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                Hands-on experience is the best way to learn. Practice real-world security scenarios safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative border-t border-slate-200/50 dark:border-slate-800/50 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-500/5 dark:via-purple-500/5 dark:to-pink-500/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent dark:from-blue-500/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8 text-center">
          <div className="inline-flex rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-3 mb-6 shadow-lg shadow-blue-500/20">
            <Shield className="h-8 w-8 sm:h-12 sm:w-12 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 mb-4">Ready to Begin?</h2>
          <p className="mx-auto max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-8 px-4">
            Join thousands of security researchers and enthusiasts. Start solving challenges today.
          </p>
          <Link href="/register" className="inline-block">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-all duration-300 text-base sm:text-lg px-8 py-6"
            >
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <Terminal className="h-5 w-5" />
              <span className="text-sm font-medium">CTF Platform</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Built for security enthusiasts</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
