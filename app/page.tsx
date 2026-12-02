 
"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  Snackbar,
  Alert,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import CelebrationIcon from "@mui/icons-material/Celebration";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export default function BirthdayPage() {
  const [girlName, setGirlName] = useState("");
  const [yourName, setYourName] = useState("");
  const [age, setAge] = useState("");
  const [memory, setMemory] = useState("");
  const [message, setMessage] = useState("");
  const [showBirthday, setShowBirthday] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateWish = () => {
    if (!girlName.trim() || !yourName.trim()) {
      setMessage("Please enter both names first ❤️");
      return;
    }

    const birthdayMessage = `
Happy Birthday, My Beautiful ${girlName}! ❤️🎂

Today is a very special day because the world was blessed with someone as wonderful as you.

My dear ${girlName}, I want you to know how special you are to me. You bring happiness, peace, and beautiful moments into my life. Every moment with you is a precious memory that I will always treasure.

${memory.trim() ? `One of my favorite things to remember is: ${memory.trim()}\n\n` : ""}

On your special day, I wish you endless happiness, good health, success, peace, and everything your heart dreams of.

May your smile never fade, may your dreams come true, and may every new chapter of your life bring you beautiful opportunities.

${age ? `Happy ${age}th Birthday! 🎉\n\n` : ""}

You deserve all the beautiful things this world has to offer.

Thank you for being YOU.

Happy Birthday once again, my special girl! ❤️

With love,
${yourName} ❤️
    `.trim();

    setMessage(birthdayMessage);
    setShowBirthday(true);
    setCopied(false);
  };

  const copyWish = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const resetPage = () => {
    setGirlName("");
    setYourName("");
    setAge("");
    setMemory("");
    setMessage("");
    setShowBirthday(false);
    setCopied(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1a102c 0%, #471b48 50%, #8e315c 100%)",
        py: 5,
        px: 2,
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={20}
          sx={{
            borderRadius: 5,
            overflow: "hidden",
            background: "rgba(255,255,255,0.97)",
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              textAlign: "center",
              p: 4,
              color: "white",
              background:
                "linear-gradient(135deg, #c2185b, #8e24aa)",
            }}
          >
            <FavoriteIcon sx={{ fontSize: 55 }} />

            <Typography
              variant="h4"
              sx={{ mt: 1, fontWeight: "bold" }}
            >
              Birthday Surprise
            </Typography>

            <Typography
              variant="body1"
              sx={{ mt: 1, opacity: 0.9 }}
            >
              Create a beautiful birthday surprise for someone special.
            </Typography>
          </Box>

          {/* MAIN CONTENT */}
          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            {!showBirthday ? (
              <Stack spacing={3}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                    color: "#ad1457",
                  }}
                >
                  Create Her Special Wish ❤️
                </Typography>

                <TextField
                  label="Her Beautiful Name"
                  placeholder="Enter her name"
                  fullWidth
                  value={girlName}
                  onChange={(e) => setGirlName(e.target.value)}
                />

                <TextField
                  label="Your Name"
                  placeholder="Enter your name"
                  fullWidth
                  value={yourName}
                  onChange={(e) => setYourName(e.target.value)}
                />

                <TextField
                  label="Her Age (Optional)"
                  placeholder="Enter her age"
                  type="number"
                  fullWidth
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />

                <TextField
                  label="Your Special Memory (Optional)"
                  placeholder="Write something special..."
                  multiline
                  rows={3}
                  fullWidth
                  value={memory}
                  onChange={(e) => setMemory(e.target.value)}
                />

                <Button
                  variant="contained"
                  size="large"
                  startIcon={<FavoriteIcon />}
                  onClick={generateWish}
                  sx={{
                    py: 1.7,
                    borderRadius: 3,
                    fontSize: 16,
                    fontWeight: "bold",
                    background:
                      "linear-gradient(90deg, #c2185b, #8e24aa)",
                    "&:hover": {
                      background:
                        "linear-gradient(90deg, #ad1457, #6a1b9a)",
                    },
                  }}
                >
                  Generate Birthday Surprise
                </Button>

                {message && (
                  <Alert severity="warning">{message}</Alert>
                )}
              </Stack>
            ) : (
              <Stack spacing={3} sx={{ alignItems: "center" }}>
                <CelebrationIcon
                  sx={{ fontSize: 65, color: "#e91e63" }}
                />

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                    color: "#ad1457",
                  }}
                >
                  Happy Birthday!
                </Typography>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                    color: "#8e24aa",
                  }}
                >
                  {girlName} ❤️
                </Typography>

                <Typography
                  sx={{ textAlign: "center", color: "text.secondary" }}
                >
                  A special message made just for you.
                </Typography>

                <Paper
                  elevation={0}
                  sx={{
                    width: "100%",
                    p: 3,
                    borderRadius: 4,
                    background: "#fff0f5",
                    border: "1px solid #f8bbd0",
                  }}
                >
                  <Typography
                    sx={{
                      whiteSpace: "pre-line",
                      lineHeight: 1.9,
                      color: "#4a174c",
                      fontSize: 15,
                    }}
                  >
                    {message}
                  </Typography>
                </Paper>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ContentCopyIcon />}
                  onClick={copyWish}
                  sx={{
                    py: 1.5,
                    borderRadius: 3,
                    background: "#c2185b",
                  }}
                >
                  Copy Birthday Wish
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<RestartAltIcon />}
                  onClick={resetPage}
                  sx={{ py: 1.3, borderRadius: 3 }}
                >
                  Create Another Wish
                </Button>
              </Stack>
            )}
          </Box>

          {/* FOOTER */}
          <Box
            sx={{
              textAlign: "center",
              py: 2,
              background: "#fce4ec",
            }}
          >
            <Typography variant="body2" color="#ad1457">
              Made with ❤️ by {yourName || "Love"}
            </Typography>
          </Box>
        </Paper>
      </Container>

      {/* COPY SUCCESS MESSAGE */}
      <Snackbar
        open={copied}
        autoHideDuration={3000}
        onClose={() => setCopied(false)}
      >
        <Alert
          severity="success"
          onClose={() => setCopied(false)}
        >
          Birthday wish copied successfully! ❤️
        </Alert>
      </Snackbar>
    </Box>
  );
}
