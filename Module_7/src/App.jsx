import { useState } from "react";
import BitcoinRates from "./assets/Components/BitcoinRates";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BitcoinRates></BitcoinRates>
    </>
  );
}

export default App;
