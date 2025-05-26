import React from 'react'
import styles from "../../CSS/Connections/Connections.module.scss";
import { useState } from 'react';
import Multistep from '../../Components/MultiStep/Multistep';
import SideBar from '../../Components/SideBar/SideBar';
import Profile_nav from '../../Components/Profile_nav/Profile_nav';

export default function FindFreelancer() {
      const [tap, setTap] = useState('Post a job');
      const [jobs, setJobs] = useState([]);
    return <>
    <Profile_nav />
<div className={styles.contain}>
            {/* Tabs Section */}
            <div className={styles.taps}>
              <button className={`${styles.tapSection} ${tap === 'Post a job' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('Post a job')}>POST A JOB</button>
              <button className={`${styles.tapSection} ${tap === 'Invite' ? styles.Clicked : styles.notClicked}`} onClick={() => setTap('Invite')}>INVITE FREELANCERS</button>
            </div>
            {/* Tab Content */}
            {tap === 'Post a job' ? (
              <div>
                <div className={styles.Section}>
                <div className={styles.connection}>{jobs.length} jobs</div>
                </div>
              
                <Multistep />
                
                </div>
            ) : (
              <div>
                <div className={styles.Section}>
                <div className={styles.connection}>{jobs.length} Invitations</div>
                </div>
                </div>
            )}
                </div>
         
                </>
}
