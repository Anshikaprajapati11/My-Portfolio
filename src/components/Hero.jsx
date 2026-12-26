
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

// Natural random star positions
const stars = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  left: (i * 37.73) % 100,
  top: (i * 19.37) % 100,
  size: i % 13 === 0 ? 2.5 : i % 5 === 0 ? 1.8 : 1,
  duration: 2 + (i % 5) * 0.8,
  delay: (i % 9) * 0.6,
}));

// Random shooting star configuration
const shootingStars = Array.from({ length: 12 }, (_, i) => {
  const angle = 20 + Math.random() * 45;
  const direction = Math.random() > 0.5 ? 1 : -1;

  return {
    id: i,
    top: 5 + Math.random() * 75,
    left: Math.random() * 85,
    angle: angle * direction,
    distance: 750 + Math.random() * 550,
    duration: 1.1 + Math.random() * 1.2,
    width: 100 + Math.random() * 170,
    delay: Math.random() * 30,
    repeatDelay: 12 + Math.random() * 18,
  };
});

const brightStars = [
  { top: "18%", left: "72%" },
  { top: "42%", left: "88%" },
  { top: "75%", left: "62%" },
  { top: "25%", left: "30%" },
];

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-[#030205] text-white flex items-center"
    >
      {/* Deep Black Background */}
      <div className="absolute inset-0 bg-[#030205]" />

      {/* Purple Nebula - Top */}
      <motion.div
        className="absolute -top-40 left-[-10%] w-[650px] h-[650px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(91,33,182,0.20) 0%, rgba(76,29,149,0.10) 35%, transparent 70%)",
          filter: "blur(75px)",
        }}
        animate={{
          x: [0, 70, -30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Purple Nebula - Bottom */}
      <motion.div
        className="absolute bottom-[-30%] right-[-10%] w-[750px] h-[750px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(126,34,206,0.18) 0%, rgba(88,28,135,0.08) 40%, transparent 70%)",
          filter: "blur(90px)",
        }}
        animate={{
          x: [0, -60, 30, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle Violet Light */}
      <div
        className="absolute top-[35%] left-[35%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(147,51,234,0.09), transparent 70%)",
          filter: "blur(65px)",
        }}
      />

      {/* Star Field */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow:
                star.size > 2
                  ? "0 0 5px #fff, 0 0 12px rgba(192,132,252,0.8)"
                  : "0 0 4px rgba(255,255,255,0.8)",
            }}
            animate={{
              opacity: [0.2, 0.85, 0.35, 1, 0.2],
              scale: [0.8, 1.2, 0.9, 1.15, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Bright Twinkling Stars */}
      {brightStars.map((position, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: position.top,
            left: position.left,
          }}
          animate={{
            opacity: [0.2, 1, 0.3, 0.9, 0.2],
            scale: [0.7, 1.4, 0.8, 1.2, 0.7],
          }}
          transition={{
            duration: 3 + i,
            delay: i * 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-2 h-2">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white shadow-[0_0_8px_white]" />
            <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white shadow-[0_0_8px_white]" />
            <div className="absolute inset-[2px] rounded-full bg-white shadow-[0_0_8px_2px_white,0_0_18px_4px_#a855f7]" />
          </div>
        </motion.div>
      ))}

      {/* Random Direction Shooting Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {shootingStars.map((star) => {
          const radians = (star.angle * Math.PI) / 180;

          const moveX = Math.cos(radians) * star.distance;
          const moveY = Math.sin(radians) * star.distance;

          return (
            <motion.div
              key={star.id}
              className="absolute"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                width: `${star.width}px`,
                height: "2px",
                rotate: `${star.angle}deg`,
                transformOrigin: "center",
              }}
              initial={{
                x: 0,
                y: 0,
                opacity: 0,
              }}
              animate={{
                x: [0, moveX, moveX + moveX * 0.05],
                y: [0, moveY, moveY + moveY * 0.05],
                opacity: [0, 1, 0.85, 0],
              }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
                repeatDelay: star.repeatDelay,
                ease: "easeOut",
              }}
            >
              {/* Meteor Trail */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.08) 35%, rgba(196,181,253,0.45) 75%, #ffffff 100%)",
                  filter: "blur(0.8px)",
                  boxShadow:
                    "0 0 5px rgba(196,181,253,0.8), 0 0 12px rgba(147,51,234,0.5)",
                }}
              />

              {/* Bright White Meteor Head */}
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: "4px",
                  height: "4px",
                  background: "#ffffff",
                  boxShadow:
                    "0 0 4px 2px #ffffff, 0 0 12px 4px rgba(221,214,254,0.9), 0 0 22px 6px rgba(147,51,234,0.65)",
                }}
              />

              {/* Soft Glow */}
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: "12px",
                  height: "12px",
                  background: "rgba(196,181,253,0.35)",
                  filter: "blur(7px)",
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Floating Dust Particles */}
      {Array.from({ length: 30 }, (_, i) => (
        <motion.div
          key={`dust-${i}`}
          className="absolute w-[2px] h-[2px] rounded-full bg-purple-200 pointer-events-none"
          style={{
            left: `${(i * 31.7) % 100}%`,
            top: `${(i * 23.9) % 100}%`,
            opacity: 0.35,
            boxShadow: "0 0 7px rgba(192,132,252,0.8)",
          }}
          animate={{
            y: [-10, -45, -10],
            x: [0, 12, -8, 0],
            opacity: [0.1, 0.5, 0.15],
          }}
          transition={{
            duration: 8 + (i % 6) * 2,
            delay: (i % 8) * 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Dark Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(3,2,5,0.45) 100%)",
        }}
      />

      {/* Hero Content - Center Aligned */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex justify-center text-center">
        <div className="max-w-3xl w-full flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-purple-300 text-lg md:text-xl mb-4 tracking-wide"
          >
            Hi, I'm Anshika Prajapati
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight"
          >
            Web Developer
            <span className="text-purple-400">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-6 max-w-xl text-gray-300 text-base md:text-lg leading-relaxed"
          >
            I build fast, scalable and modern web applications using React,
            Node.js and Tailwind CSS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mt-9"
          >
            <a
              href="#services"
              className="px-7 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all duration-300 shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.55)]"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-purple-400/60 text-white hover:bg-purple-500/10 font-medium transition-all duration-300"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-purple-300/80"
        animate={{ y: [0, 9, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span className="text-[10px] tracking-[4px] uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-purple-400 to-transparent" />
      </motion.a>
    </section>
  );
};

export default Hero;
