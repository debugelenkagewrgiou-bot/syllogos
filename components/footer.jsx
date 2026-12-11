import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import BrandMark from './brandmark'

const nav = [
  ['Σύλλογος', '/syllogos'],
  ['Χορός', '/xoros'],
  ['Μουσική', '/mousiki'],
  ['Εκδηλώσεις', '/ekdiloseis'],
  ['Gallery', '/gallery'],
  ['Επικοινωνία', '/epikoinonia'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <BrandMark light />
          <p>
            Οι ρίζες μας έχουν ρυθμό.
            <br />
            Και ο ρυθμός μάς φέρνει κοντά.
          </p>
        </div>

        <div className="footer-links">
          <span className="eyebrow">ΠΕΡΙΗΓΗΣΗ</span>
          {nav.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>

        <div className="footer-links">
          <span className="eyebrow">ΕΠΙΚΟΙΝΩΝΙΑ</span>

          <a href="https://maps.google.com/?q=Νοταρά+54,+Κόρινθος">
            <MapPin size={15} />
            Νοταρά 54, Κόρινθος
          </a>

          <a href="tel:+306933030753">
            <Phone size={15} />
            693 303 0753
          </a>

          <a href="tel:+306944261334">
            <Phone size={15} />
            694 426 1334
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Σύλλογος Κορινθίων Αρίων
        </span>

        <span>Ένας τόπος για όσα μας ενώνουν.</span>

        <a className="back-to-top" href="#top">
          Επιστροφή στην κορυφή ↑
        </a>
      </div>
    </footer>
  )
}