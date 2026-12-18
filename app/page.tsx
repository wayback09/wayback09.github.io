import { getProjects } from "@/lib/projects"
import { ArrowDown, ArrowUpRight } from "lucide-react"

export default async function Page() {
  const projects = await getProjects()

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 sm:gap-24">
      <section
        aria-labelledby="intro-heading"
        className="relative flex min-h-[min(70svh,42rem)] items-center py-12"
      >
        <div
          aria-hidden="true"
          className="tv-panel absolute inset-0 -z-10 rounded-3xl"
        />
        <div className="flex max-w-3xl flex-col items-start gap-7 px-5 sm:px-10 lg:px-14">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--tv-cyan)]/30 bg-[var(--tv-cyan)]/5 px-3 py-1.5 text-xs font-medium text-[var(--tv-cyan)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tv-green)] shadow-[0_0_10px_var(--tv-green)]" />
            Developer / open source builder
          </p>
          <h1
            id="intro-heading"
            className="tv-glow-text text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="text-[var(--tv-cyan)]">wayback</span>
          </h1>
          <div
            aria-hidden="true"
            className="tv-test-bars h-1 w-44 rounded-full"
          />
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl sm:leading-8">
            I build custom Minecraft plugins for servers and open-source apps
            and tools.
          </p>
          <a
            href="#tech-stacks"
            className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-foreground hover:text-[var(--tv-cyan)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Explore the stack
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1 motion-reduce:transition-none" />
          </a>
        </div>
      </section>

      {projects.length > 0 && (
        <section aria-labelledby="projects-heading" className="space-y-6">
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected work"
            title="Projects"
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center justify-between gap-4 rounded-xl border bg-card px-4 py-3 transition-[border-color,background-color] hover:border-[var(--tv-cyan)]/50 hover:bg-[var(--tv-cyan)]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="font-medium">{project.title}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground group-hover:text-[var(--tv-cyan)]">
                    View project
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        id="tech-stacks"
        aria-labelledby="tech-heading"
        className="scroll-mt-24 space-y-6"
      >
        <SectionHeading
          id="tech-heading"
          eyebrow="What I use"
          title="Tech stacks"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <TechStack
            index="01"
            title="Minecraft"
            elements={["Paper API", "Java"]}
          />
          <TechStack
            index="02"
            title="Languages"
            elements={["Go", "Rust", "TypeScript", "Python", "Java"]}
          />
          <TechStack
            index="03"
            title="Tools & Frameworks"
            elements={[
              "Wails",
              "Svelte",
              "React",
              "SQLite",
              "Git",
              "Linux",
              "Windows",
            ]}
          />
        </div>
      </section>
    </div>
  )
}

const SectionHeading = ({
  id,
  eyebrow,
  title,
}: {
  id: string
  eyebrow: string
  title: string
}) => (
  <div className="border-b pb-4">
    <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[var(--tv-cyan)] uppercase">
      {eyebrow}
    </p>
    <h2 id={id} className="text-2xl font-bold sm:text-3xl">
      {title}
    </h2>
  </div>
)

const TechStack = ({
  index,
  title,
  elements,
}: {
  index: string
  title: string
  elements: string[]
}) => (
  <div className="rounded-xl border bg-card p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--tv-cyan)]/50 hover:shadow-[0_12px_40px_rgba(0,206,255,0.08)] motion-reduce:transform-none motion-reduce:transition-none">
    <div className="mb-5 flex items-center justify-between">
      <h3 className="text-lg font-medium text-[var(--tv-cyan)]">{title}</h3>
      <span className="text-xs text-muted-foreground">{index}</span>
    </div>
    <ul className="flex flex-wrap gap-2">
      {elements.map((element) => (
        <li
          key={element}
          className="rounded-md border border-border bg-background/50 px-2.5 py-1 text-sm"
        >
          {element}
        </li>
      ))}
    </ul>
  </div>
)
