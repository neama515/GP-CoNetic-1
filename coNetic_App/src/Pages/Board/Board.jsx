
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from "../../CSS/Board/Board.module.scss";
import { FaEllipsisV } from 'react-icons/fa';
import Dropdown from 'react-bootstrap/Dropdown';
import BoardNav from '../../Components/BoardNav/BoardNav';

export default function Board() {
  const [sections, setSections] = useState([]);
  const [newTasks, setNewTasks] = useState({});
  const [editingSection, setEditingSection] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [updatedTaskName, setUpdatedTaskName] = useState("");
  const [showAddTaskInput, setShowAddTaskInput] = useState({});
  const [showModal, setShowModal] = useState(false); 
  const [selectedTask, setSelectedTask] = useState(null); 
  const [subtasks, setSubtasks] = useState({});
  const [newSubtaskName, setNewSubtaskName] = useState("");
  const [showSubtaskInput, setShowSubtaskInput] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  // to get all sections
  async function fetchTasks() {
    try {
      const token = localStorage.getItem("token");
      const projectId = localStorage.getItem("selectedProjectId");

      if (!projectId) {
        console.error("ProjectId not found. Please select a project first.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5017/api/Board/GetAllSections?ProjectId=${projectId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const apiSections = response.data || [];
      setSections(apiSections);
    } catch (err) {
      console.error("Error fetching tasks:", err.response?.data || err.message);
    }
  }

  // to add new section
  async function addSection(sectionData) {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('No token found. Please login first.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:5017/api/Board/AddSection',
        sectionData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log('Section added successfully:', response.data);
      return response.data;
    } catch (err) {
      console.error('Error adding section:', err.response?.data || err.message);
      throw err;
    }
  }

  async function handleAddSection() {
    const sectionName = prompt('Enter the name of the new section:');

    if (!sectionName) {
      alert('Section name is required.');
      return;
    }

    const projectId = localStorage.getItem('selectedProjectId');

    if (!projectId) {
      console.error('ProjectId not found. Please select a project first.');
      return;
    }

    const newSection = {
      id: `section-${Date.now()}`,
      projectId: projectId,
      name: sectionName,
      tasks: [],
    };

    try {
      const addedSection = await addSection(newSection);
      console.log('Added Section:', addedSection);
      setSections([...sections, addedSection]);
    } catch (err) {
      console.error('Failed to add section:', err);
    }
  }

  // to delete section
  async function handleDeleteSection(sectionId) {
    console.log('Deleting section with ID:', sectionId);

    try {
      await axios.delete(
        `http://localhost:5017/api/Board/DeleteSection?SectionId=${sectionId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      console.log('Section deleted successfully');

      setSections((prevSections) => prevSections.filter((section) => section.id !== sectionId));
    } catch (err) {
      console.error('Error deleting section:', err.response?.data || err.message);
      alert('Failed to delete section. Please try again.');
    }
  }

  // to add tasks
  async function addTask(sectionId, taskName) {
    if (!taskName || taskName.trim() === "") {
      alert("Task name is required.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      console.error("No token found. Please login first.");
      return;
    }

    const section = sections.find((sec) => sec.id === sectionId);
    if (!section) {
      console.error("Section not found:", sectionId);
      alert("Section not found!");
      return;
    }

    try {
      const newTaskData = {
        sectionId: section.id,
        name: taskName.trim(),
        description: "Task description",
        startDate: new Date().toISOString().split("T")[0],
        dueDate: new Date().toISOString().split("T")[0],
        isCompleted: false,
      };

      const response = await axios.post(
        "http://localhost:5017/api/Board/AddTask",
        newTaskData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const addedTask = response.data;

      setSections((prevSections) =>
        prevSections.map((sec) =>
          sec.id === section.id ? { ...sec, tasks: [...sec.tasks, addedTask] } : sec
        )
      );

      setNewTasks((prevTasks) => ({ ...prevTasks, [sectionId]: "" }));
      setShowAddTaskInput((prev) => ({ ...prev, [sectionId]: false }));
    } catch (err) {
      console.error("Error adding task:", err.response?.data || err.message);
      alert("Failed to add task. Please try again.");
    }
  }

  // to edit task
  async function editTask(taskId, updatedTaskData) {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5017/api/Board/EditTask",
        { id: taskId, ...updatedTaskData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Task updated successfully:", response.data);

      setSections((prevSections) =>
        prevSections.map((section) => ({
          ...section,
          tasks: section.tasks.map((task) =>
            task.id === taskId ? { ...task, ...updatedTaskData } : task
          ),
        }))
      );
    } catch (err) {
      console.error("Error editing task:", err.response?.data || err.message);
      alert("Failed to edit task. Please try again.");
    }
  }

  // to get task info
  async function fetchTaskById(taskId) {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found. Please login first.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5017/api/Board/GetTaskById?TaskId=${taskId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Fetched Task:", response.data);
      return response.data;
    } catch (err) {
      console.error("Error fetching task by ID:", err.response?.data || err.message);
    }
  }

  const fetchSubtasks = async (taskId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:5017/api/Board/GetSubtasks?TaskId=${taskId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubtasks((prev) => ({ ...prev, [taskId]: response.data || [] }));
    } catch (err) {
      console.error("Error fetching subtasks:", err.response?.data || err.message);
    }
  };
  // Function to handle task click and open modal
  const handleTaskClick = async (taskId) => {
    const task = await fetchTaskById(taskId);
    if (task) {
      setSelectedTask(task);
      setShowModal(true);
      await fetchSubtasks(taskId); 
    }
  };
  const addSubtask = async (taskId) => {
    if (!newSubtaskName.trim()) {
      alert("Subtask name is required.");
      return;
    }
  
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5017/api/Board/AddSubtask",
        { taskId, name: newSubtaskName, isCompleted: false },
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
      );
  
      setSubtasks((prev) => ({
        ...prev,
        [taskId]: [...(prev[taskId] || []), response.data]
      }));
  
      setNewSubtaskName("");
      setShowSubtaskInput(false);
    } catch (err) {
      console.error("Error adding subtask:", err.response?.data || err.message);
    }
  };
  

  return  <>
      <BoardNav />
      <div className={`${style.boardListContainer} flex-wrap`}>
        <div className={style.boardList}>
          {sections.map((section) => (
            <div className={`${style.boardSection}`} key={section.id}>
              <div className="flex justify-between">
                <h2 className="w-[95%]">{section.name}</h2>
                <div>
                  <Dropdown>
                    <Dropdown.Toggle variant="light" id="dropdown-basic">
                      <FaEllipsisV />
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="flex flex-col">
                      <Dropdown.Item
                        onClick={() => {
                          setEditingSection(section.id);
                        }}
                      >
                        Edit
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => handleDeleteSection(section.id)}
                      >
                        Delete
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>

              {section.tasks &&
                section.tasks.map((task) => (
                  <div
                    key={task.id}
                    className={style.taskCard}
                    onClick={() => handleTaskClick(task.id)}
                  >
                    {editingTaskId === task.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          className={style.inputField_pass}
                          value={updatedTaskName}
                          onChange={(e) => setUpdatedTaskName(e.target.value)}
                          autoFocus
                        />
                        <button
                          className="text-sm text-[#639eb0] font-semibold"
                          onClick={() => {
                            editTask(task.id, { name: updatedTaskName });
                            setEditingTaskId(null);
                          }}
                        >
                          OK
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-between">
                        <p>{task.name}</p>
                        <button
                          className="text-sm text-[#639eb0]"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingTaskId(task.id);
                            setUpdatedTaskName(task.name);
                          }}
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))}

              {showAddTaskInput[section.id] ? (
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="text"
                    value={newTasks[section.id] || ""}
                    onChange={(e) =>
                      setNewTasks({ ...newTasks, [section.id]: e.target.value })
                    }
                    placeholder="Enter task name"
                    className={style.inputField_pass}
                    autoFocus
                  />
                  <button
                    className="text-sm text-[#639eb0] font-semibold"
                    onClick={() => addTask(section.id, newTasks[section.id])}
                  >
                    OK
                  </button>
                </div>
              ) : (
                <button
                  className="mt-2 text-[#639eb0]"
                  onClick={() => {
                    setShowAddTaskInput((prev) => ({
                      ...prev,
                      [section.id]: true,
                    }));
                    setNewTasks((prevTasks) => ({
                      ...prevTasks,
                      [section.id]: "",
                    }));
                  }}
                >
                  + Add a card
                </button>
              )}
            </div>
          ))}

          <button className={style.addSectionButton} onClick={handleAddSection}>
            + Add Another Section
          </button>
        </div>

        {showModal && selectedTask && (
          <div
            id="default-modal"
            tabIndex="-1"
            aria-hidden="true"
            className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
          >
            <div className="relative p-4 w-full max-w-2xl max-h-full">
              <div className="relative bg-white rounded-lg shadow-sm">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b rounded-t">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Edit Task
                  </h3>
                  <button
                    type="button"
                    className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 inline-flex justify-center items-center"
                    onClick={() => setShowModal(false)}
                  >
                    <svg
                      className="w-3 h-3"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 14 14"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                      />
                    </svg>
                    <span className="sr-only">Close modal</span>
                  </button>
                </div>

                {/* Body */}
                <div className="flex flex-row">
                  <div>
                    <div className="p-4 space-y-4">
                      <label className="block">
                        <span className="text-gray-700 font-semibold">
                          Task Name:{" "}
                        </span>
                        <input
                          type="text"
                          className={`${style.inputField_pass}`}
                          value={selectedTask.name}
                          onChange={(e) =>
                            setSelectedTask({
                              ...selectedTask,
                              name: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label className="block">
                        <span className="text-gray-700 font-semibold">
                          Description:
                        </span>
                        <textarea
                          className={`${style.inputField_pass}`}
                          rows="3"
                          value={selectedTask.description}
                          onChange={(e) =>
                            setSelectedTask({
                              ...selectedTask,
                              description: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label className="block">
                        <span className="text-gray-700 font-semibold">
                          Start Date:
                        </span>
                        <input
                          type="date"
                          className={`${style.inputField_pass}`}
                          value={selectedTask.startDate}
                          onChange={(e) =>
                            setSelectedTask({
                              ...selectedTask,
                              startDate: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label className="block">
                        <span className="text-gray-700 font-semibold">
                          Due Date:
                        </span>
                        <input
                          type="date"
                          className={`${style.inputField_pass}`}
                          value={selectedTask.dueDate}
                          onChange={(e) =>
                            setSelectedTask({
                              ...selectedTask,
                              dueDate: e.target.value,
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                  <div></div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end p-4 border-t border-gray-200 rounded-b">
                  <button
                    type="button"
                    className="text-gray-500 bg-gray-200 hover:bg-gray-300 rounded-lg px-4 py-2 mr-2"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className={`${style.save_btn}`}
                    onClick={() => editTask(selectedTask.id, selectedTask)}
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  
}