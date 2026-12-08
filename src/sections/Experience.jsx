import Section from '../components/Section'
import Timeline from '../components/Timeline'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience"
      title="Where I have worked and studied."
      description="Software Engineer I at Deloitte, the internship before it, and the degree and certification behind the work."
    >
      <Timeline items={experience} />
    </Section>
  )
}
