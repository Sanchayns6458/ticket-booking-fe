const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function formatMoney(cents: number) {
  return money.format(cents / 100)
}

// Dates come from the API in UTC. These show them in the viewer's own time zone.

export function formatEventDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export function formatDateBadge(iso: string) {
  const date = new Date(iso)
  return {
    month: date.toLocaleDateString(undefined, { month: 'short' }).toUpperCase(),
    day: String(date.getDate()).padStart(2, '0'),
  }
}

export function timeZoneLabel() {
  const parts = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' }).formatToParts(new Date())
  return parts.find((part) => part.type === 'timeZoneName')?.value ?? ''
}

const tierLabels: Record<string, string> = {
  VIP: 'VIP',
  FRONT_ROW: 'Front Row',
  GA: 'General Admission',
}

export function tierLabel(name: string) {
  return tierLabels[name] ?? name
}

// Keeps the tiers in the same order everywhere: VIP, Front Row, GA.
export const tierOrder = ['VIP', 'FRONT_ROW', 'GA']
