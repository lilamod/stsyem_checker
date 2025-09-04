import React, { useState, useEffect, useCallback } from "react";
import "../styles.css";
import { fetchReports, fetchCSVReport } from "../api";

export default function MachineTable() {
  const initialFilters = {
    os_type: "all",
    machine_id: "",
    disk_encryption: "all",
    os_update: "all",
    antivirus: "all",
    sleep_settings: "all",
    from: "",
    to: "",
  };

  const [machines, setMachines] = useState([]);
  const [sortKey, setSortKey] = useState("last_checkin");
  const [sortOrder, setSortOrder] = useState("desc");
  const [filters, setFilters] = useState(initialFilters);
  const [error, setError] = useState(null);

  const getPayload = useCallback(() => {
    const payload = {
      sortBy: sortKey,
      sortOrder,
      ...filters,
    };

    // Convert 'all' to undefined to skip sending to backend
    Object.keys(payload).forEach((key) => {
      if (payload[key] === "all" || payload[key] === "") {
        delete payload[key];
      }
    });

    return payload;
  }, [filters, sortKey, sortOrder]);

  useEffect(() => {
    setError(null);
    fetchReports(getPayload())
      .then((data) =>setMachines(data.reports || []))
      .catch(() => {
        setError("Failed to fetch reports");
        setMachines([]);
      });
  }, [getPayload]);

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  // Handle input change for filters
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Export CSV handler: call backend, get file URL, open new tab
  const exportCSV = async () => {
    try {
      const payload = getPayload();
      const res = await fetchCSVReport(payload);
      if (res && res.csvFilePath) {
        // Open csv in new tab
        const csvUrl = `http://localhost:4000/${res.csvFilePath.replace(/^.*[\\\/]/, "")}`;
        window.open(csvUrl, "_blank");
      } else {
        alert("CSV export failed. Please try again.");
      }
    } catch (err) {
      alert("Error exporting CSV file.");
    }
  };

  // Sorting indicator helper
  const renderSortIndicator = (key) => {
    if (sortKey !== key) return null;
    return sortOrder === "asc" ? " ▲" : " ▼";
  };

  return (
    <div className="machine-table-container">
      <h2>Admin Dashboard</h2>
      {error && <div className="error-message">{error}</div>}

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="os_type">OS Type:</label>
          <select id="os_type" name="os_type" value={filters.os_type} onChange={handleFilterChange}>
            <option value="all">All</option>
            <option value="Linux">Linux</option>
            <option value="Windows">Windows</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="machine_id">Machine ID:</label>
          <input
            id="machine_id"
            name="machine_id"
            type="text"
            value={filters.machine_id}
            onChange={handleFilterChange}
            placeholder="Enter machine ID"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="disk_encryption">Disk Encryption:</label>
          <select id="disk_encryption" name="disk_encryption" value={filters.disk_encryption} onChange={handleFilterChange}>
            <option value="all">All</option>
            <option value="true">Enabled</option>
            <option value="false">Disabled</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="os_update">OS Update:</label>
          <select id="os_update" name="os_update" value={filters.os_update} onChange={handleFilterChange}>
            <option value="all">All</option>
            <option value="true">Updated</option>
            <option value="false">Not Updated</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="antivirus">Antivirus:</label>
          <select id="antivirus" name="antivirus" value={filters.antivirus} onChange={handleFilterChange}>
            <option value="all">All</option>
            <option value="true">Enabled</option>
            <option value="false">Disabled</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="statua">Status:</label>
          <select id="sleep_settings" name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="all">All</option>
            <option value="true">Enabled</option>
            <option value="false">Disabled</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="from">From:</label>
          <input type="date" id="from" name="from" value={filters.from} onChange={handleFilterChange} />
        </div>

        <div className="filter-group">
          <label htmlFor="to">To:</label>
          <input type="date" id="to" name="to" value={filters.to} onChange={handleFilterChange} />
        </div>

        <button className="export-btn" onClick={exportCSV} aria-label="Export CSV">
          Export CSV
        </button>
      </div>

      <table className="machine-table" aria-label="Machine reports table">
        <thead>
          <tr>
            <th onClick={() => handleSort("machine_id")}>Machine ID{renderSortIndicator("machine_id")}</th>
            <th onClick={() => handleSort("os_type")}>OS Type{renderSortIndicator("os_type")}</th>
            <th onClick={() => handleSort("status")}>Status{renderSortIndicator("status")}</th>
            <th onClick={() => handleSort("last_checkin")}>Last Check-In{renderSortIndicator("last_checkin")}</th>
            <th>Issues</th>
          </tr>
        </thead>
        <tbody>
          {machines?.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          ) : (
            machines?.map((m) => (
              <tr key={m.machine_id}>
                <td>{m.machine_id}</td>
                <td>{m.os_type || "Unknown"}</td>
                <td className={`status ${m.status === "ok" ? "ok" : "error"}`}>{m.status}</td>
                <td>{new Date(m.last_checkin).toLocaleString()}</td>
                <td>
                  {m.issues?.length ? (
                    <ul className="issue-list">
                      {m.issues.map((issue, idx) => (
                        <li key={idx} className="issue-item">
                          {issue}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="ok">None</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}