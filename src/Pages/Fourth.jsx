import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
  Heart,
  SkipBack,
  SkipForward,
  Repeat2,
  Shuffle,
  Play,
  Pause,
} from "lucide-react";

import { useRef, useState } from "react";

import song1 from "../assets/Chogada.jpg";
import song2 from "../assets/Mohtarma.jpg";
import song3 from "../assets/TuJaaneNa.jpg";
import frame from "../assets/pic4.png";

/* SONGS */
import audio1 from "../assets/song1.mp3";
import audio2 from "../assets/song2.mp3";
import audio3 from "../assets/song3.mp3";

export default function Fourth() {
  const navigate = useNavigate();

  const songs = [
    {
      title: "Chogada ♡",
      artist: "Darshan Raval, Asees Kaur",
      image: song1,
      audio: audio1,
      vibe: "Your favourite.",
    },

    {
      title: "Mohatrma ♡",
      artist: "Khasa Aala Chahar, Upasna Gahlot",
      image: song2,
      audio: audio2,
      vibe: "My favourite.",
    },

    {
      title: "Tu Jaane Na ♡",
      artist: "Pritam, Atif Aslam",
      image: song3,
      audio: audio3,
      vibe: "Our random bike ride concert :)",
    },
  ];

  const [currentSong, setCurrentSong] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(songs[currentSong].audio);

    const audio = audioRef.current;

    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    const handleSongEnd = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", updateProgress);

    audio.addEventListener("ended", handleSongEnd);

    return () => {
      audio.pause();

      audio.removeEventListener("timeupdate", updateProgress);

      audio.removeEventListener("ended", handleSongEnd);
    };
  }, [currentSong]);

  const playSong = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const changeSong = (index) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    setCurrentSong(index);

    setTimeout(() => {
      audioRef.current.play();
      setIsPlaying(true);
    }, 100);
  };

  const musicNotes = [...Array(20)].map(() => ({
    randomX: Math.random() * 1400,
    moveX: Math.random() * 120 - 60,
    duration: 8 + Math.random() * 10,
    delay: Math.random() * 5,
  }));

  const formatTime = (time) => {
    if (!time) return "00:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${String(minutes).padStart(
      2,
      "0",
    )}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#fff7fb] px-4 sm:px-6 py-10">
      {/* bg dotted */}
      <div className="absolute inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(#f9a8d4 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* diagonal lines */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,transparent_48%,#fbcfe855_49%,transparent_50%,transparent_100%)] bg-[size:120px_120px]" />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {musicNotes.map((note, i) => {
          const icons = ["♫", "♪", "♬", "🎶"];

          return (
            <motion.div
              key={i}
              initial={{
                y: -100,
                x: note.randomX,
                rotate: 0,
                opacity: 0.5,
              }}
              animate={{
                y: "120vh",
                rotate: 360,
                x: note.randomX + note.moveX,
              }}
              transition={{
                duration: note.duration,
                repeat: Infinity,
                delay: note.delay,
                ease: "linear",
              }}
              className="absolute text-2xl text-pink-300"
            >
              {icons[Math.floor(Math.random() * icons.length)]}
            </motion.div>
          );
        })}
      </div>

      {/* heading */}
      <div className="text-center mt-4 relative z-10">
        <p
          className="text-pink-400 text-4xl sm:text-5xl"
          style={{
            fontFamily: "'Dancing Script', cursive",
          }}
        >
          your
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl leading-none font-black text-[#4f2c64]">
          favourite song
        </h1>

        <p className="mt-4 text-lg sm:text-2xl text-[#5b3b6f] px-4">
          a playlist that reminds me of{" "}
          <span className="text-pink-400 font-semibold">you.</span>
        </p>
      </div>

      {/* subtitle */}
      <div className="flex justify-center mt-8 relative z-10 px-2">
        <div className="bg-white/80 border border-pink-200 shadow-md rounded-[28px] px-5 sm:px-10 py-5 flex items-center gap-4 sm:gap-5 max-w-xl">
          <Heart className="text-pink-400 fill-pink-400 shrink-0" />

          <div>
            <p className="text-[#4f2c64] text-base sm:text-xl">
              some songs just hit different...
            </p>

            <p className="text-[#4f2c64] text-base sm:text-xl">
              and these are 3 of them.
            </p>
          </div>
        </div>
      </div>

      {/* layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-10 mt-16 relative z-10">
        {/* left card */}
        {/* LEFT CARD */}
        <div className="flex flex-col gap-6">
          {songs
            .filter((_, index) => index !== currentSong)
            .slice(0, 1)
            .map((song) => {
              const realIndex = songs.findIndex((s) => s.title === song.title);

              return (
                <motion.div
                  key={song.title}
                  whileHover={{ y: -8 }}
                  onClick={() => changeSong(realIndex)}
                  className="relative bg-white/70 border border-pink-200 shadow-lg rounded-[34px] p-5 backdrop-blur-md cursor-pointer"
                >
                  <img
                    src={frame}
                    alt=""
                    className="absolute -top-3 -left-3 w-25 h-25 object-contain rotate-12"
                  />
                  <img
                    src={song.image}
                    alt=""
                    className="rounded-3xl h-56 md:h-72 w-full object-cover"
                  />

                  <h2 className="mt-5 text-2xl md:text-4xl font-bold text-[#4f2c64]">
                    {song.title}
                  </h2>

                  <p className="text-pink-400 mt-1 text-lg">{song.artist}</p>

                  <p className="mt-5 text-[#5b3b6f] text-base md:text-lg">
                    {song.vibe}
                  </p>
                </motion.div>
              );
            })}
        </div>

        {/* center player */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={
              isPlaying
                ? {
                    rotate: 360,
                  }
                : {}
            }
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[420px] md:h-[420px] rounded-full bg-black shadow-2xl flex items-center justify-center"
          >
            {/* rings */}
            <div className="absolute inset-5 border border-white/10 rounded-full" />
            <div className="absolute inset-12 border border-white/10 rounded-full" />
            <div className="absolute inset-20 border border-white/10 rounded-full" />

            {/* center image */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-pink-300 flex items-center justify-center overflow-hidden">
              <img
                src={songs[currentSong].image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* dotted ring */}
            <div className="absolute -inset-5 rounded-full border-[3px] border-dashed border-pink-300" />
          </motion.div>

          <h2 className="mt-8 text-3xl md:text-5xl font-bold text-[#4f2c64] text-center">
            {songs[currentSong].title}
          </h2>

          <p className="text-pink-400 text-lg md:text-2xl mt-2 text-center">
            “{songs[currentSong].vibe}”
          </p>

          {/* progress */}
          <div className="w-full mt-6 px-4">
            <div className="flex justify-between text-[#5b3b6f] text-sm sm:text-base">
              <span>{formatTime(currentTime)}</span>

              <span>{formatTime(duration)}</span>
            </div>

            <div className="h-2 rounded-full bg-pink-100 mt-2 overflow-hidden">
              <div
                className="h-full bg-pink-400 rounded-full transition-all duration-200"
                style={{
                  width: `${duration ? (currentTime / duration) * 100 : 0}%`,
                }}
              />
            </div>
          </div>

          {/* controls */}
          <div className="flex items-center gap-4 sm:gap-8 mt-8">
            <Shuffle className="text-[#5b3b6f]" />

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                changeSong(
                  currentSong === 0 ? songs.length - 1 : currentSong - 1,
                )
              }
            >
              <SkipBack className="text-[#5b3b6f]" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={playSong}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-pink-400 flex items-center justify-center shadow-lg"
            >
              {isPlaying ? (
                <Pause className="fill-white text-white" size={30} />
              ) : (
                <Play className="fill-white text-white ml-1" size={30} />
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                changeSong(
                  currentSong === songs.length - 1 ? 0 : currentSong + 1,
                )
              }
            >
              <SkipForward className="text-[#5b3b6f]" />
            </motion.button>

            <Repeat2 className="text-[#5b3b6f]" />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {songs
            .filter((_, index) => index !== currentSong)
            .slice(1, 2)
            .map((song) => {
              const realIndex = songs.findIndex((s) => s.title === song.title);

              return (
                <motion.div
                  key={song.title}
                  whileHover={{ y: -8 }}
                  onClick={() => changeSong(realIndex)}
                  className="bg-white/70 border border-pink-200 shadow-lg rounded-[34px] p-5 backdrop-blur-md cursor-pointer"
                >
                  <img
                    src={frame}
                    alt=""
                    className="absolute -top-3 -left-3 w-25 h-25 object-contain rotate-12"
                  />
                  <img
                    src={song.image}
                    alt=""
                    className="rounded-3xl h-56 md:h-72 w-full object-cover"
                  />

                  <h2 className="mt-5 text-2xl md:text-4xl font-bold text-[#4f2c64]">
                    {song.title}
                  </h2>

                  <p className="text-pink-400 mt-1 text-lg">{song.artist}</p>

                  <p className="mt-5 text-[#5b3b6f] text-base md:text-lg">
                    {song.vibe}
                  </p>
                </motion.div>
              );
            })}
        </div>
      </div>

      {/* bottom box */}

      <div className="mt-16 bg-white/70 border border-pink-200 shadow-lg rounded-[35px] p-6 md:p-8 backdrop-blur-md relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="text-5xl md:text-6xl">🎧</div>

            <h3
              className="mt-3 text-3xl md:text-4xl text-pink-400"
              style={{
                fontFamily: "'Dancing Script', cursive",
              }}
            >
              why these?
            </h3>

            <p className="mt-4 text-lg md:text-2xl text-[#5b3b6f] leading-relaxed">
              one belongs to you.
              <br />
              one belongs to me.
              <br />
              and one belongs to us.
            </p>
          </div>

          <div>
            <h3
              className="text-3xl md:text-4xl text-pink-400"
              style={{
                fontFamily: "'Dancing Script', cursive",
              }}
            >
              currently on repeat
            </h3>

            <div className="flex items-center gap-5 mt-6">
              <div className="w-20 h-20 rounded-3xl bg-pink-200 overflow-hidden">
                <img
                  src={songs[currentSong].image}
                  alt="song3"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="text-2xl md:text-3xl font-bold text-[#4f2c64]">
                  {songs[currentSong].title}
                </h4>

                <p className="text-[#5b3b6f] text-lg md:text-xl">
                  on loop, always.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* quote */}
      <div className="text-center mt-14 relative z-10 px-4">
        <p className="text-2xl md:text-4xl text-[#4f2c64] italic leading-relaxed">
          Made this page, just to fix your mood
          <br />
          and steal a{" "}
          <span className="text-pink-400">little smile from you :)</span>
        </p>
      </div>

      <div className="flex justify-center mt-12 relative z-10">
        <motion.button
          whileHover={{
            scale: 1.05,
            y: -3,
          }}
          whileTap={{
            scale: 0.96,
          }}
          onClick={() => navigate("/fifth")}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-300 to-pink-400 text-white text-lg font-semibold shadow-lg cursor-pointer"
        >
          open the letter 💌
        </motion.button>
      </div>
    </div>
  );
}
