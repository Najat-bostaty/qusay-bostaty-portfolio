'use client'

import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { fadeUp, fadeLeft, staggerContainer, viewportOptions } from '@/lib/animations'
import type { Variants } from 'framer-motion'
import { projects } from '@/lib/projects-data'
import { localizeProject } from '@/lib/project-translations'
import { useLanguage } from '@/components/language-provider'


const smallCardVariants: Variants = {
  hidden: (i: number) => ({
    opacity: 0,
    x: i % 2 === 0 ? -28 : 28,
    y: 16,
    filter: 'blur(6px)',
  }),
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  }),
}

function ProjectArrowBtn() {
  return (
    <div className="w-10 h-10 rounded-full border border-[#D9A23A]/60 flex items-center justify-center group-hover:bg-[#D9A23A] group-hover:border-[#D9A23A] transition-all duration-300 flex-shrink-0">
      <ArrowUpRight
        size={16}
        className="text-[#D9A23A] group-hover:text-[#1D1D1B] transition-colors duration-300"
        strokeWidth={2}
      />
    </div>
  )
}

export default function ProjectsSection() {
  const { language, content } = useLanguage()
  const localizedProjects = projects.map((project) => localizeProject(project, language))
  const [featuredProject, ...smallProjects] = localizedProjects

  return (
    <section id="projects" className="bg-[#1D1D1B] px-4 py-16">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#D9A23A] rounded-sm" />
            <span className="text-white text-xs tracking-[0.35em] uppercase font-sans font-medium">
              {content.projects.label}
            </span>
          </div>
          
        </motion.div>

        {/* Grid layout: 1 large + 6 small */}
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Featured (large) card */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="lg:w-[38%] flex-shrink-0"
          >
            <a
              href={`/projects/${featuredProject.slug}`}
              className="group relative h-[480px] rounded-2xl overflow-hidden block cursor-pointer"
              aria-label={`${content.projectDetail.viewImage} ${featuredProject.title}`}
            >
              <Image
                src={featuredProject.coverImage}
                alt={featuredProject.title}
                fill
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className="object-cover object-[50%_55%] group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute top-4 left-4 bg-[#D9A23A] text-[#1D1D1B] text-xs font-bold px-2.5 py-1 rounded font-sans">
                {featuredProject.num}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                <div>
                  <span className="text-[#D9A23A] text-[10px] tracking-widest uppercase font-sans block mb-1">
                    {featuredProject.category}
                  </span>
                  <h3 className="text-white font-serif text-3xl font-medium leading-tight drop-shadow-md">
                    {featuredProject.title}
                  </h3>
                </div>
                <ProjectArrowBtn />
              </div>
            </a>
          </motion.div>

          {/* Small cards grid: 3 cols × 2 rows */}
          <motion.div
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {smallProjects.map((p, index) => (
              <motion.div key={p.num} custom={index} variants={smallCardVariants}>
                <a
                  href={`/projects/${p.slug}`}
                  className="group relative rounded-2xl overflow-hidden block h-[232px] cursor-pointer"
                  aria-label={`${content.projectDetail.viewImage} ${p.title}`}
                >
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 bg-[#D9A23A] text-[#1D1D1B] text-[10px] font-bold px-2 py-0.5 rounded font-sans">
                    {p.num}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                    <div className="flex-1 pr-2">
                      <h4 className="text-white font-serif text-xl font-medium leading-tight mb-2 drop-shadow-md">
                        {p.num === '05'
                          ? language === 'ar'
                            ? 'واجهة مبنى سكني – الزاهرة'
                            : 'Residential Building Façade'
                          : p.title}
                      </h4>
                      <span
                        className={`text-[#D9A23A] text-[10px] tracking-widest uppercase font-sans ${
                          p.num === '05' ? 'block whitespace-nowrap' : ''
                        }`}
                      >
                        {p.category}
                      </span>
                    </div>
                    <ProjectArrowBtn />
                  </div>
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
