'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'

const navItems = [
  { key: 'home', href: '/#home' },
  { key: 'about', href: '/#about' },
  { key: 'services', href: '/#services' },
  { key: 'projects', href: '/#projects' },
  { key: 'resume', href: '/#resume' },
  { key: 'contact', href: '/#contact' },
] as const

const socials = [
  {
    label: 'Email',
    href: 'mailto:Qousay2022@outlook.com',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/qousy_bo?igsh=MW9zdWZ6amNqZnp6NQ==',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="3" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1EzFcyNmpc/',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M14 8.5V6.75c0-.84.28-1.25 1.36-1.25H17V2.15C16.7 2.1 15.65 2 14.55 2 12.25 2 10.7 3.4 10.7 5.98V8.5H8v3.75h2.7V22H14v-9.75h2.75L17.2 8.5H14z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/963964575610',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12.04 2C6.62 2 2.2 6.34 2.2 11.68c0 1.72.46 3.37 1.33 4.82L2 22l5.66-1.48a9.98 9.98 0 0 0 4.38 1.03c5.43 0 9.84-4.34 9.84-9.68C21.88 6.34 17.47 2 12.04 2Zm0 17.9a8.28 8.28 0 0 1-4.2-1.15l-.3-.18-3.36.88.9-3.22-.2-.33a8.02 8.02 0 0 1-1.25-4.22c0-4.43 3.77-8.03 8.41-8.03 4.65 0 8.42 3.6 8.42 8.03 0 4.42-3.77 8.02-8.42 8.02Zm4.62-6.02c-.25-.12-1.48-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.78.96-.14.17-.29.19-.54.06-.25-.12-1.05-.38-2-1.2-.74-.65-1.23-1.45-1.38-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.77-1.83-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.83-.87 2.03s.9 2.36 1.02 2.52c.12.17 1.78 2.68 4.32 3.76.6.26 1.07.41 1.44.53.61.19 1.16.16 1.6.1.49-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28Z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const { content } = useLanguage()

  return (
    <footer className="bg-[#161614] border-t border-white/8 px-4 py-10">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Logo + name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-[#D9A23A] rounded-sm flex items-center justify-center">
            <span className="font-serif text-[#D9A23A] font-bold text-lg leading-none">QB</span>
          </div>
          <div>
            <div
              dir="ltr"
              style={{ unicodeBidi: 'isolate' }}
              className="text-white font-semibold text-sm tracking-widest uppercase"
            >
              Qusay Ghiath Bastaty
            </div>
            <div className="text-white/35 text-[10px] font-sans mt-0.5">
              {content.brand.footerRole}
            </div>
          </div>
        </div>

        {/* Center: Nav */}
        <nav className="flex flex-wrap items-center justify-center gap-5">
          {navItems.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="text-white/45 hover:text-[#D9A23A] text-xs font-sans tracking-wide transition-colors duration-200"
            >
              {content.nav[key]}
            </Link>
          ))}
        </nav>

        {/* Right: Social icons */}
        <div className="flex items-center gap-3">
          {socials.map(({ label, href, svg }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 hover:border-[#D9A23A]/60 hover:bg-[#D9A23A]/10 flex items-center justify-center text-white/45 hover:text-[#D9A23A] transition-all duration-200"
            >
              {svg}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <div className="max-w-[1400px] mx-auto mt-8 pt-6 border-t border-white/6 text-center">
        <p className="text-white/20 text-[11px] font-sans tracking-wide">
          {content.footer.rights}
        </p>
      </div>
    </footer>
  )
}
