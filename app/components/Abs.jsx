"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const Abs = () => {
  return (
    <section className="relative py-24 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-14 items-center">

        
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="w-full lg:w-1/2 relative h-[380px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl group"
        >
          <Image
            src="/meat.jpeg"
            alt="Fresh quality meat"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />

          <div className="absolute inset-0 bg-black/10" />
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 space-y-6 text-center lg:text-left"
        >
          <motion.h1
            animate={{ y: [0, -4, 0] }} 
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight"
          >
            Quality Meat You Can Trust
          </motion.h1>

          <p className="text-base text-gray-600 leading-relaxed">
            At Mount Kenya Butchery, we are committed to providing fresh,
            hygienic, and affordable meat to our customers. Every cut is
            carefully selected and prepared to meet the highest standards of
            quality and safety.
          </p>

          <p className="text-base text-gray-600 leading-relaxed">
            Whether you are cooking for your family or running a business, we
            ensure consistent freshness, fair pricing, and excellent service
            every day.
          </p>

          
          <div className="pt-4">
            <motion.a
              href="/products"
              whileHover={{ scale: 1.08 }}
              animate={{
                boxShadow: [
                  "0px 0px 0px rgba(0,0,0,0)",
                  "0px 10px 25px rgba(220,38,38,0.35)",
                  "0px 0px 0px rgba(0,0,0,0)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block px-8 py-3 bg-red-600 text-white rounded-md font-semibold shadow-lg hover:bg-red-700 transition-all duration-300"
            >
              View Our Products
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Abs;