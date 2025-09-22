"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimation,
  useSpring,
  useTransform,
  animate,
  type MotionValue,
} from "framer-motion";
import styles from "./SaltHeroMetrics.module.scss";

type Props = { onFirstReveal?: () => void };

function useCountUp(finalValue: number, durationMs = 1200, when = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!when) return;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.floor(eased * finalValue));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [finalValue, durationMs, when]);
  return value;
}

const MetricCard: React.FC<{
  label: string;
  value: number;
  delay?: number;
  when: boolean;
}> = ({ label, value, delay = 0, when }) => {
  const controls = useAnimation();
  const counted = useCountUp(value, 1100, when);

  useEffect(() => {
    if (when)
      controls.start({
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.6 },
      });
    else controls.start({ opacity: 0, y: 12, transition: { duration: 0.35 } });
  }, [when, controls, delay]);

  return (
    <motion.div
      className={styles.metric}
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
    >
      <div className={styles.metricCard}>
        <div className={styles.metricValue}>
          {when ? counted.toLocaleString() : "—"}
        </div>
        <div className={styles.metricLabel}>{label}</div>
      </div>
    </motion.div>
  );
};

const bgUrl1 = "/images/hero-1.png";
const bgUrl2 = "/images/hero-2.png";
const planetUrl = "/images/heroPlanet.png";

export default function SaltHeroMetrics({ onFirstReveal }: Props) {
  const [revealed, setRevealed] = useState(false);
  const touchStartY = useRef<number | null>(null);

  const px = useSpring(0, { stiffness: 80, damping: 15 });
  const py = useSpring(0, { stiffness: 80, damping: 15 });
  const x = useTransform(px, (v) => v * 20);
  const yParallax = useTransform(py, (v) => v * 12);
  const rotate = useTransform(px, (v) => v * 2);

  const yFloat = useSpring(0);
  useEffect(() => {
    const controls = animate(yFloat, [0, 6, 0, 4, 0], {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [yFloat]);

  const yLift = useSpring(0, { stiffness: 140, damping: 18 });
  useEffect(() => {
    animate(yLift, revealed ? -150 : 0, {
      type: "spring",
      stiffness: 140,
      damping: 18,
    });
  }, [revealed, yLift]);

  const yPF: MotionValue<number> = useTransform(
    [yParallax, yFloat],
    (latest: readonly number[]) => latest[0] + latest[1],
  );
  const y: MotionValue<number> = useTransform(
    [yPF, yLift],
    (latest: readonly number[]) => latest[0] + latest[1],
  );

  const onMouseMove: React.MouseEventHandler<HTMLElement> = (e) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    px.set(nx);
    py.set(ny);
  };

  const ensureFirstReveal = (next: boolean) => {
    if (!revealed && next) onFirstReveal?.();
    setRevealed(next);
  };

  const onWheelCapture: React.WheelEventHandler<HTMLElement> = (e) => {
    const dy = e.deltaY;
    if (dy > 0 && !revealed) {
      ensureFirstReveal(true);
      e.stopPropagation();
      e.preventDefault();
    } else if (dy < 0 && revealed) {
      setRevealed(false);
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const onTouchStartCapture: React.TouchEventHandler<HTMLElement> = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchMoveCapture: React.TouchEventHandler<HTMLElement> = (e) => {
    const y0 = touchStartY.current;
    if (y0 == null) return;
    const dy = e.touches[0].clientY - y0;
    if (dy < -6 && !revealed) {
      ensureFirstReveal(true);
      e.stopPropagation();
      e.preventDefault();
    } else if (dy > 6 && revealed) {
      setRevealed(false);
      e.stopPropagation();
      e.preventDefault();
    }
  };

  return (
    <section
      className={styles.section}
      onMouseMove={onMouseMove}
      onWheelCapture={onWheelCapture}
      onTouchStartCapture={onTouchStartCapture}
      onTouchMoveCapture={onTouchMoveCapture}
    >
      <img src={bgUrl1} className={styles.bgBlur1} alt="" />
      <img src={bgUrl2} className={styles.bgBlur2} alt="" />
      <div className={styles.bgOverlay} />
      <motion.img
        src={planetUrl}
        className={styles.planet}
        alt=""
        style={{ x, y, rotate }}
        animate={{ scale: [1, 1.005, 1, 1.01, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className={styles.centerWrap}>
        <motion.div
          className={styles.hero}
          initial="initial"
          animate={revealed ? "lifted" : "initial"}
          variants={{
            initial: { y: 0, filter: "blur(0px)" },
            lifted: {
              y: -140,
              transition: { type: "spring", stiffness: 140, damping: 18 },
            },
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className={styles.title}
          >
            <span className={styles.titleLine}>A new economic primitive</span>
            <br />
            <span className={`${styles.titleLine} ${styles.titleLineSecond}`}>
              for funding decentralized AI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className={styles.subtitle}
          >
            We track, rank and pay for the best open-source decentralized LLMs
            to compete against OpenAI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className={styles.ctaRow}
          >
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Buy Salt AI
            </button>
            <button className={`${styles.btn} ${styles.btnGhost}`}>
              Try Now
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.metricsWrap}
          initial={false}
          animate={revealed ? "show" : "hide"}
          variants={{
            show: {
              opacity: 1,
              y: 0,
              pointerEvents: "auto",
              transition: { duration: 0.5 },
            },
            hide: {
              opacity: 0,
              y: 12,
              pointerEvents: "none",
              transition: { duration: 0.4 },
            },
          }}
        >
          <h2 className={styles.metricsTitle}>Live metrics</h2>
          <div className={styles.metricsGrid}>
            <MetricCard label="LLM models" value={1873} when={revealed} />
            <MetricCard
              label="Paid to data scientists"
              value={326734}
              delay={0.1}
              when={revealed}
            />
            <MetricCard
              label="Developers"
              value={6557}
              delay={0.2}
              when={revealed}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
