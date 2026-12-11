import Link from 'next/link'

export default function BrandMark({ light = false }) {
  return (
    <Link
      href="/"
      aria-label="Σύλλογος Κορινθίων Αρίων — αρχική"
      className={`brand ${light ? 'brand-light' : ''}`}
    >
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          <path
            d="M26 7c-7 8 4 10 0 17-3 5-10 3-9 10 1 5 7 6 11 3 5-4 2-9 7-12"
            stroke="#3B7182"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="26" cy="6" r="3" fill="#3B7182" />
        </svg>
      </span>

      <span className="brand-copy">
        <strong>ΜΟΥΣΙΚΟΧΟΡΕΥΤΙΚΟΣ</strong>
        <small>ΣΥΛΛΟΓΟΣ ΚΟΡΙΝΘΙΩΝ ΑΡΙΩΝ</small>
      </span>
    </Link>
  )
}