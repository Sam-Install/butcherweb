"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Why = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          animate={{
            y: [0, -6, 0], 
          }}
          transition={{
            duration: 6,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="space-y-8"
        >
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
              Our Journey
            </p>

            <motion.h1
              animate={{ y: [0, -3, 0] }} 
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight"
            >
              Why We Started
            </motion.h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
              Mount Kenya Butchery was founded with a simple vision — to bring
              fresh, hygienic, and affordable meat closer to our community...
            </p>
          </div>

          
          <motion.div
            whileHover={{ scale: 1.02 }}
            animate={{
              y: [0, -10, 0], 
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="group relative w-full overflow-hidden rounded-2xl shadow-xl"
          >
            <div className="relative w-full h-[320px] sm:h-[420px]">
              <Image
                src="/meat.jpeg"
                alt="Inside Mount Kenya Butchery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            </div>

            <div className="absolute bottom-4 left-4">
              <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-gray-900 shadow">
                Fresh Cuts • Hygienic Handling
              </span>
            </div>
          </motion.div>
        </motion.div>

        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
          className="space-y-8"
        >
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
              Leadership
            </p>

            <motion.h1
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight"
            >
              Word From The CEO
            </motion.h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
              Our mission is to serve customers with honesty, quality, and consistency...
            </p>
          </div>

          
          <motion.div
            whileHover={{ scale: 1.02 }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="group relative w-full overflow-hidden rounded-2xl shadow-xl"
          >
            <div className="relative w-full h-[380px] sm:h-[520px]">
              <Image
                src="/ceo.jpeg"
                alt="CEO of Mount Kenya Butchery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: "50% 20%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
            </div>

            <div className="absolute bottom-4 left-4">
              <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-gray-900 shadow">
                Trusted Service • Community First
              </span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Why;