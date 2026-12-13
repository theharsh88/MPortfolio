import * as React from "react"
import { IconAward, IconBrandGithub, IconBrandLinkedin, IconCode, IconHome, IconMail, IconUser } from "@tabler/icons-react"
import { InkwellScrollComic } from "@/components/ui/inkwell-scroll-comic"
import { FloatingDock } from "@/components/ui/floating-dock"
import { LogoMarquee } from "@/components/ui/logo-marquee"
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer"
import { STORY } from "@/story"
import { CERTS, EDUCATION, PROFILE, PROJECTS, SKILLS } from "@/data"
import { LOGOS } from "@/logos"
import walk from "@/assets/comic/panel-walk.webp"
import face from "@/assets/comic/panel-face.webp"
import steps from "@/assets/comic/panel-steps.webp"
import moon from "@/assets/comic/moon.webp"
import hand from "@/assets/comic/inset-hand.webp"
import boot from "@/assets/comic/inset-boot.webp"

const IMAGES = {
  "panel-walk.webp": walk, "panel-face.webp": face, "panel-steps.webp": steps,
  "moon.webp": moon, "inset-hand.webp": hand, "inset-boot.webp": boot,
}

const CAPTIONS = [
  "Chapter I. A blank terminal, a lot of questions.",
  "So I open the editor and start walking.",
  "Then the idea turns up, usually inside the data.",
  "I'm Harsh. I build ML models, APIs and the pipelines that ship them.",
  "Step by step: test, lint, scan, deploy. Roll back if it breaks.",
  "Until the build goes green and one red dot is left.",
]

const icon = (I: typeof IconHome) => <I className="h-full w-full text-primary" />
const DOCK = [
  { title: "Home", icon: icon(IconHome), href: "#top" },
  { title: "About", icon: icon(IconUser), href: "#about" },
  { title: "Projects", icon: icon(IconCode), href: "#work" },
  { title: "Certifications", icon: icon(IconAward), href: "#certifications" },
  { title: "Contact", icon: icon(IconMail), href: "#contact" },
  { title: "GitHub", icon: icon(IconBrandGithub), href: PROFILE.github },
  { title: "LinkedIn", icon: icon(IconBrandLinkedin), href: PROFILE.linkedin },
]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="mb-10 border-b border-border pb-4 text-3xl font-bold text-foreground">
        <span className="mr-3 inline-block h-5 w-5 bg-primary" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function App() {
  // "Home" also rewinds the comic to its first panel.
  React.useEffect(() => {
    const rewind = () => {
      if (location.hash === "#top") document.querySelector("[data-isc-scroller]")?.scrollTo({ top: 0 })
    }
    window.addEventListener("hashchange", rewind)
    return () => window.removeEventListener("hashchange", rewind)
  }, [])

  return (
    <>
      <header id="top">
        <h1 className="sr-only">{PROFILE.name}, portfolio</h1>
        <InkwellScrollComic
          className="comic"
          height="calc(100svh - 88px)"
          name="Harsh"
          captions={CAPTIONS}
          images={IMAGES}
          pages={STORY}
          cta={{ label: "Say hello", href: "#contact" }}
        />
        <div className="h-[88px]" aria-hidden="true" />
      </header>

      <main>
        <Section id="about" title="About">
          <p className="max-w-3xl text-base leading-8">{PROFILE.summary}</p>
          <p className="mt-3 text-sm text-muted-foreground">{PROFILE.location} · English, Hindi, Odia</p>
          <dl className="mt-10 grid gap-px border border-border bg-border md:grid-cols-2">
            {SKILLS.map(([k, v]) => (
              <div key={k} className="bg-card p-5 last:md:col-span-2">
                <dt className="text-xs tracking-widest text-primary uppercase">{k}</dt>
                <dd className="mt-2 text-sm leading-6">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">Away from the keyboard: school-team football and ten years of fine arts.</p>
        </Section>

        <Section id="work" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {PROJECTS.map((p) => (
              <article key={p.title} className="flex flex-col border border-border bg-card p-6 transition-colors hover:border-primary">
                <h3 className="text-lg leading-7 font-bold">{p.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="bg-secondary px-2 py-1 text-xs text-primary">{s}</li>
                  ))}
                </ul>
                <ul className="mt-4 list-[square] space-y-2 pl-5 text-sm leading-6 marker:text-primary">
                  {p.points.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {p.note && <p className="mt-auto pt-4 text-xs text-muted-foreground">{p.note}</p>}
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Courses & certifications">
          <ul className="divide-y divide-border border-y border-border">
            {CERTS.map(([when, what, who]) => (
              <li key={what + who} className="grid gap-1 py-4 text-sm md:grid-cols-[7rem_1fr_16rem] md:gap-4">
                <span className="text-muted-foreground">{when}</span>
                <span className="font-medium">{what}</span>
                <span className="text-primary">{who}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 mb-3 text-center text-xs tracking-widest text-muted-foreground uppercase">Learned with</p>
          <LogoMarquee logos={LOGOS} />
        </Section>

        <Section id="education" title="Education">
          <ol className="space-y-6 border-l-2 border-primary pl-6">
            {EDUCATION.map(([when, what, where]) => (
              <li key={what}>
                <p className="text-xs text-primary">{when}</p>
                <p className="mt-1 font-medium">{what}</p>
                <p className="text-sm text-muted-foreground">{where}</p>
              </li>
            ))}
          </ol>
        </Section>
      </main>

      <div id="contact" className="bg-background pb-24">
        <PushpinTearFooter
          brand="harsh."
          name="harsh singh"
          logo={<span style={{ fontSize: "1.5em", fontWeight: 700 }}>HS</span>}
          logoHref="#top"
          email={PROFILE.email}
          socials={[
            { icon: "github", label: "GitHub", href: PROFILE.github },
            { icon: "linkedin", label: "LinkedIn", href: PROFILE.linkedin },
          ]}
          newsletter={null}
          status={{ label: "open to opportunities" }}
          mark="HS / 2026"
          timeZone="Asia/Kolkata"
          timeLabel="IST"
          columns={[
            {
              title: "index",
              links: [
                { label: "About", href: "#about" },
                { label: "Projects", href: "#work" },
              ],
              cta: { label: "work.", href: "#work" },
            },
            {
              title: "elsewhere",
              links: [
                { label: "GitHub", href: PROFILE.github },
                { label: "LinkedIn", href: PROFILE.linkedin },
              ],
              cta: { label: "talk.", href: "mailto:" + PROFILE.email },
            },
          ]}
          sideLinks={[
            { icon: "doc", label: "courses", href: "#certifications" },
            { icon: "github", label: "code", href: PROFILE.github },
          ]}
          chat={{ label: "say hi" }}
          copyright="© 2026 Harsh Singh"
          credit="built in bhubaneswar"
          handle={{ label: "@theharsh88", href: PROFILE.github }}
          sheet="#85adad"
          sheetInk="#0e0e11"
          paper="#121216"
          paperInk="#85adad"
          fontSans='"IBM Plex Mono", ui-monospace, monospace'
        />
      </div>

      <nav aria-label="Dock" className="pointer-events-none fixed inset-x-0 bottom-3 z-[100] flex justify-end px-4 md:justify-center">
        <div className="pointer-events-auto">
          <FloatingDock items={DOCK} />
        </div>
      </nav>
    </>
  )
}
