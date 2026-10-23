import {
  Atom,
  Box,
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode,
  GitBranch,
  Globe,
  Hexagon,
  Layers,
  PenTool,
  Server,
  Share2,
  Sparkles,
  Terminal,
  Wind,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'

const icons = {
  atom: Atom,
  file: FileCode,
  braces: Braces,
  layers: Layers,
  wind: Wind,
  code: Code2,
  server: Server,
  terminal: Terminal,
  database: Database,
  share: Share2,
  hexagon: Hexagon,
  git: GitBranch,
  box: Box,
  cloud: Cloud,
  zap: Zap,
  workflow: Workflow,
  pen: PenTool,
  spark: Sparkles,
  globe: Globe,
  wrench: Wrench,
}

export function SkillIcon({ name, className = 'h-4 w-4' }) {
  const Icon = icons[name] ?? Code2
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />
}

export default function SkillCard({ name, icon }) {
  return (
    <li className="flex min-w-0 items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-fg transition-colors hover:bg-fg/[0.04]">
      <SkillIcon name={icon} className="h-4 w-4 shrink-0 text-muted" />
      <span className="truncate">{name}</span>
    </li>
  )
}
