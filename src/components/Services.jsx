import React, { useRef, useState } from 'react';

import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';

// Same star background used in Hero.jsx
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

const TagCard = ({
  number,
  title,
  text,
  link,
  className,
  aosDelay,
  aosType,
  pathLength,
  containerRef,
}) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;

    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const cardTopRelativeToContainer =
      cardRect.top - containerRect.top;

    const containerHeight = containerRect.height;
    const triggerY = cardTopRelativeToContainer + 50;
    const lineTipY = latest * containerHeight;

    if (lineTipY >= triggerY && !isActive) {
      setIsActive(true);
    } else if (lineTipY < triggerY && isActive) {
      setIsActive(false);
    }
  });

  return (
    <div
      ref={ref}
      data-aos={aosType || 'fade-up'}
      data-aos-delay={aosDelay}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center
        hover:scale-[1.02]
        transition-all duration-700
        z-10
        ${className}

        ${
          isActive
            ? `
              bg-purple-600
              dark:bg-purple-700

              border
              border-purple-400
              dark:border-purple-300

              shadow-[0_20px_50px_rgba(124,58,237,0.4)]

              dark:shadow-[
                0_0_35px_rgba(139,92,246,0.8),
                0_0_75px_rgba(59,130,246,0.25)
              ]
            `
            : `
              bg-white
              dark:bg-[#0b0712]

              border
              border-gray-200
              dark:border-purple-900/60

              shadow-[0_15px_40px_rgba(0,0,0,0.06)]

              dark:shadow-[0_0_25px_rgba(139,92,246,0.12)]

              hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]

              dark:hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]
            `
        }
      `}
    >

      {/* Hole punch */}
      <div
        className="
          w-5 h-5
          bg-gradient-to-br from-gray-300 to-gray-100
          dark:from-purple-900 dark:to-gray-900
          rounded-full
          shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]
          dark:shadow-[inset_0_2px_5px_rgba(139,92,246,0.5)]
          absolute top-4
          border border-gray-300
          dark:border-purple-700
          z-10
          flex items-center justify-center
        "
      >
        <div
          className="
            w-2 h-2
            bg-gray-800
            dark:bg-purple-300
            rounded-full
            opacity-20
            dark:opacity-60
          "
        />
      </div>

      {/* Inner container */}
      <div
        className={`
          w-full h-full
          rounded-[1.5rem]
          mt-8
          p-8
          flex flex-col
          min-h-[220px]
          transition-all duration-700

          ${
            isActive
              ? `
                bg-purple-700/50
                dark:bg-purple-950/70

                dark:shadow-[inset_0_0_25px_rgba(139,92,246,0.25)]
              `
              : `
                bg-[#f4f4f4]
                dark:bg-[#110b1b]
              `
          }
        `}
      >

        <span
          className={`
            text-xl
            font-bold
            mb-2
            font-serif
            italic
            transition-colors duration-700

            ${
              isActive
                ? 'text-purple-200'
                : 'text-gray-400 dark:text-purple-400'
            }
          `}
        >
          {number}
        </span>

        <h3
          className={`
            text-2xl
            font-black
            mb-3
            tracking-tight
            transition-colors duration-700

            ${
              isActive
                ? 'text-white'
                : 'text-gray-900 dark:text-white'
            }
          `}
        >
          {title}
        </h3>

        <p
          className={`
            text-sm
            leading-relaxed
            font-medium
            transition-colors duration-700

            ${
              isActive
                ? 'text-purple-100'
                : 'text-gray-500 dark:text-gray-300'
            }
          `}
        >
          {text}
        </p>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block w-fit text-sm font-extrabold text-purple-700 dark:text-purple-300 underline underline-offset-4 hover:text-purple-900 dark:hover:text-white relative z-20 cursor-pointer"
          >
            Live Demo
          </a>
        )}

      </div>
    </div>
  );
};


const Services = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="services"
      ref={containerRef}
      className="
        bg-white
        dark:bg-[#030305]

        pt-24
        pb-32
        px-6
        md:px-12

        w-full
        relative
        overflow-hidden
        font-sans

        text-gray-900
        dark:text-white

        transition-colors
        duration-700

        bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)]
        dark:bg-[linear-gradient(to_right,rgba(139,92,246,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.06)_1px,transparent_1px)]

        bg-[size:80px_80px]
      "
    >

      {/* Same dark-mode star background as Hero.jsx */}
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


      <div className="max-w-6xl mx-auto relative md:h-[1350px]">

        {/* Header */}
        <div
          data-aos="fade-up"
          className="
            md:absolute
            top-10
            left-0
            md:w-[450px]
            z-20
            mb-16
            md:mb-0
          "
        >

          <div
            className="
              inline-block
              border
              border-gray-300
              dark:border-purple-800

              rounded-full

              px-5
              py-1.5

              text-sm
              text-gray-600
              dark:text-purple-300

              font-bold
              mb-8

              shadow-sm
              dark:shadow-[0_0_15px_rgba(139,92,246,0.15)]

              bg-white
              dark:bg-[#0b0712]

              transition-all
              duration-700
            "
          >
            Featured Work
          </div>

          <h2
            className="
              text-4xl
              md:text-5xl
              lg:text-6xl

              font-black

              text-gray-900
              dark:text-white

              leading-[1.1]

              mb-6
              tracking-tight
              relative

              transition-colors
              duration-700
            "
          >
            A few things I've built

            {/* Hand-drawn arrow */}
            <svg
              className="
                absolute
                -bottom-10
                right-10
                w-12
                h-12

                text-gray-800
                dark:text-purple-400

                transition-colors
                duration-700
              "
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h2>

          <p
            className="
              text-gray-500
              dark:text-gray-300

              text-base
              md:text-lg

              max-w-sm
              font-medium
              leading-relaxed

              transition-colors
              duration-700
            "
          >
            From full-stack applications to interactive web experiences,
            here's a look at some of the work I've built while turning ideas
            into reality.
          </p>

        </div>


        {/* Desktop Animated Dashed Line */}
        <svg
          className="
            hidden
            md:block
            absolute
            top-0
            left-0
            w-full
            h-[1350px]
            pointer-events-none
            z-0
          "
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
        >

          {/* Background guide */}
          <path
            d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
            fill="none"
            stroke="#cbd5e1"
            className="dark:stroke-purple-950"
            strokeWidth="2"
            strokeDasharray="8 10"
          />

          <mask id="path-mask">
            <motion.path
              d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
              fill="none"
              stroke="white"
              strokeWidth="20"
              style={{ pathLength }}
            />
          </mask>

          {/* Animated line */}
          <path
            d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
            fill="none"
            stroke="#7c3aed"
            className="
              dark:stroke-purple-400
              dark:drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
            "
            strokeWidth="2"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
          />

        </svg>


        {/* Mobile Animated Vertical Line */}
        <svg
          className="
            md:hidden
            absolute
            top-40
            left-[50%]
            -translate-x-1/2
            w-4
            h-[100%]
            pointer-events-none
            z-0
          "
          viewBox="0 0 4 100"
          preserveAspectRatio="none"
        >

          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="#cbd5e1"
            className="dark:stroke-purple-950"
            strokeWidth="4"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />

          <mask id="path-mask-mobile">
            <motion.path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="white"
              strokeWidth="4"
              style={{ pathLength }}
              vectorEffect="non-scaling-stroke"
            />
          </mask>

          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="#7c3aed"
            className="
              dark:stroke-purple-400
              dark:drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
            "
            strokeWidth="4"
            strokeDasharray="4 6"
            mask="url(#path-mask-mobile)"
            vectorEffect="non-scaling-stroke"
          />

        </svg>


        {/* Project Cards */}
        <div
          className="
            flex
            flex-col
            gap-8
            md:gap-12
            items-center
            md:block
            relative
            z-10
            w-full
            pt-4
            md:pt-0
            pb-12
            md:pb-0
          "
        >

          {/* 01 - Virtual Room System */}
          <TagCard
            number="01"
            title="Virtual Room System"
            text="A React-based virtual workspace with an interactive UI designed to bring useful productivity features together in one place."
            link="https://virtual-room-kohl.vercel.app/"
            className="md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6"
            aosType="fade-left"
            aosDelay="100"
            pathLength={pathLength}
            containerRef={containerRef}
          />


          {/* 02 - Cinematic Portfolio */}
          <TagCard
            number="02"
            title="Cinematic Portfolio"
            text="A personal developer portfolio built with a cinematic visual style, smooth animations, responsive layouts, and interactive experiences."
            className="md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6"
            aosType="fade-right"
            aosDelay="200"
            pathLength={pathLength}
            containerRef={containerRef}
          />


          {/* 03 - Data Analytics */}
          <TagCard
            number="03"
            title="TeamOS"
            text="AI-powered team and project management platform with intelligent planning, task tracking, and project insights."
            className="md:absolute md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3"
            aosType="fade-left"
            aosDelay="300"
            pathLength={pathLength}
            containerRef={containerRef}
          />


          {/* 04 - Coming Soon */}
          <TagCard
            number="04"
            title="Data Analytics"
            text="A data analytics project focused on exploring, processing, and visualizing data to uncover meaningful insights."
            className="md:absolute md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3"
            aosType="fade-right"
            aosDelay="400"
            pathLength={pathLength}
            containerRef={containerRef}
          />


          {/* End Text */}
          <div
            data-aos="fade-in"
            data-aos-delay="600"
            className="
              hidden
              md:block
              absolute
              top-[1250px]
              left-[60%]

              font-['Caveat',cursive]
              text-3xl

              text-gray-600
              dark:text-purple-300

              rotate-6

              transition-colors
              duration-700
            "
          >
            And that's where the idea comes to life.
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;