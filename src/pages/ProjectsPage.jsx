import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import {
  baselineEnvironment,
  commonExpectations,
  evaluationFramework,
  projectPortfolioSummary,
  projects,
  scopeTiers,
} from '../data/projects'
import { Link } from '../router'
import './InfoPages.css'

export function ProjectsPage() {
  const [activeMode, setActiveMode] = useState('all')
  const [selectedSlug, setSelectedSlug] = useState(null)
  const lastTriggerRef = useRef(null)
  const closeBtnRef = useRef(null)
  const modalScrollRef = useRef(null)

  useEffect(() => {
    document.title = 'Projects — Industry-Oriented Project Catalogue — Yuvexa'
  }, [])

  const visibleProjects =
    activeMode === 'all'
      ? projects
      : projects.filter((project) => project.trackId === activeMode)

  const selectedIndex = projects.findIndex((p) => p.slug === selectedSlug)
  const selectedProject = selectedIndex >= 0 ? projects[selectedIndex] : null

  useEffect(() => {
    if (!selectedProject) return undefined

    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0
    }
    closeBtnRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedSlug(null)
        window.requestAnimationFrame(() => {
          lastTriggerRef.current?.focus?.()
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject])

  const openBrief = (slug, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement
    setSelectedSlug(slug)
  }

  const closeBrief = () => {
    setSelectedSlug(null)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.()
    })
  }

  const goContactFromModal = (event) => {
    event.preventDefault()
    setSelectedSlug(null)
    window.requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  return (
    <>
      <div
        className="page info-page projects-page"
        id="top"
        inert={Boolean(selectedProject)}
      >
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell info-main">
          <section className="info-hero" aria-labelledby="projects-title">
            <div className="info-hero__copy">
              <p className="page-kicker">
                College industry collaboration&nbsp; ·&nbsp; Proof of work
              </p>

              <h1 className="info-title" id="projects-title">
                <span>Build work</span>
                <em>you can show.</em>
              </h1>

              <p className="info-description">
                Explore ten industry-oriented project programmes for engineering
                colleges—supporting mini-projects, capstones, final-year builds,
                and guided internships with clear technical specifications and
                evaluation standards.
              </p>

              <div className="info-ctas">
                <a className="button button--dark" href="#programmes">
                  Explore Programmes
                  <ArrowRight className="button__arrow" />
                </a>
                <Link className="button button--outline" href="/courses#catalog">
                  View Courses
                </Link>
              </div>
            </div>

            <aside className="info-panel" aria-label="Project portfolio at a glance">
              <header className="info-panel__head">
                <div>
                  <p className="info-panel__label">Project portfolio at a glance</p>
                  <h2 className="info-panel__title">
                    Industry-Oriented Project Catalogue
                  </h2>
                </div>
                <p className="info-panel__count">
                  <span className="info-panel__count-num">10</span>
                  <span className="info-panel__count-label">Programmes</span>
                </p>
              </header>

              <ol className="proof-list">
                <li className="proof-list__item">
                  <span className="proof-list__num">03</span>
                  <span className="proof-list__name">
                    Software + Hardware (3–5 students · 12–16 weeks)
                  </span>
                </li>
                <li className="proof-list__item">
                  <span className="proof-list__num">07</span>
                  <span className="proof-list__name">
                    Software-only (2–4 students · 10–14 weeks)
                  </span>
                </li>
                <li className="proof-list__item">
                  <span className="proof-list__num">03</span>
                  <span className="proof-list__name">
                    Scope tiers: Foundation, Applied &amp; Advanced
                  </span>
                </li>
                <li className="proof-list__item">
                  <span className="proof-list__num">12</span>
                  <span className="proof-list__name">
                    Week milestone plan with 7-part evaluation rubric
                  </span>
                </li>
              </ol>

              <p className="info-panel__foot">
                Prepared by YUVEXA | College Industry Collaboration.
              </p>
            </aside>

            <div className="info-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section
            className="info-section"
            id="programmes"
            aria-labelledby="projects-programmes-title"
          >
            <header className="info-section__head">
              <div>
                <p className="info-kicker">10 practical project programmes</p>
                <h2 className="info-section__title" id="projects-programmes-title">
                  Structured briefs, <em>built to ship.</em>
                </h2>
              </div>

              <p className="info-section__aside">
                Every programme outlines the industry problem, proposed solution,
                technology stack, functional scope, hardware bill of materials
                where applicable, and measurable acceptance criteria.
              </p>
            </header>

            <div
              className="project-filters"
              role="group"
              aria-label="Filter programmes by delivery track"
            >
              <button
                type="button"
                className={`project-filter-btn${activeMode === 'all' ? ' is-active' : ''}`}
                onClick={() => setActiveMode('all')}
                aria-pressed={activeMode === 'all'}
              >
                <span>All programmes</span>
                <span>{String(projects.length).padStart(2, '0')}</span>
              </button>

              {projectPortfolioSummary.map((track) => (
                <button
                  type="button"
                  key={track.id}
                  className={`project-filter-btn${activeMode === track.id ? ' is-active' : ''}`}
                  onClick={() => setActiveMode(track.id)}
                  aria-pressed={activeMode === track.id}
                >
                  <span>{track.label}</span>
                  <span>{String(track.count).padStart(2, '0')}</span>
                </button>
              ))}
            </div>

            <div className="project-grid">
              {visibleProjects.map((project, index) => {
                const scopePreview = project.functionalScope.slice(0, 3)
                const moreCount = Math.max(0, project.functionalScope.length - 3)

                return (
                  <article className="project-card" id={project.slug} key={project.slug}>
                    <button
                      type="button"
                      className="project-card__media project-card__media-btn"
                      onClick={(event) => openBrief(project.slug, event.currentTarget)}
                      aria-label={`Open full project brief for ${project.number}. ${project.title}`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="960"
                        height="720"
                        loading={index < 3 ? 'eager' : 'lazy'}
                      />
                      <span className="project-card__number">{project.number}</span>
                      <span className="project-card__badge">{project.modeLabel}</span>
                    </button>

                    <div className="project-card__body">
                      <p className="project-card__meta">
                        {project.teamSize} · {project.duration}
                      </p>

                      <h3 className="project-card__title">
                        <button
                          type="button"
                          className="project-card__title-btn"
                          onClick={(event) => openBrief(project.slug, event.currentTarget)}
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="project-card__subtitle">{project.subtitle}</p>

                      <p className="project-card__copy">{project.solution}</p>

                      <ul className="project-card__tags" aria-label="Recommended stack">
                        {project.stackTags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>

                      <div className="project-card__focus">
                        <p className="project-card__focus-label">Core functional scope</p>
                        <ul className="project-card__focus-list">
                          {scopePreview.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        {moreCount > 0 && (
                          <p className="project-card__focus-more">
                            +{moreCount} more requirements,{' '}
                            {project.hardwareBom.length > 0
                              ? 'hardware BOM, '
                              : ''}
                            deliverables &amp; 12-week plan in full brief.
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        className="project-card__link project-card__link-btn"
                        onClick={(event) => openBrief(project.slug, event.currentTarget)}
                      >
                        Read full project brief
                        <ArrowRight />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="info-section" aria-labelledby="framework-title">
            <header className="info-section__head">
              <div>
                <p className="info-kicker">College governance &amp; standards</p>
                <h2 className="info-section__title" id="framework-title">
                  Shared expectations, <em>clear rubric.</em>
                </h2>
              </div>

              <p className="info-section__aside">
                Every student team delivers working software (and bench hardware where
                applicable) against Yuvexa&apos;s common engineering checklist, baseline
                toolchain, and weighted evaluation rubric.
              </p>
            </header>

            <div className="framework-stack">
              <div className="framework-band">
                <div className="framework-band__aside">
                  <p className="framework-band__kicker">01 · Scope tiers</p>
                  <h3>Semester-scalable expectations</h3>
                  <p>
                    Each project scales cleanly across mini-projects, major capstones,
                    and final-year interdisciplinary delivery.
                  </p>
                </div>

                <div className="framework-band__content">
                  <div className="tier-grid">
                    {scopeTiers.map((item, idx) => (
                      <article className="tier-card" key={item.tier}>
                        <div className="tier-card__top">
                          <span>{String(idx + 1).padStart(2, '0')}</span>
                          <span>{item.suitableFor}</span>
                        </div>
                        <h4>{item.tier}</h4>
                        <p>{item.scope}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              <div className="framework-band">
                <div className="framework-band__aside">
                  <p className="framework-band__kicker">02 · Evaluation rubric</p>
                  <h3>Weighted college assessment</h3>
                  <p>
                    Standardized 100% assessment criteria colleges can apply directly
                    across student teams.
                  </p>
                </div>

                <div className="framework-band__content">
                  <ol className="rubric-rows">
                    {evaluationFramework.map((row, idx) => (
                      <li className="rubric-row" key={row.area}>
                        <span className="rubric-row__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="rubric-row__main">
                          <h4>{row.area}</h4>
                          <p>{row.evidence}</p>
                        </div>
                        <span className="rubric-row__weight">{row.weight}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="framework-band">
                <div className="framework-band__aside">
                  <p className="framework-band__kicker">03 · Common expectations</p>
                  <h3>Minimum engineering &amp; handover standards</h3>
                  <p>
                    Shared requirements expected across all ten student project
                    programmes before final sign-off.
                  </p>
                </div>

                <div className="framework-band__content">
                  <div className="expectations-grid">
                    {commonExpectations.map((item, idx) => (
                      <article className="expectation-item" key={item.title}>
                        <span className="expectation-item__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              <div className="framework-band">
                <div className="framework-band__aside">
                  <p className="framework-band__kicker">04 · Baseline stack</p>
                  <h3>Recommended development environment</h3>
                  <p>
                    Consistent production tooling across version control, APIs,
                    databases, testing, and deployment.
                  </p>
                </div>

                <div className="framework-band__content">
                  <dl className="baseline-grid">
                    {baselineEnvironment.map((item) => (
                      <div className="baseline-row-item" key={item.area}>
                        <dt>{item.area}</dt>
                        <dd>{item.recommendation}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          <div className="page-closing info-closing">
            <p>Planning student capstones or industry collaboration for your college?</p>
            <a className="button button--dark page-closing__button" href="#contact">
              Collaborate with Yuvexa
              <ArrowRight className="button__arrow" />
            </a>
          </div>
        </main>
      </div>

      <SiteFooter isHome={false} variant="page" inert={Boolean(selectedProject)} />

      {selectedProject && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="project-modal__backdrop"
            onClick={closeBrief}
            aria-hidden="true"
          />

          <div className="project-modal__dialog">
            <header className="project-modal__topbar">
              <div className="project-modal__eyebrow">
                <span className="project-modal__num">{selectedProject.number}</span>
                <span className="project-modal__mode">
                  {selectedProject.deliveryMode}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="project-modal__close"
                onClick={closeBrief}
                aria-label="Close project brief"
              >
                Close ✕
              </button>
            </header>

            <div className="project-modal__scroll" ref={modalScrollRef}>
              <div className="project-modal__hero">
                <div className="project-modal__hero-media">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    width="960"
                    height="720"
                  />
                </div>

                <div className="project-modal__hero-copy">
                  <h2 id="project-modal-title">{selectedProject.title}</h2>
                  <p className="project-modal__subtitle">
                    {selectedProject.subtitle}
                  </p>

                  <div className="project-modal__facts">
                    <div>
                      <span>Suggested team</span>
                      <strong>{selectedProject.teamSize}</strong>
                    </div>
                    <div>
                      <span>Indicative duration</span>
                      <strong>{selectedProject.duration}</strong>
                    </div>
                    <div>
                      <span>Target users</span>
                      <strong>{selectedProject.targetUsers}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-modal__section-pair">
                <section className="project-modal__box">
                  <h3>Industry problem</h3>
                  <p>{selectedProject.problem}</p>
                </section>
                <section className="project-modal__box">
                  <h3>Proposed solution</h3>
                  <p>{selectedProject.solution}</p>
                </section>
              </div>

              <section className="project-modal__section">
                <h3>Recommended technology stack</h3>
                <div className="brief-table-wrap">
                  <table className="brief-table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Recommended technology</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedProject.techStack.map((row) => (
                        <tr key={row.layer}>
                          <td>{row.layer}</td>
                          <td>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <div className="project-modal__section-pair">
                <section className="project-modal__section">
                  <h3>Core functional scope</h3>
                  <ul className="brief-list">
                    {selectedProject.functionalScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className="project-modal__section">
                  <h3>Student / team requirements</h3>
                  <ul className="brief-list">
                    {selectedProject.teamRequirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>

              {selectedProject.hardwareBom.length > 0 && (
                <section className="project-modal__section">
                  <h3>Hardware bill of materials — minimum recommended specifications</h3>
                  <div className="brief-table-wrap">
                    <table className="brief-table">
                      <thead>
                        <tr>
                          <th>Component</th>
                          <th>Minimum specification</th>
                          <th>Purpose / notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedProject.hardwareBom.map((item) => (
                          <tr key={item.component}>
                            <td>{item.component}</td>
                            <td>{item.spec}</td>
                            <td>{item.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              <div className="project-modal__section-pair">
                <section className="project-modal__section">
                  <h3>Expected deliverables &amp; acceptance criteria</h3>
                  <ul className="brief-list">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className="project-modal__section">
                  <h3>Suggested 12-week plan</h3>
                  <div className="brief-table-wrap">
                    <table className="brief-table brief-table--compact">
                      <thead>
                        <tr>
                          <th>Weeks</th>
                          <th>Milestone</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedProject.weeklyPlan.map((step) => (
                          <tr key={step.period}>
                            <td>{step.period}</td>
                            <td>{step.milestone}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              <section className="project-modal__safety">
                <h3>Safety, privacy &amp; implementation notes</h3>
                <ul className="brief-list">
                  {selectedProject.safetyNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </section>
            </div>

            <footer className="project-modal__foot">
              <div className="project-modal__pager">
                <button
                  type="button"
                  className="project-modal__pager-btn"
                  disabled={selectedIndex <= 0}
                  onClick={() =>
                    setSelectedSlug(projects[selectedIndex - 1].slug)
                  }
                >
                  ← Previous project
                </button>
                <button
                  type="button"
                  className="project-modal__pager-btn"
                  disabled={selectedIndex >= projects.length - 1}
                  onClick={() =>
                    setSelectedSlug(projects[selectedIndex + 1].slug)
                  }
                >
                  Next project →
                </button>
              </div>

              <a
                className="button button--dark"
                href="#contact"
                onClick={goContactFromModal}
              >
                Adopt this programme
                <ArrowRight className="button__arrow" />
              </a>
            </footer>
          </div>
        </div>
      )}
    </>
  )
}
