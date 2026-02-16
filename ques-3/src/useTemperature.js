import { useState, useEffect } from "react";

function useTemperature() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastEdited, setLastEdited] = useState(null);

  // Sync when Celsius changes
  useEffect(() => {
    if (lastEdited === "celsius") {
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      if (!isNaN(f)) {
        setFahrenheit(f.toFixed(2));
      } else {
        setFahrenheit("");
      }
    }
  }, [celsius, lastEdited]);

  // Sync when Fahrenheit changes
  useEffect(() => {
    if (lastEdited === "fahrenheit") {
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      if (!isNaN(c)) {
        setCelsius(c.toFixed(2));
      } else {
        setCelsius("");
      }
    }
  }, [fahrenheit, lastEdited]);

  return {
    celsius,
    fahrenheit,
    setCelsius,
    setFahrenheit,
    setLastEdited,
  };
}

export default useTemperature;