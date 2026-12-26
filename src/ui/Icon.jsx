// Outline icons in the style the design system names (Lucide, 24px grid, 1.75 stroke, round caps).
const P = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  'user-check': '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 11l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/>',
  'wifi-off': '<path d="m2 2 20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.8M19 13a10 10 0 0 0-2.6-1.8M12 20h.01"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  alert: '<path d="M12 3 2 21h20zM12 10v4M12 17h.01"/>',
  'x-circle': '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  // the ecosystem home's (the product cards' own set)
  fork: '<path d="M7 3v7a3 3 0 0 1-6 0V3M4 3v18M19 21V3c-3 1-4 5-4 9h4"/>',
  bike: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8M9 6h3"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
  door: '<path d="M6 21V3h12v18M3 21h18M14 12h.01"/>',
  snow: '<path d="M12 2v20M4 7l16 10M20 7 4 17"/>',
  drop: '<path d="M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/>',
  lift: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M7 13l1.500-2L10 13M14 11l1.500 2L17 11"/>',
  fire: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 4-4z"/>',
  screen: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  trend: '<path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/>',
  doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M10 20v-5h4v5"/>',
  bill: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l1-1"/>',
  api: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  wifi: '<path d="M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01M2 8.5a15 15 0 0 1 20 0"/>',
}

export const iconPaths = P

export default function Icon({ n, size }) {
  return (
    <svg className={'q-i' + (size ? ' q-i--' + size : '')} viewBox="0 0 24 24" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: P[n] || '' }} />
  )
}

const TONE = {
  Available: ['success', 'check-circle'], Charging: ['info', 'bolt'], Occupied: ['neutral', 'plug'],
  Waiting: ['warning', 'clock'], Assigned: ['assigned', 'user-check'], Completed: ['success', 'check'],
  Offline: ['neutral', 'wifi-off'], Maintenance: ['warning', 'wrench'], Failed: ['danger', 'alert'],
  Cancelled: ['neutral', 'x-circle'], 'At charger': ['primary', 'plug'], Notified: ['info', 'bell'],
}

// A status is never colour alone: every badge carries its icon and its word.
export function Badge({ children }) {
  const [tone, icon] = TONE[children] || ['neutral', 'clock']
  return <span className="q-bd" data-tone={tone}><Icon n={icon} />{children}</span>
}
