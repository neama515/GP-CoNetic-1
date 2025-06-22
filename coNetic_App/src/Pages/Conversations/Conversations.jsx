import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { usercontext } from "../../Components/UserContext/UserContext";
import axios from "axios";
import Navbar from "../../Components/NavbarHome/NavbarHome";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { Button, Dropdown, DropdownItem, Label, Modal } from "flowbite-react";
import profile from "../../Images/download.jpg";
import styles from "../../CSS/Profile.module.scss";
import * as signalR from "@microsoft/signalr";
import { saveAs } from "file-saver";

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
  const [filePreview, setFilePreview] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState("");
  const [msgContent, setMsgContent] = useState("");
  const [voiceMessage, setVoiceMessage] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);

  console.log(selectedFiles);

  const handleDownload = (fileUrl, fileName) => {
    fetch(fileUrl)
      .then((response) => response.blob())
      .then((blob) => {
        saveAs(blob, fileName); // Use the file-saver library to trigger the download
      })
      .catch((error) => {
        console.error("Download failed:", error);
      });
  };
  const handleImageClick = (imageUrl) => {
    setModalImage(imageUrl);
    setIsModalOpen(true);
  };
  // Start recording audio
  const startRecording = () => {
    setIsRecording(true);
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = (e) => {
          setVoiceMessage(e.data); // Set the recorded voice message as a blob
        };
        mediaRecorderRef.current.start();
      })
      .catch((err) => console.error("Error accessing microphone:", err));
  };

  // Stop recording audio
  const stopRecording = () => {
    setIsRecording(false);
    mediaRecorderRef.current.stop();
  };

  // Handle file selection
  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  // Handle sending the message (when the button is clicked)
  const handleSubmit = () => {
    handleSendMessage(inputMessage, selectedFiles, voiceMessage);
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    if (chat?.messages?.length !== flags.length) {
      setFlags(new Array(chat?.messages?.length).fill(false));
    }
  }, [chat?.messages, flags?.length]);

  // Handle right-click
  const handleRightClick = (event) => {
    event.preventDefault();
    setDropdown({
      visible: true,
      x: event.clientX,
      y: event.clientY,
    });
  };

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
  // useEffect(() => {
  //   if (!connection) return;

  //   const chatId2 = localStorage.getItem("chatId");

  //   // Remove previous listeners to prevent duplicates
  //   connection.off("ReceiveMessage");
  //   connection.off("MessageEdited");
  //   connection.off("MessageDeleted");
  //   connection.off("ChatCleared");

  //   connection
  //     .start()
  //     .then(() => {
  //       console.log("✅ SignalR Connected");

  //       // 🔹 New message received
  //       connection.on("ReceiveMessage", (newMessage) => {
  //         if (newMessage?.chatId == chatId2) {
  //           markRead(newMessage.id);
  //           setChat((prevChat) => ({
  //             ...prevChat,
  //             messages: [...(prevChat?.messages || []), newMessage],
  //           }));
  //         }

  //         setObj((prevObj) =>
  //           prevObj.map((conversation) =>
  //             conversation?.lastMessage?.id === newMessage?.lastMessage?.id
  //               ? { ...conversation, lastMessage: { ...newMessage } }
  //               : conversation
  //           )
  //         );
  //         getChatsWithMessages();
  //       });

  //       // 🔹 Message edited
  //       connection.on("MessageEdited", (updatedMessage) => {
  //         console.log("✏️ Edited Message:", updatedMessage);

  //         setChat((prevChat) => {
  //           if (prevChat?.id !== chatId2) return prevChat;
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

  //       // 🔹 Message deleted
  //       connection.on("MessageDeleted", (deletedMessage) => {
  //         console.log("🗑️ Deleted Message:", deletedMessage);

  //         setChat((prevChat) =>
  //           prevChat?.id === chatId2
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

  //       // 🔹 Chat cleared
  //       connection.on("ChatCleared", () => {
  //         console.log(`🧹 Chat Cleared: ${chatId2}`);
  //         setChat((prevChat) =>
  //           prevChat?.id === chatId2 ? { ...prevChat, messages: [] } : prevChat
  //         );
  //       });

  //       getChatsWithMessages(); // Initial sync
  //     })
  //     .catch((error) => console.error("❌ SignalR Error:", error));

  //   // Handle disconnection and reconnection
  //  connection.onclose(async () => {
  //    console.log("🔴 SignalR Disconnected, Reconnecting...");
  //    let attempts = 0;
  //    while (attempts < 5) {
  //      // Limit the number of retries
  //      try {
  //        await connection.start();
  //        console.log("✅ Reconnected to SignalR");
  //        break;
  //      } catch (err) {
  //        console.error("❌ Reconnect Failed:", err);
  //        attempts += 1;
  //        await new Promise((res) =>
  //          setTimeout(res, Math.pow(2, attempts) * 1000)
  //        ); // Exponential backoff
  //      }
  //    }
  //  });

  //   return () => {
  //     // Cleanup listeners on component unmount
  //     connection.off("ReceiveMessage");
  //     connection.off("MessageEdited");
  //     connection.off("MessageDeleted");
  //     connection.off("ChatCleared");
  //   };
  // }, [connection]);
  useEffect(() => {
    if (!connection) return;

    const chatId2 = localStorage.getItem("chatId");

    // Remove previous listeners to prevent duplicates
    connection.off("ReceiveMessage");
    connection.off("MessageEdited");
    connection.off("MessageDeleted");
    connection.off("ChatCleared");
    connection.off("ChatRenamed");

    connection
      .start()
      .then(() => {
        console.log("✅ SignalR Connected");

        // 🔹 New message received
        connection.on("ReceiveMessage", (newMessage) => {
          if (newMessage?.chatId == chatId2) {
            markRead(newMessage.id);
            setChat((prevChat) => ({
              ...prevChat,
              messages: [...(prevChat?.messages || []), newMessage],
            }));
          }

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
            if (prevChat?.id !== chatId2) return prevChat;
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
            prevChat?.id === chatId2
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
        connection.on("ChatCleared", () => {
          console.log(`🧹 Chat Cleared: ${chatId2}`);
          setChat((prevChat) =>
            prevChat?.id === chatId2 ? { ...prevChat, messages: [] } : prevChat
          );
        });
        connection.on("ChatRenamed", (model) => {
          console.log("Chat renamed: ", model);

          setChat((prevChat) =>
            prevChat?.id === model.chatId
              ? {
                  ...prevChat,
                  name: model.newName,
                }
              : prevChat
          );
          setObj((prevObj) =>
            prevObj.map((conversation) =>
              conversation?.id === model.chatId
                ? {
                    ...conversation,
                    name: model.newName,
                  }
                : conversation
            )
          );
        });
        getChatsWithMessages(); // Initial sync
      })
      .catch((error) => {
        console.error("❌ SignalR Error during start:", error);
      });

    // Handle disconnection and reconnection
    connection.onclose(async (error) => {
      console.log("🔴 SignalR Disconnected, Reconnecting...");
      console.error("Disconnect error:", error); // Log the error when disconnected

      let attempts = 0;
      while (attempts < 5) {
        // Limit the number of retries
        try {
          await connection.start();
          console.log("✅ Reconnected to SignalR");
          break;
        } catch (err) {
          console.error("❌ Reconnect Failed:", err);
          attempts += 1;
          await new Promise((res) =>
            setTimeout(res, Math.pow(2, attempts) * 1000)
          ); // Exponential backoff
        }
      }
    });

    // Cleanup listeners on component unmount
    return () => {
      connection.off("ReceiveMessage");
      connection.off("MessageEdited");
      connection.off("MessageDeleted");
      connection.off("ChatCleared");
      connection.off("ChatRenamed");
    };
  }, [connection]);
  console.log(obj);

  async function getChatsWithMessages() {
    //setLoading1(true);
    axios
      .get(`http://localhost:5017/api/Chat/GetAllChatsWithMessages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setLoading1(false);

        setToken(token);

        setObj(res.data);
      })
      .catch((err) => {
        setLoading1(false);

        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function searchConversations(searchTerm) {
    setLoading(true);

    const encodedSearchTerm = encodeURIComponent(searchTerm);

    axios
      .get(
        `http://localhost:5017/api/Chat/GetAllChats?name=${encodedSearchTerm}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setLoading(false);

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
    setLoading(true);

    axios
      .get(`http://localhost:5017/api/Chat/GetMembers?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setLoading(false);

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
    setLoading(true);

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
        setLoading(false);

        setOpenModal1(false);
        getChatsWithMessages();
      })
      .catch((err) => {
        setLoading(true);

        console.error("Error updating project:", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
      });
  }
  function clearChat(chatId) {
    setLoading(true);

    axios
      .delete(`http://localhost:5017/api/Message/ClearChat?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setLoading(false);

        console.log(res.data);

        getChatsWithMessages();
      })
      .catch((err) => {
        console.error("Error deleting project:", err.response?.data || err);
      });
    setChatId("");
  }

  async function getChat(chatId) {
    setLoading2(true); // Hide loading screen when data is returned

    axios
      .get(`http://localhost:5017/api/Message/GetChat?ChatId=${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setLoading2(false); // Hide loading screen when data is returned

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
                    content:
                      res?.data?.lastMessage?.content ||
                      res?.data?.lastMessage?.fileName,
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
        setLoading2(false); // Hide loading screen on error

        console.error("Error ", err.response?.data || err);
        if (err.response?.data?.errors) {
          console.error("Validation Errors:", err.response.data.errors);
        }
        alert(err.response?.data || err);
      });
  }
  // ✅ Function to send messages
  const handleSendMessage = async (
    inputMessage,
    selectedFiles,
    voiceMessage
  ) => {
    console.log(
      "===========Sending message with files and voice ========================="
    );
    console.log(selectedFiles);
    console.log("====================================");

    if (!inputMessage.trim() && selectedFiles.length === 0 && !voiceMessage)
      return; // Prevent empty messages

    const tempId = `temp-${Date.now()}`; // Unique temp ID
    const previewUrls = [
      ...selectedFiles.map((file) => URL.createObjectURL(file)),
      ...(voiceMessage ? [URL.createObjectURL(voiceMessage)] : []),
    ];

    // Add temporary messages with file or voice previews
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        id: tempId,
        senderId: user.id,
        senderName: user.name,
        chatId: chatId,
        content: inputMessage.trim() || "",
        files: [
          ...selectedFiles.map((file, index) => ({
            fileUrl: previewUrls[index],
            fileName: file.name,
            type: file.type,
          })),
          ...(voiceMessage
            ? [
                {
                  fileUrl: previewUrls[selectedFiles.length], // Voice file URL
                  fileName: "Voice Message", // Name for the voice file
                  type: "audio/wav", // You can set the type based on the file type
                },
              ]
            : []),
        ],
        sentAt: new Date().toISOString(),
        isTemporary: true,
      },
    ]);

    // Prepare form data (adding voice message if available)
    const formData = new FormData();
    formData.append("chatId", chatId);
    if (inputMessage.trim()) formData.append("Content", inputMessage);
    selectedFiles.forEach((file) => {
      formData.append("File", file); // Send multiple files
    });
    if (voiceMessage) {
      formData.append("File", voiceMessage, "voice-message.wav"); // Append voice file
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
      setLoading(false);

      // Replace temporary message with real data from response
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === tempId ? { ...response.data, isTemporary: false } : msg
        )
      );

      // Update chat object to reflect new message
      setObj((prevObj) =>
        prevObj.map((conversation) =>
          conversation?.lastMessage?.id === response?.data?.lastMessage?.id
            ? {
                ...conversation,
                lastMessage: {
                  ...conversation.lastMessage,
                  content:
                    response.data.lastMessage.content ||
                    response?.data?.lastMessage?.fileName,
                  sentAt: response.data.lastMessage.sentAt,
                  senderName: response.data.lastMessage.senderName,
                  files: response.data.lastMessage.files || [], // Ensure files are updated
                },
              }
            : conversation
        )
      );
    } catch (error) {
      setLoading(false);

      console.error("Error sending message:", error.response?.data || error);

      // Remove temporary message if the request fails
      setMessages((prevMessages) =>
        prevMessages.filter((msg) => msg.id !== tempId)
      );
    }

    // Refresh chat data after sending
    getChatsWithMessages();

    // Reset input & file state
    setInputMessage("");
    setSelectedFiles([]);
    setVoiceMessage(null); // Reset voice message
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
        setLoading(false);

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
                    content:
                      response.data.lastMessage.content ||
                      res?.data?.lastMessage?.fileName,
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
        setLoading(false);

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
        setLoading(false);

        setDropdown({ visible: false, x: 0, y: 0 });
        setObj((prevObj) =>
          prevObj.map((conversation) =>
            conversation?.lastMessage?.id === res?.data?.lastMessage?.id
              ? {
                  ...conversation,
                  lastMessage: {
                    ...conversation.lastMessage,
                    content:
                      response.data.lastMessage.content ||
                      res?.data?.lastMessage?.fileName,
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
        setLoading(false);

        console.error("Error deleting project:", err.response?.data || err);
      });
  }
  async function seenBy(msgId) {
    setLoading(true);

    axios
      .get(
        `http://localhost:5017/api/Message/MessageReadBy?MessageId=${msgId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setLoading(false);

        console.log(res.data);

        setPeople(res.data);
      })
      .catch((err) => {
        setLoading(false);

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
    if (chatId) {
      console.log("✅ chatId updated in state:", chatId);
      localStorage.setItem("chatId", chatId);
    }
  }, [chatId]); // Logs when chatId updates
  useEffect(() => {
    setLoading1(true);
    getChatsWithMessages();
  }, []);
  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-50 bg-gray-700 bg-opacity-50 flex justify-center items-center">
          <div className="spinner border-4 border-t-4 border-gray-200 border-t-[#93cee0] rounded-full w-16 h-16 animate-spin"></div>
        </div>
      )}
      <Profile_nav />
      <div className="grid grid-cols-7 gap-2 text-center">
        <section className="col-span-2 pl-3 relative">
          <input
            className="w-full rounded-full border-[#93cee0] shadow-sm shadow-[#93cee0] focus:ring-0 my-2 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md  focus:outline-none"
            placeholder="Search Conversations"
            type="search"
            name=""
            id=""
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {loading1 ? (
            <div className=" inset-0 absolute z-50  bg-opacity-50 flex flex-col justify-center items-center rounded-md">
              <div className="spinner border-4 border-t-4 border-gray-200 border-t-[#93cee0] rounded-full w-16 h-16 animate-spin"></div>
              loading conversations...
            </div>
          ) : (
            <div className="p-3  ">
              {obj.length > 0 ? (
                obj.map((ob, index) => (
                  <div
                    className="grid grid-cols-5 border-b-2 border-gray-300 cursor-pointer "
                    onClick={() => {
                      const newChatId = ob.id;
                      console.log("🔥 Setting chatId to:", newChatId);
                      setChatId(newChatId); // Update state

                      // Immediately use the new chatId
                      getChat(newChatId);
                    }}
                  >
                    <div className="col-span-1 place-content-center place-items-center ">
                      <img src={ob?.icon} alt="" className="w-14" />
                    </div>
                    <div className="col-span-4 flex flex-col justify-between w-fit lg:flex-row">
                      <div className="flex flex-col items-start justify-start w-fit mt-2">
                        <h3>{ob?.name}</h3>
                        <p className="flex flex-col justify-start items-start">
                          <span className="text-gray-600 text-sm lg:text-lg">
                            {ob?.lastMessage?.senderName == name
                              ? "You"
                              : ob?.lastMessage?.senderName}
                            :
                          </span>
                          <span className="text-gray-500 w-28 lg:w-56 overflow-hidden text-start">
                            {ob?.lastMessage?.fileName
                              ? ob?.lastMessage?.fileName
                              : ob?.lastMessage?.senderName == name
                              ? ob?.lastMessage?.content == ""
                                ? "You deleted this message"
                                : ob?.lastMessage?.content
                              : ob?.lastMessage?.content == ""
                              ? "This message is deleted"
                              : ob?.lastMessage?.content}
                          </span>
                        </p>
                      </div>
                      <div className="text-gray-500 w-28 pr-4 lg:pr-2 text-center">
                        {ob?.lastMessage?.sentAt?.split(" ")[1]}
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
          )}
        </section>
        {chatId ? (
          <section className="col-span-5 relative rounded-md mr-2  border-[#93cee0] shadow-sm shadow-[#93cee0] my-2 h-[630px]  ">
            {loading2 ? (
              <div className=" inset-0 absolute z-50  bg-opacity-50 flex flex-col justify-center items-center rounded-md">
                <div className="spinner border-4 border-t-4 border-gray-200 border-t-[#93cee0] rounded-full w-16 h-16 animate-spin"></div>
                loading chat...
              </div>
            ) : (
              <div className="h-[630px] ">
                {chat?.isGroup ? (
                  <div className="flex justify-between border-b-2 border-gray-400 py-2 px-4 ">
                    {" "}
                    <div className="flex items-center">
                      <img src={chat.icon} className="w-8 rounded-full" />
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
                ) : (
                  <div className="flex justify-between border-b-2 border-gray-400 py-2 px-4 ">
                    {" "}
                    <div className="flex items-center">
                      <img src={chat.icon} className="w-8 rounded-full" />
                      <span className="px-3">{chat.name}</span>
                    </div>
                  </div>
                )}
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
                                handleRightClick(event),
                                  setIndexx(index),
                                  setMsgContent(msg.content);
                              }}
                              className="cursor-pointer text-center  flex flex-col w-full max-w-[350px] my-2 items-start leading-1.5 p-4 break-words border-gray-200 bg-gray-100 rounded-b-xl rounded-s-xl dark:bg-gray-700"
                            >
                              {msg.fileName ? (
                                <div
                                  key={index}
                                  className="flex items-center space-x-4 p-2 border-b last:border-0 w-full h-full"
                                >
                                  {[
                                    ".png",
                                    ".jpg",
                                    ".jpeg",
                                    ".gif",
                                    ".webp",
                                  ].some((ext) => msg.type.endsWith(ext)) ? (
                                    // ✅ Show image preview with download button
                                    <div className="relative">
                                      <img
                                        src={msg.fileUrl}
                                        alt={msg.fileName}
                                        className="w-full h-full object-cover rounded cursor-pointer"
                                        onClick={() =>
                                          handleImageClick(msg.fileUrl)
                                        }
                                      />
                                      {/* Download Icon for Images */}
                                      <Link
                                        onClick={() =>
                                          handleDownload(
                                            msg.fileUrl,
                                            msg.fileName
                                          )
                                        }
                                        download={msg.fileUrl}
                                        className="absolute top-2 right-2 bg-black/50 p-2 rounded-full"
                                        title="Download Image"
                                      >
                                        <i className="fa-solid fa-download text-white text-lg"></i>
                                      </Link>
                                    </div>
                                  ) : msg.type.endsWith(".mp3") ||
                                    msg.type.endsWith(".wav") ? (
                                    // ✅ Show voice message UI with download button
                                    <div className="bg-gray-200 shadow-md shadow-gray-500 rounded-full">
                                      <audio controls>
                                        <source
                                          src={msg.fileUrl}
                                          type="audio/wav"
                                        />
                                      </audio>
                                    </div>
                                  ) : /\.(mp4|avi|mkv|mov|webm|flv|wmv)$/i.test(
                                      msg.type
                                    ) ? (
                                    // ✅ Show video player for any video file types
                                    <div className="relative">
                                      <video
                                        controls
                                        className="w-full h-auto rounded"
                                      >
                                        <source
                                          src={msg.fileUrl}
                                          type={`video/${msg.type
                                            .split(".")
                                            .pop()}`}
                                        />
                                      </video>
                                      {/* Download Icon for Videos */}
                                      <Link
                                        onClick={() =>
                                          handleDownload(
                                            msg.fileUrl,
                                            msg.fileName
                                          )
                                        }
                                        download={msg.fileName}
                                        className="absolute top-2 right-2 bg-black/50 p-2 rounded-full"
                                        title="Download Video"
                                      >
                                        <i className="fa-solid fa-download text-white text-lg"></i>
                                      </Link>
                                    </div>
                                  ) : (
                                    // ✅ Show file icon + clickable name + download button for other files
                                    <div className="flex items-center rounded-md bg-gray-200 shadow-md shadow-gray-500 w-[100%] py-4 px-4">
                                      {/* File icon */}
                                      <i className="fa-solid fa-file text-gray-500 text-3xl pr-2"></i>
                                      {/* File name opens in new tab */}
                                      <Link
                                        to={msg.fileUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm px-3 w-fit flex items-center"
                                      >
                                        {msg.fileName}
                                      </Link>
                                      {/* Download Icon for Files */}
                                      <Link
                                        onClick={() =>
                                          handleDownload(
                                            msg.fileUrl,
                                            msg.fileName
                                          )
                                        }
                                        download={msg.fileName}
                                        className="ml-auto text-gray-600 hover:text-black"
                                        title="Download File"
                                      >
                                        <i className="fa-solid fa-download text-2xl"></i>
                                      </Link>
                                    </div>
                                  )}
                                </div>
                              ) : msg.content === "" ? (
                                <p className="text-sm font-normal text-gray-500 italic text-start">
                                  You deleted this message
                                </p>
                              ) : (
                                <p className="text-sm font-normal py-2.5 text-gray-900 dark:text-white whitespace-pre-wrap break-words w-full text-start">
                                  {msg.content &&
                                  /^(http|https):\/\//.test(msg.content) ? (
                                    // If the message content is a link, make it clickable
                                    <Link
                                      to={msg.content}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-blue-500 underline"
                                    >
                                      {msg.content}
                                    </Link>
                                  ) : (
                                    // Otherwise, just display the message content
                                    msg.content
                                  )}
                                </p>
                              )}

                              <span className="text-sm font-normal text-gray-500 dark:text-gray-400 text-end w-full">
                                {msg.sentAt}
                              </span>
                              {dropdown.visible &&
                                (msgContent == "" ? (
                                  <div
                                    ref={dropdownRef}
                                    className="absolute bg-gray-100  border rounded-lg py-2 w-40 z-[999]"
                                    style={{
                                      top: dropdown.y,
                                      left: dropdown.x,
                                    }}
                                  >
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
                                ) : (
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
                                ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className=" w-full max-w-[350px] my-2  leading-1.5 p-4 border-gray-200 bg-gray-100 rounded-e-xl rounded-es-xl dark:bg-gray-700">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse justify-between w-full text-gray-500">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                              {msg.senderName}
                            </span>
                          </div>

                          {msg.fileName ? (
                            <div
                              key={index}
                              className="flex items-center space-x-4 p-2 border-b last:border-0 w-full h-full"
                            >
                              {[".png", ".jpg", ".jpeg", ".gif", ".webp"].some(
                                (ext) => msg.type.endsWith(ext)
                              ) ? (
                                // ✅ Show image preview with download button
                                <div className="relative">
                                  <img
                                    src={msg.fileUrl}
                                    alt={msg.fileName}
                                    className="w-full h-full object-cover rounded cursor-pointer"
                                    onClick={() =>
                                      handleImageClick(msg.fileUrl)
                                    }
                                  />
                                  {/* Download Icon for Images */}
                                  <Link
                                    onClick={() =>
                                      handleDownload(msg.fileUrl, msg.fileName)
                                    }
                                    download={msg.fileUrl}
                                    className="absolute top-2 right-2 bg-black/50 p-2 rounded-full"
                                    title="Download Image"
                                  >
                                    <i className="fa-solid fa-download text-white text-lg"></i>
                                  </Link>
                                </div>
                              ) : msg.type.endsWith(".mp3") ||
                                msg.type.endsWith(".wav") ? (
                                <div className="bg-gray-200 shadow-md shadow-gray-500 rounded-full">
                                  <audio controls>
                                    <source
                                      src={msg.fileUrl}
                                      type="audio/wav"
                                    />
                                  </audio>
                                </div>
                              ) : /\.(mp4|avi|mkv|mov|webm|flv|wmv)$/i.test(
                                  msg.type
                                ) ? (
                                <div className="relative">
                                  <video
                                    controls
                                    className="w-full h-auto rounded"
                                  >
                                    <source
                                      src={msg.fileUrl}
                                      type={`video/${msg.type
                                        .split(".")
                                        .pop()}`}
                                    />
                                  </video>
                                  {/* Download Icon for Videos */}
                                  <Link
                                    onClick={() =>
                                      handleDownload(msg.fileUrl, msg.fileName)
                                    }
                                    download={msg.fileName}
                                    className="absolute top-2 right-2 bg-black/50 p-2 rounded-full"
                                    title="Download Video"
                                  >
                                    <i className="fa-solid fa-download text-white text-lg"></i>
                                  </Link>
                                </div>
                              ) : (
                                <div className="flex items-center rounded-md bg-gray-200 shadow-md shadow-gray-500 w-[100%] py-4 px-4">
                                  {/* File icon */}
                                  <i className="fa-solid fa-file text-gray-500 text-3xl pr-2"></i>
                                  {/* File name opens in new tab */}
                                  <Link
                                    to={msg.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm px-3 w-fit flex items-center"
                                  >
                                    {msg.fileName}
                                  </Link>
                                  {/* Download Icon for Files */}
                                  <Link
                                    onClick={() =>
                                      handleDownload(msg.fileUrl, msg.fileName)
                                    }
                                    download={msg.fileName}
                                    className="ml-auto text-gray-600 hover:text-black"
                                    title="Download File"
                                  >
                                    <i className="fa-solid fa-download text-2xl"></i>
                                  </Link>
                                </div>
                              )}
                            </div>
                          ) : msg.content == "" ? (
                            <p className="text-sm font-normal text-gray-500 italic text-start">
                              This message is deleted{" "}
                            </p>
                          ) : (
                            <p className="text-sm font-normal py-2.5 text-gray-900 dark:text-white whitespace-pre-wrap break-words w-full text-start">
                              {msg.content &&
                              /^(http|https):\/\//.test(msg.content) ? (
                                <Link
                                  to={msg.content}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-500 underline"
                                >
                                  {msg.content}
                                </Link>
                              ) : (
                                msg.content
                              )}
                            </p>
                          )}

                          <div className="text-sm font-normal text-gray-500 dark:text-gray-400 text-end w-full">
                            {msg.sentAt}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="pt-56 pb-64 h-[523px] w-full text-center">
                      Send the first message
                    </p>
                  )}
                </div>
                <div className="flex items-center px-2 align-self-end relative">
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className="cursor-pointer text-xl mr-2 mt-1 bg-[#8acde2] rounded-full w-9 h-9"
                  >
                    <i
                      className={`fa-solid ${
                        isRecording ? "fa-stop-circle" : "fa-microphone"
                      } text-white`}
                    ></i>
                  </button>

                  <input
                    id="message-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  <input
                    name="message"
                    type="text"
                    placeholder="Type a message or attach a file"
                    className="rounded-full w-full border-[#93cee0] mb-2 focus:ring-0 focus:border-[#93cee0] focus:shadow-[#93cee0] focus:shadow-md focus:outline-none px-4 pr-20"
                    required
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (
                          inputMessage.trim() ||
                          selectedFiles.length > 0 ||
                          voiceMessage
                        ) {
                          handleSendMessage(
                            inputMessage,
                            selectedFiles,
                            voiceMessage
                          );
                          setInputMessage("");
                          setSelectedFiles([]);
                          setVoiceMessage(null);
                        }
                      }
                    }}
                  />

                  {/* Attach File Icon */}
                  <label
                    htmlFor="message-upload"
                    className="absolute right-12 cursor-pointer"
                  >
                    <i className="fa-solid fa-paperclip text-[#8acde2] text-xl mt-2"></i>
                  </label>

                  <i
                    onClick={() => {
                      if (
                        inputMessage.trim() ||
                        selectedFiles.length > 0 ||
                        voiceMessage
                      ) {
                        handleSendMessage(
                          inputMessage,
                          selectedFiles,
                          voiceMessage
                        );
                        setInputMessage("");
                        setSelectedFiles([]);
                        setVoiceMessage(null);
                      }
                    }}
                    className="fa-solid cursor-pointer fa-arrow-up absolute right-6 text-[#8acde2] mt-1"
                  ></i>

                  {voiceMessage && (
                    <div className="absolute bottom-12 bg-white shadow-md p-2 rounded-lg flex flex-col max-w-fit">
                      <div className="flex items-center space-x-2 p-1 border-b last:border-0 w-[450px]">
                        <audio className="w-[300px]" controls>
                          <source
                            src={URL.createObjectURL(voiceMessage)}
                            type="audio/wav"
                          />
                        </audio>
                        <div className="text-sm text-gray-700 truncate w-[100px]">
                          Voice Message
                        </div>
                        <button
                          onClick={() => setVoiceMessage(null)}
                          className="text-red-500 text-sm font-bold"
                        >
                          ✖
                        </button>
                      </div>
                    </div>
                  )}

                  {selectedFiles.length > 0 && (
                    <div className="absolute bottom-12 bg-white shadow-md p-2 rounded-lg flex flex-col w-fit max-w-xs">
                      {selectedFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2 p-1 border-b last:border-0"
                        >
                          {file.type.startsWith("image") ? (
                            <img
                              src={URL.createObjectURL(file)}
                              alt="preview"
                              className="w-16 h-16 object-cover rounded"
                            />
                          ) : file.type.startsWith("video") ? (
                            <video
                              className="w-fit h-fit object-cover rounded"
                              controls
                            >
                              <source src={URL.createObjectURL(file)} />
                            </video>
                          ) : (
                            <i className="fa-solid fa-file text-gray-500 text-2xl"></i>
                          )}
                          <div className="text-sm text-gray-700 truncate w-96">
                            {file.name}
                          </div>
                          <button
                            onClick={() => setSelectedFiles([])}
                            className="text-red-500 text-sm font-bold"
                          >
                            ✖
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {inputMessage &&
                    !selectedFiles.length &&
                    !voiceMessage &&
                    /^(http|https):\/\//.test(inputMessage) && (
                      <div className="absolute bottom-12 bg-white shadow-md p-2 rounded-lg max-w-fit">
                        <Link
                          to={inputMessage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 underline"
                        >
                          {inputMessage}
                        </Link>
                      </div>
                    )}
                </div>
              </div>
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
      <Modal
        show={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        className="flex items-center justify-center p-0"
      >
        <div className="max-w-6xl w-full bg-white rounded-lg shadow-lg p-4">
          <Modal.Header />
          <Modal.Body className="flex justify-center">
            <img
              src={modalImage}
              className="max-w-full max-h-[90vh] object-contain"
            />
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
}
