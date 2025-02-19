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
  const [obj, setObj] = useState("");
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [openModal, setOpenModal] = useState(false);
  const location = useLocation();
  const [formDataa, setFormDataa] = useState({
    name: "",
    type: "",
    description: "",
    createdBy: "",
  });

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
    form.append("CreatedBy", formDataa.createdBy);
    axios
      .post("http://localhost:5017/api/Project/CreateProject", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res.data);
        setToken(token);
        setObj(res.data);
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
        `http://localhost:5017/api/Project/GetProjects
`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setToken(token);
          setObj(res.data);
      })
      .catch((res) => {
        console.log(res);
      });
  }
  getProjects();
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
                  <div className=" grid grid-cols-2 ">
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

                    <div className="mb-2  col-span-1 px-2 mt-0">
                      <div>
                        <Label htmlFor="projectCreatedBy" value="Created By" />
                        <input
                          value={formDataa.createdBy}
                          name="createdBy"
                          type="text"
                          placeholder="Enter project created by"
                          className="rounded-full w-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                          onChange={handleChange}
                        />
                      </div>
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
                <Card key={index} className="h-48 w-11/12 mx-auto col-span-1 my-2">
                  <div className="flex h-full relative">
                    <div className="bg-slate-500 w-5 rounded-full h-full  mr-3"></div>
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
                    <i className="fa-solid fa-ellipsis absolute top-1 right-2 place-self-stretch"></i>
                  </div>
                </Card>
              ))
            ) : (
              <span className="text-center w-full col-span-3 font-semibold">
                Create your first project
              </span>
            )}
          </div>
        </div>
      </section>{" "}
    </>
  );
}
