import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionLabel from './sectionlabel'

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <SectionLabel>Ο ΕΠΟΜΕΝΟΣ ΚΥΚΛΟΣ ΞΕΚΙΝΑ ΜΑΖΙ ΣΟΥ</SectionLabel>

      <h2>
        Η ιστορία συνεχίζεται.
        <br />
        Γράφουμε μαζί το
        <br />
        <em>επόμενο κεφάλαιο.</em>
      </h2>

      <Link className="button button-light" href="/epikoinonia">
        Επικοινώνησε μαζί μας <ArrowRight size={17} />
      </Link>

      <span className="cta-note">
        ΧΩΡΟΣ ΓΙΑ ΟΛΟΥΣ · ΡΥΘΜΟΣ ΓΙΑ ΚΑΘΕ ΓΕΝΙΑ
      </span>
    </section>
  )
}