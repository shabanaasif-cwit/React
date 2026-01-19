import { useState, useEffect } from "react";

export default function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);

    return () => clearTimeout(id);
  }, [count]);

  return <h1>I've rendered {count} times!</h1>;
}
