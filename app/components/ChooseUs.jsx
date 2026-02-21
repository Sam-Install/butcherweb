"use client";

import { motion } from "framer-motion";
import { TbMeat } from "react-icons/tb";
import { FaLeaf, FaMoneyBillWave, FaShieldAlt } from "react-icons/fa";

const values = [
  {
    id: 1,
    title: "High Quality",
    description:
      "Premium cuts carefully selected for taste, nutrition, and consistency.",
    icon: TbMeat,
  },
  {
    id: 2,
    title: "Always Fresh",
    description:
      "Daily sourcing ensures clean, fresh meat you can rely on every time.",
    icon: FaLeaf,
  },
  {
    id: 3,
    title: "Fair Prices",
    description:
      "Affordable pricing designed to fit families and businesses alike.",
    icon: FaMoneyBillWave,
  },
  {
    id: 4,
    title: "Safe & Hygienic",
    description:
      "Strict hygiene practices to guarantee safe and trusted products.",
    icon: FaShieldAlt,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const ChooseUs = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-white">

      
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
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Our Values — Why Choose Us
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Built on trust, quality, and commitment to our community.
          </p>
        </motion.div>
      </motion.div>

      
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
      >
        {values.map((value, index) => {
          const Icon = value.icon;

          return (
            <motion.div
              key={value.id}
              variants={item}
              whileHover={{ y: -10, scale: 1.04 }}
              className="group text-center p-6 rounded-xl border border-gray-100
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
                {/* ICON */}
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
                  className="w-20 h-20 mx-auto flex items-center justify-center
                             rounded-full bg-red-600 text-white text-3xl mb-4
                             transition-all duration-300
                             group-hover:bg-red-700"
                >
                  <Icon />
                </motion.div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">
                  {value.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ChooseUs;