import React, { useEffect, useState } from 'react';
import styles from "../../CSS/Connections/Connections.module.scss";
import Multistep from '../../Components/MultiStep/Multistep';
import SideBar from '../../Components/SideBar/SideBar';
import Profile_nav from '../../Components/Profile_nav/Profile_nav';
import Card from '../../Components/Card/Card';
import AppliedUsers from '../../Components/Applied_Users/AppliedUsers';
import { useLocation } from 'react-router-dom';

export default function FindFreelancer() {
  const location = useLocation();
  const jobId = location.state?.jobId;
  const source = location.state?.source || 'jobClick';

  const [tabs, setTabs] = useState([]);
  const [tap, setTap] = useState('');

  useEffect(() => {
    if (source === 'postNow') {
      setTabs(['Post a Job', 'Recommend Freelancers']);
      setTap('Post a Job');
    } else {
      setTabs(['Recommend Freelancers', 'Applied Users']);
      setTap('Applied Users');
    }
  }, [source]);

  return (
    <>
      <Profile_nav />
      <div className={styles.contain}>
        {/* Tabs Section */}
        <div className={styles.taps}>
          {tabs.includes('Post a Job') && (
            <button
              className={`${styles.tapSection} ${tap === 'Post a Job' ? styles.Clicked : styles.notClicked}`}
              onClick={() => setTap('Post a Job')}
            >
              POST A JOB
            </button>
          )}
          {tabs.includes('Recommend Freelancers') && (
            <button
              className={`${styles.tapSection} ${tap === 'Recommend Freelancers' ? styles.Clicked : styles.notClicked}`}
              onClick={() => setTap('Recommend Freelancers')}
            >
              RECOMMEND FREELANCERS
            </button>
          )}
          {tabs.includes('Applied Users') && (
            <button
              className={`${styles.tapSection} ${tap === 'Applied Users' ? styles.Clicked : styles.notClicked}`}
              onClick={() => setTap('Applied Users')}
            >
              APPLIED USERS
            </button>
          )}
        </div>

        {/* Tab Content */}
        {tap === 'Post a Job' ? (
          <div>
            <div className={styles.Section}></div>
            <Multistep />
          </div>
        ) : tap === 'Recommend Freelancers' ? (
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
  );
}
