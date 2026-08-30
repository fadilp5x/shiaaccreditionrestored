"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  Volume2,
  VolumeX,
  CheckCircle,
  Star,
  Eye,
  Target,
  Heart,
  Award,
  Users,
} from "lucide-react";
import DcsImg from "@/src/assets/images/regenerated_image_1781987060538.png";
import DeenImg from "@/src/assets/images/regenerated_image_1781987062084.png";
import UmeedImg from "@/src/assets/images/regenerated_image_1781987064780.png";
import CasaImg from "@/src/assets/images/regenerated_image_1781987066551.png";
import ManjaadiImg from "@/src/assets/images/regenerated_image_1781987068196.png";
import LimelightHeroImg from "@/src/assets/images/regenerated_image_1781987259292.jpg";
import LimelightIg2Img from "@/src/assets/images/regenerated_image_1781987260863.png";
import LimelightIg3Img from "@/src/assets/images/regenerated_image_1781988536435.webp";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
    instgrm: any;
  }
}

const SlideWrapper = ({
  children,
  isDark = false,
  className = "",
}: {
  children: React.ReactNode;
  isDark?: boolean;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center ${isDark ? "slide-dark bg-[var(--color-navy)] text-[var(--color-paper)]" : "bg-[var(--color-paper)] text-[var(--color-charcoal)]"} ${className}`}
    >
      {/* SHIA persistent logo */}
      <div className="absolute top-8 left-8 z-50">
        <Image referrerPolicy="no-referrer"
          src="https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png"
          alt="SHIA Logo"
          width={80}
          height={80}
          className="w-16 h-auto drop-shadow-md opacity-80"
          unoptimized
        />
      </div>
      {children}
    </motion.div>
  );
};

const assetList = [
  "https://brill.com/fileasset//fileasset/appbar/logo-brill-300x100-transparent-mobile.png",
  "https://dhiu.in/resources/img/uni-logo.png",
  "https://i.ibb.co/0pB8qNRM/sahad-hudawi.jpg",
  "https://i.ibb.co/1G1NywGm/jasirhudawi.jpg",
  "https://i.ibb.co/21QDp86H/swadiq-hudawi.jpg",
  "https://i.ibb.co/27vPC6LH/tahqeeq-new-jpg.jpg",
  "https://i.ibb.co/3y0nKMM4/image.png",
  "https://i.ibb.co/3y0pb189/image.png",
  "https://i.ibb.co/3ynPgFxH/basithhudawi.jpg",
  "https://i.ibb.co/60Fk6xFY/450080513-7493302967446808-6440334388733500531-n.jpg",
  "https://i.ibb.co/7HgFCkh/muhammedhudawi.jpg",
  "https://i.ibb.co/B2FPPcjw/rafeeqaliusthad.jpg",
  "https://i.ibb.co/B5qB13TK/uvaishudawi-vakeri-academic-cordinator.jpg",
  "https://i.ibb.co/C5nDPhw4/shaadhudawi.jpg",
  "https://i.ibb.co/CGk7vxj/image.png",
  "https://i.ibb.co/Cpc7V2Py/image.png",
  "https://i.ibb.co/DHL8sRFF/SHI09118-1-JPG.jpg",
  "https://i.ibb.co/HpHsJt4Y/shaheerali-hudawi.jpg",
  "https://i.ibb.co/JRhf98Xz/image.png",
  "https://i.ibb.co/KjLyMFcV/druvaishudawi.jpg",
  "https://i.ibb.co/LdkjXgGN/image.png",
  "https://i.ibb.co/N2VrSw73/college-wide-angle-JPG.jpg",
  "https://i.ibb.co/N6b3Ww0n/scilab.jpg",
  "https://i.ibb.co/NdsYM9dx/web-logo-123.png",
  "https://i.ibb.co/Ps2rXqsC/491897891-17935710942001763-8235476436704422268-n-removebg-preview.png",
  "https://i.ibb.co/PvPZdXPq/sayedmashurhudawi.jpg",
  "https://i.ibb.co/Q3gYsYGR/image.png",
  "https://i.ibb.co/TM375sD9/computerlab.jpg",
  "https://i.ibb.co/TMNSqQNc/image.png",
  "https://i.ibb.co/XPjYwXx/image.png",
  "https://i.ibb.co/XxvRv11q/image.png",
  "https://i.ibb.co/Y7bxhW9J/saifali-usthad.png",
  "https://i.ibb.co/YFX9NM7s/noorudheen-hudawi.jpg",
  "https://i.ibb.co/b0Y7Kmk/image.png",
  "https://i.ibb.co/ccjWwjr6/college-assemply-hero.jpg",
  "https://i.ibb.co/d0RZ43cr/shakkir-hudawi.jpg",
  "https://i.ibb.co/d0p95BCn/image.png",
  "https://i.ibb.co/d49tf3Wv/sciexperiment.jpg",
  "https://i.ibb.co/gZBM8kKL/image.png",
  "https://i.ibb.co/gpsZgK6/Chat-GPT-Image-Jun-21-2026-03-28-28-PM.png",
  "https://i.ibb.co/hJNP5XJ8/image.png",
  "https://i.ibb.co/hx7KPrSK/62fd8c08-191e-46e1-8c38-9fb54e658e23.png",
  "https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png",
  "https://i.ibb.co/kbVMnTW/image.png",
  "https://i.ibb.co/ns5xczd4/saleemhaji-committe-emmber.jpg",
  "https://i.ibb.co/pBjcHqGM/pengadan-commetee-member.jpg",
  "https://i.ibb.co/prKSGqwM/491897891-17935710942001763-8235476436704422268-n.jpg",
  "https://i.ibb.co/rP71GK5/library.jpg",
  "https://i.ibb.co/tTmCsFJJ/shahid-hudawi.jpg",
  "https://i.ibb.co/twtYwtb1/masjid.jpg",
  "https://i.ibb.co/wF5Lhr2Q/COLLAGE-INAGURATION-8-JPG.jpg",
  "https://i.ibb.co/wZXGXnXh/principal.jpg",
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070",
  "https://www.jalaliya.com/public//files/images/faculties/360x450/em-koya-haji.jpg",
  "https://www.jalaliya.com/theme1/extra-images/abt-thumb.jpg",
  "https://www.jalaliya.com/theme1/img/logo.svg",
  "https://www.mediaoneonline.com/h-upload/2024/03/17/1415263-kuttikkattoor-muslim-orphanage.webp",
  "https://www.snec.in/assets/front/images/logo-new.png",
  "https://yt3.googleusercontent.com/vWkDiSCUrcGrf2-aA9sPrVmwyJXH8dnF8mg__oHvErOXfj_xYewSx2H1yMaYWRxdR-ujisJJ=s160-c-k-c0x00ffffff-no-rj"
];

const YoutubeBg = ({
  videoId,
  startSec,
  endSec,
  isMuted,
}: {
  videoId: string;
  startSec?: number;
  endSec?: number;
  isMuted: boolean;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (!containerRef.current) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId,
        playerVars: {
          controls: 0,
          autoplay: 1,
          mute: isMuted ? 1 : 0,
          start: startSec || 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          disablekb: 1,
          playsinline: 1,
        },
        events: {
          onReady: (e: any) => {
            if (isMuted) e.target.mute();
            else e.target.unMute();
            e.target.seekTo(startSec || 0);
            e.target.playVideo();
          },
          onStateChange: (e: any) => {
            if (e.data === window.YT.PlayerState.PLAYING && endSec) {
              const checkLoop = setInterval(() => {
                if (e.target.getCurrentTime() >= endSec) {
                  e.target.seekTo(startSec || 0);
                }
              }, 250);
              return () => clearInterval(checkLoop);
            }
            if (e.data === window.YT.PlayerState.ENDED && !endSec) {
              e.target.seekTo(startSec || 0);
              e.target.playVideo();
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId, startSec, endSec]);

  useEffect(() => {
    if (playerRef.current && playerRef.current.mute) {
      if (isMuted) playerRef.current.mute();
      else playerRef.current.unMute();
    }
  }, [isMuted]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute left-1/2 top-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 aspect-video scale-150">
        <div ref={containerRef} className="w-full h-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B26]/15 to-[#0B1B26]/65 z-10" />
    </div>
  );
};

const S0 = ({ imagesReady, progress, isMuted, setIsMuted }: any) => {
  return (
    <SlideWrapper isDark className="overflow-hidden">
      <YoutubeBg videoId="fbMYIyu7Wfc" isMuted={isMuted} />

      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/45 to-black/75 z-0" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center h-full w-full max-w-6xl px-8 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mb-6"
        >
          <Image referrerPolicy="no-referrer"
            src="https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png"
            alt="Logo"
            width={80}
            height={80}
            className="mx-auto drop-shadow-2xl opacity-90"
            unoptimized
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mb-6 flex items-center justify-center gap-4 text-[#D9A54D]/80"
        >
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D9A54D]/50"></div>
          <p
            className="font-serif text-2xl md:text-3xl tracking-wider pt-1"
            style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}
            dir="rtl"
          >
            مجمع شمس الهدى الإسلامي
          </p>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#D9A54D]/50"></div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1.2 }}
          className="font-serif text-[4rem] md:text-[6.5rem] lg:text-[7.5rem] font-medium tracking-[-0.03em] mb-1 leading-none uppercase text-white drop-shadow-lg"
        >
          SHAMSUL HUDA
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1.2 }}
          className="font-serif text-[3rem] md:text-[4.5rem] lg:text-[5.5rem] font-medium tracking-wide mb-12 leading-none uppercase text-[#D9A54D] drop-shadow-lg"
        >
          ISLAMIC ACADEMY
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex items-center justify-center w-full max-w-[28rem] mb-12"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D9A54D]/50 to-transparent"></div>
          <div className="w-2 h-2 rotate-45 border border-[#D9A54D]/70 mx-4 rounded-[1px] shadow-[0_0_8px_rgba(217,165,77,0.5)]"></div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D9A54D]/50 to-transparent"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-3 px-8 py-3 border border-[#D9A54D]/30 text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-[#FDFBF7] bg-black/20 backdrop-blur-sm rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="w-4 h-4 rounded-full border border-white/50 flex items-center justify-center p-[2px] opacity-80">
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png"
                alt="Icon"
                width={12}
                height={12}
                unoptimized
                className="grayscale contrast-200 brightness-200"
              />
            </div>
            Affiliated to Darul Huda Islamic University
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 1.5 }}
          className="text-[1.35rem] md:text-[1.65rem] font-serif italic tracking-wide text-white/90 drop-shadow-md pb-8"
        >
          Integrated Scholarship for a Changing World.
        </motion.p>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center justify-center z-20 pointer-events-none gap-6">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="flex items-center justify-center w-[12rem] opacity-60"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D9A54D]/50"></div>
          <div className="w-1.5 h-1.5 rotate-45 border border-[#D9A54D] mx-3"></div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D9A54D]/50"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: imagesReady ? 0.6 : 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/70">
            Press Space
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8 flex items-center z-20 text-sm font-mono tracking-wider">
        {imagesReady ? (
          <div className="flex items-center space-x-2 text-green-400/80">
            <CheckCircle size={16} />
            <span>100%</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2 text-[var(--color-hairline)]/80">
            <div className="w-3.5 h-3.5 border border-t-[var(--color-paper)] border-[var(--color-hairline)]/30 rounded-full animate-spin"></div>
            <span>{progress}%</span>
          </div>
        )}
      </div>

      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-8 left-8 z-50 p-2 rounded-full bg-[var(--color-navy)]/40 hover:bg-[var(--color-navy)]/60 backdrop-blur-sm border border-[var(--color-hairline)]/20 transition-all text-[var(--color-paper)]"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
    </SlideWrapper>
  );
};

const S1 = () => (
  <SlideWrapper className="slide-dark bg-[#0B1B26]">
    <div className="absolute inset-0 z-0">
      <Image referrerPolicy="no-referrer"
        src="https://i.ibb.co/ccjWwjr6/college-assemply-hero.jpg"
        alt="Campus Assembly"
        fill
        className="object-cover"
        unoptimized
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,27,38,0.95) 0%, rgba(11,27,38,0.7) 45%, rgba(11,27,38,0.3) 100%)",
        }}
      />
    </div>

    <div className="relative z-10 w-full h-[100vh] flex flex-col justify-between p-12 md:p-16 lg:p-20">
      {/* Top Header */}
      <div className="flex justify-between items-start w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="w-16 md:w-20"
        >
          {/* Approximate logo placeholder */}
          <Image referrerPolicy="no-referrer"
            src="https://i.ibb.co/NdsYM9dx/web-logo-123.png"
            alt="Logo"
            width={80}
            height={80}
            className="brightness-0 invert opacity-80 mix-blend-screen"
            unoptimized
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center gap-4 border-y border-[#D49A3E]/30 py-2.5 px-6 relative"
        >
          <span className="font-sans text-[12px] md:text-[14px] text-[#D49A3E] uppercase tracking-[0.4em] font-semibold">
            01 <span className="mx-4 text-[#D49A3E]/40 font-light">—</span>{" "}
            PLACE
          </span>
          <div className="absolute left-[30%] -top-1.5 w-1.5 h-1.5 rotate-45 border border-[#D49A3E]/60 bg-[#0B1B26]"></div>
          <div className="absolute left-[30%] -bottom-1.5 w-1.5 h-1.5 rotate-45 border border-[#D49A3E]/60 bg-[#0B1B26]"></div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col justify-end w-full max-w-[90%] md:max-w-[80%] lg:max-w-[70%] mt-auto pb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-[4rem] md:text-[6rem] lg:text-[7.5rem] leading-[0.95] text-[#F8F7F4] tracking-tight mb-8 drop-shadow-2xl"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          Kuttikkattur.
          <br />
          <span className="text-[#D49A3E]">Where Heritage</span>
          <br />
          <span className="text-[#D49A3E]">Meets Purpose</span>
        </motion.h2>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 w-full mt-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-sans text-[1.2rem] md:text-[1.3rem] leading-[1.6] text-white/85 font-light max-w-lg"
          >
            For over four decades, the community's commitment to{" "}
            <em className="text-[#D49A3E] italic font-medium">care</em>,{" "}
            <em className="text-[#D49A3E] italic font-medium">education</em>,
            and <em className="text-[#D49A3E] italic font-medium">service</em>{" "}
            has shaped generations of students.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex items-center gap-10 bg-[#0B1B26]/40 backdrop-blur-sm px-8 py-5 border border-[#D49A3E]/20 rounded-2xl shadow-xl"
          >
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-[#D49A3E]/10 border border-[#D49A3E]/60 flex flex-col items-center justify-center text-[#D49A3E]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[1.75rem] font-medium text-white mb-0.5 leading-none">
                  300
                </span>
                <span className="font-sans text-[13px] tracking-wider text-white/70 uppercase">
                  Students
                </span>
              </div>
            </div>

            <div className="w-px h-12 bg-[#D49A3E]/20" />

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#D49A3E]/10 border border-[#D49A3E]/60 flex flex-col items-center justify-center text-[#D49A3E]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[1.75rem] font-medium text-white mb-0.5 leading-none">
                  22
                </span>
                <span className="font-sans text-[13px] tracking-wider text-white/70 uppercase">
                  Faculty
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="w-full border-t border-[#D49A3E]/30 pt-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="font-sans text-[11px] md:text-[12px] uppercase tracking-[0.3em] text-[#D49A3E] font-semibold"
        >
          ROOTED IN TRADITION. COMMITTED TO THE FUTURE.
        </motion.p>
      </div>
    </div>
  </SlideWrapper>
);

const S2 = () => (
  <SlideWrapper className="slide-dark overflow-hidden bg-[#07261C] flex items-center justify-center relative">
    <motion.div
      initial={{ scale: 1 }}
      animate={{ scale: 1.15 }}
      transition={{
        duration: 20,
        ease: "linear",
        repeat: Infinity,
        repeatType: "mirror",
      }}
      className="absolute inset-0 z-0 origin-center"
    >
      <Image referrerPolicy="no-referrer"
        src="https://i.ibb.co/N2VrSw73/college-wide-angle-JPG.jpg"
        alt="Campus Background"
        fill
        className="object-cover"
        unoptimized
      />
    </motion.div>

    {/* Deep emerald and charcoal overlay, subtle vignette */}
    <div className="absolute inset-0 bg-[#07261C]/85 z-[1] mix-blend-multiply"></div>
    <div className="absolute inset-0 bg-[#07261C]/60 z-[1]"></div>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,38,28,0.8)_100%)] z-[1]"></div>

    {/* Particles effect */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0, 0.5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-1 h-1 bg-white/20 rounded-full top-[20%] left-[30%]"
      />
      <motion.div
        animate={{ y: [0, -30, 0], opacity: [0, 0.3, 0] }}
        transition={{
          duration: 7,
          delay: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-1.5 h-1.5 bg-white/20 rounded-full top-[40%] left-[70%]"
      />
      <motion.div
        animate={{ y: [0, -25, 0], opacity: [0, 0.4, 0] }}
        transition={{
          duration: 6,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-0.5 h-0.5 bg-white/30 rounded-full top-[60%] left-[20%]"
      />
      <motion.div
        animate={{ y: [0, -40, 0], opacity: [0, 0.6, 0] }}
        transition={{
          duration: 8,
          delay: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-1 h-1 bg-white/20 rounded-full top-[80%] left-[80%]"
      />
    </div>

    <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 md:px-12 max-w-[100rem] mx-auto text-center gap-4 md:gap-8 pb-12 pt-16">
      <div className="flex flex-col items-center justify-center mt-[-1rem] md:mt-[-2rem]">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          className="font-sans text-[10px] md:text-[13px] uppercase tracking-[0.4em] text-[#F5F3EE]/70 font-semibold mb-[-2rem] md:mb-[-3rem] z-10"
        >
          FOUNDED IN
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1.5, ease: "easeOut" }}
          className="text-[#F5F3EE] leading-none tracking-tight text-[7rem] md:text-[12rem] lg:text-[14rem] font-light"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          2016
        </motion.h2>
      </div>

      <div className="flex flex-col items-center gap-8 md:gap-12 mt-2 lg:mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <p className="font-sans text-[9px] md:text-[11px] uppercase tracking-[0.25em] text-[#F5F3EE]/50 mb-3 md:mb-4">
            BY THE
          </p>
          <span
            className="text-[#F5F3EE] leading-[1.3] text-[1.6rem] md:text-[3rem] lg:text-[3.5rem] font-medium"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Kuttikkattur Muslim
            <br className="hidden md:block" />
            Yatheemkhana Committee
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8, duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <p className="font-sans text-[9px] md:text-[12px] uppercase tracking-[0.3em] text-[#F5F3EE]/60 mb-2 md:mb-6">
            IN ACADEMIC PARTNERSHIP WITH
          </p>
          <div className="relative w-48 h-16 sm:w-64 sm:h-20 md:w-96 md:h-28 mt-2">
            <Image referrerPolicy="no-referrer"
              src="https://dhiu.in/resources/img/uni-logo.png"
              alt="Darul Huda Islamic University Logo"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="mt-12 md:mt-16 pt-8 border-t border-white/10 w-[150px] md:w-[200px] flex justify-center"
      >
        <p className="font-sans text-[8px] md:text-[10px] uppercase tracking-[0.6em] text-[#F5F3EE]/40 -mr-[0.6em]">
          KUTTIKKATTUR • KERALA
        </p>
      </motion.div>
    </div>
  </SlideWrapper>
);

const S3 = () => (
  <SlideWrapper isDark>
    <motion.div
      initial={{ y: "0%" }}
      animate={{ y: "-5%" }}
      transition={{
        duration: 25,
        ease: "linear",
        repeat: Infinity,
        repeatType: "mirror",
      }}
      className="absolute inset-x-0 inset-y-[-5%] z-0 pointer-events-none"
    >
      <Image referrerPolicy="no-referrer"
        src="https://i.ibb.co/N2VrSw73/college-wide-angle-JPG.jpg"
        alt="Campus Background"
        fill
        className="object-cover opacity-80"
        unoptimized
      />
    </motion.div>
    <div className="absolute inset-0 bg-[#0B1B26]/60 z-0" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B26]/90 via-transparent to-[#0B1B26]/90 z-0" />

    <div className="relative z-20 w-full max-w-[80rem] px-8 flex flex-col items-center justify-center h-full pt-4 pb-8 mx-auto">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center space-y-3 mb-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mb-4 w-12 h-16 relative"
        >
          <Image referrerPolicy="no-referrer"
            src="https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png"
            alt="Shamsul Huda Logo"
            fill
            className="object-contain drop-shadow-2xl"
            unoptimized
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center gap-4 text-[#D9A54D] uppercase tracking-widest text-[11px] font-medium mb-2"
        >
          <div className="w-6 h-[1px] bg-[#D9A54D]/50"></div>
          <span>02</span>
          <div className="w-4 h-[1px] bg-[#D9A54D]/50"></div>
          <span>Our Purpose</span>
          <div className="w-6 h-[1px] bg-[#D9A54D]/50"></div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-serif text-[3.5rem] md:text-[4.5rem] text-white tracking-wide mb-2 mt-0 leading-tight"
        >
          Vision & <span className="text-[#D9A54D]">Mission</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex justify-center items-center mb-4"
        >
          <div className="w-10 h-[1px] bg-[#D9A54D]/60"></div>
          <div className="w-1.5 h-1.5 rotate-45 border border-[#D9A54D] mx-2 shadow-[0_0_5px_rgba(217,165,77,0.5)]"></div>
          <div className="w-10 h-[1px] bg-[#D9A54D]/60"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-white/90 text-[1.05rem] md:text-[1.15rem] font-medium tracking-wide max-w-2xl leading-relaxed mt-2"
        >
          We cultivate scholars who are grounded in Qur'anic wisdom
          <br />
          and equipped to engage the challenges of the modern world.
        </motion.p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full max-w-[75rem]">
        {/* Card 1: Vision */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#FAF8F2] p-10 md:p-14 border border-[#0E4B35]/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col group overflow-hidden"
        >
          {/* Accent Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full h-1.5 bg-[#C89B4B] origin-left"
          />

          <div className="relative z-10 flex flex-col text-left">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="font-serif text-[2.2rem] md:text-[2.6rem] mb-6 text-[#0E4B35] leading-tight"
            >
              Our Vision
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-[#0E4B35]/80 leading-[1.8] font-light text-[1.05rem]"
            >
              To develop an Islamic educational framework in order to prepare
              religious scientists ('Ulama) who acquire, practice and propagate
              Islam, and To be a center for intellectual leadership for holistic
              empowerment of society rooted in moral values and principles and
              to offer a comprehensive educational system to provide
              opportunities for students of different walks of the society
              instilled with skill and values.
            </motion.p>
          </div>
        </motion.div>

        {/* Card 2: Mission */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#0E4B35] p-10 md:p-14 border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col group overflow-hidden"
        >
          {/* Accent Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full h-1.5 bg-[#C89B4B] origin-left"
          />

          <div className="relative z-10 flex flex-col text-left">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="font-serif text-[2.2rem] md:text-[2.6rem] mb-6 text-white leading-tight"
            >
              Our Mission
            </motion.h3>

            <motion.ul
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-white/85 leading-[1.8] font-light text-[0.95rem] flex flex-col gap-3 list-none pl-0 relative"
            >
              {[
                "To develop an innovative system of Islamic education capable at grooming a group of 'Ulema' who can spread the message of Islam throughout the world.",
                "To promote propagators of Islam who would be talented in religious and modern teachings and could understand the new challenges that the religion has been facing.",
                "To impart the Islamic religious education combined with modern sciences among its products as to help them in facilitating widespread propagation of Islam.",
                "To create a spiritual environment that instills within students the love and subservience to the Almighty Allah.",
                "To provide quality and holistic education that would help to sharpen students' capabilities and ensure their all-round improvement in spiritual, social, psychological as well as intellectual spheres all of which guided by Islamic principles and teachings",
              ].map((item, idx) => (
                <li key={idx} className="relative pl-6">
                  <span className="absolute left-0 top-[0.6rem] w-2 h-2 rounded-full border border-[#C89B4B] bg-[#C89B4B]/20"></span>
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </div>
  </SlideWrapper>
);

const S4 = () => (
  <SlideWrapper className="bg-[#FAF8F5] relative overflow-hidden flex items-center justify-center">
    {/* Geometric Diamond Background Pattern */}
    <div
      className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage: `linear-gradient(45deg, transparent 49%, #000 49%, #000 51%, transparent 51%), linear-gradient(-45deg, transparent 49%, #000 49%, #000 51%, transparent 51%)`,
        backgroundSize: "40px 40px",
      }}
    ></div>

    <div className="max-w-[80rem] w-full px-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24 mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="flex-1 max-w-[38rem]"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-sans text-[11px] text-[#D0963E] uppercase tracking-[0.2em] font-semibold">
            04 <span className="mx-2">—</span> PRINCIPAL'S WORD
          </span>
        </motion.div>

        <div className="text-[4rem] leading-none text-[#D0963E] font-serif mb-2 italic -ml-2">
          “
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-serif text-[2.1rem] md:text-[2.4rem] leading-[1.3] text-[#1A1A1A] mb-12 tracking-tight"
        >
          We do not merely educate — we <br />
          <em className="text-[#1A4531] italic">cultivate.</em> Our students are
          rooted in <br />
          Qur'anic wisdom and prophetic <br />
          tradition, and entirely capable of <br />
          navigating the intellectual shifts of <br />
          the century ahead.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex items-center gap-6"
        >
          <div className="w-12 h-[2px] bg-[#D0963E]"></div>
          <div className="flex flex-col">
            <span className="font-serif text-[#1A1A1A] font-bold text-lg mb-0.5">
              Unais Hudawi O K
            </span>
            <span className="text-gray-500 text-[10px] uppercase tracking-widest font-medium">
              Principal & Academic Dean
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-[30rem] h-[38rem] flex-shrink-0 relative overflow-hidden rounded-[6px] shadow-xl border !border-[#D0963E]/40 p-0 m-0"
      >
        <Image referrerPolicy="no-referrer"
          src="https://i.ibb.co/wZXGXnXh/principal.jpg"
          alt="Principal"
          fill
          className="object-cover !m-0 !p-0"
          unoptimized
        />

        {/* Subtle Corner Accents exactly like reference */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#D0963E]/60 pointer-events-none"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#D0963E]/60 pointer-events-none"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#D0963E]/60 pointer-events-none"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#D0963E]/60 pointer-events-none"></div>
      </motion.div>
    </div>
  </SlideWrapper>
);

const S5 = () => (
  <SlideWrapper isDark>
    <div className="absolute inset-0 z-0">
      <Image referrerPolicy="no-referrer"
        src="https://www.mediaoneonline.com/h-upload/2024/03/17/1415263-kuttikkattoor-muslim-orphanage.webp"
        alt="Yatheemkhana"
        fill
        className="object-cover opacity-60"
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B26]/35 to-[#0B1B26]/85" />
    </div>
    <div className="relative z-20 max-w-7xl w-full px-8 h-full flex flex-col justify-center pt-20">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1 text-left"
        >
          <div className="inline-block px-3 py-1 mb-6 border border-[var(--color-gold)]/50 rounded-full text-xs uppercase tracking-widest text-[var(--color-gold)]">
            The Origin Point
          </div>
          <h2 className="font-serif text-4xl leading-tight mb-6">
            The Kuttikkattur Muslim{" "}
            <em className="text-[var(--color-gold)]">Orphanage</em>
          </h2>
          <p className="text-lg font-light leading-relaxed text-[var(--color-paper)]/80 mb-6">
            For four decades, the Yatheemkhana has cared for orphaned and
            underserved children in Kuttikkattur. It was this founding
            committee's deep-rooted vision for integrated education that
            eventually gave rise to Shamsul Huda Islamic Academy itself,
            extending a legacy of compassion into profound intellectual
            cultivation.
          </p>
        </motion.div>

        <div className="flex-1 w-full mt-10 md:mt-0 flex flex-col pt-12 items-center">
          {/* Main Founder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-12 flex flex-col items-center"
          >
            <div className="framed-image w-64 h-[22rem] md:w-72 md:h-[26rem] mb-5 border-4 border-white/10 shadow-2xl relative overflow-hidden">
              <Image referrerPolicy="no-referrer"
                src="https://www.jalaliya.com/public//files/images/faculties/360x450/em-koya-haji.jpg"
                alt="E.M Koya Haji"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="text-center">
              <h3 className="font-serif text-2xl mb-1 text-[var(--color-paper)]">
                E.M Koya Haji
              </h3>
              <p className="tracking-widest uppercase text-sm text-[var(--color-gold)] font-medium">
                Founder
              </p>
            </div>
          </motion.div>

          <div className="w-full h-px bg-white/10 mb-10 max-w-lg" />

          {/* Committee Board */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-6 w-full max-w-2xl px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="framed-image w-44 h-52 sm:w-36 sm:h-44 md:w-44 md:h-52 mb-4 transition-transform duration-500 group-hover:-translate-y-2 relative overflow-hidden shadow-xl border-2 border-white/5">
                <Image referrerPolicy="no-referrer"
                  src="https://i.ibb.co/pBjcHqGM/pengadan-commetee-member.jpg"
                  alt="Pengadan"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  unoptimized
                />
              </div>
              <h3 className="font-serif text-[1.1rem] leading-tight mb-1 text-[var(--color-paper)]">
                Pengadan
                <br />
                Muhammed Haji
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#A2A9B0]">
                President
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="framed-image w-44 h-52 sm:w-36 sm:h-44 md:w-44 md:h-52 mb-4 transition-transform duration-500 group-hover:-translate-y-2 relative overflow-hidden shadow-xl border-2 border-white/5">
                <Image referrerPolicy="no-referrer"
                  src="https://i.ibb.co/ns5xczd4/saleemhaji-committe-emmber.jpg"
                  alt="Saleem Haji"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  unoptimized
                />
              </div>
              <h3 className="font-serif text-[1.1rem] leading-tight mb-1 text-[var(--color-paper)] mt-auto">
                Saleem Haji
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#A2A9B0]">
                General Secretary
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="framed-image w-44 h-52 sm:w-36 sm:h-44 md:w-44 md:h-52 mb-4 transition-transform duration-500 group-hover:-translate-y-2 bg-[#0B1B26] relative overflow-hidden shadow-xl border-2 border-white/5">
                <Image referrerPolicy="no-referrer"
                  src="https://i.ibb.co/d0p95BCn/image.png"
                  alt="Yousuf Haji"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  unoptimized
                />
              </div>
              <h3 className="font-serif text-[1.1rem] leading-tight mb-1 text-[var(--color-paper)] mt-auto">
                Yousuf Haji
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#A2A9B0]">
                Treasurer
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

const S6 = () => (
  <SlideWrapper className="bg-[#FAF8F5]">
    <div className="absolute inset-0 z-0 opacity-[0.03]">
      <Image referrerPolicy="no-referrer"
        src="https://i.ibb.co/hx7KPrSK/62fd8c08-191e-46e1-8c38-9fb54e658e23.png"
        alt="Geometric Background"
        fill
        className="object-cover"
        unoptimized
      />
    </div>
    <div className="relative z-20 w-full max-w-7xl px-8 flex flex-col items-center pt-24 pb-16">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-[10px] uppercase tracking-[0.2em] text-[#C9852E] font-mono mb-6 text-center shadow-sm"
      >
        06 — Our Academic Institutions
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0E3D2D] text-center max-w-3xl mb-16 leading-tight drop-shadow-sm"
      ></motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col bg-white rounded border border-[#0E3D2D]/10 overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="h-56 relative overflow-hidden bg-gray-50 flex items-center justify-center border-b border-[#0E3D2D]/5">
            <Image referrerPolicy="no-referrer"
              src="https://www.jalaliya.com/theme1/extra-images/abt-thumb.jpg"
              alt="Kuttikkattur Muslim Orphanage"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              unoptimized
            />
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="inline-flex px-3 py-1.5 border border-[#C9852E]/30 text-[#C9852E] text-[9px] uppercase tracking-[0.15em] font-medium rounded-full mb-5 w-max">
              KMO
            </div>
            <h3 className="font-serif text-[1.4rem] font-medium text-[#0E3D2D] mb-4 leading-snug">
              Kuttikkattur Muslim Orphanage
            </h3>
            <p className="text-[13px] leading-[1.8] text-gray-600 font-serif">
              The founding mission behind everything else on this page. For four
              decades, KMO has cared for orphaned and underserved children in
              Kuttikkattur — and it was this same committee's vision for
              integrated education that eventually gave rise to Shamsul Huda
              Islamic Academy itself.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col bg-white rounded border border-[#0E3D2D]/10 overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="h-56 relative overflow-hidden bg-white flex items-center justify-center p-12 border-b border-[#0E3D2D]/5">
            <Image referrerPolicy="no-referrer"
              src="https://www.snec.in/assets/front/images/logo-new.png"
              alt="SNEC"
              className="object-contain w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"
              fill
              unoptimized
            />
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="inline-flex px-3 py-1.5 border border-[#C9852E]/30 text-[#C9852E] text-[9px] uppercase tracking-[0.15em] font-medium rounded-full mb-5 w-max">
              SNEC
            </div>
            <h3 className="font-serif text-[1.4rem] font-medium text-[#0E3D2D] mb-4 leading-snug">
              Shamsul Ulama Women's Academy
            </h3>
            <p className="text-[13px] leading-[1.8] text-gray-600 font-serif">
              Operating under the same parent committee, SNEC extends the
              integrated education model to female students — pairing core
              Islamic sciences with modern academic subjects, and building
              toward a new generation of Muslim women scholars.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col bg-white rounded border border-[#0E3D2D]/10 overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="h-56 relative overflow-hidden bg-white flex items-center justify-center p-12 border-b border-[#0E3D2D]/5">
            <Image referrerPolicy="no-referrer"
              src="https://www.jalaliya.com/theme1/img/logo.svg"
              alt="Jalaliyya"
              className="object-contain w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"
              fill
              unoptimized
            />
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="inline-flex px-3 py-1.5 border border-[#C9852E]/30 text-[#C9852E] text-[9px] uppercase tracking-[0.15em] font-medium rounded-full mb-5 w-max">
              JWAC
            </div>
            <h3 className="font-serif text-[1.4rem] font-medium text-[#0E3D2D] mb-4 leading-snug">
              Jalaliyya Women's Arabic College
            </h3>
            <p className="text-[13px] leading-[1.8] text-gray-600 font-serif">
              Established in 1998 as a registered society for the religious and
              socio-cultural development of the orphan Muslim girl child in
              Kuttikkattoor, Kozhikode. The college began on a charity basis,
              born from the committee's vision for women's education —
              especially for orphans.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </SlideWrapper>
);

const facultyRoster = [
  {
    name: "Unais Hudawi",
    role: "Principal",
    img: "https://i.ibb.co/wZXGXnXh/principal.jpg",
  },
  {
    name: "Sahad Hudawi",
    role: "Vice Principal",
    img: "https://i.ibb.co/0pB8qNRM/sahad-hudawi.jpg",
  },
  {
    name: "Suhail Hudawi",
    role: "HoD",
    img: "https://i.ibb.co/3y0pb189/image.png",
  },
  {
    name: "Sayyid Mashhoor Hudawi",
    role: "HoS",
    img: "https://i.ibb.co/PvPZdXPq/sayedmashurhudawi.jpg",
  },
  {
    name: "Uvais Hudawi",
    role: "Academic Assistant",
    img: "https://i.ibb.co/B5qB13TK/uvaishudawi-vakeri-academic-cordinator.jpg",
  },
  {
    name: "Muhammed Hudawi",
    role: "Outreach Coordinator",
    img: "https://i.ibb.co/7HgFCkh/muhammedhudawi.jpg",
  },
  {
    name: "Rafeeq Hudawi",
    role: "Staff Secretary",
    img: "https://i.ibb.co/B2FPPcjw/rafeeqaliusthad.jpg",
  },
  {
    name: "Saifali Hudawi",
    role: "Admin",
    img: "https://i.ibb.co/Y7bxhW9J/saifali-usthad.png",
  },
  {
    name: "Jasir Hudawi",
    role: "Hizb Coordinator",
    img: "https://i.ibb.co/1G1NywGm/jasirhudawi.jpg",
  },
  {
    name: "Shakkir Hudawi",
    role: "ILM Coordinator",
    img: "https://i.ibb.co/d0RZ43cr/shakkir-hudawi.jpg",
  },
  {
    name: "Rizwan Hudawi",
    role: "IT & Library",
    img: "https://i.ibb.co/DHL8sRFF/SHI09118-1-JPG.jpg",
  },
  {
    name: "Dr. Uvais Hudawi",
    role: "Lecturer",
    img: "https://i.ibb.co/KjLyMFcV/druvaishudawi.jpg",
  },
  {
    name: "Basith Hudawi",
    role: "Lecturer",
    img: "https://i.ibb.co/3ynPgFxH/basithhudawi.jpg",
  },
  {
    name: "Shaheerali Faizy",
    role: "Lecturer",
    img: "https://i.ibb.co/HpHsJt4Y/shaheerali-hudawi.jpg",
  },
  {
    name: "Swadiq Hudawi",
    role: "Lecturer",
    img: "https://i.ibb.co/21QDp86H/swadiq-hudawi.jpg",
  },
  {
    name: "Noorudheen Hudawi",
    role: "Lecturer",
    img: "https://i.ibb.co/YFX9NM7s/noorudheen-hudawi.jpg",
  },
  {
    name: "Shahid Hudawi",
    role: "Lecturer",
    img: "https://i.ibb.co/tTmCsFJJ/shahid-hudawi.jpg",
  },
  {
    name: "Aboobacker Shad Hudawi",
    role: "Lecturer",
    img: "https://i.ibb.co/C5nDPhw4/shaadhudawi.jpg",
  },
];

const S7 = () => {
  return (
    <SlideWrapper className="bg-[#FDFBF9] relative overflow-hidden flex items-center justify-center">
      {/* Background Ornament/Mosque Watermark - generic pattern to emulate reference depth */}
      <div className="absolute -left-10 bottom-0 w-[40rem] h-[50rem] opacity-[0.03] pointer-events-none flex items-end">
        <Image referrerPolicy="no-referrer"
          src="https://i.ibb.co/hx7KPrSK/62fd8c08-191e-46e1-8c38-9fb54e658e23.png"
          alt="Mosque Pattern"
          fill
          className="object-cover object-bottom-left"
          unoptimized
        />
      </div>

      <div className="relative z-20 flex w-full max-w-[85rem] h-[90vh] mx-auto p-12 gap-16 items-center">
        {/* Left Side: Text and Leadership */}
        <div className="w-[45%] flex flex-col justify-between h-[95%]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-2"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <span className="font-sans text-[11px] text-[#D0963E] uppercase tracking-[0.2em] font-semibold">
                  07 <span className="mx-2">—</span> FACULTY
                </span>
              </div>
              {/* Small Diamond Ornaments */}
              <div className="flex items-center gap-1 opacity-50">
                <div className="w-1.5 h-1.5 rotate-45 bg-[#D0963E]"></div>
                <div className="w-2.5 h-0.5 bg-[#D0963E]"></div>
                <div className="w-1.5 h-1.5 rotate-45 bg-[#D0963E]"></div>
              </div>
            </div>

            <h2 className="font-serif text-[3.8rem] lg:text-[4.5rem] text-[#1A4531] leading-[1.05] tracking-tight drop-shadow-sm">
              <span className="text-[#1A4531]">A Faculty of</span>
              <br />
              <span className="text-[#D0963E]">Scholarship,</span>
              <br />
              <span className="text-[#D0963E] opacity-70">Leadership,</span>
              <br />
              <span className="text-[#1A4531]">
                and <span className="text-[#D0963E]">Service</span>.
              </span>
            </h2>

            {/* Divider with ornament */}
            <div className="flex items-center justify-center my-8 max-w-sm">
              <div className="h-[1px] bg-[#D0963E]/30 flex-1"></div>
              <div className="w-2 h-2 rotate-45 border border-[#D0963E] mx-1 flex items-center justify-center">
                <div className="w-1 h-1 bg-[#D0963E]"></div>
              </div>
              <div className="h-[1px] bg-[#D0963E]/30 flex-1"></div>
            </div>

            <p className="text-[1.05rem] leading-[1.7] text-[#4A4A4A] font-serif max-w-[28rem]">
              More than 20 faculty members, mentors, and coordinators serve
              across academics, welfare, student life, and institutional
              development.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col mt-4"
          >
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#1A4531] mb-6">
              Leadership Council
            </h3>

            {/* Leadership Items */}
            <div className="flex flex-col gap-5">
              {[
                {
                  name: "UNAIS HUDAWI O K",
                  role: "Principal & Academic Dean",
                  img: "https://i.ibb.co/wZXGXnXh/principal.jpg",
                },
                {
                  name: "SAHAD HUDAWI",
                  role: "Vice Principal",
                  img: "https://i.ibb.co/0pB8qNRM/sahad-hudawi.jpg",
                },
                {
                  name: "SAYYID MASHHOOR HUDAWI",
                  role: "Head of Sharia Studies",
                  img: "https://i.ibb.co/PvPZdXPq/sayedmashurhudawi.jpg",
                },
                {
                  name: "SUHAIL HUDAWI",
                  role: "Head of Department",
                  img: "https://i.ibb.co/3y0pb189/image.png",
                },
              ].map((leader, i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 border-b border-[#D0963E]/10 pb-4 relative group"
                >
                  <div className="w-[3.5rem] h-[3.5rem] rounded-full overflow-hidden shrink-0 border-2 border-white shadow-md relative">
                    <Image referrerPolicy="no-referrer"
                      src={leader.img}
                      alt={leader.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="font-serif text-[#1A1A1A] font-bold text-[1.05rem] tracking-tight">
                      {leader.name}
                    </span>
                    <span className="text-[#D0963E] text-[10px] uppercase tracking-widest font-medium">
                      {leader.role}
                    </span>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-4 text-[#D0963E]">
                    <div className="w-1.5 h-1.5 rotate-45 bg-[#D0963E]"></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex gap-4 mt-6"
          >
            <div className="flex-1 rounded-[16px] bg-[#FAF3E6]/60 border border-[#D0963E]/20 p-4 flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D0963E]/40 flex items-center justify-center text-[#D0963E] shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[#1A4531] font-bold text-lg leading-tight">
                  22
                </span>
                <span className="font-sans text-[10px] text-[#4A4A4A] tracking-wider uppercase">
                  Faculty & Coordinators
                </span>
              </div>
            </div>

            <div className="flex-1 rounded-[16px] bg-[#FAF3E6]/60 border border-[#D0963E]/20 p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D0963E]/40 flex items-center justify-center text-[#D0963E] shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[#1A4531] font-bold text-lg leading-tight">
                  One Mission
                </span>
                <span className="font-sans text-[10px] text-[#4A4A4A] tracking-wider">
                  Nurturing minds. Building society.
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Giant Poster (with elegant double-border frame from reference) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-[55%] h-[95%] relative flex items-center justify-center bg-white rounded-[24px] shadow-xl border border-[#000]/5 p-2 shrink-0"
        >
          {/* Double border inner styling using a nested div for exact reference matching */}
          <div className="w-full h-full border-[1.5px] border-[#D0963E]/60 rounded-[18px] relative overflow-hidden">
            {/* Small corner ornaments to match reference */}
            <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-[#D0963E]/20 z-10"></div>
            <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#D0963E]/20 z-10"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-[#D0963E]/20 z-10"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full bg-[#D0963E]/20 z-10"></div>

            {/* Poster Image */}
            <div className="absolute inset-2 rounded-xl overflow-hidden bg-[#592D6A]">
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/CGk7vxj/image.png"
                alt="Staff Council"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </motion.div>
      </div>
    </SlideWrapper>
  );
};

const S8 = () => {
  return (
    <SlideWrapper className="slide-dark flex items-center bg-[#0B1B26]">
      <div className="absolute inset-0 z-0">
        <YoutubeBg
          videoId="fbMYIyu7Wfc"
          startSec={167}
          endSec={188}
          isMuted={true}
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(11,27,38,0.65) 0%, rgba(11,27,38,0.50) 40%, rgba(11,27,38,0.10) 70%, rgba(11,27,38,0) 100%)",
          }}
        />
      </div>

      <div className="relative z-20 w-full max-w-[85rem] mx-auto px-12 md:px-16 lg:px-20 grid grid-cols-12 gap-8 h-[90vh]">
        {/* LEFT COMPOSITION - 60% */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-start h-full pt-[12vh]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="flex items-center mb-8"
          >
            <div className="w-8 mr-4 mb-1">
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/NdsYM9dx/web-logo-123.png"
                alt="Logo"
                width={32}
                height={32}
                className="brightness-0 invert opacity-80 mix-blend-screen"
                unoptimized
              />
            </div>
            <span className="font-sans text-[11px] text-[#D49A3E] uppercase tracking-[0.2em] font-semibold flex items-center">
              08 <span className="mx-3 text-[#D49A3E]/40 font-light">—</span>{" "}
              STUDENT LIFE & CAMPUS JOURNEY
            </span>
            <div className="h-[1px] bg-[#D49A3E]/30 w-16 ml-4"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-serif text-[4rem] lg:text-[4.8rem] leading-[1.05] text-[#F8F7F4] tracking-tight mb-6 drop-shadow-md"
          >
            A campus
            <br />
            that breathes
            <br />
            <em className="text-[#D49A3E] font-medium italic">learning,</em>
            <br />
            <em className="text-[#D49A3E] font-medium italic">fellowship</em>
            <br />
            and{" "}
            <em className="text-[#D49A3E] font-medium italic">tradition.</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex items-center my-6 max-w-sm"
          >
            <div className="w-1.5 h-1.5 rotate-45 border border-[#D49A3E]/80 flex items-center justify-center mr-3 bg-[#0B1B26]"></div>
            <div className="h-[1px] bg-[#D49A3E]/30 flex-1"></div>
            <div className="w-1.5 h-1.5 rotate-45 border border-[#D49A3E]/80 flex items-center justify-center ml-3 bg-[#0B1B26]"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-sans text-[1.1rem] leading-[1.7] text-white/80 font-light max-w-md mb-12"
          >
            From classrooms to conversations,
            <br />
            from books to brotherhood —<br />
            every moment shapes a scholar
            <br />
            and a servant of the Ummah.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex items-center gap-10 mt-auto"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D49A3E]/40 flex items-center justify-center text-[#D49A3E]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[1.3rem] font-medium text-white mb-0.5 leading-none">
                  300
                </span>
                <span className="font-sans text-[11px] tracking-wide text-white/70">
                  Students
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D49A3E]/40 flex items-center justify-center text-[#D49A3E]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[1.2rem] font-medium text-white mb-0.5 leading-none">
                  Vibrant
                </span>
                <span className="font-sans text-[11px] tracking-wide text-white/70">
                  Learning
                  <br />
                  Environment
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#D49A3E]/40 flex items-center justify-center text-[#D49A3E]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-[1.2rem] font-medium text-white mb-0.5 leading-none">
                  Strong
                </span>
                <span className="font-sans text-[11px] tracking-wide text-white/70">
                  Community
                  <br />
                  Bond
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bottom tag line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="mt-14 max-w-[85%] border-b border-[#D49A3E]/30 pb-3 flex items-center justify-between"
          >
            <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#D49A3E] font-medium">
              BUILDING SCHOLARS. STRENGTHENING COMMUNITIES.
            </p>
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D49A3E]"></div>
          </motion.div>
        </div>

        {/* RIGHT COMPOSITION - 40% */}
        <div className="col-span-12 lg:col-span-5 h-[85vh] relative flex flex-col justify-center items-end mt-[2.5vh]">
          {/* Scrollable container mapped to scale 0.65 to fit vertically */}
          <div className="h-full w-[450px] overflow-visible preserve-3d">
            <div className="flex flex-col gap-8 transform-gpu scale-[0.70] origin-top-right w-[400px] absolute right-0 top-0 pb-[100px]">
              {/* Embed 1 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="relative bg-white p-2 rounded-xl shadow-2xl border border-white/20 ml-auto"
              >
                {/* Islamic frame wrapper */}
                <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-4 h-[70%] border-y border-l border-[#D49A3E]/40 flex items-center -ml-1">
                  <div className="w-2 h-2 rotate-45 bg-[#D49A3E] absolute -left-1"></div>
                </div>
                <div className="rounded-lg overflow-hidden relative z-10 w-[350px]">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink="https://www.instagram.com/p/DSktNJfk1yK/"
                    data-instgrm-version="14"
                    style={{
                      background: "#FFF",
                      border: 0,
                      margin: 0,
                      maxWidth: 350,
                      minWidth: 280,
                      padding: 0,
                      width: "100%",
                    }}
                  ></blockquote>
                </div>
              </motion.div>

              {/* Embed 2 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="relative bg-white p-2 rounded-xl shadow-2xl border border-white/20 ml-auto"
              >
                <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-4 h-[70%] border-y border-l border-[#D49A3E]/40 flex items-center -ml-1">
                  <div className="w-2 h-2 rotate-45 bg-[#D49A3E] absolute -left-1"></div>
                </div>
                <div className="rounded-lg overflow-hidden relative z-10 w-[350px]">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink="https://www.instagram.com/p/DQpOi7JE9sS/"
                    data-instgrm-version="14"
                    style={{
                      background: "#FFF",
                      border: 0,
                      margin: 0,
                      maxWidth: 350,
                      minWidth: 280,
                      padding: 0,
                      width: "100%",
                    }}
                  ></blockquote>
                </div>
              </motion.div>

              {/* Embed 3 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="relative bg-white p-2 rounded-xl shadow-2xl border border-white/20 ml-auto"
              >
                <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-4 h-[70%] border-y border-l border-[#D49A3E]/40 flex items-center -ml-1">
                  <div className="w-2 h-2 rotate-45 bg-[#D49A3E] absolute -left-1"></div>
                </div>
                <div className="rounded-lg overflow-hidden relative z-10 w-[350px]">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink="https://www.instagram.com/p/DQcKstSkxBG/"
                    data-instgrm-version="14"
                    style={{
                      background: "#FFF",
                      border: 0,
                      margin: 0,
                      maxWidth: 350,
                      minWidth: 280,
                      padding: 0,
                      width: "100%",
                    }}
                  ></blockquote>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

const S9 = () => {
  return (
    <SlideWrapper className="bg-[#FAF8F2] overflow-hidden">
      <div className="relative z-20 w-full max-w-[90rem] px-6 lg:px-12 flex flex-col pt-16 pb-16 mx-auto h-full">
        {/* Header section */}
        <div className="flex flex-col mb-10 shrink-0">
          <div className="flex justify-between items-end w-full mb-4">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-[12px] uppercase tracking-[0.3em] text-[#0E4B35] font-medium mb-6 flex items-center gap-4"
              >
                <span>09</span>{" "}
                <span className="w-12 h-[1px] bg-[#C9852E]/60"></span>{" "}
                <span className="text-[#C9852E]">ACHIEVEMENTS</span>
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-serif font-medium leading-[1] text-[#0E4B35] tracking-tight mb-2"
                style={{ fontSize: "clamp(60px, 6.5vw, 100px)" }}
              >
                Our Proud <span className="text-[#C9852E]">Achievements.</span>
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-right pb-4 border-b border-[#C9852E]/30 hidden lg:block pr-8"
            >
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#C9852E] font-medium mb-1">
                Academic Excellence{" "}
                <span className="text-[#0E4B35]/30 mx-2">•</span> Student
                Leadership <span className="text-[#0E4B35]/30 mx-2">•</span>{" "}
                Global Learning
              </p>
            </motion.div>
          </div>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 flex-1 w-full min-h-0">
          {/* Card: SSU */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row bg-[#FAF8F2] rounded-[24px] border border-[#C9852E]/20 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            {/* Left side info */}
            <div className="w-full sm:w-[55%] p-8 lg:p-10 flex flex-col justify-start bg-[#0F3B8F] text-white relative">
              <div className="flex justify-between items-start mb-8 w-full relative z-10">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm overflow-hidden border border-white/10 shrink-0">
                  <img
                    src="https://i.ibb.co/60Fk6xFY/450080513-7493302967446808-6440334388733500531-n.jpg"
                    alt="SSU Logo"
                    className="w-[90%] h-[90%] object-contain rounded-full"
                  />
                </div>
                <span className="text-[12px] font-sans tracking-widest text-[#FAF8F2]/60">
                  01
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="font-serif text-[2rem] lg:text-[2.5rem] xl:text-[2.8rem] leading-[1.1] mb-2 font-medium">
                  SSU
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9852E] mb-6 border-b border-white/20 pb-4">
                  Shamsul Huda Students Union
                </p>
              </div>
              <p className="font-serif text-[14px] lg:text-[15px] leading-[1.6] text-white/90 max-w-sm mt-auto pb-2 relative z-10">
                Empowering student leadership through representation, events,
                and campus development.
              </p>
            </div>
            {/* Right side Image */}
            <div className="w-full sm:w-[45%] relative bg-gray-200 min-h-[200px] sm:min-h-full">
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/N2VrSw73/college-wide-angle-JPG.jpg"
                alt="SSU"
                fill
                className="object-cover scale-[1.03]"
                unoptimized
              />
            </div>
          </motion.div>

          {/* Card: DCS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row bg-[#FAF8F2] rounded-[24px] border border-[#C9852E]/20 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            <div className="w-full sm:w-[55%] p-8 lg:p-10 flex flex-col justify-start bg-[#0E4B35] text-white relative">
              <div className="flex justify-between items-start mb-6 w-full relative z-10">
                <div className="w-14 h-14 rounded-full bg-[#FAF8F2] flex items-center justify-center p-1 shadow-sm overflow-hidden border border-white/10 shrink-0">
                  <img
                    src="https://i.ibb.co/prKSGqwM/491897891-17935710942001763-8235476436704422268-n.jpg"
                    alt="DCS Logo"
                    className="w-[90%] h-[90%] object-contain rounded-full"
                  />
                </div>
                <span className="text-[12px] font-sans tracking-widest text-[#FAF8F2]/60">
                  02
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="font-serif text-[1.8rem] lg:text-[2.2rem] xl:text-[2.4rem] leading-[1.1] mb-2 font-medium pr-2">
                  Department of Civilizational Studies
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9852E] mb-5 border-b border-white/20 pb-4 mt-2">
                  Kuttikkattur
                </p>
              </div>
              <p className="font-serif text-[14px] lg:text-[15px] leading-[1.6] text-white/90 max-w-sm mt-auto pb-2 relative z-10 pr-2">
                Advancing research and dialogue to understand civilizations
                through an Islamic worldview.
              </p>
            </div>
            <div className="w-full sm:w-[45%] relative bg-gray-200 min-h-[200px] sm:min-h-full">
              <Image referrerPolicy="no-referrer"
                src={DcsImg}
                alt="DCS"
                fill
                className="object-cover scale-[1.03]"
                placeholder="blur"
              />
            </div>
          </motion.div>

          {/* Card: Limelight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row bg-[#FAF8F2] rounded-[24px] border border-[#C9852E]/20 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            <div className="w-full sm:w-[55%] p-8 lg:p-10 flex flex-col justify-start bg-[#A8282C] text-white relative">
              <div className="flex justify-between items-start mb-8 w-full relative z-10">
                <div className="w-14 h-14 rounded-full bg-[#FAF8F2] flex items-center justify-center p-2.5 shadow-sm overflow-hidden border border-white/10 shrink-0">
                  <img
                    src="https://i.ibb.co/NdsYM9dx/web-logo-123.png"
                    alt="Limelight Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[12px] font-sans tracking-widest text-[#FAF8F2]/60">
                  03
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="font-serif text-[2rem] lg:text-[2.5rem] xl:text-[2.8rem] leading-[1.1] mb-2 font-medium">
                  The Limelight
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9852E] mb-6 border-b border-white/20 pb-4">
                  Online
                </p>
              </div>
              <p className="font-serif text-[14px] lg:text-[15px] leading-[1.6] text-white/90 max-w-sm mt-auto pb-2 relative z-10">
                A student-run academic magazine that brings ideas, reflections,
                and insight to light.
              </p>
            </div>
            <div className="w-full sm:w-[45%] relative bg-[#F4F1EA] min-h-[200px] sm:min-h-full">
              <Image referrerPolicy="no-referrer"
                src={LimelightHeroImg}
                alt="Limelight"
                fill
                className="object-cover scale-[1.03]"
                placeholder="blur"
              />
            </div>
          </motion.div>

          {/* Card: CasaDeEspañol */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row bg-[#FAF8F2] rounded-[24px] border border-[#C9852E]/20 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            <div className="w-full sm:w-[55%] p-8 lg:p-10 flex flex-col justify-start bg-[#D57A1F] text-white relative">
              <div className="flex justify-between items-start mb-8 w-full relative z-10">
                <div className="w-14 h-14 rounded-full bg-[#FAF8F2] flex items-center justify-center p-1.5 shadow-sm overflow-hidden border border-white/10 shrink-0">
                  <img
                    src="https://yt3.googleusercontent.com/vWkDiSCUrcGrf2-aA9sPrVmwyJXH8dnF8mg__oHvErOXfj_xYewSx2H1yMaYWRxdR-ujisJJ=s160-c-k-c0x00ffffff-no-rj"
                    alt="CasaDeEspañol Logo"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <span className="text-[12px] font-sans tracking-widest text-[#FAF8F2]/60">
                  04
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="font-serif text-[1.8rem] lg:text-[2.2rem] xl:text-[2.5rem] leading-[1.1] mb-2 font-medium mr-[-10px] break-words">
                  CasaDeEspañol
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF8F2]/70 mb-6 border-b border-[#FAF8F2]/30 pb-4 pr-4">
                  Spanish Language Academy
                </p>
              </div>
              <p className="font-serif text-[14px] lg:text-[15px] leading-[1.6] text-white/90 max-w-sm mt-auto pb-2 relative z-10 pr-2">
                Bridging cultures and opening doors through the language of
                connection.
              </p>
            </div>
            <div className="w-full sm:w-[45%] relative bg-gray-200 min-h-[200px] sm:min-h-full">
              <Image referrerPolicy="no-referrer"
                src={CasaImg}
                alt="CasaDeEspañol"
                fill
                className="object-cover scale-[1.03]"
                placeholder="blur"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </SlideWrapper>
  );
};

const S_SSU = () => {
  const [activeMomentIdx, setActiveMomentIdx] = useState(0);

  const moments = [
    "https://i.ibb.co/wF5Lhr2Q/COLLAGE-INAGURATION-8-JPG.jpg",
    "https://i.ibb.co/ccjWwjr6/college-assemply-hero.jpg",
    "https://i.ibb.co/N2VrSw73/college-wide-angle-JPG.jpg",
  ];

  return (
    <SlideWrapper
      isDark
      className="bg-[#030d1a] relative overflow-hidden flex flex-col justify-between p-12"
    >
      <div className="absolute inset-0 bg-[#030d1a] h-full w-full z-0 pointer-events-none" />
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-blue-900/15 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-blue-900/10 blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 w-full h-full max-w-[85rem] mx-auto flex flex-col justify-start overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pr-1">
        <div className="w-full flex items-center justify-between border-b border-white/10 pb-4 mb-4 mt-1">
          <div className="flex items-center gap-3">
            <Image referrerPolicy="no-referrer"
              src="https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png"
              alt="SSU Logo"
              width={36}
              height={36}
              className="w-9 h-9"
              unoptimized

            />
            <div className="flex flex-col text-left leading-none">
              <span className="font-serif font-bold text-sm tracking-widest text-[#FAF8F5]">
                <span className="text-[#C9852E]">SSU</span> SHAMSUL HUDA
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#FAF8F5]/60 font-semibold mt-1">
                STUDENTS&apos; UNION
              </span>
            </div>
          </div>
          <div className="flex flex-col text-right leading-none text-xs font-mono">
            <span className="text-[#C9852E] uppercase tracking-wide">
              SINCE 2016
            </span>
            <span className="text-[#FAF8F5]/60 uppercase tracking-widest mt-1 text-[8.5px]">
              KUTTIKKATTUR, CALICUT
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 items-center py-2 mb-4">
          <div className="col-span-12 lg:col-span-5 text-left flex flex-col justify-center">
            <h1 className="font-serif text-[3.25rem] md:text-[4rem] xl:text-[4.75rem] leading-[0.95] tracking-tight font-bold text-[#fafafa] mb-4">
              SHAPING
              <br />
              <span className="text-blue-500 font-extrabold shadow-blue-500/10 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                STUDENT
              </span>
              <br />
              LEADERS.
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[2.5px] bg-red-600"></span>
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C9852E]/90 font-bold">
                SHAMSUL HUDA STUDENTS&apos; UNION
              </span>
            </div>

            <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed max-w-sm">
              Cultivating the voices of tomorrow, elevating ideas that matter,
              and building a community guided by integrated scholastic
              excellence and outstanding leadership.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="relative w-full h-[280px] grid grid-cols-3 gap-3 p-2 bg-[#020912]/80 rounded-2xl border border-white/5 shadow-2xl">
              <div className="relative rounded-lg overflow-hidden border border-white/10 group">
                <Image referrerPolicy="no-referrer"
                  src="https://i.ibb.co/ccjWwjr6/college-assemply-hero.jpg"
                  alt="SSU Image 1"
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-500"
                  unoptimized

                />
              </div>

              <div className="relative rounded-lg overflow-hidden border-2 border-[#D49A3E]/40 shadow-xl group">
                <Image referrerPolicy="no-referrer"
                  src="https://i.ibb.co/wF5Lhr2Q/COLLAGE-INAGURATION-8-JPG.jpg"
                  alt="SSU Image 2"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized

                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-2.5 bg-[#030d1a]/85 border border-[#D49A3E]/30 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-widest text-[#FAF8F5] font-mono leading-none">
                  Student Leadership
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden border border-white/10 group">
                <Image referrerPolicy="no-referrer"
                  src="https://i.ibb.co/N2VrSw73/college-wide-angle-JPG.jpg"
                  alt="SSU Image 3"
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-500"
                  unoptimized

                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#051121] py-3.5 px-6 border border-blue-500/20 rounded-xl flex flex-wrap items-center justify-between shadow-[0_0_25px_rgba(59,130,246,0.15)] gap-4 mb-4">
          {[
            {
              icon: <Users className="text-blue-400 w-4 h-4" />,
              label: "Intellectual Inquiry",
              value: "Debates",
            },
            {
              icon: <Star className="text-blue-400 w-4 h-4" />,
              label: "Knowledge In Action",
              value: "Workshops",
            },
            {
              icon: <Award className="text-blue-400 w-4 h-4" />,
              label: "Purpose Driven",
              value: "Campaigns",
            },
            {
              icon: <Heart className="text-blue-400 w-4 h-4" />,
              label: "Vibrant Culture",
              value: "Culture Nights",
            },
            {
              icon: <CheckCircle className="text-blue-400 w-4 h-4" />,
              label: "Community Impact",
              value: "Outreach",
            },
          ].map((metric, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 shadow-[0_0_8px_rgba(59,130,246,0.2)]">
                {metric.icon}
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[9px] uppercase tracking-[0.1em] text-[#FAF8F5]/50 font-sans font-semibold mb-1">
                  {metric.value}
                </span>
                <span className="text-[13px] font-bold text-blue-400 font-sans tracking-tight leading-none">
                  {metric.label}
                </span>
              </div>
              {i < 4 && (
                <div className="h-6 w-[1px] bg-white/5 ml-4 hidden lg:block"></div>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-6 pt-2 pb-4">
          <div className="col-span-12 md:col-span-3 text-left">
            <h3 className="font-serif text-sm font-semibold text-white mb-4 tracking-wider border-b border-white/10 pb-2">
              OUR JOURNEY
            </h3>
            <div className="relative pl-5 border-l border-blue-500/20 flex flex-col gap-5">
              {[
                {
                  year: "2016",
                  text: "The beginning — A small step towards a big change.",
                },
                {
                  year: "2020",
                  text: "Growing stronger — More programs, more impact, more voices.",
                },
                {
                  year: "2024",
                  text: "Leading the way — A legacy of leadership and service continues.",
                },
              ].map((item, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#030d1a] border-2 border-blue-500 flex items-center justify-center shadow-[0_0_6px_rgba(59,130,246,0.5)]">
                    <div className="w-1 h-1 rounded-full bg-blue-400 group-hover:scale-125 transition-transform"></div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-blue-400 tracking-wider inline-block leading-none mb-1">
                    {item.year}
                  </span>
                  <p className="text-[11px] text-[#FAF8F5]/80 leading-relaxed font-sans">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 text-left">
            <h3 className="font-serif text-sm font-semibold text-white mb-4 tracking-wider border-b border-white/10 pb-2">
              CAMPAIGNS & EVENTS
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                "https://i.ibb.co/N6s9QZ2z/015-DYyqdwp-Ru-D.jpg",
                "https://i.ibb.co/ZzzzWVc6/image.png",
                "https://i.ibb.co/vCXYwPmz/image.png",
                "https://i.ibb.co/997LRqzK/image.png",
                "https://i.ibb.co/8nYWLbmF/image.png",
                "https://i.ibb.co/M5SnkKmn/image.png",
              ].map((url, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] relative rounded overflow-hidden border border-white/10 group cursor-pointer shadow hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-300"
                >
                  <Image referrerPolicy="no-referrer"
                    src={url}
                    alt={`Campaign poster ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized

                  />
                  <div className="absolute inset-0 bg-blue-900/15 opacity-100 group-hover:bg-transparent transition-all"></div>
                </div>
              ))}
            </div>
            <button className="flex items-center gap-2 mt-3.5 text-[9px] uppercase font-sans tracking-[0.2em] text-[#C9852E] hover:text-[#FAF8F5] transition-colors font-semibold leading-none">
              <span>VIEW ALL EVENTS</span>
              <span className="text-xs">&rarr;</span>
            </button>
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col gap-4 text-left">
            <div>
              <h3 className="font-serif text-sm font-semibold text-white mb-3 tracking-wider border-b border-white/10 pb-1.5">
                MOMENTS THAT MATTER
              </h3>
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 shadow-lg group">
                <Image referrerPolicy="no-referrer"
                  src={moments[activeMomentIdx]}
                  alt="SSU Moments"
                  fill
                  className="object-cover"
                  unoptimized

                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                <div className="absolute bottom-2 right-2 flex gap-1 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMomentIdx(
                        (prev) => (prev - 1 + moments.length) % moments.length,
                      );
                    }}
                    className="p-1 px-2 text-[10px] rounded bg-black/60 shadow hover:bg-blue-600 transition-colors text-white"
                  >
                    &larr;
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMomentIdx((prev) => (prev + 1) % moments.length);
                    }}
                    className="p-1 px-2 text-[10px] rounded bg-black/60 shadow hover:bg-blue-600 transition-colors text-white"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-sm font-semibold text-white mb-3 tracking-wider border-b border-white/10 pb-1.5">
                VOICES OF SSU
              </h3>
              <div className="bg-[#051121]/80 border border-white/5 p-4 rounded-xl flex flex-col gap-3 relative overflow-hidden">
                <span className="absolute -right-2 -top-5 text-[4rem] leading-none text-blue-500/10 font-serif font-bold">
                  “
                </span>
                <p className="font-serif text-[11px] leading-relaxed italic text-[#FAF8F5]/95 relative z-10 pr-4">
                  &ldquo;SSU gave me the confidence to stand before an audience
                  and the purpose to lead with impact.&rdquo;
                </p>
                <div className="flex items-center gap-2.5 border-t border-white/5 pt-2.5 mt-0.5">
                  <div className="w-8 h-8 rounded-full relative overflow-hidden border border-[#D49A3E]/40 bg-zinc-600 shrink-0">
                    <Image referrerPolicy="no-referrer"
                      src="https://i.ibb.co/0pB8qNRM/sahad-hudawi.jpg"
                      alt="Muhammed Shihab"
                      fill
                      className="object-cover"
                      unoptimized

                    />
                  </div>
                  <div className="flex flex-col text-left font-sans leading-none">
                    <span className="text-[10px] font-bold text-[#FAF8F5]">
                      MUHAMMED SHIHAB
                    </span>
                    <span className="text-[8px] uppercase tracking-widest text-[#C9852E] mt-1 font-semibold">
                      General Secretary 2024-25
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full mt-auto pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-sans text-white/40 pb-2 select-none">
          <div className="flex items-center gap-2">
            <span className="text-[#FAF8F5]/30">STAY CONNECTED</span>
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white/5 border border-white/10 text-[10px] px-2.5 py-1 rounded focus:outline-none focus:border-blue-500 w-36 text-white"
            />
            <button className="bg-[#CC3B3E] hover:bg-red-600 text-white text-[9px] font-bold px-2.5 py-1 rounded transition-colors uppercase leading-none">
              SUBSCRIBE
            </button>
          </div>

          <p className="italic font-serif text-[12.5px] text-[#C9852E]/90">
            ideas become voices. <span className="text-white/20 mx-1.5">•</span>
            Voices become leaders.{" "}
            <span className="text-white/20 mx-1.5">•</span>
            Leaders shape communities.
          </p>

          <div className="flex items-center gap-2.5">
            <span className="text-[#FAF8F5]/30">FOLLOW SSU</span>
            <div className="flex gap-2">
              <span className="hover:text-blue-400 cursor-pointer text-[9px] font-bold">
                INSTAGRAM
              </span>
              <span className="hover:text-blue-400 cursor-pointer text-[9px] font-bold">
                YOUTUBE
              </span>
              <span className="hover:text-blue-400 cursor-pointer text-[9px] font-bold">
                FACEBOOK
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

const S10 = () => {
  return (
    <SlideWrapper className="overflow-hidden">
      <div
        className="absolute inset-0 z-0 h-full w-full"
        style={
          {
            backgroundColor: "#1B0D12",
            "--limelight-red": "#9D1D2E",
            "--limelight-deep-red": "#6F101C",
            "--limelight-cream": "#F7F1E8",
            "--limelight-paper": "#FCFAF7",
            "--limelight-ink": "#181818",
            "--limelight-gold": "#C89B4B",
            background:
              "radial-gradient(circle at top left, rgba(157,29,46,0.25), transparent 50%), linear-gradient(135deg, #070707, #14080D, #1B0D12)",
          } as React.CSSProperties
        }
      ></div>

      {/* Atmosphere / Effects */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            'url("https://www.transparenttextures.com/patterns/stucco.png")',
        }}
      ></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] pointer-events-none"></div>

      <div
        className="relative z-20 w-full h-full max-w-[95rem] mx-auto flex flex-row items-stretch justify-between gap-12 px-16 py-16"
        style={
          {
            "--limelight-red": "#9D1D2E",
            "--limelight-deep-red": "#6F101C",
            "--limelight-cream": "#F7F1E8",
            "--limelight-paper": "#FCFAF7",
            "--limelight-ink": "#181818",
            "--limelight-gold": "#C89B4B",
          } as React.CSSProperties
        }
      >
        {/* Left: Typography & Hero - 40% */}
        <div className="w-[45%] flex flex-col justify-between h-full pointer-events-none pr-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-5 h-20"
          >
            <h2 className="text-[var(--limelight-red)] font-serif text-5xl font-bold italic tracking-tight" style={{ fontFamily: "var(--font-cormorant), serif" }}>LimeLight</h2>
            <span className="text-white/40 font-sans text-2xl font-light">X</span>
            <div className="w-36 mt-1 relative h-12 bg-white/5 rounded px-2 flex items-center justify-center">
              <Image referrerPolicy="no-referrer"
                src="https://brill.com/fileasset//fileasset/appbar/logo-brill-300x100-transparent-mobile.png"
                alt="Brill Publishers"
                fill
                className="object-contain object-left px-2"
                unoptimized
              />
            </div>
          </motion.div>

          <div className="flex flex-col mt-auto mb-auto pt-8">
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-[var(--limelight-paper)] font-light leading-[1] tracking-tight text-[4.5rem] lg:text-[5.5rem] xl:text-[6.5rem]"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              The Voice of
              <br />
              Ideas,
              <br />
              <span className="italic text-[var(--limelight-red)] font-medium">
                Scholarship
              </span>
              <br />
              &amp; Reflection.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-[var(--limelight-cream)]/70 text-lg xl:text-xl font-sans font-light leading-[1.65] max-w-[500px] mt-10 tracking-wider"
            >
              The Limelight is a student-led academic magazine that documents
              ideas, conversations, research, culture and intellectual life
              across the academy.
            </motion.p>
          </div>

          {/* Metrics Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-row gap-10 xl:gap-14 mt-auto pb-6"
          >
            {[
              { val: "2000+", label: "Readers" },
              { val: "100+", label: "Contributors" },
              { val: "🌍", label: "Global Perspectives" },
              { val: "📖", label: "Academic Impact" },
            ].map((metric, i) => (
              <div key={i} className="flex flex-col">
                <span
                  className="text-[var(--limelight-red)] text-3xl md:text-4xl lg:text-5xl xl:text-5xl mb-3 leading-none flex items-center h-12"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  {metric.val}
                </span>
                <span className="text-[var(--limelight-gold)] text-[9px] xl:text-[10px] uppercase tracking-[0.25em] font-sans font-medium">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Collage - 60% */}
        <div className="w-[55%] h-full relative pointer-events-auto flex flex-col justify-between pt-6">
          {/* Top Section: Magazines & Interaction */}
          <div className="relative h-[65%] w-full">
            {/* Open Spread (Background) */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: 30, rotateZ: 5 }}
              animate={{ opacity: 1, x: 0, y: 0, rotateZ: 10 }}
              transition={{
                duration: 1.4,
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute right-0 top-0 w-[55%] aspect-[1.1] rounded shadow-2xl bg-black/10 overflow-hidden transform-gpu"
              style={{ transformOrigin: "bottom right" }}
            >
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/Cpc7V2Py/image.png"
                alt="Open Spread"
                fill
                className="object-cover opacity-95"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
            </motion.div>

            {/* Magazine Cover (Foreground) */}
            <motion.div
              initial={{ opacity: 0, y: 80, x: -30, rotateZ: -15 }}
              animate={{ opacity: 1, y: 0, x: 0, rotateZ: -8 }}
              transition={{
                duration: 1.6,
                delay: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute left-6 top-6 w-[45%] aspect-[3/4] shadow-[20px_35px_50px_rgba(0,0,0,0.7)] rounded border border-white/5 overflow-hidden z-20"
              style={{ transformOrigin: "bottom left" }}
            >
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/b0Y7Kmk/image.png"
                alt="Magazine Cover"
                fill
                className="object-cover hover:scale-105 transition-transform duration-[1.5s]"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none mix-blend-overlay"></div>
            </motion.div>

            {/* Right Interaction Image Overlay */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
              className="absolute -right-4 bottom-2 w-[38%] aspect-[4/5] rounded shadow-[0_20px_40px_rgba(0,0,0,0.8)] overflow-hidden border border-white/10 z-30 group"
            >
              <Image referrerPolicy="no-referrer"
                src="https://i.ibb.co/XPjYwXx/image.png"
                alt="Student presentation"
                fill
                className="object-cover sepia-[0.15] brightness-90 group-hover:brightness-110 transition-all duration-700"
                unoptimized
              />
            </motion.div>
          </div>

          {/* Bottom Section: Auto-Revealing Covers Gallery */}
          <div className="h-[32%] w-full mt-auto mb-4 relative z-30">
            <h3 className="text-[var(--limelight-gold)] text-[9px] uppercase tracking-[0.25em] font-sans font-semibold mb-4 border-b border-white/10 pb-3 flex items-center justify-between">
              <span>Selected Issues & Archival</span>
            </h3>
            <div className="w-full h-[calc(100%-2rem)] relative flex items-center justify-start overflow-visible pb-4">
              {[
                "https://i.ibb.co/23ppxmdd/image.png",
                "https://i.ibb.co/dsZkvmhZ/image.png",
                "https://i.ibb.co/k2h9kZkM/image.png"
              ].map((imgUrl, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, delay: 1 + i * 0.2 }}
                  className="relative h-full aspect-[3/4] bg-[#111] rounded shadow-xl border border-white/10 overflow-hidden hover:scale-105 hover:z-40 transition-all duration-300"
                  style={{
                    marginLeft: i !== 0 ? "-3%" : "0" // Slightly overlap images
                  }}
                >
                  <Image referrerPolicy="no-referrer"
                    src={imgUrl}
                    alt={`Limelight Archive ${i+1}`}
                    fill
                    className="object-cover object-center"
                    unoptimized
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

const S11 = () => {
  const heroImages = [
    "https://i.ibb.co/JWh6s62m/image.png",
    "https://i.ibb.co/XwHKMgV/image.png",
    "https://i.ibb.co/qLYQMwk5/Chat-GPT-Image-Jun-21-2026-12-27-18-PM.png",
  ];

  const programs = [
    {
      title: "TAHQEEQ",
      subtitle: "Academic Certification Course",
      desc: "A structured program designed to cultivate critical thinking, advanced reading methodologies, and formal scholarly writing skills.",
      img: "https://i.ibb.co/27vPC6LH/tahqeeq-new-jpg.jpg",
    },
    {
      title: "MANJAADI SUMMER CAMP",
      subtitle: "Values and youth development camp",
      desc: "A values-based youth development experience designed to cultivate leadership, creativity and community engagement.",
      img: "https://i.ibb.co/kbVMnTW/image.png",
    },
    {
      title: "IKHTHILOGE",
      subtitle: "Academic Debate Series",
      desc: "A platform where disagreement fuels discovery and critical thinking.",
      img: "https://i.ibb.co/Q3gYsYGR/image.png",
    },
    {
      title: "STANDPOINT",
      subtitle: "Intellectual Excellence Championship",
      desc: "Intercollegiate competition celebrating research, argumentation and intellectual growth.",
      img: "https://i.ibb.co/JRhf98Xz/image.png",
    },
    {
      title: "BETWEEN THE COVERS",
      subtitle: "Academic Book Review Discussion",
      desc: "Exploring books, ideas and perspectives through collaborative discussion.",
      img: "https://i.ibb.co/3y0nKMM4/image.png",
    },
    {
      title: "INAUGURAL CEREMONY",
      subtitle: "Department Launch Event",
      desc: "The beginning of a new intellectual journey.",
      img: "https://i.ibb.co/wF5Lhr2Q/COLLAGE-INAGURATION-8-JPG.jpg",
    },
  ];

  const [currentHero, setCurrentHero] = useState(0);
  const [currentProg, setCurrentProg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProg((prev) => (prev + 1) % programs.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [programs.length]);

  return (
    <SlideWrapper className="min-h-[100vh] h-[100vh] overflow-hidden flex relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={
          {
            backgroundColor: "#07261C",
            "--dcs-green": "#0E4B35",
            "--dcs-dark": "#07261C",
            "--dcs-gold": "#C89B4B",
            "--paper": "#FAF8F2",
          } as React.CSSProperties
        }
      ></div>

      {/* BACKGROUNDS */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#07261C]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentHero}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.8, ease: "easeIn" },
            }}
            transition={{ duration: 5, ease: "linear" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image referrerPolicy="no-referrer"
              src={heroImages[currentHero]}
              alt="Department Hero"
              fill
              className="object-cover"
              unoptimized
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,38,28,0.92)_0%,rgba(7,38,28,0.82)_40%,rgba(7,38,28,0.55)_70%,rgba(7,38,28,0.35)_100%)] pointer-events-none"></div>
      </div>

      {/* FOREGROUND CONTENT */}
      <div
        className="relative z-30 flex flex-col w-full h-full max-w-[120rem] mx-auto pt-16 pb-12 px-12 lg:px-20"
        style={
          {
            "--dcs-green": "#0E4B35",
            "--dcs-dark": "#07261C",
            "--dcs-gold": "#C89B4B",
            "--paper": "#FAF8F2",
          } as React.CSSProperties
        }
      >
        {/* TOP: LOGO + TITLE LOCKUP */}
        <motion.div className="flex items-center gap-8 mb-12 lg:mb-16 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-[90px] h-[90px] lg:w-[120px] lg:h-[120px] relative shrink-0"
          >
            <Image referrerPolicy="no-referrer"
              src="https://i.ibb.co/Ps2rXqsC/491897891-17935710942001763-8235476436704422268-n-removebg-preview.png"
              alt="Department Logo"
              fill
              className="object-contain"
              unoptimized
            />
          </motion.div>

          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-px h-16 lg:h-20 bg-gradient-to-b from-transparent via-[var(--dcs-gold)] to-transparent shrink-0 origin-top"
          ></motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-[var(--paper)] text-[2rem] md:text-[3rem] lg:text-[4rem] xl:text-[4.5rem] leading-none tracking-[0.08em] whitespace-nowrap drop-shadow-2xl"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontWeight: 600,
            }}
          >
            DEPARTMENT OF{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C89B4B] to-[#F1DCA7]">
              CIVILIZATIONAL STUDIES
            </span>
          </motion.h1>
        </motion.div>

        {/* MAIN SPLIT CONTENT */}
        <div className="flex flex-col lg:flex-row w-full flex-1 relative gap-12">
          {/* LEFT COLUMN: TEXT & METRICS */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center pb-8 lg:pb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="text-[28px] lg:text-[34px] font-serif text-[var(--dcs-gold)] mb-8 italic"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Reviving the Past.
              <br />
              Understanding the Present.
              <br />
              Building the Future.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-[rgba(255,255,255,0.85)] text-[18px] font-light font-sans max-w-[600px] leading-[1.8] mb-12"
            >
              The Department of Civilizational Studies bridges classical Islamic
              scholarship with contemporary inquiry through research, dialogue,
              debate, and academic engagement.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="flex items-center gap-8 mt-auto"
            >
              {[
                { num: "🎓", label: "Future Scholars" },
                { num: "📖", label: "Research Driven" },
                { num: "💡", label: "Knowledge In Action" },
                { num: "🤝", label: "Meaningful Partnerships" },
              ].map((stat, i) => (
                <React.Fragment key={i}>
                  <div className="flex flex-col gap-1 items-center justify-center">
                    <span
                      className="text-[var(--dcs-gold)] text-[32px] font-sans leading-none"
                    >
                      {stat.num}
                    </span>
                    <span className="text-[var(--paper)]/70 text-[10px] uppercase tracking-wider font-sans whitespace-nowrap text-center mt-1">
                      {stat.label}
                    </span>
                  </div>
                  {i < 3 && (
                    <div className="h-10 w-px bg-[var(--dcs-gold)]/20"></div>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: QUOTE & PROGRAMS */}
          <div className="w-full lg:w-[55%] flex flex-col justify-between items-end relative h-full">
            {/* FLOATING QUOTE (CENTER-RIGHT) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 0.8 }}
              className="absolute right-0 top-[10%] w-full max-w-[280px]"
            >
              <p
                className="text-[var(--dcs-gold)] text-xl lg:text-[1.4rem] font-serif italic leading-[1.5] text-right border-r-2 border-[var(--dcs-gold)] pr-6 drop-shadow-xl"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                }}
              >
                &ldquo;Civilizations are remembered not for their power, but for
                their ideas.&rdquo;
              </p>
            </motion.div>

            {/* PROGRAM SHOWCASE */}
            <div className="mt-auto w-full max-w-[800px] pb-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.0 }}
                className="w-full h-[360px] bg-[#0A1A14]/70 backdrop-blur-xl border border-[var(--dcs-gold)]/20 rounded-2xl shadow-2xl flex relative overflow-hidden"
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={currentProg}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="w-full h-full flex absolute inset-0"
                  >
                    {/* Poster */}
                    <div className="w-[300px] shrink-0 h-full relative">
                      <Image referrerPolicy="no-referrer"
                        src={programs[currentProg].img}
                        alt={programs[currentProg].title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-center px-12 lg:px-16 py-10">
                      <div className="mb-4">
                        <span className="text-[var(--dcs-gold)] text-[10px] uppercase font-sans tracking-[0.2em] font-bold">
                          Program 0{currentProg + 1} / 0{programs.length}
                        </span>
                      </div>
                      <h3
                        className="text-[var(--paper)] text-3xl lg:text-4xl font-serif tracking-tight uppercase leading-[1.1] mb-2"
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        {programs[currentProg].title}
                      </h3>
                      <h4 className="text-[var(--dcs-gold)] text-lg lg:text-xl font-serif italic mb-6">
                        {programs[currentProg].subtitle}
                      </h4>
                      <p className="text-[var(--paper)]/80 text-base font-sans font-light leading-relaxed max-w-[450px]">
                        {programs[currentProg].desc}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Section */}
                <div className="absolute right-0 top-0 bottom-0 w-[100px] flex flex-col justify-between items-center py-10 border-l border-[var(--dcs-gold)]/10 bg-[#0A1A14]/40 z-10">
                  {/* Up Arrow */}
                  <button
                    onClick={() =>
                      setCurrentProg(
                        (prev) =>
                          (prev - 1 + programs.length) % programs.length,
                      )
                    }
                    className="w-10 h-10 rounded-full border border-[var(--dcs-gold)]/30 flex items-center justify-center text-[var(--dcs-gold)] hover:bg-[var(--dcs-gold)] hover:text-[#07261C] transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m18 15-6-6-6 6" />
                    </svg>
                  </button>

                  {/* Progress Dots */}
                  <div className="flex flex-col gap-3">
                    {programs.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentProg(i)}
                        className={`w-1.5 rounded-full transition-all duration-300 ${i === currentProg ? "h-6 bg-[var(--dcs-gold)]" : "h-1.5 bg-[var(--dcs-gold)]/30 hover:bg-[var(--dcs-gold)]/60"}`}
                      />
                    ))}
                  </div>

                  {/* Down Arrow */}
                  <button
                    onClick={() =>
                      setCurrentProg((prev) => (prev + 1) % programs.length)
                    }
                    className="w-10 h-10 rounded-full border border-[var(--dcs-gold)]/30 flex items-center justify-center text-[var(--dcs-gold)] hover:bg-[var(--dcs-gold)] hover:text-[#07261C] transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>

                {/* Progress Bar (Bottom Edge) */}
                <div className="absolute bottom-0 left-0 right-[100px] h-[2px] bg-[var(--dcs-gold)]/10 z-10">
                  <motion.div
                    key={`progress-${currentProg}`}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                    className="h-full bg-[var(--dcs-gold)]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

const S12 = () => (
  <SlideWrapper isDark>
    <YoutubeBg videoId="IDvL00SC5QM" isMuted={true} />
    <div className="relative z-20 w-full h-full p-16 flex flex-col justify-end">
      <div className="absolute top-24 right-16 flex flex-col gap-4 z-30 opacity-80 hover:opacity-100 transition-opacity">
        <div className="framed-image bg-white/10 backdrop-blur-md p-1 w-64 rotate-2">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink="https://www.instagram.com/reel/DSTghkeEz7X/"
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: 0,
              margin: 0,
              padding: 0,
              width: "100%",
            }}
          ></blockquote>
        </div>
        <div className="framed-image bg-white/10 backdrop-blur-md p-1 w-64 -rotate-2 -mt-12 ml-6">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink="https://www.instagram.com/p/DMF50QlyXw0/"
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: 0,
              margin: 0,
              padding: 0,
              width: "100%",
            }}
          ></blockquote>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-2xl bg-[#0B1B26]/60 backdrop-blur-md p-8 rounded-sm border border-[var(--color-gold)]/30"
      >
        <div className="w-24 h-24 mb-6 relative framed-image bg-white rounded-full flex items-center justify-center p-2">
          <Image referrerPolicy="no-referrer"
            src="https://yt3.googleusercontent.com/vWkDiSCUrcGrf2-aA9sPrVmwyJXH8dnF8mg__oHvErOXfj_xYewSx2H1yMaYWRxdR-ujisJJ=s160-c-k-c0x00ffffff-no-rj"
            alt="CasaDeEspañol"
            fill
            className="object-contain rounded-full"
            unoptimized
          />
        </div>
        <h2 className="font-serif text-4xl mb-4 text-[var(--color-gold)]">
          CasaDeEspañol
        </h2>
        <p className="text-xl font-light leading-relaxed text-[var(--color-paper)]/90">
          CasaDeEspañol is run as a language academy from our campus, helping
          students learn Spanish, French, and German. It's produced a steady
          stream of strong learners since launch.
        </p>
      </motion.div>
    </div>
  </SlideWrapper>
);

const S13 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const facilities = [
    {
      title: "LIBRARY",
      desc: "A vast collection of knowledge for curious minds.",
      img: "https://i.ibb.co/rP71GK5/library.jpg",
    },
    {
      title: "MASJID",
      desc: "A serene environment for spiritual growth and reflection.",
      img: "https://i.ibb.co/twtYwtb1/masjid.jpg",
    },
    {
      title: "COMPUTER LAB",
      desc: "Digital infrastructure for future-ready learning.",
      img: "https://i.ibb.co/TM375sD9/computerlab.jpg",
    },
    {
      title: "SCIENCE LAB",
      desc: "Modern labs empowering innovation and experimentation.",
      img: "https://i.ibb.co/N6b3Ww0n/scilab.jpg",
    },
    {
      title: "LEARNING SPACES",
      desc: "Collaborative zones for meaningful engagement.",
      img: "https://i.ibb.co/d49tf3Wv/sciexperiment.jpg",
    },
  ];

  const features = [
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      ),
      title: "Academic Excellence",
      desc: "Spaces designed for focused learning and meaningful engagement.",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M10 2v7.31L2 18.5a2 2 0 0 0 1.62 3.5h16.76A2 2 0 0 0 22 18.5L14 9.31V2" />
          <path d="M8 2h8" />
          <path d="M4.5 15h15" />
        </svg>
      ),
      title: "Advanced Laboratories",
      desc: "Modern labs that empower innovation and discovery.",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
        </svg>
      ),
      title: "Spiritual Environment",
      desc: "Nurturing spaces that strengthen values and inner growth.",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      title: "Technology Enabled",
      desc: "Digital infrastructure for future-ready learning.",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: "Community Driven",
      desc: "Facilities encouraging collaboration and leadership.",
    },
  ];

  const stripItems = [
    {
      title: "High-Speed WiFi",
      desc: "Seamless connectivity across the campus.",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      ),
    },
    {
      title: "Digital Library",
      desc: "Extensive online resources and journals.",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
    {
      title: "Residential Facilities",
      desc: "Comfortable and secure living spaces.",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      title: "Sports & Recreation",
      desc: "Modern facilities for physical fitness.",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
    {
      title: "Cafeteria",
      desc: "Hygienic and nutritious food for all.",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      ),
    },
    {
      title: "Prayer Spaces",
      desc: "Dedicated areas for spiritual reflection.",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % facilities.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [facilities.length]);

  return (
    <SlideWrapper className="min-h-[100vh]" isDark={false}>
      <div className="absolute inset-0 bg-[#FAF8F2]" />
      <div className="w-full h-full flex flex-col justify-center max-w-[120rem] mx-auto py-12 gap-12 lg:gap-16 relative z-10">
        {/* TOP HERO (Left & Right Split) */}
        <div className="flex flex-col lg:flex-row w-full flex-1 px-12 lg:px-20 gap-16 lg:gap-24 relative z-10 pt-4">
          {/* LEFT 40% */}
          <div className="w-full lg:w-[40%] flex flex-col justify-center pb-8 lg:pb-0">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-[#0E4B35]/70">
                CAMPUS & FACILITIES
              </div>
              <div className="h-[2px] w-12 bg-[#C89B4B]/60"></div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
              className="text-[#0E4B35] font-serif text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] leading-[1.05] tracking-tight mb-8"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Spaces That Inspire <br />{" "}
              <span className="text-[#C89B4B] italic mt-2 inline-block">
                Excellence.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-[#0E4B35]/80 font-sans text-[17px] max-w-[500px] leading-[1.7] mb-12"
            >
              Our campus is thoughtfully designed to nurture learning, research,
              spiritual growth, and student life through world-class facilities
              and inspiring environments.
            </motion.p>

            {/* METRICS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="flex gap-8 border-l border-[#C89B4B]/30 pl-6 shrink-0 flex-wrap lg:flex-nowrap"
            >
              {[
                { num: "10", label: "Smart Classrooms" },
                { num: "5000+", label: "Library Books" },
                { num: "300", label: "Enrolled Students" },
                { num: "22", label: "Faculty Members" },
              ].map((m, i) => (
                <div key={i} className="flex flex-col justify-center">
                  <span
                    className="text-[#0E4B35] font-serif text-3xl lg:text-4xl leading-none mb-2"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {m.num}
                  </span>
                  <span className="text-[#0E4B35]/70 font-sans text-[9.5px] uppercase tracking-[0.1em]">
                    {m.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT 60% */}
          <div className="w-full lg:w-[60%] lg:min-h-[600px] h-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="w-full h-[500px] lg:h-full min-h-[400px] lg:min-h-[600px] relative bg-[#0B1B26] rounded-3xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(14,75,53,0.2)] aspect-[16/10] lg:aspect-auto"
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 1 }}
                  animate={{ opacity: 1, scale: 1.03 }}
                  exit={{ opacity: 0, transition: { duration: 0.8 } }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image referrerPolicy="no-referrer"
                    src={facilities[currentSlide].img}
                    alt={facilities[currentSlide].title}
                    fill
                    className="object-cover"
                    unoptimized
                    priority={currentSlide === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* GRADIENT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E4B35]/90 via-[#0E4B35]/20 to-transparent pointer-events-none"></div>

              {/* SLIDE DETAILS */}
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 flex flex-col md:flex-row md:items-end justify-between pointer-events-none gap-6">
                <div className="flex flex-col text-white gap-3 max-w-[400px]">
                  <h3
                    className="font-serif text-[1.8rem] lg:text-[2.2rem] tracking-wide uppercase text-white shadow-sm"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {facilities[currentSlide].title}
                  </h3>
                  <p className="font-sans font-light text-white/90 text-sm lg:text-[15px] leading-relaxed">
                    {facilities[currentSlide].desc}
                  </p>
                </div>
                <div className="text-white/80 font-sans text-sm tracking-[0.2em] uppercase font-medium">
                  0{currentSlide + 1} / 0{facilities.length}
                </div>
              </div>

              {/* NAVIGATION */}
              <div className="absolute top-6 right-6 lg:top-8 lg:right-8 flex gap-3 pointer-events-auto">
                <button
                  onClick={() =>
                    setCurrentSlide(
                      (prev) =>
                        (prev - 1 + facilities.length) % facilities.length,
                    )
                  }
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md flex items-center justify-center text-white transition-all border border-white/20"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev + 1) % facilities.length)
                  }
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md flex items-center justify-center text-white transition-all border border-white/20"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* MIDDLE SECTION: WHY OUR CAMPUS MATTERS */}
        <div className="w-full px-12 lg:px-20 mt-4 lg:mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12"
          >
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="flex flex-col group border-t border-[#0E4B35]/10 pt-6"
              >
                <div className="text-[#C89B4B] mb-5 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-110 origin-left">
                  {feature.icon}
                </div>
                <h4
                  className="font-serif text-[19px] text-[#0E4B35] mb-2 leading-tight"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  {feature.title}
                </h4>
                <p className="font-sans text-[12.5px] text-[#0E4B35]/70 leading-[1.6]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM SECTION: EXPERIENCE STRIP */}
        <div className="w-full px-12 lg:px-20 mt-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-full bg-[#0E4B35] rounded-xl flex flex-wrap lg:flex-nowrap items-start py-6 px-10 gap-x-8 gap-y-6 shadow-xl"
          >
            {stripItems.map((item, idx) => (
              <div
                key={idx}
                className="flex-1 min-w-[160px] flex items-start gap-4 text-[#FAF8F2] group cursor-default"
              >
                <div className="text-[#C89B4B] mt-[2px] shrink-0 transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-[13px] tracking-wide font-medium text-white group-hover:text-[#C89B4B] transition-colors duration-300">
                    {item.title}
                  </span>
                  <span className="font-sans text-[11px] font-light text-white/70 leading-relaxed max-w-[180px]">
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </SlideWrapper>
  );
};

const S14 = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const achievements = [
    {
      ribbon: "INTERNATIONAL EXCHANGE",
      title: "Representing Shamsul Huda at IIUM Malaysia",
      desc: "Selected for an international academic exchange opportunity at the International Islamic University Malaysia (IIUM), demonstrating academic excellence and global engagement.",
      img: "https://i.ibb.co/gZBM8kKL/image.png",
    },
    {
      ribbon: "ACADEMIC PRESENTATION",
      title: "Research Presented at Kashmir University",
      desc: "Students represented the institution at a national academic gathering, presenting research papers and engaging with scholars from across India.",
      img: "https://i.ibb.co/TMNSqQNc/image.png",
    },
    {
      ribbon: "SCHOLARLY ENGAGEMENT",
      title: "Contributing to Academic Discourse",
      desc: "Participating in scholarly discussions, paper presentations, and research exchange programs that strengthen academic culture.",
      img: "https://i.ibb.co/hJNP5XJ8/image.png",
    },
    {
      ribbon: "PUBLIC DISCOURSE",
      title: "MappilaCast — Voices Beyond The Classroom",
      desc: "A student-led podcast initiative hosted by Aslah and Shameel, creating meaningful conversations on culture, society, history, and contemporary issues.",
      img: "https://i.ibb.co/LdkjXgGN/image.png",
    },
    {
      ribbon: "CREATIVE WRITING",
      title: "Award-Winning Literary Achievement",
      desc: "Recognized for excellence in writing and creative expression, showcasing the power of thoughtful scholarship and literary creativity.",
      img: "https://i.ibb.co/XxvRv11q/image.png",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % achievements.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [achievements.length]);

  return (
    <SlideWrapper
      className="min-h-[100vh] bg-[#EAF6FF] pb-20 pt-16 flex flex-col justify-center overflow-hidden"
      isDark={false}
    >
      <div className="absolute inset-x-0 inset-y-[-50%] pointer-events-none opacity-20 overflow-hidden mix-blend-multiply" />
      <div className="relative z-10 w-[90%] max-w-[85rem] mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-16 md:mb-20 w-full"
        >
          <p className="font-sans text-[11px] md:text-[13px] uppercase tracking-[0.3em] font-bold text-[#2468A2] mb-4 md:mb-6">
            OUTREACH ACTIVITIES
          </p>
          <h2
            className="font-serif text-[#2468A2] text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[1.05] tracking-tight mb-6 sm:mb-8"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Beyond Campus.
            <br className="hidden md:block" />
            Into The World.
          </h2>
          <p className="font-sans text-[#2468A2]/80 text-base md:text-lg lg:text-[1.2rem] font-light leading-relaxed max-w-[800px] mx-auto">
            From international exchange programs and academic conferences to
            public discourse and creative achievements, our students carry the
            spirit of Shamsul Huda far beyond the classroom.
          </p>
        </motion.div>

        {/* Card Stage Context */}
        <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[2/1] lg:aspect-[2.3/1] max-h-[600px] bg-white rounded-3xl md:rounded-[2.5rem] shadow-[0_30px_70px_rgba(36,104,162,0.15)] overflow-hidden border border-[#7BC4FF]/20 flex">
          <AnimatePresence mode="popLayout">
            {achievements.map((item, index) => {
              if (index !== activeIdx) return null;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full flex flex-col md:flex-row"
                >
                  {/* Left Side: Content */}
                  <div className="flex-1 w-full md:w-[45%] lg:w-[40%] flex flex-col justify-center p-8 sm:p-10 md:p-12 lg:p-16 relative bg-white z-10 before:absolute before:right-[-4rem] before:y-0 before:h-full before:w-[8rem] before:bg-gradient-to-r before:from-white before:to-transparent before:z-10 before:hidden md:before:block">
                    {/* Ribbon */}
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        delay: 0.3,
                        duration: 0.5,
                        ease: "easeOut",
                      }}
                      className="absolute top-0 left-8 sm:left-10 md:left-12 bg-[#7BC4FF] px-4 md:px-5 py-4 lg:py-6 shadow-md border-b-4 border-[#D4A24C] origin-top"
                    >
                      <span className="font-sans text-[10px] sm:text-[11px] font-bold tracking-widest text-[#2468A2] uppercase block text-center max-w-[120px] leading-tight drop-shadow-sm">
                        {item.ribbon}
                      </span>
                      {/* Ribbon Tail */}
                      <div className="absolute top-full left-0 w-full h-4 overflow-hidden">
                        <div className="w-full h-full border-[10px] border-t-0 border-[#7BC4FF] border-b-transparent border-l-transparent border-r-[#7BC4FF]" />
                      </div>
                    </motion.div>

                    <div className="mt-16 sm:mt-20 md:mt-24 lg:mt-28 flex flex-col relative z-20">
                      {/* Decorative Line */}
                      <div className="w-10 md:w-12 h-0.5 bg-[#D4A24C] mb-6 md:mb-8" />
                      <h3
                        className="font-serif text-[#2468A2] text-[1.8rem] sm:text-[2.2rem] md:text-[2.6rem] lg:text-[3rem] leading-tight mb-4 sm:mb-6"
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="font-sans text-[#2468A2]/80 text-[14px] sm:text-[15px] md:text-base leading-[1.8] font-light max-w-[90%]">
                        {item.desc}
                      </p>

                      {index === 0 && (
                        <div className="mt-8 md:mt-12 inline-flex items-center gap-3 w-fit group cursor-pointer">
                          <span className="font-sans text-[12px] font-bold uppercase tracking-widest text-[#2468A2] group-hover:text-[#D4A24C] transition-colors">
                            Global Exposure
                          </span>
                          <div className="w-10 h-[1px] bg-[#2468A2]/30 group-hover:bg-[#D4A24C] transition-colors relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-t border-r border-current rotate-45" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Side: Image */}
                  <div className="flex-1 right-0 w-full md:w-[65%] lg:w-[65%] h-[50%] md:h-full relative overflow-hidden bg-[#2468A2]/5">
                    <motion.div
                      animate={{ scale: 1.05 }}
                      transition={{ duration: 6, ease: "linear" }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <Image referrerPolicy="no-referrer"
                        src={item.img}
                        alt={item.title}
                        fill
                        className="object-cover object-center sm:object-top md:object-center"
                        unoptimized
                      />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Dots Indicator overlay */}
          <div className="absolute left-8 sm:left-10 md:left-12 bottom-6 sm:bottom-8 lg:bottom-10 z-30 flex gap-2 sm:gap-3">
            {achievements.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${activeIdx === i ? "w-6 sm:w-8 bg-[#2468A2]" : "w-1.5 sm:w-2 bg-[#2468A2]/20 hover:bg-[#2468A2]/40"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Global Impact Summary Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full flex justify-center mt-12 md:mt-20 lg:mt-24"
        >
          <div className="bg-white rounded-full px-6 sm:px-10 py-5 sm:py-6 shadow-[0_20px_40px_rgba(36,104,162,0.08)] border border-[#7BC4FF]/20 flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 md:gap-x-16 lg:gap-x-24 gap-y-6">
            <div className="flex items-center gap-4">
              <span
                className="font-serif text-[2.5rem] md:text-[3rem] text-[#D4A24C] leading-none"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                5
              </span>
              <div className="flex flex-col text-left">
                <span className="font-sans text-[11px] md:text-[13px] font-bold text-[#2468A2]">
                  Major
                </span>
                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-widest text-[#2468A2]/60">
                  Outreachs
                </span>
              </div>
            </div>

            <div className="w-px h-10 border-l border-dashed border-[#2468A2]/20 hidden sm:block" />

            <div className="flex items-center gap-4">
              <span
                className="font-serif text-[2.5rem] md:text-[3rem] text-[#D4A24C] leading-none"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                3
              </span>
              <div className="flex flex-col text-left">
                <span className="font-sans text-[11px] md:text-[13px] font-bold text-[#2468A2]">
                  National
                </span>
                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-widest text-[#2468A2]/60">
                  Platforms
                </span>
              </div>
            </div>

            <div className="w-px h-10 border-l border-dashed border-[#2468A2]/20 hidden md:block" />

            <div className="flex items-center gap-4">
              <span
                className="font-serif text-[2.5rem] md:text-[3rem] text-[#D4A24C] leading-none"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                2
              </span>
              <div className="flex flex-col text-left">
                <span className="font-sans text-[11px] md:text-[13px] font-bold text-[#2468A2]">
                  International
                </span>
                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-widest text-[#2468A2]/60">
                  Engagements
                </span>
              </div>
            </div>

            <div className="w-px h-10 border-l border-dashed border-[#2468A2]/20 hidden lg:block" />

            <div className="flex items-center gap-4 w-full sm:w-auto justify-center">
              <span
                className="font-serif text-[2.5rem] md:text-[3rem] text-[#D4A24C] leading-none whitespace-nowrap"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                1000<span className="text-[1.5rem] align-top">+</span>
              </span>
              <div className="flex flex-col text-left">
                <span className="font-sans text-[11px] md:text-[13px] font-bold text-[#2468A2]">
                  Audience
                </span>
                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-widest text-[#2468A2]/60">
                  Reached
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideWrapper>
  );
};

const HeartIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="0.5"
    className={className}
    preserveAspectRatio="xMidYMid meet"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
    />
  </svg>
);

const S15 = () => {
  return (
    <SlideWrapper
      className="min-h-[100vh] bg-[#FAFAF8] overflow-y-auto overflow-x-hidden text-[#1D1D1D] pt-20 pb-32 flex flex-col items-center relative"
      isDark={false}
    >
      {/* SECTION HEADER */}
      <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 mb-16 mt-12 md:mt-20">
        <HeartIcon className="absolute top-[-80%] right-[-10%] w-[600px] h-[600px] text-[#66AFFF] opacity-[0.08] hidden lg:block -rotate-12 pointer-events-none" />

        <p className="font-sans text-[11px] md:text-[13px] uppercase tracking-[0.2em] font-bold text-[#66AFFF] mb-6">
          SERVICE TO COMMUNITY
        </p>
        <h2
          className="font-serif text-[#102A63] text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[1.05] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          Giving Back.
          <br />
          <span className="text-[#66AFFF]">Changing Lives.</span>
        </h2>
        <p className="font-sans text-[#1D1D1D]/70 text-base md:text-lg font-light leading-relaxed max-w-[500px]">
          Every act of service creates a ripple of hope.
        </p>
      </div>

      {/* CARD 01 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative w-[90%] max-w-[1200px] mx-auto bg-white rounded-3xl md:rounded-[2.5rem] flex flex-col md:flex-row overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] mb-8 md:mb-12"
      >
        <div className="flex-1 p-10 md:p-16 lg:p-20 flex flex-col justify-center order-2 md:order-1 relative z-10 bg-white">
          <div className="flex items-center gap-4 mb-6 text-[#102A63]/30">
            <span
              className="font-serif text-3xl italic"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              01
            </span>
            <div className="w-12 h-px bg-current" />
          </div>
          <h3 className="font-sans text-[2.5rem] lg:text-[3rem] text-[#102A63] leading-tight mb-4 tracking-tight font-medium">
            UMEED PORTAL
          </h3>
          <p className="font-sans text-[1.1rem] md:text-[1.2rem] text-[#66AFFF] mb-6 leading-snug font-medium max-w-[80%]">
            Helping families navigate documentation with care and accuracy.
          </p>
          <div className="w-8 h-px bg-[#66AFFF]/30 mb-6" />
          <p className="font-sans text-[#1D1D1D]/70 text-[14px] md:text-[15px] leading-relaxed max-w-[90%] font-light">
            Our students played a vital role in organizing, reviewing and
            correcting waqf-related documentation through the Umeed Portal
            initiative, helping families complete complex processes with
            confidence and clarity.
          </p>
        </div>

        <div className="w-full md:w-[45%] lg:w-[50%] h-[300px] md:h-auto relative order-1 md:order-2 bg-[#FAFAF8]">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-transparent to-transparent hidden md:block" />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-transparent to-transparent md:hidden" />
          <Image referrerPolicy="no-referrer"
            src="https://i.ibb.co/gpsZgK6/Chat-GPT-Image-Jun-21-2026-03-28-28-PM.png"
            alt="Umeed Portal"
            fill
            className="object-cover object-center"
            unoptimized
          />
        </div>
      </motion.div>

      {/* CARD 02 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative w-[90%] max-w-[1200px] mx-auto bg-white rounded-3xl md:rounded-[2.5rem] flex flex-col md:flex-row overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] mb-8 md:mb-12"
      >
        <div className="w-full md:w-[45%] lg:w-[50%] h-[300px] md:h-auto relative order-1 md:order-1 bg-[#FAFAF8]">
          <div className="absolute inset-0 z-10 bg-gradient-to-l from-white via-transparent to-transparent hidden md:block" />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-transparent to-transparent md:hidden" />
          <Image referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070"
            alt="Paperwork Support"
            fill
            className="object-cover object-center"
            unoptimized
          />
        </div>

        <div className="flex-1 p-10 md:p-16 lg:p-20 flex flex-col justify-center order-2 md:order-2 relative z-10 bg-white">
          <div className="flex items-center gap-4 mb-6 text-[#102A63]/30">
            <div className="w-12 h-px bg-current hidden md:block" />
            <span
              className="font-serif text-3xl italic"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              02
            </span>
            <div className="w-12 h-px bg-current md:hidden" />
          </div>
          <h3 className="font-sans text-[2.5rem] lg:text-[3rem] text-[#102A63] leading-tight mb-4 tracking-tight font-medium md:text-right">
            SIR STUDENT SUPPORT
          </h3>
          <p className="font-sans text-[1.1rem] md:text-[1.2rem] text-[#D8B15A] mb-6 leading-snug font-medium max-w-[80%] md:ml-auto md:text-right">
            Every form.
            <br />
            Every detail.
            <br />
            Every family.
          </p>
          <div className="w-8 h-px bg-[#D8B15A]/30 mb-6 md:ml-auto" />
          <p className="font-sans text-[#1D1D1D]/70 text-[14px] md:text-[15px] leading-relaxed max-w-[90%] font-light md:ml-auto md:text-right">
            Students assisted community members in reviewing, organizing and
            correcting important paperwork, ensuring smoother access to
            essential services.
          </p>
        </div>
      </motion.div>

      {/* CARD 03 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative w-[90%] max-w-[1200px] mx-auto bg-white rounded-3xl md:rounded-[2.5rem] flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] p-10 md:p-16 lg:p-20"
      >
        <HeartIcon className="absolute bottom-[-20%] left-[-5%] w-[400px] h-[400px] text-[#D8B15A] opacity-[0.08] pointer-events-none" />

        <div className="flex flex-col md:flex-row gap-10 md:gap-16 mb-12 relative z-10 w-full">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-6 text-[#102A63]/30">
              <span
                className="font-serif text-3xl italic"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                03
              </span>
              <div className="w-12 h-px bg-current" />
            </div>
            <h3 className="font-sans text-[2.5rem] lg:text-[2.8rem] text-[#102A63] leading-tight mb-4 tracking-tight font-medium max-w-[80%]">
              HADIA NORTH INDIA PROJECTS
            </h3>
          </div>
          <div className="flex-1 flex flex-col justify-end">
            <p className="font-sans text-[1.1rem] md:text-[1.2rem] text-[#66AFFF] mb-6 leading-snug font-medium">
              Serving Communities.
              <br />
              Strengthening Futures.
            </p>
            <p className="font-sans text-[#1D1D1D]/70 text-[14px] md:text-[15px] leading-relaxed font-light">
              During academic breaks, students travel to North India and
              participate in service initiatives that support minority
              communities through outreach, education and welfare activities.
            </p>
          </div>
        </div>

        <div
          className="flex flex-nowrap overflow-x-auto gap-4 md:gap-6 pb-6 relative z-10 hide-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .hide-scrollbar::-webkit-scrollbar { display: none; }
          `,
            }}
          />
          {[
            "https://i.ibb.co/pHwvjYH/image.png",
            "https://i.ibb.co/Swd6zn73/image.png",
            "https://i.ibb.co/nqcRq0js/image.png",
            "https://i.ibb.co/gZGKmQsk/image.png",
            "https://i.ibb.co/pjNNf0dW/image.png",
          ].map((imgUrl, i) => (
            <div
              key={i}
              className="min-w-[200px] md:min-w-[280px] aspect-[4/3] rounded-2xl md:rounded-[2rem] overflow-hidden relative shrink-0 group"
            >
              <Image referrerPolicy="no-referrer"
                src={imgUrl}
                alt="Hadia UI"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.45] scale-[1.4] rotate-90"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* BOTTOM IMPACT BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-[90%] max-w-[1200px] mx-auto mt-12 md:mt-16 bg-gradient-to-r from-[#66AFFF] to-[#4595E6] rounded-[2rem] p-10 md:p-14 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12 relative overflow-hidden"
      >
        <HeartIcon className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] text-white opacity-10 pointer-events-none" />

        <div className="flex-1 flex justify-center lg:justify-start relative z-10">
          <h3
            className="font-serif text-white text-[1.8rem] md:text-[2.2rem] lg:text-[2.6rem] leading-[1.2] text-center lg:text-left max-w-[600px]"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            "We may not be able to help everyone,
            <br className="hidden md:block" />
            but <span className="text-[#D8B15A] font-medium">everyone</span> can
            help someone."
          </h3>
        </div>
        <div className="shrink-0 flex items-center justify-center relative z-10">
          <span
            className="font-serif text-white/90 text-[1.8rem] md:text-[2.2rem] italic pr-4 lg:border-r-2 border-white/20 whitespace-nowrap"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Together, we build hope.
          </span>
        </div>
      </motion.div>
    </SlideWrapper>
  );
};

const S16 = () => (
  <SlideWrapper isDark>
    <YoutubeBg videoId="fbMYIyu7Wfc" startSec={587} isMuted={true} />
    <div className="relative z-20 flex flex-col items-center justify-center text-center w-full h-full pt-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        className="w-48 h-48 mb-12 relative"
      >
        <Image referrerPolicy="no-referrer"
          src="https://i.ibb.co/jSw4Tn5/SHAMSUL-HUDA-LOGO-PNG.png"
          alt="Logo"
          fill
          className="object-contain drop-shadow-2xl"
          unoptimized
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="bg-[#0B1B26]/30 backdrop-blur-md px-12 py-10 border border-[var(--color-hairline)]/20 rounded-sm"
      >
        <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight mb-4 text-[var(--color-paper)]">
          Shamsul Huda <em className="text-[var(--color-gold)]">Islamic</em>{" "}
          Academy
        </h2>
        <p className="tracking-widest uppercase text-xs text-[var(--color-beige)]/80 mb-8 border-b border-[var(--color-hairline)]/30 pb-4 inline-block">
          Kuttikkattur, Calicut · Affiliated to Darul Huda Islamic University
        </p>
        <p className="font-mono text-sm tracking-widest text-[var(--color-gold)]">
          shamsulhudaacademy@yahoo.com · +91 8606071078
        </p>
      </motion.div>
    </div>
  </SlideWrapper>
);

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imagesReady, setImagesReady] = useState(assetList.length === 0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Preload Images
  useEffect(() => {
    let loaded = 0;
    const total = assetList.length;

    if (total === 0) {
      return;
    }

    assetList.forEach((src) => {
      const img = new window.Image();
      img.referrerPolicy = "no-referrer";
      img.src = src;
      img.onload = img.onerror = () => {
        loaded++;
        setLoadingProgress(Math.round((loaded / total) * 100));
        if (loaded === total) {
          setImagesReady(true);
        }
      };
    });
  }, []);

  // Keyboard Navigation
  useEffect(() => {
    // Process Instagram embeds naturally as slides change and DOM updates
    if (window.instgrm && window.instgrm.Embeds) {
      setTimeout(() => {
        window.instgrm.Embeds.process();
      }, 500); // Allow react rendering first
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["Space", "ArrowRight", "ArrowLeft", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === " " || e.key === "ArrowRight") {
        if (currentSlide === 0 && !imagesReady) return;
        if (!isTransitioning && currentSlide < 17) {
          setIsTransitioning(true);
          setCurrentSlide((prev) => prev + 1);
          setTimeout(() => setIsTransitioning(false), 800);
        }
      } else if (e.key === "ArrowLeft") {
        if (!isTransitioning && currentSlide > 0) {
          setIsTransitioning(true);
          setCurrentSlide((prev) => prev - 1);
          setTimeout(() => setIsTransitioning(false), 800);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, imagesReady, isTransitioning]);

  return (
    <main className="w-screen h-screen overflow-hidden relative bg-[var(--color-navy)] text-[var(--color-paper)]">
      <AnimatePresence>
        {currentSlide === 0 && (
          <S0
            key="s0"
            imagesReady={imagesReady}
            progress={loadingProgress}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
          />
        )}
        {currentSlide === 1 && <S1 key="s1" />}
        {currentSlide === 2 && <S2 key="s2" />}
        {currentSlide === 3 && <S3 key="s3" />}
        {currentSlide === 4 && <S4 key="s4" />}
        {currentSlide === 5 && <S5 key="s5" />}
        {currentSlide === 6 && <S6 key="s6" />}
        {currentSlide === 7 && <S7 key="s7" />}
        {currentSlide === 8 && <S8 key="s8" />}
        {currentSlide === 9 && <S9 key="s9" />}
        {currentSlide === 10 && <S_SSU key="s_ssu" />}
        {currentSlide === 11 && <S10 key="s10" />}
        {currentSlide === 12 && <S11 key="s11" />}
        {currentSlide === 13 && <S12 key="s12" />}
        {currentSlide === 14 && <S13 key="s13" />}
        {currentSlide === 15 && <S14 key="s14" />}
        {currentSlide === 16 && <S15 key="s15" />}
        {currentSlide === 17 && <S16 key="s16" />}
      </AnimatePresence>
    </main>
  );
}
