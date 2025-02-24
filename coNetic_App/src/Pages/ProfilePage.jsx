import React, { useContext, useEffect } from "react";
import profile from "../Images/download.jpg";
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
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Document, Page } from "react-pdf";
import { saveAs } from "file-saver";
import SideBar from "../Components/SideBar/SideBar";
import { useLocation } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const location = useLocation();
const name = localStorage.getItem("name");
console.log('====================================');
console.log(name);
console.log('====================================');
  const [obj, setObj] = useState("");

  const [Pdf, setPdf] = useState(null);
  const [Pdf1, setPdf1] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
 
  async function getProfile() {
    function profileInfo() {
      axios
        .get(`http://localhost:5017/api/Profile/GetProfile`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setToken(token);
          setObj(res.data);
 
        })
        .catch((res) => {
          console.log(res);
        });
    }

    useEffect(() => {
      profileInfo();
      setTimeout(() => {
        setPdf(obj?.cvFile);

        setPdf1(Pdf.replace(/\\/g, "/"));

        // console.log(Pdf);
      }, 1000);
    }, []);
  }

  getProfile();
  return (
    <>
      <Profile_nav location={location} />
      <section className="grid lg:grid-cols-4 sm:grid-cols-1">
        <div className="lg:col-span-1  p-2 sm:col-span-1 ">
          {obj?.image ? (
            <img
              src={obj.image}
              alt="profilePic"
              className="rounded-full object-cover w-60 h-60 place-self-center"
            />
          ) : (
            <img
              src={profile}
              alt="profilePic"
              className="rounded-full object-cover w-60 h-60 place-self-center"
            />
          )}
          <div className="flex flex-col items-center ">
            <p> {obj?.firstName + " " + obj?.lastName}</p>
            {obj?.jobRole ? (
              <span>{obj.jobRole}</span>
            ) : (
              <a href="/ProfileEdit">
                {" "}
                <i className="fa-solid fa-plus"></i> Add your job role
              </a>
            )}
          </div>

          <p
            className={`place-self-center ${styles.connections}`}
            onClick={() => navigate("/connections")}
          >
            {obj?.connections
              ? `${obj.connections} Connections`
              : "No Connections"}
          </p>

          {obj?.fullName != name ? (
            <Button
              pill
              className={`place-self-center ${styles.profile_Button}`}
            >
              <Link to="/ProfileEdit">Edit Profile</Link>
            </Button>
          ) : (
            <div className="flex justify-center">
              <Button
                pill
                className={`place-self-center mx-2 ${styles.profile_Button}`}
              >
                <Link to="">Add Connection</Link>
              </Button>
              <Button
                pill
                className={`place-self-center px-8 ${styles.profile_Button}`}
              >
                <Link to="">Block</Link>
              </Button>
            </div>
          )}

          <Card className=" mt-2 h-60  grid grid-cols-1  content-start ">
            <div className=" flex  justify-between ">
              <h5
                className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}
              >
                Skills
              </h5>
              <Link
                onClick={() => setOpenModal(true)}
                to="#"
                className={`text-sm font-medium  hover:underline dark:text-cyan-500 ${styles.profile_a}`}
              >
                View all
              </Link>
              <Modal show={openModal} onClose={() => setOpenModal(false)}>
                <Modal.Header>Skills</Modal.Header>
                <Modal.Body>
                  <div className="flow-root overflow-hidden">
                    <ul
                      className={`grid ${
                        obj?.skills?.length > 0 ? "grid-cols-6" : "grid-cols-1"
                      } place-content-center place-items-center divide-gray-200 dark:divide-gray-700 overflow-hidden`}
                    >
                      {obj?.skills?.length > 0 ? (
                        obj?.skills?.map((skill, index) => (
                          <li className="  col-span-1">
                            <p className="truncate text-sm px-4 py-2 font-medium text-gray-900 dark:text-white w-fit p-2 rounded-full bg-[#93cee0]">
                              {skill.name}
                            </p>
                          </li>
                        ))
                      ) : (
                        <Link to="/ProfileEdit" className="flex items-center">
                          <i className="fa-solid fa-plus flex self-center"></i>{" "}
                          Add your skills
                        </Link>
                      )}
                    </ul>
                  </div>
                </Modal.Body>
              </Modal>
            </div>
            <div className=" overflow-hidden h-full ">
              <ul
                className={`grid ${
                  obj?.skills?.length > 0 ? "grid-cols-3" : "grid-cols-1"
                } place-content-center place-items-center divide-gray-200 dark:divide-gray-700 overflow-hidden`}
              >
                {obj?.skills?.length > 0 ? (
                  obj?.skills?.map((skill, index) => (
                    <li className="  col-span-1">
                      <p className="truncate text-sm px-4 py-2 font-medium text-gray-900 dark:text-white w-fit p-2 rounded-full bg-[#93cee0]">
                        {skill.name}
                      </p>
                    </li>
                  ))
                ) : (
                  <a href="/ProfileEdit" className="flex items-center">
                    <i className="fa-solid fa-plus flex self-center"></i> Add
                    your skills
                  </a>
                )}
              </ul>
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
                      <ul
                        className={`grid    ${
                          obj?.experiences?.length > 0
                            ? "grid-cols-4"
                            : "grid-cols-1"
                        }`}
                      >
                        {obj?.experiences?.length > 0 ? (
                          obj?.experiences?.map((experience, index) => (
                            <li className="py-1 sm:py-4 mx-1">
                              <Card href="#" className="max-w-sm">
                                <div className="flex items-center space-x-4">
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                                      {experience.name}
                                    </p>
                                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                                      {experience.startDate}
                                    </p>
                                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                                      {experience.endDate}
                                    </p>
                                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                                      {experience.title}
                                    </p>
                                  </div>
                                </div>
                              </Card>
                            </li>
                          ))
                        ) : (
                          <a href="/ProfileEdit" className="flex items-center">
                            <i className="fa-solid fa-plus flex self-center"></i>{" "}
                            Add your experiences
                          </a>
                        )}
                      </ul>
                    </div>
                  </Modal.Body>
                </Modal>
              </div>
              <div className="overflow-hidden h-full">
                <ul
                  className={`grid    ${
                    obj?.experiences?.length > 0 ? "grid-cols-4" : "grid-cols-1"
                  }`}
                >
                  {obj?.experiences?.length > 0 ? (
                    obj?.experiences?.map((experience, index) => (
                      <li className="p-0 m-1">
                        <Card href="#" className="max-w-sm">
                          <div className="flex items-center space-x-4">
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm w-fit font-medium text-gray-900 dark:text-white">
                                {experience.name}
                              </p>
                              <p className="truncate text-sm w-fit text-gray-500 dark:text-gray-400">
                                {experience.startDate}
                              </p>
                              <p className="truncate text-sm w-fit text-gray-500 dark:text-gray-400">
                                {experience.endDate}
                              </p>
                              <p className="truncate w-fit text-sm text-gray-500 dark:text-gray-400">
                                {experience.title}
                              </p>
                            </div>
                          </div>
                        </Card>
                      </li>
                    ))
                  ) : (
                    <a href="/ProfileEdit" className="flex items-center">
                      <i className="fa-solid fa-plus flex self-center"></i> Add
                      your experiences
                    </a>
                  )}
                </ul>
              </div>
            </Card>
          </div>
        </div>
        <div className="lg:col-span-1 lg:px-4 px-2 sm:col-span-1">
          <Card className="lg:mt-3 sm:mt-2 justify-start h-64 py-5">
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
                  {obj?.birthDate ? (
                    <p>{obj.birthDate}</p>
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
                    {obj?.country || obj?.city ? (
                      <p>{obj.country + "-" + obj.city}</p>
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
              <li className="py-2  flex items-center">
                <i
                  className={`fa-brands fa-linkedin pr-2 ${styles.profile_li_i_linked}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    {obj?.linkedIn ? (
                      <a href={obj.linkedIn}>{obj.firstName}</a>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your LinkedIn
                      </a>
                    )}{" "}
                  </div>
                </div>
              </li>
              <li className="py-2  flex items-center">
                <i
                  className={`fa-brands fa-square-github pr-2  ${styles.profile_li_i_git}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    {obj?.github ? (
                      <a href={obj.github}>{obj.firstName}</a>
                    ) : (
                      <a href="/ProfileEdit" className="flex items-center">
                        <i className="fa-solid fa-plus flex self-center"></i>{" "}
                        Add your Github
                      </a>
                    )}{" "}
                  </div>
                </div>
              </li>
            </ul>
          </Card>
          <Card className=" mt-4 justify-start h-36 mb-2">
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
                      <a href={Pdf} target="_blank" download>
                        {" "}
                        Preview & Download
                      </a>
                    </p>
                  </div>
                </div>
              </li>
              {/* <li className="py-2  flex">
                <i
                  className={`fa-solid fa-download pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                     <a href={Pdf} target="_blank" download>
                        {" "}
                        Preview
                      </a>
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Download
                    </p>
                  </div>
                </div>
              </li> */}
            </ul>
          </Card>
        </div>
      </section>
    </>
  );
}
