import React, { useEffect, useState } from "react";
import { Chart } from "react-google-charts";
import axios from "axios";
import { useParams } from "react-router-dom";
import BoardNav from "../BoardNav/BoardNav";

export default function GanttChart() {
  const { projectId } = useParams();
  const [data, setData] = useState([
    [
      { type: "string", id: "Task" },
      { type: "date", id: "Start" },
      { type: "date", id: "End" },
    ],
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `http://localhost:5017/api/Board/AllTasksOfProject?projectId=${projectId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const tasks = response.data || [];

        // Optional log for debugging
        console.log("Tasks from API:", tasks);

        const chartRows = tasks
          .filter((task) => {
            const start = new Date(task.startDate);
            const end = new Date(task.dueDate);
            return (
              task.name &&
              task.startDate &&
              task.dueDate &&
              !isNaN(start.getTime()) &&
              !isNaN(end.getTime())
            );
          })
          .map((task) => [
            task.name,
            new Date(task.startDate),
            new Date(task.dueDate),
          ]);

        setData([
          [
            { type: "string", id: "Task" },
            { type: "date", id: "Start" },
            { type: "date", id: "End" },
          ],
          ...chartRows,
        ]);
      } catch (error) {
        console.error("Error fetching tasks for Gantt chart:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [projectId]);

  return (
    <>
      <BoardNav />
      <div className="p-4 bg-white rounded shadow-md w-full overflow-x-auto">
        {loading ? (
          <p className="text-gray-500 text-center">Loading tasks...</p>
        ) : data.length > 1 ? (
          <Chart
            chartType="Timeline"
            data={data}
            width="100%"
            height="500px"
            options={{
              timeline: { showRowLabels: true },
              avoidOverlappingGridLines: false,
            }}
          />
        ) : (
          <p className="text-gray-500 text-center">
            No valid tasks found for the Gantt chart.
          </p>
        )}
      </div>
    </>
  );
}
