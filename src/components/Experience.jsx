
import React, { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  BriefcaseBusiness,
  X,
  ExternalLink,
  Sparkles,
  MapPin,
  Code2,
  ChevronDown,
  FileText,
  Users,
  Target,
  Lightbulb,
} from "lucide-react";

import cyberOps from "../assets/Experience/CyberOpsAssociate.pdf";
import technoGensis from "../assets/Experience/Techno gensis.pdf";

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

// ==========================================
// EXPERIENCE DATA
// ==========================================

const experiences = [
  {
    id: 1,
    title: "Techno gensis",
    date: "Jan'25",
    type: "Hackathon",
    description:
      "Participated in a hackathon where I worked on a face recognition based project and explored computer vision concepts while building the solution.",
    highlight: "Face Recognition",
    location: "Hackathon",
    file: technoGensis,
    role:
      "Worked as part of a 2-member team and contributed mainly to the frontend and database-related implementation of the project.",
    project:
      "Face Recognition Based Attendance System",
    problemStatement:
      "The project focused on creating an attendance system that could identify students using face recognition and simplify the process of recording attendance.",
    solution:
      "We worked on a face recognition based attendance system where identified students could have their attendance recorded digitally. My contribution included working on the frontend interface and handling parts of the database integration.",
    team: "2-member team",
    contribution:
      "Frontend development, user interface implementation and database-related work.",
    achievement:
      "The project was internally selected and demonstrated among the selected models/projects during the event.",
  },

  {
    id: 2,
    title: "CyberOps Associate",
    date: "Feb'26",
    type: "Internship",
    description:
      "Completed a one-week CyberOps internship at BRBRAITT through an on-site learning experience focused on cybersecurity and practical networking concepts.",
    highlight: "BRBRAITT",
    location: "On-site • 1 Week",
    file: cyberOps,
    role:
      "Participated in an on-site CyberOps training program and worked on a practical network security problem statement as part of the learning experience.",
    project:
      "Campus Web Content Access Control",
    problemStatement:
      "The college discovered that students were misusing campus resources and accessing irrelevant websites. The objective was to restrict access to only allowed categories of web content.",
    solution:
      "A network security based web-content filtering solution can be introduced at the campus network gateway. The solution would classify and filter web traffic according to predefined categories, allowing educational and required resources while restricting irrelevant or inappropriate categories.",
    team: "Training / project team",
    contribution:
      "Worked on understanding the network security requirements, proposed network components, access-control policies and the reasoning behind the security solution.",
    achievement:
      "Completed one week of practical CyberOps training at BRBRAITT with a Cisco-led training experience and a final problem-solving project.",
  },
];

// ==========================================
// EXPERIENCE CARD
// ==========================================

const ExperienceCard = ({ experience, index, onOpen }) => {
  const [rotate, setRotate] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;

    setRotate({
      x: rotateX,
      y: rotateY,
    });
  };

  const handleMouseLeave = () => {
    setRotate({
      x: 0,
      y: 0,
    });
  };

  const isLeft = index % 2 === 0;

  return (
    <div
      className={`
        relative
        flex
        w-full
        items-center
        ${isLeft ? "justify-start" : "justify-end"}
        px-4
        md:px-0
      `}
    >
      {/* ==========================================
          TIMELINE DOT
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          z-20
          hidden
          md:flex
          w-5
          h-5
          rounded-full
          items-center
          justify-center
          bg-white
          dark:bg-[#050509]
          border-2
          border-purple-500
          shadow-[0_0_15px_rgba(139,92,246,0.7)]
          dark:shadow-[0_0_20px_rgba(168,85,247,0.8)]
        "
      >
        <span
          className="
            w-2
            h-2
            rounded-full
            bg-purple-500
            dark:bg-purple-400
          "
        />
      </div>

      {/* ==========================================
          MOBILE TIMELINE DOT
      ========================================== */}

      <div
        className="
          absolute
          left-[19px]
          top-1/2
          -translate-y-1/2
          z-20
          md:hidden
          w-4
          h-4
          rounded-full
          bg-white
          dark:bg-[#050509]
          border-2
          border-purple-500
          shadow-[0_0_15px_rgba(139,92,246,0.7)]
        "
      >
        <span
          className="
            absolute
            inset-[3px]
            rounded-full
            bg-purple-500
          "
        />
      </div>

      {/* ==========================================
          CARD WRAPPER
      ========================================== */}

      <motion.div
        data-aos="fade-up"
        data-aos-delay={index * 150}
        className="
          relative
          w-[calc(100%-40px)]
          sm:w-[340px]
          md:w-[450px]
          shrink-0
          ml-10
          md:ml-0
        "
        style={{
          perspective: "1000px",
        }}
      >
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{
            rotateX: rotate.x,
            rotateY: rotate.y,
          }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 18,
          }}
          whileHover={{
            y: -10,
            scale: 1.02,
          }}
          className="
            group
            relative
            h-[500px]
            sm:h-[470px]
            rounded-[2rem]
            p-[1px]
            bg-gradient-to-br
            from-gray-200
            via-purple-100
            to-gray-200
            dark:from-purple-400
            dark:via-purple-600
            dark:to-blue-400
            dark:shadow-[0_0_20px_rgba(139,92,246,0.35)]
            hover:shadow-[0_20px_50px_rgba(124,58,237,0.18)]
            dark:hover:shadow-[0_0_25px_rgba(168,85,247,0.8),0_0_55px_rgba(56,189,248,0.25)]
            transition-shadow
            duration-500
          "
        >
          <div
            className="
              relative
              w-full
              h-full
              rounded-[2rem]
              overflow-hidden
              bg-white
              dark:bg-[#050509]
              border
              border-gray-100
              dark:border-purple-500/20
            "
          >
            {/* ==========================================
                BACKGROUND GLOW
            ========================================== */}

            <div
              className="
                absolute
                -top-24
                -right-24
                w-52
                h-52
                rounded-full
                bg-purple-400/10
                dark:bg-purple-500/20
                blur-3xl
                group-hover:bg-purple-500/20
                dark:group-hover:bg-purple-500/30
                transition-all
                duration-500
              "
            />

            {/* ==========================================
                NUMBER
            ========================================== */}

            <div
              className="
                absolute
                top-5
                right-7
              "
            >
              <span
                className="
                  text-6xl
                  font-black
                  text-gray-100
                  dark:text-purple-500/10
                  select-none
                "
              >
                {String(experience.id).padStart(2, "0")}
              </span>
            </div>

            {/* ==========================================
                ICON
            ========================================== */}

            <div
              className="
                relative
                w-16
                h-16
                mt-8
                ml-7
                rounded-2xl
                flex
                items-center
                justify-center
                bg-purple-50
                dark:bg-purple-500/10
                border
                border-purple-100
                dark:border-purple-500/30
                text-purple-600
                dark:text-purple-300
                dark:shadow-[0_0_18px_rgba(168,85,247,0.25)]
                group-hover:scale-110
                transition-transform
                duration-500
              "
            >
              <BriefcaseBusiness size={30} />
            </div>

            {/* ==========================================
                CONTENT
            ========================================== */}

            <div
              className="
                relative
                px-7
                pt-7
              "
            >
              {/* Type */}

              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-purple-500
                  dark:text-purple-300
                  mb-3
                "
              >
                {experience.type}
              </p>

              {/* Title */}

              <h3
                className="
                  text-2xl
                  font-black
                  leading-tight
                  text-gray-900
                  dark:text-white
                "
              >
                {experience.title}
              </h3>

              {/* Date */}

              <p
                className="
                  mt-2
                  text-sm
                  font-semibold
                  text-gray-500
                  dark:text-gray-400
                "
              >
                {experience.date}
              </p>

              {/* Highlight */}

              <div
                className="
                  mt-5
                  inline-flex
                  items-center
                  gap-2
                  px-3
                  py-1.5
                  rounded-full
                  bg-purple-50
                  dark:bg-purple-500/10
                  border
                  border-purple-100
                  dark:border-purple-500/20
                  text-xs
                  font-bold
                  text-purple-700
                  dark:text-purple-300
                "
              >
                <Code2 size={13} />
                {experience.highlight}
              </div>

              {/* Description */}

              <p
                className="
                  mt-4
                  text-sm
                  leading-relaxed
                  font-medium
                  text-gray-500
                  dark:text-gray-400
                "
              >
                {experience.description}
              </p>

              {/* Location */}

              <div
                className="
                  mt-3
                  flex
                  items-center
                  gap-2
                  text-xs
                  font-semibold
                  text-gray-400
                  dark:text-gray-500
                "
              >
                <MapPin size={14} />
                {experience.location}
              </div>

              {/* ==========================================
                  VIEW MORE
              ========================================== */}

              <button
                type="button"
                onClick={() => onOpen(experience)}
                className="
                  mt-6
                  px-5
                  py-3
                  rounded-full
                  bg-gray-900
                  dark:bg-purple-500/10
                  border
                  border-gray-900
                  dark:border-purple-400/40
                  text-white
                  dark:text-purple-100
                  text-sm
                  font-bold
                  flex
                  items-center
                  gap-2
                  hover:bg-purple-600
                  dark:hover:bg-purple-500/20
                  dark:hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]
                  transition-all
                  duration-300
                "
              >
                View More
                <ExternalLink size={15} />
              </button>
            </div>

            {/* ==========================================
                BOTTOM ELECTRIC LINE
            ========================================== */}

            <div
              className="
                absolute
                bottom-0
                left-0
                w-full
                h-1
                bg-gradient-to-r
                from-transparent
                via-purple-500
                to-transparent
                opacity-30
                dark:opacity-70
                group-hover:opacity-100
                transition-opacity
                duration-500
              "
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

// ==========================================
// EXPERIENCE VIEWER
// ==========================================

const ExperienceViewer = ({ experience, onClose }) => {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="
          fixed
          inset-0
          z-[9999]
          bg-black/70
          dark:bg-black/85
          backdrop-blur-md
          flex
          items-center
          justify-center
          p-4
          md:p-8
        "
        onClick={onClose}
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.85,
            y: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.9,
            y: 30,
          }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 22,
          }}
          onClick={(e) => e.stopPropagation()}
          className="
            relative
            w-full
            max-w-5xl
            h-[90vh]
            rounded-3xl
            overflow-hidden
            bg-white
            dark:bg-[#050509]
            border
            border-gray-200
            dark:border-purple-500/40
            shadow-2xl
            dark:shadow-[0_0_50px_rgba(139,92,246,0.35)]
            flex
            flex-col
          "
        >
          {/* HEADER */}

          <div
            className="
              shrink-0
              h-16
              px-5
              md:px-7
              flex
              items-center
              justify-between
              border-b
              border-gray-200
              dark:border-purple-500/20
              bg-white
              dark:bg-[#050509]
            "
          >
            <div
              className="
                flex
                items-center
                gap-3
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
                "
              >
                <BriefcaseBusiness size={19} />
              </div>

              <div>
                <h3
                  className="
                    font-black
                    text-gray-900
                    dark:text-white
                  "
                >
                  {experience.title}
                </h3>

                <p
                  className="
                    text-xs
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  {experience.type} • {experience.date}
                </p>
              </div>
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
                dark:bg-white/5
                text-gray-700
                dark:text-white
                hover:bg-purple-100
                dark:hover:bg-purple-500/20
                hover:text-purple-600
                dark:hover:text-purple-300
                transition-all
                duration-300
              "
            >
              <X size={20} />
            </button>
          </div>

          {/* DETAILS */}

          <div
            className="
              flex-1
              overflow-y-auto
              p-5
              md:p-8
              bg-gray-50
              dark:bg-[#050509]
            "
          >
            <div className="max-w-4xl mx-auto">

              {/* Top heading */}

              <div className="mb-8">
                <p
                  className="
                    text-xs
                    font-black
                    uppercase
                    tracking-[0.2em]
                    text-purple-500
                    dark:text-purple-300
                  "
                >
                  Experience Details
                </p>

                <h2
                  className="
                    mt-2
                    text-3xl
                    md:text-4xl
                    font-black
                    text-gray-900
                    dark:text-white
                  "
                >
                  {experience.project}
                </h2>

                <p
                  className="
                    mt-3
                    text-sm
                    md:text-base
                    leading-relaxed
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  {experience.role}
                </p>
              </div>

              {/* INFO GRID */}

              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  gap-5
                "
              >

                {/* Problem */}

                <div
                  className="
                    rounded-2xl
                    p-5
                    bg-white
                    dark:bg-[#050509]
                    border
                    border-gray-200
                    dark:border-purple-500/20
                    shadow-sm
                    dark:shadow-[0_0_20px_rgba(139,92,246,0.08)]
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      mb-4
                    "
                  >
                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        bg-purple-100
                        dark:bg-purple-500/10
                        text-purple-600
                        dark:text-purple-300
                      "
                    >
                      <Target size={19} />
                    </div>

                    <h3
                      className="
                        font-black
                        text-gray-900
                        dark:text-white
                      "
                    >
                      Problem Statement
                    </h3>
                  </div>

                  <p
                    className="
                      text-sm
                      leading-relaxed
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    {experience.problemStatement}
                  </p>
                </div>

                {/* Solution */}

                <div
                  className="
                    rounded-2xl
                    p-5
                    bg-white
                    dark:bg-[#050509]
                    border
                    border-gray-200
                    dark:border-purple-500/20
                    shadow-sm
                    dark:shadow-[0_0_20px_rgba(139,92,246,0.08)]
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      mb-4
                    "
                  >
                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        bg-purple-100
                        dark:bg-purple-500/10
                        text-purple-600
                        dark:text-purple-300
                      "
                    >
                      <Lightbulb size={19} />
                    </div>

                    <h3
                      className="
                        font-black
                        text-gray-900
                        dark:text-white
                      "
                    >
                      Solution
                    </h3>
                  </div>

                  <p
                    className="
                      text-sm
                      leading-relaxed
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    {experience.solution}
                  </p>
                </div>

                {/* Contribution */}

                <div
                  className="
                    rounded-2xl
                    p-5
                    bg-white
                    dark:bg-[#050509]
                    border
                    border-gray-200
                    dark:border-purple-500/20
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      mb-4
                    "
                  >
                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        bg-purple-100
                        dark:bg-purple-500/10
                        text-purple-600
                        dark:text-purple-300
                      "
                    >
                      <Code2 size={19} />
                    </div>

                    <h3
                      className="
                        font-black
                        text-gray-900
                        dark:text-white
                      "
                    >
                      My Contribution
                    </h3>
                  </div>

                  <p
                    className="
                      text-sm
                      leading-relaxed
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    {experience.contribution}
                  </p>
                </div>

                {/* Team */}

                <div
                  className="
                    rounded-2xl
                    p-5
                    bg-white
                    dark:bg-[#050509]
                    border
                    border-gray-200
                    dark:border-purple-500/20
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      mb-4
                    "
                  >
                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        bg-purple-100
                        dark:bg-purple-500/10
                        text-purple-600
                        dark:text-purple-300
                      "
                    >
                      <Users size={19} />
                    </div>

                    <h3
                      className="
                        font-black
                        text-gray-900
                        dark:text-white
                      "
                    >
                      Team
                    </h3>
                  </div>

                  <p
                    className="
                      text-sm
                      leading-relaxed
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    {experience.team}
                  </p>
                </div>
              </div>

              {/* ACHIEVEMENT */}

              <div
                className="
                  mt-5
                  rounded-2xl
                  p-5
                  bg-purple-50
                  dark:bg-purple-500/10
                  border
                  border-purple-200
                  dark:border-purple-500/20
                "
              >
                <p
                  className="
                    text-xs
                    font-black
                    uppercase
                    tracking-[0.2em]
                    text-purple-600
                    dark:text-purple-300
                    mb-2
                  "
                >
                  Outcome / Learning
                </p>

                <p
                  className="
                    text-sm
                    leading-relaxed
                    text-gray-600
                    dark:text-gray-300
                    font-medium
                  "
                >
                  {experience.achievement}
                </p>
              </div>

              {/* CERTIFICATE */}

              <div
                className="
                  mt-8
                  rounded-2xl
                  p-5
                  bg-white
                  dark:bg-[#050509]
                  border
                  border-purple-200
                  dark:border-purple-500/30
                  shadow-[0_0_25px_rgba(124,58,237,0.08)]
                  dark:shadow-[0_0_30px_rgba(168,85,247,0.12)]
                "
              >
                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                    gap-4
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <div
                      className="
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
                      "
                    >
                      <FileText size={21} />
                    </div>

                    <div>
                      <h3
                        className="
                          font-black
                          text-gray-900
                          dark:text-white
                        "
                      >
                        Certificate / Proof
                      </h3>

                      <p
                        className="
                          text-xs
                          text-gray-500
                          dark:text-gray-400
                        "
                      >
                        View the certificate document
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setShowCertificate(!showCertificate)
                    }
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      px-5
                      py-3
                      rounded-full
                      bg-gray-900
                      dark:bg-purple-500/10
                      border
                      border-gray-900
                      dark:border-purple-400/40
                      text-white
                      dark:text-purple-100
                      text-sm
                      font-bold
                      hover:bg-purple-600
                      dark:hover:bg-purple-500/20
                      transition-all
                    "
                  >
                    {showCertificate
                      ? "Hide Certificate"
                      : "View Certificate"}

                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        showCertificate ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* PDF */}

                <AnimatePresence>
                  {showCertificate && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: 600,
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      transition={{
                        duration: 0.35,
                      }}
                      className="
                        mt-5
                        overflow-hidden
                        rounded-xl
                        border
                        border-gray-200
                        dark:border-purple-500/20
                        bg-gray-100
                        dark:bg-[#050509]
                      "
                    >
                      <iframe
                        src={experience.file}
                        title={`${experience.title} Certificate`}
                        className="
                          w-full
                          h-full
                        "
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ==========================================
// MAIN EXPERIENCE SECTION
// ==========================================

const Experience = () => {
  const [selectedExperience, setSelectedExperience] =
    useState(null);

  return (
    <>
      <section
        id="experience"
        className="
          relative
          w-full
          overflow-hidden
          bg-white
          dark:bg-[#050509]
          text-gray-900
          dark:text-white
          pt-28
          pb-32
          font-sans
          transition-colors
          duration-700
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

        {/* BACKGROUND GLOW */}

        <div
          className="
            absolute
            -top-40
            right-1/2
            translate-x-1/2
            w-[600px]
            h-[300px]
            rounded-full
            bg-purple-400/3
            dark:bg-purple-600/3
            blur-[120px]
            pointer-events-none
          "
        />

        <div
          className="
            relative
            z-10
            max-w-7xl
            mx-auto
          "
        >
          {/* HEADER */}

          <div
            data-aos="fade-up"
            className="
              px-6
              md:px-12
              mb-16
            "
          >
            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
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
                mb-6
              "
            >
              <Sparkles size={15} />
              Experience • Hackathons • Internships
            </div>

            <h2
              className="
                text-4xl
                md:text-5xl
                lg:text-6xl
                font-black
                tracking-tight
                text-gray-900
                dark:text-white
              "
            >
              Experience
              <span
                className="
                  text-purple-600
                  dark:text-purple-400
                "
              >
                .
              </span>
            </h2>

            <p
              className="
                mt-5
                max-w-2xl
                text-base
                md:text-lg
                leading-relaxed
                font-medium
                text-gray-500
                dark:text-gray-400
              "
            >
              A glimpse into the hackathons, internships and
              practical learning experiences that helped me
              build real-world skills.
            </p>
          </div>

          {/* TIMELINE */}

          <div
            className="
              relative
              px-0
              md:px-12
            "
          >
            {/* CENTER LINE - DESKTOP */}

            <div
              className="
                absolute
                left-1/2
                top-0
                bottom-0
                -translate-x-1/2
                hidden
                md:block
                w-px
                bg-gradient-to-b
                from-transparent
                via-purple-400
                to-transparent
                dark:via-purple-500/70
              "
            />

            {/* MOBILE LINE */}

            <div
              className="
                absolute
                left-[20px]
                top-0
                bottom-0
                md:hidden
                w-px
                bg-gradient-to-b
                from-transparent
                via-purple-400
                to-transparent
                dark:via-purple-500/70
              "
            />

            <div
              className="
                relative
                flex
                flex-col
                gap-14
                md:gap-20
              "
            >
              {experiences.map((experience, index) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                  index={index}
                  onOpen={setSelectedExperience}
                />
              ))}
            </div>
          </div>

          {/* EXPLORE HINT */}

          <div
            className="
              flex
              justify-center
              items-center
              gap-3
              mt-16
              text-xs
              font-semibold
              uppercase
              tracking-[0.2em]
              text-gray-400
              dark:text-gray-500
            "
          >
            <Sparkles size={14} />
            Explore Experience
            <Sparkles size={14} />
          </div>
        </div>

        {/* DECORATIVE SPARKLES */}

        <div
          className="
            absolute
            top-10
            right-8
            md:right-20
            text-purple-300
            dark:text-purple-500/30
            animate-pulse
          "
        >
          <Sparkles size={60} />
        </div>

        <div
          className="
            absolute
            bottom-10
            left-8
            md:left-20
            text-purple-200
            dark:text-purple-500/20
            animate-pulse
          "
        >
          <Sparkles size={70} />
        </div>
      </section>

      {/* VIEWER MODAL */}

      {selectedExperience && (
        <ExperienceViewer
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}
    </>
  );
};

export default Experience;
