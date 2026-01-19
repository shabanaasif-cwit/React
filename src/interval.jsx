import { useEffect, useState } from "react";

function TimeoutExample() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 3000);

    return () => clearTimeout(timer); // cleanup
  }, []);

  return <h2>{show ? "Hello after 3 seconds" : "Waiting..."}</h2>;
}

export default TimeoutExample;
