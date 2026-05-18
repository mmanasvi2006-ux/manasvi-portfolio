import { useEffect } from "react";
import Image from "next/image";
import { Reveal, Draggable, Washi, Star, Sparkle } from "./shared";

/* ---------- EXPERIENCE ---------- */
const EXPERIENCE = [
  {
    year: "2026 — now",
    role: "VR Research Assistant",
    co: "UNF · Dr. Brett Benda · Jacksonville, FL",
    tags: ["unity", "vr", "machine learning"],
  },
  {
    year: "2024 — 25",
    role: "Undergraduate Research Assistant",
    co: "UWF · HCI Lab · remote",
    tags: ["c / c++", "javascript", "hci"],
  },
  {
    year: "2023 — 24",
    role: "Radiology Volunteer",
    co: "Mayo Clinic · Jacksonville, FL",
    tags: ["mri / ct", "intake", "clinical ops"],
  },
  {
    year: "summer '22",
    role: "Health Equity Research Scholar",
    co: "FAMU · FAHES Program · remote",
    tags: ["public health", "data", "research"],
  },
  {
    year: "2021 — 23",
    role: "Photography Club President",
    co: "Stanton College Prep · Jacksonville, FL",
    tags: ["events", "photography", "leadership"],
  },
  {
    year: "2022 — 23",
    role: "Club Tournament Director",
    co: "Chess for Charity · Jacksonville, FL",
    tags: ["tournaments", "community", "charity"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section experience grain">
      <div className="exp-head">
        <Reveal className="lhs">
          <h2><span className="s">a</span>résumé,<br />in shorthand</h2>
        </Reveal>
        <Reveal delay={120} className="rhs">
          "the act of building<br />
          something is always more<br />
          important than the result."
        </Reveal>
      </div>

      <div className="exp-list">
        {EXPERIENCE.map((e, i) => (
          <Reveal as="div" delay={i * 60} className="exp-row" key={i} data-cursor="link">
            <div className="year">{e.year}</div>
            <div className="role-co">
              <h4>{e.role}</h4>
              <div className="co">{e.co}</div>
            </div>
            <div className="tags">
              {e.tags.map((t) => <span key={t}>· {t}</span>)}
            </div>
            <div className="arrow">→</div>
          </Reveal>
        ))}
      </div>

    </section>
  );
}

/* ---------- GALLERY ---------- */
export const PHOTOS = [
  { src: "/photos/IMG_7370.JPG",            cap: "sunset · last drive",   label: "sunset · last drive" },
  { src: "/photos/IMG_3491.JPG",            cap: "after the storm",       label: "after the storm" },
  { src: "/photos/DSC08192_Original.jpg",   cap: "the raven · zion",      label: "the raven · zion" },
  { src: "/photos/DSC07830_Original.jpg",   cap: "december reds",         label: "december reds" },
  { src: "/photos/IMG_6248.JPG",            cap: "cotton-candy sky",      label: "cotton-candy sky" },
  { src: "/photos/DSC03893_Original.jpg",   cap: "the sky on fire",       label: "the sky on fire" },
  { src: "/photos/DSC07588_Original.jpg",   cap: "still water · mt. dora", label: "still water · mt. dora" },
  { src: "/photos/DSC07876_Original.jpg",   cap: "the bell · vegas",      label: "the bell · vegas" },
  { src: "/photos/IMG_5800.JPG",            cap: "geese, going home",     label: "geese, going home" },
  { src: "/photos/DSC06875_Original.jpg",   cap: "garden, after rain",    label: "garden, after rain" },
  { src: "/photos/DSC08471_Original.jpg",   cap: "the strip · dusk",      label: "the strip · dusk" },
  { src: "/photos/DSC08136_Original.jpg",   cap: "the long way · zion",   label: "the long way · zion" },
];

const STRING_INDICES = [0, 1, 2, 3, 4];
const GRID_INDICES   = [5, 6, 7, 8, 9, 10, 11];

export function Gallery({ onOpen }) {
  return (
    <section id="gallery" className="section gallery">
      <div className="gallery-head">
        <Reveal className="gallery-script">photographs,</Reveal>
        <Reveal delay={100} className="gallery-title">
          <span className="box">my eye</span> for everything
        </Reveal>
        <Reveal delay={200} className="gallery-sub">
          twelve frames from the road. mostly accidental, all favorites.
        </Reveal>
      </div>

      <div className="string-row">
        <div className="row">
          {STRING_INDICES.map((i, k) => {
            const rot = [-3, 4, -2, 3, -4][k];
            return (
              <div className="hung" key={i} style={{ width: 180, transform: `rotate(${rot}deg)` }}>
                <div
                  className="polaroid"
                  onClick={() => onOpen(i)}
                  data-cursor="photo"
                >
                  <div className="photo" style={{ position: "relative", height: 210 }}>
                    <Image
                      src={PHOTOS[i].src}
                      alt={PHOTOS[i].label}
                      fill
                      sizes="180px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="caption">{PHOTOS[i].cap}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Reveal className="photo-grid">
        {GRID_INDICES.map((i) => {
          const h = [240, 320, 200, 280, 260, 220, 300][(i * 3) % 7];
          return (
            <div
              className="polaroid"
              key={i}
              onClick={() => onOpen(i)}
              data-cursor="photo"
            >
              <div className="photo" style={{ position: "relative", height: h }}>
                <Image
                  src={PHOTOS[i].src}
                  alt={PHOTOS[i].label}
                  fill
                  sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="caption">{PHOTOS[i].cap}</div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}

export function Lightbox({ index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  if (index == null) return null;
  const p = PHOTOS[index];

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="frame" onClick={(e) => e.stopPropagation()}>
        <div className="photo" style={{ position: "relative" }}>
          <Image
            src={p.src}
            alt={p.label}
            fill
            sizes="80vw"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="caption">{p.cap}</div>
        <button className="close" onClick={onClose} data-cursor="link">×</button>
      </div>
      <button className="nav-btn prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} data-cursor="link">←</button>
      <button className="nav-btn next" onClick={(e) => { e.stopPropagation(); onNext(); }} data-cursor="link">→</button>
      <div className="counter">{String(index + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}</div>
    </div>
  );
}

/* ---------- CONTACT ---------- */
const LINKS = [
  { lbl: "email",    val: "n01585314@unf.edu",   href: "mailto:n01585314@unf.edu" },
  { lbl: "github",   val: "@mmanasvi2006-ux",    href: "https://github.com/mmanasvi2006-ux" },
  { lbl: "linkedin", val: "in/manasvi-mathur",   href: "https://www.linkedin.com/in/manasvi-mathur-7a9883342/" },
];

export function Contact() {
  return (
    <section id="contact" className="section contact grain">
      <div className="contact-inner">
        <div className="contact-grid">
          <Reveal className="contact-text">
            <div className="contact-thanks">thank you,</div>
            <div className="contact-tagline">
              for visiting<br />
              <span className="ink">my folio.</span>
            </div>
            <p className="contact-blurb">
              I'm always up for a coffee, a coding collab, a photoshoot, or
              a long conversation about why monospaced fonts are quietly the
              prettiest. Reach out — I'll write back.
            </p>

            <div className="contact-links">
              {LINKS.map((l) => {
                const external = !l.href.startsWith("mailto:");
                return (
                  <a
                    key={l.lbl}
                    href={l.href}
                    className="contact-link"
                    data-cursor="link"
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <span className="lbl">{l.lbl}</span>
                    <span className="val">{l.val}</span>
                    <span className="arr">→</span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          <div className="contact-collage">
            <Draggable style={{ position: "absolute", top: 30, left: 40, transform: "rotate(-3deg)" }}>
              <div className="ticket">
                admit one<br />
                <span className="num">★ M·M ★</span>
                folio no. 001<br />
                2026 · jacksonville
              </div>
            </Draggable>

            <Draggable className="c-photo" style={{ top: 100, right: 30, transform: "rotate(5deg)", width: 280, position: "absolute" }}>
              <Washi style={{ top: -10, left: 40, transform: "rotate(-6deg)" }} />
              <div className="polaroid">
                <div className="photo" style={{ position: "relative", height: 360 }}>
                  <Image
                    src="/photos/DSC06905_Original.jpg"
                    alt="self · for the road"
                    fill
                    sizes="280px"
                    style={{ objectFit: "cover", objectPosition: "30% center" }}
                  />
                </div>
                <div className="caption">till next time ✿</div>
              </div>
            </Draggable>

            <div className="star-l"><Star size={70} color="var(--olive)" /></div>
            <div className="star-m"><Sparkle size={50} color="var(--amaranth)" /></div>
            <div className="star-s"><Star size={30} color="var(--amaranth)" /></div>

            <div className="signature">— m.</div>
          </div>
        </div>

        <footer className="footer">
          <span>© 2026 manasvi mathur · all rights reserved</span>
          <span>★ designed with love, debugged with coffee ★</span>
          <span>v 1.0 · jacksonville, fl</span>
        </footer>
      </div>
    </section>
  );
}
