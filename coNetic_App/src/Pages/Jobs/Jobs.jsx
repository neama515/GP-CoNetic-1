import React, { useContext, useEffect } from "react";
import styles from "../../CSS/Connections/Connections.module.scss";
import { useState } from "react";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { usercontext } from "../../Components/UserContext/UserContext";
import axios from "axios";
import { Button } from "flowbite-react";
import { Checkbox, Label, Modal, TextInput } from "flowbite-react";
import profile from "../../Images/download.jpg";
import { FaStar, FaRegStar } from "react-icons/fa";

export default function Jobs() {
  const [tap, setTap] = useState("Jobs");
  const [searchTerm, setSearchTerm] = useState("");
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [recJobs, setRecJobs] = useState("");
  const [jobs, setJobs] = useState("");
  const [invjobs, setInvJobs] = useState("");
  const [similarjobs, setSimilarJobs] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
   const [loading, setLoading] = useState(true);
  const [check, setCheck] = useState("");

  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchTerm(value);

    if (value.trim().length === 0) {
      if (tap === "Jobs") {
        getJobs();
      } else if (tap === "Recommend") {
        recJobs();
      } else {
        invitedJobs();
      }
    } else {
      searchJobs(value);
    }
  }
  console.log("====================================");
  console.log(selectedJob);
  console.log("====================================");
  function searchJobs(searchTerm) {
    const encodedSearchTerm = encodeURIComponent(searchTerm);

    axios
      .get(
        `http://localhost:5017/api/Job/SearchForJobs?name=${encodedSearchTerm}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        if (tap === "Jobs") {
          setJobs(res.data);
        } else if (tap === "Recommend") {
          setRecJobs(res.data);
        } else {
          setInvJobs(res.data);
        }
      })
      .catch((err) => {
        getJobs();

        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }
  async function RecJobs() {
    setLoading(true);
    axios
      .get(`http://localhost:5017/api/Recommender/jobs-for-user`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);
        const sortedProjects = res.data.sort((a, b) => a.id - b.id);
        setRecJobs(sortedProjects);
      })
      .catch((res) => {
        console.log(res);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  async function getJobs() {
    //  setLoading(true);
    axios
      .get(`http://localhost:5017/api/Job/GetAllJobs`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);
        const sortedProjects = res.data.sort((a, b) => a.id - b.id);
        setJobs(sortedProjects);
       console.log('====================================');
       console.log(res.data);
       console.log('====================================');
      })
      .catch((res) => {
        console.log(res);
    
      }
    )
    .finally(() => {
      setLoading(false);
    });

  }
  async function invitedJobs() {
    setLoading(true);
    axios
      .get(`http://localhost:5017/api/Job/GetInvitedJobs`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);
        const sortedProjects = res.data.sort((a, b) => a.id - b.id);
        setInvJobs(sortedProjects);
        console.log(res.data);
      })
      .catch((res) => {
        console.log(res);
      })
        .finally(() => {
      setLoading(false);
    });
  }
  console.log(selectedJob);
  console.log("selectedJob");

  async function similarJobs(jobId) {
    console.log(jobId);
    setLoading(true);
    axios
      .post(
        `http://localhost:5017/api/Recommender/similar-jobs`,
        {
          jobId: jobId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        setToken(token);

        setSimilarJobs(res.data);
        console.log(res.data);
      })
      .catch((error) => {
        if (error.response) {
          // Server responded with a status other than 2xx
          console.error("Error status:", error.response.status);
          console.error("Error data:", error.response.data);
        } else if (error.request) {
          // Request was made but no response received
          console.error("No response:", error.request);
        } else {
          // Something else happened setting up the request
          console.error("Axios error:", error.message);
        }
      })  .finally(() => {
      setLoading(false);
    });
    
  }
  async function apply(jobId) {
    console.log(jobId);

    axios
      .post(
        `http://localhost:5017/api/Job/ApplyJob`,
        {
          jobId: jobId,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setToken(token);
        checkApply(jobId);
      })
      .catch((err) => {
        if (err.response && err.response.status === 400) {
          // Show the error message returned from backend
          checkApply(jobId);
        } else {
          // Handle other unexpected errors
          alert("❌ Something went wrong. Please try again later.");
          console.error(err);
          checkApply(jobId);
        }
      });
  }
  async function checkApply(jobId) {
    console.log(jobId);

    axios
      .post(
        `http://localhost:5017/api/Job/CheckAppliedJob`,
        {
          jobId: jobId,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setToken(token);
        setCheck(res.data);
        console.log('===========tttttttttttttttttt=========================');
        console.log(res.data);
        console.log('====================================');
      })
      .catch((err) => {
        if (err.response && err.response.status === 400) {
          // Show the error message returned from backend
          alert(`⚠️ ${err.response.data}`);
        } else {
          // Handle other unexpected errors
          alert("❌ Something went wrong. Please try again later.");
          console.error(err);
        }
      });
  }
  useEffect(() => {
    getJobs();
  }, []);

    if (loading) return   <div className="flex justify-center items-center h-32">
        <i className="fas fa-spinner fa-spin text-cyan-400 text-2xl"></i>
      </div>;
  return (
    <>
      <Profile_nav />
      <div className="text-center">
        {" "}
        <input
          className="w-4/5 rounded-full mb-4 border-[#93cee0] shadow-sm shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
          placeholder="Search Jobs"
          type="search"
          name=""
          id=""
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      <div className={styles.taps}>
        <button
          className={`${styles.tapSection} ${
            tap === "Jobs" ? styles.Clicked : styles.notClicked
          }`}
          onClick={() => {
            setTap("Jobs"), getJobs();
          }}
        >
          JOBS
        </button>
        <button
          className={`${styles.tapSection} ${
            tap === "Recommend" ? styles.Clicked : styles.notClicked
          }`}
          onClick={() => {
            setTap("Recommend"), RecJobs();
          }}
        >
          RECOMMENDATION
        </button>
        <button
          className={`${styles.tapSection} ${
            tap === "Invite" ? styles.Clicked : styles.notClicked
          }`}
          onClick={() => {
            setTap("Invite"), invitedJobs();
          }}
        >
          INVITED JOBS
        </button>
      </div>
      {tap === "Jobs" ? (
        jobs.length > 0 ? (
          [...Array(Math.ceil(jobs.length / 3))].map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-3  px-5 py-5 my-4 place-content-center "
            >
              {jobs.slice(rowIndex * 3, rowIndex * 3 + 3).map((ob, index) => (
                <div
                  key={index}
                  className="w-11/12 mx-auto  p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
                >
                  <div className="flex justify-between">
                    <h5 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                      {ob?.jobTitle}
                    </h5>
                    {ob.isCompleted ? (
                      <span class="bg-red-100 text-red-800 text-xs font-medium pt-2 px-2.5 py-0.5 rounded-sm dark:bg-red-900 dark:text-red-300">
                        Completed
                      </span>
                    ) : (
                      ""
                    )}
                  </div>

                  <h4 className="mb-2 text-2xl tracking-tight text-gray-900 dark:text-white">
                    {/* <span className="font-semibold">Role:</span>{" "} */}
                    <span className="font-medium">{ob?.role}</span>
                  </h4>
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 break-words overflow-hidden">
                    {ob?.jobDescription}
                  </p>

                  <Button
                    onClick={() => {
                      setOpenModal(true),
                        setSelectedJob(ob),
                        similarJobs(ob?.id);
                      checkApply(ob?.id);
                    }}
                    pill
                    className={`place-self-end items-center mx-2 ${styles.profile_Button}`}
                  >
                    Read more
                    <i className="fa-solid fa-arrow-right m-1"></i>
                  </Button>
                </div>
              ))}
            </div>
          ))
        ) : (
          <p className="text-center  py-56">No jobs yet</p>
        )
      ) : (
        <p className="text-center "></p>
      )}
      {tap === "Recommend" ? (
        recJobs.length > 0 ? (
          [...Array(Math.ceil(recJobs.length / 3))].map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-3  px-5 py-5 my-4 place-content-center "
            >
              {recJobs
                .slice(rowIndex * 3, rowIndex * 3 + 3)
                .map((ob, index) => (
                  <div
                    key={index}
                    className="w-11/12 mx-auto  p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
                  >
                    <h5 className="mb-2 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                      {ob?.jobTitle}
                    </h5>
                    <h4 className="mb-2 text-2xl tracking-tight text-gray-900 dark:text-white">
                      {/* <span className="font-semibold">Role:</span>{" "} */}
                      <span className="font-medium">{ob?.role}</span>
                    </h4>
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 break-words overflow-hidden">
                      {ob?.jobDescription}
                    </p>

                    <Button
                      onClick={() => {
                        setOpenModal(true),
                          setSelectedJob(ob),
                          similarJobs(ob?.id);
                        checkApply(ob?.id);
                      }}
                      pill
                      className={`place-self-end items-center mx-2 ${styles.profile_Button}`}
                    >
                      Read more
                      <i className="fa-solid fa-arrow-right m-1"></i>
                    </Button>
                  </div>
                ))}
            </div>
          ))
        ) : (
          <p className="text-center py-56">No jobs match your jobRole</p>
        )
      ) : (
        <p className="text-center  "></p>
      )}
      {tap === "Invite" ? (
        invjobs.length > 0 ? (
          [...Array(Math.ceil(invjobs.length / 3))].map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-3  px-5 py-5 my-4 place-content-center "
            >
              {invjobs
                .slice(rowIndex * 3, rowIndex * 3 + 3)
                .map((ob, index) => (
                  <div
                    key={index}
                    className="w-11/12 mx-auto  p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
                  >
                    <h5 className="mb-2 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                      {ob?.jobTitle}
                    </h5>
                    <h4 className="mb-2 text-2xl tracking-tight text-gray-900 dark:text-white">
                      {/* <span className="font-semibold">Role:</span>{" "} */}
                      <span className="font-medium">{ob?.role}</span>
                    </h4>
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 break-words overflow-hidden">
                      {ob?.jobDescription}
                    </p>

                    <Button
                      onClick={() => {
                        setOpenModal(true),
                          setSelectedJob(ob),
                          similarJobs(ob?.id);
                        checkApply(ob?.id);
                      }}
                      pill
                      className={`place-self-end items-center mx-2 ${styles.profile_Button}`}
                    >
                      Read more
                      <i className="fa-solid fa-arrow-right m-1"></i>
                    </Button>
                  </div>
                ))}
            </div>
          ))
        ) : (
          <p className="text-center  py-56">No jobs Invitations</p>
        )
      ) : (
        <p className="text-center  "></p>
      )}
      {openModal && selectedJob && (
        <div className="fixed inset-0 w-full z-50 bg-black bg-opacity-50 flex justify-center items-center ">
          <div className="bg-white rounded-lg p-6 max-w-7xl max-h-screen w-full relative  overflow-y-auto">
            <button
              onClick={() => {
                setOpenModal(false), setSimilarJobs("");
              }}
              className="absolute  top-0 right-2 text-2xl text-gray-500 hover:text-gray-800"
            >
              x
            </button>

            <div className=" flex items-center m-0 justify-between">
              <div className=" flex items-center m-0 ">
                {" "}
                <div>
                  {selectedJob?.image ? (
                    <img
                      src={selectedJob.image}
                      alt="profilePic"
                      className="rounded-full mr-2  w-14 h-14 "
                    />
                  ) : (
                    <img
                      src={profile}
                      alt="profilePic"
                      className="rounded-full mr-2  w-14 h-14"
                    />
                  )}
                </div>
                <div className="">
                  <span className=" text-gray-700  flex items-center text-xl">
                    <strong>{selectedJob.fullName} </strong>
                    <p className="text-gray-500 ml-2">
                      {selectedJob.rating}
                    </p>{" "}
                    <FaStar className="text-yellow-400 text-sm" />
                  </span>
                  <p className="text-gray-600 text-sm">
                    <span className="">{selectedJob.jobRole}</span>
                  </p>
                </div>
              </div>
              <p className="self-end text-gray-600">{selectedJob.startDate}</p>
            </div>

            <div className="flex justify-between">
              {" "}
              <h2 className="text-xl font-bold mb-2">{selectedJob.jobTitle}</h2>
            </div>
            <p className="mb-2">
              <strong>Role:</strong> {selectedJob.role}
            </p>

            <p className="mb-4">{selectedJob.jobDescription}</p>
            <div>
              <h3 className="font-semibold mb-1">Skills:</h3>
              <ul className="flex flex-wrap gap-2">
                {selectedJob.skills?.map((skill, i) => (
                  <li
                    key={i}
                    className=" bg-[#93cee0] px-2 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            {selectedJob.isCompleted ? (
              <Button
                onClick={() => {
                  apply(selectedJob.id);
                }}
                disabled="true"
                pill
                className={`place-self-end items-center mx-2 ${styles.profile_Button}`}
              >
                Completed
              </Button>
            ) : (
              <Button
                onClick={() => {
                  apply(selectedJob.id);
                }}
                disabled={check ? true : false}
                pill
                className={`place-self-end items-center mx-2 ${styles.profile_Button}`}
              >
                Apply
              </Button>
            )}

            <div>
              <p className="mb-2">
                <strong>Similar Jobs</strong>
              </p>

              {similarjobs.length > 0 ? (
                <div className="px-5 max-h-[300px] overflow-y-auto">
                  {[...Array(Math.ceil(similarjobs.length / 3))].map(
                    (_, rowIndex) => (
                      <div
                        key={rowIndex}
                        className="grid grid-cols-3 place-content-center gap-4 mb-4"
                      >
                        {similarjobs
                          .slice(rowIndex * 3, rowIndex * 3 + 3)
                          .map((ob, index) => (
                            <div
                              key={index}
                              className="w-11/12 mx-auto p-6  bg-white border border-gray-200 rounded-lg shadow-sm shadow-gray-400 dark:bg-gray-800 dark:border-gray-700"
                            >
                              <h5 className="mb-2 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                                {ob?.jobTitle}
                              </h5>
                              <h4 className="mb-2 text-2xl tracking-tight text-gray-900 dark:text-white">
                                <span className="font-medium">
                                  {ob?.jobRole}
                                </span>
                              </h4>

                              <Button
                                onClick={() => {
                                  setOpenModal(true);
                                  setSelectedJob(ob);
                                  if (ob?.id) {
                                    similarJobs(ob.id);
                                  } else {
                                    console.error(
                                      "Job ID is invalid or missing."
                                    );
                                  }
                                  checkApply(ob.id);
                                }}
                                pill
                                className={`place-self-end items-center mx-2 ${styles.profile_Button}`}
                              >
                                Read more
                                <i className="fa-solid fa-arrow-right m-1"></i>
                              </Button>
                            </div>
                          ))}
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="text-center py-56">No jobs yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
