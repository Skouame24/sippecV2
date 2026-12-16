'use client'

import { useRef, useState } from 'react'

/** Vidéo à la demande : affiche + bouton de lecture ; rien n'est téléchargé avant le clic. Le parent fixe le format (aspect-video…). */
export default function VideoLecteur({ src, poster, titre, lire }: { src: string; poster: string; titre: string; lire: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [lance, setLance] = useState(false)

  return (
    <div className="group relative size-full">
      <video
        ref={ref}
        src={lance ? src : undefined}
        poster={poster}
        controls={lance}
        preload="none"
        playsInline
        aria-label={titre}
        className="size-full object-cover"
      />
      {!lance && (
        <button
          type="button"
          onClick={() => {
            setLance(true)
            requestAnimationFrame(() => ref.current?.play().catch(() => {}))
          }}
          className="absolute inset-0 flex items-start justify-start p-4 sm:p-6 text-left cursor-pointer"
        >
          <span className="sr-only">
            {lire} : {titre}
          </span>
          <span aria-hidden="true" className="btn group-hover:bg-orange-survol">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M7 4.5v15a.8.8 0 0 0 1.2.7l12.2-7.5a.8.8 0 0 0 0-1.4L8.2 3.8A.8.8 0 0 0 7 4.5Z" fill="currentColor" />
            </svg>
            {lire}
          </span>
        </button>
      )}
    </div>
  )
}
