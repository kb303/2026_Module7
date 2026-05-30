import React from "react";
import Box from "@mui/material/Box";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import { useEmojiContext } from "../Contexts/EmojiContext";

export default function Emoji() {
  const { currentMood, handleUpdateEmoji } = useEmojiContext();

  const changeMood = () => {
    if (currentMood === "😀") {
      handleUpdateEmoji("😔");
    } else if (currentMood === "😔") {
      handleUpdateEmoji("😀");
    }
  };

  return (
    <>
      <FormControl sx={{ m: 3 }} component="fieldset" variant="standard">
        <FormLabel component="legend">Change Mood of Emoji</FormLabel>
        <div
          style={{
            width: "100px",
            height: "100px",
            fontSize: "50px",
            textAlign: "center",
          }}
        >
          {currentMood}
        </div>
        <Button onClick={() => changeMood()} variant="contained">
          Change Mood
        </Button>
      </FormControl>
    </>
  );
}

/*<FormControl sx={{ m: 3 }} component="fieldset" variant="standard">
        <FormLabel component="legend">Assign responsibility</FormLabel>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox checked={gilad} onChange={handleChange} name="gilad" />
            }
            label="Gilad Gray"
          />
          <FormControlLabel
            control={
              <Checkbox checked={jason} onChange={handleChange} name="jason" />
            }
            label="Jason Killian"
          />
          <FormControlLabel
            control={
              <Checkbox checked={antoine} onChange={handleChange} name="antoine" />
            }
            label="Antoine Llorca"
          />
        </FormGroup>
        <FormHelperText>Be careful</FormHelperText>
      </FormControl>*/
