import React from "react";
import TemperatureInput from "./TemperatureInput";
import useTemperature from "./useTemperature";

function App() {
  const {
    celsius,
    fahrenheit,
    setCelsius,
    setFahrenheit,
    setLastEdited,
  } = useTemperature();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🌡 Temperature Converter</h2>

      <TemperatureInput
        label="Celsius"
        value={celsius}
        onChange={(val) => {
          setLastEdited("celsius");
          setCelsius(val);
        }}
      />

      <TemperatureInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={(val) => {
          setLastEdited("fahrenheit");
          setFahrenheit(val);
        }}
      />
    </div>
  );
}

export default App;