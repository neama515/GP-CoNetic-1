import React, { useContext, useEffect, useState } from "react";
import BoardNav from "../../Components/BoardNav/BoardNav";
import { Button } from "flowbite-react";
import { FaFile, FaFolder } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { useParams } from "react-router-dom";
import axios from "axios";
import { usercontext } from "../../Components/UserContext/UserContext";
import profile from "../../Images/download.jpg";
export default function Files() {
  const { projectId } = useParams();
  const [flag, setFlag] = useState(false);
  const [flag1, setFlag1] = useState(false);
  const [Pdf, setPdf] = useState(null);

  const handleClick = (index) => {
    setFlags((prevFlags) => {
      const newFlags = [...prevFlags]; // ✅ Ensure React detects change
      newFlags[index] = !newFlags[index]; // Toggle the flag at index
      return newFlags;
    });
  };
  const handleClickFile = (index) => {
    setFlags1((prevFlags) => {
      const newFlags = [...prevFlags]; // ✅ Ensure React detects change
      newFlags[index] = !newFlags[index]; // Toggle the flag at index
      return newFlags;
    });
  };
  const [obj, setObj] = useState("");
  const [flags, setFlags] = useState(
    new Array(obj?.folders?.length).fill(false)
  );
  const [flags1, setFlags1] = useState(
    new Array(obj?.files?.length).fill(false)
  );

  const [obj1, setObj1] = useState("");
  let { setToken } = useContext(usercontext);

  let token = localStorage.getItem("token");
  const [formDataa, setFormDataa] = useState({
    projectId: projectId,
    folderName: "",
    newFolderName: "",
    parentFolderId: "",
    prevParentFolderId: "" || "",
    newFileName: "",
    oldFileName: "",
    parentHistory: [],
  });

  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]); // Store the selected file in state
  };

  function handleChange(e) {
    setFormDataa({ ...formDataa, [e.target.name]: e.target.value });
  }

  function createFile(formDataa) {
    const form = {
      projectId: formDataa.projectId,
      folderName: formDataa.folderName,
      parentFolderId: formDataa.parentFolderId || null, // Ensure null is properly handled
    };

    axios
      .post("http://localhost:5017/api/Files/create-folder", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setToken(token);
        setObj(res.data);
        setFlag(false);
        listContents(projectId, formDataa.parentFolderId);
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }

  function uploadFile(file) {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const form = new FormData();
    form.append("file", file); // Append file to FormData
    form.append("ProjectId", projectId); // Append file to FormData
    form.append("parentFolderId", formDataa.parentFolderId); // Append file to FormData

    axios
      .post("http://localhost:5017/api/Files/UploadFileForProject", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        setToken(token);
        setObj(res.data);

        setFlag1(false);
        listContents(projectId, formDataa.parentFolderId);
      })
      .catch((err) => {
        alert(err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }

  async function listContents(projectId, objid) {
    axios
      .get(
        `http://localhost:5017/api/Files/list-contents?FolderId=${objid}&ProjectId=${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        setToken(token);

        setObj(res.data);
        console.log("====================================");
        console.log(res.data);
        console.log("====================================");
      })
      .catch((err) => {
        console.error("Error:", err.response?.data || err);
      });
  }

  function deleteFolder(namee) {
    console.log("====================================");
    console.log(namee);
    console.log("====================================");
    console.log("====================================");
    console.log(formDataa);
    console.log("====================================");
    axios
      .delete(`http://localhost:5017/api/Files/delete-folder`, {
        data: {
          projectId: formDataa.projectId,
          folderName: namee,
          parentFolderId: formDataa.parentFolderId || null, // Ensure null is properly handled
        },
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setObj((obj) => obj.folders.filter((p) => p.name !== namee));
        listContents(projectId, formDataa.parentFolderId);
      })
      .catch((err) => {
        console.error("Error deleting project:", err.response?.data || err);
      });
  }
  function deleteFile(namee) {
    console.log("====================================");
    console.log(namee);
    console.log("====================================");
    axios
      .delete(`http://localhost:5017/api/Files/delete-file`, {
        data: {
          projectId: formDataa.projectId,
          fileName: namee,
          parentFolderId: formDataa.parentFolderId || null, // Ensure null is properly handled
        },
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setObj((obj) => obj.files.filter((p) => p.name !== namee));
        listContents(projectId, formDataa.parentFolderId);
      })
      .catch((err) => {
        console.error("Error deleting project:", err.response?.data || err);
      });
  }
  function renameFile(formDataa, namee, index) {
    const form = {
      projectId: formDataa.projectId,
      oldFileName: namee,
      newFileName: formDataa.newFileName,
      parentFolderId: formDataa.parentFolderId || null, // Ensure null is properly handled
    };
    console.log("=ffffffffff===================================");
    console.log(form);
    console.log("====================================");
    axios
      .post("http://localhost:5017/api/Files/RenameFile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setToken(token);
        setObj(res.data);
        handleClickFile(index);
        listContents(projectId, formDataa.parentFolderId);
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function renameFolder(formDataa, namee, index) {
    console.log("=========ddddddddd===========================");
    console.log(formDataa);
    console.log("====================================");
    const form = {
      projectId: formDataa.projectId,
      oldFolderName: namee,
      newFolderName: formDataa.newFolderName || null,
      parentFolderId: null, // Ensure null is properly handled
    };
    console.log("=ffffffffff===================================");
    console.log(form);
    console.log("====================================");
    axios
      .post("http://localhost:5017/api/Files/RenameFolder", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setToken(token);
        setObj(res.data);
        handleClick(index);
        listContents(projectId, formDataa.parentFolderId);
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  useEffect(() => {
    listContents(projectId, formDataa.parentFolderId);
  }, []);

  return (
    <>
      <BoardNav />
      <div className="p-2 flex ">
        <ul className="flex items-center text-base">
          <li
            onClick={() => {
              formDataa.parentFolderId =
                formDataa.parentHistory[formDataa.parentHistory.length - 1];

              const lastParent = formDataa.parentHistory.pop();
              formDataa.prevParentFolderId =
                formDataa.parentHistory[formDataa.parentHistory.length - 1];
              if (lastParent || lastParent == "") {
                listContents(projectId, lastParent);
              }
            }}
            className="border-[#93cee0] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md focus:outline-none rounded-md p-[5px] cursor-pointer bg-white text-black flex items-center mx-1"
          >
            <i className="fa-solid fa-reply self-center mx-1"></i>
          </li>

          <li
            className=" border-[#93cee0] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md p-[2px] text-black flex items-center mx-1"
            onClick={() => setFlag(true)}
          >
            New Folder <i className="fa-solid fa-plus mx-1 self-center"></i>
          </li>
          {flag ? (
            <li className="flex items-start  bg-white rounded-md text-black p-0  w-48  ">
              {" "}
              <input
                name="folderName"
                type="text"
                placeholder="Folder Name"
                className="border-0 !border-[#93cee0] m-0 h-[30px]  bg-white rounded-md text-black   shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-lg  focus:outline-none "
                required
                value={formDataa.folderName}
                onChange={handleChange}
              />
              <li
                onClick={() => {
                  createFile(formDataa);
                }}
                className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
              >
                Create
              </li>
            </li>
          ) : (
            <li></li>
          )}
          <li
            onClick={() => setFlag1(true)}
            className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
          >
            Upload <i class="fa-solid fa-upload self-center mx-1"></i>
          </li>
          {flag1 ? (
            <li className="flex items-center  bg-white rounded-md text-black p-0 h-[38px]   ">
              <input
                name="file"
                type="file"
                className="m-0  h-full  shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md flex items-start"
                required
                onChange={handleFileChange}
              />
              <li
                onClick={() => {
                  uploadFile(file);
                }}
                className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
              >
                Submit
              </li>
            </li>
          ) : (
            <li></li>
          )}
        </ul>
      </div>
      <div className="px-4 py-1">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow-lg text-center">
          <thead className="bg-gray-400 text-white text-center">
            <tr>
              <th className="px-4 py-2 text-center w-[10%] ">Type</th>
              <th className="px-4 py-2 text-left w-[50%]">Name</th>
              <th className="px-4 py-2 text-center w-[25%]">Modified</th>
              <th className="px-4 py-2 text-center w-[15%] ">Modified By</th>
            </tr>
          </thead>
          <tbody>
            {obj?.folders?.length > 0 ? (
              (obj?.folders).map((ob, index) => (
                <tr
                  key={index}
                  className="border-t border-gray-300 hover:bg-gray-100 group text-center w-full"
                >
                  <td className="px-4 py-2 flex items-center justify-center">
                    <div>
                      {" "}
                      <FaFolder className="text-yellow-300 text-lg" />
                    </div>
                  </td>
                  <td className="px-4 py-2 text-left">
                    <div className="flex justify-between">
                      {flags[index] ? (
                        <div className="flex w-[90%]">
                          <input
                            name="newFolderName"
                            type="text"
                            placeholder="New Folder Name"
                            className="border-0 !border-[#93cee0] m-0 h-[30px] w-[50%]  bg-white rounded-md text-black   shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-lg  focus:outline-none "
                            required
                            value={formDataa.newFolderName}
                            onChange={handleChange}
                          />
                          <li
                            onClick={() => {
                              renameFolder(formDataa, ob?.name, index),
                                setFormDataa((prev) => ({
                                  ...prev,
                                  parentHistory: [
                                    ...prev.parentHistory,
                                    prev.parentFolderId,
                                  ],
                                  prevParentFolderId: ob?.parentFolderId,
                                  parentFolderId: ob?.id,
                                }));
                            }}
                            className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
                          >
                            Rename
                          </li>
                          <li
                            onClick={() => {
                              handleClick(index);
                            }}
                            className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
                          >
                            Cancel
                          </li>
                        </div>
                      ) : (
                        <div
                          onClick={() => {
                            listContents(projectId, ob?.id);
                            setFormDataa((prev) => ({
                              ...prev,
                              parentHistory: [
                                ...prev.parentHistory,
                                prev.parentFolderId,
                              ],
                              prevParentFolderId: ob?.parentFolderId,
                              parentFolderId: ob?.id,
                            }));
                          }}
                          className="border-[#93cee0] h-[30px] w-[80%] shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center"
                        >
                          {" "}
                          {ob?.name}
                        </div>
                      )}

                      <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 ">
                        <i
                          onClick={() => {
                            handleClick(index);
                          }}
                          class="fa-solid fa-pen mr-4 text-gray-400 cursor-pointer"
                        ></i>
                        <i
                          onClick={() => {
                            deleteFolder(ob?.name);
                          }}
                          class="fa-solid fa-trash text-red-600 cursor-pointer"
                        ></i>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">{ob?.modified}</td>
                  <td className="px-4 py-2 flex justify-center items-center w-full text-center">
                    <img src={ob?.userImage || profile} alt="User Image" className="w-8 h-8 rounded-full mx-1"/>

                    <div className="w-fit justify-center">{ob?.modifiedBy}</div>
                  </td>
                </tr>
              ))
            ) : (
              <tr></tr>
            )}
            {obj?.files?.length > 0 ? (
              (obj?.files).map((ob, index) => (
                <tr
                  key={index}
                  className="border-t border-gray-300 hover:bg-gray-100 group "
                >
                  <td className="px-4 py-2 flex items-center justify-center">
                    <div>
                      {" "}
                      <FaFile className="text-gray-500 text-lg" />
                    </div>{" "}
                  </td>
                  <td className="px-4 py-2 text-left ">
                    {" "}
                    <div className="flex justify-between">
                      {flags1[index] ? (
                        <div className="flex w-[90%]">
                          <input
                            name="newFileName"
                            type="text"
                            placeholder="New File Name"
                            className="border-0 !border-[#93cee0] m-0 h-[30px] w-[50%]  bg-white rounded-md text-black   shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-lg  focus:outline-none "
                            required
                            value={formDataa.newFileName}
                            onChange={handleChange}
                          />
                          <li
                            onClick={() => {
                              renameFile(formDataa, ob?.name, index),
                                setFormDataa((prev) => ({
                                  ...prev,
                                  parentHistory: [
                                    ...prev.parentHistory,
                                    prev.parentFolderId,
                                  ],
                                  prevParentFolderId: ob?.parentFolderId,
                                  parentFolderId: ob?.id,
                                }));
                            }}
                            className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
                          >
                            Change
                          </li>
                          <li
                            onClick={() => handleClickFile(index)}
                            className=" border-[#93cee0] h-[30px] shadow-md shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center mx-1 px-1"
                          >
                            Cancel
                          </li>
                        </div>
                      ) : (
                        <div
                          onClick={() => {
                            setPdf(ob?.path);
                          }}
                          className="border-[#93cee0] h-[30px] w-[93%] shadow-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none cursor-pointer rounded-md text-black flex items-center"
                        >
                          <a href={Pdf} target="_blank" download>
                            {" "}
                            {ob?.name}
                          </a>
                        </div>
                      )}
                      <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 ">
                        <i
                          onClick={() => {
                            handleClickFile(index);
                          }}
                          class="fa-solid fa-pen mr-4 text-gray-400 cursor-pointer"
                        ></i>
                        <i
                          onClick={() => {
                            deleteFile(ob?.name);
                          }}
                          class="fa-solid fa-trash text-red-600 cursor-pointer"
                        ></i>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">{ob?.modified}</td>
                  <td className="px-4 py-2 flex justify-center items-center ">
                    <img src={ob?.userImage || profile} alt="User Image" className="w-8 h-8 rounded-full mx-1"/>{" "}
                    {ob?.modifiedBy}
                  </td>
                </tr>
              ))
            ) : (
              <tr></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
