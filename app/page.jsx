import Navbar from '@/components/navigation'
import Footer from '@/components/footer'

import Hero from '@/components/hero'
import Demo from '@/components/info'
import Heritage from '@/components/heritage'
import Events from '@/components/events'
import GalleryPreview from '@/components/gallerypreview'
import FinalCTA from '@/components/finalcta'

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Demo/>
                <Events />

        <Heritage />
        <GalleryPreview />
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}