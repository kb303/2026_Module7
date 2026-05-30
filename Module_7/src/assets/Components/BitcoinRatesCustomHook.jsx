/*
1. Update your BitcoinRates component to use a custom hook for 
extracting the external data synchronization process
2. Extension: Implement useReducer to handle the internal state 
management of your custom hook*/

import useBitcoinRate from "./CustomHook";
import FormControlLabel from "@mui/material/FormControlLabel";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

export default function BitcoinRatesCustomHook() {
  const { currency, rate, handleCurrencyChange, currencies, error, loading } =
    useBitcoinRate();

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
          onChange={handleCurrencyChange}
        >
          {currencies.map((curr) => (
            <MenuItem value={curr} key={curr}>
              {curr}
            </MenuItem>
          ))}
        </Select>
        {loading ? (
          <p>Loading exchange rate…</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : (
          <p>Price: ${rate}</p>
        )}
      </FormControl>
    </Box>
  );
}
