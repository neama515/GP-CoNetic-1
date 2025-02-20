import React, { useContext, useEffect } from "react";
import { usercontext } from "../../Components/UserContext/UserContext";
import axios from "axios";
import { Button } from "flowbite-react";
import styles from "../../CSS/Profile.module.scss";
import SideBar from "../../Components/SideBar/SideBar";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { useLocation } from "react-router-dom";
import { Card, Dropdown } from "flowbite-react";
import { Checkbox, Label, Modal, TextInput } from "flowbite-react";
import { useRef, useState } from "react";
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState({
    id: "",
    name: "",
    type: "",
    description: "",
  });

  const [obj, setObj] = useState("");
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  const location = useLocation();
  const [formDataa, setFormDataa] = useState({
    name: "",
    type: "",
    description: "",
    createdBy: "",
    id: "",
  });
  function handleEditClick(project) {
    selectedProject.id = project ? project.id : null;
    selectedProject.description = project ? project.description : "";
    selectedProject.createdBy = project ? project.createdBy : "";
    selectedProject.name = project ? project.name : "";
    selectedProject.type = project ? project.type : "";
    console.log("===========selected=========================");
    console.log(selectedProject);
    console.log("====================================");
    setOpenModal1(true); // Open the modal
  }
  function handleChange(e) {
    setFormDataa({ ...formDataa, [e.target.name]: e.target.value });
  }
  function createProject(formDataa) {
    if (!formDataa || !formDataa.name) {
      console.error("formData is undefined or missing required fields");
      return;
    }
    const form = new FormData(); // Use FormData correctly
    form.append("Name", formDataa.name);
    form.append("Type", formDataa.type);
    form.append("Description", formDataa.description);

    axios
      .post("http://localhost:5017/api/Project/CreateProject?sort=asc", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);
        setObj((form) => [...form, res.data]);
        getProjects();
      })
      .catch((err) => {
        if (err.response) {
          console.error("Response Data:", err.response.data);
        }
      });
    setOpenModal(false);
  }
  async function getProjects() {
    axios
      .get(
        `http://localhost:5017/api/Project/GetProjects?sort=asc
`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setToken(token);

        const sortedProjects = res.data.sort((a, b) => a.id - b.id);

        setObj(sortedProjects);
      })
      .catch((res) => {
        console.log(res);
      });
  }

  function deleteProject(projectId) {
    axios
      .delete(
        `http://localhost:5017/api/Project/DeleteProject?Id=${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        setObj((obj) => obj.filter((p) => p.id !== projectId));
      })
      .catch((err) => {
        console.error("Error deleting project:", err.response?.data || err);
      });
  }
  function updateProject(updatedData) {
    updatedData.id = selectedProject.id;
    updatedData.createdBy = selectedProject.createdBy;
    console.log("=========updatedddd===========================");
    console.log(updatedData);
    console.log("====================================");
    const form = new FormData(); // Use FormData correctly
    form.append("Name", updatedData.name);
    form.append("Type", updatedData.type);
    form.append("Description", updatedData.description);
    form.append("Id", updatedData.id);
    axios
      .put("http://localhost:5017/api/Project/EditProject", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setObj((ob) => ob.map((p) => (p.id === updatedData.id ? res.data : p)));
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

  useEffect(() => {
    getProjects();
  }, []);

  return (
    <>
      <Profile_nav location={location} />
      <section className="p-5 text-center">
        <input
          className="w-4/5 rounded-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
          placeholder="Search Projects"
          type="search"
          name=""
          id=""
        />
        <div
          href="#"
          className="w-[99%] mx-auto mt-4 h-auto shadow-[#93cee0] shadow-sm border rounded-md px-2 py-4 border-[#93cee0]"
        >
          <div className="flex justify-self-end pr-10 items-center ">
            <Button
              onClick={() => setOpenModal(true)}
              pill
              className={`place-self-center items-center mx-2 ${styles.profile_Button}`}
            >
              New Project <i class="fa-solid fa-plus pl-2 self-center"></i>
            </Button>
            <Modal show={openModal} onClose={() => setOpenModal(false)}>
              <Modal.Header />
              <Modal.Body>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    createProject(formDataa);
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
                  <div className="mb-2  col-span-1 px-2 mt-0">
                    <div className=" col-span-1  mt-0">
                      <div>
                        <Label htmlFor="projectType" value="Project Type" />
                        <input
                          value={formDataa.type}
                          name="type"
                          type="text"
                          placeholder="Enter project type"
                          className="rounded-full w-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="Info" value="Information about project" />
                      <input
                        value={formDataa.description}
                        name="description"
                        placeholder="Enter Information about project"
                        type="text"
                        required
                        className="rounded-full w-full  border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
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
            <Button
              pill
              className={`place-self-center w-32 mx-2 ${styles.profile_Button}`}
            >
              <a href="/ProfileEdit">Join Team</a>
            </Button>
          </div>
          <div className="grid grid-cols-3 px-5 py-3 place-content-center">
            {obj.length > 0 ? (
              obj.map((ob, index) => (
                <Card
                  key={index}
                  className={`h-48 w-11/12 mx-auto col-span-1 my-2`}
                >
                  <div className="flex h-full relative">
                    <div
                      className={` w-5 rounded-full h-full  mr-3 ${
                        index % 2 == 0 ? "bg-[#93cee0]" : "bg-slate-400"
                      } `}
                    ></div>
                    <div className="mr-6 ">
                      <h3 className="w-fit py-1">{ob.name}</h3>
                      <p className="w-fit py-1">{ob.type}</p>
                      <p className="w-fit py-1 text-gray-500">
                        {ob.description}
                      </p>
                      <span className="w-fit py-1 text-gray-500">
                        Created By {ob.createdBy}
                      </span>
                    </div>
                    <Dropdown
                      label=""
                      dismissOnClick={false}
                      renderTrigger={() => (
                        <i className="fa-solid fa-ellipsis absolute top-1 right-3 place-self-stretch"></i>
                      )}
                    >
                      <Dropdown.Item onClick={() => handleEditClick(ob)}>
                        Edit
                      </Dropdown.Item>

                      <Dropdown.Item onClick={() => deleteProject(ob.id)}>
                        Delete
                      </Dropdown.Item>
                    </Dropdown>
                  </div>
                </Card>
              ))
            ) : (
              <span className="text-center w-full col-span-3 font-semibold">
                Create your first project
              </span>
            )}
          </div>
          <Modal show={openModal1} onClose={() => setOpenModal1(false)}>
            <Modal.Header />
            <Modal.Body>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateProject(selectedProject);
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
                <div className="mb-2  col-span-1 px-2 mt-0">
                  <div className=" col-span-1  mt-0">
                    <div>
                      <Label htmlFor="projectType" value="Project Type" />
                      <input
                        value={selectedProject?.type || ""}
                        name="type"
                        type="text"
                        required
                        placeholder="Enter project type"
                        className="rounded-full w-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                        onChange={(e) =>
                          setSelectedProject({
                            ...selectedProject,
                            type: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="Info" value="Information about project" />
                    <input
                      value={selectedProject?.description || ""}
                      name="description"
                      placeholder="Enter Information about project"
                      type="text"
                      required
                      className="rounded-full w-full  border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                      onChange={(e) =>
                        setSelectedProject({
                          ...selectedProject,
                          description: e.target.value,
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
                    Edit Project
                  </Button>
                </div>
              </form>
            </Modal.Body>
          </Modal>
        </div>
      </section>{" "}
    </>
  );
}
