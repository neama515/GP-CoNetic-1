import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { usercontext } from "../../Components/UserContext/UserContext";
import axios from "axios";
import Navbar from "../../Components/NavbarHome/NavbarHome";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { Dropdown, DropdownItem } from "flowbite-react";
export default function Conversations() {
  const { projectId } = useParams();
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  const [obj, setObj] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  async function getChatsWithMessages(id) {
    axios
      .get(`http://localhost:5017/api/Chat/GetAllChatsWithMessages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setToken(token);
        console.log("====================================");
        console.log(res.data);
        console.log("====================================");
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
        getProjects();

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
    }
    if (value == "") getChatsWithMessages();
  }
  async function getMembers(chatId) {
    axios
      .get(
        `http://localhost:5017/api/Chat/GetMembers?ChatId=${chatId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setFlag(true);
        setStr1("You joined successfully");
        setOpenModal2(false);
        setToken(token);
        getProjects();
        alert("✅ You joined the project successfully!");
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
    setOpenModal2(false);
    if (obj.length > 0) {
      localStorage.setItem(
        "proj1",
        obj[0]?.name || "Create your first project"
      );
      if (obj.length > 1)
        localStorage.setItem(
          "proj2",
          obj[1].name || "Create Your second project"
        );
    }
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
          <div className="p-3 cursor-pointer">
            {obj.length > 0 ? (
              obj.map((ob, index) => (
                <div className="grid grid-cols-5 border-b-2 border-gray-300">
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
        <section className="col-span-5 rounded-md mr-2  border-[#93cee0] shadow-sm shadow-[#93cee0] my-2 h-[630px]">
          <div className="border-b-2 border-gray-400 flex py-2 px-4 justify-end ">
            <Dropdown
              label=""
              dismissOnClick={false}
              renderTrigger={() => (
                <i className="fa-solid fa-ellipsis self-end justify-self-end  cursor-pointer "></i>
              )}
            >
              <Dropdown.Item>Members of chat</Dropdown.Item>
              <Dropdown.Item>Rename chat</Dropdown.Item>

              <Dropdown.Item>Leave chat</Dropdown.Item>
            </Dropdown>
          </div>
        </section>
      </div>
    </>
  );
}
