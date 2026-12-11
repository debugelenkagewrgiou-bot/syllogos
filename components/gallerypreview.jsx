import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import ImageBlock from './imageblock'
import SectionLabel from './sectionlabel'

export default function GalleryPreview() {
  return (
    <section className="gallery-preview">
      <div className="gallery-top">
        <div>
          <SectionLabel>ΣΤΙΓΜΕΣ ΠΟΥ ΜΑΣ ΕΝΩΝΟΥΝ</SectionLabel>

          <h2>
            Μια κοινότητα
            <br />
            <em>σε κίνηση.</em>
          </h2>
        </div>

        <Link className="arrow-link" href="/gallery">
          Δες το αρχείο <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="gallery-strip">
        <ImageBlock
          src="/images/dance-circle.png"
          alt="Ενδεικτική φωτογραφία παραδοσιακού χορού"
        />

        <ImageBlock
          className="gallery-small"
          src="/images/folk-detail.png"
          alt="Λεπτομέρειες παραδοσιακής φορεσιάς"
        />

        <ImageBlock
          className="gallery-wide"
          src="/images/rehearsal.png"
          alt="Ενδεικτική φωτογραφία πρόβας"
        />
      </div>
    </section>
  )
}