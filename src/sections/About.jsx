import GithubStats from '../components/GithubStats'
import Section from '../components/Section'
import { about, stats } from '../data/content'

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Java, cloud, and generative AI."
      description="Enterprise applications at Deloitte, from Spring Boot APIs to React, with Bedrock where it belongs."
    >
      <div className="max-w-3xl space-y-5">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-pretty text-muted md:text-[1.05rem]">
            {paragraph}
          </p>
        ))}
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-line bg-surface px-5 py-6">
            <dd className="font-serif text-4xl leading-none text-fg italic">{stat.value}</dd>
            <dt className="mt-3 text-sm text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <GithubStats />
    </Section>
  )
}
