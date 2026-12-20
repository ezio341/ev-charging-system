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
  Waiting: ['warning', 'clock'], Assigned: ['primary', 'user-check'], Completed: ['success', 'check'],
  Offline: ['neutral', 'wifi-off'], Maintenance: ['warning', 'wrench'], Failed: ['danger', 'alert'],
  Cancelled: ['neutral', 'x-circle'], 'At charger': ['primary', 'plug'], Notified: ['info', 'bell'],
}

// A status is never colour alone: every badge carries its icon and its word.
export function Badge({ children }) {
  const [tone, icon] = TONE[children] || ['neutral', 'clock']
  return <span className="q-bd" data-tone={tone}><Icon n={icon} />{children}</span>
}
