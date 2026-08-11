'use client'

import Image from 'next/image'
import { GraduationCap, Languages, Mail, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOptions } from '@/lib/animations'
import { useLanguage } from '@/components/language-provider'

const contactIcons = [Mail, Phone, GraduationCap, Languages]
const contactLinks = ['mailto:Qousay2022@outlook.com', 'tel:0964575610', null, null]

export default function AboutSection() {
  const { language, content } = useLanguage()
  const isArabic = language === 'ar'

  return (
    <section id="about" className="bg-[#F1E8D8] px-4 py-16 lg:py-18">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-8">
          <motion.div
            className="relative order-2 -mb-14 flex w-full flex-shrink-0 items-center justify-center sm:-mb-16 lg:order-none lg:mb-0 lg:w-[36%]"
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <div className="pointer-events-none absolute left-0 top-6 h-[170px] w-[170px] rounded-full bg-[#D9A23A]/18 blur-[1px] sm:h-[210px] sm:w-[210px]" />
            <div className="relative z-10 w-full max-w-[560px] overflow-hidden px-2 sm:px-3 lg:py-2">
              <div className="relative mx-auto aspect-[1.1/1] w-full max-w-[520px]">
                <Image
                  src="/about-building-sketch.svg"
                  alt={content.about.sketchAlt}
                  fill
                  className="object-contain object-center opacity-95"
                  sizes="(max-width: 1024px) 100vw, 36vw"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            dir={isArabic ? 'rtl' : 'ltr'}
            className={`order-1 flex flex-1 flex-col items-center justify-center text-center lg:order-none lg:items-stretch lg:px-4 xl:px-8 ${isArabic ? 'lg:text-right' : 'lg:text-left'}`}
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.35em] text-[#D9A23A]">
              {content.about.label}
            </p>
            <h2 className={`mb-6 font-serif font-light text-[#1D1D1B] ${isArabic ? 'text-[clamp(1.9rem,2.5vw,2.1rem)] leading-[1.45]' : 'text-[clamp(2.25rem,4vw,3rem)] leading-[1.08]'}`}>
              {content.about.headlineBeforePurpose}{' '}
              <span className="italic text-[#D9A23A]">{content.about.purpose}</span>
              <br />
              {content.about.headlineBeforePassion}{' '}
              <span className="italic text-[#D9A23A]">{content.about.passion}</span>
            </h2>
            <p className="mx-auto mb-3 max-w-[560px] text-sm leading-relaxed text-[#4a4438] lg:mx-0 lg:text-[15px]">
              {content.about.paragraph1}
            </p>
            <p className="mx-auto mb-2 max-w-[560px] text-sm leading-relaxed text-[#4a4438] lg:mx-0 lg:mb-8 lg:text-[15px]">
              {content.about.paragraph2}
            </p>

            <motion.div
              className="hidden w-full border-t border-[#D9A23A]/25 pt-5 lg:block"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <p className={`${isArabic ? 'font-serif text-3xl font-medium' : 'font-signature text-4xl'} mb-1 text-[#1D1D1B]`}>
                {content.about.signatureName}
              </p>
              <p className="text-xs uppercase tracking-widest text-[#7a6f5e]">{content.about.role}</p>
            </motion.div>
          </motion.div>

          <motion.div
            className="order-3 w-full border-t border-[#D9A23A]/25 pt-5 text-center lg:hidden"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <p className={`${isArabic ? 'font-serif text-3xl font-medium' : 'font-signature text-4xl'} mb-1 text-[#1D1D1B]`}>
              {content.about.signatureName}
            </p>
            <p className="text-xs uppercase tracking-widest text-[#7a6f5e]">{content.about.role}</p>
          </motion.div>

          <motion.div
            dir={isArabic ? 'rtl' : 'ltr'}
            className={`order-4 mx-auto flex w-full max-w-[22rem] flex-shrink-0 flex-col justify-center gap-4 text-start lg:order-none lg:mx-0 lg:w-[22%] lg:max-w-none ${isArabic ? 'lg:border-r lg:border-[#D9A23A]/20 lg:pr-8' : 'lg:border-l lg:border-[#D9A23A]/20 lg:pl-8'}`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {content.about.contact.map(({ label, value }, index) => {
              const Icon = contactIcons[index]
              return (
                <motion.div
                  key={label}
                  className="grid min-h-12 w-full grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3"
                  variants={fadeUp}
                >
                  <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#D9A23A]/25 bg-[#D9A23A]/15">
                    <Icon size={16} className="text-[#D9A23A]" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p className="mb-0.5 text-[10px] uppercase tracking-widest text-[#7a6f5e]">{label}</p>
                    {contactLinks[index] ? (
                      <a
                        href={contactLinks[index] ?? undefined}
                        dir="ltr"
                        style={{ unicodeBidi: 'isolate', textAlign: isArabic ? 'right' : 'left' }}
                        className="whitespace-pre-line text-sm leading-snug text-[#1D1D1B] transition-colors duration-200 hover:text-[#D9A23A]"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="whitespace-pre-line text-sm leading-snug text-[#1D1D1B]">{value}</p>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
