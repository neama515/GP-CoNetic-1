import React, { useEffect, useState } from 'react';
import styles from "../../CSS/Connections/Requests.module.scss";
import { BsThreeDots, BsBookmarkStarFill, BsPersonXFill } from 'react-icons/bs';
import { BiSearchAlt, BiShare } from 'react-icons/bi';
import { SiMinutemailer } from 'react-icons/si';
import { ImBlocked } from 'react-icons/im';
import Profile_nav from '../Profile_nav/Profile_nav';
import { Dropdown } from 'flowbite-react';
import axios from 'axios';
import { debounce } from 'lodash';
import { Link } from 'react-router-dom';

export default function FriendsRequests() {
   const [tap, setTap] = useState('connections');
    const [connections, setConnections] = useState([]);
     const [searchQuery, setSearchQuery] = useState('');
     const [loading, setLoading] = useState(false);
     const [sortByDate, setSortByDate] = useState(false);
   const [orderByDescending, setOrderByDescending] = useState(false);


   useEffect(() => {
    fetchConnections();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      fetchConnections();
    } else {
      fetchSearchResults();
    }
  }, [searchQuery]);


  useEffect(() => {
    fetchSort();
  }, [sortByDate, orderByDescending]);

  const fetchConnections = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      // if (!token) {
      //   console.error("No token found in localStorage");
      //   return;
      // }
      const response = await fetch('http://localhost:5017/api/Connections/get-requests', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setConnections(data);
    } catch (error) {
      console.error('Error fetching connections:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `http://localhost:5017/api/Connections/search-requests?name=${searchQuery}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      setConnections(response.data);
    } catch (error) {
      console.error('Error fetching search results:', error);
    } finally {
      setLoading(false);
    }
  };
   // Debounce function to reduce API calls while typing
    const handleSearch = debounce((name) => {
      setSearchQuery(name);
    }, 500);

    const fetchSort = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
    
        if (!token) {
          console.error("No token found in localStorage");
          return;
        }
    
        // Construct API URL with sorting parameters
        const url = `http://localhost:5017/api/Connections/Sort-requests?orderByDescending=${orderByDescending}&sortByDate=${sortByDate}`;
    
        const response = await axios.get(url, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
    
        setConnections(response.data);
      } catch (error) {
        console.error('Error fetching sorted connections:', error);
      } finally {
        setLoading(false);
      }
    };


  const handleAcceptRequest = async (senderId) => {
    try {
      const token = localStorage.getItem('token'); // ✅ Get token
  
      if (!token) {
        console.error("No token found in localStorage");
        return;
      }
  
      const response = await axios.post(
        `http://localhost:5017/api/Connections/accept-request/${senderId}`, 
        {}, // Empty body for POST request
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
  
      console.log("Request accepted:", response.data);
  
      // ✅ Remove accepted request from state
      setConnections((prev) => prev.filter(conn => conn.id !== senderId));
  
    } catch (error) {
      console.error('Error accepting request:', error);
    }
  };
  const handleRejectRequest = async (senderId) => {
    try {
      const token = localStorage.getItem('token'); // ✅ Get token
  
      if (!token) {
        console.error("No token found in localStorage");
        return;
      }
  
      const response = await axios.delete(
        `http://localhost:5017/api/Connections/reject-request/${senderId}`, 
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
  
      console.log("Request rejected:", response.data);
  
      // ✅ Remove rejected request from state
      setConnections((prev) => prev.filter(conn => conn.id !== senderId));
  
    } catch (error) {
      console.error('Error rejecting request:', error);
    }
  };

  
  
  return <>
   <div>
      <div className={styles.Section}>
        <div className={styles.connection}>{connections.length} Requests</div>
        <div className={styles.sortsearch}>
          <div className={styles.sort}> 
                   <Dropdown label=" Sort by" inline>
                  <Dropdown.Item onClick={() => { 
                      setSortByDate(false);
                      setOrderByDescending(false);
                      fetchSort(false, false);
                  
                    }}>Date</Dropdown.Item>
                                      <Dropdown.Item  onClick={() => { 
                                          setSortByDate(false);
                      setOrderByDescending(false);
                      fetchSort(false, false);}} >Name</Dropdown.Item>

                              </Dropdown>
                            </div>
                            <div className={styles.seaicon}>
                              <input type='search' placeholder="Search connections" className="outline-none" onChange={(e) => handleSearch(e.target.value)}/>
                              <BiSearchAlt style={{ cursor: 'pointer' }} />
                            </div>
                          </div>
                        </div>
                        {loading ? (
        <div role="status">
        <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
        </svg>
        <span class="sr-only">Loading...</span>
    </div> ) : 
        connections.length === 0 ? (
          <div className={styles.nofound}> No requests</div>
        ) : (
          <div className={styles.scroll}> { connections.map((friend) => (<div key={friend.id}>
            <hr styles={{ color: "black", paddingTop: "20px" }} />
            <div className={styles.Section2}>

            <Link to={`/profile/${friend.id}`}>
                <div className={styles.imginfo}>
                  <div className={styles.Sec1}>
                    <img
                      className={styles.img}
                      src={`${friend.image}`}
                    ></img>
                  </div>
                  <div className={styles.Sec2}>
                    <div className={styles.namelastseen}> <div className={styles.name}>{friend.firstName} {friend.lastName}</div></div>
                    <div className={styles.job} >{friend.jobRole} </div>
                    <div className={styles.location}>{friend.country}</div>
                  </div>

                </div>
              </Link>
              <div className={styles.secbtn3}>
                <div className={styles.iconbutton} >
                  <div><button className={styles.MassegeBtn} onClick={() =>handleAcceptRequest(friend.id)}>Accept</button></div>
                  <div><button className={styles.MassegeBtn} onClick={() => handleRejectRequest(friend.id)}>Reject</button></div>
                  <div><button className={styles.MassegeBtn2}><SiMinutemailer /></button></div>


                </div>
              </div>
            </div>
          </div>
          )
          )}</div>)}

    </div>
            
    
    </>
}

