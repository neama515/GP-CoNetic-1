import React from 'react';

import collaborationImg from '../../Images/Messages.svg';
import FeatureSection from '../FeatureSection/FeatureSection';
import WhiteBoard from '../../Images/Whiteboard.svg';
import Dashboard from '../../Images/Dashboard.svg';
import RecommendationSystemAi from '../../Images/job offers.svg';

export default function HomeSec2() {
  return (
    <>
      <FeatureSection
        image={collaborationImg}
        title="Instant Messaging"
        description="Stay connected and collaborate in real-time with our instant messaging features. Send and receive messages instantly, facilitating quick communication, efficient decision-making, and seamless teamwork."
         bgColor="white"
      />
      
      <FeatureSection
        image={WhiteBoard}
        title="Shared whiteboard"
        description="Collaborate effectively with our shared whiteboard feature. Draw, annotate, and share ideas in real-time, creating a collaborative environment for productive discussions and brainstorming."
         bgColor="gray"
      />
          <FeatureSection
        image={Dashboard}
        title="Dashboard"
        description="Access your project dashboard to gain insights and make informed decisions. Monitor key metrics, track progress, and make informed decisions based on real-time data."
         bgColor="white"
      />
         <FeatureSection
        image={RecommendationSystemAi}
        title="Recommendation System "
        description="Discover personalized job recommendations powered by our advanced recommendation system. Receive tailored job offers that align with your skills and interests, enhancing your career opportunities."
         bgColor="gray"
      />

    </>
  );
}
