'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { ProjectImage } from '@/lib/projects-data'
import { useLanguage } from '@/components/language-provider'

interface ProjectLightboxProps {
  images: ProjectImage[]
  initialIndex: number
  onClose: () => void
}

function isDrawingType(type: ProjectImage['type']) {
  return type === 'plan' || type === 'section' || type === 'elevation' || type === 'drawing'
}

export default function ProjectLightbox({ images, initialIndex, onClose }: ProjectLightboxProps) {
  const { content } = useLanguage()
  const [index, setIndex] = useState(initialIndex)
  const [scale, setScale] = useState(1)
  const [direction, setDirection] = useState(0)

  const active = images[index]
  const drawing = isDrawingType(active.type)

  const goTo = useCallback(
    (nextIndex: number) => {
      const clamped = (nextIndex + images.length) % images.length
      setDirection(clamped > index ? 1 : -1)
      setIndex(clamped)
      setScale(1)
    },
    [index, images.length]
  )

  const prev = useCallback(() => goTo(index - 1), [goTo, index])
  const next = useCallback(() => goTo(index + 1), [goTo, index])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [index, next, onClose, prev])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const variants: Variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80, transition: { duration: 0.25, ease: 'easeIn' as const } }),
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black/96 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/8 flex-shrink-0">
        <div className="flex items-center gap-4">
          <span className="text-white/40 text-xs font-sans tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
          <span className="text-white/70 text-sm font-serif">{active.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.5, s - 0.25))}
            aria-label={content.projectDetail.zoomOut}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all duration-200"
          >
            <ZoomOut size={15} />
          </button>
          <span className="text-white/30 text-xs font-sans w-10 text-center tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(4, s + 0.25))}
            aria-label={content.projectDetail.zoomIn}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all duration-200"
          >
            <ZoomIn size={15} />
          </button>
          <div className="w-px h-5 bg-white/10 mx-1" />
          <button
            type="button"
            onClick={onClose}
            aria-label={content.projectDetail.close}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-[#D9A23A]/50 transition-all duration-200"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Image area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex items-center justify-center"
            style={{ cursor: scale > 1 ? 'grab' : 'default' }}
          >
            <div
              className={`relative transition-transform duration-200 ${drawing ? 'bg-[#F1E8D8] rounded-xl' : ''}`}
              style={{
                transform: `scale(${scale})`,
                width: drawing ? '80vw' : '90vw',
                height: drawing ? '72vh' : '80vh',
                maxWidth: drawing ? '1200px' : '1600px',
              }}
            >
              <Image
                src={active.src}
                alt={active.title}
                fill
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className={drawing ? 'object-contain p-8' : 'object-contain'}
                sizes="100vw"
                priority
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Prev arrow */}
        <button
          type="button"
          onClick={prev}
          aria-label={content.projectDetail.previous}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-[#D9A23A]/50 hover:bg-[#D9A23A]/10 transition-all duration-200 z-10"
        >
          <ChevronLeft size={22} strokeWidth={1.5} />
        </button>

        {/* Next arrow */}
        <button
          type="button"
          onClick={next}
          aria-label={content.projectDetail.next}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-[#D9A23A]/50 hover:bg-[#D9A23A]/10 transition-all duration-200 z-10"
        >
          <ChevronRight size={22} strokeWidth={1.5} />
        </button>
      </div>

      {/* Bottom description */}
      <div className="px-6 py-4 border-t border-white/8 flex-shrink-0">
        <p className="text-white/40 text-xs font-sans leading-relaxed max-w-[600px] mx-auto text-center">
          {active.description}
        </p>
      </div>
    </motion.div>
  )
}
