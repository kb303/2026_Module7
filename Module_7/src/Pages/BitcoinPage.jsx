import BitcoinRates from "../assets/Components/BitcoinRates";
import BitcoinRatesCustomHook from "../assets/Components/BitcoinRatesCustomHook";
import NavBar from "../assets/Components/NavBar";

export default function BitcoinPage() {
  return (
    <>
      <NavBar></NavBar>
      <h1>BitCoin Exchange Rates</h1>
      <BitcoinRates></BitcoinRates>
      <h2>BitCoin Exchange Rates with Custom Hook</h2>
      <BitcoinRatesCustomHook></BitcoinRatesCustomHook>
    </>
  );
}
