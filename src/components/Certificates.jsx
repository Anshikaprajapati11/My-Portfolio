import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  Award,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
  Database,
  BrainCircuit,
  Network,
  BarChart3,
  GraduationCap,
} from "lucide-react";

// Same star background used in Hero.jsx and Services.jsx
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

// ======================================================
// CERTIFICATE FILES
// ======================================================

import ciscoCyber1 from "../assets/certificates/Cisco CyberSecurity - 1.pdf";
import ciscoCyber2 from "../assets/certificates/Cisco CyberSecurity - 2.pdf";
import nptelJava from "../assets/certificates/NPTEL Programming In Java.pdf";
import packetTracer from "../assets/certificates/packetTracer.pdf";
import python1 from "../assets/certificates/PythonEssentials -1.pdf";
import python2 from "../assets/certificates/PythonEssentials - 2.pdf";
import introDataScience from "../assets/certificates/Intro to DataScience.pdf";
import applyAI from "../assets/certificates/Apply AI Analyze.pdf";
import dataAnalytics from "../assets/certificates/DataAnalytics Essentials.pdf";
import ccnaEnsa from "../assets/certificates/CCNAENSA.pdf";
import ccnaItn from "../assets/certificates/CCNAITN.pdf";
import ccnaSrwe from "../assets/certificates/CCNASRWE.pdf";
import introModernAI from "../assets/certificates/Intro to Modern AI.pdf";
import programmingCpp from "../assets/certificates/C++.pdf";
import hackSrit from "../assets/certificates/HackSRIT.pdf";
import ciscoAictE from "../assets/certificates/CISCO AICTE .pdf";

// ======================================================
// CERTIFICATE DATA
// ======================================================

const certificates = [
  {
    id: 1,
    title: "Cisco Certified Cyber Security",
    shortName: "Cyber Security",
    date: "May'24",
    category: "Cyber Security",
    icon: Network,
    files: [ciscoCyber1, ciscoCyber2],
  },
  {
    id: 2,
    title: "Programming in C++",
    shortName: "C++",
    date: "Mar'24",
    category: "Programming",
    icon: Code2,
    files: [programmingCpp],
  },
  {
    id: 3,
    title: "Programming in Java From NPTEL",
    shortName: "Java",
    date: "Jan'25",
    category: "Programming",
    icon: Code2,
    files: [nptelJava],
  },
  {
    id: 4,
    title: "Cisco Packet Tracer",
    shortName: "Packet Tracer",
    date: "Jul'24",
    category: "Networking",
    icon: Network,
    files: [packetTracer],
  },
  {
    id: 5,
    title: "Python Essential 1 & 2",
    shortName: "Python",
    date: "May'26",
    category: "Programming",
    icon: Code2,
    files: [python1, python2],
  },
  {
    id: 6,
    title: "Intro to Data Science",
    shortName: "Data Science",
    date: "May'26",
    category: "Data Science",
    icon: Database,
    files: [introDataScience],
  },
  {
    id: 7,
    title: "Apply AI & Intro to Modern AI",
    shortName: "AI",
    date: "May'26 – Jun'26",
    category: "Artificial Intelligence",
    icon: BrainCircuit,
    files: [applyAI, introModernAI],
  },
  {
    id: 8,
    title: "Data Analytics Essential",
    shortName: "Analytics",
    date: "May'26",
    category: "Data Analytics",
    icon: BarChart3,
    files: [dataAnalytics],
  },
  {
    id: 9,
    title: "CCNA Certifications",
    shortName: "CCNA",
    date: "Jun'26",
    category: "Networking",
    icon: Network,
    files: [ccnaEnsa, ccnaItn, ccnaSrwe],
  },
  {
    id: 10,
    title: "HACK SRIT Hackathon",
    shortName: "HACK SRIT",
    date: "—",
    category: "Hackathon",
    icon: Award,
    files: [hackSrit],
  },
  {
    id: 11,
    title: "Cisco AICTE Virtual Internship",
    shortName: "Cisco AICTE",
    date: "—",
    category: "Virtual Internship",
    icon: Network,
    files: [ciscoAictE],
  },
];

// ======================================================
// DESKTOP ORBIT NODE
// ======================================================

const OrbitNode = ({
  certificate,
  index,
  total,
  orbitRotation,
  isHovered,
  setHovered,
  onSelect,
}) => {
  const Icon = certificate.icon;

  const counterRotation = useTransform(
    orbitRotation,
    (rotation) => -rotation
  );

  const radius = 300;

  const angle =
    (index / total) * Math.PI * 2 - Math.PI / 2;

  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  const cardOnLeft = x < 0;

  return (
    <motion.div
      className="
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
      "
      style={{
        x,
        y,
      }}
    >
      <motion.div
        style={{
          rotate: counterRotation,
        }}
        className="relative"
      >
        <motion.button
          type="button"
          onMouseEnter={() =>
            setHovered(certificate.id)
          }
          onMouseLeave={() =>
            setHovered(null)
          }
          onClick={() =>
            onSelect(certificate)
          }
          whileHover={{
            scale: 1.08,
          }}
          className="
            relative
            z-30
            flex
            flex-col
            items-center
            gap-2
            cursor-pointer
            outline-none
          "
        >
          <div
            className={`
              relative
              w-14
              h-14
              rounded-full
              flex
              items-center
              justify-center
              border
              backdrop-blur-xl
              transition-all
              duration-300
              ${
                isHovered
                  ? `
                    bg-purple-100
                    border-purple-500
                    text-purple-700
                    shadow-[0_0_30px_rgba(124,58,237,0.7)]
                    dark:bg-purple-500/20
                    dark:border-purple-300
                    dark:text-purple-200
                    dark:shadow-[0_0_35px_rgba(168,85,247,0.9)]
                  `
                  : `
                    bg-white/90
                    border-purple-200
                    text-purple-600
                    shadow-[0_0_15px_rgba(124,58,237,0.15)]
                    dark:bg-[#0d0918]/95
                    dark:border-purple-500/30
                    dark:text-purple-300
                    dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]
                  `
              }
            `}
          >
            <Icon size={22} />

            <span
              className="
                absolute
                top-1
                right-1
                w-2
                h-2
                rounded-full
                bg-purple-400
                shadow-[0_0_9px_rgba(168,85,247,1)]
              "
            />
          </div>

          <span
            className="
              whitespace-nowrap
              text-xs
              font-bold
              text-gray-600
              dark:text-gray-400
              transition-colors
            "
          >
            {certificate.shortName}
          </span>
        </motion.button>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.82,
                x: cardOnLeft ? 12 : -12,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.82,
                x: cardOnLeft ? 12 : -12,
              }}
              transition={{
                duration: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() =>
                setHovered(certificate.id)
              }
              onMouseLeave={() =>
                setHovered(null)
              }
              style={{
                transformStyle: "preserve-3d",
              }}
              className={`
                absolute
                top-1/2
                -translate-y-1/2
                w-60
                rounded-2xl
                p-4
                bg-white/95
                dark:bg-[#0d0918]/95
                border
                border-purple-200
                dark:border-purple-500/40
                backdrop-blur-xl
                shadow-[0_20px_50px_rgba(124,58,237,0.25)]
                dark:shadow-[0_0_35px_rgba(168,85,247,0.55)]
                z-[500]
                text-left
                ${
                  cardOnLeft
                    ? `
                      right-full
                      mr-5
                    `
                    : `
                      left-full
                      ml-5
                    `
                }
              `}
            >
              <span
                className={`
                  absolute
                  top-1/2
                  -translate-y-1/2
                  w-3
                  h-3
                  rotate-45
                  bg-white
                  dark:bg-[#0d0918]
                  border
                  border-purple-200
                  dark:border-purple-500/40
                  ${
                    cardOnLeft
                      ? `
                        -right-[6px]
                        border-l-0
                        border-b-0
                      `
                      : `
                        -left-[6px]
                        border-r-0
                        border-t-0
                      `
                  }
                `}
              />

              <motion.div
                animate={{
                  y: [0, -4, 0],
                  rotateX: [0, 1.5, 0],
                  rotateY: [0, -1.5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <div
                  className="
                    relative
                    w-11
                    h-11
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    bg-purple-100
                    dark:bg-purple-500/10
                    text-purple-600
                    dark:text-purple-300
                    border
                    border-purple-200
                    dark:border-purple-500/30
                    mb-4
                  "
                >
                  <Icon size={22} />
                </div>

                <p
                  className="
                    relative
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.18em]
                    text-purple-600
                    dark:text-purple-300
                  "
                >
                  {certificate.category}
                </p>

                <h3
                  className="
                    relative
                    mt-2
                    text-sm
                    font-black
                    leading-tight
                    text-gray-900
                    dark:text-white
                  "
                >
                  {certificate.title}
                </h3>

                <p
                  className="
                    relative
                    mt-2
                    text-xs
                    font-semibold
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  Earned {certificate.date}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onSelect(certificate)
                  }
                  className="
                    relative
                    mt-4
                    inline-flex
                    items-center
                    gap-2
                    px-3
                    py-2
                    rounded-lg
                    bg-purple-100
                    dark:bg-purple-500/10
                    border
                    border-purple-200
                    dark:border-purple-500/30
                    text-xs
                    font-bold
                    text-purple-700
                    dark:text-purple-300
                    hover:bg-purple-200
                    dark:hover:bg-purple-500/20
                    transition-all
                  "
                >
                  VIEW CERTIFICATE
                  <ExternalLink size={13} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

// ======================================================
// CERTIFICATE MODAL
// ======================================================

const CertificateModal = ({
  certificate,
  onClose,
}) => {
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  if (!certificate) return null;

  const currentFile = certificate.files[activeFileIndex];

  return (
    <AnimatePresence>
      <motion.div
        className="
          fixed
          inset-0
          z-[9999]
          flex
          items-center
          justify-center
          p-4
          sm:p-8
          bg-black/60
          dark:bg-black/80
          backdrop-blur-md
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="
            relative
            w-full
            max-w-5xl
            h-[85vh]
            rounded-3xl
            overflow-hidden
            bg-white
            dark:bg-[#09070f]
            border
            border-purple-200
            dark:border-purple-500/40
            shadow-[0_25px_100px_rgba(0,0,0,0.3)]
            dark:shadow-[0_0_70px_rgba(124,58,237,0.35)]
          "
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.85,
            y: 30,
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          onClick={(e) =>
            e.stopPropagation()
          }
        >
          <div
            className="
              absolute
              top-0
              left-0
              right-0
              z-20
              flex
              items-center
              justify-between
              px-5
              py-4
              bg-white/90
              dark:bg-[#09070f]/90
              backdrop-blur-xl
              border-b
              border-gray-200
              dark:border-purple-500/20
            "
          >
            <div>
              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-widest
                  text-purple-600
                  dark:text-purple-300
                "
              >
                {certificate.category}
              </p>

              <h3
                className="
                  text-lg
                  font-black
                  text-gray-900
                  dark:text-white
                "
              >
                {certificate.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="
                w-10
                h-10
                rounded-full
                flex
                items-center
                justify-center
                bg-gray-100
                dark:bg-purple-500/10
                text-gray-700
                dark:text-purple-200
                hover:bg-purple-100
                dark:hover:bg-purple-500/20
                transition-all
              "
            >
              <X size={20} />
            </button>
          </div>

          <iframe
            src={currentFile}
            title={`${certificate.title} - Certificate ${activeFileIndex + 1}`}
            className="
              w-full
              h-full
              pt-20
            "
          />

          {certificate.files.length > 1 && (
            <div
              className="
                absolute
                bottom-4
                left-1/2
                -translate-x-1/2
                flex
                items-center
                gap-3
                px-3
                py-2
                rounded-full
                bg-black/80
                text-white
                text-xs
                font-semibold
                backdrop-blur-md
              "
            >
              <button
                type="button"
                onClick={() =>
                  setActiveFileIndex((prev) =>
                    prev === 0 ? certificate.files.length - 1 : prev - 1
                  )
                }
                aria-label="Previous certificate"
                className="flex items-center gap-1 hover:text-purple-300 transition-colors"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span>
                {activeFileIndex + 1} / {certificate.files.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setActiveFileIndex((prev) =>
                    prev === certificate.files.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next certificate"
                className="flex items-center gap-1 hover:text-purple-300 transition-colors"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ======================================================
// MAIN COMPONENT
// ======================================================

const Certificates = () => {
  const [
    selectedCertificate,
    setSelectedCertificate,
  ] = useState(null);

  const [
    hoveredCertificate,
    setHoveredCertificate,
  ] = useState(null);

  const [
    mobileHovered,
    setMobileHovered,
  ] = useState(null);

  const orbitRotation = useMotionValue(0);

  const isPaused =
    hoveredCertificate !== null;

  useEffect(() => {
    if (isPaused) return;

    const currentRotation = orbitRotation.get();

    const controls = animate(
      orbitRotation,
      [
        currentRotation,
        currentRotation + 360,
      ],
      {
        duration: 42,
        repeat: Infinity,
        ease: "linear",
      }
    );

    return () => controls.stop();
  }, [isPaused, orbitRotation]);

  return (
    <section
      id="certificates"
      className="
        relative
        w-full
        overflow-hidden
        bg-transparent
        text-gray-900
        dark:text-white
        pt-16
        pb-12
        transition-colors
        duration-700
      "
    >

      {/* ==================================================
          SAME STAR BACKGROUND AS HERO AND SERVICES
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

      {/* ==================================================
          BACKGROUND GLOW
          TOP GLOW REMOVED — NOTHING ELSE CHANGED
      ================================================== */}

      <div
        className="
          absolute
          bottom-0
          right-[-180px]
          w-[450px]
          h-[450px]
          rounded-full
          bg-purple-500/5
          dark:bg-purple-500/5
          blur-[130px]
          pointer-events-none
        "
      />

      <div
        className="
          max-w-7xl
          mx-auto
          relative
          z-10
        "
      >
        {/* ==================================================
            HEADER
        ================================================== */}

        <div
          data-aos="fade-up"
          className="text-center mb-6"
        >
          <div
            className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              border
              border-purple-200
              dark:border-purple-500/30
              bg-purple-50
              dark:bg-purple-500/10
              text-purple-700
              dark:text-purple-300
              text-sm
              font-bold
              mb-5
            "
          >
            <Award size={16} />
            CERTIFICATIONS
          </div>

          <h2
            className="
              text-4xl
              md:text-6xl
              font-black
              tracking-tight
              text-gray-900
              dark:text-white
            "
          >
            Learning{" "}
            <span
              className="
                text-purple-600
                dark:text-purple-400
                dark:[text-shadow:0_0_15px_rgba(168,85,247,0.8)]
              "
            >
              •
            </span>{" "}
            Achievements
          </h2>

          <p
            className="
              mt-4
              text-gray-500
              dark:text-gray-400
              font-medium
            "
          >
            A collection of certifications
            and technical learning milestones.
          </p>
        </div>

        {/* ==================================================
            DESKTOP ORBIT
        ================================================== */}

        <div
          className="
            relative
            mx-auto
            w-full
            max-w-[900px]
            h-[700px]
            hidden
            md:block
          "
        >
          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[600px]
              h-[600px]
              rounded-full
              border
              border-purple-200/60
              dark:border-purple-500/20
            "
          />

          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[410px]
              h-[410px]
              rounded-full
              border
              border-purple-200/30
              dark:border-purple-500/10
            "
          />

          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-72
              h-72
              rounded-full
              bg-purple-500/10
              dark:bg-purple-500/15
              blur-3xl
            "
          />

          <motion.div
            className="absolute inset-0"
            style={{
              rotate: orbitRotation,
              transformOrigin: "center center",
            }}
          >
            {certificates.map(
              (certificate, index) => (
                <OrbitNode
                  key={certificate.id}
                  certificate={certificate}
                  index={index}
                  total={
                    certificates.length
                  }
                  orbitRotation={
                    orbitRotation
                  }
                  isHovered={
                    hoveredCertificate ===
                    certificate.id
                  }
                  setHovered={
                    setHoveredCertificate
                  }
                  onSelect={
                    setSelectedCertificate
                  }
                />
              )
            )}
          </motion.div>

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              z-20
              w-44
              h-44
              rounded-full
              flex
              flex-col
              items-center
              justify-center
              text-center
              bg-white/95
              dark:bg-[#0b0713]/95
              border
              border-purple-200
              dark:border-purple-500/40
              shadow-[0_20px_60px_rgba(124,58,237,0.15)]
              dark:shadow-[0_0_40px_rgba(168,85,247,0.45),0_0_90px_rgba(168,85,247,0.15)]
              backdrop-blur-xl
            "
          >
            <div
              className="
                w-12
                h-12
                rounded-2xl
                flex
                items-center
                justify-center
                bg-purple-100
                dark:bg-purple-500/10
                border
                border-purple-200
                dark:border-purple-500/30
                text-purple-600
                dark:text-purple-300
                mb-2
                shadow-[0_0_20px_rgba(168,85,247,0.25)]
                dark:shadow-[0_0_25px_rgba(168,85,247,0.55)]
              "
            >
              <GraduationCap size={27} />
            </div>

            <span
              className="
                text-3xl
                font-black
                text-gray-900
                dark:text-white
              "
            >
              {certificates.length}+
            </span>

            <span
              className="
                text-[9px]
                font-black
                tracking-[0.2em]
                uppercase
                text-purple-600
                dark:text-purple-300
              "
            >
              Certifications
            </span>

            <span
              className="
                mt-1
                text-[7px]
                font-semibold
                tracking-wide
                text-gray-400
                dark:text-gray-500
              "
            >
              HOVER TO EXPLORE
            </span>
          </motion.div>
        </div>

        {/* ==================================================
            MOBILE ORBIT
        ================================================== */}

        <div
          className="
            md:hidden
            relative
            mx-auto
            w-full
            max-w-[430px]
            h-[520px]
            overflow-visible
            mt-8
          "
        >
          {/* MOBILE OUTER ORBIT */}

          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[300px]
              h-[300px]
              rounded-full
              border
              border-purple-200/50
              dark:border-purple-500/20
            "
          />

          {/* MOBILE INNER ORBIT */}

          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[190px]
              h-[190px]
              rounded-full
              border
              border-purple-200/30
              dark:border-purple-500/10
            "
          />

          {/* MOBILE CENTER GLOW */}

          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-52
              h-52
              rounded-full
              bg-purple-500/10
              dark:bg-purple-500/15
              blur-3xl
              pointer-events-none
            "
          />

          {/* MOBILE ROTATING ORBIT */}

          <motion.div
            className="
              absolute
              inset-0
            "
            animate={{
              rotate:
                mobileHovered !== null
                  ? undefined
                  : 360,
            }}
            transition={{
              duration: 34,
              repeat:
                mobileHovered !== null
                  ? 0
                  : Infinity,
              ease: "linear",
            }}
            style={{
              transformOrigin:
                "center center",
            }}
          >
            {certificates.map(
              (certificate, index) => {
                const Icon =
                  certificate.icon;

                const mobileRadius = 150;

                const angle =
                  (index /
                    certificates.length) *
                    Math.PI *
                    2 -
                  Math.PI / 2;

                const x =
                  Math.cos(angle) *
                  mobileRadius;

                const y =
                  Math.sin(angle) *
                  mobileRadius;

                const isActive =
                  mobileHovered ===
                  certificate.id;

                return (
                  <motion.div
                    key={certificate.id}
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      -translate-x-1/2
                      -translate-y-1/2
                    "
                    style={{
                      x,
                      y,
                    }}
                  >
                    {/* COUNTER ROTATION */}

                    <motion.div
                      animate={{
                        rotate:
                          mobileHovered !==
                          null
                            ? 0
                            : -360,
                      }}
                      transition={{
                        duration: 34,
                        repeat:
                          mobileHovered !==
                          null
                            ? 0
                            : Infinity,
                        ease: "linear",
                      }}
                      className="relative"
                    >
                      {/* ICON + NAME */}

                      <motion.button
                        type="button"
                        onClick={() =>
                          setSelectedCertificate(
                            certificate
                          )
                        }
                        onTouchStart={() =>
                          setMobileHovered(
                            isActive
                              ? null
                              : certificate.id
                          )
                        }
                        onMouseEnter={() =>
                          setMobileHovered(
                            certificate.id
                          )
                        }
                        onMouseLeave={() =>
                          setMobileHovered(null)
                        }
                        whileTap={{
                          scale: 0.94,
                        }}
                        animate={{
                          scale: isActive
                            ? 1.08
                            : 1,
                        }}
                        className="
                          relative
                          z-30
                          flex
                          flex-col
                          items-center
                          justify-center
                          gap-1.5
                          outline-none
                          cursor-pointer
                          min-w-[72px]
                        "
                      >
                        {/* ICON */}

                        <div
                          className={`
                            relative
                            w-12
                            h-12
                            rounded-full
                            flex
                            items-center
                            justify-center
                            border
                            backdrop-blur-xl
                            transition-all
                            duration-300
                            ${
                              isActive
                                ? `
                                  bg-purple-100
                                  border-purple-500
                                  text-purple-700
                                  shadow-[0_0_30px_rgba(124,58,237,0.75)]
                                  dark:bg-purple-500/20
                                  dark:border-purple-300
                                  dark:text-purple-200
                                  dark:shadow-[0_0_35px_rgba(168,85,247,0.9)]
                                `
                                : `
                                  bg-white/95
                                  border-purple-200
                                  text-purple-600
                                  shadow-[0_0_12px_rgba(124,58,237,0.18)]
                                  dark:bg-[#0d0918]/95
                                  dark:border-purple-500/30
                                  dark:text-purple-300
                                  dark:shadow-[0_0_18px_rgba(168,85,247,0.22)]
                                `
                            }
                          `}
                        >
                          <Icon size={19} />

                          <span
                            className="
                              absolute
                              top-1
                              right-1
                              w-1.5
                              h-1.5
                              rounded-full
                              bg-purple-400
                              shadow-[0_0_8px_rgba(168,85,247,1)]
                            "
                          />
                        </div>

                        {/* NAME */}

                        <span
                          className="
                            whitespace-nowrap
                            text-[9px]
                            sm:text-[10px]
                            font-bold
                            text-gray-600
                            dark:text-gray-400
                            max-w-[90px]
                            text-center
                          "
                        >
                          {certificate.shortName}
                        </span>
                      </motion.button>

                      {/* MOBILE HOVER CARD */}

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{
                              opacity: 0.8,
                              scale: 0.8,
                              y: 8,
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              scale: 0.8,
                              y: 8,
                            }}
                            transition={{
                              duration: 0.22,
                              ease: [
                                0.22,
                                1,
                                0.36,
                                1,
                              ],
                            }}
                            onMouseEnter={() =>
                              setMobileHovered(
                                certificate.id
                              )
                            }
                            onMouseLeave={() =>
                              setMobileHovered(
                                null
                              )
                            }
                            className="
                              absolute
                              left-1/2
                              -translate-x-1/2
                              top-full
                              mt-3
                              w-[205px]
                              rounded-2xl
                              p-4
                              bg-white/98
                              dark:bg-[#0d0918]/98
                              border
                              border-purple-300
                              dark:border-purple-500/50
                              backdrop-blur-xl
                              shadow-[0_15px_45px_rgba(124,58,237,0.3)]
                              dark:shadow-[0_0_35px_rgba(168,85,247,0.55)]
                              z-[1000]
                              text-left
                            "
                          >
                            {/* CARD GLOW */}

                            <div
                              className="
                                absolute
                                inset-0
                                rounded-2xl
                                bg-purple-500/5
                                dark:bg-purple-500/5
                                pointer-events-none
                              "
                            />

                            {/* CARD CONTENT */}

                            <motion.div
                              animate={{
                                y: [0, -3, 0],
                                rotateX: [
                                  0,
                                  1,
                                  0,
                                ],
                                rotateY: [
                                  0,
                                  -1,
                                  0,
                                ],
                              }}
                              transition={{
                                duration: 2.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              style={{
                                transformStyle:
                                  "preserve-3d",
                              }}
                              className="
                                relative
                              "
                            >
                              <div
                                className="
                                  w-9
                                  h-9
                                  rounded-xl
                                  flex
                                  items-center
                                  justify-center
                                  bg-purple-100
                                  dark:bg-purple-500/10
                                  text-purple-600
                                  dark:text-purple-300
                                  border
                                  border-purple-200
                                  dark:border-purple-500/30
                                  mb-3
                                "
                              >
                                <Icon size={18} />
                              </div>

                              <p
                                className="
                                  text-[8px]
                                  font-black
                                  uppercase
                                  tracking-[0.16em]
                                  text-purple-600
                                  dark:text-purple-300
                                "
                              >
                                {
                                  certificate.category
                                }
                              </p>

                              <h3
                                className="
                                  mt-1.5
                                  text-xs
                                  font-black
                                  leading-tight
                                  text-gray-900
                                  dark:text-white
                                "
                              >
                                {
                                  certificate.title
                                }
                              </h3>

                              <p
                                className="
                                  mt-2
                                  text-[10px]
                                  font-semibold
                                  text-gray-500
                                  dark:text-gray-400
                                "
                              >
                                Earned{" "}
                                {
                                  certificate.date
                                }
                              </p>

                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedCertificate(
                                    certificate
                                  )
                                }
                                className="
                                  mt-3
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  px-2.5
                                  py-1.5
                                  rounded-lg
                                  bg-purple-100
                                  dark:bg-purple-500/10
                                  border
                                  border-purple-200
                                  dark:border-purple-500/30
                                  text-[9px]
                                  font-bold
                                  text-purple-700
                                  dark:text-purple-300
                                "
                              >
                                VIEW
                                <ExternalLink
                                  size={11}
                                />
                              </button>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                );
              }
            )}
          </motion.div>

          {/* ==================================================
              MOBILE CENTER
          ================================================== */}

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              z-20
              w-[128px]
              h-[128px]
              rounded-full
              flex
              flex-col
              items-center
              justify-center
              text-center
              bg-white/95
              dark:bg-[#0b0713]/95
              border
              border-purple-200
              dark:border-purple-500/40
              shadow-[0_15px_45px_rgba(124,58,237,0.15)]
              dark:shadow-[0_0_30px_rgba(168,85,247,0.4)]
              backdrop-blur-xl
            "
          >
            <div
              className="
                w-9
                h-9
                rounded-xl
                flex
                items-center
                justify-center
                bg-purple-100
                dark:bg-purple-500/10
                border
                border-purple-200
                dark:border-purple-500/30
                text-purple-600
                dark:text-purple-300
                mb-1.5
              "
            >
              <GraduationCap size={20} />
            </div>

            <span
              className="
                text-2xl
                font-black
                text-gray-900
                dark:text-white
              "
            >
              {certificates.length}+
            </span>

            <span
              className="
                text-[7px]
                font-black
                tracking-[0.16em]
                uppercase
                text-purple-600
                dark:text-purple-300
              "
            >
              Certifications
            </span>
          </motion.div>
        </div>
      </div>

      {/* ==================================================
          MODAL
      ================================================== */}

      <AnimatePresence>
        {selectedCertificate && (
          <CertificateModal
            key={selectedCertificate.id}
            certificate={
              selectedCertificate
            }
            onClose={() =>
              setSelectedCertificate(null)
            }
          />
        )}
      </AnimatePresence>
    </section>

  );
};

export default Certificates;