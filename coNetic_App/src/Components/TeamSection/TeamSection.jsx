import React from "react";
import { motion } from "framer-motion";
import TeamCard from "../TeamCard/TeamCard";


export default function TeamSection({ title, description, teamMembers, bgColor = "bg-white" }) {
  return (
    <section className={`${bgColor} px-4`}>
      <div className="py-16 mx-auto max-w-screen-xl text-center">
      
        <div className="mx-auto mb-10 max-w-3xl px-4">
          <h2 className="mb-5 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B7077]">
            {title}
          </h2>
          <p className="text-gray-600 text-base sm:text-lg lg:text-xl font-light leading-relaxed">
            {description}
          </p>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <TeamCard {...member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
