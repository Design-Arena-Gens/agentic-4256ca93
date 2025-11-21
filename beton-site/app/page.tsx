export default function Home() {
  const features = [
    {
      title: "Circular Concrete Mixes",
      description:
        "Optimize cement content with recycled aggregates and supplementary materials to cut embodied carbon by up to 42%.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
        >
          <path d="M12 2a1 1 0 0 1 .894.553l2.2 4.4 4.857.707a1 1 0 0 1 .554 1.705l-3.514 3.427.83 4.838a1 1 0 0 1-1.451 1.054L12 16.9l-4.37 2.3a1 1 0 0 1-1.451-1.054l.83-4.838-3.514-3.427A1 1 0 0 1 3.05 7.66l4.857-.707 2.2-4.4A1 1 0 0 1 12 2Z" />
        </svg>
      ),
      highlight: "Low Carbon",
    },
    {
      title: "Digital Pour Planning",
      description:
        "Coordinate batching, logistics, and on-site placement with live telemetry for zero downtime and traceable QA reports.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
        >
          <path d="M5 3a2 2 0 0 0-2 2v5.268a2 2 0 0 0 .586 1.414l8 8a2 2 0 0 0 2.828 0l5.172-5.172a2 2 0 0 0 0-2.828l-8-8A2 2 0 0 0 9.172 3H5Zm2 4a1 1 0 1 1 0-2h1.757a1 1 0 0 1 .707.293l7.243 7.243-2.828 2.828L7 7Z" />
        </svg>
      ),
      highlight: "Telemetry",
    },
    {
      title: "Adaptive Facade Systems",
      description:
        "Integrate GFRC panels with active ventilation cores for thermal performance that evolves with your building’s lifecycle.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
        >
          <path d="M12 2a1 1 0 0 1 .894.553l2.789 5.578 6.156.896a1 1 0 0 1 .554 1.706l-4.472 4.36 1.056 6.162a1 1 0 0 1-1.451 1.054L12 19.347l-5.525 2.962a1 1 0 0 1-1.451-1.054l1.056-6.162-4.472-4.36a1 1 0 0 1 .554-1.706l6.156-.896L11.106 2.553A1 1 0 0 1 12 2Z" />
        </svg>
      ),
      highlight: "Design Assist",
    },
  ];

  const stats = [
    { label: "kgCO₂e saved / m³", value: "184" },
    { label: "Avg. compressive strength", value: "92 MPa" },
    { label: "Global delivery partners", value: "36" },
    { label: "Design iterations / hour", value: "240+" },
  ];

  const projects = [
    {
      name: "Marina Horizon Tower",
      city: "Doha, Qatar",
      description:
        "Ultra-high-performance concrete diagrid delivering 28% structural mass reduction and net-zero facade maintenance.",
      impact: "41% embodied carbon reduction",
    },
    {
      name: "Atlas Innovation Hub",
      city: "Rotterdam, NL",
      description:
        "Post-tensioned slabs with recycled aggregates supporting 22m column-free spans and integrated radiant cooling loops.",
      impact: "LEED Platinum + WELL Gold",
    },
    {
      name: "Aurora Transit Exchange",
      city: "Calgary, CA",
      description:
        "Precast vaults with self-healing mixes and micro-sensor network for predictive maintenance in extreme climates.",
      impact: "99.7% uptime across 4 winters",
    },
  ];

  const pillars = [
    {
      title: "Material Intelligence",
      description:
        "We model every batch with spectral analysis, giving your team clear mix transparency and field-ready documentation.",
    },
    {
      title: "Lifecycle Optimization",
      description:
        "Paired digital twins and on-site sensors keep each pour within spec while forecasting retrofit and reuse potential.",
    },
    {
      title: "Collaborative Delivery",
      description:
        "From competition to commissioning, Beton aligns architects, contractors, and fabricators with unified data.",
    },
  ];

  const insights = [
    {
      category: "Research",
      title: "Carbon-negative admixtures in marine megaprojects",
      author: "Materials Lab",
      date: "April 2024",
    },
    {
      category: "Guide",
      title: "Designing adaptive GFRC facades for desert climates",
      author: "Envelope Studio",
      date: "March 2024",
    },
    {
      category: "Feature",
      title: "How predictive curing delivers zero-defect precast",
      author: "Operations Team",
      date: "January 2024",
    },
  ];

  return (
    <div className="bg-zinc-950 text-white">
      <main className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.2),_transparent_60%)]" />
        <div className="absolute inset-y-0 right-0 hidden w-2/3 max-w-4xl blur-3xl lg:block">
          <div className="h-full bg-gradient-to-l from-emerald-500/30 via-zinc-900 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-24 sm:px-10 lg:px-12">
          <header className="flex flex-col gap-16">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3 text-emerald-400">
                <span className="grid h-12 w-12 place-content-center rounded-2xl border border-emerald-500/30 bg-emerald-400/10 text-xl font-semibold">
                  B
                </span>
                <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">
                  Beton Collective
                </p>
              </div>
              <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
                <a href="#vision" className="hover:text-white">
                  Vision
                </a>
                <a href="#solutions" className="hover:text-white">
                  Solutions
                </a>
                <a href="#projects" className="hover:text-white">
                  Projects
                </a>
                <a href="#insights" className="hover:text-white">
                  Insights
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-zinc-700 px-5 py-2 hover:border-emerald-400 hover:text-white"
                >
                  Collaborate
                </a>
              </nav>
            </div>
            <section className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
              <div className="flex flex-col gap-10">
                <p className="text-sm font-semibold uppercase tracking-[0.5em] text-emerald-400">
                  Material Futures
                </p>
                <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                  Beton engineers regenerative concrete ecosystems.
                </h1>
                <p className="max-w-xl text-lg text-zinc-300 sm:text-xl">
                  We blend advanced material science, adaptive fabrication, and data
                  orchestration to deliver climate-positive structures that stay
                  intelligent long after the pour.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    className="rounded-full bg-emerald-400 px-8 py-3 text-sm font-semibold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-emerald-300"
                  >
                    Start a project
                  </a>
                  <a
                    href="#projects"
                    className="rounded-full border border-zinc-700 px-8 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white"
                  >
                    See the work
                  </a>
                </div>
              </div>
              <div className="grid gap-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-zinc-900/70 via-zinc-900/40 to-zinc-800/40 p-8 shadow-[0_30px_80px_rgba(16,185,129,0.15)]">
                <h2 className="text-2xl font-semibold text-emerald-200">
                  Beton Intelligence Field Stack
                </h2>
                <p className="text-sm text-emerald-100/80">
                  A modular toolkit that links lab-grade analytics, robotic fabrication,
                  and live environmental feedback for every structural element.
                </p>
                <ul className="grid gap-4 text-sm text-zinc-200">
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Mix optimization via multi-variable digital twins
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Robotic prefabrication with adaptive curing envelopes
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Embedded micro-sensors streaming urethane-sealed data
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Circular asset registry for reuse-ready assemblies
                  </li>
                </ul>
              </div>
            </section>
          </header>

          <section
            id="vision"
            className="grid gap-10 rounded-3xl bg-zinc-900/60 p-12 backdrop-blur-xl sm:p-16"
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                A concrete future that restores more than it removes.
              </h2>
              <p className="max-w-3xl text-base text-zinc-300 sm:text-lg">
                Beton delivers on architecture’s most ambitious visions while removing
                carbon, reducing waste, and empowering adaptable spaces. We steward
                every kilogram of material across decades of use, reuse, and renewal.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6"
                >
                  <h3 className="text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{pillar.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="solutions"
            className="grid gap-12 rounded-3xl border border-zinc-800/60 bg-zinc-950/80 p-10 sm:p-14"
          >
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-400">
                Integrated Systems
              </p>
              <h2 className="text-4xl font-semibold text-white">
                From mix design to post-occupancy intelligence.
              </h2>
              <p className="max-w-2xl text-base text-zinc-300 sm:text-lg">
                Our platform merges physical performance with digital insights, turning
                every structural element into a long-lived, adaptable asset.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="h-full">
                  <div className="relative flex h-full flex-col gap-4 rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 transition hover:border-emerald-400/80 hover:bg-zinc-900/90">
                    <div className="flex items-center gap-4 text-emerald-300">
                      <span className="grid h-12 w-12 place-content-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                        {feature.icon}
                      </span>
                      {feature.highlight ? (
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
                          {feature.highlight}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl border border-emerald-500/20 bg-emerald-400/10 p-10 sm:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-300">
              Performance Benchmarks
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-6"
                >
                  <span className="text-3xl font-semibold text-white">
                    {stat.value}
                  </span>
                  <span className="text-sm uppercase tracking-[0.25em] text-emerald-100">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section
            id="projects"
            className="grid gap-10 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-10 sm:p-16"
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-4xl font-semibold text-white">
                Landmark collaborations reshaping concrete narratives.
              </h2>
              <p className="max-w-3xl text-base text-zinc-300 sm:text-lg">
                Beton partners with global studios to realize signature forms and
                resilient infrastructure. Each project is a living prototype for a
                circular built environment.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className="flex flex-col gap-4 rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/80 via-zinc-900/40 to-zinc-800/40 p-8"
                >
                  <div className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-emerald-300">
                    <span>{project.city}</span>
                    <span>{project.impact}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm text-zinc-400">{project.description}</p>
                  <div className="mt-auto flex items-center gap-3 text-sm text-emerald-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Adaptive monitoring live since 2021
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="insights"
            className="grid gap-12 rounded-3xl border border-zinc-800/90 bg-zinc-950/90 p-10 sm:p-16"
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-4xl font-semibold text-white">
                Field notes from the next era of concrete.
              </h2>
              <p className="max-w-2xl text-base text-zinc-300 sm:text-lg">
                Explore our research, fabrication playbooks, and stories from the teams
                pushing Beton technologies on the ground.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {insights.map((insight) => (
                <div
                  key={insight.title}
                  className="flex h-full flex-col gap-5 rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 transition hover:border-emerald-400/70"
                >
                  <span className="text-xs uppercase tracking-[0.4em] text-emerald-400">
                    {insight.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    {insight.title}
                  </h3>
                  <div className="mt-auto flex justify-between text-sm text-zinc-400">
                    <span>{insight.author}</span>
                    <span>{insight.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="grid gap-10 rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-400 to-emerald-300 p-10 text-emerald-950 sm:p-16"
          >
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-950/80">
                Partnership Lab
              </span>
              <h2 className="text-4xl font-semibold">
                Build the concrete systems your future needs.
              </h2>
              <p className="max-w-2xl text-base text-emerald-900 sm:text-lg">
                Share your ambitions and we’ll craft a co-development roadmap within
                days. Our interdisciplinary team mobilizes from material R&D to on-site
                commissioning anywhere on the planet.
              </p>
            </div>
            <form className="grid gap-6 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-emerald-950">
                Name
                <input
                  type="text"
                  placeholder="Ada Lovelace"
                  className="rounded-2xl border border-emerald-900/20 bg-white/60 px-4 py-3 text-base text-emerald-950 placeholder:text-emerald-700 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-800/40"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-emerald-950">
                Organization
                <input
                  type="text"
                  placeholder="Studio, contractor, or lab"
                  className="rounded-2xl border border-emerald-900/20 bg-white/60 px-4 py-3 text-base text-emerald-950 placeholder:text-emerald-700 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-800/40"
                />
              </label>
              <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium text-emerald-950">
                Project vision
                <textarea
                  rows={4}
                  placeholder="Tell us about the structure you want to bring to life."
                  className="rounded-2xl border border-emerald-900/20 bg-white/60 px-4 py-3 text-base text-emerald-950 placeholder:text-emerald-700 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-800/40"
                />
              </label>
              <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                <label className="flex items-center gap-3 text-sm text-emerald-950">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-emerald-900/40 text-emerald-900 focus:ring-emerald-800"
                  />
                  Subscribe to Beton intelligence briefs
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-emerald-950 px-10 py-3 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:bg-emerald-900"
                >
                  Send collaboration request
                </button>
              </div>
            </form>
          </section>
        </div>
        <footer className="relative z-10 border-t border-zinc-800/60 bg-zinc-950/95">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-zinc-400 sm:px-10 lg:px-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3 text-emerald-300">
              <span className="grid h-10 w-10 place-content-center rounded-xl border border-emerald-500/30 bg-emerald-400/10 text-lg font-semibold">
                B
              </span>
              <p className="text-xs uppercase tracking-[0.45em] text-emerald-200">
                Beton
              </p>
            </div>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} Beton Collective. Regenerative concrete for
              radical architecture.
            </p>
            <div className="flex gap-5 text-xs uppercase tracking-[0.3em]">
              <a href="#" className="text-zinc-500 hover:text-white">
                LinkedIn
              </a>
              <a href="#" className="text-zinc-500 hover:text-white">
                Research
              </a>
              <a href="#" className="text-zinc-500 hover:text-white">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
