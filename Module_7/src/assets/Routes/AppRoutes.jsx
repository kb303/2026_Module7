import Home from "../../Pages/Home";
import Login from "../../Pages/Login";
import BitcoinPage from "../../Pages/BitcoinPage";
import { Routes, Route } from "react-router-dom";

export default function AppRoutes(props) {
  return (
    <Routes>
      {/* index matches on default/home URL: / */}
      <Route index path="/" element={<Home {...props} />} />
      {/* nested routes, matches on /dash/messages etc */}

      <Route path="/login" element={<Login {...props} />} />

      <Route path="/bitcoin" element={<BitcoinPage {...props} />} />
    </Routes>
  );
}
