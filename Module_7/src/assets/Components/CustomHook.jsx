import { useEffect, useRef, useState } from "react";

const currencies = ["USD", "AUD", "NZD", "GBP", "EUR", "SGD"];

export default function useBitcoinRate(initialCurrency = currencies[0]) {
  const [rate, setRate] = useState(0);
  const [currency, setCurrency] = useState(initialCurrency);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const cacheRef = useRef({});

  useEffect(() => {
    const cached = cacheRef.current[currency];
    if (cached !== undefined) {
      setRate(cached);
      setError("");
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency.toLowerCase()}`;

    setLoading(true);
    setError("");

    fetch(url, { signal })
      .then((res) => {
        if (res.status === 429) {
          throw new Error(
            "Rate limit exceeded. Please wait a moment and try again.",
          );
        }
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((json) => {
        const nextRate = json?.bitcoin?.[currency.toLowerCase()];
        const finalRate = nextRate ?? 0;
        cacheRef.current[currency] = finalRate;
        setRate(finalRate);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [currency]);

  const handleCurrencyChange = (e) => {
    setCurrency(e.target.value);
  };

  const reset = () => setRate(0);

  return {
    currency,
    rate,
    handleCurrencyChange,
    reset,
    currencies,
    error,
    loading,
  };
}
