import { profile } from '../data/content'
import SocialLinks from './SocialLinks'

const year = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-8 py-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-serif text-3xl italic tracking-tight">{profile.name}</p>
            <p className="mt-2 text-sm text-muted">{profile.role}</p>
          </div>
          <SocialLinks />
        </div>
        <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <a href="#home" className="transition-colors hover:text-fg">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
