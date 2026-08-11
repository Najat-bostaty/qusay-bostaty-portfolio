'use client'

import { motion } from 'framer-motion'
import {
  fadeUp,
  staggerContainer,
  timelineItem,
  timelineItemRight,
  viewportOptions,
} from '@/lib/animations'
import { useLanguage } from '@/components/language-provider'

interface TimelineEntry {
  period: string
  title: string
  company?: string
  institution?: string
  desc: string
}

function TimelineItem({
  entry,
  isLast,
  side,
}: {
  entry: TimelineEntry
  isLast: boolean
  side: 'left' | 'right'
}) {
  return (
    <motion.div
      className="flex gap-4 [perspective:1200px]"
      variants={side === 'left' ? timelineItem : timelineItemRight}
    >
      <div className="flex flex-col items-center">
        <motion.div
          className="w-3 h-3 rounded-full bg-[#D9A23A] border-2 border-[#D9A23A]/40 flex-shrink-0 mt-1"
          variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { duration: 0.65, ease: 'backOut' } } }}
        />
        {!isLast && (
          <motion.div
            className="w-px flex-1 bg-[#D9A23A]/20 mt-1 min-h-[40px]"
            variants={{ hidden: { scaleY: 0, originY: 0 }, visible: { scaleY: 1, transition: { duration: 0.8, ease: 'easeOut', delay: 0.18 } } }}
          />
        )}
      </div>
      <motion.div
        className="mb-5 flex-1 rounded-2xl border border-[#D9A23A]/20 bg-white/[0.035] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-colors duration-300 hover:border-[#D9A23A]/45 hover:bg-white/[0.055]"
        initial={{ opacity: 0, rotateY: side === 'left' ? -78 : 78, scale: 0.94 }}
        whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3, margin: '-7% 0px -7% 0px' }}
        whileHover={{ y: -3 }}
        transition={{
          rotateY: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.7 },
          scale: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
          y: { type: 'spring', stiffness: 280, damping: 22 },
        }}
        style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
      >
        <span className="text-[#D9A23A] text-[10px] tracking-widest uppercase font-sans block mb-1">
          {entry.period}
        </span>
        <h4 className="font-serif text-[#F1E8D8] text-base font-medium mb-0.5">{entry.title}</h4>
        <p className="text-white/60 text-xs font-sans mb-1">
          {entry.company ?? entry.institution}
        </p>
        <p className="text-white/45 text-xs font-sans leading-relaxed">{entry.desc}</p>
      </motion.div>
    </motion.div>
  )
}

export default function ExperienceSection() {
  const { content } = useLanguage()
  const experience = content.resume.experience
  const education = content.resume.education

  return (
    <section id="resume" className="bg-[#1D1D1B] px-4 py-16">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Experience */}
          <div className="w-full max-w-[460px] mx-auto">
            <motion.div
              className="flex items-center gap-3 mb-8"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <div className="w-3 h-3 bg-[#D9A23A] rounded-sm" />
              <span className="text-[#F1E8D8] text-xs tracking-[0.35em] uppercase font-sans font-semibold">
                {content.resume.experienceLabel}
              </span>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {experience.map((item, i) => (
                <TimelineItem
                  key={item.title}
                  entry={item}
                  isLast={i === experience.length - 1}
                  side="left"
                />
              ))}
            </motion.div>
          </div>

          {/* Education */}
          <div className="w-full max-w-[460px] mx-auto">
            <motion.div
              className="flex items-center gap-3 mb-8"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <div className="w-3 h-3 bg-[#D9A23A] rounded-sm" />
              <span className="text-[#F1E8D8] text-xs tracking-[0.35em] uppercase font-sans font-semibold">
                {content.resume.educationLabel}
              </span>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {education.map((item, i) => (
                <TimelineItem
                  key={item.title}
                  entry={item}
                  isLast={i === education.length - 1}
                  side="right"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
