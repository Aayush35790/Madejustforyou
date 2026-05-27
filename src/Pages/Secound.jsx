import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import ghost from "../assets/ghost.mp4";
import song from "../assets/song.mp3";
import cover from "../assets/pic3.png";

export default function Second() {
  const audioRef = useRef(null);
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(false);

  const petals = [...Array(15)].map(() => ({
    randomX: Math.random() * 1200,
    moveX: Math.random() * 100 - 50,
    duration: 10 + Math.random() * 10,
    delay: Math.random() * 5,
  }));

  const handlePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#fff3f6] via-[#f8eff8] to-[#f4f0ff] px-4 py-10">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(#d8c7d8_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(135deg,transparent_48%,#d8c7d8_49%,transparent_50%)] bg-[length:180px_180px]" />

      {/* Floating petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((petal, i) => {
          return (
            <motion.div
              key={i}
              initial={{
                y: -100,
                x: petal.randomX,
                rotate: 0,
                opacity: 0.7,
              }}
              animate={{
                y: "120vh",
                rotate: 360,
                x: petal.randomX + petal.moveX,
              }}
              transition={{
                duration: petal.duration,
                repeat: Infinity,
                delay: petal.delay,
                ease: "linear",
              }}
              className="absolute text-xl text-pink-300"
            >
              ✿
            </motion.div>
          );
        })}
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto max-w-2xl rounded-[32px] border border-pink-100 bg-white/90 p-6 text-center shadow-[0_8px_40px_rgba(184,158,224,0.25)] backdrop-blur-md sm:p-10"
      >
        {/* Badge */}
        <div className="mb-5 inline-flex items-center rounded-full border border-pink-200 bg-[#fff7ee] px-4 py-2">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#c46b86]">
            ♡ A LITTLE BIRTHDAY WISH ♡
          </span>
        </div>

        {/* Video */}
        <div className="mb-5 flex justify-center">
          <div className="overflow-hidden rounded-full border-[6px] border-pink-100 shadow-lg">
            <video
              src={ghost}
              autoPlay
              muted
              loop
              playsInline
              className="h-36 w-36 object-cover"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-[#4a3658] sm:text-5xl">
          Happy Birthday Kiran
        </h1>

        {/* Divider */}
        <div className="mx-auto mt-5 flex max-w-xs items-center gap-3">
          <span className="h-[2px] flex-1 bg-[repeating-linear-gradient(90deg,#b89ee0_0px,#b89ee0_4px,transparent_4px,transparent_8px)]" />
          <span className="text-pink-400">✿</span>
          <span className="h-[2px] flex-1 bg-[repeating-linear-gradient(90deg,#b89ee0_0px,#b89ee0_4px,transparent_4px,transparent_8px)]" />
        </div>

        {/* Text */}
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-[#7a6088]">
          Today is all about smiles, happy moments, and reminding you how
          special you are thank you for all the laughs, the chaos, and the
          memories. you genuinely make life brighter ♡
        </p>

        {/* Music Card */}
        <div className="mx-auto mt-8 flex w-full max-w-md items-center gap-4 rounded-3xl border border-pink-100 bg-white p-4 shadow-lg">
          {/* Cover */}
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-pink-100 sm:h-16 sm:w-16">
            <img src={cover} alt="" className="h-full w-full object-cover" />
          </div>

          {/* Song Info */}
          <div className="flex-1 text-left">
            <h3 className="truncate text-lg font-semibold text-[#4a3658]">
              A little song for you
            </h3>

            <p className="text-xs uppercase tracking-[0.2em] text-[#c46b86]">
              picked with extra care
            </p>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pink-100">
              <motion.div
                animate={{
                  width: isPlaying ? "100%" : "0%",
                }}
                transition={{
                  duration: 27,
                  ease: "linear",
                }}
                className="h-full rounded-full bg-gradient-to-r from-pink-300 to-purple-300"
              />
            </div>
          </div>

          {/* Play */}
          <button
            onClick={handlePlay}
            className="flex h-12 w-12 shrink-0 items-center justify-center cursor-pointer rounded-full bg-gradient-to-b from-pink-300 to-pink-400 text-white shadow-[0_4px_0_#c46b86] transition hover:scale-105 active:scale-95"
          >
            <Play size={18} fill="white" />
          </button>
        </div>

        {/* Bottom text */}
        <p className="mt-5 text-lg italic text-[#8a5a87]">
          press play — i picked this one because it always reminds me of you.
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/third", { replace: true })}
          className="mt-10 rounded-full bg-gradient-to-b cursor-pointer from-pink-300 to-pink-400 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_5px_0_#c46b86] transition hover:scale-105 active:scale-95"
        >
         open the memories →
        </button>
      </motion.div>

      <audio ref={audioRef} src={song} />
    </div>
  );
}
