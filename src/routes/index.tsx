import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { BackgroundLines } from "@/components/ui/background-lines";
import { CometCard } from "@/components/ui/comet-card";
import { StarsBackground } from "@/components/ui/stars-background";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main>
      <StarsBackground></StarsBackground>
    <BackgroundLines>
    <section className="relative overflow-hidden">
      
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.3fr_1fr] md:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Available for new opportunities
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] text-foreground md:text-6xl">
            Hi, I'm 
            {/* <Cover> */}
            <span className="text-primary"> Abdul Mateen</span>.
            {/* </Cover> */}
            <br />I build thoughtful software.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Becoming my better version is my goal. I am a software engineer with a passion for building reliable, human-centered products. I enjoy learning new technologies and applying them to solve real-world problems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90"
            >
              View Projects <ArrowRight size={16} />
            </Link>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
            >
              <Download size={16} /> Download CV
            </a>
          </div>
          <div className="mt-8 flex gap-3">
            {[
              { href: "https://www.github.com/Mateen-Shaikh", icon: Github, label: "GitHub" },
              { href: "https://www.linkedin.com/in/abdul-mateen-90352a318", icon: Linkedin, label: "LinkedIn" },
              { href: "mailto:abdulmateen33e@gmail.com", icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="rounded-full border border-border bg-card p-2.5 text-muted-foreground transition hover:text-primary"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="animate-fade-up flex items-center justify-center">
          <div className="relative">
            
            <div className="flex h-72 w-72 items-center justify-center rounded-3xl border border-border bg-card text-6xl font-semibold text-primary shadow-[var(--shadow-soft)] md:h-80 md:w-80">
              <CometCard>AM</CometCard>
              
            </div>
          </div>
        </div>
      </div>

      {/* <div className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-semibold text-foreground">A quick intro</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            As a software engineer, I am passionate about building reliable and human-centered products. I enjoy learning new technologies and applying them to solve real-world problems. 
          </p>
        </div>
      </div> */}
    </section>
    </BackgroundLines>
    </main>
  );
}
