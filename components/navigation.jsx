'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import BrandMark from './brandmark'

const nav = [
  ['Σύλλογος', '/syllogos'],
  ['Χορός', '/xoros'],
  ['Μουσική', '/mousiki'],
  ['Εκδηλώσεις', '/ekdiloseis'],
  ['Gallery', '/gallery'],
  ['Επικοινωνία', '/epikoinonia'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header id="top" className="site-header">
      <div className="header-inner">
        <BrandMark />

        <nav className="desktop-nav" aria-label="Κύρια πλοήγηση">
          {nav.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <Link className="header-contact" href="/epikoinonia">
          Γίνε μέρος <ArrowUpRight size={15} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mobile-nav"
          >
            {nav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
              >
                {label}
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}