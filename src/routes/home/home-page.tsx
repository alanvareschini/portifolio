'use client';

import Image from 'next/image';
import type { CSSProperties, MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';

import { initWebGLScrollLine } from '@/js/modules/webglScrollLine';

import styles from './home-page.module.css';

const featuredWork = [
  'Design systems',
  'Digital products',
  'Front-end builds',
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const percent = (value: number) => `${Number(value.toFixed(3))}%`;
const pixels = (value: number) => `${Number(value.toFixed(3))}px`;

type FaceStyle = CSSProperties & {
  '--face-focus': number;
  '--split-position': string;
  '--designer-image-width': string;
  '--coder-image-width': string;
  '--designer-image-left': string;
  '--coder-image-right': string;
  '--designer-image-offset': string;
  '--coder-image-offset': string;
  '--designer-image-shift': string;
  '--coder-image-shift': string;
  '--designer-bg-left': string;
  '--coder-bg-right': string;
  '--designer-bg-opacity': number;
  '--coder-bg-opacity': number;
  '--designer-attention': number;
  '--coder-attention': number;
  '--cursor-x': string;
  '--cursor-y': string;
};

export function HomePage() {
  const [faceX, setFaceX] = useState(520);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const latestWorkRef = useRef<HTMLElement>(null);
  const webglLineWrapperRef = useRef<HTMLDivElement>(null);
  const webglLineCanvasRef = useRef<HTMLCanvasElement>(null);
  const lineScrollContainerRef = useRef<HTMLDivElement>(null);
  const targetXRef = useRef(520);
  const currentXRef = useRef(520);
  const isTrackingRef = useRef(false);
  const isMountedRef = useRef(false);
  const faceFocus = faceX / 1040;
  const designerAttention = clamp((1040 - faceX) / 520, 0, 1);
  const coderAttention = clamp(faceX / 520, 0, 1);
  const splitPosition = 80 - faceFocus * 60;
  const stageX = faceX;
  const designerImageWidth = clamp(420 + (520 - stageX) * 0.5, 180, 680);
  const coderImageWidth = clamp(420 + (stageX - 520) * 0.5, 180, 680);
  const designerImageLeft = clamp(100 + (520 - stageX) * 0.1, 48, 152);
  const coderImageRight = clamp(100 - (520 - stageX) * 0.1, 48, 152);
  const designerImageShift = (520 - stageX) * 0.035;
  const coderImageShift = (stageX - 520) * 0.035;
  const designerBgLeft = 100 + (520 - stageX) * 0.05;
  const coderBgRight = 100 + (stageX - 520) * 0.05;

  useEffect(() => {
    isMountedRef.current = true;

    const interval = window.setInterval(() => {
      if (!isTrackingRef.current) return;
      if (!isMountedRef.current) return;
      if (typeof window === 'undefined' || typeof document === 'undefined') return;

      currentXRef.current += (targetXRef.current - currentXRef.current) / 12;
      setFaceX(currentXRef.current);
    }, Math.round(1000 / 30));

    return () => {
      isMountedRef.current = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!webglLineWrapperRef.current || !webglLineCanvasRef.current) return undefined;

    return initWebGLScrollLine({
      wrapper: webglLineWrapperRef.current,
      canvas: webglLineCanvasRef.current,
      scrollContainer: lineScrollContainerRef.current ?? undefined,
    });
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(`.${styles.workCard}`);

    if (typeof IntersectionObserver === 'undefined') {
      cards.forEach((card) => {
        card.style.setProperty('--pig-card-progress', '1');
        card.style.setProperty('--pig-card-opacity', '1');
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target as HTMLElement;
          const index = Number(card.dataset.cardIndex ?? 0);
          setTimeout(() => {
            card.style.setProperty('--pig-card-progress', '1');
            card.style.setProperty('--pig-card-opacity', '1');
            card.style.setProperty('--pig-card-shadow-alpha', '0.1');
          }, index * 120);
          observer.unobserve(card);
        });
      },
      { threshold: 0.15 },
    );

    cards.forEach((card, i) => {
      card.dataset.cardIndex = String(i);
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const pageStyle: FaceStyle = {
    '--face-focus': faceFocus,
    '--split-position': percent(splitPosition),
    '--designer-image-width': pixels(designerImageWidth),
    '--coder-image-width': pixels(coderImageWidth),
    '--designer-image-left': pixels(designerImageLeft),
    '--coder-image-right': pixels(coderImageRight),
    '--designer-image-offset': pixels(-designerImageLeft),
    '--coder-image-offset': pixels(-(1040 - coderImageRight - coderImageWidth)),
    '--designer-image-shift': pixels(designerImageShift),
    '--coder-image-shift': pixels(coderImageShift),
    '--designer-bg-left': pixels(designerBgLeft),
    '--coder-bg-right': pixels(coderBgRight),
    '--designer-bg-opacity': designerAttention,
    '--coder-bg-opacity': coderAttention,
    '--designer-attention': designerAttention,
    '--coder-attention': coderAttention,
    '--cursor-x': `${cursor.x}px`,
    '--cursor-y': `${cursor.y}px`,
  };

  const updatePointerTarget = (event: MouseEvent<HTMLElement>) => {
    if (!stageRef.current) return;

    const bounds = stageRef.current.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    targetXRef.current = clamp(pointerX, 0, bounds.width) * (1040 / bounds.width);
  };

  const handlePointerEnter = (event: MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 1140) return;

    isTrackingRef.current = true;
    updatePointerTarget(event);
  };

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 1140) return;

    updatePointerTarget(event);
    setCursor({ x: event.clientX, y: event.clientY, active: true });
  };

  const handlePointerLeave = () => {
    if (window.innerWidth >= 1140) {
      isTrackingRef.current = false;
      targetXRef.current = 520;
      currentXRef.current = 520;
      setFaceX(520);
    }
  };

  const handlePagePointerMove = (event: MouseEvent<HTMLElement>) => {
    setCursor({ x: event.clientX, y: event.clientY, active: true });
  };

  const handlePagePointerLeave = () => {
    setCursor((current) => ({ ...current, active: false }));
  };

  return (
    <main
      className={styles.page}
      style={pageStyle}
      onMouseMove={handlePagePointerMove}
      onMouseLeave={handlePagePointerLeave}
    >
      <section
        ref={heroRef}
        className={styles.hero}
        onMouseLeave={handlePointerLeave}
      >
        <header className={styles.header}>
          <a href="/" className={styles.brand} aria-label="Alan Mendes">
            <span aria-hidden="true">AM</span>
          </a>

          <nav className={styles.nav} aria-label="Principal">
            <a href="#about">about</a>
            <a href="#learn">learn</a>
            <a href="#skills">skills</a>
            <a href="#portfolio">portfolio</a>
            <a href="#blog">blog</a>
            <a href="#contact">contact</a>
          </nav>
        </header>

        <div
          className={styles.heroTrack}
          onMouseEnter={handlePointerEnter}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div ref={stageRef} className={styles.heroLayout}>
            <div className={`${styles.heroBackdrop} ${styles.heroBackdropDesigner}`} aria-hidden="true" />
            <div className={`${styles.heroBackdrop} ${styles.heroBackdropCoder}`} aria-hidden="true" />

            <a href="#portfolio" className={`${styles.side} ${styles.sideLeft}`}>
              <h1 className={styles.sideTitle}>designer</h1>
              <p className={styles.sideDescription}>
                Product designer specialising in UI design and design systems.
              </p>
            </a>

            <div className={styles.portrait} aria-label="Retrato designer e coder de Alan Mendes">
              <div className={styles.portraitBase} aria-hidden="true">
                <Image
                  src="/images/hero_full_1920x720/coder_cutout.png"
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className={styles.portraitImage}
                />
              </div>

              <div className={`${styles.imagePanel} ${styles.imagePanelDesigner}`} aria-hidden="true">
                <Image
                  src="/images/hero_full_1920x720/designer_cutout.png"
                  alt=""
                  width={1040}
                  height={600}
                  priority
                  sizes="100vw"
                  className={`${styles.panelImage} ${styles.panelImageDesigner}`}
                />
              </div>

              <div className={`${styles.imagePanel} ${styles.imagePanelCoder}`} aria-hidden="true">
                <Image
                  src="/images/hero_full_1920x720/coder_cutout.png"
                  alt=""
                  width={1040}
                  height={600}
                  priority
                  sizes="100vw"
                  className={`${styles.panelImage} ${styles.panelImageCoder}`}
                />
              </div>

              <span className={styles.splitLine} aria-hidden="true" />
            </div>

            <a href="#about" className={`${styles.side} ${styles.sideRight}`}>
              <h2 className={styles.sideTitle}>&lt;coder&gt;</h2>
              <p className={styles.sideDescription}>
                Front end developer who writes clean, elegant and efficient code.
              </p>
            </a>
          </div>
        </div>
      </section>

      <span
        className={`${styles.cursorDot} ${cursor.active ? styles.cursorDotActive : ''}`}
        aria-hidden="true"
      />

      <div ref={lineScrollContainerRef} className={styles.lineScrollContainer} aria-hidden="true">
        <div ref={webglLineWrapperRef} className={styles.webglScrollLine}>
          <canvas
            ref={webglLineCanvasRef}
            className={styles.webglScrollLineCanvas}
            id="premiumScrollLineCanvas"
          />
        </div>
      </div>

      <section id="portfolio" ref={latestWorkRef} className={styles.latestWork}>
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
