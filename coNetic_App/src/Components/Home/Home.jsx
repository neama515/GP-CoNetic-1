"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RxResume } from "react-icons/rx";
import "../../CSS/Navbar/NavbarHome.scss";
import collaborationImg from "../../Images/collaboration6.png";
import styles from "../../CSS/_common.module.scss";
import HomeSec1 from "../HomeSec1/HomeSec1";
import HomeSec2 from "../HomeSec2/HomeSec2";
import About from "../About/About";
export default function Home() {
  const words = [
    "work",
    "collaboration",
    "project management",
    "integration",
    "AI",
  ]; 
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000); // Change word every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="text-center mt-40 mx-0 w-full">
       
        <div className=" font-bold flex justify-center items-center txt_home_anim text-6xl">
          <span className="text-black">Where&nbsp;</span>
          <motion.span
            key={words[index]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-[#93cee0] font-bold"
          >
            {words[index]}
          </motion.span>
          <span className="text-black">&nbsp;happens</span>
        </div>

        <div className="text-center max-w-3xl mx-auto mt-10 px-6">
          <p className="text-2xl font-semibold text-gray-900 leading-tight">
            Get everyone working in a single platform <br />
            designed to manage any type of work.
          </p>
        </div>
       
        <div className="flex justify-center mt-6 space-x-4">
        
          <button className="bg-[#93cee0] text-white font-bold py-3 px-6 rounded-md text-lg transition ">
            GET STARTED
          </button>

          <div className="pr-4">
            <button className="flex items-center justify-center border border-gray-800 text-gray-800 px-6 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition">
              <RxResume className="mr-2" /> See Demo
            </button>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
         <HomeSec1 />
         <HomeSec2 />
         <About />
       
      </div>

    
    </>
  );
}
