import { useNavigate, Outlet } from "react-router-dom";
import Emoji from "../assets/Components/Emoji";
import NavBar from "../assets/Components/NavBar";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Stack spacing={2}>
        <NavBar></NavBar>
        <div className="HomePage componentBox">
          <h1>Home Page</h1>
          <Emoji></Emoji>
          <div>
            <Button onClick={() => navigate("/login")} variant="contained">
              Login
            </Button>
          </div>

          <div>
            <Button onClick={() => navigate("/bitcoin")} variant="contained">
              Bitcoin Rates
            </Button>
          </div>
        </div>
      </Stack>
    </>
  );
}
