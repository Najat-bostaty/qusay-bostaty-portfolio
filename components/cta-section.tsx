'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeUp, fadeLeft, fadeRight, viewportOptions } from '@/lib/animations'
import { useLanguage } from '@/components/language-provider'

const whatsappHref = 'https://wa.me/963964575610'

export default function CTASection() {
  const { content } = useLanguage()

  return (
    <section id="contact" className="bg-[#F1E8D8] px-4 py-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="relative min-h-[300px] overflow-hidden arch-lines">
          <div className="pointer-events-none absolute right-[-60px] top-1/2 hidden h-[240px] w-[240px] -translate-y-1/2 rounded-full bg-[#D9A23A]/14 lg:block" />
          <div className="pointer-events-none absolute right-[6%] top-1/2 hidden h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-[#D9A23A]/18 lg:block" />

          <motion.div
            className="relative z-10 hidden h-full lg:flex"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <motion.div
              className="relative flex w-[30%] items-end"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <div className="relative h-[240px] w-full max-w-[360px] opacity-95">
                <Image
                  src="/contact_image.svg"
                  alt={content.cta.imageAlt}
                  fill
                  className="object-contain object-left-bottom"
                  sizes="360px"
                />
              </div>
            </motion.div>

            <motion.div
              className="flex flex-1 flex-col justify-center px-8 py-14 text-center"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-[#1D1D1B]/45">{content.cta.label}</p>
              <h2 className="mb-4 font-serif text-5xl font-light leading-tight text-[#1D1D1B] xl:text-6xl">
                {content.cta.heading}{' '}
                <span className="italic text-[#D9A23A]">{content.cta.accent}</span>
              </h2>
              <p className="mx-auto mb-8 max-w-[430px] text-sm leading-relaxed text-[#1D1D1B]/60 lg:text-[15px]">
                {content.cta.text}
              </p>
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mx-auto flex items-center gap-2 rounded bg-[#D9A23A] px-7 py-3.5 text-sm font-semibold text-[#1D1D1B] transition-colors duration-200 hover:bg-[#E8B84B]"
                whileHover={{ y: -2, boxShadow: '0 8px 28px rgba(217,162,58,0.3)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {content.cta.button} <ArrowRight size={15} strokeWidth={2.5} />
              </motion.a>
            </motion.div>

            <motion.div
              className="relative hidden w-[30%] overflow-hidden lg:block"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              
            </motion.div>
          </motion.div>

          <div className="relative z-10 flex flex-col items-center px-6 py-12 text-center lg:hidden">
            <motion.div
              className="relative mb-6 h-[170px] w-full max-w-[320px]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <Image
                src="/contact_image.svg"
                alt={content.cta.imageAlt}
                fill
                className="object-contain object-center"
                sizes="320px"
              />
            </motion.div>
            <motion.p
              className="mb-3 text-[10px] uppercase tracking-[0.4em] text-[#1D1D1B]/45"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.cta.label}
            </motion.p>
            <motion.h2
              className="mb-4 font-serif text-4xl font-light leading-tight text-[#1D1D1B]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.cta.heading} <span className="italic text-[#D9A23A]">{content.cta.accent}</span>
            </motion.h2>
            <motion.p
              className="mb-7 max-w-[360px] text-sm leading-relaxed text-[#1D1D1B]/60"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.cta.text}
            </motion.p>
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded bg-[#D9A23A] px-6 py-3 text-sm font-semibold text-[#1D1D1B]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {content.cta.button} <ArrowRight size={15} strokeWidth={2.5} />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
