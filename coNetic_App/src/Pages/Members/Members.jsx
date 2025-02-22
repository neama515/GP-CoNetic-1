import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import styles from "../../CSS/Members/Members.module.scss";
import { AiOutlinePlus } from "react-icons/ai";
import { CiCircleRemove } from "react-icons/ci";
import Profile_nav from "../../Components/Profile_nav/Profile_nav";
import { usercontext } from "../../Components/UserContext/UserContext";
import { useParams } from "react-router-dom";

export default function Members() {
  const { setToken } = useContext(usercontext);
  const token = localStorage.getItem("token");
  const { projectId } = useParams(); // Get projectId from URL
//   console.log("Retrieved Project ID:", projectId);

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch members from API for a specific project
  async function fetchMembers() {
    try {
      const response = await axios.get(
        `http://localhost:5017/api/Board/GetMembersOfProject?Id=${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      
      console.log("API Response:", response.data); // Log the entire response
      
      setMembers(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching members:", err.response?.data || err);
      setError("Failed to load members.");
      setLoading(false);
    }
  }
  
  // Fetch members when the component mounts
  useEffect(() => {
    fetchMembers();
  }, [projectId]);

  return (
    <>
      <Profile_nav />
      <div className={styles.Root}>
        <div className={styles.text}>Project Members</div>
        <hr />

        {loading ? (
         <div class="text-center pt-4">
         <div role="status">
             <svg aria-hidden="true" class="inline w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                 <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
             </svg>
             <span class="sr-only">Loading...</span>
         </div>
     </div>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : members.length === 0 ? (
          <p className="text-center text-gray-500">No members found.</p>
        ) : (
          <div className={styles.col}>
            {members.map((member) => (
              <div key={member.id} className={styles.secs2}>
                <img
                  className={styles.Img}
                  src={member.image || "/default-avatar.png"}
                  alt={member.name}
                />
                <div className={styles.coll}>
                  <div className={styles.text2}>{member.fullName}</div>
                  {/* <div className={`${styles.text3} text-[#959595]`}>
                    {member.email}
                  </div> */}
                </div>
                <div className={styles.Icon}>
                  <CiCircleRemove className="cursor-pointer text-red-500 hover:text-red-700" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
