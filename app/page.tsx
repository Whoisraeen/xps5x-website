import LatestVersion from "@/components/LatestVersion";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#status", label: "Status" },
  { href: "#requirements", label: "Requirements" },
  { href: "#faq", label: "FAQ" },
] as const;

const FEATURES = [
  {
    title: "Native x86-64 execution",
    body: "PS5 code targets the same Zen 2 x86-64 architecture as your PC. XPS5X runs guest code natively in an identity-mapped arena — no CPU interpreter, no JIT tax.",
    tag: "runtime",
  },
  {
    title: "HLE Orbis OS layer",
    body: "System libraries are re-implemented at a high level in Rust. Guest calls into libc and libkernel are trapped and served by clean-room implementations — no Sony code required.",
    tag: "kernel",
  },
  {
    title: "GNM → Vulkan pipeline",
    body: "A graphics pipeline that translates the PS5's GNM command stream (PM4) to Vulkan 1.3, with shader translation to SPIR-V. In active development toward the first rendered triangle.",
    tag: "in development",
  },
  {
    title: "PS5-style shell UI",
    body: "A console-adjacent launcher: scan a Games folder, browse your library, launch titles, and read structured logs — designed to feel like a living room, not a terminal.",
    tag: "shell",
  },
  {
    title: "Built-in auto-updater",
    body: "The shell checks GitHub releases and can update itself in place, so early adopters stay current without re-downloading packages by hand.",
    tag: "updater",
  },
  {
    title: "Written in Rust, GPL-2.0",
    body: "Memory-safe systems language, fully open source under GPL-2.0-only. Every line is auditable, and unsafe code is fenced with documented safety notes.",
    tag: "open source",
  },
] as const;

type MilestoneState = "done" | "active" | "upcoming";

const MILESTONES: {
  id: string;
  name: string;
  description: string;
  state: MilestoneState;
}[] = [
  {
    id: "M0",
    name: "Format foundations",
    description:
      "Parse ELF, SELF, PKG and .sprx modules; inspect firmware images from the command line.",
    state: "done",
  },
  {
    id: "M1",
    name: "Homebrew execution",
    description:
      "Run compiler-produced homebrew: crt0 process startup, TLS, observable printf/write output, module loading.",
    state: "active",
  },
  {
    id: "M2",
    name: "First triangle",
    description:
      "Real Vulkan draw driven by the GNM/PM4 command stream, with a working SPIR-V shader path.",
    state: "upcoming",
  },
  {
    id: "M3",
    name: "Interactive 2D homebrew",
    description:
      "Controller input, video-out flipping, and a non-blocking audio path for interactive 2D apps.",
    state: "upcoming",
  },
  {
    id: "M4",
    name: "Commercial 2D title to menu",
    description:
      "A legally-owned commercial 2D title reaches an interactive menu, with actionable crash reports.",
    state: "upcoming",
  },
  {
    id: "M5",
    name: "First 3D frames",
    description:
      "A 3D title produces recognizable frames — glitches allowed — with a shader pipeline MVP.",
    state: "upcoming",
  },
];

const REQUIREMENTS = [
  {
    label: "Operating system",
    value: "Windows 10 or 11, 64-bit",
    note: "Linux support is planned after the Windows experience solidifies.",
  },
  {
    label: "CPU",
    value: "x86-64 with FSGSBASE",
    note: "Intel 3rd-gen Core (Ivy Bridge) or newer, any AMD Ryzen. Needed for fast guest thread-local storage.",
  },
  {
    label: "GPU",
    value: "Vulkan 1.3 capable",
    note: "Recent NVIDIA, AMD, or Intel Arc GPU with up-to-date drivers.",
  },
  {
    label: "Memory & storage",
    value: "16 GB RAM, SSD recommended",
    note: "Guest memory is mapped directly; more RAM gives more headroom.",
  },
] as const;

const FAQ = [
  {
    q: "Is this legal?",
    a: "Emulators and compatibility layers are legal to develop and distribute. XPS5X is a clean-room implementation: it contains no Sony code, no cryptographic keys, and no firmware. It never distributes game content. Anything Sony-proprietary that the software can consume must be supplied by you, from hardware and media you own, where your local law permits.",
  },
  {
    q: "Can it play PS5 games right now?",
    a: "No. XPS5X is in early alpha and currently runs homebrew test binaries only. No commercial game boots yet. The milestone table above is the honest picture of where the project stands — treat anything claiming more with suspicion.",
  },
  {
    q: "Do you ship firmware, keys, or game files?",
    a: "Never. The repository and all release packages contain only original, open-source code. Decryption of user-supplied content, where supported, happens locally with material the user provides.",
  },
  {
    q: "What license is XPS5X under?",
    a: "GPL-2.0-only. The complete source is on GitHub, and derived works must remain open under the same license. Third-party code that is incorporated is attributed in THIRD_PARTY_NOTICES.",
  },
  {
    q: "Is this affiliated with Sony?",
    a: "No. XPS5X is an independent open-source project. It is not affiliated with, endorsed by, or sponsored by Sony Interactive Entertainment. All trademarks are the property of their respective owners.",
  },
  {
    q: "How can I help?",
    a: "Star the repository, file detailed issues, and contribute code — Rust developers with an interest in linkers, syscall layers, or GPU command processors are especially welcome. The issue tracker labels good first tasks.",
  },
] as const;

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-mono font-bold tracking-tight ${className}`}>
      <span className="text-gradient">XPS5X</span>
    </span>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v8m0 0 3-3m-3 3L5 7" />
      <path d="M2.5 11.5v1a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-1" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function StatusBadge({ state }: { state: MilestoneState }) {
  if (state === "done") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Done
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-xs font-medium text-sky-300">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
        In progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
      Upcoming
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-sky-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-base leading-7 text-muted">{subtitle}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative flex-1 overflow-x-clip">
      {/* Ambient gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
      >
        <div className="absolute left-1/2 top-[-240px] h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[140px]" />
        <div className="absolute left-[12%] top-[120px] h-[360px] w-[360px] rounded-full bg-indigo-500/15 blur-[120px]" />
        <div className="absolute right-[10%] top-[60px] h-[320px] w-[320px] rounded-full bg-fuchsia-500/10 blur-[120px]" />
        <div className="bg-grid absolute inset-0" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="text-lg">
            <Wordmark />
          </a>
          <div className="hidden items-center gap-8 text-sm text-muted sm:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-foreground transition-colors hover:border-white/25 hover:bg-white/10"
          >
            <GitHubIcon />
            GitHub
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-1.5 text-xs font-medium text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Early alpha — runs homebrew test binaries; no commercial games yet
            </p>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
              <Wordmark />
            </h1>
            <p className="mt-6 text-xl leading-8 text-slate-300 sm:text-2xl">
              {SITE.tagline}.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
              A clean-room emulator written in Rust: native x86-64 guest execution, a
              high-level Orbis OS layer, and a GNM→Vulkan graphics pipeline — built in
              the open, one milestone at a time.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href={SITE.downloadZipUrl}
                  className="btn-primary inline-flex h-12 items-center gap-2.5 rounded-full px-8 text-sm font-semibold text-white"
                >
                  <DownloadIcon />
                  Download for Windows
                </a>
                <a
                  href={SITE.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-8 text-sm font-semibold text-foreground transition-colors hover:border-white/30 hover:bg-white/10"
                >
                  <GitHubIcon />
                  View source
                </a>
              </div>
              <LatestVersion />
              <p className="font-mono text-xs text-slate-500">
                xps5x-windows-x86_64.zip · free & open source · GPL-2.0
              </p>
            </div>
          </div>

          {/* Console-style pipeline strip (original CSS art, no trade dress) */}
          <div className="glass mx-auto mt-20 max-w-4xl rounded-2xl p-6 sm:p-8">
            <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.25em] text-slate-500">
              Execution pipeline
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              {[
                ["eboot.bin", "guest binary"],
                ["loader", "SELF → module"],
                ["linker", "NID resolution"],
                ["runtime", "native x86-64"],
                ["HLE", "Orbis services"],
                ["Vulkan", "GNM → GPU"],
              ].map(([name, desc], i, arr) => (
                <div key={name} className="flex flex-1 items-center gap-3">
                  <div className="glass glass-hover flex-1 rounded-xl px-3 py-3 text-center">
                    <p className="font-mono text-sm text-sky-300">{name}</p>
                    <p className="mt-1 text-[11px] leading-4 text-slate-500">{desc}</p>
                  </div>
                  {i < arr.length - 1 ? (
                    <span aria-hidden="true" className="hidden text-slate-600 sm:block">
                      →
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
          <SectionHeading
            eyebrow="Features"
            title="Built like a systems project, presented like a console"
            subtitle="Everything below exists in the codebase today or is called out as in development — no vaporware bullets."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <article key={f.title} className="glass glass-hover rounded-2xl p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-sky-400/80">
                    {f.tag}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Project status */}
        <section id="status" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
          <SectionHeading
            eyebrow="Project status"
            title="Honest, milestone-gated progress"
            subtitle="XPS5X is early alpha. Each milestone is only marked done when its in-tree acceptance test passes — here is exactly where things stand."
          />
          <div className="glass overflow-hidden rounded-2xl">
            <ul className="divide-y divide-white/5">
              {MILESTONES.map((m) => (
                <li
                  key={m.id}
                  className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:gap-6"
                >
                  <span
                    className={`font-mono text-sm font-bold ${
                      m.state === "done"
                        ? "text-emerald-400"
                        : m.state === "active"
                          ? "text-sky-400"
                          : "text-slate-500"
                    }`}
                  >
                    {m.id}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{m.name}</p>
                    <p className="mt-0.5 text-sm leading-6 text-muted">{m.description}</p>
                  </div>
                  <StatusBadge state={m.state} />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Currently proving out M1: real compiler-produced homebrew with process startup,
            thread-local storage, and observable console output.
          </p>
        </section>

        {/* System requirements */}
        <section id="requirements" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
          <SectionHeading
            eyebrow="System requirements"
            title="What your PC needs"
            subtitle="Because guest code runs natively, requirements are modest — the GPU and driver matter most as the graphics pipeline comes online."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {REQUIREMENTS.map((r) => (
              <div key={r.label} className="glass glass-hover rounded-2xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  {r.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">{r.value}</p>
                <p className="mt-1.5 text-sm leading-6 text-muted">{r.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="glass group rounded-2xl px-6 py-4 open:pb-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="text-slate-500 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-6 pb-28">
          <div className="glass relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[-140px] h-[280px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[100px]"
            />
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Follow the journey to the first frame
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
              Grab the alpha, watch the milestone tracker, or dive into the Rust source.
              Every star and issue report helps.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE.downloadZipUrl}
                className="btn-primary inline-flex h-11 items-center gap-2.5 rounded-full px-7 text-sm font-semibold text-white"
              >
                <DownloadIcon />
                Download alpha
              </a>
              <a
                href={SITE.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-full border border-white/15 bg-white/5 px-7 text-sm font-semibold text-foreground transition-colors hover:border-white/30 hover:bg-white/10"
              >
                All releases
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <Wordmark className="text-base" />
            <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
              Free software under GPL-2.0-only. XPS5X distributes no Sony code, keys,
              firmware, or game content. Not affiliated with, endorsed by, or sponsored
              by Sony Interactive Entertainment. All trademarks belong to their
              respective owners.
            </p>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted">
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href={SITE.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              License
            </a>
            <a
              href={SITE.issuesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Issues
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
