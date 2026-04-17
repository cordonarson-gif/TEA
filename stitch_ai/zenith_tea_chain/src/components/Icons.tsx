import type { ReactNode } from 'react'

type IconName =
  | 'alert'
  | 'award'
  | 'chart'
  | 'check'
  | 'cube'
  | 'globe'
  | 'leaf'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'phone'
  | 'play'
  | 'route'
  | 'sensor'
  | 'shield'
  | 'spark'
  | 'team'
  | 'timer'
  | 'trend'

type IconProps = {
  name: IconName
  className?: string
}

const paths: Record<IconName, ReactNode> = {
  alert: (
    <>
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
      <path d="M10.3 3.6 2.9 16.1a1.5 1.5 0 0 0 1.3 2.3h15.6a1.5 1.5 0 0 0 1.3-2.3L13.7 3.6a1.9 1.9 0 0 0-3.4 0Z" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="m8.5 12.5-1 7 4.5-2.4 4.5 2.4-1-7" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19h16" />
      <path d="M7 15V9" />
      <path d="M12 15V5" />
      <path d="M17 15v-3" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4.2 4.2L19 6.5" />
    </>
  ),
  cube: (
    <>
      <path d="m12 3 7 4v10l-7 4-7-4V7l7-4Z" />
      <path d="m12 3 7 4-7 4-7-4" />
      <path d="M12 11v10" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 1 0 18" />
      <path d="M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 20c6.5-1 11-5.5 12.2-13.6.2-1.1-.8-2.1-1.9-1.9C7.2 5.7 2.7 10.2 2 16.7c-.2 1.8 1.3 3.5 3 3.3Z" />
      <path d="M7 17c3-3.2 6-5.6 10-8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  phone: (
    <>
      <path d="M7.5 4.5h3l1 4-2 1.5a15.4 15.4 0 0 0 4.5 4.5l1.5-2 4 1v3a2 2 0 0 1-2.2 2A15.9 15.9 0 0 1 5.5 6.7a2 2 0 0 1 2-2.2Z" />
    </>
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 6 4-6 4V8Z" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h3a4 4 0 0 0 4-4V9a3 3 0 0 1 3-3h0" />
    </>
  ),
  sensor: (
    <>
      <path d="M12 7a5 5 0 0 1 5 5" />
      <path d="M12 3a9 9 0 0 1 9 9" />
      <path d="M12 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
      <path d="M7 12a5 5 0 0 1 5-5" />
      <path d="M3 12a9 9 0 0 1 9-9" />
      <path d="M5 21h14" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3 7 3v5c0 4.6-3 7.8-7 10-4-2.2-7-5.4-7-10V6l7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.7-4" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.6 4.5L18 9l-4.4 1.5L12 15l-1.6-4.5L6 9l4.4-1.5L12 3Z" />
      <path d="m5 16 1 2.5L8.5 20 6 21l-1 2.5L4 21l-2.5-1L4 18.5 5 16Z" />
    </>
  ),
  team: (
    <>
      <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M14.5 19a4.5 4.5 0 0 1 6 0" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13V9" />
      <path d="m15 16-3-3" />
      <path d="M9 3h6" />
    </>
  ),
  trend: (
    <>
      <path d="M4 16 9 11l3 3 7-8" />
      <path d="M14 6h5v5" />
    </>
  ),
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}
