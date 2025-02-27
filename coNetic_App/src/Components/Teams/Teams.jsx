import React, { useContext, useEffect, useState } from "react";
import BoardNav from "../BoardNav/BoardNav";
import { Button, Label, Modal } from "flowbite-react";
import styles from "../../CSS/Profile.module.scss";
import { useParams } from "react-router-dom";
import { usercontext } from "../UserContext/UserContext";
import axios from "axios";
import { Card, Dropdown } from "flowbite-react";
import profile from "../../Images/download.jpg";

export default function Teams() {
  const { projectId } = useParams();
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [obj, setObj] = useState("");
  const [members, setMembers] = useState("");
  console.log(obj);
  const createdBy = localStorage.getItem("createdBy");
  const name = localStorage.getItem("name");

  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);

  const [formDataa, setFormDataa] = useState({
    name: "",
    projectId: projectId,
  });
  function handleChange(e) {
    setFormDataa({ ...formDataa, [e.target.name]: e.target.value });
  }
  const [selectedProject, setSelectedProject] = useState({
    id: "",
    name: "",
    chatId: "",
  });
  function handleEditClick(project) {
    selectedProject.id = project ? project.id : null;
    selectedProject.name = project ? project.name : "";
    selectedProject.chatId = project ? project.chatId : "";

    setOpenModal1(true); // Open the modal
  }
  function createTeam(formDataa) {
    const form = {
      projectId: formDataa.projectId,
      name: formDataa.name,
    };

    axios
      .post("http://localhost:5017/api/Teams/CreateTeam", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setToken(token);
        setObj(res.data);
        console.log(obj);

        setOpenModal(false);
        getTeams(projectId);
      })
      .catch((err) => {
        console.error("Error", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  async function getTeams(projectId) {
    axios
      .get(`http://localhost:5017/api/Teams/GetTeams?ProjectId=${projectId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setToken(token);

        setObj(res.data);
        console.log("====================================");
        console.log(res.data);
        console.log("====================================");
      })
      .catch((err) => {
        console.error("Error", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function deleteTeam(namee) {
    console.log(namee);

    axios
      .delete(`http://localhost:5017/api/Teams/DeleteTeam`, {
        data: {
          name: namee,
          projectId: formDataa.projectId,
        },
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setObj((obj) => obj?.filter((p) => p.name !== namee));
        getTeams(projectId);
      })
      .catch((err) => {
        console.error("Error", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function editTeam(updatedData) {
    console.log(updatedData);
    
    axios
      .put("http://localhost:5017/api/Teams/EditTeam",{
        
  "teamId": updatedData.id,
  "newName": updatedData.name,
  "projectId": projectId

      }, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setObj((ob) => ob.map((p) => (p.name === updatedData.name ? res.data : p)));

        setOpenModal1(false);
        getProjects();
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  async function getMembers(projectId,teamId) {
    axios
      .get(
        `http://localhost:5017/api/Teams/GetMembers?teamId=${teamId}&projectId=${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        setToken(token);

        setMembers(res.data);
        console.log("=============members=======================");
        console.log(res.data);
        console.log("====================================");
      })
      .catch((err) => {
        console.error("Error", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  useEffect(() => {
    getTeams(projectId);
  }, []);
  return (
    <>
      <BoardNav />
      <div className="p-4 flex justify-self-end pr-10 items-center ">
        <Button
          onClick={() => setOpenModal(true)}
          pill
          className={`place-self-center items-center mx-2 ${styles.profile_Button}`}
        >
          New Team <i class="fa-solid fa-plus pl-2 self-center"></i>
        </Button>
        <Modal show={openModal} onClose={() => setOpenModal(false)}>
          <Modal.Header />
          <Modal.Body>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                createTeam(formDataa);
              }}
            >
              <div className=" grid grid-cols-1 ">
                <div className="mb-2  col-span-1 px-2">
                  <div>
                    <Label htmlFor="project_name" value="Project Name" />
                  </div>
                  <input
                    name="name"
                    type="text"
                    value={formDataa.name}
                    placeholder="Enter project name"
                    className="rounded-full w-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                    required
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className=" place-self-end">
                <Button
                  type="submit"
                  className={`place-self-center rounded-full w-38 mx-2 ${styles.profile_Button}`}
                >
                  Create Project
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>
      </div>
      <div className="grid grid-cols-3 px-5 py-3 place-content-center">
        {obj.length > 0 ? (
          obj.map((ob, index) => (
            <Card
              key={index}
              className={`h-56 w-11/12 mx-auto col-span-1 my-2  py-6`}
            >
              <div className="flex h-full relative">
                <div
                  className={` w-5 rounded-full h-full  mr-3 ${
                    index % 2 == 0 ? "bg-[#93cee0]" : "bg-slate-400"
                  } `}
                ></div>
                <div className="mr-6 ">
                  <h3 className="w-fit py-1">{ob.name}</h3>
                </div>
                <i
                onClick={()=>{setOpenModal2(true),
                    getMembers(projectId,ob.id)}}
                 class="fa-solid fa-plus pl-2 self-center cursor-pointer"></i>
                <Dropdown
                  label=""
                  dismissOnClick={false}
                  renderTrigger={() => (
                    <i className="fa-solid fa-ellipsis absolute top-1 right-3 place-self-stretch cursor-pointer"></i>
                  )}
                >
                  <Dropdown.Item onClick={() => handleEditClick(ob)}>
                    Edit
                  </Dropdown.Item>
                  {createdBy == name ? (
                    <Dropdown.Item onClick={() => deleteTeam(ob.name)}>
                      Delete
                    </Dropdown.Item>
                  ) : (
                    <Dropdown.Item
                      onClick={() => leaveProject(ob.id)}
                    ></Dropdown.Item>
                  )}
                </Dropdown>
              </div>
              {/* <Button
                onClick={() => goBoard(ob.id, ob.name)}
                className={`place-self-center ${styles.profile_Button}`}
              >
                Go to Board
              </Button> */}
            </Card>
          ))
        ) : (
          <span className="text-center w-full col-span-3 font-semibold">
            Create Teams
          </span>
        )}
      </div>
      <Modal show={openModal1} onClose={() => setOpenModal1(false)}>
        <Modal.Header />
        <Modal.Body>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              editTeam(selectedProject);
            }}
          >
            <div className=" grid grid-cols-1 ">
              <div className="mb-2  col-span-1 px-2">
                <div>
                  <Label htmlFor="project_name" value="Project Name" />
                </div>
                <input
                  name="name"
                  type="text"
                  value={selectedProject?.name || ""}
                  placeholder="Enter project name"
                  className="rounded-full w-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                  required
                  onChange={(e) =>
                    setSelectedProject({
                      ...selectedProject,
                      name: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className=" place-self-end">
              <Button
                type="submit"
                className={`place-self-center rounded-full w-38 mx-2 ${styles.profile_Button}`}
              >
                Edit Team Name
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
      <Modal show={openModal2} onClose={() => setOpenModal2(false)}>
        <Modal.Header />
        <Modal.Body>
        {members?.length>0?(members?.map((member) => (
           <div key={member.id} className="flex items-center justify-between p-4 bg-gray-100 rounded-lg shadow-sm">
             <div className="flex items-center space-x-4">
               <img
                 className="w-12 h-12 rounded-full border border-gray-300 cursor-pointer"
                 src={member.image||profile}
                 alt={member.fullName}
                 onClick={() => navigate(`/profile/${member.id}`)}
               />
               <p className="text-lg font-medium text-gray-800">{member.fullName}</p>
             </div>
       
             {/* 🚀 Only show remove button if the logged-in user is the project owner and the member is NOT themselves */}
             {/* {user?.fullName?.trim().toLowerCase() === projectOwner?.trim().toLowerCase() &&
               user?.id !== member.id && ( // ✅ Prevent self-removal
                 <CiCircleRemove
                   className="text-2xl text-red-500 cursor-pointer hover:text-red-700"
                   onClick={() => handleRemoveClick(member.id)}
                 />
             )} */}
           </div>
         ))):(<div></div>)}
        </Modal.Body>
      </Modal>
    </>
  );
}
