"use client";

import { motion } from "framer-motion";
import { FaTruck, FaSearch, FaCut, FaBoxOpen } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Sourcing",
    description:
      "We source from trusted suppliers to ensure quality meat every day.",
    icon: FaTruck,
  },
  {
    id: 2,
    title: "Inspection",
    description:
      "Each batch is checked for freshness, cleanliness, and proper handling.",
    icon: FaSearch,
  },
  {
    id: 3,
    title: "Preparation",
    description:
      "We cut and prepare meat hygienically to meet your preferred portions.",
    icon: FaCut,
  },
  {
    id: 4,
    title: "Packaging & Delivery",
    description:
      "Clean packaging for safe transport — ready for pick-up or delivery.",
    icon: FaBoxOpen,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

const Sourcing = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">

      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
    
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Our Process — How We Work
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Simple, clean, and consistent from sourcing to delivery.
          </p>
        </motion.div>
      </motion.div>

    
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
      >
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={step.id}
              variants={item}
              whileHover={{ y: -10, scale: 1.03 }}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                         transition-all duration-300 hover:shadow-xl"
            >
              
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.4,
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-bold text-gray-400">
                    0{step.id}
                  </span>

                  <motion.div
                    animate={{
                      scale: [1, 1.08, 1],
                      rotate: [0, 4, -4, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center
                               transition-all duration-300 group-hover:bg-red-700"
                  >
                    <Icon />
                  </motion.div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <motion.p
          animate={{ y: [0, -3, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-xs sm:text-sm text-gray-500"
        >
          Hygiene and quality checks happen at every step.
        </motion.p>
      </motion.div>

    </section>
  );
};

export default Sourcing;