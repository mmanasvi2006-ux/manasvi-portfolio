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

/* --- draggable wrapper -------------------------------------- */
export function Draggable({ children, initial = { x: 0, y: 0 }, className = "", style }) {
  const [pos, setPos] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0, posX: 0, posY: 0 });

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => {
      const dx = e.clientX - startRef.current.x;
      const dy = e.clientY - startRef.current.y;
      setPos({ x: startRef.current.posX + dx, y: startRef.current.posY + dy });
    };
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [dragging]);

  const onDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    startRef.current = { x: e.clientX, y: e.clientY, posX: pos.x, posY: pos.y };
    setDragging(true);
  };

  return (
    <div
      className={`scrap draggable ${className}`}
      data-cursor="grab"
      style={{
        ...style,
        transform: `${style?.transform || ""} translate(${pos.x}px, ${pos.y}px)`,
        zIndex: dragging ? 50 : style?.zIndex || 1,
        transition: dragging ? "none" : "transform .25s cubic-bezier(.2,.7,.2,1)",
      }}
      onMouseDown={onDown}
    >
      {children}
    </div>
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
  useEffect(() => {
    const onScroll = () => setWide(window.scrollY < 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    ["about", "about"],
    ["projects", "projects"],
    ["experience", "experience"],
    ["gallery", "gallery"],
    ["contact", "contact"],
  ];

  return (
    <nav className={`nav ${wide ? "wide" : ""}`} data-cursor="link">
      <span className="nav-mm">M·M</span>
      <span className="nav-tag">folio · 2026</span>
      <span className="nav-spacer" />
      {items.map(([href, label]) => (
        <a key={href} href={`#${href}`} data-cursor="link">
          {label}
        </a>
      ))}
      <span className="nav-spacer" />
      <span className="nav-tag" style={{ textAlign: "right" }}>★ jacksonville, fl</span>
    </nav>
  );
}
