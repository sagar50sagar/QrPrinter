import { brand } from '@/config/brand.js'

/**
 * The QT Tech Solutions monogram (public/qt-mark.png) next to the product name
 * read from src/config/brand.js. The mark is supplied on a white plate, so it
 * reads the same on the light header and the navy footer band.
 */
export default function Logo({ href = '/', onNavy = false, className = '' }) {
  return (
    <a
      href={href}
      aria-label={`${brand.name} — home`}
      className={`group inline-flex items-center gap-2.5 rounded-field focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
    >
      <img
        src="/qt-mark.png"
        alt=""
        width="30"
        height="30"
        className="rounded-[7px] transition-transform duration-200 motion-safe:group-hover:-translate-y-px"
      />
      <span
        className={`text-[1.0625rem] font-bold tracking-[-0.01em] ${
          onNavy ? 'text-band-ink' : 'text-ink'
        }`}
      >
        {brand.name}
      </span>
    </a>
  )
}
