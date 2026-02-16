import { useState, useEffect } from "react";

const LIMIT = 50;

export default function useCharacterCounter() {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(LIMIT);
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    const remainingChars = LIMIT - text.length;
    setRemaining(remainingChars);

    if (remainingChars <= 10) {
      setWarning(true);
    } else {
      setWarning(false);
    }
  }, [text]);

  const handleChange = (e) => {
    const value = e.target.value;

    if (value.length <= LIMIT) {
      setText(value);
    }
  };

  return {
    text,
    remaining,
    warning,
    handleChange,
    totalCharacters: text.length,
  };
}