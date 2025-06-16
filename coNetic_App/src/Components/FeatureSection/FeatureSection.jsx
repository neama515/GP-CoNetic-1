import React from 'react';
import { motion } from 'framer-motion';

export default function FeatureSection({ image, title, description, bgColor = "white" }) {
  const bgClass = bgColor === "gray" ? "bg-gray-50" : "bg-white";

  return (
    <div className={`${bgClass} py-16 px-4`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row-reverse items-center">

        {/* Image */}
        <motion.div
          className="md:w-1/2 flex justify-center mb-4 md:mb-0 md:justify-end"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src={image}
            alt={`${title} Illustration`}
            className="w-full max-w-md h-auto"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          className="md:w-1/2"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="w-full flex justify-start">
            <div className="border-l-4 border-[#639eb0] pl-4">
              <h3 className="text-xl sm:text-2xl md:text-3xl xl:text-4xl font-bold text-[#639eb0] leading-snug">
                {title}
              </h3>
            </div>
          </div>
          <div className="mt-4 w-[98%]">
            <p className="xl:text-[22px] text-[19px] text-gray-700 font-medium">
              {description}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
