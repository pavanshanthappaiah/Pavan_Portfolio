import Reveal from './motion/Reveal'
import { MOTION } from '../lib/motion'

const experience = {
  period: 'Nov 2026 — Dec 2026',
  role: 'AI/ML Intern',
  organization: 'Toshiba · GIT AI Training Program',
  highlights: [
    'Selected for an intensive AI/ML training program covering Python, Data Science, Statistics, Linear Algebra, Machine Learning, Deep Learning, Computer Vision, NLP, and GenAI.',
    'Gained practical exposure to Regression, Naive Bayes, Decision Trees, and Unsupervised ML through guided training and practical sessions.',
    'Studied DNNs, CNNs, and Computer Vision with practical implementation, alongside Time Series, NLP, Transformers, and Generative AI.',
    'Developed understanding of the end-to-end ML workflow including data preparation, model development, and evaluation.',
  ],
}

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#F8FAFC] px-6 py-28 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal
              as="p"
              x={-22}
              className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#356AE6]"
            >
              Experience
            </Reveal>

            <Reveal delay={MOTION.stagger.base}>
              <h2 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] md:text-5xl">
                Learning through
                <span className="block text-[#356AE6]">
                  hands-on work.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal
            as="p"
            delay={MOTION.stagger.loose * 2}
            x={22}
            className="max-w-md text-base leading-8 text-[#667085] md:text-right"
          >
            Practical training and experience applying AI and machine learning
            concepts.
          </Reveal>
        </div>

        <Reveal
          delay={MOTION.stagger.loose}
          distance={16}
          className="border-t border-[#D0D5DD] py-8 md:grid md:grid-cols-[170px_1fr] md:gap-8 md:px-6"
        >
          <div className="mb-5 md:mb-0">
            <span className="text-base font-medium text-[#667085]">
              {experience.period}
            </span>
          </div>

          <article>
            <h3 className="text-2xl font-semibold text-[#101828]">
              {experience.role}
            </h3>
            <p className="mt-1 text-base font-medium text-[#356AE6]">
              {experience.organization}
            </p>

            <ul className="mt-5 space-y-3">
              {experience.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-base leading-8 text-[#475467]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-3.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#356AE6]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

export default Experience
