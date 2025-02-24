import React, { useState } from 'react'
import Profile_nav from '../../Components/Profile_nav/Profile_nav'
import BoardNav from '../../Components/BoardNav/BoardNav'
import { Button } from 'flowbite-react'

export default function Files() {
  const [flag,setFlag]=useState(false)
  return (
    <>
      <BoardNav />
      <div className="p-2 flex ">
        <ul className="flex items-center">
          {" "}
          <li className="border-2 !border-[#93cee0] !hover:bg-[#9fdaed] rounded-md p-3  cursor-pointer bg-white text-black flex items-center mx-2">
            <i className="fa-solid fa-reply self-center mx-1"></i>
          </li>
          <li
            className="border-2 !border-[#93cee0] bg-white !hover:bg-[#9fdaed] cursor-pointer rounded-md p-2 text-black flex items-center mx-2"
            onClick={() => setFlag(true)}
          >
            New Folder <i className="fa-solid fa-plus mx-1 self-center"></i>
          </li>
          {flag ? (
            <li className="flex items-start  bg-white rounded-md text-black   w-40  ">
              {" "}
              <input
                type="text"
                placeholder="Folder Name"
                className="border-2 !border-[#93cee0]  bg-white rounded-md text-black  "
              />
            </li>
          ) : (
            <li></li>
          )}
          <li className="border-2 !border-[#93cee0] bg-white p-2 !hover:bg-[#9fdaed] cursor-pointer rounded-md text-black flex items-center mx-2">
            Upload <i class="fa-solid fa-upload self-center mx-1"></i>
          </li>
        </ul>
      </div>
    </>
  );
}
