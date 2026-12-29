import { useState } from 'react'
import { ArrowRight } from '../components/Icons'
import {
  courseTracks,
  formatInr,
  portalCourses,
  portalStats,
} from '../data/portal'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link } from '../router'
import { CheckIcon } from './icons'

export function PortalCatalog({ student }) {
  usePageTitle('Course library — Yuvexa student studio')

  const [track, setTrack] = useState('all')
  const owned = new Set(student.purchases.map((purchase) => purchase.slug))
  const activeTrack = courseTracks.find((item) => item.id === track)
  const visibleCourses = activeTrack
    ? portalCourses.filter((course) => activeTrack.slugs.includes(course.slug))
    : portalCourses

  return (
    <div className="portal-page library-page">
      <header className="portal-page-head library-head">
        <div>
          <p className="portal-kicker">
            <span>Course library</span>
            <span>Student edition / 2026</span>
          </p>

          <h1 className="portal-title">
            Choose the work
            <em>you want to be known for.</em>
          </h1>

          <p className="portal-intro">
            Ten initial courses across Engineering, Management, BCA, and B.Pharm &amp;
            Life Sciences—each structured module by module with notes and practice
            briefs.
          </p>
        </div>

        <div className="library-head__stats" aria-label="Library totals">
          <div>
            <strong>{String(portalStats.domains).padStart(2, '0')}</strong>
            <span>Courses</span>
          </div>
          <div>
            <strong>{String(courseTracks.length).padStart(2, '0')}</strong>
            <span>Tracks</span>
          </div>
          <div>
            <strong>{portalStats.modules}</strong>
            <span>Topics</span>
          </div>
        </div>
      </header>

      <div className="library-filter">
        <div className="library-filter__tracks" role="group" aria-label="Filter by track">
          <button
            className={track === 'all' ? 'is-active' : ''}
            type="button"
            onClick={() => setTrack('all')}
            aria-pressed={track === 'all'}
          >
            All courses
            <span>{portalCourses.length}</span>
          </button>
          {courseTracks.map((item) => (
            <button
              className={track === item.id ? 'is-active' : ''}
              type="button"
              onClick={() => setTrack(item.id)}
              aria-pressed={track === item.id}
              key={item.id}
            >
              {item.label}
              <span>{item.slugs.length}</span>
            </button>
          ))}
        </div>

        <p className="library-filter__count" aria-live="polite">
          {String(visibleCourses.length).padStart(2, '0')} courses shown
        </p>
      </div>

      <div className="library-list">
        {visibleCourses.map((course) => {
          const isOwned = owned.has(course.slug)
          const pathCount = course.roles.length || course.projects?.length || course.topics.length
          const pathLabel = course.roles.length
            ? 'Role paths'
            : course.projects?.length
              ? 'Projects'
              : 'Track'

          return (
            <article className="library-row" key={course.slug}>
              <div className="library-row__index">
                <span className="library-row__num">{course.number}</span>
                <span className={`library-row__state${isOwned ? ' is-owned' : ''}`}>
                  {isOwned ? (
                    <>
                      <CheckIcon />
                      In studio
                    </>
                  ) : (
                    'Open'
                  )}
                </span>
              </div>

              <Link
                className="library-row__media"
                href={`/portal/courses/${course.slug}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <img src={course.image} alt="" loading="lazy" />
                <span>{course.badge}</span>
              </Link>

              <div className="library-row__body">
                <p className="library-row__kicker">
                  {course.badge} / {course.meta}
                </p>
                <h2>
                  <Link href={`/portal/courses/${course.slug}`}>{course.title}</Link>
                </h2>
                <p className="library-row__summary">{course.summary}</p>
                <ul className="portal-tags" aria-label="Skills covered">
                  {course.cardTags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <dl className="library-row__facts">
                <div>
                  <dt>Topics</dt>
                  <dd>{String(course.modules.length).padStart(2, '0')}</dd>
                </div>
                <div>
                  <dt>{pathLabel}</dt>
                  <dd>
                    {course.roles.length || course.projects?.length
                      ? String(pathCount).padStart(2, '0')
                      : course.track}
                  </dd>
                </div>
                <div>
                  <dt>Fee</dt>
                  <dd>{formatInr(course.feeInr)}</dd>
                </div>
              </dl>

              <div className="library-row__action">
                <Link
                  className="button button--dark library-row__button"
                  href={`/portal/courses/${course.slug}`}
                >
                  {isOwned ? 'Open course' : 'View & enroll'}
                  <ArrowRight className="button__arrow" />
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <div className="library-note">
        <p>
          Course access includes the full curriculum, study notes, practice
          briefs, progress tracking, and career guidance.
        </p>
        <Link href="/#contact">
          Ask about a domain
          <ArrowRight />
        </Link>
      </div>
    </div>
  )
}
