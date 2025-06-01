import React, { useEffect } from 'react'
import styles from "../../CSS/Connections/Connections.module.scss";
import { useState } from 'react';
import Multistep from '../../Components/MultiStep/Multistep';
import SideBar from '../../Components/SideBar/SideBar';
import Profile_nav from '../../Components/Profile_nav/Profile_nav';
import Card from '../../Components/Card/Card';
import MyJobs from '../../Components/MyJobs/MyJobs';
import AppliedUsers from '../../Components/Applied_Users/AppliedUsers';
import { useLocation } from 'react-router-dom';

export default function FindFreelancer() {
    const location = useLocation();
const jobId = location.state?.jobId;

useEffect(() => {
  if (jobId) setTap('Applied Users');
}, [jobId]);
      const [tap, setTap] = useState('Post a job');
      const [jobs, setJobs] = useState([]);
    return <>
    <Profile_nav />
<div className={styles.contain}>
            {/* Tabs Section */}
            <div className={styles.taps}>
              <button className={`${styles.tapSection} ${tap === 'Post a job' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('Post a job')}>POST A JOB</button>
              <button className={`${styles.tapSection} ${tap === 'Invite' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('Invite')}>RECOMMEND FREELANCERS</button>
              {/* <button className={`${styles.tapSection} ${tap === 'My Posts' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('My Posts')}>MY POSTS</button> */}
              <button
  className={`${styles.tapSection} ${tap === 'Applied Users' ? styles.Clicked : styles.notClicked}`}
  onClick={() => setTap('Applied Users')}
>
  APPLIED USERS
</button>

            </div>
            {/* Tab Content */}
           {tap === 'Post a job' ? (
  <div>
    <div className={styles.Section}>
   
    </div>
    <Multistep />
  </div>
) : tap === 'Invite' ? (
  <div>
    <Card jobId={jobId} />
  </div>
) : tap === 'Applied Users' ? (
  <div>
   <AppliedUsers jobId={jobId} />
  </div>
) : null}
          </div>
                </>
}
