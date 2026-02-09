import styles from "./page.module.css";

const focusAreas = [
  {
    title: "Feature delivery on complex stacks",
    description:
      "Ship roadmap-critical capabilities without pausing ongoing operations or rewriting your platform.",
    bullets: [
      "Pair with in-house squads to extend coverage",
      "Tackle integration-heavy work across services",
      "Complete UX, backend, and QA within each sprint",
    ],
  },
  {
    title: "Technical debt burn-down",
    description:
      "Stabilize legacy modules, unlock performance, and create space for new product bets.",
    bullets: [
      "Refactor brittle flows into tested components",
      "Eliminate upgrade blockers and security gaps",
      "Document critical paths for future ownership",
    ],
  },
  {
    title: "Product modernization",
    description:
      "Refresh the UX layer, adopt maintainable patterns, and introduce observability across the stack.",
    bullets: [
      "Incremental migrations with zero downtime",
      "Design systems tuned for velocity",
      "Instrumentation for release confidence",
    ],
  },
];

const processSteps = [
  {
    label: "01",
    title: "Rapid codebase assessment",
    copy:
      "We analyze repos, pipelines, and environments within five business days to map risks and delivery lanes.",
  },
  {
    label: "02",
    title: "Co-created delivery plan",
    copy:
      "You receive parallelized workstreams, acceptance criteria, and integration checkpoints for your org chart.",
  },
  {
    label: "03",
    title: "Embedded execution",
    copy:
      "Our engineers ship alongside your team with async status, demo-ready increments, and observability baked in.",
  },
  {
    label: "04",
    title: "Hand-off & enablement",
    copy:
      "We graduate work with tests, runbooks, and capability training so your staff stays in control after launch.",
  },
];

const metrics = [
  { value: "12+", label: "legacy stacks stabilized" },
  { value: "4.8x", label: "average delivery acceleration" },
  { value: "97%", label: "rollback-free releases" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>Existing products only</div>
            <h1>We turn mature codebases into future-ready platforms.</h1>
            <p>
              Specialized squads for teams who can’t halt development. We stabilize, extend, and modernize your
              production systems while your roadmap keeps moving.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#capabilities">
                Explore capabilities
              </a>
              <a className={styles.secondaryAction} href="#contact">
                Plan a scope call
              </a>
            </div>
          </div>
          <aside className={styles.heroBoard}>
            <h2>Delivery snapshot</h2>
            <ul>
              <li>
                <span>Active workstreams</span>
                <strong>3 squads</strong>
              </li>
              <li>
                <span>Primary tech</span>
                <strong>Next.js · Rails · Kotlin</strong>
              </li>
              <li>
                <span>Last release</span>
                <strong>Feature flag rollout with zero downtime</strong>
              </li>
            </ul>
            <p>Every engagement includes observability, QA automation, and stakeholder reporting.</p>
          </aside>
        </section>

        <section className={styles.metrics} aria-label="Delivery metrics">
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <span>{metric.value}</span>
              <p>{metric.label}</p>
            </div>
          ))}
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <header>
            <h2>Where we plug in</h2>
            <p>
              You already have a product in market. We provide the senior engineers, designers, and QA partners to
              deliver the next wave without a rewrite.
            </p>
          </header>
          <div className={styles.cards}>
            {focusAreas.map((area) => (
              <article key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ul>
                  {area.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.process} aria-labelledby="process-heading">
          <h2 id="process-heading">How engagements run</h2>
          <div className={styles.steps}>
            {processSteps.map((step) => (
              <div key={step.label} className={styles.step}>
                <span className={styles.stepLabel}>{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.caseStudy}>
          <div className={styles.caseStudyContent}>
            <h2>Case study: Fintech platform uplift</h2>
            <p>
              A regulated payments company needed to ship customer sub-accounts while unifying their reporting UI.
              Within eleven weeks we delivered scoped APIs, React migrations, and a hardened release pipeline.
            </p>
            <ul>
              <li>Reduced onboarding flow from 16 screens to 9 while meeting compliance controls</li>
              <li>Decommissioned 4 brittle services through modularization and contract tests</li>
              <li>Introduced resilience dashboards that now feed weekly ops reviews</li>
            </ul>
          </div>
          <aside className={styles.caseStudyAside}>
            <h3>Impact</h3>
            <dl>
              <div>
                <dt>Delivery velocity</dt>
                <dd>+62% feature throughput</dd>
              </div>
              <div>
                <dt>Support load</dt>
                <dd>-38% incidents in first 90 days</dd>
              </div>
              <div>
                <dt>Team sentiment</dt>
                <dd>9.2/10 partner NPS</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="contact" className={styles.contact}>
          <div>
            <h2>Schedule a discovery session</h2>
            <p>
              Share your current stack, roadmap pressures, and constraints. We return an actionable plan within five
              business days.
            </p>
          </div>
          <form className={styles.form}>
            <label>
              <span>Work email</span>
              <input type="email" name="email" placeholder="product@yourcompany.com" required />
            </label>
            <label>
              <span>Primary challenge</span>
              <textarea
                name="challenge"
                placeholder="Describe the codebase, tech stack, and the improvements you need."
                rows={4}
                required
              />
            </label>
            <button type="submit">Send request</button>
            <p className={styles.formDisclaimer}>
              We respond within one business day. No marketing lists or automated sequences—ever.
            </p>
          </form>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>Agentic Upgrades</span>
        <span>Existing codebases. New leverage.</span>
      </footer>
    </div>
  );
}
