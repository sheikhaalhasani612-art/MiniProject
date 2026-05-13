import React, { useState, useEffect } from "react";
import axios from "axios";

const Location = () => {
  const [ip, setIp] = useState(null);
  const [geoData, setGeoData] = useState(null);
  const [error, setError] = useState(false);

  const fetchIpAddress = async () => {
    try {
      const response = await axios.get("https://api.ipify.org?format=json");
      setIp(response.data.ip);
    } catch (err) {
      console.error("IP fetch error:", err.message);
      setError(true);
    }
  };

  const getGeoLocationData = async () => {
    if (!ip) return;
    try {
      const response = await axios.get(
        `https://geo.ipify.org/api/v2/country?apiKey=at_ATcS5s96AXq7tU3hrWPE0hZmQaRtN&ipAddress=${ip}`
      );
      console.log("Geo response:", response.data);
      // Check if response has location data
      if (response.data && response.data.location) {
        setGeoData(response.data);
      } else {
        console.warn("No location data in response");
        setError(true);
      }
    } catch (err) {
      console.error("Geolocation error:", err.message);
      setError(true);
    }
  };

  useEffect(() => {
    fetchIpAddress();
  }, []);

  useEffect(() => {
    if (ip) {
      getGeoLocationData();
    }
  }, [ip]);

  if (error) {
    return <div className="location-info">📍 Unable to detect location</div>;
  }
  if (!geoData) {
    return <div className="location-info">📍 Loading location...</div>;
  }
  return (
    <div className="location-info">
      📍 {geoData.location.country}, {geoData.location.region}
    </div>
  );
};

export default Location;