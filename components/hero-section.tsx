'use client'

import Image from 'next/image'
import { ArrowRight, Building2, Heart, Trophy, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  scaleIn,
  staggerContainer,
  viewportOptions,
} from '@/lib/animations'
import { useLanguage } from '@/components/language-provider'

const statsIcons = [Building2, Heart, Trophy, Star]

export default function HeroSection() {
  const { language, content } = useLanguage()
  const isArabic = language === 'ar'

  return (
    <section id="home" className="w-full px-0 pb-0 pt-0 sm:px-4 sm:pb-4 sm:pt-2 lg:px-0 lg:pb-0 lg:pt-0">
      <div className="mx-auto h-full w-full max-w-none lg:max-w-[1600px]">
        <div className="relative min-h-[100svh] overflow-hidden rounded-none border border-white/10 bg-[#20201E] arch-lines sm:min-h-[100svh] sm:rounded-3xl lg:h-[calc(100svh-4rem)] lg:min-h-0 lg:rounded-[2rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(217,162,58,0.12),transparent_30%),linear-gradient(135deg,#242421_0%,#1D1D1B_52%,#171715_100%)]" />

          <motion.div
            className="pointer-events-none absolute right-[-100px] top-[-70px] h-[360px] w-[360px] rounded-full border border-white/6"
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          />
          <motion.div
            className="pointer-events-none absolute right-[8%] top-[15%] h-[220px] w-[220px] rounded-full bg-[#D9A23A]/12 blur-[2px]"
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            transition={{ delay: 0.15 }}
          />

          <div dir={isArabic ? 'rtl' : 'ltr'} className="relative z-10 flex flex-col px-4 pb-8 text-center sm:px-8 sm:pb-12 lg:hidden">
            <div className="order-2 flex flex-col items-center justify-center py-10 sm:py-12">
            <motion.p
              className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#D9A23A]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.hero.label}
            </motion.p>

            <motion.h1
              className={`mb-5 font-serif text-[clamp(2.25rem,10vw,3rem)] font-light text-white ${isArabic ? 'leading-[1.35]' : 'leading-[1.02]'}`}
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.hero.line1}
              <br />
              {content.hero.line2}
              <br />
              <span className="font-normal italic text-[#D9A23A]">{content.hero.accent}</span>
            </motion.h1>

            <motion.p
              className="mx-auto mb-6 max-w-[410px] text-sm leading-relaxed text-white/60"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              transition={{ delay: 0.12 }}
            >
              {content.hero.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center justify-center gap-3"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              transition={{ delay: 0.18 }}
            >
              <a
                href="#projects"
                className="flex items-center gap-2 rounded-sm bg-[#D9A23A] px-5 py-3 text-sm font-semibold text-[#1D1D1B] transition-colors duration-200 hover:bg-[#E8B84B]"
              >
                {content.hero.primaryButton} <ArrowRight className={isArabic ? 'rotate-180' : ''} size={15} strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-medium text-white/80 transition-all duration-200 hover:border-[#D9A23A]/60 hover:text-white"
              >
                {content.hero.secondaryButton} <ArrowRight className={isArabic ? 'rotate-180' : ''} size={15} strokeWidth={2} />
              </a>
            </motion.div>
            </div>

            <motion.div
              className="relative order-1 flex h-[calc(100svh-65px)] min-h-[560px] w-full items-center justify-center border-b border-white/[0.08]"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              transition={{ delay: 0.22 }}
            >
              <div className="relative h-[min(112vw,430px)] min-h-[340px] w-full max-w-[380px]">
              <div className="pointer-events-none absolute inset-0">
                <Image
                  src="/hero-arch-accent.svg"
                  alt="Decorative architectural background"
                  fill
                  className="origin-bottom translate-y-12 scale-[1.5] object-contain object-bottom opacity-75"
                  sizes="(max-width: 640px) 100vw, 380px"
                />
              </div>
              <div className="pointer-events-none absolute right-[10%] top-[18%] h-[160px] w-[160px] rounded-full bg-[#D9A23A]/18" />
              <Image
                src="/qusay-portrait.png"
                alt={content.hero.portraitAlt}
                fill
                className="origin-bottom scale-[1.03] object-contain object-bottom"
                priority
                sizes="(max-width: 640px) 100vw, 380px"
              />
              </div>
            </motion.div>

            <motion.div
              className="order-3 grid grid-cols-2 gap-3 sm:grid-cols-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.hero.stats.map((label, index) => {
                const Icon = statsIcons[index]
                return (
                  <motion.div
                    key={label}
                    variants={fadeUp}
                    className="rounded-xl border border-white/10 bg-white/5 p-3 text-center transition-colors duration-200 hover:border-[#D9A23A]/30"
                  >
                    <Icon size={18} className="mx-auto mb-2 text-[#D9A23A]" strokeWidth={1.5} />
                    <span className="mb-1 block font-serif text-xl font-medium leading-none text-white">
                      <span dir={isArabic && index === 1 ? 'rtl' : 'ltr'} style={{ unicodeBidi: 'isolate' }}>{content.hero.statValues[index]}</span>
                    </span>
                    <span className="text-[10px] leading-tight tracking-wide text-white/40">{label}</span>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          <div dir={isArabic ? 'rtl' : 'ltr'} className="relative z-10 hidden h-full w-full lg:grid lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center">
            <div className="flex h-full w-full items-center justify-center px-10 py-10 lg:px-12 lg:py-12 xl:px-16 xl:py-16">
              <div className="mx-auto w-full max-w-[540px]">
              <motion.p
                className="mb-4 text-[10px] font-medium uppercase tracking-[0.35em] text-[#D9A23A]"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
              >
                {content.hero.label}
              </motion.p>

              <motion.h1
                className={`mb-4 max-w-[620px] font-serif font-light text-white ${isArabic ? 'text-[clamp(2.75rem,3.5vw,3.4rem)] leading-[1.35] text-right' : 'text-[clamp(3rem,4.2vw,4.2rem)] leading-[1.01] text-left'}`}
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
              >
                {content.hero.line1}
                <br />
                {content.hero.line2}
                <br />
                <span className="font-normal italic text-[#D9A23A]">{content.hero.accent}</span>
              </motion.h1>

              <motion.p
                className="mb-6 max-w-[390px] text-[15px] leading-relaxed text-white/65"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                transition={{ delay: 0.12 }}
              >
                {content.hero.subtitle}
              </motion.p>

              <motion.div
                className="mb-8 flex items-center gap-4"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                transition={{ delay: 0.18 }}
              >
                <a
                  href="#projects"
                  className="flex items-center gap-2 rounded-sm bg-[#D9A23A] px-6 py-3.5 text-sm font-semibold text-[#1D1D1B] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_10px_30px_rgba(217,162,58,0.18)] transition-all duration-200 hover:bg-[#E8B84B]"
                >
                  {content.hero.primaryButton} <ArrowRight className={isArabic ? 'rotate-180' : ''} size={16} strokeWidth={2.5} />
                </a>
                <a
                  href="#contact"
                  className="flex items-center gap-2 rounded-sm border border-white/25 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white/80 backdrop-blur-[2px] transition-all duration-200 hover:border-[#D9A23A]/60 hover:bg-white/[0.06] hover:text-white"
                >
                  {content.hero.secondaryButton} <ArrowRight className={isArabic ? 'rotate-180' : ''} size={16} strokeWidth={2} />
                </a>
              </motion.div>

                <motion.div
                  className="grid grid-cols-4 gap-3 xl:gap-4"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOptions}
                >
                  {content.hero.stats.map((label, index) => {
                    const Icon = statsIcons[index]
                    return (
                      <motion.div
                        key={label}
                        variants={fadeUp}
                        className="rounded-xl border border-white/10 bg-white/[0.045] p-3 text-center backdrop-blur-[2px] transition-all duration-300 hover:border-[#D9A23A]/35 hover:bg-white/[0.065] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
                      >
                        <Icon size={19} className="mx-auto mb-2 text-[#D9A23A]" strokeWidth={1.5} />
                        <span className="mb-1 block font-serif text-[1.45rem] font-medium leading-none text-white">
                          <span dir={isArabic && index === 1 ? 'rtl' : 'ltr'} style={{ unicodeBidi: 'isolate' }}>{content.hero.statValues[index]}</span>
                        </span>
                        <span className="text-[11px] leading-tight tracking-wide text-white/42">{label}</span>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </div>
            </div>

            <motion.div
              className="relative flex h-full w-full items-center justify-center overflow-hidden pr-4 lg:pr-6 xl:pr-8"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              transition={{ delay: 0.15 }}
            >
              <div className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-[760px]">
                <Image
                  src="/hero-arch-accent.svg"
                  alt="Architectural accent backdrop"
                  fill
                  className="origin-right-bottom scale-[1.08] object-contain object-right-bottom opacity-80 xl:scale-[1.1]"
                  sizes="760px"
                  priority
                />
              </div>
              <div className="pointer-events-none absolute bottom-[6%] right-[7%] h-[210px] w-[210px] rounded-full bg-[#D9A23A]/22" />
              <div className="pointer-events-none absolute bottom-[15%] right-[20%] h-[270px] w-[270px] rounded-full border border-[#D9A23A]/15" />
              <div className="relative flex h-[min(74svh,590px)] w-full max-w-[460px] items-center justify-center md:max-w-[490px] xl:h-[min(78svh,640px)] xl:max-w-[520px] 2xl:max-w-[560px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-[90%] w-[90%] rounded-full border border-white/5" />
                </div>
                <div className="relative h-full w-full max-w-[340px] md:max-w-[360px] xl:max-w-[380px]">
                  <Image
                    src="/qusay-portrait.png"
                    alt={content.hero.portraitAlt}
                    fill
                    className="translate-x-3 object-contain object-bottom xl:translate-x-9"
                    priority
                    sizes="(max-width: 1280px) 42vw, 360px"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
