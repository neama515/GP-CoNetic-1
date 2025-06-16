import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return <>
   <footer className="bg-[#d7eaef] pt-14 pb-8 relative z-10">
      <div className="w-[90%] mx-auto flex flex-wrap justify-between gap-10 md:flex-nowrap">
        <div className="w-full md:w-[30%] text-center md:text-left space-y-4">
          <p className="text-[#0B7077] font-raleway text-[16px] leading-relaxed font-extrabold">
            coNetic is a platform that connects freelancers, students, and remote teams, offering a wide range of tools and resources to help them collaborate effectively.
          </p>
        </div>
        <div className="w-full md:w-[20%]">
          <div className=" bg-opacity-70 p-5 rounded-xl text-center md:text-left space-y-4">
            <h3 className="text-[#0B7077] text-lg font-bold border-b pb-2 border-[#0B7077]/20">
             Important Links
            </h3>
            <ul className="space-y-3 text-[#0B7077] text-[15px] font-raleway">
              <li>
                <Link href="/meeting" className="block hover:text-[#055b60] transition">
                   Meeting
                </Link>
              </li>
              <li>
                <Link href="/FindFreelancers" className="block hover:text-[#055b60] transition">
                   Hiring
                </Link>
              </li>
              <li>
                <Link href="/Projects" className="block hover:text-[#055b60] transition">
                  Create Project
                </Link>
              </li>
              <li>
                <Link href="/conversations" className="block hover:text-[#055b60] transition">
                   Chatting
                </Link>
              </li>
            </ul>
          </div>
        </div>


        <div className="w-full md:w-[20%]">
          <div className=" bg-opacity-70 p-5 rounded-xl  text-center md:text-left space-y-4 ">
            <h3 className="text-[#0B7077] text-lg font-bold border-b pb-2 border-[#0B7077]/20">
              Who We Are
            </h3>
            
            <div className="space-y-2 text-[#0B7077] text-[15px] font-raleway leading-relaxed">
              <div>
                <p className="font-semibold">Vision</p>
                <p className="text-sm">Make teamwork easy for remote users.</p>
              </div>
              
              <div>
                <p className="font-semibold">Mission</p>
                <p className="text-sm">Build a smart, all-in-one platform for chat, tasks, and collaboration.</p>
              </div>
              
              <div>
                <p className="font-semibold">Goals</p>
                <p className="text-sm">Easy messaging , Smart task tracking, Helpful AI suggestions, Simple and accessible design

</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="w-[90%] mx-auto mt-12">
        <hr className="border-[#0B7077] opacity-30" />
        <p className="text-[#0B7077] text-center text-sm mt-4">
          2025 &copy; CoNetic | All rights reserved
        </p>
      </div>
    </footer>
  </>
}
