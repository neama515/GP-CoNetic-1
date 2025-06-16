import { motion } from 'framer-motion'
import React from 'react'
import TeamCard from '../TeamCard/TeamCard'
import collaborationImg from '../../Images/Messages.svg';
import Haidy from '../../Images/Haidy.jpg';

export default function About() {
  return <>
   <section className="bg-white px-4">
      <div className="py-16  mx-auto max-w-screen-xl text-center ">

        <div className="mx-auto mb-10 max-w-3xl text-center px-4">
          <h2 className="mb-5 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-extrabold text-[#76B2C6]">
            Our Team
          </h2>
          <p className="font-light text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed">
            Professional minds behind the product. Meet the team shaping the future of web development with modern technologies and clean design.
          </p>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <TeamCard
              name="Amna Ali"
              role="Backend Engineer"
              avatarUrl={collaborationImg}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut",delay : 0.3 }}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <TeamCard
              name="Reham Galal"
              role="Backend Engineer"
                 avatarUrl={collaborationImg}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" ,delay : 0.6}}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <TeamCard
              name="Menna Tullah Omar"
              role="FrontEnd Engineer"
               avatarUrl={collaborationImg}
            
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" ,delay : 0.9}}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <TeamCard
              name="Neama Tullah Mohamed"
              role="Frontend Engineer "
                avatarUrl={collaborationImg}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" ,delay : 1.2}}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <TeamCard
              name="Haidy Hesham "
              role="Frontend Engineer"
              avatarUrl={Haidy}
            /></motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" ,delay : 1.5}}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
          </motion.div>
        </div>
      </div>
    </section>
  </>
}
