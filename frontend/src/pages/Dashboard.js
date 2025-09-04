import React, { useEffect, useState } from "react";
import { fetchReports } from "../api";
import MachineTable from "../components/MachineTable";
import "../styles.css";

export default function Dashboard() {
  const [machines, setMachines] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await fetchReports();
        setMachines(data);
      } catch (err) {
        setError("Failed to fetch reports");
      }
    };
    loadReports();
  }, []);

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      {error && <p className="error">{error}</p>}
      <MachineTable machines={machines} />
    </div>
  );
}
