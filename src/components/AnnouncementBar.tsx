import { CalendarCheck, Gift, GraduationCap, Tag, type LucideIcon } from 'lucide-react'
import { GIFT_CARD_URL, isBlackFridayRunning, isHolidayGiftCardsRunning } from '@/data/promos'

interface Announcement {
  icon: LucideIcon
  text: string
  link?: { label: string; href: string }
}

const MESSAGES: Announcement[] = [
  ...(isHolidayGiftCardsRunning()
    ? [{
        icon: Gift,
        text: 'MJP Beauty gift cards are here for the holidays.',
        link: { label: 'Buy one', href: GIFT_CARD_URL },
      }]
    : []),
  ...(isBlackFridayRunning()
    ? [{ icon: Tag, text: 'Black Friday: 15% off all online brow courses, Nov 19 to 25' }]
    : []),
  { icon: GraduationCap, text: 'In-person brow training is now open for February to March 2027' },
  { icon: CalendarCheck, text: 'Now booking appointments for December' },
]

const REPEATS_PER_HALF = 3

function Message({ icon: Icon, text, link }: Announcement) {
  return (
    <span className="flex items-center gap-3 px-8 whitespace-nowrap">
      <Icon size={13} className="shrink-0 text-white/70" aria-hidden="true" />
      <span className="text-[0.72rem] sm:text-[0.78rem] tracking-[0.12em] text-white/90 font-light">
        {text}
        {link && (
          <>
            {' '}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="underline underline-offset-[3px] hover:text-white"
            >
              {link.label}
            </a>
          </>
        )}
      </span>
    </span>
  )
}

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar relative bg-brand overflow-hidden py-2">
      <p className="sr-only">{MESSAGES.filter((m) => !m.link).map((m) => `${m.text}.`).join(' ')}</p>
      {MESSAGES.map(({ text, link }) => link && (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only focus:not-sr-only focus:absolute focus:inset-0 focus:z-10 focus:flex focus:items-center focus:justify-center focus:bg-brand focus:text-[0.78rem] focus:text-white focus:underline"
        >
          {text} {link.label}
        </a>
      ))}

      <div className="announcement-track flex w-max" aria-hidden="true">
        {Array.from({ length: 2 }).map((_, half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: REPEATS_PER_HALF }).flatMap((_, r) =>
              MESSAGES.map((m, i) => <Message key={`${r}-${i}`} {...m} />),
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
