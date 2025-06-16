import React from 'react'
import Header from '../Header/Header'
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FaBullhorn,FaBullseye } from 'react-icons/fa';



export default function HomeSec1() {
  return <>
     <section id="about" className="py-16 bg-gray-50 text-center">
      <div className="container mx-auto px-4">
        <Header />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-20 gap-x-10 lg:gap-10  mt-20">
          <div className="relative bg-white rounded-3xl pt-10 pb-10 px-6 shadow-md hover:shadow-2xl transition group hover:-translate-y-2 cursor-pointer border border-gray-100 hover:border-teal-400">
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-teal-200 to-teal-400 flex items-center justify-center text-white text-5xl shadow-lg group-hover:rotate-6 transition duration-300">
              <FaEye />
            </div>

            <h3 className="text-2xl font-bold text-teal-700 mb-4 mt-4">Our Vision</h3>
            <p className="text-gray-600 text-[17px] leading-relaxed">
              To become the leading collaboration platform for freelancers, students, and remote teams by offering intelligent, integrated tools that simplify communication, task management, and professional networking.
            </p>
          </div>

          <div className="relative bg-white rounded-3xl pt-10 pb-10 px-6 shadow-md hover:shadow-2xl transition group hover:-translate-y-2 cursor-pointer border border-gray-100 hover:border-orange-400">
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-orange-200 to-orange-400 flex items-center justify-center text-white text-5xl shadow-lg group-hover:rotate-6 transition duration-300">
              <FaBullhorn />
            </div>

            <h3 className="text-2xl font-bold text-orange-600 mb-4 mt-4">Our Mission</h3>
            <p className="text-gray-600 text-[17px] leading-relaxed">
              To build a unified digital workspace that combines real-time messaging, file sharing, smart job recommendations, and project tracking—helping users stay connected, productive, and professionally empowered.
            </p>
          </div>

          <div className="relative bg-white rounded-3xl pt-10 pb-10 px-6 shadow-md hover:shadow-2xl transition group hover:-translate-y-2 cursor-pointer border border-gray-100 hover:border-blue-400">
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center text-white text-5xl shadow-lg group-hover:rotate-6 transition duration-300">
              <FaBullseye />
            </div>

            <h3 className="text-2xl font-bold text-blue-600 mb-4 mt-4">Our Goals</h3>
            <p className="text-gray-600 text-[17px] leading-relaxed">
              To provide a smart, all-in-one platform that helps users communicate, manage tasks, discover opportunities, and grow professionally—through real-time tools, AI-driven recommendations, and a user-friendly experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
}
