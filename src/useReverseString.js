import { useState, useEffect } from "react";

export default function useReverseString(value) {
  const [reverseString, setReverseString] = useState(value);

  useEffect(() => {
    let newString = "";

    for (let i = value.length - 1; i >= 0; i--) {
      newString = newString.concat(value[i]);
    }

    setReverseString(newString);
  }, [value]);

  return reverseString;
} 