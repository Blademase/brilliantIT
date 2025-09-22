"use client";

import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Parallax, Mousewheel, Pagination } from "swiper/modules";
import type { Swiper as SwiperCore } from "swiper";
import "swiper/css";
import "swiper/css/pagination";

import SaltHeroMetrics from "@/components/SaltHeroMetrics/SaltHeroMetrics";
import ParallaxEcosystem from "@/components/ParallaxEcosystem/ParallaxEcosystem";
import CrowdsourcingSection from "@/components/CrowdsourcingSection/CrowdsourcingSection";
import LeaderboardSection from "@/components/LeaderboardSection/LeaderboardSection";

export default function SlidesDeck() {
  const swiperRef = useRef<SwiperCore | null>(null);
  const [navEnabled, setNavEnabled] = useState(true);

  useEffect(() => {
    const s = swiperRef.current;
    if (!s) return;
    if (navEnabled) {
      s.allowTouchMove = true;
      s.mousewheel?.enable && s.mousewheel.enable();
    } else {
      s.allowTouchMove = false;
      s.mousewheel?.disable && s.mousewheel.disable();
    }
  }, [navEnabled]);

  return (
    <div className="h-screen w-full bg-black">
      <Swiper
        onSwiper={(s) => (swiperRef.current = s)}
        direction="vertical"
        className="h-full"
        speed={900}
        spaceBetween={0}
        parallax
        modules={[Parallax, Mousewheel, Pagination]}
        nested
        mousewheel={{
          forceToAxis: true,
          releaseOnEdges: true,
          thresholdDelta: 60,
          sensitivity: 1,
        }}
        touchReleaseOnEdges
        pagination={{ clickable: true }}
      >
        <SwiperSlide className="!h-full !w-full bg-black">
          <SaltHeroMetrics onFirstReveal={() => setNavEnabled(true)} />
        </SwiperSlide>

        <SwiperSlide className="!h-full !w-full bg-black">
          <ParallaxEcosystem />
        </SwiperSlide>

        <SwiperSlide className="!h-full !w-full bg-black">
          <CrowdsourcingSection />
        </SwiperSlide>

        <SwiperSlide className="!h-full !w-full bg-black">
          <LeaderboardSection
            onEdge={(dir) => {
              const s = swiperRef.current;
              if (!s) return;
              dir === "prev" ? s.slidePrev() : s.slideNext();
            }}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
