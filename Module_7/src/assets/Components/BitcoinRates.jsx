/*
1. Update your BitcoinRates component to use a custom hook for 
extracting the external data synchronization process
2. Extension: Implement useReducer to handle the internal state 
management of your custom hook*/

import { useEffect } from "react";
import { useState } from "react";

const currencies = ["USD", "AUD", "NZD", "GBP", "EUR", "SGD"];

export default function BitcoinRates() {
  const [currency, setCurrency] = useState(currencies[0]);
  const [price, setPrice] = useState(0);

  //1. Exercise 1
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency.toLowerCase()}`;

    fetch(url, { signal })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((json) => {
        const rate = json?.bitcoin?.[currency.toLowerCase()];
        setPrice(rate ?? 0);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error(err);
      });

    return () => controller.abort();
  }, [currency]);

  const options = currencies.map((curr) => (
    <option value={curr} key={curr}>
      {curr}
    </option>
  ));

  return (
    <div className="BitcoinRates componentBox">
      <h3>Bitcoin Exchange Rate</h3>
      <label>
        Choose currency:
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {options}
        </select>
      </label>
      <p>Price: ${price}</p>
    </div>
  );
}
