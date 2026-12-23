import React, { useEffect, useState } from "react";
import "./location.css";
import Navbar from "../navbar/navbar";
import { useParams } from "react-router-dom";
import axios from "axios";
import Footer from "../footer/Footer";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const Location = () => {
  const { id } = useParams();
  const [sos, setSos] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchLocation = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/sos/location/${id}`
      );
      setSos(res.data);
    } catch (err) {
      console.log("Error fetching location:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocation();

    //  Auto refresh every 5 seconds
    const interval = setInterval(() => {
      fetchLocation();
    }, 5000);

    return () => clearInterval(interval); // cleanup
  }, [id]);

  if (loading) return <div className="location-loading">Loading...</div>;
  if (!sos) return <div className="location-error">No Data Found</div>;

  const lat = sos?.location?.lat;
  const lng = sos?.location?.lng;

  if (!lat || !lng)
    return <div className="location-error">Location not available</div>;

  return (
    <div className="location-page">
      <Navbar />

      <div className="location-container">
        <h2>🔴 Live User Tracking</h2>

        <div className="location-card">
          <div className="location-info">
            <p><strong>User Name:</strong> Yogesh</p>
            <p><strong>Status:</strong> {sos.status}</p>
            <p>
              <strong>Last Updated:</strong>{" "}
              {new Date(sos.updatedAt).toLocaleString()}
            </p>
            <p>
              <strong>Coordinates:</strong> {lat}, {lng}
            </p>
          </div>

          <iframe
            key={`${lat}-${lng}`} //  Forces map refresh
            className="map-container"
            title="Live Map"
            src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
          ></iframe>
          {/* src={`https://www.google.com/maps?q=${11.027468},${78.628548}&output=embed}` */}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Location;