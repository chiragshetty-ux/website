import './BeliefSection.css'

export function BeliefSection() {
  return (
    <section className="belief-section" id="belief" aria-labelledby="belief-title">
      <p className="belief-label">The belief</p>
      <h2 className="belief-statement" id="belief-title">
        <span>Real employability isn&apos;t built in lecture halls.</span>{' '}
        <span>
          It&apos;s built when students <em>actually build.</em>
        </span>
      </h2>
      <p className="belief-note">
        That&apos;s the foundation of every YUVEXA cohort&mdash;hands-on projects
        with industry tools that turn classroom theory into proof of work.
      </p>
    </section>
  )
}
