import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/auditlog.css";

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await api.get("/logs");
      setLogs(response.data);
    } catch (error) {
      console.error("Error loading logs", error);
    }
  };

  return (
    <div className="audit-container">
      <h2 className="audit-title">Audit Logs</h2>

      {/* Desktop Table */}
      <div className="table-responsive">
        <table className="audit-table">
          <thead>
            <tr>
              <th>Action</th>
              <th>Entity</th>
              <th>User</th>
              <th>Details</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>
                  <span
                    className={`audit-badge ${log.action.toLowerCase()}`}
                  >
                    {log.action}
                  </span>
                </td>

                <td>{log.entityName}</td>

                <td>{log.performedBy}</td>

                <td className="details-column">
                  {log.details}
                </td>

                <td>
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="audit-cards">
        {logs.map((log) => (
          <div className="audit-card" key={log.id}>
            <div className="card-header">
              <span
                className={`audit-badge ${log.action.toLowerCase()}`}
              >
                {log.action}
              </span>
            </div>

            <div className="card-row">
              <strong>Entity:</strong> {log.entityName}
            </div>

            <div className="card-row">
              <strong>User:</strong> {log.performedBy}
            </div>

            <div className="card-row">
              <strong>Details:</strong>
              <div className="card-details">
                {log.details}
              </div>
            </div>

            <div className="card-row">
              <strong>Date:</strong>
              {new Date(log.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditLogs;