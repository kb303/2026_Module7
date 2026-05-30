import NavBar from "../assets/Components/NavBar";
import Box from "@mui/material/Box";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import * as React from "react";
import Button from "@mui/material/Button";

export default function Login() {
  return (
    <>
      <NavBar></NavBar>
      <h1>Login Page</h1>
      <Box sx={{ minWidth: 120 }}>
        <FormControl fullWidth>
          <FormLabel id="demo-simple-select-label">Username</FormLabel>
          <input type="text" />
        </FormControl>
        <FormControl fullWidth>
          <FormLabel id="demo-simple-select-label">Password</FormLabel>
          <input type="password" />
        </FormControl>
        <Button variant="contained" style={{ marginTop: "20px" }}>
          Login
        </Button>
      </Box>
    </>
  );
}
