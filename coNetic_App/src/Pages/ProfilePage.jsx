import React, { useContext, useEffect } from "react";
import profile from "../Images/profilePic.jpg";
import Logo from "../Images/Logo.jpg";
import { Button } from "flowbite-react";
import { Card } from "flowbite-react";
import { Avatar, Dropdown, Navbar } from "flowbite-react";
import { MdOutlineFileDownload } from "react-icons/md";
import styles from "../CSS/Profile.module.scss";
import { Modal, Select } from "flowbite-react";
import { useState } from "react";
import axios from "axios";
import Profile_nav from "../Components/Profile_nav/Profile_nav";
import { usercontext } from "../Components/UserContext/UserContext";
import { Navigate } from "react-router-dom";
export default function ProfilePage() {
    let {setToken} = useContext(usercontext);
  let token = localStorage.getItem("token");
const [openModal, setOpenModal] = useState(false);
const [openModal1, setOpenModal1] = useState(false);
async function getProfile() {
 function profileInfo(){
   axios
     .get(`http://localhost:5017/api/Profile/GetProfile`,{
    headers: { Authorization: `Bearer ${token}` }})
     .then((res) => {
        setToken(token);
       console.log(res);
     })
     .catch((res) => {
       console.log(res);
     });
  
 }
 useEffect(()=>{
profileInfo();
 },[])
}

getProfile();
  return (
    <>
      <Profile_nav />
      <section className="grid lg:grid-cols-4 sm:grid-cols-1">
        <div className="lg:col-span-1  p-2 sm:col-span-1 ">
          <img
            src={profile}
            alt="profilePic"
            className="rounded-full object-cover w-60 h-60 place-self-center"
          />
          <div className="flex flex-col items-center ">
            <p>Neama Muhammed</p>
            <span>Front-end develober</span>
          </div>
          <p className={`place-self-center ${styles.connections} `}>
            77 Connections
          </p>
          <Button pill className={`place-self-center ${styles.profile_Button}`}>
            <a href="/ProfileEdit">Edit Profile</a>
          </Button>
          <Card className=" mt-2 h-60  flex justify-start">
            <div className=" flex items-center justify-between">
              <h5
                className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
              >
                Skills
              </h5>
              <a
                onClick={() => setOpenModal(true)}
                href="#"
                className={`text-sm font-medium  hover:underline dark:text-cyan-500 ${styles.profile_a}`}
              >
                View all
              </a>
              <Modal show={openModal} onClose={() => setOpenModal(false)}>
                <Modal.Header>Skills</Modal.Header>
                <Modal.Body>
                  <div className="space-y-6">
                    <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                      With less than a month to go before the European Union
                      enacts new consumer privacy laws for its citizens,
                      companies around the world are updating their terms of
                      service agreements to comply.
                    </p>
                    <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                      The European Union’s General Data Protection Regulation
                      (G.D.P.R.) goes into effect on May 25 and is meant to
                      ensure a common set of data rights in the European Union.
                      It requires organizations to notify users as soon as
                      possible of high-risk data breaches that could personally
                      affect them.
                    </p>
                  </div>
                </Modal.Body>
              </Modal>
            </div>
            <div className="flow-root overflow-hidden">
              <ul className="divide-y divide-gray-200 dark:divide-gray-700 overflow-hidden">
                <li className="py-2 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Javascript
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-2 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Css
                      </p>
                    </div>
                  </div>
                </li>

                <li className="py-2 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Html
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </Card>
        </div>
        <div className="lg:col-span-2 lg:px-4 p-2 sm:col-span-1">
          <Card className=" lg:mt-4 h-72 justify-start items-start ">
            <div className=" justify-self-start ">
              <h5
                className={`h-10 text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
              >
                About me
              </h5>
            </div>
            <div className="overflow-hidden">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum,
                harum dignissimos, nostrum ad aliquam Lorem ipsum dolor sit
                amet, consectetur adipisicing elit. Consequuntur commodi
                corporis quia inventore possimus id a cum est eaque fugit. Lorem
                ipsum dolor sit, amet consectetur adipisicing elit. Cumque
                ratione rem in consectetur enim quia a, temporibus ducimus vel
                dolorem. Lorem ipsum, dolor sit amet consectetur adipisicing
                elit. Omnis, atque.
              </p>
            </div>
          </Card>
          <div className="lg:px-10 ">
            <Card className="lg:mt-9 mt-2 justify-start h-[17rem]">
              <div className="lg:mb-4 flex  justify-between">
                <h5
                  className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
                >
                  Experience
                </h5>
                <a
                  onClick={() => setOpenModal1(true)}
                  href="#"
                  className={`text-sm font-medium  hover:underline dark:text-cyan-500 ${styles.profile_a}`}
                >
                  View all
                </a>
                <Modal show={openModal1} onClose={() => setOpenModal1(false)}>
                  <Modal.Header>Experience</Modal.Header>
                  <Modal.Body>
                    <div className="space-y-6">
                      <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                        exper
                      </p>
                      <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                        The European Union’s General Data Protection Regulation
                        (G.D.P.R.) goes into effect on May 25 and is meant to
                        ensure a c
                      </p>
                    </div>
                  </Modal.Body>
                </Modal>
              </div>
              <ul className="grid grid-cols-2">
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
        <div className="lg:col-span-1 lg:px-4 px-2 sm:col-span-1">
          <Card className="lg:mt-3 sm:mt-2 justify-start h-56">
            <h5
              className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
            >
              Personal Information
            </h5>

            <ul>
              <li className="py-2  flex">
                <i
                  className={`fa-brands fa-google pr-2 ${styles.profile_li_i}`}
                ></i>
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  className={`fa-regular fa-calendar-days pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i className={`fa-solid fa-phone pr-2 ${styles.profile_li_i}`}></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  className={`fa-solid fa-location-dot pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
          <Card className=" mt-4 justify-start h-44">
            <div className="mb-4 flex items-center justify-between">
              <h5
                className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
              >
                Links
              </h5>
            </div>
            <ul className="overflow-hidden">
              {" "}
              <li className="py-2  flex">
                <i
                  className={`fa-brands fa-linkedin pr-2 ${styles.profile_li_i_linked}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      LinkedIn
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  className={`fa-brands fa-square-github pr-2 ${styles.profile_li_i_git}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white ">
                      Github
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
          <Card className=" mt-4 justify-start h-44 mb-2">
            <div className="mb-4 flex items-center justify-between">
              <h5
                className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
              >
                Resume
              </h5>
            </div>
            <ul className="overflow-hidden">
              {" "}
              <li className="py-2  flex">
                <i className={`fa-regular fa-eye pr-2 ${styles.profile_li_i}`}></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Preview
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  className={`fa-solid fa-download pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Download
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
        {/* <div className="flex flex-wrap gap-4">
          <div className="w-40">
            <Select
              defaultValue="md"
              onChange={(event) => setModalSize(event.target.value)}
            >
              <option value="sm">sm</option>
              <option value="md">md</option>
              <option value="lg">lg</option>
              <option value="xl">xl</option>
              <option value="2xl">2xl</option>
              <option value="3xl">3xl</option>
              <option value="4xl">4xl</option>
              <option value="5xl">5xl</option>
              <option value="6xl">6xl</option>
              <option value="7xl">7xl</option>
            </Select>
          </div>
          <Button onClick={() => setOpenModal(true)}>Toggle modal</Button>
        </div>
        <Modal
          show={openModal}
          size={modalSize}
          onClose={() => setOpenModal(false)}
        >
          <Modal.Header>Small modal</Modal.Header>
          <Modal.Body>
            <div className="space-y-6 p-6">
              <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                With less than a month to go before the European Union enacts
                new consumer privacy laws for its citizens, companies around the
                world are updating their terms of service agreements to comply.
              </p>
              <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                The European Union’s General Data Protection Regulation
                (G.D.P.R.) goes into effect on May 25 and is meant to ensure a
                common set of data rights in the European Union. It requires
                organizations to notify users as soon as possible of high-risk
                data breaches that could personally affect them.
              </p>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setOpenModal(false)}>I accept</Button>
            <Button color="gray" onClick={() => setOpenModal(false)}>
              Decline
            </Button>
          </Modal.Footer>
        </Modal> */}
      </section>
    </>
  );
}
