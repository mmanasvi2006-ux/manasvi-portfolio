import { useEffect, useState } from "react";
import Image from "next/image";
import { Reveal, Draggable, Star, Sparkle, ArrowUpRight } from "./shared";
import { AsciiOrchid, Lace } from "./Ornaments";

/* ---------- EXPERIENCE ---------- */
const EXPERIENCE = [
  {
    year: "oct '26 — now",
    role: "Director of Professional Development",
    co: "Women in Finance · UNF",
    tags: ["resume reviews", "mock interviews", "programming"],
  },
  {
    year: "sep '26 — now",
    role: "Marketing Chair",
    co: "Osprey South Asian Association · UNF",
    tags: ["5 events", "up to 400 guests", "instagram"],
    href: "https://www.instagram.com/unf_osaa/",
  },
  {
    year: "sep '26 — now",
    role: "Secretary",
    co: "Osprey Off-Campus Club · UNF",
    tags: ["meeting notes", "event planning", "officer board"],
  },
  {
    year: "jan '26 — now",
    role: "VR Research Assistant",
    co: "ViperLab · UNF · PI: Dr. Brett Benda",
    tags: ["unity", "vr", "user studies"],
    href: "https://viperlab.domains.unf.edu/",
  },
  {
    year: "summer '25",
    role: "Undergraduate Research Assistant",
    co: "UWF · HCI Lab · Pensacola, FL",
    tags: ["c / c++", "javascript", "hci"],
  },
  {
    year: "2023 — 24",
    role: "Radiology Volunteer",
    co: "Mayo Clinic · Jacksonville, FL",
    tags: ["100 hours", "mri / ct", "clinical ops"],
  },
  {
    year: "summer '22",
    role: "Health Equity Research Scholar",
    co: "FAMU · FAHES Program · Tallahassee, FL",
    tags: ["public health", "data", "research"],
  },
  {
    year: "2021 — 23",
    role: "Photography Club President",
    co: "Stanton College Prep · Jacksonville, FL",
    tags: ["events", "photography", "leadership"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section experience grain">
      <div className="exp-head">
        <Reveal className="lhs">
          <h2>experience</h2>
        </Reveal>
      </div>

      <div className="exp-list">
        {EXPERIENCE.map((e, i) => {
          const inner = (
            <>
              <div className="year">{e.year}</div>
              <div className="role-co">
                <h4>{e.role}</h4>
                <div className="co">{e.co}</div>
              </div>
              <div className="tags">
                {e.tags.map((t) => <span key={t}>· {t}</span>)}
              </div>
              <div className="arrow">{e.href ? <ArrowUpRight /> : ""}</div>
            </>
          );
          return (
            <Reveal as="div" delay={i * 60} className={`exp-row ${e.href ? "has-link" : ""}`} key={i}>
              {e.href ? (
                <a className="exp-link" href={e.href} target="_blank" rel="noopener noreferrer" data-cursor="link">{inner}</a>
              ) : inner}
            </Reveal>
          );
        })}
      </div>

      <Lace color="var(--burgundy)" />
    </section>
  );
}

/* ---------- GALLERY ---------- */
export const PHOTOS = [
  { src: "/photos/palace-fine-arts.jpg", cap: "palace of fine arts · sf", label: "palace of fine arts · sf", alt: "The domed rotunda of the Palace of Fine Arts across its lagoon" },
  { src: "/photos/stained-glass.jpg", cap: "stained glass, after dark", label: "stained glass, after dark", alt: "Glowing stained-glass panels on a building front at night" },
  { src: "/photos/DSC08192_Original.jpg",   cap: "the raven · zion",      label: "the raven · zion", alt: "A raven against the canyon walls of Zion National Park" },
  { src: "/photos/DSC03893_Original.jpg",   cap: "the sky on fire",       label: "the sky on fire", alt: "A sunset sky burning orange and red" },
  { src: "/photos/chinatown-lanterns.jpg", cap: "lantern alley · chinatown, sf", label: "lantern alley · chinatown, sf", alt: "A narrow Chinatown alley strung with red lanterns" },
  { src: "/photos/motoring-coffee.jpg", cap: "coffee + cyber-shot", label: "coffee + cyber-shot", alt: "Iced drinks, glasses and a Sony Cyber-shot on a wooden table" },
  { src: "/photos/crissy-field.jpg", cap: "the bridge from the sand · sf", label: "the bridge from the sand · sf", alt: "The Golden Gate Bridge seen across a sandy beach on a clear day" },
  { src: "/photos/puzzle-room.jpg", cap: "the puzzle room", label: "the puzzle room", alt: "A small room with walls covered in wooden children's puzzles and painted tiles" },
  { src: "/photos/IMG_7370.JPG",            cap: "sunset · last drive",   label: "sunset · last drive", alt: "Sunset sky over the road on a last drive" },
  { src: "/photos/porsche-cafe.jpg", cap: "motoring coffee · sf", label: "motoring coffee · sf", alt: "A vintage cream Porsche parked on a rug inside Motoring Coffee in San Francisco" },
  { src: "/photos/DSC08136_Original.jpg",   cap: "the long way · zion",   label: "the long way · zion", alt: "A long road winding through Zion National Park" },
  { src: "/photos/bar-stairs.jpg", cap: "upstairs, after hours", label: "upstairs, after hours", alt: "Stairs leading up to a dim bar lit by glowing orange panels" },
  { src: "/photos/IMG_3491.JPG",            cap: "after the storm",       label: "after the storm", alt: "Sky clearing after a storm" },
  { src: "/photos/chinatown-mural.jpg", cap: "the mural · chinatown, sf", label: "the mural · chinatown, sf", alt: "A colorful painted mural on a brick wall above painted planters" },
  { src: "/photos/marina-boats.jpg", cap: "yellow taxi boat · the marina, sf", label: "yellow taxi boat · the marina, sf", alt: "A yellow water taxi docked among sailboats under a deep blue sky" },
  { src: "/photos/DSC07830_Original.jpg",   cap: "december reds",         label: "december reds", alt: "Deep red leaves in December" },
  { src: "/photos/cotton-candy-sky.jpg",            cap: "cotton-candy sky",      label: "cotton-candy sky", alt: "Pink and blue cotton-candy clouds at dusk" },
  { src: "/photos/DSC07588_Original.jpg",   cap: "still water · mt. dora", label: "still water · mt. dora", alt: "Calm, still lake water at Mount Dora, Florida" },
  { src: "/photos/DSC08471_Original.jpg",   cap: "the strip · dusk",      label: "the strip · dusk", alt: "The Las Vegas Strip lit up at dusk" },
  { src: "/photos/mirrors.jpg", cap: "mirrors at dinner", label: "mirrors at dinner", alt: "Warm light glowing behind framed mirrors in a quiet restaurant" },
];

const HEIGHTS = [240, 320, 200, 280, 260, 220, 300];
const cardHeight = (i) => HEIGHTS[(i * 3) % 7];

/* How many columns fit: 4 on computers, 3 on tablets, 2 on phones. */
function useColumnCount() {
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const read = () => setCols(window.innerWidth <= 700 ? 2 : window.innerWidth <= 1100 ? 3 : 4);
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return cols;
}

/* Scrapbook columns are built here instead of with CSS columns: iPhone Safari
   mis-draws tilted cards inside CSS columns and leaves a sliver of a card behind.
   Each photo goes into whichever column is currently shortest. */
function splitIntoColumns(count) {
  const cols = Array.from({ length: count }, () => ({ h: 0, items: [] }));
  PHOTOS.forEach((_, i) => {
    const shortest = cols.reduce((a, b) => (b.h < a.h ? b : a));
    shortest.items.push(i);
    shortest.h += cardHeight(i) + 80;
  });
  return cols.map((c) => c.items);
}

function GalleryCard({ i, onOpen, height }) {
  return (
    <div className={`polaroid tilt-${i % 3}`} onClick={() => onOpen(i)} data-cursor="photo">
      <div className="photo" style={{ position: "relative", height }}>
        <Image
          src={PHOTOS[i].src}
          alt={PHOTOS[i].alt}
          fill
          sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="caption">{PHOTOS[i].cap}</div>
    </div>
  );
}

export function Gallery({ onOpen }) {
  const cols = useColumnCount();
  const [view, setView] = useState("scrapbook");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("folio:gallery-view");
      if (saved === "grid" || saved === "scrapbook") setView(saved);
    } catch {}
  }, []);
  const choose = (v) => {
    setView(v);
    try { localStorage.setItem("folio:gallery-view", v); } catch {}
  };

  return (
    <section id="gallery" className="section gallery">
      <div className="gallery-head">
        <Reveal className="gallery-script">photographs,</Reveal>
        <Reveal delay={100} className="gallery-title">
          <span className="box">my eye</span> for everything
        </Reveal>
        <div className="view-toggle" role="group" aria-label="Gallery layout">
          {["scrapbook", "grid"].map((v) => (
            <button
              key={v}
              type="button"
              className={view === v ? "on" : ""}
              aria-pressed={view === v}
              onClick={() => choose(v)}
              data-cursor="link"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <Reveal className={`photo-grid ${view}`}>
        {view === "grid"
          ? PHOTOS.map((_, i) => <GalleryCard key={i} i={i} onOpen={onOpen} />)
          : splitIntoColumns(cols).map((items, c) => (
              <div className="photo-col" key={c}>
                {items.map((i) => <GalleryCard key={i} i={i} onOpen={onOpen} height={cardHeight(i)} />)}
              </div>
            ))}
      </Reveal>
      <Lace color="var(--paper)" />
    </section>
  );
}

export function Lightbox({ index, onClose, onPrev, onNext }) {
  // width ÷ height of the open photo, read once it loads, so the frame fits its real shape
  const [ratio, setRatio] = useState(4 / 3);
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
        <div className="photo" style={{ position: "relative", "--r": ratio }}>
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            fill
            sizes="(max-width: 700px) 92vw, 1100px"
            style={{ objectFit: "contain" }}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
            }}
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
  { lbl: "email",    val: <>m.manasvi2006@<wbr />gmail.com</>, href: "mailto:m.manasvi2006@gmail.com" },
  { lbl: "github",   val: "@mmanasvi2006-ux",    href: "https://github.com/mmanasvi2006-ux" },
  { lbl: "linkedin", val: "manasvi mathur",    href: "https://www.linkedin.com/in/manasvi-mathur-7a9883342/" },
  { lbl: "résumé",   val: "view the pdf",        href: "/resume.pdf" },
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
              I'm open to research collaborations, internships, and photoshoots.
              Email is the best way to reach me.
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
            <div className="drag-hint drag-hint--left" aria-hidden="true">
              go ahead,
              <br />rearrange my life
              <svg viewBox="0 0 60 40" width="46" height="31" className="drag-hint-arrow">
                <path d="M54 4 C 46 22, 30 30, 10 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M17 23 L 9 30 L 18 35" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <Draggable className="c-photo" style={{ top: 40, right: 0, transform: "rotate(2deg)", width: 220, position: "absolute" }}>
              <div className="polaroid">
                <div className="photo" style={{ position: "relative", height: 270 }}>
                  <Image
                    src="/photos/DSC06905_Original.jpg"
                    alt="Manasvi on the road"
                    fill
                    sizes="220px"
                    style={{ objectFit: "cover", objectPosition: "30% center" }}
                  />
                </div>
                <div className="caption">till next time</div>
              </div>
            </Draggable>

            <Draggable className="c-photo-2" style={{ top: 330, right: 230, transform: "rotate(-3deg)", width: 170, position: "absolute" }}>
              <div className="polaroid">
                <div className="photo" style={{ position: "relative", height: 200 }}>
                  <Image
                    src="/photos/DSC08687_Original.jpg"
                    alt="Manasvi smiling at dinner"
                    fill
                    sizes="170px"
                    style={{ objectFit: "cover", objectPosition: "55% center" }}
                  />
                </div>
                <div className="caption">dinner, after</div>
              </div>
            </Draggable>

            <div className="contact-orchid"><AsciiOrchid variant="single" cols={44} rows={26} /></div>
          </div>
        </div>

        <footer className="footer">
          <span>© 2026 manasvi mathur</span>
        </footer>
      </div>
    </section>
  );
}
