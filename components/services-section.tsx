'use client'

import {
  BriefcaseBusiness,
  PenTool,
  Wrench,
  MessagesSquare,
  Lightbulb,
  Eye,
  ScanSearch,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOptions } from '@/lib/animations'
import type { Variants } from 'framer-motion'
import { useLanguage } from '@/components/language-provider'

const serviceIcons = [
  BriefcaseBusiness,
  PenTool,
  Wrench,
  MessagesSquare,
  Lightbulb,
  Eye,
  ScanSearch,
  Users,
]

const cardVariants: Variants = {
  hidden: (i: number) => ({
    opacity: 0,
    x: i % 2 === 0 ? -32 : 32,
    y: 18,
    filter: 'blur(6px)',
  }),
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function ServicesSection() {
  const { content } = useLanguage()

  return (
    <section id="services" className="bg-[#1D1D1B] px-4 py-16">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          className="mb-10 flex items-center gap-3"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="h-3 w-3 rounded-sm bg-[#D9A23A]" />
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-white">
            {content.services.label}
          </span>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {content.services.items.map(({ title, description }, i) => {
            const Icon = serviceIcons[i] ?? Lightbulb
            return (
              <motion.div
                key={title}
                custom={i}
                variants={cardVariants}
                className="group relative min-h-[180px] cursor-default rounded-2xl border border-white/8 bg-[#252523] p-5 hover-gold-lift"
              >
                <div className="pointer-events-none absolute right-4 top-4 h-16 w-16 rounded-full bg-[#D9A23A]/8 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative mb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/8 bg-white/5 transition-colors duration-300 group-hover:border-[#D9A23A]/35">
                    <Icon size={22} className="text-white" strokeWidth={1.2} />
                  </div>
                  <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full border border-[#D9A23A]/50 bg-[#D9A23A]/30" />
                </div>
                <h3 className="mb-2 font-serif text-base font-medium leading-snug text-white">{title}</h3>
                <p className="text-xs leading-relaxed text-white/45">{description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
