
"use client";

import Link from "next/link";

const navigation = [
  { label: "Αρχική", href: "/" },
  { label: "Ο Σύλλογος", href: "/syllogos" },
  { label: "Τμήματα", href: "/tmimata" },
  { label: "Εκδηλώσεις", href: "/ekdiloseis" },
  { label: "Gallery", href: "/gallery" },
  { label: "Επικοινωνία", href: "/epikoinonia" },
];

export default function Footer() {
  return (
    <footer
      lang="el"
      className="relative overflow-hidden bg-[#123C56] text-[#F8F5EC]"
    >
      {/* Διακριτική διακοσμητική γραμμή */}
      <div className="h-1 w-full bg-gradient-to-r from-[#9E2638] via-[#C7A15A] to-[#9E2638]" />

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Ταυτότητα συλλόγου */}
          <div className="lg:col-span-2">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C7A15A]">
              Από το 1949
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Ένωση Κρητών Κορινθίας
              <span className="mt-1 block text-[#C7A15A]">
                «Ο Ψηλορείτης»
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#F8F5EC]/75">
              Κρατάμε ζωντανή την κρητική παράδοση μέσα από τον χορό,
              τη μουσική, τον πολιτισμό και τις κοινές μας δράσεις.
            </p>

            <p className="mt-6 text-sm font-medium tracking-wide text-[#F8F5EC]/90">
              Η Κρήτη στην καρδιά μας.
            </p>
          </div>

          {/* Πλοήγηση */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#C7A15A]">
              Πλοήγηση
            </h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#F8F5EC]/75 transition-colors duration-200 hover:text-[#C7A15A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Επικοινωνία */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#C7A15A]">
              Επικοινωνία
            </h3>

            <div className="space-y-4 text-sm leading-6 text-[#F8F5EC]/75">
              <p>
                Αχιλλέως 8
                <br />
                20100 Κόρινθος
              </p>

              <a
                href="tel:+306980425952"
                className="block transition-colors hover:text-[#C7A15A]"
              >
                698 042 5952
              </a>

              <a
                href="mailto:steliosglyniadakis@hotmail.com"
                className="block break-all transition-colors hover:text-[#C7A15A]"
              >
                steliosglyniadakis@hotmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Social media */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A15A]">
              Ακολουθήστε μας
            </p>

            <div className="flex flex-wrap gap-5 text-sm text-[#F8F5EC]/75">
              <a
                href="https://www.facebook.com/search/groups/?q=ΕΝΩΣΗ%20ΚΡΗΤΩΝ%20ΚΟΡΙΝΘΙΑΣ"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#C7A15A]"
              >
                Facebook
              </a>

              <a
                href="https://www.instagram.com/enwsi_kritwn_korinthias/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#C7A15A]"
              >
                Instagram
              </a>

              <a
                href="https://www.youtube.com/results?search_query=Ένωση+Κρητών+Κορινθίας"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#C7A15A]"
              >
                YouTube
              </a>
            </div>
          </div>

          <p className="text-xs text-[#F8F5EC]/50">
            Παράδοση · Πολιτισμός · Ενότητα
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-xs leading-6 text-[#F8F5EC]/50">
            © {new Date().getFullYear()} Ένωση Κρητών Κορινθίας
            «Ο Ψηλορείτης». Με επιφύλαξη παντός δικαιώματος.
          </p>
        </div>
      </div>
    </footer>
  );
}
