import React, { useEffect, useState } from "react";
import "./complian.css";
import Navbar from "../navbar/navbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../App";

const Complian = () => {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  //  Fetch All SOS Reports
  const fetchReport = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/sos`);
      setReport(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log("Error Fetching Reports:", error);
    } finally {
      setLoading(false);
    }
  };

  //  Update Status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${BACKEND_URL}/api/sos/${id}/status`, { status });
      fetchReport();
    } catch (error) {
      console.log("Error Updating Status:", error);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="complian">
      <Navbar />

      <div className="complian-container">
        <h1>SOS / Complaint Dashboard</h1>

        {loading ? (
          <p>Loading...</p>
        ) : report.length === 0 ? (
          <p>No Reports Found</p>
        ) : (
          <table className="complian-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Status</th>
                <th>Action</th>
                <th>Location</th>
              </tr>
            </thead>

            <tbody>
              {report.map((item, index) => (
                <tr key={item._id}>
                  <td data-label="No">{index + 1}</td>

                  {/* STATUS BADGE */}
                  <td data-label="Status">
                    <span
                      className={`status-badge ${
                        item.status === "ACCEPTED"
                          ? "accepted"
                          : item.status === "REJECTED"
                          ? "rejected"
                          : "pending"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* ACTION BUTTONS */}
                  <td data-label="Action">
                    {item.status === "PENDING" && (
                      <>
                        <button
                          className="accept-btn"
                          onClick={() =>
                            updateStatus(item._id, "ACCEPTED")
                          }
                        >
                          Accept
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() =>
                            updateStatus(item._id, "REJECTED")
                          }
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>

                  {/* OPEN MAP */}
                  <td data-label="Location">
                    <button
                      className="open-btn"
                      onClick={() =>
                        navigate(`/location/${item._id}`)
                      }
                    >
                      Open Map
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Complian;