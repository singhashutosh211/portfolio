import Section from '../components/Section'
import { about, profile, stats } from '../data/content'
import { asset } from '../lib/utils'

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Java, cloud, and generative AI."
      description="Enterprise applications at Deloitte, from Spring Boot APIs to React, with Bedrock where it belongs."
    >
      <div className="grid items-start gap-10 sm:gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="space-y-5 lg:col-span-7">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-pretty text-muted md:text-[1.05rem]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-line shadow-[var(--shadow)] lg:mx-0 lg:max-w-none">
            {profile.photo ? (
              <img
                src={asset(profile.photo)}
                alt={`${profile.name}, ${profile.role}`}
                className="h-full w-full object-cover object-[center_22%]"
              />
            ) : (
              <div className="portrait-fallback flex h-full items-end p-6">
                <p className="font-serif text-6xl text-white italic md:text-7xl">{profile.initials}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-line bg-surface px-5 py-6">
            <dd className="font-serif text-4xl leading-none text-fg italic">{stat.value}</dd>
            <dt className="mt-3 text-sm text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </Section>
  )
}
