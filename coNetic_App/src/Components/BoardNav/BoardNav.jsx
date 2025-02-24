import React from 'react'
import Profile_nav from '../Profile_nav/Profile_nav'
import { Link } from 'react-router-dom';

export default function BoardNav() {
  return (
    <>
      <Profile_nav />
      <div className="border-[#93cee0] border-0 rounded-md my-1 py-2 flex justify-between">
        <ul className="flex ">
          <li className="mx-1 py-1 px-2   shadow-sm shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none  rounded-md border-2">
            Board
          </li>
          <li className="mx-1 py-1 px-2 border-[#93cee0]  cursor-pointer hover:bg-[#9fdaed]  rounded-md border-2">
            List
          </li>
          <li className="mx-1 py-1 px-2 border-[#93cee0]  cursor-pointer hover:bg-[#9fdaed]  rounded-md border-2">
            Conversation
          </li>
          <li className="mx-1 py-1 px-2 border-[#93cee0]  cursor-pointer hover:bg-[#9fdaed]  rounded-md border-2">
            Teams
          </li>
          <li className="mx-1 py-1 px-2 border-[#93cee0]  cursor-pointer hover:bg-[#9fdaed]  rounded-md border-2">
            Reports
          </li>
          <li className="mx-1 py-1 px-2 border-[#93cee0]  cursor-pointer hover:bg-[#9fdaed]  rounded-md border-2">
            Dashboard
          </li>
        </ul>
        <ul className="flex">
          <li className="py-1 mx-2">
            <i className="fa-solid fa-video text-[#93cee0] text-2xl cursor-pointer"></i>
          </li>
          <li className="py-1 mx-2">
            <i className="fa-solid fa-calendar-days text-[#93cee0] text-2xl cursor-pointer"></i>
          </li>
          <li className="py-1 mx-2">
            <Link to="/files">
              <i className="fa-regular fa-folder text-[#93cee0] text-2xl cursor-pointer"></i>
            </Link>
          </li>
          <li className="py-1 mx-2">
            <i className="fa-solid fa-people-group text-[#93cee0] text-2xl cursor-pointer"></i>
          </li>
        </ul>
      </div>
    </>
  );
}
