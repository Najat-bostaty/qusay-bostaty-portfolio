'use client'

import { motion } from 'framer-motion'
import { staggerContainer, fadeUp, viewportOptions } from '@/lib/animations'
import { useLanguage } from '@/components/language-provider'

const tools = [
  { name: 'Revit', abbr: 'R', color: '#0055A2' },
  { name: 'Rhino', abbr: 'Rh', color: '#8B6D4E' },
  { name: 'Lumion', abbr: 'L', color: '#5E9E5E' },
  { name: '3ds Max', abbr: '3D', color: '#1A6FAD' },
  { name: 'V-Ray', abbr: 'V', color: '#3A6EA5' },
  { name: 'AutoCAD', abbr: 'A', color: '#C1392B' },
  { name: 'Photoshop', abbr: 'Ps', color: '#31A8FF' },
]

export default function ToolsSection() {
  const { content } = useLanguage()

  return (
    <section className="bg-[#F1E8D8] px-4 py-12">
      <div className="max-w-[1400px] mx-auto">
        <motion.h3
          className="text-center text-[#1D1D1B] text-xs tracking-[0.4em] uppercase font-sans font-semibold mb-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {content.tools.label}
        </motion.h3>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {tools.map(({ name, abbr, color }) => (
            <motion.div
              key={name}
              variants={fadeUp}
              className="flex items-center gap-3 bg-white/60 border border-[#D9A23A]/20 rounded-xl px-5 py-3 hover:border-[#D9A23A]/50 hover:bg-white/80 transition-all duration-200 cursor-default"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold font-sans flex-shrink-0"
                style={{ backgroundColor: color }}
              >
                {abbr}
              </div>
              <span className="text-[#1D1D1B] text-sm font-sans font-medium">{name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
