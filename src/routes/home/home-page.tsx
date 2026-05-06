'use client';

import Image from 'next/image';
import type { CSSProperties, MouseEvent } from 'react';
import { useRef, useState } from 'react';

import styles from './home-page.module.css';

const featuredWork = [
  'Design systems',
  'Digital products',
  'Front-end builds',
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type FaceStyle = CSSProperties & {
  '--face-focus': number;
  '--split-position': string;
  '--designer-attention': number;
  '--coder-attention': number;
  '--side-drift': string;
  '--designer-panel-x': string;
  '--coder-panel-x': string;
  '--designer-bg-x': string;
  '--coder-bg-x': string;
  '--developer-shift': string;
  '--creative-shift': string;
  '--developer-scale': number;
  '--creative-scale': number;
  '--cursor-x': string;
  '--cursor-y': string;
};

export function HomePage() {
  const [faceFocus, setFaceFocus] = useState(0.5);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const heroRef = useRef<HTMLElement>(null);
  const designerAttention = clamp((1 - faceFocus) * 1.55, 0.44, 1);
  const coderAttention = clamp(faceFocus * 1.55, 0.44, 1);
  const sideDrift = (0.5 - faceFocus) * 20;
  const designerPull = (0.5 - faceFocus) * 120;
  const coderPull = (faceFocus - 0.5) * 120;
  const designerBgPull = (0.5 - faceFocus) * 44;
  const coderBgPull = (faceFocus - 0.5) * 44;
  const developerShift = (faceFocus - 0.5) * -42;
  const creativeShift = (0.5 - faceFocus) * -42;
  const developerScale = 1.02 + faceFocus * 0.12;
  const creativeScale = 1.14 - faceFocus * 0.12;

  const pageStyle: FaceStyle = {
    '--face-focus': faceFocus,
    '--split-position': `${faceFocus * 100}%`,
    '--designer-attention': designerAttention,
    '--coder-attention': coderAttention,
    '--side-drift': `${sideDrift}px`,
    '--designer-panel-x': `${designerPull}px`,
    '--coder-panel-x': `${coderPull}px`,
    '--designer-bg-x': `${designerBgPull}px`,
    '--coder-bg-x': `${coderBgPull}px`,
    '--developer-shift': `${developerShift}px`,
    '--creative-shift': `${creativeShift}px`,
    '--developer-scale': developerScale,
    '--creative-scale': creativeScale,
    '--cursor-x': `${cursor.x}px`,
    '--cursor-y': `${cursor.y}px`,
  };

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (window.innerWidth <= 920) return;
    if (!heroRef.current) return;

    const bounds = heroRef.current.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    const focus = Math.min(0.9, Math.max(0.1, pointerX / bounds.width));

    setFaceFocus(focus);
    setCursor({ x: event.clientX, y: event.clientY, active: true });
  };

  const handlePointerLeave = () => {
    if (window.innerWidth > 920) {
      setFaceFocus(0.5);
    }
    setCursor((current) => ({ ...current, active: false }));
  };

  return (
    <main
      className={styles.page}
      style={pageStyle}
    >
      <section
        ref={heroRef}
        className={styles.hero}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        <header className={styles.header}>
          <a href="/" className={styles.brand}>
            Alan Mendes
          </a>

          <nav className={styles.nav} aria-label="Principal">
            <a href="#about">about</a>
            <a href="#skills">skills</a>
            <a href="#portfolio">portfolio</a>
            <a href="#contact">contact</a>
          </nav>
        </header>

        <div className={styles.heroLayout}>
          <a href="#portfolio" className={`${styles.side} ${styles.sideLeft}`}>
            <h1 className={styles.sideTitle}>designer</h1>
            <p className={styles.sideDescription}>
              Product designer specialising in UI design and design systems.
            </p>
          </a>

          <div className={styles.portrait} aria-label="Retrato dividido de Alan Mendes">
            <div className={styles.paintAccent} aria-hidden="true" />

            <div className={styles.codeBackdrop} aria-hidden="true">
              {'<html>'}
              <br />
              {'height:184px;'}
              <br />
              {'class="jedi"'}
              <br />
              {'CSS3 HTML5'}
              <br />
              {'color:#000;'}
              <br />
              {'jQuery'}
            </div>

            <div className={`${styles.imageLayer} ${styles.imageLayerDeveloper}`}>
              <Image
                src="/images/coder-portrait.png"
                alt="Alan Mendes em retrato natural com fundo de programacao em preto e branco"
                fill
                priority
                sizes="(max-width: 768px) 78vw, 34vw"
                className={`${styles.image} ${styles.imageDeveloper}`}
              />
            </div>

            <div className={`${styles.imageLayer} ${styles.imageLayerCreative}`} aria-hidden="true">
              <Image
                src="/images/designer-portrait.png"
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 78vw, 34vw"
                className={`${styles.image} ${styles.imageCreative}`}
              />
            </div>

            <div className={styles.divider} aria-hidden="true">
              <span className={styles.dividerLine} />
            </div>
          </div>

          <a href="#about" className={`${styles.side} ${styles.sideRight}`}>
            <h2 className={styles.sideTitle}>&lt;coder&gt;</h2>
            <p className={styles.sideDescription}>
              Front end developer who writes clean, elegant and efficient code.
            </p>
          </a>
        </div>


      </section>

      <span
        className={`${styles.cursorDot} ${cursor.active ? styles.cursorDotActive : ''}`}
        aria-hidden="true"
      />

      <section id="portfolio" className={styles.latestWork}>
        <div className={styles.latestWorkIntro}>
          <span className={styles.latestWorkLabel}>My latest work</span>
          <h3 className={styles.latestWorkTitle}>A few projects and experiments.</h3>
        </div>

        <div className={styles.latestWorkGrid}>
          {featuredWork.map((item) => (
            <article key={item} className={styles.workCard}>
              <span className={styles.workCardNumber}>0{featuredWork.indexOf(item) + 1}</span>
              <h4>{item}</h4>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
