import type { ReactNode } from 'react'

/** Pictogrammes des services SIPPEC, au trait, 24 × 24 */
export default function IconeService({ id, className = 'size-6' }: { id: string; className?: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  let c: ReactNode
  switch (id) {
    case 'trouver':
      c = (
        <>
          <circle cx="12" cy="12" r="8.5" {...p} />
          <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" {...p} />
        </>
      )
      break
    case 'calculette':
      c = (
        <>
          <rect x="5" y="3" width="14" height="18" rx="3" {...p} />
          <path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" {...p} strokeWidth={2} />
        </>
      )
      break
    case 'simulateur':
      c = (
        <>
          <path d="M4 18.5 13.5 4.6a1.6 1.6 0 0 1 2.3-.4l3 2.1a1.6 1.6 0 0 1 .4 2.3L9.8 22" {...p} />
          <path d="M4 18.5 9.8 22M7 14.2l5.8 4M10 9.8l5.8 4.1" {...p} />
        </>
      )
      break
    case 'configurateur':
      c = (
        <>
          <ellipse cx="7" cy="12" rx="3" ry="6" {...p} />
          <ellipse cx="7" cy="12" rx="1.3" ry="3" {...p} />
          <path d="M7 6h11a3 6 0 0 1 0 12H7" {...p} />
        </>
      )
      break
    case 'documents':
      c = (
        <>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" {...p} />
          <path d="M14 3v5h5M12 11v6M9.5 14.5 12 17l2.5-2.5" {...p} />
        </>
      )
      break
    case 'academie':
      c = (
        <>
          <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Z" {...p} />
          <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.5 9v5" {...p} />
        </>
      )
      break
    case 'garanties':
      c = (
        <>
          <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6L12 3Z" {...p} />
          <path d="m8.8 12 2.2 2.2 4.2-4.4" {...p} />
        </>
      )
      break
    case 'assistant':
      c = (
        <>
          <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" {...p} />
          <path d="M8 11h.01M12 11h.01M16 11h.01" {...p} strokeWidth={2.2} />
        </>
      )
      break
    case 'whatsapp':
      c = (
        <path
          fill="currentColor"
          d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.8 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.3Z"
        />
      )
      break
    case 'commercial':
      c = (
        <>
          <circle cx="12" cy="12" r="8.5" {...p} />
          <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5Z" {...p} />
        </>
      )
      break
    case 'carrieres':
      c = (
        <>
          <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" {...p} />
          <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17M11 12.5v1.5h2v-1.5" {...p} />
        </>
      )
      break
    case 'contact':
      c = <path d="M6.6 3.5h2.6l1.5 4-2 1.3a10.5 10.5 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" {...p} />
      break
    default:
      c = <circle cx="12" cy="12" r="8" {...p} />
  }
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} aria-hidden="true">
      {c}
    </svg>
  )
}
