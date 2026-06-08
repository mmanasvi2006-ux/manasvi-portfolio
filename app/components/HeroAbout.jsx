import Image from "next/image";
import { Reveal, Draggable, Washi, Ph, Star, Sparkle } from "./shared";

export function Hero() {
  const st = { starTop: 100, starLeft: 33, starSize: 70, starColor: "#8a8a5b" };
  const nt = { noteBottom: -2, noteRight: 12, noteRotate: -5 };
  return (
    <section id="top" className="section hero grain">
      <div className="hero-inner">
        <div className="hero-topbar">
          <span>@manasvi.mathur</span>
          <span>volume i · folio of m.m.</span>
          <span>cs · photography · 2026</span>
        </div>

        <div className="hero-stack">
          <Reveal className="hero-mm">MM</Reveal>
          <Reveal delay={120} className="hero-name">
            manasvi<br />
            <span className="last">mathur</span>
          </Reveal>
          <Reveal delay={240} className="hero-sub">
            <span className="tag">cs student @ unf</span>
            <span className="dot"></span>
            <span className="tag">photographer</span>
            <span className="dot"></span>
            <span className="tag">collector of small moments</span>
          </Reveal>
        </div>

        {/* scrapbook overlays */}
        <Draggable
          className="scrap-photo"
          style={{ top: 80, right: "5%", transform: "rotate(5deg)", width: 230 }}
        >
          <Washi style={{ top: -10, left: 40, transform: "rotate(-8deg)" }} />
          <div className="polaroid">
            <div className="photo" style={{ position: "relative", height: 280 }}>
              <Image
                src="/photos/01010404.jpg"
                alt="self portrait · 2025"
                fill
                sizes="230px"
                style={{ objectFit: "cover", objectPosition: "60% center" }}
                priority
              />
            </div>
            <div className="caption">that's me ✿</div>
          </div>
        </Draggable>

        <Draggable
          className="scrap-photo-2"
          style={{ top: 280, right: "26%", transform: "rotate(-7deg)", width: 170, zIndex: 0 }}
        >
          <Washi tone="olive" style={{ top: -8, right: 20, transform: "rotate(12deg)" }} />
          <div className="polaroid">
            <div className="photo" style={{ position: "relative", height: 200 }}>
              <Image
                src="/photos/DSC08687_Original.jpg"
                alt="film roll 03"
                fill
                sizes="170px"
                style={{ objectFit: "cover", objectPosition: "55% center" }}
              />
            </div>
            <div className="caption">film 03</div>
          </div>
        </Draggable>

        <Draggable
          className="scrap-star-1"
          style={{ top: st.starTop, left: `${st.starLeft}%`, zIndex: 4 }}
        >
          <Star size={st.starSize} color={st.starColor} />
        </Draggable>

        <Draggable
          className="scrap-star-2"
          style={{ bottom: 120, right: "8%" }}
        >
          <Sparkle size={56} color="var(--olive)" />
        </Draggable>

        <Draggable
          className="scrap-note-new"
          style={{ bottom: nt.noteBottom, right: `${nt.noteRight}%`, transform: `rotate(${nt.noteRotate}deg)`, zIndex: 5, position: "absolute" }}
        >
          <div style={{
            background: "var(--burgundy)",
            color: "var(--white)",
            padding: "14px 20px 18px",
            boxShadow: "var(--shadow-soft)",
            maxWidth: 280,
            border: "1px dashed rgba(244, 217, 212, 0.35)",
            position: "relative",
          }}>
            <div style={{
              position: "absolute", top: -10, left: 30,
              width: 80, height: 16,
              background: "var(--pink)",
              backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0 4px, transparent 4px 8px)",
              transform: "rotate(-4deg)", opacity: .9,
            }} />
            <div style={{
              fontFamily: "var(--mono)", fontSize: 10,
              letterSpacing: ".25em", textTransform: "uppercase",
              color: "var(--pink)", marginBottom: 6,
            }}>★ a little note ★</div>
            <div className="hand" style={{
              fontSize: 26, color: "var(--white)",
              lineHeight: 1.05,
            }}>
              hi! welcome to my little<br />corner of the internet ✦
            </div>
            <div style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: "1px dashed rgba(244, 217, 212, 0.4)",
              fontFamily: "var(--hand)",
              fontSize: 20,
              color: "var(--pink)",
              lineHeight: 1.1,
            }}>
              <span style={{
                fontFamily: "var(--mono)",
                fontSize: 10,
                letterSpacing: ".25em",
                textTransform: "uppercase",
                color: "var(--white)",
                marginRight: 6,
              }}>p.s.</span>
              you can drag all the pictures<br />and notes!!! ✿
            </div>
          </div>
        </Draggable>

        <div className="scroll-cue">
          <span className="line"></span>
          scroll · the story begins
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section about grain">
      <div className="about-grid">
        <Reveal className="about-head">
          <div className="about-script">about,</div>
          <div className="about-meet">meet manasvi</div>

          <div className="about-body">
            <p>
              <span className="drop">I</span>
              'm a computer science student at the <em>University of North Florida</em>,
              a photographer by impulse, and a maker of small visual things for as long as
              I can remember. I live in the space where logic meets feeling — terminals on one
              monitor, contact sheets on the other.
            </p>
            <p>
              I love building software that has a <em>point of view</em>: tools that feel
              warm, interfaces that breathe, little experiments that wouldn't exist if I didn't
              make them. When I'm not coding, I'm probably out shooting film, layering
              collages, or arguing with my own taste.
            </p>
          </div>

          <dl className="facts">
            <dt>based in</dt>          <dd>jacksonville, fl</dd>
            <dt>school</dt>            <dd>unf · class of '28</dd>
            <dt>currently</dt>         <dd>building + shooting</dd>
            <dt>shutter of choice</dt> <dd>sony cyber-shot · dsc-h90</dd>
            <dt>caffeine</dt>          <dd>iced vanilla latte</dd>
            <dt>love language</dt>     <dd>well-named variables</dd>
          </dl>
        </Reveal>

        <div className="about-collage">
          <Draggable className="polaroid-stack p1" style={{ top: 40, left: 20, transform: "rotate(-6deg)", width: 240 }}>
            <Washi style={{ top: -10, left: 30, transform: "rotate(-5deg)" }} />
            <div className="polaroid">
              <div className="photo" style={{ position: "relative", height: 300 }}>
                <Image
                  src="/photos/16077338-5C9E-4D8E-B77B-987133D96C83.JPG"
                  alt="me & my cameras"
                  fill
                  sizes="240px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="caption">me & my cameras</div>
            </div>
          </Draggable>

          <Draggable className="polaroid-stack p2" style={{ top: 140, right: 20, transform: "rotate(7deg)", width: 200 }}>
            <Washi tone="pink" style={{ top: -10, right: 20, transform: "rotate(14deg)" }} />
            <div className="polaroid">
              <div className="photo" style={{ position: "relative", height: 250 }}>
                <Image
                  src="/photos/IMG_7495_Original.jpg"
                  alt="late night"
                  fill
                  sizes="400px"
                  style={{ objectFit: "cover", objectPosition: "40% center" }}
                />
              </div>
              <div className="caption">late night ✿</div>
            </div>
          </Draggable>

          <Draggable className="polaroid-stack p3" style={{ bottom: 30, left: 80, transform: "rotate(4deg)", width: 220 }}>
            <Washi tone="olive" style={{ top: -10, left: 30 }} />
            <div className="polaroid">
              <div className="photo" style={{ position: "relative", height: 270 }}>
                <Image
                  src="/photos/IMG_5354.JPG"
                  alt="downtown · nyc"
                  fill
                  sizes="220px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="caption">downtown · nyc</div>
            </div>
          </Draggable>

          <Draggable className="" style={{ position: "absolute", bottom: 60, right: 30, transform: "rotate(-3deg)", zIndex: 4 }}>
            <div className="note-card" style={{
              position: "relative", background: "var(--pink)", padding: "18px 22px",
              width: 240, fontFamily: "var(--hand)", fontSize: 22,
              color: "var(--burgundy)", lineHeight: 1.15,
              boxShadow: "var(--shadow-soft)",
            }}>
              <div style={{
                position: "absolute", top: -12, left: "50%",
                width: 60, height: 16, background: "var(--olive)",
                backgroundImage: "repeating-linear-gradient(45deg, rgba(0,0,0,0.1) 0 3px, transparent 3px 6px)",
                transform: "translateX(-50%) rotate(-2deg)", opacity: .85,
              }} />
              if it's pretty,<br />
              I will probably <br />
              <em>over-engineer</em> it.
            </div>
          </Draggable>

          <div className="star-big"><Star size={90} color="var(--amaranth)" /></div>
          <div className="star-small"><Sparkle size={36} color="var(--olive)" /></div>
        </div>
      </div>
    </section>
  );
}
