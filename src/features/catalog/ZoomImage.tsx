'use client'

import { useState, type MouseEvent } from 'react'

export interface ZoomImageProps {
  src: string
  alt: string
  /** Magnification applied while hovering. */
  zoom?: number
  className?: string
}

/** Image that magnifies under the cursor (desktop hover); touch devices just see the image. */
export function ZoomImage({ src, alt, zoom = 2.2, className }: ZoomImageProps) {
  const [origin, setOrigin] = useState<string | null>(null)

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  return (
    <div
      data-testid="zoom-image"
      className={`overflow-hidden ${origin ? 'cursor-zoom-in' : ''} ${className ?? ''}`}
      onMouseMove={handleMove}
      onMouseLeave={() => setOrigin(null)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{
          transform: origin ? `scale(${zoom})` : 'scale(1)',
          transformOrigin: origin ?? '50% 50%',
          transition: 'transform 150ms ease-out',
        }}
        className="h-full w-full object-cover"
      />
    </div>
  )
}
