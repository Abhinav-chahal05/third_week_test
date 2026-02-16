function TemperatureInput({ label, value, onChange }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <label>
        {label}:{" "}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

export default TemperatureInput;