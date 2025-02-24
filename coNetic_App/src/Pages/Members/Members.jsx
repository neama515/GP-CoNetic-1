import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import styles from "../../CSS/Members/Members.module.scss";
import { AiOutlinePlus } from "react-icons/ai";
import { CiCircleRemove } from "react-icons/ci";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { usercontext } from "../../Components/UserContext/UserContext";
import { useParams } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Board from "../Board/Board";
import BoardNav from "../../Components/BoardNav/BoardNav";

export default function Members() {
  const { setToken } = useContext(usercontext);
  const token = localStorage.getItem("token");
  const { projectId } = useParams(); 
  const { user } = useContext(usercontext);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [projectOwner, setProjectOwner] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
const [selectedMember, setSelectedMember] = useState(null);

  async function fetchMembers() {
    try {
      const response = await axios.get(
        `http://localhost:5017/api/Board/GetMembersOfProject?Id=${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
  
      console.log("API Response:", response.data);
      console.log("User from Context:", user);
console.log("User Name from Context:", user?.name);
console.log("Project Owner from API:", projectOwner);

  
      if (response.data) {
        setProjectOwner(response.data.createdBy);
      }
  
      if (Array.isArray(response.data.members)) {
        setMembers(response.data.members);
      } else {
        console.error("Unexpected API response format:", response.data);
        setMembers([]);
      }
  
      setLoading(false);
    } catch (err) {
      console.error("Error fetching members:", err.response?.data || err);
      // setError("Failed to load members.");
      setLoading(false);
    }
  }


function handleRemoveClick(memberId) {
  setSelectedMember(memberId);
  setShowConfirm(true);
}


async function removeMember() {
  if (!selectedMember) return;

  try {
    await axios.delete(
      `http://localhost:5017/api/Board/DeleteMember?ProjectId=${projectId}&MemberId=${selectedMember}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setMembers((prev) => prev.filter((m) => m.id !== selectedMember));
  } catch (err) {
    console.error("Error removing member:", err.response?.data || err);
  }

  setShowConfirm(false);
}

   
  useEffect(() => {
    fetchMembers();
  }, [projectId]);

  return (
    <> 
      <BoardNav/>
      <div clasName={styles.Root}>
        <div className={styles.text}>Project Members</div>
        <hr />
        {loading ? (
          <div className="text-center pt-4">
            <div role="status">
              <svg
                aria-hidden="true"
                className="inline w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : members.length === 0 ? (
          <p className="text-center text-gray-500">No members found.</p>
        ) : (
          <div className={styles.col}>
            {Array.isArray(members) && members.length > 0 ? (
              members.map((member) => (
                <div key={member.id} className={styles.secs2}>
                  <img
                    className={styles.Img}
                    src={member.image || "/default-avatar.png"}
                    alt={member.fullName}
                  />
                  <div className={styles.coll}>
                    <div className={styles.text2}>{member.fullName}</div>
                  </div>
  
                  <div className={styles.Icon}>
                    {user?.fullName?.trim().toLowerCase() === projectOwner?.trim().toLowerCase() && (
                      <CiCircleRemove
                        className="cursor-pointer text-red-500 hover:text-red-700"
                        onClick={() => handleRemoveClick(member.id)}
                      />
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">No members found.</p>
            )}
          </div>
        )}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Confirm Removal</h2>
            <p>Are you sure you want to remove this member?</p>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowConfirm(false)}
                className="mr-2 px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={removeMember}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}  