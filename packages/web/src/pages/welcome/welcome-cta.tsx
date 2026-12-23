import { ArrowRight, Github, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { welcomeLinks } from './welcome-links'

export function WelcomeCta({ onTryDemo }: WelcomeCtaProps) {
  return (
    <section className="border-y border-border/80 bg-card/40">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Self-hosted or cloud — same open-source core.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          Run it yourself with Docker and Postgres, or sign in to an existing project. Either way, you get the same
          MCP-first automation engine.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild className="gap-2">
            <Link to="/login">
              <span>Sign In</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={onTryDemo}
            className="gap-2 border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 hover:text-primary"
          >
            <Play className="h-4 w-4" />
            <span>Try Demo</span>
          </Button>
          <Button size="lg" variant="ghost" asChild className="gap-2">
            <a href={welcomeLinks.githubRepo} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" />
              <span>Self-Host on GitHub</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

export interface WelcomeCtaProps {
  onTryDemo: () => void
}
