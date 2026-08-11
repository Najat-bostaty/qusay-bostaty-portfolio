'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { ProjectImage } from '@/lib/projects-data'
import ProjectLightbox from '@/components/project-lightbox'
import { useLanguage } from '@/components/language-provider'

interface ProjectCarouselProps {
  images: ProjectImage[]
  onImageChange?: (index: number) => void
  initialIndex?: number
  eagerFirst?: boolean
}

function isDrawingType(type: ProjectImage['type']) {
  return type === 'plan' || type === 'section' || type === 'elevation' || type === 'drawing'
}

export default function ProjectCarousel({ images, onImageChange, initialIndex = 0, eagerFirst = true }: ProjectCarouselProps) {
  const { content } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [direction, setDirection] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const goTo = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  const next = () => goTo((activeIndex + 1) % images.length)
  const prev = () => goTo((activeIndex - 1 + images.length) % images.length)

  useEffect(() => {
    onImageChange?.(activeIndex)
  }, [activeIndex, onImageChange])

  const activeImage = images[activeIndex]
  const drawing = isDrawingType(activeImage.type)
  const containActiveImage = drawing || activeImage.fit === 'contain'
  const hasSections = new Set(images.map((image) => image.section).filter(Boolean)).size > 1
  const sectionGroups = Array.from(
    images.reduce((groups, image, index) => {
      const section = image.section ?? ''
      const group = groups.get(section) ?? []
      group.push({ image, index })
      groups.set(section, group)
      return groups
    }, new Map<string, { image: ProjectImage; index: number }[]>())
  )

  const variants: Variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80, scale: 0.98 }),
    center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' as const } },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80, scale: 0.98, transition: { duration: 0.25, ease: 'easeIn' as const } }),
  }

  return (
    <>
      <div className="relative w-full">
        {/* Main image */}
        <div className="relative h-[520px] lg:h-[640px] rounded-3xl overflow-hidden bg-[#252523] border border-white/8">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className={`absolute inset-0 ${drawing ? 'bg-[#F1E8D8] p-6' : ''}`}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className={containActiveImage ? `object-contain ${drawing ? 'p-6' : ''}` : 'object-cover'}
                sizes="(max-width: 768px) 100vw, 90vw"
                loading={eagerFirst && activeIndex === 0 ? 'eager' : 'lazy'}
              />
            </motion.div>
          </AnimatePresence>

          {/* Counter */}
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1 text-white/70 text-xs font-sans tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </div>

          {/* Fullscreen button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={content.projectDetail.fullscreen}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#D9A23A]/50 hover:bg-[#D9A23A]/10 transition-all duration-200"
          >
            <Maximize2 size={15} strokeWidth={1.8} />
          </button>

          {/* Prev arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label={content.projectDetail.previous}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#D9A23A]/50 hover:bg-[#D9A23A]/10 transition-all duration-200"
          >
            <ChevronLeft size={18} strokeWidth={1.8} />
          </button>

          {/* Next arrow */}
          <button
            type="button"
            onClick={next}
            aria-label={content.projectDetail.next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#D9A23A]/50 hover:bg-[#D9A23A]/10 transition-all duration-200"
          >
            <ChevronRight size={18} strokeWidth={1.8} />
          </button>
        </div>

        {/* Thumbnail strip */}
        <div className="relative mt-3">
          {hasSections ? (
            <div className="space-y-5">
              {sectionGroups.map(([section, sectionImages]) => (
                <div key={section}>
                  <h3 className="mb-2.5 font-serif text-lg text-white/80">{section}</h3>
                  <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                    {sectionImages.map(({ image: img, index: i }) => {
                      const isDrawing = isDrawingType(img.type)
                      return (
                        <motion.button
                          key={`${img.src}-${i}`}
                          type="button"
                          onClick={() => goTo(i)}
                          aria-label={`${content.projectDetail.viewImage} ${img.title}`}
                          className={`relative h-[76px] w-[120px] flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                            i === activeIndex
                              ? 'border-[#D9A23A] opacity-100'
                              : 'border-white/10 opacity-50 hover:border-white/30 hover:opacity-75'
                          }`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: i === activeIndex ? 1 : 0.5, y: 0 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <Image
                            src={img.src}
                            alt={img.title}
                            fill
                            onError={(event) => {
                              event.currentTarget.style.display = 'none'
                            }}
                            className={isDrawing ? 'object-contain p-1' : 'object-cover'}
                            style={isDrawing ? { background: '#F1E8D8' } : undefined}
                            sizes="120px"
                            loading="lazy"
                          />
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
              {images.map((img, i) => {
                const isDrawing = isDrawingType(img.type)
                return (
                  <motion.button
                    key={`${img.src}-${i}`}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`${content.projectDetail.viewImage} ${img.title}`}
                    className={`relative flex-shrink-0 w-[120px] h-[76px] rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      i === activeIndex
                        ? 'border-[#D9A23A] opacity-100'
                        : 'border-white/10 opacity-50 hover:opacity-75 hover:border-white/30'
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: i === activeIndex ? 1 : 0.5, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Image
                      src={img.src}
                      alt={img.title}
                      fill
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                      className={isDrawing ? 'object-contain p-1' : 'object-cover'}
                      style={isDrawing ? { background: '#F1E8D8' } : undefined}
                      sizes="120px"
                      loading="lazy"
                    />
                  </motion.button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {lightboxOpen && (
        <ProjectLightbox
          images={images}
          initialIndex={activeIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  )
}
