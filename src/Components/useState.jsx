import { useState } from "react";

export default function FavoriteColor() {
  const [state, setState] = useState("use-State");

  return <h1>I am the {state}!</h1>;
}
