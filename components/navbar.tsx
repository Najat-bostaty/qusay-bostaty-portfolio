'use client'

import { FileText, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/components/language-provider'

const navItems = [
  { key: 'home', href: '/#home' },
  { key: 'about', href: '/#about' },
  { key: 'services', href: '/#services' },
  { key: 'projects', href: '/#projects' },
  { key: 'resume', href: '/#resume' },
  { key: 'contact', href: '/#contact' },
] as const

export default function Navbar() {
  const { language, setLanguage, content } = useLanguage()
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isRtl = language === 'ar'

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.getElementById(href.replace('/#', '')))
      .filter(Boolean) as HTMLElement[]

    if (!sections.length) return

    let frameId = 0

    const updateActiveSection = () => {
      const readingLine = window.scrollY + window.innerHeight * 0.34
      let currentSection = sections[0].id

      for (const section of sections) {
        if (section.offsetTop <= readingLine) {
          currentSection = section.id
        } else {
          break
        }
      }

      setActiveSection(currentSection)
    }

    const handleViewportChange = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', handleViewportChange, { passive: true })
    window.addEventListener('resize', handleViewportChange)
    window.addEventListener('hashchange', handleViewportChange)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleViewportChange)
      window.removeEventListener('resize', handleViewportChange)
      window.removeEventListener('hashchange', handleViewportChange)
    }
  }, [])

  return (
    <header dir="ltr" className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#1D1D1B]/95 px-3 py-3 text-left backdrop-blur-sm sm:px-4">
      <div className="mx-auto flex max-w-[1400px] flex-row items-center justify-between gap-1 sm:gap-4">
        {/* Logo */}
        <Link href="/#home" className="flex min-w-0 flex-row items-center gap-2 sm:gap-3">
          <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-sm border border-[#D9A23A] sm:h-10 sm:w-10">
            <span className="font-serif text-[#D9A23A] font-bold text-lg leading-none">QB</span>
          </div>
          <div className={`min-w-0 leading-tight ${isRtl ? 'text-right' : 'text-left'}`}>
            <div
              dir="ltr"
              style={{ unicodeBidi: 'isolate' }}
              className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.08em] text-white sm:text-sm sm:tracking-widest"
            >
              Qusay Ghiath Bastaty
            </div>
            <div className="hidden text-[9px] uppercase tracking-[0.2em] text-[#D9A23A] min-[380px]:block sm:text-[10px] sm:tracking-[0.3em]">
              {content.brand.role}
            </div>
          </div>
        </Link>

        {/* Nav links */}
        <nav
          dir={isRtl ? 'rtl' : 'ltr'}
          className="hidden lg:flex flex-row items-center gap-6"
        >
          {navItems.map(({ key, href }) => {
            const sectionId = href.replace('/#', '')
            const isActive = activeSection === sectionId

            return (
              <Link
                key={key}
                href={href}
                onClick={() => setActiveSection(sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative pb-1 text-sm font-sans tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'font-semibold text-[#D9A23A]'
                    : 'text-white/55 hover:text-white/80'
                }`}
              >
                {content.nav[key]}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 mx-auto h-px bg-[#D9A23A] transition-all duration-300 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex flex-shrink-0 flex-row items-center gap-1 sm:gap-4">
          {/* Language switcher */}
          <div className="flex flex-row items-center gap-0 text-[11px] text-white/50 sm:gap-1 sm:text-xs">
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`rounded-full px-1.5 py-1 transition-colors sm:px-2 ${language === 'ar' ? 'font-semibold text-[#D9A23A]' : 'hover:text-[#D9A23A]'}`}
            >
              AR
            </button>
            <span className="text-white/25">|</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-1.5 py-1 transition-colors sm:px-2 ${language === 'en' ? 'font-semibold text-[#D9A23A]' : 'hover:text-[#D9A23A]'}`}
            >
              EN
            </button>
          </div>

          {/* Download CV */}
          <a
            href="/Qusay-Ghiath-Bastaty-CV.pdf"
            download="Qusay-Ghiath-Bastaty-CV.pdf"
            className="hidden sm:flex items-center gap-2 bg-[#D9A23A] hover:bg-[#E8B84B] text-[#1D1D1B] text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded transition-colors duration-200"
          >
            {content.nav.downloadCv}
            <FileText size={13} strokeWidth={2.5} />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white transition-colors hover:border-[#D9A23A]/60 hover:text-[#D9A23A]"
            aria-label={language === 'ar' ? 'فتح القائمة' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu size={21} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
            aria-label={language === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
          />

          <aside
            id="mobile-navigation"
            dir={isRtl ? 'rtl' : 'ltr'}
            className="absolute right-0 top-0 h-dvh w-[min(84vw,360px)] bg-[#232320] px-6 py-5 shadow-2xl"
          >
            <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
              <span className="font-serif text-xl text-[#D9A23A]">QB</span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/70 transition-colors hover:border-[#D9A23A]/60 hover:text-[#D9A23A]"
                aria-label={language === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
              >
                <X size={21} strokeWidth={1.8} />
              </button>
            </div>

            <nav className="flex flex-col">
              {navItems.map(({ key, href }) => {
                const sectionId = href.replace('/#', '')
                const isActive = activeSection === sectionId

                return (
                  <Link
                    key={key}
                    href={href}
                    onClick={() => {
                      setActiveSection(sectionId)
                      setIsMenuOpen(false)
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`border-b border-white/10 py-4 font-sans text-base transition-colors ${
                      isActive ? 'text-[#D9A23A]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {content.nav[key]}
                  </Link>
                )
              })}
            </nav>

            <a
              href="/Qusay-Ghiath-Bastaty-CV.pdf"
              download="Qusay-Ghiath-Bastaty-CV.pdf"
              onClick={() => setIsMenuOpen(false)}
              className="mt-8 flex items-center justify-center gap-2 rounded bg-[#D9A23A] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#1D1D1B] transition-colors hover:bg-[#E8B84B]"
            >
              {content.nav.downloadCv}
              <FileText size={14} strokeWidth={2.5} />
            </a>
          </aside>
        </div>
      )}
    </header>
  )
}
