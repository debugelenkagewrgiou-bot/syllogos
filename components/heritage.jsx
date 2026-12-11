
"use client";

import { useEffect, useRef } from "react";

export default function AboutSection() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const image = new Image();

    let animationFrame;
    let cancelled = false;

    image.src = "/images/9.webp";

    image.onload = () => {
      const width = 900;
      const height = 700;

      canvas.width = width;
      canvas.height = height;

      // Crop της φωτογραφίας ώστε να γεμίσει το κάδρο
      const scale = Math.max(
        width / image.width,
        height / image.height
      );

      const cropWidth = width / scale;
      const cropHeight = height / scale;

      const sx = (image.width - cropWidth) / 2;
      const sy = (image.height - cropHeight) / 2;

      const start = performance.now();
      const duration = 1100;

      function animate(now) {
        if (cancelled) return;

        const progress = Math.min((now - start) / duration, 1);

        // Από μεγάλα pixel σε κανονική φωτογραφία
        const pixelSize = Math.max(
          1,
          Math.round(45 * (1 - progress))
        );

        const smallWidth = Math.max(1, Math.ceil(width / pixelSize));
        const smallHeight = Math.max(1, Math.ceil(height / pixelSize));

        const smallCanvas = document.createElement("canvas");
        smallCanvas.width = smallWidth;
        smallCanvas.height = smallHeight;

        const smallCtx = smallCanvas.getContext("2d");

        smallCtx.imageSmoothingEnabled = true;

        smallCtx.drawImage(
          image,
          sx,
          sy,
          cropWidth,
          cropHeight,
          0,
          0,
          smallWidth,
          smallHeight
        );

        ctx.clearRect(0, 0, width, height);
        ctx.imageSmoothingEnabled = false;

        ctx.drawImage(
          smallCanvas,
          0,
          0,
          width,
          height
        );

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="about-section">
      <div className="about-inner">

        <div className="about-text">
          <span className="about-label">
            ΕΝΩΣΗ ΚΡΗΤΩΝ ΚΟΡΙΝΘΙΑΣ
          </span>

          <h2>
            Λίγα λόγια για
            <span> τον σύλλογό μας.</span>
          </h2>

          <p>
            Η Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»
            δημιουργήθηκε από την αγάπη για την Κρήτη
            και την επιθυμία να διατηρήσουμε ζωντανή
            την παράδοση και τον πολιτισμό της.
          </p>

          <p>
            Μέσα από τον χορό, τη μουσική και τις
            πολιτιστικές μας δράσεις, κρατάμε τις
            κρητικές ρίζες κοντά στις νεότερες γενιές.
          </p>
        </div>

        <div className="about-photo">
          <canvas
            ref={canvasRef}
            className="about-canvas"
            aria-label="Φωτογραφία της Ένωσης Κρητών Κορινθίας"
          />
        </div>

      </div>

      <style>{`
        .about-section {
          width: 100%;
          padding: 100px 7%;
          background: #ffffff;
        }

        .about-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          align-items: center;
          gap: 90px;
        }

        .about-text {
          max-width: 480px;
        }

        .about-label {
          display: block;
          color: #7b203b;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 22px;
        }

        .about-text h2 {
          color: #25162f;
          font-size: clamp(34px, 4vw, 49px);
          line-height: 1.15;
          font-weight: 800;
          margin: 0 0 28px;
        }

        .about-text h2 span {
          color: #7b203b;
        }

        .about-text p {
          color: #625968;
          font-size: 16px;
          line-height: 1.9;
          margin: 0 0 18px;
        }

        .about-photo {
          width: 100%;
          aspect-ratio: 9 / 7;
          overflow: hidden;
          border-radius: 5px;
          background: #25162f;
        }

        .about-canvas {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 70px 6%;
          }

          .about-inner {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .about-text {
            max-width: 100%;
          }

          .about-photo {
            aspect-ratio: 4 / 3;
          }
        }
      `}</style>
    </section>
  );
}
