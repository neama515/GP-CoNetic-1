import React, { useState } from 'react'
import Profile_nav from '../../Components/Profile_nav/Profile_nav'
import BoardNav from '../../Components/BoardNav/BoardNav'
import { Button } from 'flowbite-react'

export default function Files() {
  const [flag,setFlag]=useState(false)
  return (
    <>
      <BoardNav />
      <div className="px-2 flex ">
        <ul className="flex items-center text-base">
          {" "}
          <li className=" border-[#93cee0] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none rounded-md p-[5px]  cursor-pointer bg-white text-black flex items-center mx-1">
            <i className="fa-solid fa-reply self-center mx-1"></i>
          </li>
          <li
            className=" border-[#93cee0] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md p-[2px] text-black flex items-center mx-1"
            onClick={() => setFlag(true)}
          >
            New Folder <i className="fa-solid fa-plus mx-1 self-center"></i>
          </li>
          {flag ? (
            <li className="flex items-start  bg-white rounded-md text-black p-0  w-40  ">
              {" "}
              <input
                type="text"
                placeholder="Folder Name"
                className="border-0 !border-[#93cee0] m-0 h-[30px]  bg-white rounded-md text-black   shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-lg  focus:outline-none "
              />
            </li>
          ) : (
            <li></li>
          )}
          <li className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1">
            Upload <i class="fa-solid fa-upload self-center mx-1"></i>
          </li>
        </ul>
      </div>
    </>
  );
}
