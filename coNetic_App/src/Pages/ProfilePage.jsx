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
import { Navigate, useNavigate } from "react-router-dom";
export default function ProfilePage() {
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [obj, setObj] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  async function getProfile() {
    let navigate = useNavigate();
    function profileInfo() {
      axios
        .get(`http://localhost:5017/api/Profile/GetProfile`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setToken(token);
          console.log(res.data);

          setObj(res.data);
        })
        .catch((res) => {
          console.log(res);
        });
    }
    useEffect(() => {
      profileInfo();
    }, []);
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
            <p> {obj?.firstName + obj?.lastName}</p>
            {obj?.jobRole ? (
              <span>Front-end develober</span>
            ) : (
              <a href="/ProfileEdit">
                {" "}
                <i className="fa-solid fa-plus"></i> Add your job role
              </a>
            )}
          </div>
          <p className={`place-self-center ${styles.connections} `}>
            77 Connections
          </p>
          <Button pill className={`place-self-center ${styles.profile_Button}`}>
            <a href="/ProfileEdit">Edit Profile</a>
          </Button>
          <Card className=" mt-2 h-60  grid grid-cols-1  content-start ">
            <div className=" flex  justify-between ">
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
                  <div className="flow-root overflow-hidden">
                    <ul className="grid grid-cols-3 place-content-center place-items-center divide-gray-200 dark:divide-gray-700 overflow-hidden">
                      {obj?.skill ? (
                        obj?.skills?.map((skill, index) => (
                          <li className="py-1 px-4 col-span-1">
                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white w-fit p-2 rounded-full bg-[#93cee0]">
                              {skill.name}
                            </p>
                          </li>
                        ))
                      ) : (
                        <a href="/ProfileEdit">
                          <i className="fa-solid fa-plus"></i> Add skills
                        </a>
                      )}
                    </ul>
                  </div>
                </Modal.Body>
              </Modal>
            </div>
            <div className=" overflow-hidden h-full ">
              {obj?.skill ? (
                obj?.skills?.map((skill, index) => (
                  <ul className="grid grid-cols-3 place-content-center place-items-center divide-gray-200 dark:divide-gray-700 overflow-hidden">
                    {" "}
                    <li className="py-1 px-4 col-span-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white w-fit p-2 rounded-full bg-[#93cee0]">
                        {skill.name}
                      </p>
                    </li>{" "}
                  </ul>
                ))
              ) : (
                <a href="/ProfileEdit">
                  <i className="fa-solid fa-plus"></i> Add skills
                </a>
              )}
            </div>
          </Card>
        </div>
        <div className="lg:col-span-2 lg:px-4 p-2 sm:col-span-1">
          <Card className=" lg:mt-4 h-72  grid grid-cols-1  content-start ">
            <div className=" self-start ">
              <h5
                className={`h-10 text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
              >
                About me
              </h5>
            </div>
            <div className="overflow-hidden">
              {obj?.aboutMe ? (
                <p>{obj.aboutMe}</p>
              ) : (
                <a href="/ProfileEdit">
                  <i className="fa-solid fa-plus"></i> Add Information about you
                </a>
              )}
            </div>
          </Card>
          <div className="lg:px-10 ">
            <Card className="lg:mt-9 mt-2  grid grid-cols-1  content-start h-[17rem]">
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
              <div className="overflow-hidden h-full">
                {obj?.experience ? (
                  obj?.experiences?.map((experience, index) => (
                    <ul className="grid grid-cols-2">
                      <li className="py-3 sm:py-4">
                        <div className="flex items-center space-x-4">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                              {experience.name}
                            </p>
                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                              {experience.startDate + "-" + experience.endDate}
                            </p>
                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                              {experience.title}
                            </p>
                          </div>
                        </div>
                      </li>
                    </ul>
                  ))
                ) : (
                  <a href="/ProfileEdit">
                    <i className="fa-solid fa-plus"></i> Add Experiences
                  </a>
                )}
              </div>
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
              <li className="py-2  flex items-center">
                <i
                  className={`fa-brands fa-google pr-2 ${styles.profile_li_i}`}
                ></i>
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1 flex justify-center items-center">
                    {obj?.email ? (
                      <p>{obj.email}</p>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your email
                      </a>
                    )}
                  </div>
                </div>
              </li>
              <li className="py-2  flex items-center">
                <i
                  className={`fa-regular fa-calendar-days pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  {obj?.birthDate && obj?.city ? (
                    <p>{obj.birthDate + "-" + obj.city}</p>
                  ) : (
                    <a href="/ProfileEdit" className="flex items-center">
                      <i className="fa-solid fa-plus flex self-center"></i> Add
                      your Birthdate
                    </a>
                  )}
                </div>
              </li>
              <li className="py-2  flex  items-center">
                <i
                  className={`fa-solid fa-phone pr-[5px] ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    {obj?.phoneNumber ? (
                      <p>{obj.phoneNumber}</p>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your phone Number
                      </a>
                    )}{" "}
                  </div>
                </div>
              </li>
              <li className="py-2  flex   items-center">
                <i
                  className={`fa-solid fa-location-dot pr-[9px] ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    {obj?.country ? (
                      <p>{obj.country}</p>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your location
                      </a>
                    )}{" "}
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
                    {obj?.linkedIn ? (
                      <p>{obj.linkedIn}</p>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your LinkedIn
                      </a>
                    )}{" "}
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  className={`fa-brands fa-square-github pr-2 ${styles.profile_li_i_git}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    {obj?.github ? (
                      <p>{obj.github}</p>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your LinkedIn
                      </a>
                    )}{" "}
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
                <i
                  className={`fa-regular fa-eye pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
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
      </section>
    </>
  );
}
