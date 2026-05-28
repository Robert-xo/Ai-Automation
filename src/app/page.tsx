import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">AutoAgency</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium px-4 py-2 rounded-lg gradient-primary text-white hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-subtle pointer-events-none" />
        <div className="container mx-auto px-4 pt-20 pb-32 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary mb-8">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            AI-Powered Freelance Automation
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Automate Your
            <br />
            <span className="gradient-text">Freelance Agency</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            AutoAgency finds, qualifies, and applies to freelancing jobs across marketplaces — 
            replacing manual lead generation with a fully autonomous AI pipeline.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity glow"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-border bg-card text-foreground font-semibold hover:bg-accent transition-colors"
            >
              Watch Demo
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            {[
              { value: "10K+", label: "Jobs Scanned/Day" },
              { value: "85%", label: "Avg. Reply Rate" },
              { value: "3.2x", label: "More Proposals" },
              { value: "12hrs", label: "Time Saved/Week" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything You Need to
            <br />
            <span className="gradient-text">Scale Your Agency</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From job discovery to delivery — automate every step of your freelance acquisition pipeline.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "AI Job Discovery", desc: "Continuous scanning across 6+ marketplaces with smart filtering and budget analysis." },
            { title: "Smart Qualification", desc: "AI scores leads 1-100, detects scams, estimates profit margins before you apply." },
            { title: "Auto Proposal Writing", desc: "GPT-powered proposals tailored to each job with 5 tone presets for any client." },
            { title: "Automation Engine", desc: "Auto-fill forms, attach portfolios, answer screening questions. Manual or full auto mode." },
            { title: "Outsourcing Workflow", desc: "Assign won projects, track milestones, manage team, and calculate profits per project." },
            { title: "AI Chat Assistant", desc: "Auto-respond to clients, negotiate, generate invoices, and handle follow-ups." },
          ].map((feature) => (
            <div
              key={feature.title}
              className="glass-card p-8 hover:scale-[1.02] transition-all duration-300"
            >
              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-24">
        <div className="glass-card p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 gradient-primary opacity-5" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Ready to Automate Your Agency?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Join hundreds of agencies using AutoAgency to win more projects with less effort.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity glow"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 AutoAgency. All rights reserved.
        </div>
      </footer>
    </div>
  );
}