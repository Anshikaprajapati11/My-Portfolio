
import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Coffee,
  Database,
  BarChart3,
  GitBranch,
  Send,
  Sparkles,
  FileCode2,
  BrainCircuit,
} from 'lucide-react';

import profileImage from '../assets/about/anshika.jpeg';

// const skills = [
//   { name: 'C++', icon: Code2 },
//   { name: 'Java', icon: Coffee },
//   { name: 'Python', icon: FileCode2 },
//   { name: 'R', icon: BarChart3 },
//   { name: 'SQL', icon: Database },
//   { name: 'JavaScript', icon: Code2 },
//   { name: 'MERN Stack', icon: Code2 },
//   { name: 'Data Analytics', icon: BarChart3 },
//   { name: 'Git', icon: GitBranch },
//   { name: 'GitHub', icon: GitBranch },
//   { name: 'Postman', icon: Send },
//   { name: 'Power BI', icon: BarChart3 },
// ];

const skills = [
  {
    name: 'C++',
    icon: Code2,
    description: 'Programming fundamentals and problem solving.'
  },
  {
    name: 'Java',
    icon: Coffee,
    description: 'DSA, OOP and application development.'
  },
  {
    name: 'Python',
    icon: FileCode2,
    description: 'Data handling, visualization and analytics.'
  },
  {
    name: 'R',
    icon: BarChart3,
    description: 'Basic programming and data analysis.'
  },
  {
    name: 'SQL',
    icon: Database,
    description: 'Queries, joins and database operations.'
  },
  {
    name: 'JavaScript',
    icon: Code2,
    description: 'Interactive and dynamic web development.'
  },
  {
    name: 'MERN Stack',
    icon: Code2,
    description: 'Full-stack development with MongoDB, Express, React and Node.js.'
  },
  {
    name: 'Data Analytics',
    icon: BarChart3,
    description: 'Data exploration, processing and visualization.'
  },
  {
    name: 'Git',
    icon: GitBranch,
    description: 'Version control and development workflows.'
  },
  {
    name: 'GitHub',
    icon: GitBranch,
    description: 'Repository and project management.'
  },
  {
    name: 'Postman',
    icon: Send,
    description: 'REST API testing and development.'
  },
  {
    name: 'Power BI',
    icon: BarChart3,
    description: 'Interactive dashboards and data visualization.'
  },
];

// Same Star Configuration as Hero
const stars = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  left: (i * 37.73) % 100,
  top: (i * 19.37) % 100,
  size: i % 13 === 0 ? 2.5 : i % 5 === 0 ? 1.8 : 1,
  duration: 2 + (i % 5) * 0.8,
  delay: (i % 9) * 0.6,
}));

// Same Random Shooting Stars as Hero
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

const About = () => {
  return (
    <section
      id="about"
      className="
        relative w-full overflow-hidden
        bg-white dark:bg-[#050509]
        text-gray-900 dark:text-white
        pt-24 pb-24 md:pb-32 px-6 md:px-12
        font-sans
        transition-colors duration-700
      "
    >
      {/* ================= DARK MODE BACKGROUND GLOW ================= */}

      <div
        className="
          absolute -top-40 -right-40
          w-[500px] h-[500px]
          rounded-full
          bg-transparent
          dark:bg-purple-600/15
          blur-[130px]
          pointer-events-none
          transition-all duration-700
        "
      />

      <div
        className="
          absolute top-[40%] -left-48
          w-[450px] h-[450px]
          rounded-full
          bg-transparent
          dark:bg-blue-600/10
          blur-[130px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute bottom-0 right-[20%]
          w-[350px] h-[350px]
          rounded-full
          bg-transparent
          dark:bg-purple-500/10
          blur-[120px]
          pointer-events-none
        "
      />

      {/* ================= SAME STAR BACKGROUND AS HERO ================= */}

      {/* Star Field */}
      <div className="hidden dark:block absolute inset-0 pointer-events-none">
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
      <div className="hidden dark:block absolute inset-0 pointer-events-none">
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
      </div>

      {/* Random Direction Shooting Stars */}
      <div className="hidden dark:block absolute inset-0 overflow-hidden pointer-events-none">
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
      <div className="hidden dark:block absolute inset-0 pointer-events-none">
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
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ================= SECTION HEADER ================= */}

        <div
          data-aos="fade-up"
          className="mb-16"
        >
          <div
            className="
              inline-flex items-center gap-2
              px-4 py-2
              rounded-full
              border
              border-purple-200
              dark:border-purple-400/40
              bg-purple-50
              dark:bg-purple-500/10
              text-purple-700
              dark:text-purple-300
              text-sm font-bold
              shadow-sm
              dark:shadow-[0_0_20px_rgba(139,92,246,0.15)]
              transition-all duration-700
            "
          >
            <Sparkles size={15} />
            About Me
          </div>
        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">

          {/* ================= PHOTO ================= */}

          <div
            data-aos="fade-right"
            className="
              w-full lg:w-[360px]
              shrink-0
              flex justify-center
            "
          >
            <div className="relative group">

              {/* Neon Glow */}

              <div
                className="
                  absolute -inset-5
                  rounded-[2.5rem]
                  opacity-0
                  dark:opacity-100
                  bg-gradient-to-br
                  from-purple-600/40
                  via-blue-500/20
                  to-purple-500/40
                  blur-2xl
                  group-hover:from-purple-500/60
                  group-hover:to-blue-500/40
                  transition-all duration-700
                "
              />

              {/* Photo Card */}

              <div
                className="
                  relative
                  w-[290px] sm:w-[320px]
                  rounded-[2rem]
                  p-3

                  bg-white
                  dark:bg-[#0b0b13]

                  border
                  border-gray-200
                  dark:border-purple-400/40

                  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                  dark:shadow-[0_0_35px_rgba(124,58,237,0.25)]

                  rotate-[-2deg]
                  hover:rotate-0
                  hover:-translate-y-2

                  transition-all duration-500
                "
              >

                {/* Top Clip */}

                <div
                  className="
                    absolute -top-5 left-1/2
                    -translate-x-1/2
                    w-20 h-8
                    rounded-t-xl

                    bg-gray-200
                    dark:bg-[#151522]

                    border
                    border-gray-300
                    dark:border-purple-400/40

                    flex items-center justify-center
                    z-20
                  "
                >
                  <div
                    className="
                      w-9 h-2
                      rounded-full
                      bg-gray-400
                      dark:bg-purple-400/60
                      dark:shadow-[0_0_10px_rgba(168,85,247,0.7)]
                    "
                  />
                </div>

                {/* Image */}

                <div
                  className="
                    aspect-[3/4]
                    overflow-hidden
                    rounded-[1.5rem]

                    bg-gray-100
                    dark:bg-[#11111a]

                    border
                    border-gray-200
                    dark:border-purple-500/30

                    transition-all duration-500
                  "
                >
                  <img
                    src={profileImage}
                    alt="Anshika Prajapati"
                    className="
                      w-full h-full
                      object-cover
                      transition-transform duration-700
                      group-hover:scale-105
                    "
                  />
                </div>

                {/* Card Information */}

                <div className="px-4 py-5 text-center">

                  <h3
                    className="
                      text-xl
                      font-black
                      text-gray-900
                      dark:text-white
                    "
                  >
                    Anshika Prajapati
                  </h3>

                  <p
                    className="
                      mt-1
                      text-sm
                      font-semibold
                      text-purple-600
                      dark:text-purple-300
                      dark:[text-shadow:0_0_10px_rgba(168,85,247,0.5)]
                    "
                  >
                    Computer Science Student
                  </p>

                  <p
                    className="
                      text-sm
                      font-medium
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    Web Developer
                  </p>

                </div>
              </div>
            </div>
          </div>

          {/* ================= ABOUT CONTENT ================= */}

          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="flex-1"
          >

            {/* Heading */}

            <h2
              className="
                text-4xl md:text-5xl
                font-black
                tracking-tight
                mb-6

                text-gray-900
                dark:text-white

                dark:[text-shadow:0_0_20px_rgba(139,92,246,0.15)]
              "
            >
              Hello!

              <span
                className="
                  text-purple-600
                  dark:text-purple-400
                  dark:[text-shadow:0_0_15px_rgba(168,85,247,0.7)]
                "
              >
                {' '}I'm Anshika.
              </span>
            </h2>

            {/* First Paragraph */}

            <p
              className="
                text-lg
                leading-relaxed
                max-w-3xl
                font-medium
                text-gray-600
                dark:text-gray-300
                mb-5
              "
            >
              I'm a Computer Science student and web developer who enjoys
              building modern, responsive and interactive web experiences.
              I like turning ideas into clean and functional digital
              products.
            </p>

            {/* Second Paragraph */}

            <p
              className="
                text-base
                leading-relaxed
                max-w-3xl
                text-gray-500
                dark:text-gray-400
                mb-10
              "
            >
              My interests span across full-stack development, data
              analytics and problem solving. I'm continuously learning,
              experimenting with new technologies and improving my
              development skills.
            </p>

            {/* ================= SKILLS HEADER ================= */}

            <div className="flex items-center gap-3 mb-6">

              <div
                className="
                  w-9 h-9
                  rounded-xl
                  flex items-center justify-center

                  bg-purple-100
                  dark:bg-purple-500/10

                  text-purple-600
                  dark:text-purple-400

                  border
                  border-purple-200
                  dark:border-purple-500/30

                  dark:shadow-[0_0_20px_rgba(139,92,246,0.25)]
                "
              >
                <BrainCircuit size={20} />
              </div>

              <h3
                className="
                  text-2xl
                  font-black
                  text-gray-900
                  dark:text-white
                "
              >
                Skills & Technologies
              </h3>

            </div>

            {/* ================= SKILLS GRID ================= */}

            <div
              className="
                grid
                grid-cols-2
                sm:grid-cols-3
                lg:grid-cols-4
                gap-3
              "
            >

              {skills.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <div
                    key={skill.name}
                    data-aos="zoom-in"
                    data-aos-delay={index * 50}
                    className="
                      group
                      flex items-center gap-3

                      px-4 py-3
                      rounded-2xl

                      bg-gray-50
                      dark:bg-[#0b0b14]

                      border
                      border-gray-200
                      dark:border-purple-500/20

                      hover:border-purple-400
                      dark:hover:border-purple-400/70

                      hover:bg-purple-50
                      dark:hover:bg-purple-500/10

                      shadow-sm
                      dark:shadow-[0_0_15px_rgba(124,58,237,0.08)]

                      hover:shadow-[0_10px_30px_rgba(124,58,237,0.12)]

                      dark:hover:shadow-[0_0_30px_rgba(139,92,246,0.35)]

                      transition-all duration-300
                    "
                  >

                    {/* Icon */}

                    <Icon
                      size={20}
                      className="
                        shrink-0

                        text-purple-600
                        dark:text-purple-400

                        group-hover:scale-110

                        group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.9)]

                        transition-all duration-300
                      "
                    />

                    {/* Skill Information */}

                    <div className="min-w-0">
                      <span
                        className="
                          block
                          text-sm
                          font-semibold
                          text-gray-700
                          dark:text-gray-200
                          group-hover:text-purple-700
                          dark:group-hover:text-purple-200
                          transition-colors duration-300
                        "
                      >
                        {skill.name}
                      </span>

                      <p
                        className="
                          mt-1
                          text-xs
                          leading-relaxed
                          text-gray-500
                          dark:text-gray-400
                        "
                      >
                        {skill.description}
                      </p>
                    </div>

                    {/* <span
                      className="
                        text-sm
                        font-semibold

                        text-gray-700
                        dark:text-gray-200

                        group-hover:text-purple-700
                        dark:group-hover:text-purple-200

                        transition-colors duration-300
                      "
                    >
                      {skill.name}
                    </span> */}

                  </div>
                );
              })}

            </div>

          </div>
        </div>
      </div>

      {/* ================= DECORATIVE SPARKLES ================= */}

      <div
        className="
          absolute
          top-16
          right-8 md:right-20

          text-purple-300
          dark:text-purple-500/50

          animate-pulse

          dark:drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]

          transition-colors duration-700
        "
      >
        <Sparkles size={60} />
      </div>


      <div
        className="
          absolute
          bottom-1 md:bottom-20
          left-4 md:left-20

          text-purple-200
          dark:text-blue-500/40

          animate-pulse

          dark:drop-shadow-[0_0_15px_rgba(59,130,246,0.7)]
        "
        style={{ animationDelay: '1s' }}
      >
        <Sparkles size={60} />
        {/* <Sparkles className="w-10 h-10 md:w-[70px] md:h-[70px]" /> */}
      </div>

      {/* ================= BOTTOM DIVIDER ================= */}

      <div
        className="
          absolute
          bottom-0
          left-0
          w-full
          h-8 md:h-12

          bg-gradient-to-t
          from-gray-50
          to-transparent

          dark:from-[#050509]
          dark:to-transparent

          pointer-events-none
        "
      />

    </section>
  );
};

export default About;
