import React, { useState, useEffect } from "react";

export default function LocationSelector() {
  const [countries, setCountries] =useState([]);
  const [states,setStates]= useState([]);
  const [cities,setCities] = useState([]);

  const [country, setCountry]= useState("");
  const [state,setState]= useState("");
  const [city, setCity] =useState("");

  useEffect(() => {
    fetch("https://crio-location-selector.onrender.com/countries")
      .then((res) => res.json())
      .then((data) => setCountries(Array.isArray(data) ? data : []))
      .catch(() => setCountries([]));
  }, []);

  useEffect(() => {
    if (country) {
      fetch(`https://crio-location-selector.onrender.com/country=${country}/states` )
        .then((res) => res.json())
        .then((data) => setStates(Array.isArray(data) ? data : []))
        .catch(() => setStates([]));

      setState("");
      setCity("");
      setCities([]);
    }
  }, [country]);

  useEffect(() => {
    if (country && state) {
      fetch(`https://crio-location-selector.onrender.com/country=${country}/state=${state}/cities`)
        .then((res) => res.json())
        .then((data) => setCities(Array.isArray(data) ? data : []))
        .catch(() => setCities([]));

      setCity("");
    }
  }, [state,country]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Select Location</h2>

      <select value={country} onChange={(e) => setCountry(e.target.value)}>
        <option value="">Select Country</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={state}
        onChange={(e) => setState(e.target.value)}
        disabled={!country}  >
        <option value="">Select State</option>
        {states.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={!state} >
        <option value="">Select City</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {city && (
        <h3>
          You selected {city}, {state}, {country}
        </h3>
      )}
    </div>
  );
}
