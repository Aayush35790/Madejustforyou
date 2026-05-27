import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import betal from "../assets/party.jpg";
import mood from "../assets/mood.jpeg";
import pooja from "../assets/pooja.jpeg";
import holi from "../assets/holi.jpg";

import flower from "../assets/flower.svg";
import frame from "../assets/pic4.png";

const memories = [
  {
    image: betal,
    text: "late night bike rides, too many selfies & laughing over the dumbest things, That night honestly felt less like a party and more like one of those memories we’ll randomly smile about later ❤️",
  },
  {
    image: mood,
    text: "whole group went for the adventure, but somehow our vibe stayed in a different lane ♡ Between random photos, stupid fun and nonstop bakbak, we ended up making our own favourite part of the day 🧿",
  },
  {
    image: pooja,
    text: "Diwali outfits, cute poses and her asking “yeh wala look kaisa hai?” ♡ Somewhere between helping her choose and clicking random selfies, the whole evening became way more fun than planned 😍",
  },
  {
    image: holi,
    text: "Some people just match your vibe without even trying random selfies, stupid peace signs, nonstop bakbak and somehow every moment turns fun when we’re together ✨",
  },
];

export default function Third() {
  const [current, setCurrent] = useState(0);

  const navigate = useNavigate();

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % memories.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? memories.length - 1 : prev - 1));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#fff3f6] via-[#f8eff8] to-[#f4f0ff] px-4 py-10">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(#d8c7d8_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(135deg,transparent_48%,#d8c7d8_49%,transparent_50%)] bg-[length:180px_180px]" />

      {/* Floating Flowers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => {
          const randomX = Math.random() * 1200;
          const moveX = Math.random() * 100 - 50;
          const duration = 12 + Math.random() * 10;
          const delay = Math.random() * 5;

          return (
            <motion.img
              key={i}
              src={flower}
              alt=""
              initial={{
                y: -100,
                x: randomX,
                rotate: 0,
                opacity: 0.6,
              }}
              animate={{
                y: "120vh",
                rotate: 360,
                x: randomX + moveX,
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "linear",
              }}
              className="absolute h-5 w-5"
            />
          );
        })}
      </div>

      {/* Heading */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="rounded-full border border-pink-100 bg-white/80 px-5 py-2 shadow-sm backdrop-blur">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#d36b93]">
            ♡ OUR ALBUM ♡
          </p>
        </div>

        <h1 className="mt-5 bg-[#ffdce8] px-3 text-4xl font-bold text-[#4f315f] sm:text-5xl">
          cute little memories ✨
        </h1>

        <p className="mt-3 text-lg text-[#7f648d]">
          certified proof that we look good together ♡
        </p>
      </div>

      {/* Album */}
      <div className="relative z-10 mx-auto mt-16 flex max-w-5xl items-center justify-center gap-5">
        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="flex h-14 w-14 shrink-0 items-center justify-center cursor-pointer rounded-full border border-pink-100 bg-white/90 text-[#c46b86] shadow-lg backdrop-blur transition hover:scale-105 active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -40, rotate: 3 }}
            transition={{ duration: 0.5 }}
            className="relative w-[260px] sm:w-full max-w-[340px] rounded-[24px] sm:rounded-[30px] border-2 border-[#efc7d5] bg-white/95 p-3 sm:p-4 shadow-[0_8px_40px_rgba(184,158,224,0.20)] backdrop-blur"
          >
            {/* Flower */}
            <img
              src={frame}
              alt=""
              className="absolute -left-2 top-3 z-20 h-26 w-26 object-contain"
            />

            {/* Tape */}
            <div className="absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-pink-100/80 backdrop-blur" />

            {/* Image */}
            <div className="overflow-hidden rounded-[18px] sm:rounded-[22px] border border-pink-100 bg-[#fff7fb] p-1">
              <img
                src={memories[current].image}
                alt=""
                className="h-auto max-h-[320px] sm:max-h-[500px] w-full rounded-[14px] sm:rounded-[18px] object-contain"
              />
            </div>

            {/* Memory */}
            <p className="mt-5 text-center text-[11px] uppercase tracking-[0.35em] text-[#d36b93]">
              memory 0{current + 1} / 0{memories.length}
            </p>

            {/* Caption */}
            <p className="mx-auto mt-4 max-w-xs text-center text-[18px] sm:text-[24px] italic leading-relaxed text-[#5f4a72] [font-family:'Caveat']">
              {memories[current].text}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center cursor-pointer rounded-full border border-pink-100 bg-white/90 text-[#c46b86] shadow-lg backdrop-blur transition hover:scale-105 active:scale-95"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      <div className="relative z-10 mt-14 flex justify-center">
        <button
          onClick={() => navigate("/fourth", { replace: true })}
          className="rounded-full cursor-pointer bg-gradient-to-b from-pink-300 to-pink-400 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_5px_0_#c46b86] transition hover:scale-105 active:scale-95"
        >
          press play on memories 🎧
        </button>
      </div>
    </div>
  );
}

// const Third = () => {
//   return (
//     <div>Third</div>
//   )
// }

// export default Third
