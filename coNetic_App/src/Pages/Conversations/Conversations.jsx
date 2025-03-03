import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { usercontext } from "../../Components/UserContext/UserContext";
import axios from "axios";
import Navbar from "../../Components/NavbarHome/NavbarHome";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { Button, Dropdown, DropdownItem, Label, Modal } from "flowbite-react";
import profile from "../../Images/download.jpg";
import styles from "../../CSS/Profile.module.scss";

export default function Conversations() {
  const { projectId } = useParams();
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [obj, setObj] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [chatId, setChatId] = useState("");
  const [newName, setNewName] = useState("");
  const [chat, setChat] = useState("");
  const [members, setMembers] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);

  async function getChatsWithMessages() {
    axios
      .get(`http://localhost:5017/api/Chat/GetAllChatsWithMessages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);

        setObj(res.data);
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function searchConversations(searchTerm) {
    const encodedSearchTerm = encodeURIComponent(searchTerm);

    axios
      .get(
        `http://localhost:5017/api/Chat/GetAllChats?name=${encodedSearchTerm}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setObj(res.data);
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }
  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchTerm(value);
    if (value !== "") {
      searchConversations(value);
    } else {
      getChatsWithMessages();
    }
  }
  async function getMembers(chatId) {
    axios
      .get(`http://localhost:5017/api/Chat/GetMembers?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setOpenModal(true);
        setToken(token);
        setMembers(res.data);
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }

  function renameChat(newName) {
    console.log(newName);

    axios
      .post(
        "http://localhost:5017/api/Chat/RenameChat",
        {
          chatId: chatId,
          newName: newName,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setOpenModal1(false);
        getChatsWithMessages();
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  //  function leaveChat(chatId) {
  //    axios
  //      .delete(
  //        `http://localhost:5017/api/Chat/LeaveChat?ChatId=${chatId}`,
  //        {
  //          headers: { Authorization: `Bearer ${token}` },
  //        }
  //      )
  //      .then(() => {
  //       getChatsWithMessages();
  //      })
  //      .catch((err) => {
  //        console.error("Error deleting project:", err.response?.data || err);
  //      });
  //      setChatId("")
  //    }

  async function getChat(chatId) {
    axios
      .get(`http://localhost:5017/api/Message/GetChat?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setChat(res.data);
        console.log("====================================");
        console.log(res.data);
        console.log("====================================");
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }
  useEffect(() => {
    getChatsWithMessages();
  }, []);
  return (
    <>
      <Profile_nav />
      <div className="grid grid-cols-7 gap-2 text-center">
        <section className="col-span-2 pl-3">
          <input
            className="w-full rounded-full border-[#93cee0] shadow-sm shadow-[#93cee0] focus:ring-0 my-2 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
            placeholder="Search Conversations"
            type="search"
            name=""
            id=""
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <div className="p-3  ">
            {obj.length > 0 ? (
              obj.map((ob, index) => (
                <div
                  className="grid grid-cols-5 border-b-2 border-gray-300 cursor-pointer"
                  onClick={() => {
                    setChatId(ob.id);
                    const newChatId = ob.id; // Get the new value
                    getChat(newChatId); // Call getChat after setting chatId
                    return newChatId; // Update stat
                  }}
                >
                  <div className="col-span-1 place-content-center place-items-center">
                    <img src={ob?.icon} alt="" className="w-14" />
                  </div>
                  <div className="col-span-4 flex justify-between">
                    <div className="flex flex-col justify-evenly">
                      {" "}
                      <h3>{ob?.name}</h3>
                      <p className="pl-4">
                        <span className="text-gray-600">
                          {" "}
                          {ob?.lastMessage?.senderName}
                        </span>
                        :
                        <span className="text-gray-500">
                          {" "}
                          {ob?.lastMessage?.content || ob?.lastMessage?.type}
                        </span>{" "}
                      </p>
                    </div>
                    <div className="text-gray-500">
                      {ob?.lastMessage?.sentAt}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center w-full font-semibold ">
                There is no conversations
              </div>
            )}
          </div>
        </section>
        {chatId ? (
          <section className="col-span-5 rounded-md mr-2  border-[#93cee0] shadow-sm shadow-[#93cee0] my-2 h-[630px]">
            <div className="border-b-2 border-gray-400 flex py-2 px-4 justify-end ">
              {chat?.isGroup ? (
                <Dropdown
                  label=""
                  dismissOnClick={false}
                  renderTrigger={() => (
                    <i className="fa-solid fa-ellipsis self-end justify-self-end  cursor-pointer "></i>
                  )}
                >
                  <Dropdown.Item
                    onClick={() => {
                      getMembers(chatId);
                    }}
                  >
                    Members of chat
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setOpenModal1(true)}>
                    Rename chat
                  </Dropdown.Item>

                  {/* <Dropdown.Item onClick={() => leaveChat(chatId)}>
                  Leave chat
                </Dropdown.Item> */}
                </Dropdown>
              ) : (
                <span></span>
              )}
            </div>
          </section>
        ) : (
          <section className="col-span-5 rounded-md mr-2 flex flex-col  border-[#93cee0] shadow-sm shadow-[#93cee0] my-2 h-[630px]">
            <div className="my-auto">
              <i className="fa-regular fa-comment"></i>
              <p>Start Messaging</p>
            </div>
          </section>
        )}
      </div>
      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header />
        <Modal.Body>
          {Array.isArray(members) && members.length > 0 ? (
            members?.map((member, index) => {
              return (
                <div
                  key={`${member.id}-${index}`}
                  className="flex items-center justify-between p-2 my-2 bg-gray-100 rounded-lg shadow-sm"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      className="w-12 h-12 rounded-full border border-gray-300 cursor-pointer"
                      src={member.image || profile}
                      alt={member.fullName}
                      onClick={() => navigate(`/profile/${member.id}`)}
                    />
                    <p className="text-lg font-medium text-gray-800">
                      {member.fullName}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center">There is no member</div>
          )}
        </Modal.Body>
      </Modal>
      <Modal show={openModal1} onClose={() => setOpenModal1(false)}>
        <Modal.Header />
        <Modal.Body>
          <div className=" grid grid-cols-1 ">
            <div className="mb-2  col-span-1 px-2">
              <div>
                <Label htmlFor="chat_name" value="Chat Name" />
              </div>
              <input
                name="name"
                type="text"
                value={newName}
                placeholder="Enter chat name"
                className="rounded-full w-full border-[#93cee0]  focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                required
                onChange={(e) => {
                  setNewName(e.target.value);
                }}
              />
            </div>
          </div>

          <div className=" place-self-end">
            <Button
              type="submit"
              className={`place-self-center rounded-full w-38 mx-2 ${styles.profile_Button}`}
              onClick={() => {
                renameChat(newName);
              }}
            >
              Edit Chat Name
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
