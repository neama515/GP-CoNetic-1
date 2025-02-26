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
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Document, Page } from "react-pdf";
import { saveAs } from "file-saver";
import SideBar from "../Components/SideBar/SideBar";
import { useLocation } from "react-router-dom";


export default function ProfilePage() {
  const navigate = useNavigate();
  let { setToken } = useContext(usercontext);
  const { id } = useParams(); 
  const { user } = useContext(usercontext) || {};
  const location = useLocation();
const name = localStorage.getItem("name");
  const [obj, setObj] = useState("");
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const [Pdf, setPdf] = useState(null);
  const [Pdf1, setPdf1] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      if (!token) {
        console.error("No token found.");
        return;
      }
  
      setLoading(true);
      try {
        const endpoint = id
          ? `http://localhost:5017/api/Profile/GetProfileById?id=${id}` 
          : `http://localhost:5017/api/Profile/GetProfile`; 
  
        const response = await axios.get(endpoint, {
          headers: { Authorization: `Bearer ${token}` },
        });
  
        console.log(" API Response:", response.data);
        setProfileData(response.data);
  
        if (response.data.connections && response.data.connections > 0) {
          setIsConnected(true);
        } else {
          setIsConnected(false);
        }
  
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
      setLoading(false);
    }
  
    fetchProfile();
  }, [id, token]);
  

  const handleAddConnection = async () => {
    if (!token) {
      console.error("No token found.");
      return;
    }
    if (!profileData?.id) {
      console.error("No receiver ID found.");
      return;
    }
  
    try {
      const receiverId = profileData.id; 
      const url = `http://localhost:5017/api/Connections/send-request/${receiverId}`;
      
      const response = await axios.post(url, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
  
      console.log(" Connection Request Sent:", response.data);
      alert("Connection request sent successfully!");
    } catch (error) {
      console.error(" Error sending connection request:", error);
     
    }
  };
  const handleBlockUser = async () => {
    if (!profileData?.id) {
      console.error(" User ID is missing. Cannot block user.");
      return;
    }
  
    try {
      const response = await axios.post(
        `http://localhost:5017/api/Connections/BlockConnection/${profileData.id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
  
      console.log(" User Blocked Successfully:", response.data);
      alert("User has been blocked successfully!");
  
      setProfileData(null); 
    } catch (error) {
      console.error(" Error blocking user:", error);
    }
  };
  
  const handleUndoRequest = async () => {
    if (!token || !profileData?.id) {
      console.error("Missing token or profile ID");
      return;
    }
  
    try {
      const response = await axios.delete(
        `http://localhost:5017/api/Connections/undo-request/${profileData.id}`, 
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
  
      console.log("Connection request undone:", response.data);
      
     
      setProfileData((prevData) => ({
        ...prevData,
        requestSent: false, 
      }));
    } catch (error) {
      console.error(" Error undoing connection request:", error);
    }
  };
  
  return (
    <>
      <Profile_nav location={location} />
      <section className="grid lg:grid-cols-4 sm:grid-cols-1">
        <div className="lg:col-span-1  p-2 sm:col-span-1 ">
          {profileData?.image ? (
            <img
              src={profileData.image}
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
            <p> {profileData?.firstName + " " + profileData?.lastName}</p>
            {profileData?.jobRole ? (
              <span>{profileData.jobRole}</span>
            ) : (
              <a href="/ProfileEdit">
                {" "}
                <i className="fa-solid fa-plus"></i> Add your job role
              </a>
            )}
          </div>

          {user?.id && profileData?.id && user.id.toString() === profileData.id.toString() && (
  <p
    className={`place-self-center ${styles.connections}`}
    onClick={() => navigate("/connections")}
  >
    {profileData?.connections
      ? `${profileData.connections} Connections`
      : "No Connections"}
  </p>
)}
          {loading || !profileData? (
 <div class="text-center">
 <div role="status">
     <svg aria-hidden="true" class="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
         <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
     </svg>
     <span class="sr-only">Loading...</span>
 </div>
</div>
) : user?.id && profileData?.id ? (
  user.id.toString() === profileData.id.toString() ? (
    <Button pill className={`place-self-center ${styles.profile_Button}`}>
      <Link to="/ProfileEdit">Edit Profile</Link>
    </Button>
  ) : (
    <div className="flex justify-center">
      {isConnected ? (
        <Button pill className={`place-self-center mx-2 px-3 ${styles.profile_Button}`}>
          <Link to={`/conversation/${profileData.id}`}>Message</Link>
        </Button>
      ) : (
        <Button 
          pill 
          className={`place-self-center mx-2 ${styles.profile_Button}`} 
          onClick={profileData?.requestSent ? handleUndoRequest : handleAddConnection}
        >
          {profileData?.requestSent ? "Undo Request" : "Add Connection"}
        </Button>
      )}
      <Button pill className={`place-self-center px-8 ${styles.profile_Button}`} onClick={handleBlockUser}>
        Block
      </Button>
    </div>
  )
) : null}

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
                        profileData?.skills?.length > 0 ? "grid-cols-6" : "grid-cols-1"
                      } place-content-center place-items-center divide-gray-200 dark:divide-gray-700 overflow-hidden`}
                    >
                      {profileData?.skills?.length > 0 ? (
                        profileData?.skills?.map((skill, index) => (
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
                  profileData?.skills?.length > 0 ? "grid-cols-3" : "grid-cols-1"
                } place-content-center place-items-center divide-gray-200 dark:divide-gray-700 overflow-hidden`}
              >
                {profileData?.skills?.length > 0 ? (
                  profileData?.skills?.map((skill, index) => (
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
              {profileData?.aboutMe ? (
                <p>{profileData.aboutMe}</p>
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
                          profileData?.experiences?.length > 0
                            ? "grid-cols-4"
                            : "grid-cols-1"
                        }`}
                      >
                        {profileData?.experiences?.length > 0 ? (
                          profileData?.experiences?.map((experience, index) => (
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
                    profileData?.experiences?.length > 0 ? "grid-cols-4" : "grid-cols-1"
                  }`}
                >
                  {profileData?.experiences?.length > 0 ? (
                    profileData?.experiences?.map((experience, index) => (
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
                    {profileData?.email ? (
                      <p>{profileData.email}</p>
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
                  {profileData?.birthDate ? (
                    <p>{profileData.birthDate}</p>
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
                    {profileData?.phoneNumber ? (
                      <p>{profileData.phoneNumber}</p>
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
                    {profileData?.country || profileData?.city ? (
                      <p>{profileData.country + "-" + profileData.city}</p>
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
                    {profileData?.linkedIn ? (
                      <a href={profileData.linkedIn}>{profileData.firstName}</a>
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
                    {profileData?.github ? (
                      <a href={profileData.github}>{profileData.firstName}</a>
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
          
            </ul>
          </Card>
        </div>
      </section>
    </>
  );
}
