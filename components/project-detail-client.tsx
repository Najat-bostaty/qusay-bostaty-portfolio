'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { getProjectBySlug } from '@/lib/projects-data'
import { localizeProject } from '@/lib/project-translations'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProjectCarousel from '@/components/project-carousel'
import { fadeUp, fadeLeft, viewportOptions } from '@/lib/animations'
import { useLanguage } from '@/components/language-provider'
import type { ProjectImage, ProjectSection } from '@/lib/projects-data'

function ProjectGallerySection({
  section,
  images,
  language,
  imageDescriptionLabel,
  sectionNumber,
  eagerFirstImage = false,
}: {
  section: ProjectSection
  images: ProjectImage[]
  language: string
  imageDescriptionLabel: string
  sectionNumber: number
  eagerFirstImage?: boolean
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex] ?? images[0]

  if (!activeImage) return null

  return (
    <section className="px-4 pb-14">
      <div className={`max-w-[1400px] mx-auto ${sectionNumber > 1 ? 'border-t border-white/10 pt-14' : ''}`}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
          <p className="text-[#D9A23A] text-[10px] tracking-[0.35em] uppercase font-sans font-medium mb-3">
            {String(sectionNumber).padStart(2, '0')}
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-white font-light mb-4 text-balance">
            {section.title}
          </h2>
          {section.meta && (
            <p className="text-[#D9A23A] text-xs tracking-wide font-sans mb-4">
              {section.meta}
            </p>
          )}
          <p className="text-white/50 font-sans text-sm leading-relaxed max-w-[850px] mb-8">
            {section.description}
          </p>
          <ProjectCarousel images={images} onImageChange={setActiveIndex} eagerFirst={eagerFirstImage} />
          <div className="border-t border-white/8 pt-8 mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${language}-${section.id}-${activeIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <p className="text-[#D9A23A] text-[10px] tracking-[0.35em] uppercase font-sans font-medium mb-3">
                  {imageDescriptionLabel}
                </p>
                <div className="w-8 h-px bg-[#D9A23A]/50 mb-5" />
                <h3 className="font-serif text-white text-xl font-light">{activeImage.title}</h3>
                {activeImage.description !== activeImage.title && (
                  <p className="text-white/45 font-sans text-sm leading-relaxed max-w-[720px] mt-3">
                    {activeImage.description}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { language, content } = useLanguage()
  const rawProject = getProjectBySlug(slug)
  const project = rawProject ? localizeProject(rawProject, language) : undefined
  const initialImageIndex = project
    ? Math.max(0, project.images.findIndex((image) => image.src === project.coverImage))
    : 0
  const [activeImageIndex, setActiveImageIndex] = useState(initialImageIndex)

  if (!project) {
    return (
      <main className="min-h-screen bg-[#1D1D1B] flex flex-col items-center justify-center">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-24">
          <p className="text-white/40 font-sans text-sm mb-6">{content.projectDetail.notFound}</p>
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-[#D9A23A] hover:text-[#E8B84B] text-sm font-sans transition-colors"
          >
            <ArrowLeft size={14} /> {content.projectDetail.back}
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const activeImage = project.images[activeImageIndex] ?? project.images[0]

  return (
    <main className="min-h-screen bg-[#1D1D1B]">
      <Navbar />

      {/* Title area */}
      <section className="relative px-4 pt-10 pb-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto relative z-10">
          {/* Back link */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-white/40 hover:text-[#D9A23A] text-xs font-sans tracking-wide transition-colors duration-200 mb-8"
            >
              <ArrowLeft size={13} strokeWidth={1.8} />
              {content.projectDetail.back}
            </Link>
          </motion.div>

          <div>
            {/* Left: number + title + meta + desc */}
            <div className="w-full">
              <motion.span
                className="block text-[#D9A23A] font-serif text-6xl font-light leading-none mb-3 opacity-60"
                variants={fadeLeft}
                initial="hidden"
                animate="visible"
              >
                {project.num}
              </motion.span>

              <motion.h1
                className="font-serif text-4xl lg:text-6xl text-white font-light leading-[1.05] mb-5 text-balance"
                variants={fadeLeft}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.05 }}
              >
                {project.title}
              </motion.h1>

              <motion.p
                className="text-[#D9A23A] text-sm font-sans mb-5 flex items-center gap-2 flex-wrap"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
              >
                <span>{project.category}</span>
                <span className="text-white/20">•</span>
                <span className="text-white/50">{project.location}</span>
                <span className="text-white/20">•</span>
                <span className="text-white/50">{project.year}</span>
              </motion.p>

              <motion.p
                className="text-white/50 font-sans text-sm leading-relaxed w-full"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.15 }}
              >
                {project.introduction ?? project.shortDescription}
              </motion.p>
            </div>

          </div>
        </div>
      </section>

      {project.collection && (
        <section className="px-4 pb-12">
          <motion.div
            className="max-w-[1400px] mx-auto border-t border-white/8 pt-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <h2 className="font-serif text-4xl lg:text-6xl text-white font-light mb-5 text-balance">
              {project.collection.title}
            </h2>
            <p className="text-white/50 font-sans text-sm leading-relaxed max-w-[900px]">
              {project.collection.description}
            </p>
          </motion.div>
        </section>
      )}

      {project.sections ? (
        project.sections.map((section, sectionIndex) => (
          <ProjectGallerySection
            key={section.id}
            section={section}
            images={project.images.filter((image) => image.section === section.id)}
            language={language}
            imageDescriptionLabel={content.projectDetail.imageDescription}
            sectionNumber={sectionIndex + 1}
            eagerFirstImage={sectionIndex === 0}
          />
        ))
      ) : (
      <>
      {/* Carousel */}
      <section className="px-4 pb-10">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.25 }}
          >
            <ProjectCarousel
              images={project.images}
              onImageChange={setActiveImageIndex}
              initialIndex={initialImageIndex}
            />
          </motion.div>
        </div>
      </section>
      </>
      )}

      {/* Image description for projects with a single gallery */}
      {!project.sections && (
      <section className="px-4 pb-14">
        <div className="max-w-[1400px] mx-auto">
          <div className="border-t border-white/8 pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${language}-${activeImageIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <p className="text-[#D9A23A] text-[10px] tracking-[0.35em] uppercase font-sans font-medium mb-3">
                  {content.projectDetail.imageDescription}
                </p>
                <div className="w-8 h-px bg-[#D9A23A]/50 mb-5" />
                <h3 className="font-serif text-white text-xl font-light mb-2">
                  {activeImage.title}
                </h3>
                <p className="text-white/45 font-sans text-sm leading-relaxed max-w-[560px]">
                  {activeImage.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
      )}

      {/* Next Project card */}
      {project.nextProject && (
        <section className="px-4 pb-14">
          <div className="max-w-[1400px] mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <a
                href={`/projects/${project.nextProject.slug}`}
                className="group flex items-center gap-6 bg-[#252523] border border-white/8 rounded-2xl p-5 hover:border-[#D9A23A]/30 transition-all duration-300"
              >
                {/* Preview image */}
                <div className="relative w-[160px] h-[100px] rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={project.nextProject.coverImage}
                    alt={project.nextProject.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="160px"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <p className="text-[#D9A23A] text-[10px] tracking-[0.35em] uppercase font-sans mb-1">
                    {content.projectDetail.nextProject}
                  </p>
                  <p className="text-white/30 font-serif text-2xl font-light leading-none mb-1">
                    {project.nextProject.num}
                  </p>
                  <h4 className="font-serif text-white text-xl font-light leading-snug mb-1 text-balance">
                    {project.nextProject.title}
                  </h4>
                  <span className="text-[#D9A23A] text-[10px] tracking-widest uppercase font-sans">
                    {project.nextProject.category}
                  </span>
                </div>

                {/* Arrow */}
                <div className="w-11 h-11 rounded-full border border-[#D9A23A]/40 flex items-center justify-center group-hover:bg-[#D9A23A] group-hover:border-[#D9A23A] transition-all duration-300 flex-shrink-0 mr-2">
                  <ArrowRight
                    size={16}
                    className="text-[#D9A23A] group-hover:text-[#1D1D1B] transition-colors duration-300"
                    strokeWidth={2}
                  />
                </div>
              </a>
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
