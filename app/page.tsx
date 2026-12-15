import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

const EMAIL = "federicobarroc@gmail.com";
const GITHUB = "https://github.com/fwr3d";
const LINKEDIN = "https://www.linkedin.com/in/federico-barrera";

// Optional photos: drop files with these names into /public and they appear on the page.
function publicFile(path: string) {
  return existsSync(join(process.cwd(), "public", path)) ? `/${path}` : null;
}

const RESUME = publicFile("resume.pdf");
const PHOTOS = {
  portrait: publicFile("photos/portrait.jpg"),
  about: publicFile("photos/about.jpg"),
  sae: publicFile("photos/sae.jpg"),
  huroca: publicFile("photos/huroca-site.jpg"),
  cascadia: publicFile("projects/cascadia.png"),
  hotel: publicFile("projects/hotel.png"),
};

const HUROCA_ROLES = [
  {
    title: "Part-time intern, data annotation and development",
    when: "Nov 2026 – Present",
    current: true,
    points: [
      "Label images to train computer-vision models for Huroca’s livestock robotics, following company guidelines.",
      "Help with data preparation and software tasks, and report progress in weekly check-ins with the CEO.",
    ],
  },
  {
    title: "Software development intern",
    when: "Jun – Aug 2026",
    current: false,
    points: [
      "Led a full front-end redesign of the company website and delivered the final prototype used at launch.",
      "Planned new site sections (Technology, Success Stories, Investor Relations) with direction from the CTO.",
      "Met weekly with the CEO and CTO to present progress, gather feedback, and set priorities.",
    ],
  },
];

const SIDE_PROJECTS = [
  {
    title: "Cascadia",
    meta: "Hackathon · Simulation, maps",
    award: "2nd place, Ridge Hacks",
    image: PHOTOS.cascadia,
    alt: "Screenshot of the Cascadia tsunami simulator",
    description:
      "A physics-based tsunami simulator for the Cascadia Subduction Zone, with inputs for magnitude and depth and estimates of coastal impact.",
    link: { label: "Source code", href: "https://github.com/fwr3d/cascadia" },
  },
  {
    title: "Hotel booking demand",
    meta: "Aug – Dec 2026 · Python, pandas",
    award: null,
    image: PHOTOS.hotel,
    alt: "Chart from the hotel booking demand study",
    description:
      "A four-person study that merged three hotel datasets covering 119,000+ bookings. I led our three research questions and hypotheses and revised the final report.",
    link: null,
  },
];

const SKILLS = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "HTML/CSS", "Java", "Python"] },
  { group: "Frameworks and tools", items: ["React", "Next.js", "Node.js", "Supabase", "Git and GitHub"] },
];

function Photo({ src, alt, className, sizes }: { src: string; alt: string; className: string; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"} className="object-cover" />
    </div>
  );
}

function SectionTitle({ id, children, aside }: { id?: string; children: React.ReactNode; aside?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-3.5">
      <h2 id={id} className="scroll-mt-24 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
        {children}
      </h2>
      {aside ? <p className="text-soft">{aside}</p> : null}
    </div>
  );
}

function NowCard() {
  return (
    <div className="bg-forest p-7 text-white">
      <p className="flex items-center gap-2.5 text-sm text-sage">
        <span aria-hidden className="relative flex h-2 w-2">
          <span className="pulse absolute inline-flex h-full w-full rounded-full bg-sage" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
        </span>
        Currently, since Nov 2026
      </p>
      <p className="mt-3 font-serif text-2xl leading-snug">Part-time intern at Huroca Inc.</p>
      <p className="mt-1 text-[15px] text-white/80">Data annotation and development, livestock robotics</p>
      <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-[15px]">
        <div className="flex justify-between gap-4">
          <dt className="text-white/65">Studying</dt>
          <dd className="text-right">B.S. Computer Science, Purdue</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-white/65">Award</dt>
          <dd className="text-right">2nd place, Ridge Hacks</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-white/65">Based in</dt>
          <dd className="text-right">Indianapolis, IN</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-white/65">Looking for</dt>
          <dd className="text-right font-semibold">Internships</dd>
        </div>
      </dl>
    </div>
  );
}

function HeroActions() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-3.5">
      <a href={`mailto:${EMAIL}`} className="rounded bg-forest px-5 py-3.5 font-semibold text-white transition-colors hover:bg-forest-2">
        Email me
      </a>
      {RESUME ? (
        <a
          href={RESUME}
          target="_blank"
          rel="noreferrer"
          className="rounded border border-forest px-5 py-[13px] font-semibold text-forest transition-colors hover:bg-mist"
        >
          Download resume
        </a>
      ) : null}
      <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link px-1.5 py-3">
        LinkedIn
      </a>
      <a href={GITHUB} target="_blank" rel="noreferrer" className="link px-1.5 py-3">
        GitHub
      </a>
    </div>
  );
}

const DEK =
  "I’m a computer science student at Purdue, currently interning at Huroca, and I’m looking for my next internship.";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-rule bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3 sm:px-10 sm:py-4">
          <a href="#top" className="whitespace-nowrap font-serif text-xl font-semibold sm:text-2xl">
            Federico Barrera
          </a>
          <nav aria-label="Sections" className="flex items-center gap-x-6 text-[15px] font-medium">
            <a href="#work" className="hidden hover:text-forest sm:inline">Work</a>
            <a href="#experience" className="hidden hover:text-forest sm:inline">Experience</a>
            <a href="#involvement" className="hidden hover:text-forest md:inline">Involvement</a>
            <a href="#about" className="hidden hover:text-forest md:inline">About</a>
            <a href="#contact" className="hidden hover:text-forest sm:inline">Contact</a>
            {RESUME ? (
              <a href={RESUME} target="_blank" rel="noreferrer" className="rounded bg-forest px-4 py-2 text-white transition-colors hover:bg-forest-2">
                Resume
              </a>
            ) : null}
          </nav>
        </div>
      </header>

      <main id="top">
        {PHOTOS.portrait ? (
          <section className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-24 pt-10 sm:px-10 lg:flex-row lg:items-stretch lg:gap-14 lg:pt-14">
            <div className="relative min-h-[460px] overflow-hidden bg-forest lg:min-h-[640px] lg:w-[440px] lg:shrink-0">
              <Image
                src={PHOTOS.portrait}
                alt="Portrait of Federico Barrera"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="rise text-[15px] font-medium text-forest">
                Computer science student · Purdue University, class of 2030
              </p>
              <h1 className="rise mt-4 font-serif text-[clamp(3.5rem,9vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.03em]">
                Federico Barrera
              </h1>
              <p className="rise rise-2 mt-7 max-w-[600px] font-serif text-xl leading-snug text-body sm:text-[26px] sm:leading-[1.4]">
                {DEK}
              </p>
              <HeroActions />
              <div className="mt-10 max-w-[520px]">
                <NowCard />
              </div>
            </div>
          </section>
        ) : (
          <section className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 sm:px-10 sm:pt-20">
            <p className="rise text-[15px] font-medium text-forest">
              Computer science student · Purdue University, class of 2030
            </p>
            <h1 className="rise mt-5 font-serif text-[clamp(3.75rem,12vw,10rem)] font-medium leading-[0.88] tracking-[-0.035em]">
              Federico
              <br />
              Barrera
            </h1>
            <div className="rise rise-2 mt-12 grid gap-12 border-t border-ink pt-10 lg:grid-cols-[1fr_440px] lg:gap-16">
              <div>
                <p className="max-w-[620px] font-serif text-[22px] leading-snug text-body sm:text-[28px] sm:leading-[1.38]">
                  {DEK}
                </p>
                <HeroActions />
              </div>
              <NowCard />
            </div>
          </section>
        )}

        <section aria-labelledby="work" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
            <SectionTitle id="work" aside="From a hackathon to a semester-long study">
              Selected work
            </SectionTitle>

            <article className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
              <a
                href="https://fwr3d.github.io/draftroom"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Draftroom"
                className="group block overflow-hidden bg-paper p-2 shadow-[0_30px_60px_-30px_rgba(18,60,47,0.5)] ring-1 ring-rule"
              >
                <div className="overflow-hidden">
                  <Image
                    src="/projects/draftroom.png"
                    alt="Screenshot of Draftroom"
                    width={1280}
                    height={800}
                    sizes="(min-width: 1024px) 800px, 100vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </a>
              <div>
                <p className="text-[13px] text-soft">Featured · Aug – Sep 2025 · React, JavaScript</p>
                <h3 className="mt-2 font-serif text-[42px] font-medium leading-none">Draftroom</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-body">
                  An interactive fantasy football draft simulator with real-time player selection, team
                  tracking, and realistic draft logic, built for practicing picks before draft day.
                </p>
                <p className="mt-6 flex gap-5">
                  <a href="https://fwr3d.github.io/draftroom" target="_blank" rel="noreferrer" className="link">
                    Live site
                  </a>
                  <a href="https://github.com/fwr3d/draftroom" target="_blank" rel="noreferrer" className="link">
                    Source code
                  </a>
                </p>
              </div>
            </article>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {SIDE_PROJECTS.map((project) => (
                <article key={project.title} className="flex flex-col bg-paper ring-1 ring-rule">
                  {project.image ? (
                    <Photo src={project.image} alt={project.alt} className="aspect-[16/10] w-full bg-rule" />
                  ) : null}
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[13px] text-soft">{project.meta}</p>
                      {project.award ? (
                        <span className="rounded-full bg-[#f6ecd9] px-3 py-1 text-[13px] font-semibold text-award">
                          {project.award}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-serif text-[32px] font-medium leading-tight">{project.title}</h3>
                    <p className="mt-3 leading-relaxed text-body">{project.description}</p>
                    {project.link ? (
                      <p className="mt-auto pt-6">
                        <a href={project.link.href} target="_blank" rel="noreferrer" className="link">
                          {project.link.label}
                        </a>
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="experience" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-10 sm:py-24">
          <SectionTitle id="experience">Experience</SectionTitle>
          <div className="mt-12 grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
            <div>
              <div className="lg:sticky lg:top-28">
                <h3 className="font-serif text-[34px] font-medium leading-none">Huroca Inc.</h3>
                <p className="mt-3 text-body">Livestock robotics</p>
                <p className="mt-1 text-soft">Lethbridge, AB (remote)</p>
                <p className="mt-1 text-soft">Jun 2026 – Present · 2 roles</p>
                {PHOTOS.huroca ? (
                  <figure className="mt-8">
                    <Photo src={PHOTOS.huroca} alt="The Huroca website redesign" className="aspect-[4/3] w-full bg-mist ring-1 ring-rule" sizes="340px" />
                    <figcaption className="mt-2.5 text-[13px] text-soft">
                      The Huroca website redesign, delivered summer 2026.
                    </figcaption>
                  </figure>
                ) : null}
              </div>
            </div>

            <ol className="relative border-l border-rule">
              {HUROCA_ROLES.map((role) => (
                <li key={role.title} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
                  <span
                    aria-hidden
                    className={`absolute -left-[7px] top-1.5 h-[13px] w-[13px] rounded-full border-2 ${
                      role.current ? "border-forest bg-forest" : "border-rule bg-paper"
                    }`}
                  />
                  <p className="text-sm font-medium text-forest">{role.when}</p>
                  <h4 className="mt-1.5 text-[22px] font-semibold leading-snug">{role.title}</h4>
                  <ul className="mt-4 max-w-[680px] space-y-2.5 leading-relaxed text-body">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-soft" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="involvement" className="relative overflow-hidden bg-forest py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="relative">
              <p className="text-sm text-sage">Leadership and involvement</p>
              <h2 id="involvement" className="mt-3 scroll-mt-24 font-serif text-[44px] font-medium leading-[1.05] sm:text-[56px]">
                Sigma Alpha Epsilon
              </h2>
              <p className="mt-3 text-white/80">Member, Indiana Iota Pi chapter, IU Indianapolis</p>
              <p className="mt-1 text-white/80">Sept 2026 – Present</p>
              <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/90">
                Joined through fall recruitment. I take part in chapter events while balancing a full
                course load and a part-time internship.
              </p>
            </div>
            {PHOTOS.sae ? (
              <Photo src={PHOTOS.sae} alt="Sigma Alpha Epsilon chapter photo" className="aspect-[3/2] w-full bg-forest-2" />
            ) : (
              <p
                aria-hidden
                className="select-none text-center font-serif text-[clamp(7rem,18vw,15rem)] leading-none tracking-[0.04em] text-white/[0.08] lg:text-right"
              >
                ΣΑΕ
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="about" className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
            <SectionTitle id="about">About</SectionTitle>
            <div className={`mt-12 grid gap-12 ${PHOTOS.about ? "lg:grid-cols-[380px_1fr]" : ""} lg:gap-16`}>
              {PHOTOS.about ? (
                <Photo src={PHOTOS.about} alt="Federico Barrera" className="aspect-[4/5] w-full max-w-[420px] bg-mist" sizes="380px" />
              ) : null}
              <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
                <p className="max-w-[640px] font-serif text-[22px] leading-normal text-body sm:text-[26px] sm:leading-[1.45]">
                  I study computer science at Purdue’s College of Science in Indianapolis. I’m open to
                  internships where I can learn from a team, take on real work, and keep growing as an
                  engineer.
                </p>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-[15px] font-semibold">Education</h3>
                    <p className="mt-2 leading-relaxed text-body">B.S. Computer Science, Purdue University</p>
                    <p className="text-soft">Expected May 2030</p>
                    <p className="mt-2 text-sm leading-relaxed text-soft">
                      Coursework: Data Engineering in Python; Introduction to Entrepreneurship and Innovation
                    </p>
                  </div>
                  {SKILLS.map((skill) => (
                    <div key={skill.group}>
                      <h3 className="text-[15px] font-semibold">{skill.group}</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {skill.items.map((item) => (
                          <li key={item} className="rounded-full border border-rule px-3 py-1 text-sm text-body">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact" className="px-5 pb-10 sm:px-10">
          <div className="mx-auto max-w-[1240px] bg-mist px-7 py-16 sm:px-14 sm:py-20">
            <p id="contact" className="scroll-mt-24 text-[15px] font-medium text-forest">Contact</p>
            <div className="mt-4 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <h2 className="max-w-[720px] font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-[56px]">
                Looking for an intern? Let’s talk.
              </h2>
              <div>
                <a href={`mailto:${EMAIL}`} className="link inline-block break-all text-xl sm:text-2xl">
                  {EMAIL}
                </a>
                <div className="mt-6 flex flex-wrap gap-6">
                  <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
                  <a href={GITHUB} target="_blank" rel="noreferrer" className="link">GitHub</a>
                  {RESUME ? (
                    <a href={RESUME} target="_blank" rel="noreferrer" className="link">Resume (PDF)</a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 pb-10 pt-4 text-sm text-soft sm:px-10">
        <span>© 2026 Federico Barrera</span>
        <a href="#top" className="hover:text-ink">Back to top</a>
      </footer>
    </div>
  );
}
