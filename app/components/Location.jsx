'use client'

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const iconPop = {
  hidden: { scale: 0.9, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const Location = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">
      <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
        Our Location
      </h1>

      <div className="flex flex-col sm:flex-row gap-10 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full sm:w-1/2 h-[350px] sm:h-[450px] rounded-xl overflow-hidden shadow-md"
        >
          <iframe
            title="Mwabungu Kenya Map"
            src="https://www.google.com/maps?q=Mwabungu%20Kenya&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full sm:w-1/2 flex flex-col justify-center items-center sm:items-start space-y-6"
        >
          <motion.h2
            variants={item}
            className="text-xl font-semibold text-gray-800 text-center sm:text-left"
          >
            Get In Touch
          </motion.h2>

          {/* Phone */}
          <motion.div
            variants={item}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="w-full max-w-md flex items-center gap-4 rounded-xl bg-white shadow-sm border border-gray-100 px-4 py-3"
          >
            <motion.div
              variants={iconPop}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white"
            >
              <FaPhoneAlt />
            </motion.div>
            <p className="text-gray-700 text-sm sm:text-base">0757 854 308</p>
          </motion.div>

    
          <motion.div
            variants={item}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="w-full max-w-md flex items-center gap-4 rounded-xl bg-white shadow-sm border border-gray-100 px-4 py-3"
          >
            <motion.div
              variants={iconPop}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white"
            >
              <FaEnvelope />
            </motion.div>
            <p className="text-gray-700 text-sm sm:text-base break-all">
              itmaingisam23@gmail.com
            </p>
          </motion.div>

        
          <motion.div
            variants={item}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="w-full max-w-md flex items-center gap-4 rounded-xl bg-white shadow-sm border border-gray-100 px-4 py-3"
          >
            <motion.div
              variants={iconPop}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white"
            >
              <FaMapMarkerAlt />
            </motion.div>
            <p className="text-gray-700 text-sm sm:text-base">
              South Coast, Kenya
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;