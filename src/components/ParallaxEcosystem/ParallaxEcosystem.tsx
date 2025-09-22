"use client";

import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import {
  motion,
  useSpring,
  useTransform,
  useScroll,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import styles from "./ParallaxEcosystem.module.scss";

type Logo = { src: string; alt: string };

const logos: Logo[] = [
  { src: "/images/solana.png", alt: "Solana" },
  { src: "/images/arweave.png", alt: "Arweave" },
  { src: "/images/bittensor.png", alt: "Bittensor" },
  { src: "/images/telegram.png", alt: "Telegram" },
  { src: "/images/partner.png", alt: "Partner" },
];

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const rect = el.getBoundingClientRect();
      setW(rect.width || 0);
    });
    ro.observe(el);
    setW(el.getBoundingClientRect().width || 0);
    return () => ro.disconnect();
  }, []);
  return { ref, width: w };
}

export default function ParallaxEcosystem() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const mx = useSpring(0, { stiffness: 90, damping: 14 }); // -1..1
  const my = useSpring(0, { stiffness: 90, damping: 14 });
  const x = useTransform(mx, (v) => v * 18);
  const y = useTransform(my, (v) => v * 12);
  const tilt = useTransform(mx, (v) => v * 2);

  const wobble = useSpring(0, { stiffness: 50, damping: 18 });
  React.useEffect(() => {
    let t = 0;
    let raf = 0;
    const loop = () => {
      t += 0.018;
      wobble.set(Math.sin(t) * 3); // ±3px
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [wobble]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.0, 1.04]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 4]); // deg

  const onMouseMove: React.MouseEventHandler<HTMLElement> = (e) => {
    const el = sectionRef.current as HTMLElement | null;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1
    mx.set(nx * 2 - 1);
    my.set(ny * 2 - 1);
    el?.style.setProperty("--lx", `${nx}`);
    el?.style.setProperty("--ly", `${ny}`);
    el?.style.setProperty("--lint", `0.8`);
  };
  const onMouseLeave = () => {
    const el = sectionRef.current as HTMLElement | null;
    mx.set(0);
    my.set(0);
    el?.style.setProperty("--lint", `0`);
  };

  const trackX = useSpring(0, { stiffness: 120, damping: 20, mass: 0.2 });
  const { ref: measureRef, width: laneWidth } =
    useElementWidth<HTMLDivElement>();

  const wrappedX: MotionValue<number> = useTransform(trackX, (v) => {
    if (!laneWidth) return v;
    let m = v % laneWidth;
    if (m > 0) m -= laneWidth;
    return m;
  });

  const SPEED = 1.2;
  const onWheelCapture: React.WheelEventHandler<HTMLElement> = (e) => {
    trackX.set(trackX.get() + e.deltaY * SPEED);
  };
  const touchY = useRef<number | null>(null);
  const onTouchStart: React.TouchEventHandler<HTMLElement> = (e) => {
    touchY.current = e.touches[0].clientY;
  };
  const onTouchMove: React.TouchEventHandler<HTMLElement> = (e) => {
    const y0 = touchY.current;
    if (y0 == null) return;
    const dy = y0 - e.touches[0].clientY; // вниз(+)
    trackX.set(trackX.get() + dy * SPEED * 0.8);
    touchY.current = e.touches[0].clientY;
  };

  const tripled = useMemo(() => [...logos, ...logos, ...logos], []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      onWheelCapture={onWheelCapture}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.bg} />
      <div className={styles.glow} />
      <img src="/images/ecosystemBlur.png" className={styles.ecoBlur} alt="" />

      <motion.div
        className={styles.planetWrap}
        style={{ x, y, rotate: tilt, scale: zoom }}
      >
        <motion.img
          src="/images/ecoPlanet.png"
          alt=""
          className={styles.planetImg}
          style={{ y: wobble, rotate: spin }}
          draggable={false}
        />
      </motion.div>

      <div className={styles.content}>
        <h2 className={styles.title}>
          Projects integrated into the Arrakis AI Ecosystem
        </h2>

        <div ref={measureRef} className={styles.laneMeasure} aria-hidden>
          {logos.map((l) => (
            <div key={`m-${l.alt}`} className={styles.logoItem}>
              <Image
                src={l.src}
                alt={l.alt}
                width={160}
                height={48}
                className={styles.logoImg}
                unoptimized
              />
            </div>
          ))}
        </div>

        <div className={styles.view} style={{ width: laneWidth || undefined }}>
          <motion.div
            className={styles.lane}
            style={{ x: wrappedX }}
            aria-hidden
          >
            {tripled.map((l, i) => (
              <div key={`${l.alt}-${i}`} className={styles.logoItem}>
                <Image
                  src={l.src}
                  alt={l.alt}
                  width={160}
                  height={48}
                  className={styles.logoImg}
                  unoptimized
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
