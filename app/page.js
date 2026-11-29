"use client";

import { useState } from "react";
import { Cursor, Nav, TidyButton } from "./components/shared";
import { Hero, About } from "./components/HeroAbout";
import { Projects } from "./components/Projects";
import { Experience, Gallery, Lightbox, Contact, PHOTOS } from "./components/Sections";

export default function Page() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const open = (i) => setLightboxIdx(i);
  const close = () => setLightboxIdx(null);
  const next = () => setLightboxIdx((i) => (i + 1) % PHOTOS.length);
  const prev = () => setLightboxIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);

  return (
    <>
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Gallery onOpen={open} />
      <Contact />
      <TidyButton />
      {lightboxIdx != null && (
        <Lightbox index={lightboxIdx} onClose={close} onNext={next} onPrev={prev} />
      )}
    </>
  );
}
