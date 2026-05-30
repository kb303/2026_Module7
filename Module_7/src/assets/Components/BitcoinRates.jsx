import { useEffect } from "react";
import { useState } from "react";
import FormControlLabel from "@mui/material/FormControlLabel";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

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
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">
          Currency for Bitcoin Exchange Rate
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={currency}
          label="Bitcoin Exchange Rate"
          onChange={(e) => setCurrency(e.target.value)}
        >
          {currencies.map((curr) => (
            <MenuItem value={curr} key={curr}>
              {curr}
            </MenuItem>
          ))}
        </Select>
        <p>Price: ${price}</p>
      </FormControl>
    </Box>
  );
}

/* <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Bitcoin Exchange Rate</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={currency}
          label="Bitcoin Exchange Rate"
          onChange={(e) => setCurrency(e.target.value)}
        >
          {currencies.map((curr) => (
            <MenuItem value={curr} key={curr}>
              {curr}
            </MenuItem>
          ))}
        </Select>
        <p>Price: ${price}</p>
      </FormControl>
    </Box> */
