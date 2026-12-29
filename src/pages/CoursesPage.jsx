import { useEffect, useState } from 'react'
import { ArrowRight } from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { courseTracks, courses } from '../data/courses'
import './CoursesPage.css'

export function CoursesPage() {
  const [activeTrack, setActiveTrack] = useState('all')

  useEffect(() => {
    document.title = 'Specialized Career Domains & Courses — Yuvexa'
  }, [])

  const selectedTrack = courseTracks.find((track) => track.id === activeTrack)
  const visibleCourses = selectedTrack
    ? courses.filter((course) => selectedTrack.slugs.includes(course.slug))
    : courses

  const handleDomainJump = (event, slug) => {
    if (activeTrack !== 'all') {
      event.preventDefault()
      setActiveTrack('all')
      window.requestAnimationFrame(() => {
        const target = document.getElementById(slug)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        window.history.replaceState(null, '', `#${slug}`)
      })
    }
  }

  return (
    <>
      <div className="page courses-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell courses-main">
          <section className="courses-hero" aria-labelledby="courses-hero-title">
            <div className="courses-hero__copy">
              <p className="page-kicker">Academic &amp; professional tracks</p>

              <h1 className="courses-hero__title" id="courses-hero-title">
                <span>Find your track.</span>
                <em>Build real proof.</em>
              </h1>

              <p className="courses-hero__description">
                Explore our ten finalized initial courses across Engineering,
                Management, BCA, and B.Pharm &amp; Life Sciences—built around focused,
                industry-aligned topics.
              </p>

              <div className="courses-hero__ctas">
                <a className="button button--dark" href="#catalog">
                  Explore the catalog
                  <ArrowRight className="button__arrow" />
                </a>
                <a className="button button--outline" href="#contact">
                  Talk to a mentor
                </a>
              </div>
            </div>

            <aside className="domain-index" aria-label="Course offerings">
              <header className="domain-index__head">
                <p className="domain-index__label">Explore by course</p>
                <p className="domain-index__count">
                  <span className="domain-index__count-num">10</span>
                  <span className="domain-index__count-label">Courses</span>
                </p>
              </header>

              <ol className="domain-index__grid">
                {courses.map((course) => (
                  <li className="domain-index__cell" key={course.slug}>
                    <a
                      className="domain-index__item"
                      href={`#${course.slug}`}
                      aria-label={`Jump to ${course.title}`}
                      onClick={(event) => handleDomainJump(event, course.slug)}
                    >
                      <span className="domain-index__item-top">
                        <span className="domain-index__num">{course.number}</span>
                        <span className="domain-index__arrow" aria-hidden="true">
                          <ArrowRight />
                        </span>
                      </span>

                      <span className="domain-index__title-group">
                        <span className="domain-index__name">{course.title}</span>
                        <span className="domain-index__badge">{course.track}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>

              <p className="domain-index__hint">
                <span>Select a course to jump to its specialized topics</span>
                <span aria-hidden="true">↓</span>
              </p>
            </aside>

            <div className="courses-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="catalog" id="catalog" aria-labelledby="catalog-title">
            <header className="catalog__head">
              <div>
                <p className="catalog__kicker">Course catalog</p>

                <h2 className="catalog__title" id="catalog-title">
                  <span>Ten initial</span>
                  <em>course offerings.</em>
                </h2>
              </div>

              <p className="catalog__aside">
                Organized across Engineering, Management, BCA, and B.Pharm &amp; Life
                Sciences—each course details its finalized domains and specialized
                topics.
              </p>
            </header>

            <div className="catalog__tracks" role="group" aria-label="Filter by academic track">
              <button
                type="button"
                className={`catalog__track-btn${activeTrack === 'all' ? ' is-active' : ''}`}
                onClick={() => setActiveTrack('all')}
                aria-pressed={activeTrack === 'all'}
              >
                <span>All tracks</span>
                <span>{String(courses.length).padStart(2, '0')}</span>
              </button>

              {courseTracks.map((track) => (
                <button
                  type="button"
                  key={track.id}
                  className={`catalog__track-btn${activeTrack === track.id ? ' is-active' : ''}`}
                  onClick={() => setActiveTrack(track.id)}
                  aria-pressed={activeTrack === track.id}
                >
                  <span>{track.label}</span>
                  <span>{String(track.slugs.length).padStart(2, '0')}</span>
                </button>
              ))}
            </div>

            <div className="catalog__list">
              {visibleCourses.map((course, index) => {
                const hasSecondaryBlock =
                  course.roles.length > 0 || Boolean(course.projects?.length)

                return (
                  <article
                    className={`domain${index % 2 === 1 ? ' domain--flip' : ''}`}
                    id={course.slug}
                    key={course.slug}
                    aria-labelledby={`${course.slug}-title`}
                  >
                    <div className="domain__media">
                      <div className="domain__frame">
                        <img
                          src={course.image}
                          alt={course.imageAlt}
                          width="960"
                          height="720"
                          loading={index === 0 ? 'eager' : 'lazy'}
                        />
                        <span className="domain__number">{course.number}</span>
                        <span className="domain__badge">{course.badge}</span>
                      </div>
                    </div>

                    <div className="domain__content">
                      <p className="domain__kicker">
                        {course.track} · Course {course.number}
                      </p>

                      <h3 className="domain__title" id={`${course.slug}-title`}>
                        {course.title}
                      </h3>

                      <p className="domain__intro">{course.intro}</p>

                      <div
                        className={`domain__details${hasSecondaryBlock ? '' : ' domain__details--single'}`}
                      >
                        <div className="domain__block">
                          <h4 className="domain__list-title">
                            {course.topicsLabel}
                            <span>{String(course.topics.length).padStart(2, '0')}</span>
                          </h4>
                          <ul className="domain__topics">
                            {course.topics.map((topic) => (
                              <li key={topic}>{topic}</li>
                            ))}
                          </ul>
                        </div>

                        {course.roles.length > 0 && (
                          <div className="domain__block">
                            <h4 className="domain__list-title">
                              {course.rolesLabel}
                              <span>{String(course.roles.length).padStart(2, '0')}</span>
                            </h4>
                            <ul className="domain__roles">
                              {course.roles.map((role) => (
                                <li key={role}>{role}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {course.projects && course.projects.length > 0 && (
                          <div className="domain__block">
                            <h4 className="domain__list-title">
                              {course.projectsLabel}
                              <span>{String(course.projects.length).padStart(2, '0')}</span>
                            </h4>
                            <ul className="domain__topics domain__topics--projects">
                              {course.projects.map((project) => (
                                <li key={project}>{project}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {course.note && <p className="domain__note">{course.note}</p>}

                      <a className="domain__link" href="#contact">
                        Ask about this course
                        <ArrowRight />
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <div className="page-closing courses-closing">
            <p>Not sure which course fits? Let&apos;s find your track.</p>
            <a className="button button--dark page-closing__button" href="#contact">
              Talk to a mentor
              <ArrowRight className="button__arrow" />
            </a>
          </div>
        </main>
      </div>

      <SiteFooter isHome={false} />
    </>
  )
}
