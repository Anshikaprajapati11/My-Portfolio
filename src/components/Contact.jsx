
import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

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

const Contact = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax translation for the big text
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    permission: false,
  });

  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully! 💜");

        // Clear form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          message: "",
          permission: false,
        });
      } else {
        setStatus(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("Unable to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-white dark:bg-[#050509] w-full min-h-screen relative overflow-hidden flex items-end pt-32 pb-0 md:pb-0 border-t border-gray-200 dark:border-purple-500/20 transition-colors duration-700"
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

      {/* Huge Background Text */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12"
      >
        <h1
          className="text-[25vw] leading-[0.75] font-black text-purple-600/15 dark:text-purple-400/20 uppercase tracking-tighter select-none scale-y-[1.6] origin-top drop-shadow-[0_0_18px_rgba(139,92,246,0.35)] dark:drop-shadow-[0_0_28px_rgba(168,85,247,0.55)]"
          style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
        >
          Contact
        </h1>
      </motion.div>

      {/* Form Card Overlay */}
      <div className="relative z-10 w-full flex justify-end items-end">
        <div
          data-aos="fade-up"
          className="bg-white dark:bg-[#0b0b12] w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 text-gray-900 dark:text-gray-100 flex flex-col justify-between border border-purple-500/70 dark:border-purple-500/80 shadow-[0_0_18px_rgba(139,92,246,0.35)] dark:shadow-[0_0_22px_rgba(168,85,247,0.5),0_0_50px_rgba(139,92,246,0.18)]"
        >
          <div className="text-xs font-bold tracking-[0.2em] mb-12 md:mb-20 uppercase text-purple-600 dark:text-purple-300 opacity-90">
            Reach Us
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-12 md:gap-16 w-full"
          >
            <div className="flex flex-col md:flex-row gap-12 md:gap-20 w-full">
              {/* Left Column */}
              <div className="flex-1 flex flex-col gap-10">
                <div className="relative">
                  <input
                    type="text"
                    id="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-gray-300 dark:border-purple-400/30 pb-3 text-lg text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-300 transition-colors placeholder-gray-400 dark:placeholder-gray-400 font-medium rounded-none"
                  />
                </div>

                <div className="relative">
                  <input
                    type="text"
                    id="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-gray-300 dark:border-purple-400/30 pb-3 text-lg text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-300 transition-colors placeholder-gray-400 dark:placeholder-gray-400 font-medium rounded-none"
                  />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-gray-300 dark:border-purple-400/30 pb-3 text-lg text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-300 transition-colors placeholder-gray-400 dark:placeholder-gray-400 font-medium rounded-none"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex-1 flex flex-col">
                <div className="relative h-full flex flex-col">
                  <textarea
                    id="message"
                    placeholder="Type your message here"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full h-full min-h-[120px] bg-transparent border-b border-gray-300 dark:border-purple-400/30 pb-3 text-lg text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-300 transition-colors placeholder-gray-400 dark:placeholder-gray-400 font-medium resize-none rounded-none"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row gap-12 mt-4">
              {/* Left text */}
              <div className="flex-1 flex items-start gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                <input
                  type="checkbox"
                  id="permission"
                  checked={formData.permission}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded-sm border-gray-300 dark:border-purple-400/40 bg-transparent text-purple-600 focus:ring-purple-500 dark:focus:ring-purple-400 focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer"
                  style={{ accentColor: "#a855f7" }}
                />

                <label
                  htmlFor="permission"
                  className="cursor-pointer max-w-[280px] leading-snug"
                >
                  I give permission to contact me at this email address.
                </label>
              </div>

              {/* Right text & button */}
              <div className="flex-1 flex flex-col gap-8 text-xs text-gray-500 dark:text-gray-400 font-medium">
                <p className="leading-relaxed max-w-[400px]">
                  This site is protected by reCAPTCHA and the Google{" "}
                  <a
                    href="#"
                    className="underline hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                  >
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="underline hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                  >
                    Terms of Service
                  </a>{" "}
                  apply.
                </p>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
                  <p className="max-w-[250px] leading-relaxed">
                    For information on how to unsubscribe, please review our{" "}
                    <a
                      href="#"
                      className="underline hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      privacy policy
                    </a>
                    .
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 rounded-full border border-purple-300 dark:border-purple-400/50 text-purple-600 dark:text-purple-100 font-bold flex items-center justify-center gap-3 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-500/20 dark:hover:text-purple-200 transition-all duration-300 group whitespace-nowrap self-start sm:self-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send"}

                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </button>
                </div>

                {/* Status Message */}
                {status && (
                  <p className="text-sm text-purple-600 dark:text-purple-300 font-medium">
                    {status}
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
