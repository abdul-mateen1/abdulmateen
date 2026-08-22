import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "../lib/projects-data";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { CometCard } from "@/components/ui/comet-card";
import { BackgroundLines } from "@/components/ui/background-lines";
import { StarsBackground } from "@/components/ui/stars-background";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Abdul Mateen" },
      { name: "description", content: "A selection of software projects I've designed, built, and shipped." },
      { property: "og:title", content: "Projects — Abdul Mateen" },
      { property: "og:description", content: "A selection of software projects I've designed, built, and shipped." },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <main>
      <StarsBackground></StarsBackground>
    <BackgroundLines>
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <header className="animate-fade-up max-w-2xl">
        <h1 className="text-4xl font-semibold text-foreground md:text-5xl">Projects</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A selection of things I've built recently. Each one taught me
          something worth sharing.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <CometCard>
          <article
            key={p.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
          >
            <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/30">
              {p.image ? (
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-primary/60">
                  {p.title.replace(/[\[\]]/g, "").charAt(0)}
                </div>
              )}
            </div>
            <div className="container">
              
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                {p.demo && (
                  <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
                  >
                    <ExternalLink size={14} /> Live
                  </a>
                )}
                {p.repo && (
                  <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary"
                  >
                    <Github size={14} /> Code
                  </a>
                )}
              </div>
            </div>
        
            </div>
          </article>
          </CometCard>
        ))}
      </div>
    </div>
    </BackgroundLines>
    </main>
  );
}