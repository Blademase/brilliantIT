"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useInView,
  useSpring,
  useTransform,
  useAnimation,
  type Variants,
} from "framer-motion";
import styles from "./LeaderboardSection.module.scss";

type Row = {
  rank: number;
  model: string;
  avg: number | string;
  arc: number | string;
  hs: number | string;
  mmlu: number | string;
  truthful: number | string;
  wino: number | string;
  gsm8k: number | string;
  usage: string;
  trend: "up" | "down" | "flat";
};

type Props = {
  onEdge?: (dir: "prev" | "next") => void;
};

const baseRows: Row[] = [
  {
    rank: 1,
    model: "davidkim205/Rhea-72b-v0.5",
    avg: 81.22,
    arc: 79.78,
    hs: 91.15,
    mmlu: 77.95,
    truthful: 74.5,
    wino: 87.85,
    gsm8k: 76.12,
    usage: "1,384,193",
    trend: "flat",
  },
  {
    rank: 2,
    model: "MTSAIR/MultiVerse_70B",
    avg: 81.0,
    arc: 78.67,
    hs: 89.77,
    mmlu: 78.22,
    truthful: 75.18,
    wino: 87.53,
    gsm8k: 76.65,
    usage: "1,319,156",
    trend: "up",
  },
  {
    rank: 3,
    model: "SF-Foundation/Ein-72B-v0.11",
    avg: 80.81,
    arc: 76.79,
    hs: 89.02,
    mmlu: 77.2,
    truthful: 79.02,
    wino: 84.06,
    gsm8k: 78.77,
    usage: "1,289,529",
    trend: "flat",
  },
  {
    rank: 4,
    model: "abacusai/Smaug-72B-v0.1",
    avg: 80.48,
    arc: 76.02,
    hs: 89.27,
    mmlu: 77.15,
    truthful: 76.67,
    wino: 85.08,
    gsm8k: 78.7,
    usage: "1,255,720",
    trend: "up",
  },
  {
    rank: 5,
    model: "ibiviblv/alpaca-dragon-72b-v1",
    avg: 79.3,
    arc: 73.89,
    hs: 88.16,
    mmlu: 77.4,
    truthful: 72.69,
    wino: 86.03,
    gsm8k: 77.63,
    usage: "1,239,060",
    trend: "down",
  },
  {
    rank: 6,
    model: "mistralai/Mixtral-8x22B-Instruct-v0.1",
    avg: 79.15,
    arc: 72.7,
    hs: 89.08,
    mmlu: 77.77,
    truthful: 68.14,
    wino: 85.16,
    gsm8k: 82.03,
    usage: "1,208,482",
    trend: "flat",
  },
  {
    rank: 7,
    model: "moreh/MoMo-72B-lora-1.8.7-DPO",
    avg: 78.55,
    arc: 70.82,
    hs: 85.96,
    mmlu: 77.13,
    truthful: 74.71,
    wino: 84.06,
    gsm8k: 78.62,
    usage: "1,205,577",
    trend: "up",
  },
  {
    rank: 8,
    model: "cloudy/TomGrc_FusionNet_34Bx2_MoE_…",
    avg: 77.91,
    arc: 74.06,
    hs: 86.74,
    mmlu: 76.65,
    truthful: 72.24,
    wino: 83.35,
    gsm8k: 74.45,
    usage: "1,199,621",
    trend: "flat",
  },
];
const allRows: Row[] = Array.from({ length: 6 }, (_, k) =>
  baseRows.map((r) => ({ ...r, rank: r.rank + k * baseRows.length })),
).flat();

function Trend({ t }: { t: Row["trend"] }) {
  return (
    <span
      className={[
        styles.trend,
        t === "up" ? styles.up : t === "down" ? styles.down : styles.flat,
      ].join(" ")}
      aria-hidden
    >
      {t === "up" ? "↑" : t === "down" ? "↓" : "—"}
    </span>
  );
}

const rowVariants: Variants = {
  hidden: { opacity: 0, y: -12, filter: "blur(2px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
  hideUp: { opacity: 0, y: -12, filter: "blur(2px)" },
  hideDown: { opacity: 0, y: 12, filter: "blur(2px)" },
};

function RowItem({
  row,
  indexInPage,
  root,
  scrollDir,
}: {
  row: Row;
  indexInPage: number;
  root: Element | null;
  scrollDir: "down" | "up";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, {
    root: root ?? undefined,
    amount: 0.35,
    margin: "120px 0px 120px 0px",
  });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) controls.start("show");
    else controls.start(scrollDir === "up" ? "hideDown" : "hideUp");
  }, [inView, scrollDir, controls]);

  const waveDelay = (indexInPage % 4) * 0.06;

  return (
    <motion.div
      ref={ref}
      className={styles.rowCard}
      variants={rowVariants}
      initial="hidden"
      animate={controls}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: waveDelay,
      }}
    >
      <div className={styles.gridRow}>
        <div className={styles.rankCell}>
          <Trend t={row.trend} />
          <span className={styles.rankText}>{row.rank}</span>
        </div>

        <div className={[styles.cell, styles.model].join(" ")}>{row.model}</div>

        <div className={[styles.cell, styles.center].join(" ")}>{row.avg}</div>
        <div className={[styles.cell, styles.center].join(" ")}>{row.arc}</div>
        <div className={[styles.cell, styles.center].join(" ")}>{row.hs}</div>
        <div className={[styles.cell, styles.center].join(" ")}>{row.mmlu}</div>
        <div className={[styles.cell, styles.center].join(" ")}>
          {row.truthful}
        </div>
        <div className={[styles.cell, styles.center].join(" ")}>{row.wino}</div>
        <div className={[styles.cell, styles.center].join(" ")}>
          {row.gsm8k}
        </div>

        <div className={[styles.cell, styles.right, styles.usage].join(" ")}>
          {row.usage}
        </div>
      </div>
    </motion.div>
  );
}

export default function LeaderboardSection({ onEdge }: Props) {
  const PAGE_SIZE = 8;
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const rowsWrapRef = useRef<HTMLDivElement | null>(null);
  const [rootEl, setRootEl] = useState<Element | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const hasMore = visible < allRows.length;
  const visibleRows = useMemo(() => allRows.slice(0, visible), [visible]);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const root = rowsWrapRef.current ?? undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const [e] = entries;
        if (e.isIntersecting && hasMore && !loading) {
          setLoading(true);
          const t = setTimeout(() => {
            setVisible((v) => Math.min(v + PAGE_SIZE, allRows.length));
            setLoading(false);
          }, 250);
          return () => clearTimeout(t);
        }
      },
      { root, rootMargin: "300px 0px 300px 0px", threshold: 0.01 },
    );
    io.observe(sentinelRef.current);
    return () => io.disconnect();
  }, [hasMore, loading]);

  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 20);
    return () => clearTimeout(t);
  }, []);
  const revealSpring = useSpring(revealed ? 0 : 100, {
    stiffness: 90,
    damping: 26,
  });
  useEffect(() => {
    revealSpring.set(revealed ? 0 : 100);
  }, [revealed, revealSpring]);
  const clipPath = useTransform(
    revealSpring,
    (v) => `inset(${v}% 0% 0% 0% round 12px)`,
  );
  const listY = useTransform(revealSpring, [100, 0], [-16, 0]);
  const listOpacity = useTransform(revealSpring, [100, 0], [0, 1]);

  const [scrollDir, setScrollDir] = useState<"down" | "up">("down");
  const lastScrollTop = useRef(0);
  useEffect(() => {
    const el = rowsWrapRef.current;
    if (!el) return;
    const onScroll = () => {
      const st = el.scrollTop;
      if (st > lastScrollTop.current + 1) setScrollDir("down");
      else if (st < lastScrollTop.current - 1) setScrollDir("up");
      lastScrollTop.current = st;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const canScrollUp = () => {
    const el = rowsWrapRef.current;
    return !!el && el.scrollTop > 0;
  };
  const canScrollDown = () => {
    const el = rowsWrapRef.current;
    return !!el && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
  };
  const atTop = () => !canScrollUp();
  const atBottom = () => !canScrollDown();

  const onWheelCapture: React.WheelEventHandler<HTMLDivElement> = (e) => {
    const dy = e.deltaY;
    if ((dy < 0 && canScrollUp()) || (dy > 0 && canScrollDown())) {
      e.stopPropagation();
    } else {
      if (dy < 0 && atTop()) onEdge?.("prev");
      if (dy > 0 && atBottom()) onEdge?.("next");
    }
  };

  const startY = useRef<number | null>(null);
  const onTouchStart: React.TouchEventHandler<HTMLDivElement> = (e) => {
    startY.current = e.touches[0].clientY;
  };
  const onTouchMoveCapture: React.TouchEventHandler<HTMLDivElement> = (e) => {
    if (startY.current == null) return;
    const dy = e.touches[0].clientY - startY.current; // >0 — жест вниз
    if ((dy > 0 && canScrollUp()) || (dy < 0 && canScrollDown())) {
      e.stopPropagation();
    } else {
      if (dy > 6 && atTop()) onEdge?.("prev");
      if (dy < -6 && atBottom()) onEdge?.("next");
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.topRow}>
          <div className={styles.intro}>
            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              LLM Leaderboard
            </motion.h1>
            <motion.p
              className={styles.lead}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.12 }}
            >
              We evaluate LLMs on key benchmarks using the Eleuther AI, a
              framework to test LLMs on a large number of different evaluation
              tasks.
              <br />
              The higher the score, the better the LLM.
            </motion.p>
          </div>

          <div className={styles.ctaBox}>
            <motion.button
              className={styles.cta}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              Submit your model
            </motion.button>
          </div>
        </div>

        <div className={styles.headRow}>
          <div className={[styles.hcell, styles.center].join(" ")}>#</div>
          <div className={styles.hcell}>Model Name</div>
          <div className={[styles.hcell, styles.center].join(" ")}>Average</div>
          <div className={[styles.hcell, styles.center].join(" ")}>ARC</div>
          <div className={[styles.hcell, styles.center].join(" ")}>
            HellaSwag
          </div>
          <div className={[styles.hcell, styles.center].join(" ")}>MMLU</div>
          <div className={[styles.hcell, styles.center].join(" ")}>
            TruthfulQA
          </div>
          <div className={[styles.hcell, styles.center].join(" ")}>
            Winogrande
          </div>
          <div className={[styles.hcell, styles.center].join(" ")}>GSM8K</div>
          <div className={[styles.hcell, styles.right].join(" ")}>Usage</div>
        </div>

        <motion.div
          className={styles.rows}
          ref={(el) => {
            rowsWrapRef.current = el;
            if (el && rootEl !== el) setRootEl(el);
          }}
          style={{ clipPath, y: listY, opacity: listOpacity }}
          onWheelCapture={onWheelCapture}
          onTouchStart={onTouchStart}
          onTouchMoveCapture={onTouchMoveCapture}
        >
          {visibleRows.map((r, idx) => (
            <RowItem
              key={r.rank}
              row={r}
              indexInPage={idx % PAGE_SIZE}
              root={rootEl}
              scrollDir={scrollDir}
            />
          ))}

          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={`skeleton-${i}`}
                className={`${styles.rowCard} ${styles.skeleton}`}
              >
                <div className={styles.gridRow}>
                  <div className={styles.rankCell}>
                    <span className={styles.shimmerDot} />
                    <span className={styles.shimmer} style={{ width: 18 }} />
                  </div>
                  <div className={styles.cell}>
                    <span className={styles.shimmer} style={{ width: 260 }} />
                  </div>
                  {Array.from({ length: 7 }).map((__, k) => (
                    <div
                      key={k}
                      className={[styles.cell, styles.center].join(" ")}
                    >
                      <span className={styles.shimmer} style={{ width: 56 }} />
                    </div>
                  ))}
                  <div className={[styles.cell, styles.right].join(" ")}>
                    <span className={styles.shimmer} style={{ width: 90 }} />
                  </div>
                </div>
              </div>
            ))}

          <div ref={sentinelRef} className={styles.sentinel} />
        </motion.div>

        <div className={styles.fab} aria-hidden>
          ↓
        </div>
      </div>
    </section>
  );
}
