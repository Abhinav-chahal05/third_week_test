import React from "react";
import useCharacterCounter from "./useCharacterCounter";
import CounterDisplay from "./CounterDisplay";

function App() {
  const { text, remaining, warning, handleChange, totalCharacters } =
    useCharacterCounter();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Live Character Counter</h2>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type your message..."
        rows="4"
        cols="50"
      />

      <CounterDisplay
        total={totalCharacters}
        remaining={remaining}
        warning={warning}
      />
    </div>
  );
}

export default App;