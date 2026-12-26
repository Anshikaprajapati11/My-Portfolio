import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Keep the loading animation short and cinematic
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"

          initial={{ y: 0 }}

          exit={{ y: '-100%' }}

          transition={{
            duration: 1.2,
            ease: [0.76, 0, 0.24, 1],
          }}

          className="
            fixed inset-0
            w-full h-screen
            z-[100000]
            flex items-center justify-center

            bg-white
            dark:bg-[#030305]

            transition-colors duration-700
          "
        >

          {/* ================= LOGO CONTAINER ================= */}

          <motion.div
            exit={{
              opacity: 0,
              scale: 0.95,
              y: -20,
            }}

            transition={{
              duration: 0.4,
              ease: 'easeOut',
            }}

            className="
              relative
              text-center
              font-black
              tracking-tight
            "
          >

            {/* ================= BACKGROUND TEXT ================= */}

            <div
              className="
                text-4xl
                md:text-6xl
                text-purple-200
                dark:text-purple-950
                transition-colors duration-700
              "
            >
              Anshika Prajapati
            </div>


            {/* ================= FOREGROUND FILL ================= */}

            <motion.div
              className="
                absolute
                top-0
                left-0
                overflow-hidden
                whitespace-nowrap
                text-4xl
                md:text-6xl

                text-purple-600
                dark:text-purple-400

                dark:drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]
              "

              initial={{
                clipPath: 'inset(100% 0 0 0)',
              }}

              animate={{
                clipPath: 'inset(0% 0 0 0)',
              }}

              transition={{
                duration: 1.6,
                ease: 'easeInOut',
                delay: 0.2,
              }}
            >
              Anshika Prajapati
            </motion.div>


            {/* ================= SUBTITLE ================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay: 0.7,
                duration: 0.6,
              }}

              className="
                mt-4
                text-xs
                md:text-sm
                tracking-[0.35em]
                font-semibold

                text-gray-500
                dark:text-purple-300

                dark:drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]
              "
            >
              WEB DEVELOPER
            </motion.div>


            {/* ================= LOADING LINE ================= */}

            <div
              className="
                mt-7
                mx-auto
                w-32
                md:w-44
                h-[2px]
                rounded-full
                overflow-hidden

                bg-purple-100
                dark:bg-purple-950
              "
            >

              <motion.div
                initial={{ width: '0%' }}

                animate={{ width: '100%' }}

                transition={{
                  duration: 1.8,
                  ease: 'easeInOut',
                  delay: 0.1,
                }}

                className="
                  h-full
                  rounded-full

                  bg-purple-600
                  dark:bg-gradient-to-r
                  dark:from-purple-500
                  dark:via-fuchsia-400
                  dark:to-blue-400

                  dark:shadow-[0_0_12px_rgba(168,85,247,0.9)]
                "
              />

            </div>

          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;