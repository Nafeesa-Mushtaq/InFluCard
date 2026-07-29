"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import { home } from "@/lib/content";

import styles from "./page.module.css";

gsap.registerPlugin(ScrollTrigger);

// How much empty space (as a fraction of the composition width) to leave
// on each side of the screen when the card sits "left" or "right".
const MARGIN = 0.08; // 8%

// On huge monitors we don't let the composition stretch edge to edge —
// it gets capped at this width and centered, same as the text container
// in the CSS (.hero / .section / .ctaSection use the same max-width).
const MAX_COMPOSITION_WIDTH = 1600;

// How many full-viewport-height scroll "steps" the animation plays across.
// Must match the number of entries in `steps` below, one spacer per step.
const STEP_COUNT = 5;

export default function Home() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;

    // Don't run animations on mobile
    if (!card || window.innerWidth <= 768) {
      return;
    }

    const sections = gsap.utils.toArray<HTMLElement>(`.${styles.section}`);

    // Respect prefers-reduced-motion: skip the scroll-scrubbed 3D story
    // and idle float entirely, just fade the card and copy in once.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Converts "left" / "right" into a concrete px value for the card's
    // CSS `left`, capped and centered on very wide screens so the
    // composition doesn't stretch edge-to-edge on a 4K monitor.
    const getLeft = (side: string) => {
      const w = window.innerWidth;
      const composition = Math.min(w, MAX_COMPOSITION_WIDTH);
      const offset = (w - composition) / 2;
      const cardW = card.offsetWidth;
      const margin = composition * MARGIN;
      return side === "left"
        ? offset + margin
        : offset + composition - margin - cardW;
    };

    const ctx = gsap.context(() => {
      // 1) INITIAL STATE
      // top is 60% (not 50%) on purpose: it sits the card a bit below
      // center so the hero copy — vertically centered in .hero — visibly
      // leads it instead of the two competing at the same height.
      gsap.set(card, {
        position: "fixed",
        top: "60%",
        left: getLeft("right"),
        yPercent: -50,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 0,
        boxShadow: "0 40px 100px rgba(67, 97, 238, 0.4)",
        borderRadius: "24px",
        transformStyle: "preserve-3d",
        transformOrigin: "center center",
        zIndex: 100,
      });

      // 2) ENTRANCE ANIMATION
      gsap.to(card, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3,
      });

      gsap.fromTo(
        `.${styles.heroText}`,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.5 },
      );

      // ----------------------------------------------------------------
      // REDUCED MOTION PATH — no scroll-scrubbed transforms, no infinite
      // float. Story text still reveals on scroll (a simple fade/slide
      // is fine — it's the parallax/3D-flip motion that reduced-motion
      // users are opting out of, not all animation).
      // ----------------------------------------------------------------
      if (prefersReducedMotion) {
        gsap.set(card, { top: "60%", left: getLeft("right") });
        sections.forEach((section) => {
          const textEl = section.querySelector(`.${styles.sectionText}`);
          if (!textEl) return;
          gsap.fromTo(
            textEl,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.4,
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });
        return; // skip everything below — no scrub timeline, no float
      }

      // 3) SCROLL STORY DATA — unchanged from the original.
      const steps = [
        { side: "left",  top: "50%", rotateZ: 90, rotateY: 0,    scale: 0.95, shadow: "0 50px 120px rgba(67, 97, 238, 0.5)",   radius: "24px", from: "#4361ee", to: "#7209b7" },
        { side: "right", top: "50%", rotateZ: 0,  rotateY: 360,  scale: 1.05, shadow: "0 60px 150px rgba(114, 9, 183, 0.6)",   radius: "28px", from: "#7209b7", to: "#b5179e" },
        { side: "left",  top: "45%", rotateZ: 90, rotateY: 360,  scale: 0.9,  shadow: "0 70px 180px rgba(181, 23, 158, 0.7)",  radius: "32px", from: "#b5179e", to: "#f72585" },
        { side: "right", top: "55%", rotateZ: 0,  rotateY: 720,  scale: 1.1,  shadow: "0 80px 200px rgba(67, 97, 238, 0.8)",   radius: "26px", from: "#f72585", to: "#4361ee" },
        { side: "right", top: "50%", rotateZ: 0,  rotateY: 1080, scale: 1,    shadow: "0 40px 100px rgba(67, 97, 238, 0.4)",   radius: "24px", from: "#4361ee", to: "#4361ee" },
      ];

      // 4) ONE MASTER TIMELINE, driven by ONE ScrollTrigger.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sections[0],
          start: "top bottom",
          endTrigger: sections[sections.length - 1],
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      steps.forEach((step) => {
        tl.to(card, {
          left: () => getLeft(step.side),
          top: step.top,
          rotateY: step.rotateY,
          rotateZ: step.rotateZ,
          scale: step.scale,
          boxShadow: step.shadow,
          borderRadius: step.radius,
          ease: "none",
          onUpdate: function (this: gsap.core.Tween) {
            const p = this.progress();
            card.style.background = `linear-gradient(135deg, ${gsap.utils.interpolate(
              step.from,
              step.to,
              p,
            )}, ${gsap.utils.interpolate(step.to, step.from, p)})`;
          },
        });
      });

      // 4b) STORY TEXT REVEALS — never touches `card`.
      sections.forEach((section) => {
        const textEl = section.querySelector(`.${styles.sectionText}`);
        if (!textEl) return;
        gsap.fromTo(
          textEl,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              end: "top 30%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      // 4c) PARK THE CARD BEFORE THE FOOTER
      // The card is position:fixed, so left alone it keeps hovering over
      // whatever scrolls under it — including the footer. When the closing CTA
      // arrives it switches to absolute at exactly the spot it had reached, so
      // it simply stops and scrolls away with the page. Scrolling back up
      // hands it straight back to the fixed layout it had before, so the story
      // animation picks up where it left off.
      const cta = document.querySelector(`.${styles.ctaSection}`);
      const page = card.parentElement;

      if (cta && page) {
        // Read back what GSAP last set, resolved to pixels — `top` is written
        // as a percentage of the viewport, so it has to be resolved while the
        // card is still fixed.
        const px = (prop: string) =>
          parseFloat(String(gsap.getProperty(card, prop, "px")));

        let fixedTop = 0;
        let fixedLeft = 0;

        ScrollTrigger.create({
          trigger: cta,
          start: "top 85%",
          onEnter: () => {
            fixedTop = px("top");
            fixedLeft = px("left");

            const pageRect = page.getBoundingClientRect();
            const pageTop = pageRect.top + window.scrollY;
            const pageLeft = pageRect.left + window.scrollX;

            // Same on-screen position, now anchored to the document instead of
            // the viewport. `yPercent` is left alone so the centring holds.
            gsap.set(card, {
              position: "absolute",
              top: window.scrollY + fixedTop - pageTop,
              left: window.scrollX + fixedLeft - pageLeft,
            });
          },
          onLeaveBack: () => {
            gsap.set(card, {
              position: "fixed",
              top: fixedTop,
              left: fixedLeft,
            });
          },
        });
      }

      // 5) IDLE FLOAT
      const floatTl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      floatTl
        .to(card, { y: "-15px", rotateX: 2, duration: 1.5 })
        .to(card, { y: "0px", rotateX: -2, duration: 1.5 });

      const floatDelay = gsap.delayedCall(2, () => floatTl.play());

      // 6) RESIZE HANDLING
      const handleResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        floatTl.kill();
        floatDelay.kill();
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.chip}>{home.hero.chip}</span>
          <h1 className={styles.heroTitle}>
            {home.hero.title}{" "}
            <span className={styles.heroAccent}>{home.hero.titleAccent}</span>
          </h1>
          <p className={styles.heroBody}>{home.hero.body}</p>
        </div>
      </div>

      <div ref={cardRef} className={styles.card}>
        <div className={styles.cardInner}>
          <div className={styles.cardFront}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/card.png"
              alt="Influcard — the Influcard rewards card"
              className={styles.cardImage}
            />
          </div>
          <div className={styles.cardBack}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/card.png"
              alt="Influcard — the Influcard rewards card"
              className={styles.cardImage}
            />
          </div>
        </div>
        <div className={styles.cardGlow} />
      </div>

      {Array.from({ length: STEP_COUNT }).map((_, i) => {
        const item = home.story[i];
        return (
          <div key={i} id={i === 0 ? "how-it-works" : undefined} className={styles.section}>
            <div
              className={`${styles.sectionText} ${
                item.side === "left"
                  ? styles.sectionTextLeft
                  : styles.sectionTextRight
              }`}
            >
              <span className={styles.chip}>{item.chip}</span>
              <h2 className={styles.sectionTitle}>{item.title}</h2>
              <p className={styles.sectionBody}>{item.body}</p>
            </div>
          </div>
        );
      })}

      <section id="waitlist" className={styles.ctaSection}>
        <span className={styles.chip}>{home.cta.chip}</span>
        <h2 className={styles.ctaTitle}>{home.cta.title}</h2>
        <p className={styles.ctaBody}>{home.cta.body}</p>
        <div className={styles.ctaActions}>
          <input
            type="email"
            placeholder={home.cta.placeholder}
            className={styles.ctaInput}
            aria-label="Email address"
          />
          <button type="button" className={styles.ctaButton}>
            {home.cta.button}
          </button>
        </div>
        <p className={styles.ctaFootnote}>{home.cta.footnote}</p>
      </section>
    </div>
  );
}
