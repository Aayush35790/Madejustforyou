import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import pic from "../assets/pic2.png";

export default function First() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-24 overflow-hidden bg-gradient-to-br from-[#fff3f6] via-[#f8eff8] to-[#f4f0ff] flex flex-col items-center justify-start pt-6 sm:pt-8 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(#d8c7d8_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(135deg,transparent_48%,#d8c7d8_49%,transparent_50%)] bg-[length:180px_180px]" />

      {/* Top Text */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-5 py-2 border border-pink-100 shadow-sm backdrop-blur-md">
          <span className="text-pink-400 text-xs tracking-[4px] uppercase">
            ♡  A TINY SURPRISE
          </span>
        </div>

        <h1 className="mt-8 text-[#4f345d] text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          Happy Birthday, Betal  ♡
        </h1>

        <motion.p
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-4 text-pink-400 text-2xl italic font-semibold"
        >
          Hope this makes you smile
        </motion.p>

        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="mt-5 flex justify-center"
        >
          <img
            src={pic}
            alt=""
            className="h-44 w-44 object-contain sm:h-56 sm:w-56 scale-150"
          />
        </motion.div>
      </motion.div>

      {/* Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        // whileHover={{
        //   scale: 1.03,
        //   rotate: 1,
        // }}
        className="relative mx-auto mt-2 sm:mt-4 flex h-[280px] w-full max-w-[340px] items-center justify-center sm:h-[320px] sm:max-w-[380px]"
      >
        <button
          onClick={() => {
            setIsOpen(true);

            setTimeout(() => {
              navigate("/second", { replace: true });
            }, 1800);
          }}
          type="button"
          className="relative inline-block cursor-pointer focus:outline-none"
          style={{
            perspective: "1200px",
          }}
        >
          <motion.svg
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            viewBox="0 0 200 220"
            fill="none"
            className="w-[270px] sm:w-[320px] drop-shadow-[0_22px_36px_rgba(184,158,224,0.32)]"
          >
            <defs>
              <linearGradient id="md-env-paper" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff4e8" />
                <stop offset="100%" stopColor="#fbe6d0" />
              </linearGradient>

              <linearGradient id="md-env-flap" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#efcfb3" />
                <stop offset="100%" stopColor="#dca97f" />
              </linearGradient>

              <radialGradient id="md-env-flap-inner" cx="0.5" cy="0.2" r="0.9">
                <stop offset="0%" stopColor="#fff8ef" />
                <stop offset="100%" stopColor="#fff8ef" />
              </radialGradient>

              <radialGradient id="md-env-seal" cx="0.35" cy="0.3" r="0.85">
                <stop offset="0%" stopColor="#e87a92" />
                <stop offset="65%" stopColor="#c9526f" />
                <stop offset="100%" stopColor="#8d2f49" />
              </radialGradient>
            </defs>

            {/* Shadow */}
            <ellipse
              cx="100"
              cy="206"
              rx="78"
              ry="6"
              fill="#000"
              opacity="0.08"
            />

            {/* Body */}
            <rect
              x="10"
              y="80"
              width="180"
              height="116"
              rx="8"
              fill="url(#md-env-paper)"
              stroke="#b8856a"
              strokeWidth="2"
            />



            <path
              d="M10 80 L100 144 L190 80"
              stroke="#b8856a"
              strokeWidth="1.4"
              opacity="0.55"
              fill="none"
            />

            <path
              d="M10 196 L82 144"
              stroke="#b8856a"
              strokeWidth="1.2"
              opacity="0.4"
              fill="none"
            />

            <path
              d="M190 196 L118 144"
              stroke="#b8856a"
              strokeWidth="1.2"
              opacity="0.4"
              fill="none"
            />

            {/* Flap
            <motion.g
              animate={{
                rotateX: isOpen ? 180 : 0,
              }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: "100px 80px",
                transformBox: "fill-box",
              }}
            >
              <path 
                d="M10 80 L100 144 L190 80 Z"
                fill="url(#md-env-flap)"
                stroke="#b8856a"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              <path
                d="M30 84 L100 134 L170 84"
                stroke="#ffffff"
                strokeWidth="1"
                opacity="0.55"
                fill="none"
              />
            </motion.g> */}

            

            {/* Seal */}
            <motion.g
              animate={{
                scale: isOpen ? 0 : [1, 1.03, 1],
                opacity: isOpen ? 0 : 1,
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              style={{
                transformOrigin: "100px 144px",
              }}
            >
              <circle
                cx="100"
                cy="144"
                r="20"
                fill="url(#md-env-seal)"
                stroke="#8d2f49"
                strokeWidth="1.6"
              />

              <circle
                cx="100"
                cy="144"
                r="14"
                fill="none"
                stroke="#fff"
                strokeWidth="0.8"
                opacity="0.45"
              />

              <text
                x="100"
                y="149"
                textAnchor="middle"
                fontFamily="serif"
                fontWeight="700"
                fontSize="16"
                fill="#fff"
                opacity="0.95"
              >
                ♡
              </text>
            </motion.g>
          </motion.svg>

          <AnimatePresence>
            {isOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [-10, -40, -70],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5 }}
                  className="absolute left-10 top-10 text-3xl"
                >
                  🌸
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [-10, -60, -90],
                    x: [0, 20, 40],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.7 }}
                  className="absolute right-12 top-16 text-2xl"
                >
                  🌸
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [-10, -70, -100],
                    x: [0, -20, -40],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2 }}
                  className="absolute left-1/2 top-8 text-3xl"
                >
                  🌸
                </motion.div>

                {/* Letter
                <motion.div
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: -90, opacity: 1 }}
                  transition={{
                    duration: 1.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-1/2 top-[45%] z-[-1] w-[180px] -translate-x-1/2 rounded-xl bg-white p-5 shadow-xl"
                >
                  <p className="text-center text-sm text-pink-400">
                    made with love ♡
                  </p>
                </motion.div> */}
              </>
            )}
          </AnimatePresence>

          <motion.span
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[18px] uppercase tracking-[0.25em] text-[#c46b86]"
          >
            tap to open ✿
          </motion.span>
        </button>
      </motion.div>
    </div>
  );
}
