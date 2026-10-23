import Section from '../components/Section'
import SkillCard, { SkillIcon } from '../components/SkillCard'
import { skillGroups } from '../data/content'

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="Tools I reach for."
      description="A working set, not a trophy case. I go deep where the product needs it and stay curious everywhere else."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <article key={group.title} className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-fg/15">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted">
                <SkillIcon name={group.icon} />
              </span>
              <h3 className="text-base font-medium tracking-tight">{group.title}</h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 min-[420px]:grid-cols-2">
              {group.skills.map((skill) => (
                <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
