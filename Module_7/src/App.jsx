import { useState } from "react";
import BitcoinRates from "./assets/Components/BitcoinRates";
import { EmojiProvider } from "./assets/Contexts/EmojiContext";
import Emoji from "./assets/Components/Emoji";
import AppRoutes from "./assets/Routes/AppRoutes";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <EmojiProvider>
        <AppRoutes />
      </EmojiProvider>
    </>
  );
}

export default App;
