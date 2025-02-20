import React, { useEffect, useState } from 'react';
import styles from "../../CSS/Connections/Connections.module.scss";
import { BsThreeDots, BsBookmarkStarFill, BsPersonXFill } from 'react-icons/bs';
import { BiSearchAlt, BiShare } from 'react-icons/bi';
import { SiMinutemailer } from 'react-icons/si';
import { ImBlocked } from 'react-icons/im';
import Profile_nav from '../Profile_nav/Profile_nav';
import { Dropdown } from 'flowbite-react';
import axios from 'axios';
import { debounce } from 'lodash';
import FriendsRequests from './FriendsRequests';
import BlockedUsers from './BlockedUsers';
import { Link, useNavigate } from 'react-router-dom';


export default function Connections() {
  const [tap, setTap] = useState('connections');
  const [connections, setConnections] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [sortByDate, setSortByDate] = useState(false);
const [orderByDescending, setOrderByDescending] = useState(false);



useEffect(() => {
    if (searchQuery.trim() === '') {
      fetchConnections();  // If search is empty, load all connections
    } else {
      fetchSearchResults();  // Fetch filtered results when typing
    }
  }, [searchQuery]); // ✅ Runs only when searchQuery changes
  
const fetchConnections = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
  
      if (!token) {
        console.error("No token found in localStorage");
        return;
      }
  
      const response = await fetch('http://localhost:5017/api/Connections/get-connections', {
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
      console.log("Fetched connections:", data);
      setConnections(data);
    } catch (error) {
      console.error('Error fetching connections:', error);
    } finally {
      setLoading(false);
    }
  };
  

  // Fetch Search Results
  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
  
      const response = await axios.get(
        `http://localhost:5017/api/Connections/search-connections?name=${searchQuery}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
  
      console.log("Search API Response:", response.data); 
  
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
      const url = `http://localhost:5017/api/Connections/Sort-connections?orderByDescending=${orderByDescending}&sortByDate=${sortByDate}`;
  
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

  const deleteConnection = async (connectionId) => {
    try {
      const token = localStorage.getItem('token'); // ✅ Retrieve token
  
      if (!token) {
        console.error("No token found in localStorage");
        return;
      }
  
      const response = await axios.delete(
        `http://localhost:5017/api/Connections/delete-connection/${connectionId}`, 
        { 
          headers: { 
            'Authorization': `Bearer ${token}` 
          }
        }
      );
  
      console.log("Connection deleted successfully:", response.data);
  
      
      setConnections(prevConnections => 
        prevConnections.filter(conn => conn.id !== connectionId)
      );
  
    } catch (error) {
      console.error('Error deleting connection:', error);
    }
  };

  const blockConnection = async (connectionId) => {
  try {
    const token = localStorage.getItem('token'); 

    if (!token) {
      console.error("No token found in localStorage");
      return;
    }

    const response = await axios.post(
      `http://localhost:5017/api/Connections/BlockConnection/${connectionId}`, // Pass `connectionId` as a path parameter
      {},  // Empty body, as the API only expects the ID in the path
      {
        headers: {
          'Authorization': `Bearer ${token}`, 
          'Content-Type': 'application/json'
        }
      }
    );

    console.log("Connection blocked successfully:", response.data);

    // Remove blocked connection from the state
    setConnections((prevConnections) =>
      prevConnections.filter((conn) => conn.id !== connectionId)
    );

  } catch (error) {
    console.error('Error blocking connection:', error);
  }
};


  return (
    <>
      <Profile_nav />
      <div className={styles.contain}>
        {/* Tabs Section */}
        <div className={styles.taps}>
          <button className={`${styles.tapSection} ${tap === 'connections' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('connections')}>Connections</button>
          <button className={`${styles.tapSection} ${tap === 'requests' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('requests')}>Requests</button>
          <button className={`${styles.tapSection} ${tap === 'blocks' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('blocks')}>Blocks</button>
        </div>

        {/* Tab Content */}
        {tap === 'connections' ? (
          <div>
            <div className={styles.Section}>
            <div className={styles.connection}>{connections.length} Connections</div>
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
                  <input type='search' placeholder="Search connections" className="outline-none"  onChange={(e) => handleSearch(e.target.value)}/>
                  <BiSearchAlt style={{ cursor: 'pointer' }} />
                </div>
              </div>
            </div>
            <div className={styles.scroll}>
            {loading ? (
        <div role="status">
        <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
        </svg>
        <span class="sr-only">Loading...</span>
    </div>
        ) :
              connections.length === 0 ? (
                <div className={styles.nofound}>No Connections</div>
              ) : (
                connections.map((friend) => (
                  <div key={friend._id}>
                    <hr style={{ color: "black", marginTop: "10px" }}/>
                    <div className={styles.Section2}>
                    <Link to={`/profile/${friend.id}`}>
                        <div className={styles.imginfo}>
                          <div className={styles.Sec1}>
                            <img className={styles.img} src={friend.image} alt="Profile" />
                          </div>
                          <div className={styles.Sec2}>
                            <div className={styles.namelastseen}>
                              <div className={styles.name}>{friend.firstName} {friend.lastName}</div>
                            </div>
                            <div className={styles.job}>{friend.jobRole}</div>
                            <div className={styles.location}>{friend.country}</div>
                          </div>
                        </div>
                      </Link>
                      <div className={styles.secbtn3}>
                        <div className={styles.iconbutton}>
                          <button className={styles.MassegeBtn}>Message</button>
                          <button className={styles.MassegeBtn2}><SiMinutemailer /></button>
                          <Dropdown label={<BsThreeDots size={24} />} arrowIcon={false} inline={true} dismissOnClick={true} className="bg-white border-none shadow-md">
                            {/* <Dropdown.Item icon={BiShare}>Share Profile</Dropdown.Item> */}
                            <Dropdown.Item icon={BsPersonXFill} onClick={() => deleteConnection(friend.id)}>Remove Connection</Dropdown.Item>
                            <Dropdown.Item icon={ImBlocked} onClick={() => blockConnection(friend.id)}>Block</Dropdown.Item>
                          </Dropdown>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : tap === 'requests' ? (
          <FriendsRequests/>
        
        ) : (
          <BlockedUsers/>
          
        )}
      </div>
    </>
  );
}
