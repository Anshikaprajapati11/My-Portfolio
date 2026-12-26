
import React from "react";
import { motion } from "framer-motion";
import resume from "../assets/Experience/Anshika_resume.pdf";

// Same star background used in Hero.jsx, Services.jsx and Certificates.jsx
const stars = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  left: (i * 37.73) % 100,
  top: (i * 19.37) % 100,
  size: i % 13 === 0 ? 2.5 : i % 5 === 0 ? 1.8 : 1,
  duration: 2 + (i % 5) * 0.8,
  delay: (i % 9) * 0.6,
}));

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

const dustParticles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: (i * 31.7) % 100,
  top: (i * 47.3) % 100,
  size: 1 + (i % 3) * 0.6,
  duration: 18 + (i % 7) * 4,
  delay: (i % 10) * -2,
}));

const Footer = () => {
  return (
    <footer
      className="
        bg-white
        dark:bg-[#08080d]
        text-gray-600
        dark:text-gray-400
        py-10
        px-6
        md:px-12
        w-full
        font-mono
        text-[10px]
        md:text-xs
        tracking-widest
        flex
        flex-col
        justify-between
        border-t
        border-purple-200
        dark:border-purple-500/20
        transition-colors
        duration-700
        relative
        overflow-hidden
      "
    >

      {/* ==================================================
          SAME STAR BACKGROUND AS HERO, SERVICES AND CERTIFICATES
      ================================================== */}

      <div className="hidden dark:block absolute inset-0 z-[1] overflow-hidden pointer-events-none">

        {/* Purple nebula / aurora layers */}
        <motion.div
          className="absolute -top-[25%] left-[5%] w-[90%] h-[65%] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(109,40,217,0.18) 0%, rgba(76,29,149,0.10) 38%, transparent 72%)",
          }}
          animate={{
            x: [0, 35, -20, 0],
            y: [0, 18, -12, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute -bottom-[20%] right-[-15%] w-[75%] h-[65%] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(88,28,135,0.16) 0%, rgba(76,29,149,0.08) 42%, transparent 72%)",
          }}
          animate={{
            x: [0, -30, 20, 0],
            y: [0, -18, 12, 0],
            scale: [1, 0.94, 1.06, 1],
          }}
          transition={{
            duration: 34,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Subtle violet glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(91,33,182,0.08),transparent_65%)]" />

        {/* Twinkling stars */}
        {stars.map((star) => (
          <motion.span
            key={`star-${star.id}`}
            className="absolute rounded-full bg-violet-100"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: "0 0 6px rgba(196,181,253,0.8)",
            }}
            animate={{
              opacity: [0.2, 0.9, 0.35, 1, 0.2],
              scale: [0.8, 1.2, 0.9, 1.3, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Random-direction shooting stars */}
        {shootingStars.map((star) => {
          const radians = (star.angle * Math.PI) / 180;
          const moveX = Math.cos(radians) * star.distance;
          const moveY = Math.sin(radians) * star.distance;

          return (
            <motion.div
              key={`shooting-star-${star.id}`}
              className="absolute"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                rotate: `${star.angle}deg`,
                width: `${star.width}px`,
                height: "2px",
              }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: [0, moveX],
                y: [0, moveY],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
                repeatDelay: star.repeatDelay,
                ease: "easeOut",
              }}
            >
              <div
                className="absolute right-0 top-0 h-[2px] w-full"
                style={{
                  background:
                    "linear-gradient(to left, rgba(255,255,255,1), rgba(196,181,253,0.75), rgba(139,92,246,0.25), transparent)",
                  boxShadow: "0 0 10px rgba(196,181,253,0.8)",
                }}
              />

              <div
                className="absolute right-0 -top-[2px] h-[6px] w-[6px] rounded-full bg-white"
                style={{
                  boxShadow:
                    "0 0 8px 2px rgba(221,214,254,0.9), 0 0 18px rgba(139,92,246,0.8)",
                }}
              />
            </motion.div>
          );
        })}

        {/* Brighter stars */}
        {brightStars.map((star, index) => (
          <motion.div
            key={`bright-star-${index}`}
            className="absolute"
            style={{
              top: star.top,
              left: star.left,
            }}
            animate={{
              opacity: [0.45, 1, 0.55],
              scale: [0.85, 1.15, 0.85],
            }}
            transition={{
              duration: 3 + index * 0.7,
              delay: index * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="absolute left-1/2 top-1/2 h-5 w-px -translate-x-1/2 -translate-y-1/2 bg-violet-200/80 shadow-[0_0_8px_rgba(196,181,253,0.9)]" />

            <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 bg-violet-200/80 shadow-[0_0_8px_rgba(196,181,253,0.9)]" />

            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_3px_rgba(221,214,254,0.9)]" />
          </motion.div>
        ))}

        {/* Slowly floating dust particles */}
        {dustParticles.map((particle) => (
          <motion.span
            key={`dust-${particle.id}`}
            className="absolute rounded-full bg-violet-300/50"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              filter: "blur(0.5px)",
            }}
            animate={{
              y: [0, -35, 12, 0],
              x: [0, 12, -10, 0],
              opacity: [0.08, 0.35, 0.15, 0.08],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Dark vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.48)_100%)]" />

      </div>

      {/* ==============================
          TOP ROW
      ============================== */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-8
          md:gap-8
          w-full
          font-medium
          relative
          z-10
        "
      >
        {/* LEFT */}

        <div className="flex flex-col gap-1">
          <p className="text-gray-600 dark:text-gray-400">
            Computer Science Student
          </p>

          <p className="text-gray-600 dark:text-gray-400">
            Developer & Problem Solver
          </p>

          <p className="text-gray-600 dark:text-gray-400">
            Building with curiosity
          </p>
        </div>

        {/* SOCIAL ICONS */}

        <div
          className="
            flex
            items-center
            justify-start
            md:justify-center
            gap-5
          "
        >
          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/anshika-prajapati-995690306/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="
              text-purple-500
              dark:text-purple-400
              hover:text-purple-600
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]
              transition-all
              duration-300
            "
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.57V9H3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
            </svg>
          </a>

          {/* GitHub */}

          <a
            href="https://github.com/Anshikaprajapati11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="
              text-purple-500
              dark:text-purple-400
              hover:text-purple-600
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]
              transition-all
              duration-300
            "
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12C22 6.48 17.52 2 12 2Z" />
            </svg>
          </a>

          {/* Email */}

          <a
            href="mailto:anshikaprajapati110405@gmail.com"
            aria-label="Email"
            className="
              text-purple-500
              dark:text-purple-400
              hover:text-purple-600
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]
              transition-all
              duration-300
            "
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>
        </div>

        {/* RIGHT */}

        <div className="flex flex-col gap-1 md:items-end">
          <p className="text-gray-500 dark:text-gray-400">
            Open to Opportunities
          </p>

          <p className="text-gray-500 dark:text-gray-400">
            {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* ==============================
          MIDDLE TEXT
      ============================== */}

      <div
        className="
          w-full
          flex
          justify-center
          items-center
          py-10
          md:py-12
          overflow-hidden
          relative
          z-10
        "
      >
        <div className="flex items-center justify-center gap-4">
          {/* Left Sparkle */}

          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="
              text-purple-500
              dark:text-purple-400
              drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]
            "
          >
            <path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5L12 3Z" />
          </svg>

          {/* CENTER TEXT */}

          <motion.h2
            animate={{
              textShadow: [
                "0 0 8px rgba(168,85,247,0.35)",
                "0 0 18px rgba(168,85,247,0.65)",
                "0 0 8px rgba(168,85,247,0.35)",
              ],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              textShadow:
                "0 0 12px rgba(168,85,247,0.9), 0 0 28px rgba(139,92,246,0.6)",
            }}
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              leading-none
              font-sans
              font-black
              tracking-tighter
              select-none
              text-purple-500
              dark:text-purple-400
              transition-all
              duration-300
            "
          >
            code • create • evolve
          </motion.h2>

          {/* Right Sparkle */}

          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="
              text-purple-500
              dark:text-purple-400
              drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]
            "
          >
            <path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5L12 3Z" />
          </svg>
        </div>
      </div>

      {/* ==============================
          BOTTOM ROW
      ============================== */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-8
          md:gap-8
          w-full
          items-end
          font-medium
          relative
          z-10
        "
      >
        {/* LEFT */}

        <div className="flex flex-col gap-4">
          <a
            href="#contact"
            className="
              underline
              underline-offset-4
              decoration-1
              font-bold
              text-purple-600
              dark:text-purple-400
              hover:text-purple-700
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]
              transition-all
              duration-300
            "
          >
            Contact
          </a>

          {/* VIEW RESUME */}

          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="
              underline
              underline-offset-4
              decoration-1
              font-bold
              text-purple-600
              dark:text-purple-400
              hover:text-purple-700
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]
              transition-all
              duration-300
            "
          >
            View Resume
          </a>

          <p
            className="
              text-gray-400
              dark:text-white/40
              font-mono
              text-[9px]
              md:text-[10px]
            "
          >
            &copy; {new Date().getFullYear()} Anshika Prajapati | Built with
            React
          </p>
        </div>

        {/* CENTER */}

        <div className="flex flex-col gap-1 md:items-center">
          <a
            href="mailto:anshikaprajapati110405@gmail.com"
            className="
              underline
              underline-offset-4
              decoration-1
              lowercase
              text-gray-600
              dark:text-gray-400
              hover:text-purple-600
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]
              transition-all
              duration-300
            "
          >
            anshikaprajapati110405@gmail.com
          </a>
        </div>

        {/* RIGHT */}

        <div className="flex flex-col gap-1 md:items-end">
          <a
            href="#"
            className="
              underline
              underline-offset-4
              text-gray-500
              dark:text-gray-400
              hover:text-purple-600
              dark:hover:text-purple-300
              hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]
              transition-all
              duration-300
            "
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
