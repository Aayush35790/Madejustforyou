import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import ghost from "../assets/leeter.png";

export default function Fifth() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 flex items-center justify-center px-4 py-20 relative">
      {/* Background */}
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(#d8c7d8_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(135deg,transparent_48%,#d8c7d8_49%,transparent_50%)] bg-[length:180px_180px]" />

      {/* Floating Flowers */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300 text-2xl"
          initial={{
            y: 0,
            x: 0,
            rotate: 0,
            opacity: 0.7,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            top: `${10 + i * 10}%`,
            left: `${5 + i * 12}%`,
          }}
        >
          ✿
        </motion.div>
      ))}

      {/* Letter Container */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-2xl w-full"
      >
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <div className="px-5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 text-pink-400 text-xs tracking-[4px] uppercase flex items-center gap-2 shadow-sm">
            <Heart size={12} fill="currentColor" />A Birthday Letter
          </div>
        </div>

        {/* Main Card */}
        <div className="relative bg-[#f9f2ea] border border-pink-100 rounded-[35px] shadow-[0_10px_40px_rgba(255,192,203,0.25)] overflow-hidden">
          {/* Paper Lines */}
          <div className="absolute inset-0 opacity-40 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="border-b border-pink-100"
                style={{ marginTop: "38px" }}
              />
            ))}
          </div>

          <div className="relative z-10 px-8 md:px-12 py-14">
            {/* Cute Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.4,
                type: "spring",
                stiffness: 120,
              }}
              className="flex justify-center mb-6"
            >
              <div className="w-28 h-28 rounded-full bg-pink-50 border-4 border-pink-100 flex items-center justify-center shadow-inner overflow-hidden">
                <img
                  src={ghost}
                  alt="ghost"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Subtitle */}
            <p className="text-center text-[11px] uppercase tracking-[4px] text-pink-400 mb-4">
              ✿ a letter, just for you ✿
            </p>

            {/* Heading */}
            <h1
              className="text-center text-4xl md:text-5xl text-[#5d446b] mb-8"
              style={{
                fontFamily: "'Dancing Script', cursive",
              }}
            >
              happy birthday, yarr
            </h1>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-10">
              <div className="h-[1px] bg-pink-200 flex-1 border-dashed border-t border-pink-200" />
              <span className="text-pink-400">✿</span>
              <div className="h-[1px] bg-pink-200 flex-1 border-dashed border-t border-pink-200" />
            </div>

            {/* Letter Content */}
            <div className="space-y-7 text-[#5d446b] text-[20px] leading-[2.2rem] font-medium">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Thank you for being one of the best parts of my life honestly ❤️
                for the random bakchodi, endless gossip, weird conversations, unexpected cute
                moments, and all those little memories that somehow became
                important without us realizing.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                being around you just makes everything feel a little more fun.
                even the most normal days somehow turn into memorable ones
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                and honestly? you’re one of those people who can make my mood
                better without even trying ✨ and yeah… your smile is still
                unfairly cute 😉
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
              >
                and just so you know — no matter how much bakchodi happens,
                you’ll always be one of my favorite people ♡ and no matter what
                happens, just know there’ll always be one person silently
                cheering for you in the background 💗
              </motion.p>
            </div>

            {/* Bottom Divider */}
            <div className="flex items-center gap-3 mt-12 mb-8">
              <span className="text-pink-400 text-xl">💗</span>
              <div className="h-[1px] bg-pink-200 flex-1 border-dashed border-t border-pink-200" />
            </div>

            {/* Signature */}
            <div>
              <p
                className="text-4xl text-[#5d446b]"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                }}
              >
                with all the memories, fun & affection ✨
              </p>

              <p className="mt-3 uppercase tracking-[5px] text-pink-400 text-sm">
                — your bestfriend, Priyanshu
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="flex flex-col items-center mt-10">
          <p className="text-pink-300 uppercase tracking-[5px] text-xs mb-4">
            made with love & sleep deprivation
          </p>

          <motion.button
            whileHover={{
              scale: 1.05,
              y: -2,
            }}
            whileTap={{
              scale: 0.96,
            }}
            onClick={() => navigate("/", { replace: true })}
            className="px-8 py-4 rounded-full border border-pink-200 bg-white/70 backdrop-blur-md text-pink-500 tracking-[2px] uppercase text-sm shadow-md hover:shadow-xl transition-all duration-300"
          >
            Start Again ↺
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
