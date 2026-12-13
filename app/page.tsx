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
    kicker: "2nd place, Ridge Hacks",
    award: true,
    image: PHOTOS.cascadia,
    alt: "Screenshot of the Cascadia tsunami simulator",
    description:
      "A physics-based tsunami simulator for the Cascadia Subduction Zone, with inputs for magnitude and depth and estimates of coastal impact.",
    link: { label: "Source code", href: "https://github.com/fwr3d/cascadia" },
  },
  {
    title: "Hotel booking demand",
    kicker: "Aug – Dec 2026 · Python, pandas",
    award: false,
    image: PHOTOS.hotel,
    alt: "Chart from the hotel booking demand study",
    description:
      "A four-person study that merged three hotel datasets covering 119,000+ bookings. I led our three research questions and hypotheses and revised the final report.",
    link: null,
  },
];

function Photo({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

function SectionTitle({ id, children, aside }: { id?: string; children: React.ReactNode; aside?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-3.5">
      <h2 id={id} className="scroll-mt-8 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
        {children}
      </h2>
      {aside ? <p className="text-soft">{aside}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-b-[3px] border-double border-ink px-5 py-5 sm:px-10">
        <a href="#top" className="font-serif text-2xl font-semibold">
          Federico Barrera
        </a>
        <nav aria-label="Sections" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium">
          <a href="#work" className="hover:text-forest">Work</a>
          <a href="#experience" className="hover:text-forest">Experience</a>
          <a href="#involvement" className="hover:text-forest">Involvement</a>
          <a href="#about" className="hover:text-forest">About</a>
          {RESUME ? (
            <a href={RESUME} target="_blank" rel="noreferrer" className="rounded bg-forest px-4 py-2 text-white hover:bg-forest-2">
              Resume
            </a>
          ) : null}
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-20 pt-10 sm:px-10 lg:flex-row lg:items-stretch lg:gap-14 lg:pt-12">
          <div className="relative min-h-[440px] overflow-hidden bg-forest lg:min-h-[620px] lg:w-[420px] lg:shrink-0">
            {PHOTOS.portrait ? (
              <Image
                src={PHOTOS.portrait}
                alt="Portrait of Federico Barrera"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
              />
            ) : (
              <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-forest-2 font-serif text-[160px] text-sage/60">
                FB
              </div>
            )}
            <p className="absolute bottom-5 left-6 text-sm text-white/90">Indianapolis, IN</p>
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <p className="text-[15px] font-medium text-forest">
              Software engineer · Purdue Computer Science, class of 2030
            </p>
            <h1 className="mt-4 font-serif text-[clamp(3.5rem,9vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.03em]">
              Federico Barrera
            </h1>
            <p className="mt-7 max-w-[600px] font-serif text-xl leading-snug text-body sm:text-[26px] sm:leading-[1.4]">
              I build web apps and simulations, and right now I prepare the data that teaches
              Huroca’s robots to recognize livestock.
            </p>

            <dl className="mt-9 grid gap-5 border-t border-rule pt-5 text-[15px] sm:grid-cols-3">
              <div>
                <dt className="text-[13px] text-soft">Now, since Nov 2026</dt>
                <dd className="mt-1 font-semibold">Part-time intern, data annotation and development, Huroca Inc.</dd>
              </div>
              <div>
                <dt className="text-[13px] text-soft">Studying</dt>
                <dd className="mt-1 font-semibold">B.S. Computer Science, Purdue</dd>
              </div>
              <div>
                <dt className="text-[13px] text-soft">Award</dt>
                <dd className="mt-1 font-semibold">2nd place, Ridge Hacks</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href={`mailto:${EMAIL}`} className="rounded bg-forest px-5 py-3.5 font-semibold text-white hover:bg-forest-2">
                Email me
              </a>
              {RESUME ? (
                <a
                  href={RESUME}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded border border-forest px-5 py-[13px] font-semibold text-forest hover:bg-mist"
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
          </div>
        </section>

        <section aria-labelledby="work" className="bg-mist py-20 sm:py-[88px]">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
            <SectionTitle id="work" aside="From a hackathon to a semester-long study">
              Selected work
            </SectionTitle>

            <article className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_320px] lg:gap-12">
              <a
                href="https://fwr3d.github.io/draftroom"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Draftroom"
                className="block shadow-[0_20px_40px_-24px_rgba(18,60,47,0.45)]"
              >
                <Image
                  src="/projects/draftroom.png"
                  alt="Screenshot of Draftroom"
                  width={1280}
                  height={800}
                  sizes="(min-width: 1024px) 800px, 100vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </a>
              <div>
                <p className="text-[13px] text-soft">Aug – Sep 2025 · React, JavaScript</p>
                <h3 className="mt-2 font-serif text-[38px] font-medium">Draftroom</h3>
                <p className="mt-3.5 text-[17px] leading-relaxed text-body">
                  An interactive fantasy football draft simulator with real-time player selection, team
                  tracking, and realistic draft logic, built for practicing picks before draft day.
                </p>
                <p className="mt-5 flex gap-5">
                  <a href="https://fwr3d.github.io/draftroom" target="_blank" rel="noreferrer" className="link">
                    Live site
                  </a>
                  <a href="https://github.com/fwr3d/draftroom" target="_blank" rel="noreferrer" className="link">
                    Source code
                  </a>
                </p>
              </div>
            </article>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {SIDE_PROJECTS.map((project) => (
                <article key={project.title} className={project.image ? "" : "border-t border-rule pt-6"}>
                  {project.image ? (
                    <Photo src={project.image} alt={project.alt} className="aspect-[16/10] w-full bg-rule" />
                  ) : null}
                  <p className={`text-[13px] ${project.image ? "mt-4" : ""} ${project.award ? "font-semibold text-award" : "text-soft"}`}>
                    {project.kicker}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl font-medium">{project.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-body">{project.description}</p>
                  {project.link ? (
                    <p className="mt-3.5">
                      <a href={project.link.href} target="_blank" rel="noreferrer" className="link">
                        {project.link.label}
                      </a>
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="experience" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-10 sm:py-[88px]">
          <SectionTitle id="experience" aside="Huroca Inc. · Lethbridge, AB (remote)">
            Experience
          </SectionTitle>
          <div className={`mt-10 grid gap-14 ${PHOTOS.huroca ? "lg:grid-cols-[1fr_340px]" : "max-w-3xl"}`}>
            <div className="flex flex-col gap-9">
              {HUROCA_ROLES.map((role) => (
                <div key={role.title} className={`border-l-[3px] pl-6 ${role.current ? "border-forest" : "border-rule"}`}>
                  <p className="text-[13px] text-soft">{role.when}</p>
                  <h3 className="mt-1.5 text-[22px] font-semibold">{role.title}</h3>
                  <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed text-body">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {PHOTOS.huroca ? (
              <figure>
                <Photo src={PHOTOS.huroca} alt="The Huroca website redesign" className="aspect-[4/3] w-full bg-mist" />
                <figcaption className="mt-2.5 text-[13px] text-soft">
                  The Huroca website redesign, delivered summer 2026.
                </figcaption>
              </figure>
            ) : null}
          </div>
        </section>

        <section aria-labelledby="involvement" className="bg-forest py-20 text-white sm:py-[88px]">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 sm:px-10 lg:flex-row lg:items-center lg:gap-14">
            {PHOTOS.sae ? (
              <Photo src={PHOTOS.sae} alt="Sigma Alpha Epsilon chapter photo" className="aspect-[3/2] w-full bg-forest-2 lg:flex-1" />
            ) : null}
            <div className={PHOTOS.sae ? "lg:w-[360px] lg:shrink-0" : "max-w-2xl"}>
              <p className="text-sm text-sage">Leadership and involvement</p>
              <h2 id="involvement" className="mt-2.5 scroll-mt-8 font-serif text-[44px] font-medium leading-[1.05]">
                Sigma Alpha Epsilon
              </h2>
              <p className="mt-2 text-white/80">
                Member, Indiana Iota Pi chapter, IU Indianapolis · Sept 2026 – Present
              </p>
              <p className="mt-5 text-[17px] leading-relaxed text-white/90">
                Joined through fall recruitment. I take part in chapter events while balancing a full
                course load and a part-time internship.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="about" className="bg-mist py-20 sm:py-[88px]">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-5 sm:px-10 lg:flex-row">
            {PHOTOS.about ? (
              <Photo src={PHOTOS.about} alt="Federico Barrera" className="aspect-[4/5] w-full max-w-[420px] bg-rule lg:w-[380px] lg:shrink-0" />
            ) : null}
            <div className="flex-1">
              <h2 id="about" className="scroll-mt-8 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                About
              </h2>
              <p className="mt-5 max-w-[640px] font-serif text-[22px] leading-normal text-body">
                I study computer science at Purdue’s College of Science in Indianapolis. My work so far
                spans front-end design, simulations, and data, and I’m looking for projects where those
                meet real systems.
              </p>
              <div className="mt-9 grid gap-7 border-t border-rule pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-[15px] font-semibold">Education</h3>
                  <p className="mt-2 leading-relaxed text-body">
                    B.S. Computer Science, Purdue University
                    <br />
                    Expected May 2030
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-soft">
                    Coursework: Data Engineering in Python; Introduction to Entrepreneurship and Innovation
                  </p>
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold">Skills</h3>
                  <p className="mt-2 leading-relaxed text-body">
                    TypeScript, JavaScript, HTML/CSS, Java, Python, Rust (beginner)
                  </p>
                  <p className="mt-2 leading-relaxed text-body">React, Next.js, Node.js, Supabase, Git and GitHub</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact" className="mx-auto max-w-[1240px] px-5 pb-16 pt-24 sm:px-10">
          <p id="contact" className="scroll-mt-8 text-[15px] font-medium text-forest">Contact</p>
          <h2 className="mt-3 max-w-[860px] font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-[56px]">
            Have a role or a project in mind? Let’s talk.
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="link mt-7 inline-block break-all text-xl sm:text-[28px]"
          >
            {EMAIL}
          </a>
          <div className="mt-7 flex flex-wrap gap-6">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="link">GitHub</a>
            {RESUME ? (
              <a href={RESUME} target="_blank" rel="noreferrer" className="link">Resume (PDF)</a>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 border-t-[3px] border-double border-ink px-5 pb-10 pt-6 text-sm text-soft sm:px-10">
        <span>© 2026 Federico Barrera</span>
        <a href="#top" className="hover:text-ink">Back to top</a>
      </footer>
    </div>
  );
}
