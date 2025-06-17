import React, { useEffect, useState } from "react";
import axios from "axios";
import BoardNav from "../../Components/BoardNav/BoardNav";
import person from '../../Images/image.png'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import styles from "../../CSS/Dashboard/Dashboard.module.scss";
import { useParams } from "react-router-dom";

ChartJS.register(CategoryScale, LinearScale, ArcElement, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const { projectId } = useParams(); 
  const [dashboardData, setDashboardData] = useState(null);
  const [assigneesData, setAssigneesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (projectId) {
      fetchDashboardData(projectId);
      fetchAssigneesData(projectId);
    }
  }, [projectId]);

  const fetchDashboardData = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5017/api/DashBoard/Overview?ProjectId=${id}`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },});
      console.log(response.data);  
      setDashboardData(response.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load dashboard data.");
      setLoading(false);
    }
  };
  
const fetchAssigneesData = async (id) => {
  try {
    const response = await axios.get(`http://localhost:5017/api/DashBoard/Assignees?ProjectId=${id}`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
    

    const groupedAssignees = response.data.reduce((acc, assignee) => {
      const { name, completeTasks, inCompleteTasks } = assignee;

      if (acc[name]) {
        acc[name].completeTasks = completeTasks;
        acc[name].inCompleteTasks = inCompleteTasks;
      } else {
        acc[name] = { name, completeTasks, inCompleteTasks };
      }

      return acc;
    }, {});


    const uniqueAssigneesData = Object.values(groupedAssignees);

    setAssigneesData(uniqueAssigneesData);
    setLoading(false);
  } catch (err) {
    setError("Failed to load assignees data.");
    setLoading(false);
  }
};

  
  

  if (loading) return <div className="text-center text-blue-500">Loading dashboard...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

  const { completeTasks = 0, inCompleteTasks = 0, overDueTasks = 0, totalTasks = 0 } = dashboardData || {};

console.log(dashboardData); 

const pieData = {
  labels: ["Complete Tasks", "Incomplete Tasks"],
  datasets: [
    {
      label: "Number of Tasks",
      data: [completeTasks, inCompleteTasks], 
      backgroundColor: ["rgba(0, 188, 212, 0.5)", "rgba(255, 206, 86,0.5)"],
      borderColor: ["rgba(0, 188, 212, 1)", "rgba(255, 206, 86, 1)"],
      borderWidth: 1,
    },
  ],
};

const barData = {
  labels: ["All", "Completed", "Overdue", "Incomplete"],
  datasets: [
    {
      label: "Number of tasks",
      data: [
        totalTasks,
        completeTasks,
        overDueTasks,
        inCompleteTasks,
      ],
      backgroundColor: [
        "rgba(75, 192, 192, 0.5)",
        "rgba(54, 162, 235, 0.5)",
        "rgba(255, 99, 132, 0.5)",
        "rgba(255, 206, 86, 0.5)",
      ],
      borderColor: [
        "rgba(75, 192, 192, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 99, 132, 1)",
        "rgba(255, 206, 86, 1)",
      ],
      borderWidth: 1,
      barThickness: 50,
    },
  ],
};

  const assigneeBarData = {
    labels: assigneesData ? assigneesData.map((assignee) => assignee.name) : [],
    datasets: [
      {
        label: "Completed Tasks",
        data: assigneesData ? assigneesData.map((assignee) => assignee.completeTasks) : [],
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
        barThickness: 50,
      },
      {
        label: "Incomplete Tasks",
        data: assigneesData ? assigneesData.map((assignee) => assignee.inCompleteTasks) : [],
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
        barThickness: 50,
      },
    ],
  };
  
  
  const chartOptions = {
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
      },
      y: {
        stacked: true,
        grid: { display: true },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };
  

  return (
    <>
      <BoardNav />
      <div className={styles.paddingSideBar}>
        <div className={styles.marginAll}>
          <div className={styles.scroll}>
            <div className={styles.cards}>
              <div className={styles.card}>
                <div className={styles.cardTitle}>Completed Tasks</div>
                <div className={styles.number}>{completeTasks}</div>
                <div className={styles.cardTitle}>Tasks</div>
              </div>
              <div className={styles.card}>
                <div className={styles.cardTitle}>Incomplete Tasks</div>
                <div className={styles.number}>{inCompleteTasks}</div>
                <div className={styles.cardTitle}>Tasks</div>
              </div>
              <div className={styles.card}>
                <div className={styles.cardTitle}>Overdue Tasks</div>
                <div className={styles.number}>{overDueTasks}</div>
                <div className={styles.cardTitle}>Tasks</div>
              </div>
              <div className={styles.card}>
                <div className={styles.cardTitle}>All Tasks</div>
                <div className={styles.number}>{totalTasks}</div>
                <div className={styles.cardTitle}>Tasks</div>
              </div>
            </div>

            <div className={styles.center}>
              <div className={styles.pie}>
                <Pie data={pieData} />
              </div>
              <div className={styles.bar}>
                <Bar options={chartOptions} data={barData} />
              </div>
           

              {assigneesData.length > 0 && (
  <div className={styles.bar}>
    <Bar options={chartOptions} data={assigneeBarData} />
  </div>
)}

              </div>
          </div>
        </div>
      </div>
    </>
  );
}
