"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Location = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">

      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <motion.h1
          animate={{ y: [0, -4, 0] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl sm:text-3xl font-bold text-gray-900"
        >
          Our Location
        </motion.h1>
      </motion.div>

      
      <div className="flex flex-col sm:flex-row gap-10 items-center">

      
        <div className="w-full sm:w-1/2 h-[350px] sm:h-[450px] rounded-xl overflow-hidden shadow-md">
          
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <iframe
              title="Mwabungu Kenya Map"
              src="https://www.google.com/maps?q=Mwabungu%20Kenya&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        
        <div className="w-full sm:w-1/2 flex flex-col justify-center items-center space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 text-center">
            Get In Touch
          </h2>

          
          <div className="flex items-center gap-4">
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                rotate: [0, 4, -4, 0],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white"
            >
              <FaPhoneAlt />
            </motion.div>
            <p className="text-gray-700 text-sm sm:text-base">0757 854 308</p>
          </div>

          
          <div className="flex items-center gap-4">
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                rotate: [0, 4, -4, 0],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white"
            >
              <FaEnvelope />
            </motion.div>
            <p className="text-gray-700 text-sm sm:text-base">
              itmaingisam23@gmail.com
            </p>
          </div>

          
          <div className="flex items-center gap-4">
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                rotate: [0, 4, -4, 0],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 3,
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;