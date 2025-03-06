import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usercontext } from "../../Components/UserContext/UserContext";
import axios from "axios";
import Navbar from "../../Components/NavbarHome/NavbarHome";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { Button, Dropdown, DropdownItem, Label, Modal } from "flowbite-react";
import profile from "../../Images/download.jpg";
import styles from "../../CSS/Profile.module.scss";
import * as signalR from "@microsoft/signalr";

export default function Conversations() {
  const navigate = useNavigate();

  const { projectId } = useParams();
  let { setToken } = useContext(usercontext);
  let token = localStorage.getItem("token");
  let name = localStorage.getItem("name");
  const [obj, setObj] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [chatId, setChatId] = useState("");
  const [newName, setNewName] = useState("");
  const [chat, setChat] = useState("");
  const [members, setMembers] = useState([]);
  const [people, setPeople] = useState([]);
  const [messages, setMessages] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);
  const [flags, setFlags] = useState(
    new Array(chat?.messages?.length).fill(false)
  );
  const [inputMessage, setInputMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [indexx, setIndexx] = useState(null);
  const { user } = useContext(usercontext) || {};
  const [connection, setConnection] = useState(null);
  const chatContainerRef = useRef(null);
  const [dropdown, setDropdown] = useState({ visible: false, x: 0, y: 0 });
  const dropdownRef = useRef(null);
  // useEffect(() => {
  //   if (chat?.messages) {
  //     setFlags(new Array(chat.messages.length).fill(false));
  //   }
  // }, [chat?.messages]);
  useEffect(() => {
    if (chat?.messages?.length !== flags.length) {
      setFlags(new Array(chat?.messages?.length).fill(false));
    }
  }, [chat?.messages, flags.length]);

  // Handle right-click
  const handleRightClick = (event) => {
    event.preventDefault();
    setDropdown({
      visible: true,
      x: event.clientX,
      y: event.clientY,
    });
  };
  console.log("====================================");
  console.log(people);
  console.log("====================================");
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown({ visible: false, x: 0, y: 0 });
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chat?.messages]); // Runs when messages update
  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5017/chatHub", {
        accessTokenFactory: () => token,
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets,
      })
      .configureLogging(signalR.LogLevel.Information)
      .build();
    setConnection(connection);
  }, []);
  useEffect(() => {
    if (!connection) return;

    // Remove previous listeners to prevent duplicates
    connection.off("ReceiveMessage");
    connection.off("MessageEdited");
    connection.off("MessageDeleted");
    connection.off("ChatCleared"); // Remove previous listener

    connection
      .start()
      .then(() => {
        console.log("✅ SignalR Connected");

        // 🔹 New message received
        connection.on("ReceiveMessage", (newMessage) => {
          setObj((prevObj) =>
            prevObj.map((conversation) =>
              conversation.id === chatId
                ? { ...conversation, unReadedCount: 0 }
                : conversation
            )
          );

          console.log("📩 [Receiver] New Message:", newMessage);
          setChat((prevChat) => {
            if (prevChat?.id !== chatId) return prevChat;
            return {
              ...prevChat,
              messages: [...(prevChat?.messages || []), newMessage],
            };
          });

          setObj((prevObj) =>
            prevObj.map((conversation) =>
              conversation?.lastMessage?.id === newMessage?.lastMessage?.id
                ? { ...conversation, lastMessage: { ...newMessage } }
                : conversation
            )
          );

          getChatsWithMessages();
        });

        // 🔹 Message edited
        connection.on("MessageEdited", (updatedMessage) => {
          console.log("✏️ Edited Message:", updatedMessage);

          setChat((prevChat) => {
            if (prevChat?.id !== chatId) return prevChat;
            return {
              ...prevChat,
              messages: prevChat?.messages?.map((msg) =>
                msg.id === updatedMessage.id
                  ? { ...msg, content: updatedMessage.content }
                  : msg
              ),
            };
          });

          setObj((prevObj) =>
            prevObj.map((conversation) =>
              conversation?.lastMessage?.id === updatedMessage?.lastMessage?.id
                ? {
                    ...conversation,
                    lastMessage: { ...updatedMessage?.lastMessage },
                  }
                : conversation
            )
          );

          getChatsWithMessages();
        });

        // 🔹 Message deleted
        connection.on("MessageDeleted", (deletedMessage) => {
          console.log("🗑️ Deleted Message:", deletedMessage);

          setChat((prevChat) =>
            prevChat?.id === chatId
              ? {
                  ...prevChat,
                  messages: prevChat?.messages?.map((msg) =>
                    msg.id === deletedMessage.id
                      ? { ...msg, content: deletedMessage.content }
                      : msg
                  ),
                }
              : prevChat
          );

          setObj((prevObj) =>
            prevObj.map((conversation) =>
              conversation?.lastMessage?.id === deletedMessage?.lastMessage?.id
                ? {
                    ...conversation,
                    lastMessage: { ...deletedMessage?.lastMessage },
                  }
                : conversation
            )
          );
          getChatsWithMessages();
        });

        // 🔹 Chat cleared
        connection.on("ChatCleared", (chatId) => {
          console.log(`🧹 Chat Cleared: ${chatId}`);

          setChat((prevChat) =>
            prevChat?.id === chatId ? { ...prevChat, messages: [] } : prevChat
          );
        });

        getChatsWithMessages(); // Initial sync
      })
      .catch((error) => console.error("❌ SignalR Error:", error));

    // Handle disconnection and reconnection
    connection.onclose(async () => {
      console.log("🔴 SignalR Disconnected, Reconnecting...");
      try {
        await connection.start();
        console.log("✅ Reconnected to SignalR");
      } catch (err) {
        console.error("❌ Reconnect Failed:", err);
      }
    });

    return () => {
      connection.off("ReceiveMessage");
      connection.off("MessageEdited");
      connection.off("MessageDeleted");
      connection.off("ChatCleared");
    };
  }, [connection]);

  // useEffect(() => {
  //   if (!connection) return;

  //   // Remove previous listeners to prevent duplicates
  //   connection.off("ReceiveMessage");
  //   connection.off("MessageEdited");
  //   connection.off("MessageDeleted");

  //   connection
  //     .start()
  //     .then(() => {
  //       console.log("✅ SignalR Connected");

  //       // 🔹 New message received
  //       connection.on("ReceiveMessage", (newMessage) => {
  //         // markRead(newMessage.id)
  //         setObj((prevObj) =>
  //           prevObj.map((conversation) =>
  //             conversation.id === chatId
  //               ? { ...conversation, unReadedCount: 0 } // 👈 Immediately update UI
  //               : conversation
  //           )
  //         );
  //         console.log("📩 [Receiver] New Message:", newMessage);
  //         setChat((prevChat) => {
  //           if (prevChat?.id !== chatId) {
  //             return prevChat; // ✅ Do nothing if it's not the correct chat
  //           }
  //           return {
  //             ...prevChat,
  //             messages: [...(prevChat?.messages || []), newMessage],
  //           };
  //         });

  //         setObj((prevObj) => {
  //           const updatedObj = prevObj.map((conversation) =>
  //             conversation?.lastMessage?.id === newMessage?.lastMessage?.id
  //               ? {
  //                   ...conversation,
  //                   lastMessage: { ...newMessage },
  //                 }
  //               : conversation
  //           );
  //           console.log("📌 Updated Conversations:", updatedObj);

  //           return [...updatedObj];
  //         });

  //         // Call the function asynchronously
  //         getChatsWithMessages();
  //       });

  //       // 🔹 Message edited
  //       connection.on("MessageEdited", (updatedMessage) => {
  //         console.log("✏️ Edited Message:", updatedMessage);

  //         setChat((prevChat) => {
  //           if (prevChat?.id !== chatId) {
  //             return prevChat; // ✅ Do nothing if it's not the correct chat
  //           }
  //           return {
  //             ...prevChat,
  //             messages: prevChat?.messages?.map((msg) =>
  //               msg.id === updatedMessage.id
  //                 ? { ...msg, content: updatedMessage.content }
  //                 : msg
  //             ),
  //           };
  //         });

  //         setObj((prevObj) =>
  //           prevObj.map((conversation) =>
  //             conversation?.lastMessage?.id === updatedMessage?.lastMessage?.id
  //               ? {
  //                   ...conversation,
  //                   lastMessage: { ...updatedMessage?.lastMessage },
  //                 }
  //               : conversation
  //           )
  //         );

  //         getChatsWithMessages();
  //       });

  //       // 🔹 Message "deleted" (content removed but message stays)
  //       connection.on("MessageDeleted", (deletedMessage) => {
  //         console.log("🗑️ Deleted Message:", deletedMessage);

  //         // setChat((prevChat) => ({
  //         //   ...prevChat,
  //         //   messages: prevChat?.messages?.map((msg) =>
  //         //     msg.id === deletedMessage.id
  //         //       ? { ...msg, content: deletedMessage.content }
  //         //       : msg
  //         //   ),
  //         // }));
  //         setChat((prevChat) =>
  //           prevChat?.id === chatId
  //             ? {
  //                 ...prevChat,
  //                 messages: prevChat?.messages?.map((msg) =>
  //                   msg.id === deletedMessage.id
  //                     ? { ...msg, content: deletedMessage.content }
  //                     : msg
  //                 ),
  //               }
  //             : prevChat
  //         );

  //         setObj((prevObj) =>
  //           prevObj.map((conversation) =>
  //             conversation?.lastMessage?.id === deletedMessage?.lastMessage?.id
  //               ? {
  //                   ...conversation,
  //                   lastMessage: { ...deletedMessage?.lastMessage },
  //                 }
  //               : conversation
  //           )
  //         );

  //         getChatsWithMessages();
  //       });

  //       getChatsWithMessages(); // Initial sync
  //     })
  //     .catch((error) => console.error("❌ SignalR Error:", error));

  //   // Handle disconnection and reconnection
  //   connection.onclose(async () => {
  //     console.log("🔴 SignalR Disconnected, Reconnecting...");
  //     try {
  //       await connection.start();
  //       console.log("✅ Reconnected to SignalR");
  //     } catch (err) {
  //       console.error("❌ Reconnect Failed:", err);
  //     }
  //   });

  //   return () => {
  //     connection.off("ReceiveMessage");
  //     connection.off("MessageEdited");
  //     connection.off("MessageDeleted");
  //   };
  // }, [connection]);

  // const getFileIcon = (type) => {
  //   if (type.includes("pdf"))
  //     return <FaFilePdf className="text-red-500 w-8 h-8" />;
  //   if (type.includes("doc") || type.includes("docx"))
  //     return <FaFileWord className="text-blue-500 w-8 h-8" />;
  //   if (type.includes("xls") || type.includes("xlsx"))
  //     return <FaFileExcel className="text-green-500 w-8 h-8" />;
  //   return <FaFileAlt className="text-gray-500 w-8 h-8" />;
  // };
  const extractFileName = (filePath) => {
    if (!filePath) return "Unknown File";
    return filePath.split(/[/\\]/).pop();
  };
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
  function clearChat(chatId) {
    axios
      .delete(`http://localhost:5017/api/Message/ClearChat?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res.data);

        getChatsWithMessages();
      })
      .catch((err) => {
        console.error("Error deleting project:", err.response?.data || err);
      });
    setChatId("");
  }

  async function getChat(chatId) {
    // setObj((prevObj) =>
    //   prevObj.map((conversation) =>
    //     conversation.id === chatId
    //       ? { ...conversation, unReadedCount: 0 } // 👈 Immediately update UI
    //       : conversation
    //   )
    // );
    axios
      .get(`http://localhost:5017/api/Message/GetChat?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setChat(res.data);
        console.log("======================cccccccc==============");
        console.log(chat);
        console.log("====================================");
        console.log("======================cccccccc==============");
        console.log(res.data);
        console.log("====================================");
        setMessages(res?.data?.messages);
        setObj((prevObj) =>
          prevObj.map((conversation) =>
            conversation?.lastMessage?.id === res?.data?.lastMessage?.id
              ? {
                  ...conversation,
                  lastMessage: {
                    ...conversation.lastMessage,
                    content: res?.data?.lastMessage?.content,
                    sentAt: res?.data?.lastMessage?.sentAt, // Update the sent time
                    senderName: res?.data?.lastMessage?.senderName,
                  },
                  // unReadedCount: 0,
                }
              : conversation
          )
        );
        getChatsWithMessages();
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }
  // ✅ Function to send messages
  const handleSendMessage = async () => {
    if (!inputMessage.trim() && !selectedFile) return;

    const tempId = `temp-${Date.now()}`; // Use a string to differentiate
    const previewUrl = selectedFile ? URL.createObjectURL(selectedFile) : null;

    // ✅ Add a temporary message
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        id: tempId,
        senderId: user.id,
        senderName: user.name,
        chatId: chatId,
        content: inputMessage.trim() || "",
        fileUrl: previewUrl,
        fileName: selectedFile?.name || null,
        type: selectedFile?.type || null,
        sentAt: new Date().toISOString(),
        isTemporary: true, // Mark as temporary
      },
    ]);
    console.log(chat);

    const formData = new FormData();
    formData.append("chatId", chatId);
    if (inputMessage.trim()) formData.append("content", inputMessage);
    if (selectedFile) {
      formData.append("file", selectedFile);
      formData.append("fileName", selectedFile.name);
    }

    try {
      const response = await axios.post(
        "http://localhost:5017/api/Message/SendMessage",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg?.id === tempId
            ? { ...response.data, isTemporary: false } // Replace temp message
            : msg
        )
      );
      setObj((prevObj) =>
        prevObj.map((conversation) =>
          conversation?.lastMessage?.id === response?.data?.lastMessage?.id
            ? {
                ...conversation,
                lastMessage: {
                  ...conversation.lastMessage,
                  content: response.data.lastMessage.content,
                  sentAt: response.data.lastMessage.sentAt, // Update the sent time
                  senderName: response.data.lastMessage.senderName,
                },
                // unReadedCount: 0,
              }
            : conversation
        )
      );
    } catch (error) {
      console.error("Error sending message:", error.response?.data || error);
      setMessages((prevMessages) =>
        prevMessages.filter((msg) => msg.id !== tempId)
      );
    }
    getChatsWithMessages();
    setInputMessage("");
    setSelectedFile(null);
    getChat(chatId);
  };
  const [selectedMsg, setSelectedMsg] = useState({
    MessageId: "",
    Content: "",
    File: "",
  });

  const handleEditClick = (indexx, msg) => {
    setFlags((prevFlags) => {
      const newFlags = [...prevFlags];
      newFlags[indexx] = !newFlags[indexx];
      setDropdown({
        visible: false,
        x: event.clientX,
        y: event.clientY,
      });

      return newFlags;
    });

    // console.log('====================================');
    // console.log(index);
    // console.log('====================================');
    // setFlags((prevFlags) => {
    //   const newFlags = [...prevFlags]; // ✅ Ensure React detects change
    //   newFlags[index] = !newFlags[index]; // Toggle the flag at the provided index
    //   return newFlags;
    // });
  };

  function editMessage(index) {
    const form = new FormData(); // Use FormData correctly
    form.append("MessageId", selectedMsg.MessageId);
    form.append("Content", selectedMsg.Content);
    form.append("File", selectedMsg.File);
    axios
      .post("http://localhost:5017/api/Message/EditMessage", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setChat((prevChat) => ({
          ...prevChat,
          messages: prevChat.messages.map((msg) =>
            msg.id === res.data.id ? { ...msg, content: res.data.content } : msg
          ),
        }));
        setFlags((prevFlags) => {
          const newFlags = [...prevFlags];
          newFlags[indexx] = !newFlags[indexx];

          return newFlags;
        });

        setObj((prevObj) =>
          prevObj.map((conversation) =>
            conversation?.lastMessage?.id === res?.data?.lastMessage?.id
              ? {
                  ...conversation,
                  lastMessage: {
                    ...conversation.lastMessage,
                    content: response.data.lastMessage.content,
                    sentAt: response.data.lastMessage.sentAt, // Update the sent time
                    senderName: response.data.lastMessage.senderName,
                  },
                }
              : conversation
          )
        );
        getChat(chatId);
        getChatsWithMessages();
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function deleteMsg(indexx) {
    const msgId = chat.messages[indexx].id;

    axios
      .delete(`http://localhost:5017/api/Message/DeleteMessage?Id=${msgId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setDropdown({ visible: false, x: 0, y: 0 });
        setObj((prevObj) =>
          prevObj.map((conversation) =>
            conversation?.lastMessage?.id === res?.data?.lastMessage?.id
              ? {
                  ...conversation,
                  lastMessage: {
                    ...conversation.lastMessage,
                    content: response.data.lastMessage.content,
                    sentAt: response.data.lastMessage.sentAt, // Update the sent time
                    senderName: response.data.lastMessage.senderName,
                  },
                }
              : conversation
          )
        );
        getChat(chatId);
        getChatsWithMessages();
      })
      .catch((err) => {
        console.error("Error deleting project:", err.response?.data || err);
      });
  }
  async function seenBy(msgId) {
    axios
      .get(
        `http://localhost:5017/api/Message/MessageReadBy?MessageId=${msgId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        console.log(res.data);

        setPeople(res.data);
      })
      .catch((err) => {
        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }
  function markRead(msgId) {
    axios
      .post(
        `http://localhost:5017/api/Message/MarkRead`,
        {
          messageId: msgId,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        console.log("====ggggg================================");
        console.log(res);
        console.log("====================================");
      })
      .catch((err) => {
        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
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
                  className="grid grid-cols-5 border-b-2 border-gray-300 cursor-pointer "
                  onClick={() => {
                    setChatId(ob.id);
                    const newChatId = ob.id; // Get the new value
                    getChat(newChatId); // Call getChat after setting chatId
                    // setObj((prevObj) =>
                    //   prevObj.map((conversation) =>
                    //     conversation.id === newChatId
                    //       ? { ...conversation, unReadedCount: 0 } // 👈 Immediately update UI
                    //       : conversation
                    //   )
                    // );
                    return newChatId; // Update stat
                  }}
                >
                  <div className="col-span-1 place-content-center place-items-center ">
                    <img src={ob?.icon} alt="" className="w-14" />
                  </div>
                  <div className="col-span-4 flex justify-between w-fit">
                    <div className="flex flex-col items-start justify-start w-fit mt-2">
                      <h3>{ob?.name}</h3>
                      <p className="flex flex-col justify-start items-start">
                        <span className="text-gray-600 ">
                          {ob?.lastMessage?.senderName == name
                            ? "You"
                            : ob?.lastMessage?.senderName}
                          :
                        </span>
                        <span className="text-gray-500 w-56 overflow-hidden text-start">
                          {ob?.lastMessage?.senderName == name
                            ? ob?.lastMessage?.content == ""
                              ? "You deleted this message"
                              : ob?.lastMessage?.content
                            : ob?.lastMessage?.content == ""
                            ? "This message is deleted"
                            : ob?.lastMessage?.content}
                        </span>{" "}
                      </p>
                    </div>
                    <div className="text-gray-500 w-28 pr-2 text-center">
                      {ob?.lastMessage?.sentAt}
                      {ob.id == chatId || ob.unReadedCount == 0 ? (
                        <span></span>
                      ) : (
                        <div className="bg-red-600 rounded-full mx-auto text-white my-1 w-10 flex justify-center items-center h-10 ">
                          {ob?.unReadedCount}
                        </div>
                      )}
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
          <section className="col-span-5 rounded-md mr-2  border-[#93cee0] shadow-sm shadow-[#93cee0] my-2 max-h-[630px] ">
            {chat?.isGroup ? (
              <div className="h-[630px] ">
                {" "}
                <div className="flex justify-between border-b-2 border-gray-400 py-2 px-4 ">
                  {" "}
                  <div className="flex items-center">
                    <img src={chat.icon} className="w-8" />
                    <span className="px-3">{chat.name}</span>
                  </div>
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
                    {chat?.mangerName == name ? (
                      <div>
                        <Dropdown.Item onClick={() => setOpenModal1(true)}>
                          Rename chat
                        </Dropdown.Item>

                        <Dropdown.Item onClick={() => clearChat(chatId)}>
                          Clear chat
                        </Dropdown.Item>
                      </div>
                    ) : (
                      ""
                    )}
                  </Dropdown>
                </div>
                <div
                  ref={chatContainerRef}
                  className="h-[523px] flex flex-col flex-grow  items-start py-2 px-4 overflow-y-auto w-full"
                >
                  {chat?.messages?.length > 0 ? (
                    chat?.messages?.map((msg, index) => {
                      return msg?.senderName == name ? (
                        <div
                          className="w-full flex flex-col items-end "
                          key={msg.id || `msg-${index}`}
                        >
                          {flags[index] ? (
                            <div className="cursor-pointer flex flex-col w-full max-w-[350px] my-2 items-start leading-1.5 p-4 border-gray-200 bg-gray-100 rounded-b-xl rounded-s-xl dark:bg-gray-700">
                              <div className="flex items-center">
                                <input
                                  name="Content"
                                  type="text"
                                  value={selectedMsg?.Content || msg.content}
                                  placeholder=""
                                  className="rounded-full w-full border-[#93cee0] focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md focus:outline-none"
                                  required
                                  onChange={(e) =>
                                    setSelectedMsg((prev) => ({
                                      MessageId: msg.id,
                                      File: selectedMsg.File,
                                      Content: e.target.value, // Update only Content
                                    }))
                                  }
                                />
                                {/* <input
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
                                /> */}
                                <Button
                                  onClick={() => {
                                    editMessage(selectedMsg);
                                  }}
                                  className={` rounded-full w-38 mx-2 mt-2 ${styles.profile_Button}`}
                                >
                                  Edit
                                </Button>
                                <Button
                                  onClick={() => {
                                    handleEditClick(indexx, msg); // Ensure this is the right index
                                  }}
                                  className={` rounded-full w-fit mx-2 mt-2 ${styles.profile_Button}`}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div
                              onContextMenu={(event) => {
                                handleRightClick(event), setIndexx(index);
                              }}
                              className="cursor-pointer flex flex-col w-full max-w-[350px] my-2 items-start leading-1.5 p-4 border-gray-200 bg-gray-100 rounded-b-xl rounded-s-xl dark:bg-gray-700"
                            >
                              <p className="text-sm font-normal py-2.5 text-gray-900 dark:text-white">
                                {msg.content == ""
                                  ? "You deleted this message"
                                  : msg.content}
                              </p>
                              <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                                {msg.sentAt}
                              </span>
                              {dropdown.visible && (
                                <div
                                  ref={dropdownRef}
                                  className="absolute bg-gray-100  border rounded-lg py-2 w-40 z-[999]"
                                  style={{
                                    top: dropdown.y,
                                    left: dropdown.x,
                                  }}
                                >
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation(), // Prevent event bubbling issues
                                        handleEditClick(indexx, msg);
                                    }} // Ensure correct index
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                  >
                                    ✏️ Edit
                                  </button>
                                  <button
                                    onClick={() => {
                                      deleteMsg(indexx);
                                    }}
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                  >
                                    🗑️ Delete
                                  </button>
                                  <button
                                    onClick={() => {
                                      seenBy(msg.id);
                                    }}
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                  >
                                    👀 Seen By
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-col w-full max-w-[350px] my-2 items-start leading-1.5 p-4 border-gray-200 bg-gray-100 rounded-e-xl rounded-es-xl dark:bg-gray-700">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse justify-between w-full text-gray-500">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                              {msg.senderName}
                            </span>
                          </div>
                          <p className="text-sm font-normal py-2.5 text-gray-900 dark:text-white">
                            {msg.content == ""
                              ? "This message is deleted"
                              : msg.content}
                          </p>
                          <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                            {msg.sentAt}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <p className="pt-56 h-[523px] w-full text-center">
                      Send the first message
                    </p>
                  )}
                </div>
                <div className="flex items-center px-2 align-self-end">
                  {" "}
                  <input
                    name="message"
                    type="text"
                    placeholder="Type a message"
                    className="rounded-full w-full relative border-[#93cee0] mb-2 focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
                    required
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <i
                    onClick={() => {
                      handleSendMessage();
                    }}
                    className="fa-solid cursor-pointer fa-arrow-up absolute right-7  text-[#8acde2] mt-2"
                  ></i>
                </div>
              </div>
            ) : (
              <span></span>
            )}
          </section>
        ) : (
          <section className="col-span-5 rounded-md mr-2 flex flex-col  border-[#93cee0] shadow-sm shadow-[#93cee0] my-2 h-[630px]">
            <div className="my-auto">
              <i className="fa-regular fa-comment"></i>
              <p className="w-full text-center">Start Messaging</p>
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
      <Modal show={openModal2} onClose={() => setOpenModal2(false)}>
        <Modal.Header />
        <Modal.Body>
          {Array.isArray(people) && people.length > 0 ? (
            people?.map((member) => {
              if (people.length == 1 && people.name === name) {
                return (
                  <div className="text-center" key={member.id}>
                    There is no members
                  </div>
                );
              }
              if (member.name === name) {
                return <div className="text-center" key={member.id}></div>;
              }

              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-2 my-2 bg-gray-100 rounded-lg shadow-sm"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      className="w-12 h-12 rounded-full border border-gray-300 cursor-pointer"
                      src={member.image || profile}
                      alt={member.name}
                      onClick={() => navigate(`/profile/${member.id}`)}
                    />
                    <p className="text-lg font-medium text-gray-800">
                      {member.name}
                    </p>
                  </div>
                  <div className="text-gray-600">Read at {member.readAt}</div>
                </div>
              );
            })
          ) : (
            <div className="text-center">There is no members</div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}
