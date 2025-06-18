import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTable } from "react-table";
import styles from "../../CSS/Reports/Reports.module.scss";
import BoardNav from '../../Components/BoardNav/BoardNav';
import { FaUserCircle } from "react-icons/fa"; 
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { usercontext } from "../../Components/UserContext/UserContext";

export default function Reports() {
  const { projectId } = useParams();
  const [assigneesData, setAssigneesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const {token} = useContext(usercontext);
  

  useEffect(() => {
    if (projectId) {
      fetchAssigneesData(projectId);
    }
  }, [projectId]);

  const fetchAssigneesData = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5017/api/DashBoard/Assignees?ProjectId=${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("Assignees Data:", response.data);
  
      const uniqueAssignees = response.data.reduce((acc, assignee) => {
        if (!acc[assignee.userId]) {
          acc[assignee.userId] = assignee;
        }
        return acc;
      }, {});
  
      const uniqueAssigneesData = Object.values(uniqueAssignees);
      console.log("Unique Assignees Data:", uniqueAssigneesData);
  
      const groupedAssignees = uniqueAssigneesData.reduce((acc, assignee) => {
        const { userId, name, completeTasks, inCompleteTasks, image } = assignee;
        if (acc[userId]) {
          acc[userId].completeTasks += completeTasks;
          acc[userId].inCompleteTasks += inCompleteTasks;
        } else {
          acc[userId] = { userId, name, completeTasks, inCompleteTasks, image };
        }
        return acc;
      }, {});
  
      const finalAssigneesData = Object.values(groupedAssignees);
      setAssigneesData(finalAssigneesData);
      setLoading(false);
      console.log(response.data);
      
    } catch (err) {
      setError("Failed to load assignees data.");
      setLoading(false);
    }
  };

//   const exportToExcel = () => {
//     if (assigneesData.length === 0) {
//       alert("No data available to export!");
//       return;
//     }
  
//     // Create a worksheet from the data
//     const worksheet = XLSX.utils.json_to_sheet(assigneesData);
//     const workbook = XLSX.utils.book_new();
  
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Assignees Report");
  
//     // Convert to a Blob and trigger download
//     const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
//     const data = new Blob([excelBuffer], { type: "application/octet-stream" });
  
//     saveAs(data, "Assignees_Report.xlsx");
//   };
const exportToExcel = () => {
    if (assigneesData.length === 0) {
      alert("No data available to export!");
      return;
    }
  
    // Remove image and userId fields before exporting
    const formattedData = assigneesData.map(({ userId, image, ...rest }) => rest);
  
    // Create a worksheet from the filtered data
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
  
    XLSX.utils.book_append_sheet(workbook, worksheet, "Assignees Report");
  
    // Convert to a Blob and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
  
    saveAs(data, "Assignees_Report.xlsx");
  };
  
  const columns = React.useMemo(
    () => [
      {
        Header: "Name",
        accessor: "name",
        Cell: ({ row }) => (
          <div style={{ display: "flex", alignItems: "center" }}>
            {row.original.image ? (
              <img
                src={row.original.image}
                alt={row.original.name}
                style={{ width: "30px", height: "30px", borderRadius: "50%", marginRight: "10px" }}
                onError={(e) => (e.target.src = person)} 
              />
            ) : (
              <FaUserCircle style={{ width: "30px", height: "30px", marginRight: "10px", color: "#666" }} />
            )}
            <span>{row.original.name}</span>
          </div>
        ),
      },
      {
        Header: "Complete Tasks",
        accessor: "completeTasks",
      },
      {
        Header: "Incomplete Tasks",
        accessor: "inCompleteTasks",
      },
    ],
    []
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable({ columns, data: assigneesData });

  if (loading) return <div className="text-center text-blue-500">Loading reports...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

  return (
    <>
      <BoardNav />

      <div>
       <div className="my-4 text-center">
         <button className={`${styles.generate_btn} `} onClick={exportToExcel}>
            Generate Report
          </button>
       </div>
        <table {...getTableProps()} className={styles.table}>
          <thead>
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th {...column.getHeaderProps()}>{column.render("Header")}</th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()}>
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}