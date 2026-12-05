import { useState, useEffect, useRef } from "react";

/* --- placeholder image -------------------------------------- */
export function Ph({ tone = "chalk", label = "image", style, className = "" }) {
  return (
    <div className={`ph ${tone === "chalk" ? "" : tone} ${className}`} style={style}>
      <span className="lbl">{label}</span>
    </div>
  );
}

/* --- 5-point star (geometric only) -------------------------- */
export function Star({ size = 40, color = "currentColor", style }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ display: "inline-block", color, width: size, height: size, ...style }}
      aria-hidden="true"
    >
      <polygon
        points="50,4 61,38 97,38 68,59 79,93 50,72 21,93 32,59 3,38 39,38"
        fill={color}
      />
    </svg>
  );
}

/* --- sparkle (4-point) -------------------------------------- */
export function Sparkle({ size = 32, color = "currentColor", style }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ display: "inline-block", color, ...style }}
      aria-hidden="true"
    >
      <path
        d="M50 0 L55 45 L100 50 L55 55 L50 100 L45 55 L0 50 L45 45 Z"
        fill={color}
      />
    </svg>
  );
}

/* --- up-right arrow, drawn so phones don't swap in the ↗ emoji --- */
export function ArrowUpRight({ size = "0.9em", style }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "-0.1em", ...style }}
      aria-hidden="true"
    >
      <path d="M4 12 L12 4 M5.5 4 H12 V10.5" />
    </svg>
  );
}

/* --- polaroid ----------------------------------------------- */
export function Polaroid({ tone = "chalk", label, caption, height = 240, className = "", style, onClick }) {
  return (
    <div className={`polaroid ${className}`} style={style} onClick={onClick}>
      <Ph tone={tone} label={label} style={{ height }} className="photo" />
      {caption && <div className="caption">{caption}</div>}
    </div>
  );
}

/* --- washi tape strip --------------------------------------- */
export function Washi({ tone = "thulian", style }) {
  return <div className={`washi ${tone}`} style={style} />;
}

/* --- draggable wrapper --------------------------------------
   Stays inside its own section so it can't wander over other
   content. "tidy up" (TidyButton) sends everything home. */
export function Draggable({ children, initial = { x: 0, y: 0 }, className = "", style, locked = false }) {
  const [pos, setPos] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const ref = useRef(null);
  const startRef = useRef({});

  useEffect(() => {
    const onTidy = () => setPos(initial);
    window.addEventListener("folio:tidy", onTidy);
    return () => window.removeEventListener("folio:tidy", onTidy);
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => {
      const s = startRef.current;
      const dx = Math.max(s.minX, Math.min(s.maxX, e.clientX - s.x));
      const dy = Math.max(s.minY, Math.min(s.maxY, e.clientY - s.y));
      if (Math.abs(e.clientX - s.x) > 3 || Math.abs(e.clientY - s.y) > 3) s.moved = true;
      setPos({ x: s.posX + dx, y: s.posY + dy });
    };
    const onUp = () => {
      setDragging(false);
      // only offer "put photos back" when something actually moved, not on a plain click
      if (startRef.current.moved) window.dispatchEvent(new Event("folio:moved"));
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging]);

  const onDown = (e) => {
    if (e.button !== 0) return;
    if (window.matchMedia("(max-width: 700px)").matches) return;
    e.preventDefault();
    e.stopPropagation();
    const r = ref.current.getBoundingClientRect();
    const sec = ref.current.closest("section")?.getBoundingClientRect() ||
      { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    const pad = 12;
    startRef.current = {
      x: e.clientX, y: e.clientY, posX: pos.x, posY: pos.y,
      minX: Math.min(0, sec.left + pad - r.left), maxX: Math.max(0, sec.right - pad - r.right),
      minY: Math.min(0, sec.top + pad - r.top), maxY: Math.max(0, sec.bottom - pad - r.bottom),
    };
    setDragging(true);
  };

  // locked pieces keep the scrapbook look and position but can't be dragged
  if (locked) {
    return (
      <div className={`scrap locked ${className}`} style={{ ...style, zIndex: style?.zIndex || 1 }}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`scrap draggable ${className}`}
      data-cursor="grab"
      style={{
        ...style,
        transform: `${style?.transform || ""} translate(${pos.x}px, ${pos.y}px)`,
        zIndex: dragging ? 50 : style?.zIndex || 1,
        transition: dragging ? "none" : "transform .5s cubic-bezier(.2,.7,.2,1)",
      }}
      onPointerDown={onDown}
    >
      {children}
    </div>
  );
}

export function TidyButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(true);
    window.addEventListener("folio:moved", on);
    return () => window.removeEventListener("folio:moved", on);
  }, []);
  return (
    <button
      className={`tidy-btn ${show ? "in" : ""}`}
      data-cursor="link"
      onClick={() => { window.dispatchEvent(new Event("folio:tidy")); setShow(false); }}
    >
      ↺ put photos back
    </button>
  );
}

/* --- reveal-on-scroll wrapper ------------------------------- */
export function Reveal({ children, as = "div", delay = 0, className = "", style, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [delay]);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* --- cursor ------------------------------------------------- */
export function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const target = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };
    const onOver = (e) => {
      if (!ringRef.current) return;
      const t = e.target.closest("[data-cursor]");
      ringRef.current.classList.remove("hover", "hover-photo");
      if (t) {
        const kind = t.getAttribute("data-cursor");
        if (kind === "photo") {
          ringRef.current.classList.add("hover-photo");
          if (labelRef.current) labelRef.current.textContent = "VIEW";
        } else {
          ringRef.current.classList.add("hover");
        }
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    let raf;
    const loop = () => {
      ring.current.x += (target.current.x - ring.current.x) * 0.18;
      ring.current.y += (target.current.y - ring.current.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label"></span>
      </div>
    </>
  );
}

/* --- nav ---------------------------------------------------- */
export function Nav() {
  const [wide, setWide] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setWide(window.scrollY < 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);

  const items = [
    ["about", "about"],
    ["projects", "projects"],
    ["experience", "experience"],
    ["gallery", "gallery"],
    ["contact", "contact"],
  ];

  return (
    <nav className={`nav ${wide ? "wide" : ""} ${open ? "open" : ""}`} data-cursor="link">
      <a href="#top" className="nav-mm" onClick={close}>MM</a>
      <span className="nav-spacer" />
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
        data-cursor="link"
      >
        {open ? "close ×" : "menu"}
      </button>
      <div id="nav-links" className="nav-links">
        {items.map(([href, label]) => (
          <a key={href} href={`#${href}`} data-cursor="link" onClick={close}>
            {label}
          </a>
        ))}
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-resume" data-cursor="link" onClick={close}>résumé <ArrowUpRight /></a>
      </div>
      <span className="nav-spacer" />
    </nav>
  );
}
