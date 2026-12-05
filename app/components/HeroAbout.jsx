import Image from "next/image";
import { Reveal, Draggable, Star, Sparkle } from "./shared";
import { AsciiOrchid, Lace } from "./Ornaments";

export function Hero() {
  const st = { starTop: 100, starLeft: 33, starSize: 70, starColor: "#8a8a5b" };
  const nt = { noteBottom: -2, noteRight: 12, noteRotate: -2 };
  return (
    <section id="top" className="section hero grain">
      <div className="hero-inner">
        <div className="hero-orchid"><AsciiOrchid cols={74} rows={54} /></div>

        <div className="hero-stack">
          <Reveal delay={120} className="hero-name">
            manasvi<br />
            <span className="last">mathur</span>
          </Reveal>
          <Reveal delay={240} className="hero-sub">
            <span className="tag">cs student @ unf</span>
            <span className="dot"></span>
            <span className="tag">vr + hci research</span>
            <span className="dot"></span>
            <span className="tag">photographer</span>
          </Reveal>
          <Reveal delay={360} className="hero-intro">
            I like building things people actually use, from VR studies to data models, and I still carry a camera everywhere.
          </Reveal>
          <Reveal delay={480} className="hero-now">
            <span className="now-dot"></span>
            <span className="now-lbl">currently</span>
            <span className="now-val">vr research @ viperlab · unf</span>
          </Reveal>
        </div>

        {/* scrapbook overlays */}
        <Draggable locked
          className="scrap-photo"
          style={{ top: 130, right: "5%", transform: "rotate(2deg)", width: 230 }}
        >
          <div className="arch-frame">
            <div className="photo" style={{ position: "relative", height: 280 }}>
              <Image
                src="/photos/headshot.jpg"
                alt="Headshot of Manasvi Mathur"
                fill
                sizes="230px"
                style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                priority
              />
            </div>
            <div className="caption">that's me</div>
          </div>
        </Draggable>

        <Draggable locked
          className="scrap-photo-2 gg gg-plain"
          style={{ top: 205, right: "calc(5% + 192px)", transform: "rotate(-1.5deg)", width: 320, zIndex: 3 }}
        >
          <video
            className="gg-video"
            src="/photos/golden-gate-loop.mp4"
            poster="/photos/golden-gate.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Manasvi on her phone with the Golden Gate Bridge behind her"
          />
          <div className="gg-cap">golden gate · san francisco</div>
        </Draggable>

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
              'm a computer science student at the <em>University of North Florida</em> and
              a research assistant at UNF's ViperLab, where I build Unity scenes for a VR study
              on how people sense changes to their hand position. Before that I spent a summer
              in the HCI Lab at UWF, testing faster ways to enter eye prescriptions.
            </p>
            <p>
              I'm drawn to wherever <em>technology meets people</em>: this spring my team won the
              Mayo Clinic Datathon with an ICU decision-support model, and at Women in Finance I
              plan professional development programming for members. I also run marketing for the
              Osprey South Asian Association, and I still carry a camera everywhere.
            </p>
          </div>

          <dl className="facts">
            <dt>based in</dt>          <dd>jacksonville, fl</dd>
            <dt>school</dt>            <dd>unf · class of '28</dd>
            <dt>currently</dt>         <dd>vr research @ viperlab</dd>
            <dt>honors</dt>            <dd>dean's list · spring + summer '26</dd>
            <dt>speaks</dt>            <dd>english + hindi</dd>
            <dt>shutter of choice</dt> <dd>sony cyber-shot · dsc-h90</dd>
          </dl>
        </Reveal>

        <div className="about-collage">
          <div className="drag-hint" aria-hidden="true">
            not glued down yet.
            <br />move them around
            <svg viewBox="0 0 60 40" width="46" height="31" className="drag-hint-arrow">
              <path d="M54 4 C 46 22, 30 30, 10 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M17 23 L 9 30 L 18 35" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <Draggable className="polaroid-stack p1" style={{ top: 40, left: 20, transform: "rotate(-2.4deg)", width: 240 }}>
            <div className="polaroid">
              <div className="photo" style={{ position: "relative", height: 300 }}>
                <Image
                  src="/photos/16077338-5C9E-4D8E-B77B-987133D96C83.JPG"
                  alt="Manasvi holding her cameras"
                  fill
                  sizes="240px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="caption">me & my cameras</div>
            </div>
          </Draggable>

          <Draggable className="polaroid-stack p2" style={{ top: 140, right: 20, transform: "rotate(2.8deg)", width: 200 }}>
            <div className="polaroid">
              <div className="photo" style={{ position: "relative", height: 250 }}>
                <Image
                  src="/photos/IMG_7495_Original.jpg"
                  alt="A late-night scene"
                  fill
                  sizes="400px"
                  style={{ objectFit: "cover", objectPosition: "40% center" }}
                />
              </div>
              <div className="caption">late night</div>
            </div>
          </Draggable>

          <Draggable className="polaroid-stack p3" style={{ bottom: 30, left: 80, transform: "rotate(1.6deg)", width: 220 }}>
            <div className="polaroid">
              <div className="photo" style={{ position: "relative", height: 270 }}>
                <Image
                  src="/photos/IMG_5354.JPG"
                  alt="Downtown New York City streets"
                  fill
                  sizes="220px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="caption">downtown · nyc</div>
            </div>
          </Draggable>

        </div>
      </div>
      <Lace color="var(--olive-deep)" />
    </section>
  );
}
