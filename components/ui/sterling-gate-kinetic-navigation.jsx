
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

/* Manrope */
const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap";

/* Το ease δημιουργείται μία φορά, χωρίς αλλαγή των global defaults του GSAP. */
let EASE = "power2.out";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);

  try {
    EASE = CustomEase.create("sgnMain", "0.65, 0.01, 0.05, 0.99");
  } catch {
    EASE = "power2.out";
  }
}

/* Logo */
const LOGO = {
  src: "/images/logo/logo.jpeg",
  width: 240,
  height: 240,
};

const LOGO_HEIGHT = 28;

const LINKS = [
  { label: "Αρχική", href: "/" },
  { label: "Ο Σύλλογος", href: "/syllogos" },
  { label: "Gallery", href: "/gallery" },
  { label: "Τμήματα", href: "/tmimata" },
  { label: "Επικοινωνία", href: "/contact" },
];

export function Component() {
  const router = useRouter();

  const containerRef = useRef(null);
  const tlRef = useRef(null);
  const openRef = useRef(false);
  const prefetchedRef = useRef(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* Hover animations στα σχήματα του φόντου. */
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const menuItems = root.querySelectorAll(
        ".menu-list-item[data-shape]"
      );

      const shapesContainer = root.querySelector(
        ".ambient-background-shapes"
      );

      menuItems.forEach((item) => {
        const shapeIndex = item.getAttribute("data-shape");

        const shape = shapesContainer?.querySelector(
          `.bg-shape-${shapeIndex}`
        );

        if (!shape) return;

        const shapeEls = shape.querySelectorAll(".shape-element");

        const onEnter = () => {
          shapesContainer
            ?.querySelectorAll(".bg-shape")
            .forEach((s) => s.classList.remove("active"));

          shape.classList.add("active");

          gsap.fromTo(
            shapeEls,
            {
              scale: 0.5,
              opacity: 0,
              rotation: -10,
            },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "back.out(1.7)",
              overwrite: "auto",
            }
          );
        };

        const onLeave = () => {
          gsap.to(shapeEls, {
            scale: 0.8,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => shape.classList.remove("active"),
            overwrite: "auto",
          });
        };

        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mouseleave", onLeave);

        item._cleanup = () => {
          item.removeEventListener("mouseenter", onEnter);
          item.removeEventListener("mouseleave", onLeave);
        };
      });
    }, containerRef);

    return () => {
      ctx.revert();

      root
        .querySelectorAll(".menu-list-item[data-shape]")
        .forEach((item) => item._cleanup?.());
    };
  }, []);

  /* Animation ανοίγματος και κλεισίματος του μενού. */
  const playMenu = useCallback(
    (open, instant = false) => {
      const root = containerRef.current;
      if (!root) return;

      const navWrap = root.querySelector(".nav-overlay-wrapper");
      const menu = root.querySelector(".menu-content");
      const overlay = root.querySelector(".overlay");
      const bgPanels = root.querySelectorAll(".backdrop-layer");
      const menuLinks = root.querySelectorAll(".nav-link");
      const fadeTargets = root.querySelectorAll("[data-menu-fade]");
      const menuButton = root.querySelector(".nav-close-btn");
      const menuButtonTexts = menuButton?.querySelectorAll("p");
      const menuButtonIcon = menuButton?.querySelector(
        ".menu-button-icon"
      );

      tlRef.current?.kill();

      /* Άμεσο κλείσιμο κατά την πλοήγηση. */
      if (!open && instant) {
        navWrap?.setAttribute("data-nav", "closed");

        gsap.set(overlay, { autoAlpha: 0 });
        gsap.set(menu, { xPercent: 120 });
        gsap.set(menuButtonTexts, { yPercent: 0 });
        gsap.set(menuButtonIcon, { rotate: 0 });
        gsap.set(navWrap, { display: "none" });

        return;
      }

      const tl = gsap.timeline({
        defaults: {
          ease: EASE,
          duration: 0.7,
        },
      });

      tlRef.current = tl;

      if (open) {
        navWrap?.setAttribute("data-nav", "open");

        tl.set(navWrap, { display: "block" })
          .set(menu, { xPercent: 0 }, "<")
          .fromTo(
            menuButtonTexts,
            { yPercent: 0 },
            { yPercent: -100, stagger: 0.2 }
          )
          .fromTo(
            menuButtonIcon,
            { rotate: 0 },
            { rotate: 315 },
            "<"
          )
          .fromTo(
            overlay,
            { autoAlpha: 0 },
            { autoAlpha: 1 },
            "<"
          )
          .fromTo(
            bgPanels,
            { xPercent: 101 },
            {
              xPercent: 0,
              stagger: 0.12,
              duration: 0.575,
            },
            "<"
          )
          .fromTo(
            menuLinks,
            { yPercent: 140, rotate: 10 },
            {
              yPercent: 0,
              rotate: 0,
              stagger: 0.05,
            },
            "<+=0.35"
          );

        if (fadeTargets.length) {
          tl.fromTo(
            fadeTargets,
            { autoAlpha: 0, yPercent: 50 },
            {
              autoAlpha: 1,
              yPercent: 0,
              stagger: 0.04,
              clearProps: "all",
            },
            "<+=0.2"
          );
        }

        /* Προφόρτωση σελίδων μία φορά. */
        if (!prefetchedRef.current) {
          prefetchedRef.current = true;

          const warm = () => {
            LINKS.forEach((link) => router.prefetch(link.href));
          };

          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(warm, { timeout: 1500 });
          } else {
            setTimeout(warm, 300);
          }
        }
      } else {
        navWrap?.setAttribute("data-nav", "closed");

        tl.to(overlay, { autoAlpha: 0 })
          .to(menu, { xPercent: 120 }, "<")
          .to(menuButtonTexts, { yPercent: 0 }, "<")
          .to(menuButtonIcon, { rotate: 0 }, "<")
          .set(navWrap, { display: "none" });
      }
    },
    [router]
  );

  const setMenu = useCallback(
    (open, instant = false) => {
      if (openRef.current === open && !instant) return;

      openRef.current = open;
      setIsMenuOpen(open);

      playMenu(open, instant);
    },
    [playMenu]
  );

  const toggleMenu = () => setMenu(!openRef.current);
  const closeMenu = () => setMenu(false);
  const closeForNavigation = () => setMenu(false, true);

  /* Κλείσιμο με Escape. */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && openRef.current) {
        setMenu(false);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [setMenu]);

  useEffect(() => {
    return () => tlRef.current?.kill();
  }, []);

  return (
    <div
      ref={containerRef}
      className="sgn"
      lang="el"
      style={{ fontFamily: '"Manrope", sans-serif' }}
    >
      <link rel="stylesheet" href={FONT_URL} />

      <style jsx global>{`
        .sgn,
        .sgn * {
          font-family: "Manrope", sans-serif;
        }

        .sgn .nav-link-text {
          font-family: "Manrope", sans-serif;
          font-weight: 800;
          letter-spacing: -0.045em;
        }

        .sgn .p-large {
          font-family: "Manrope", sans-serif;
          font-weight: 700;
          letter-spacing: -0.025em;
        }

        .sgn .nav-logo-row {
          display: flex;
          align-items: center;
        }

        .sgn .nav-logo-img {
          display: block;
          object-fit: contain;
        }
      `}</style>

      <div className="site-header-wrapper">
        <header className="header">
          <div className="nav-container is--full">
            <nav className="nav-row">
              <Link
                href="/"
                aria-label="Αρχική"
                className="nav-logo-row"
              >
                <Image
                  src={LOGO.src}
                  alt=""
                  width={LOGO.width}
                  height={LOGO.height}
                  priority
                  sizes="64px"
                  className="nav-logo-img"
                  style={{
                    height: LOGO_HEIGHT,
                    width: "auto",
                  }}
                />
              </Link>

              <div className="nav-row__right">
                <button
                  type="button"
                  className="nav-close-btn"
                  onClick={toggleMenu}
                  aria-expanded={isMenuOpen}
                  aria-label={
                    isMenuOpen
                      ? "Κλείσιμο μενού"
                      : "Άνοιγμα μενού"
                  }
                >
                  <div className="menu-button-text">
                    <p className="p-large">Μενού</p>
                    <p className="p-large">Κλείσιμο</p>
                  </div>

                  <div className="icon-wrap">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="menu-button-icon"
                      aria-hidden="true"
                    >
                      <path
                        d="M7.33333 16L7.33333 0L8.66667 0L8.66667 16Z"
                        fill="currentColor"
                      />
                      <path
                        d="M16 8.66667L0 8.66667L0 7.33333L16 7.33333Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </nav>
          </div>
        </header>
      </div>

      <section className="fullscreen-menu-container">
        <div
          data-nav="closed"
          className="nav-overlay-wrapper"
        >
          <div className="overlay" onClick={closeMenu} />

          <nav
            className="menu-content"
            aria-label="Κεντρικό μενού"
          >
            <div className="menu-bg">
              <div className="backdrop-layer first" />
              <div className="backdrop-layer second" />
              <div className="backdrop-layer" />

              <div className="ambient-background-shapes">
                <svg
                  className="bg-shape bg-shape-1"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  <circle
                    className="shape-element"
                    cx="80"
                    cy="120"
                    r="40"
                    fill="rgba(199,161,90,0.2)"
                  />
                  <circle
                    className="shape-element"
                    cx="300"
                    cy="80"
                    r="60"
                    fill="rgba(248,245,236,0.12)"
                  />
                  <circle
                    className="shape-element"
                    cx="200"
                    cy="300"
                    r="80"
                    fill="rgba(158,38,56,0.15)"
                  />
                  <circle
                    className="shape-element"
                    cx="350"
                    cy="280"
                    r="30"
                    fill="rgba(199,161,90,0.2)"
                  />
                </svg>

                <svg
                  className="bg-shape bg-shape-2"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  <path
                    className="shape-element"
                    d="M0 200 Q100 100, 200 200 T400 200"
                    stroke="rgba(199,161,90,0.25)"
                    strokeWidth="60"
                  />
                  <path
                    className="shape-element"
                    d="M0 280 Q100 180, 200 280 T400 280"
                    stroke="rgba(248,245,236,0.15)"
                    strokeWidth="40"
                  />
                </svg>

                <svg
                  className="bg-shape bg-shape-3"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  {Array.from({ length: 16 }).map((_, i) => (
                    <circle
                      key={i}
                      className="shape-element"
                      cx={50 + (i % 4) * 100}
                      cy={50 + Math.floor(i / 4) * 100}
                      r={i % 3 === 0 ? 10 : 7}
                      fill="rgba(199,161,90,0.3)"
                    />
                  ))}
                </svg>

                <svg
                  className="bg-shape bg-shape-4"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  <path
                    className="shape-element"
                    d="M100 100 Q150 50,200 100 Q250 150,200 200 Q150 250,100 200 Q50 150,100 100"
                    fill="rgba(158,38,56,0.2)"
                  />
                  <path
                    className="shape-element"
                    d="M250 200 Q300 150,350 200 Q400 250,350 300 Q300 350,250 300 Q200 250,250 200"
                    fill="rgba(199,161,90,0.15)"
                  />
                </svg>

                <svg
                  className="bg-shape bg-shape-5"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  <line
                    className="shape-element"
                    x1="0"
                    y1="100"
                    x2="300"
                    y2="400"
                    stroke="rgba(199,161,90,0.2)"
                    strokeWidth="30"
                  />
                  <line
                    className="shape-element"
                    x1="100"
                    y1="0"
                    x2="400"
                    y2="300"
                    stroke="rgba(248,245,236,0.15)"
                    strokeWidth="25"
                  />
                  <line
                    className="shape-element"
                    x1="200"
                    y1="0"
                    x2="400"
                    y2="200"
                    stroke="rgba(158,38,56,0.15)"
                    strokeWidth="20"
                  />
                </svg>
              </div>
            </div>

            <div className="menu-content-wrapper">
              <ul className="menu-list">
                {LINKS.map((link, i) => (
                  <li
                    key={link.label}
                    className="menu-list-item"
                    data-shape={i + 1}
                  >
                    <Link
                      href={link.href}
                      className="nav-link"
                      onClick={closeForNavigation}
                    >
                      <p
                        className="nav-link-text"
                        {...(i === 3
                          ? { "data-menu-fade": "" }
                          : {})}
                      >
                        {link.label}
                      </p>

                      <div className="nav-link-hover-bg" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </section>
    </div>
  );
}

export default Component;
