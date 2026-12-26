import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // ================= SCROLL =================
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // ================= LOAD SAVED THEME =================
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // ================= TOGGLE THEME =================
  const toggleTheme = () => {
    const newTheme = !isDark;

    setIsDark(newTheme);

    if (newTheme) {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // ================= NAV LINKS =================
  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'About', target: 'about' },
    { name: 'Skills', target: 'about' },
    { name: 'Projects', target: 'services' },
    { name: 'Certificates', target: 'certificates' },
    { name: 'Experience', target: 'experience' },
    { name: 'Contact', target: 'contact' },
  ];

  // ================= SMOOTH SCROLL =================
  const handleNavClick = (target) => {
    setIsOpen(false);

    const section = document.getElementById(target);

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-500
        ${isScrolled || isOpen ? 'py-3' : 'py-5'}
      `}
    >

      {/* ================= NAVBAR CONTAINER ================= */}

      <div
        className={`
          max-w-7xl mx-4 md:mx-auto
          px-6 md:px-12
          flex justify-between items-center
          rounded-full
          transition-all duration-500

          ${
            isScrolled
              ? `
                bg-white/80
                dark:bg-[#08080c]/75
                backdrop-blur-xl

                border
                border-gray-200/70
                dark:border-purple-500/30

                shadow-lg

                dark:shadow-[0_0_35px_rgba(168,85,247,0.15),0_0_60px_rgba(56,189,248,0.06)]

                py-3
              `
              : 'bg-transparent py-2'
          }
        `}
      >

        {/* ================= LOGO ================= */}

        <button
          onClick={() => handleNavClick('home')}
          className="
            text-2xl
            font-black
            tracking-tight
            text-gray-900
            dark:text-white
            transition-colors
            duration-300
            cursor-pointer
          "
        >
          Anshika

          <span
            className="
              text-[#7c3aed]
              dark:text-[#c084fc]

              dark:[text-shadow:0_0_10px_rgba(168,85,247,1),0_0_25px_rgba(56,189,248,0.7)]
            "
          >
            .
          </span>
        </button>

        {/* ================= DESKTOP NAV ================= */}

        <div className="hidden xl:flex items-center space-x-6">

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.target)}
              className="
                text-gray-600
                dark:text-white/75

                hover:text-gray-900
                dark:hover:text-white

                font-medium

                relative
                group

                transition-colors
                duration-300

                cursor-pointer
              "
            >
              {link.name}

              {/* Electric underline */}

              <span
                className="
                  absolute
                  -bottom-1
                  left-0

                  w-0
                  h-0.5

                  bg-[#7c3aed]
                  dark:bg-[#c084fc]

                  dark:shadow-[0_0_10px_rgba(168,85,247,1),0_0_22px_rgba(56,189,248,0.7)]

                  transition-all
                  duration-300

                  group-hover:w-full
                "
              />
            </button>
          ))}

        </div>

        {/* ================= DESKTOP RIGHT SIDE ================= */}

        <div className="hidden xl:flex items-center gap-3">

          {/* Theme Toggle */}

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="
              w-10
              h-10
              rounded-full

              flex
              items-center
              justify-center

              border
              border-gray-200
              dark:border-purple-400/30

              bg-gray-100/80
              dark:bg-white/5

              text-gray-800
              dark:text-white

              hover:border-purple-400
              dark:hover:border-purple-300

              hover:shadow-[0_0_15px_rgba(168,85,247,0.25)]

              dark:hover:shadow-[0_0_18px_rgba(168,85,247,0.8),0_0_35px_rgba(56,189,248,0.4)]

              transition-all
              duration-300
            "
          >

            {isDark ? (

              /* SUN */

              <svg
                className="
                  w-5
                  h-5
                  text-[#c084fc]

                  drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
                "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  strokeWidth="2"
                />

                <path
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="
                    M12 2v2
                    M12 20v2
                    M4.93 4.93l1.42 1.42
                    M17.65 17.65l1.42 1.42
                    M2 12h2
                    M20 12h2
                    M4.93 19.07l1.42-1.42
                    M17.65 6.35l1.42-1.42
                  "
                />

              </svg>

            ) : (

              /* MOON */

              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                />

              </svg>

            )}

          </button>

          {/* Let's Talk */}

          <button
            onClick={() => handleNavClick('contact')}
            className="
              px-6
              py-2.5

              rounded-full

              bg-gray-900
              dark:bg-white/10

              border
              border-gray-900
              dark:border-purple-400/30

              text-white

              font-semibold

              hover:bg-[#7c3aed]
              dark:hover:bg-[#a855f7]

              hover:border-[#7c3aed]
              dark:hover:border-[#c084fc]

              hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]

              dark:hover:shadow-[0_0_22px_rgba(168,85,247,0.85),0_0_45px_rgba(56,189,248,0.45)]

              transition-all
              duration-300

              backdrop-blur-md
            "
          >
            Let's Talk
          </button>

        </div>

        {/* ================= MOBILE CONTROLS ================= */}

        <div className="xl:hidden flex items-center gap-2">

          {/* Mobile Theme Toggle */}

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="
              w-10
              h-10
              rounded-full

              flex
              items-center
              justify-center

              border
              border-gray-200
              dark:border-purple-400/30

              bg-gray-100/80
              dark:bg-white/5

              text-gray-800
              dark:text-white

              transition-all
              duration-300
            "
          >

            {isDark ? (

              <svg
                className="
                  w-5
                  h-5
                  text-[#c084fc]

                  drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
                "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  strokeWidth="2"
                />

                <path
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="
                    M12 2v2
                    M12 20v2
                    M4.93 4.93l1.42 1.42
                    M17.65 17.65l1.42 1.42
                    M2 12h2
                    M20 12h2
                    M4.93 19.07l1.42-1.42
                    M17.65 6.35l1.42-1.42
                  "
                />

              </svg>

            ) : (

              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                />

              </svg>

            )}

          </button>

          {/* Hamburger */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="
              text-gray-900
              dark:text-white

              focus:outline-none

              p-2
            "
            aria-label="Open menu"
          >

            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >

              {isOpen ? (

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />

              ) : (

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />

              )}

            </svg>

          </button>

        </div>

      </div>

      {/* ================= MOBILE MENU ================= */}

      <div
        className={`
          xl:hidden

          absolute
          top-full
          left-4
          right-4

          mt-2

          rounded-2xl

          backdrop-blur-xl

          border
          border-gray-200
          dark:border-purple-500/30

          shadow-xl

          transition-all
          duration-500

          overflow-hidden

          ${
            isOpen
              ? `
                max-h-[700px]
                py-5
                opacity-100

                bg-white/95
                dark:bg-[#08080c]/95

                dark:shadow-[0_0_30px_rgba(168,85,247,0.15)]
              `
              : `
                max-h-0
                opacity-0
                pointer-events-none
              `
          }
        `}
      >

        <div className="flex flex-col px-6 space-y-4">

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.target)}
              className="
                text-left

                text-gray-700
                dark:text-white/80

                hover:text-[#7c3aed]
                dark:hover:text-[#c084fc]

                font-semibold

                text-lg

                border-b
                border-gray-200
                dark:border-white/10

                pb-2

                transition-colors
                duration-300
              "
            >
              {link.name}
            </button>
          ))}

          {/* Mobile Let's Talk */}

          <div className="pt-2 pb-1">

            <button
              onClick={() => handleNavClick('contact')}
              className="
                px-6
                py-3

                rounded-full

                bg-gray-900
                dark:bg-[#a855f7]

                text-white

                font-black

                hover:bg-[#7c3aed]
                dark:hover:bg-[#c084fc]

                transition-all
                duration-300

                w-full

                text-center

                shadow-lg

                dark:shadow-[0_0_25px_rgba(168,85,247,0.6),0_0_40px_rgba(56,189,248,0.25)]
              "
            >
              Let's Talk
            </button>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;