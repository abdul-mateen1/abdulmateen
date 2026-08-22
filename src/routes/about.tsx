
import { BackgroundBeams } from "@/components/ui/background-beams";
import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Briefcase, Code2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Abdul Mateen" },
      { name: "description", content: "Background, education, skills, and experience of Abdul Mateen." },
      { property: "og:title", content: "About — Abdul Mateen" },
      { property: "og:description", content: "Background, education, skills, and experience of Abdul Mateen." },
    ],
  }),
  component: About,
});

const education = [
  { degree: "BS Software Engineering", school: "Sir Syed University of Engineering and Technology", years: "[2022–2026]", detail: "CGPA: [3.4/4.0]" },
  { degree: "Intermediate", school: "Army Public School and College System", years: "[2019–2021]", detail: "Grade: A+" },
  { degree: "Matriculation", school: "Army Public School and College System", years: "[2017–2019]", detail: "Grade: A" },
];

const skills = [
  { group: "Languages", items: ["Python", "Java", "SQL", "HTML", "C++"] },
  { group: "Frameworks", items: ["Tailwind CSS"] },
  { group: "Tools", items: ["Git", "VS Code", "JetBrains IntelliJ IDEA"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
];

const experience = [
  {
    role: "[No prior experience]",
    // company: "[Company Name]",
    // duration: "[Jun 2024 – Sep 2024]",
    // bullets: [
    //   "Built and shipped [feature] used by [X] users.",
    //   "Improved [metric] by [Y]% through [technique].",
    //   "Collaborated with a team of [N] engineers using agile workflows.",
    // ],
  },
  // {
  //   role: "[Freelance Developer]",
  //   company: "[Self-employed]",
  //   duration: "[2023 – Present]",
  //   bullets: [
  //     "Delivered [N] client websites end-to-end.",
  //     "Owned design, implementation, and deployment.",
  //   ],
  // },
];

function About() {
  return (
    <main>
      <BackgroundBeams></BackgroundBeams>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <header className="animate-fade-up max-w-3xl">

          <h1 className="text-4xl font-semibold text-foreground md:text-5xl">About me</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            I got into software domain after seeing its potential and the rising heat of Websites and Desktop Apps.
            Then considering this, I enrolled in a Bachelor's pogram in Software Engineering at Sir Syed University of Engineering and Technology.
            <br></br>
            What drives me is the problem-solving itself — taking something messy or unclear
            and turning it into something simple and functional. I care as much about how
            code reads as whether it runs, and I'm happiest when I'm learning something new,
            whether that's a framework, a tool, or just a better way to think through a bug.
          </p>
        </header>

        <section className="mt-16">
          <SectionHeading icon={<GraduationCap size={18} />} title="Education & Academics" />
          <ol className="mt-8 space-y-4">
            {education.map((e) => (
              <li key={e.degree} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{e.degree}</h3>
                  <span className="text-sm text-muted-foreground">{e.years}</span>
                </div>
                <p className="mt-1 text-sm text-primary">{e.school}</p>
                <p className="mt-2 text-sm text-muted-foreground">{e.detail}</p>
              </li>
            ))}
          </ol>
        </section>
        
        <section className="mt-16">
          <SectionHeading icon={<Code2 size={18} />} title="Skills" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">{s.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">

          <SectionHeading icon={<Briefcase size={18} />} title="Experience" />
          <ol className="mt-8 space-y-4">
            {experience.map((x) => (
              <li key={x.role} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{x.role}</h3>
                  {/* <span className="text-sm text-muted-foreground">{x.duration}</span> */}
                </div>
                {/* <p className="mt-1 text-sm text-primary">{x.company}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {x.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul> */}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

function SectionHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </span>
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
    </div>
  );
}