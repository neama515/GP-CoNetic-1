import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CiCircleRemove } from "react-icons/ci";
import { usercontext } from "../../Components/UserContext/UserContext";
import { useNavigate, useParams } from "react-router-dom";
import BoardNav from "../../Components/BoardNav/BoardNav";
import person from '../../Images/image.png';
import { FaStar, FaRegStar } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "../../CSS/Members/Members.module.scss";

export default function Members() {
  const navigate = useNavigate(); 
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
  const [openFeedbackModal, setOpenFeedbackModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedMemberForFeedback, setSelectedMemberForFeedback] = useState(null);

  const getGivenFeedbacks = () => {
    const feedbacks = localStorage.getItem(`feedbacks_${user?.id}`);
    return feedbacks ? JSON.parse(feedbacks) : {};
  };

  const setGivenFeedbacks = (feedbacks) => {
    localStorage.setItem(`feedbacks_${user?.id}`, JSON.stringify(feedbacks));
  };

  async function fetchMembers() {
    try {
      const response = await axios.get(
        `http://localhost:5017/api/Board/GetMembersOfProject?Id=${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data) {
        setProjectOwner(response.data.createdBy);
        setMembers(Array.isArray(response.data.members) ? response.data.members : []);
      }

      setLoading(false);
    } catch (err) {
      console.error("Error fetching members:", err.response?.data || err);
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
      toast.success("Member removed successfully!");
    } catch (err) {
      console.error("Error removing member:", err.response?.data || err);
      toast.error("Failed to remove member");
    }

    setShowConfirm(false);
  }

  const handleSubmitFeedback = async () => {
    if (!selectedMemberForFeedback) return;
    
    try {
      await axios.post(
        "http://localhost:5017/api/Profile/AddComment",
        { 
          content: comment, 
          rating: rating, 
          receiverId: selectedMemberForFeedback,
          projectId: projectId
        }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const feedbacks = getGivenFeedbacks();
      feedbacks[`${projectId}_${selectedMemberForFeedback}`] = true;
      setGivenFeedbacks(feedbacks);

      toast.success("Feedback submitted successfully!");
      setOpenFeedbackModal(false);
      setRating(0);
      setComment("");
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error("Failed to submit feedback. Please try again.");
    }
  };

  useEffect(() => {
    if (token) fetchMembers();
  }, [projectId, token]);

  return (
    <>
      <BoardNav />
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="max-w-4xl mx-auto mt-6 p-6 bg-white shadow-md rounded-lg">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Project Members</h2>

        {loading ? (
          <div className="flex flex-col space-y-4">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="h-14 bg-gray-200 animate-pulse rounded-md"></div>
            ))}
          </div>
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : members.length === 0 ? (
          <div className="flex flex-col items-center mt-6">
            <img src={person} alt="No members" className="w-32 h-32" />
            <p className="text-gray-500 text-lg mt-2">No members found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-gray-100 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <img
                    className="w-12 h-12 rounded-full border border-gray-300 cursor-pointer"
                    src={member.image || person}
                    alt={member.fullName}
                    onError={(e) => (e.target.src = person)}
                    onClick={() => navigate(`/profile/${member.id}`)}
                  />
                  <div>
                    <p className="text-lg font-medium text-gray-800">{member.fullName}</p>
                    {member.averageRating && (
                      <div className="flex items-center gap-1">
                        <FaStar className="text-yellow-400 text-sm"/>
                        <span className="text-gray-600 text-sm">
                          {member.averageRating.toFixed(1)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {user?.fullName?.trim().toLowerCase() === projectOwner?.trim().toLowerCase() ? (
                    user?.id !== member.id && (
                      getGivenFeedbacks()[`${projectId}_${member.id}`] ? (
                        <button 
                          disabled
                          className="place-self-center my-3 text-sm text-gray-400 cursor-not-allowed"
                          title="You have already given feedback to this member"
                        >
                          Feedback Given
                        </button>
                      ) : (
                        <button 
                          onClick={() => {
                            setSelectedMemberForFeedback(member.id);
                            setOpenFeedbackModal(true);
                          }}
                          className="place-self-center my-3 text-sm hover:text-[#639eb0] transition-all"
                        >
                          Give Feedback
                        </button>
                      )
                    )
                  ) : (
                    member.fullName?.trim().toLowerCase() === projectOwner?.trim().toLowerCase() && (
                      getGivenFeedbacks()[`${projectId}_${member.id}`] ? (
                        <button 
                          disabled
                          className="place-self-center my-3 text-sm text-gray-400 cursor-not-allowed"
                          title="You have already given feedback to this member"
                        >
                          Feedback Given
                        </button>
                      ) : (
                        <button 
                          onClick={() => {
                            setSelectedMemberForFeedback(member.id);
                            setOpenFeedbackModal(true);
                          }}
                          className="place-self-center my-3 text-sm hover:text-[#639eb0] transition-all"
                        >
                          Give Feedback
                        </button>
                      )
                    )
                  )}

                  {user?.fullName?.trim().toLowerCase() === projectOwner?.trim().toLowerCase() &&
                    user?.id !== member.id && ( 
                      <CiCircleRemove
                        className="text-2xl text-red-500 cursor-pointer hover:text-red-700"
                        onClick={() => handleRemoveClick(member.id)}
                        title="Remove member"
                      />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h2 className="text-xl font-semibold text-red-600 mb-3">Remove Member?</h2>
            <p className="text-gray-600 mb-4">Are you sure you want to remove this member? This action cannot be undone.</p>
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setShowConfirm(false)} 
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={removeMember}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {openFeedbackModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md border border-gray-200">
            <div className="flex items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold text-gray-900">
                Give Feedback
              </h3>
              <button
                type="button"
                onClick={() => {
                  setOpenFeedbackModal(false);
                  setRating(0);
                  setComment("");
                }}
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                </svg>
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex flex-col items-center">
                <p className="text-gray-700 mb-2">How is your experience working with this member?</p>
                <div className="flex mt-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => setRating(star)}
                      className={`cursor-pointer text-2xl mx-1 ${
                        star <= rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                    >
                      {star <= rating ? <FaStar /> : <FaRegStar />}
                    </span>
                  ))}
                </div>
                <textarea
                  placeholder="What are the main reasons for your rating? (Optional)"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className={`${styles.inputField_pass} w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  rows="4"
                />
              </div>
            </div>
            
            <div className="flex items-center p-6 space-x-2 border-t border-gray-200 rounded-b">
              <button
                onClick={() => {
                  setOpenFeedbackModal(false);
                  setRating(0);
                  setComment("");
                }}
                className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitFeedback}
                disabled={rating === 0}
                className={`${styles.feedback_Button} text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center ${
                  rating === 0 ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}