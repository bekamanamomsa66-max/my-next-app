 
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
  Grid,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Snackbar,
  Alert,
  IconButton,
  Chip,
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import DeleteIcon from "@mui/icons-material/Delete";
import GroupsIcon from "@mui/icons-material/Groups";

interface Student {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  department: string;
  year: string;
  course: string;
  date: string;
}

export default function StudentRegistrationPage() {
  const [students, setStudents] = useState<Student[]>([]);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    department: "Software Engineering",
    year: "",
    course: "",
  });

  const [notification, setNotification] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const registerStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newStudent: Student = {
      id: "STU-" + Date.now().toString().slice(-6),
      ...form,
      date: new Date().toLocaleDateString(),
    };

    setStudents((previous) => [...previous, newStudent]);

    setForm({
      fullName: "",
      email: "",
      phone: "",
      gender: "",
      department: "Software Engineering",
      year: "",
      course: "",
    });

    setNotification("Student registered successfully!");
  };

  const deleteStudent = (id: string) => {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );

    setNotification("Student deleted successfully!");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f1f5f9",
        py: 5,
        px: 2,
      }}
    >
      <Container maxWidth="lg">

        {/* HEADER */}

        <Paper
          elevation={4}
          sx={{
            p: 4,
            mb: 4,
            borderRadius: 4,
            color: "white",
            background:
              "linear-gradient(135deg, #0f172a, #1d4ed8)",
          }}
        >
         <Stack
  direction="row"
  spacing={2}
  sx={{ alignItems: "center" }}
>
            <SchoolIcon sx={{ fontSize: 55 }} />

            <Box>
             <Typography
  variant="h4"
  sx={{ fontWeight: "bold" }}
>
                Student Registration System
              </Typography>

              <Typography sx={{ mt: 1 }}>
                Software Engineering Department
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* STATISTICS */}

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
             <Stack
             direction="row"
                spacing={2}
                  sx={{ alignItems: "center" }}
>
                <GroupsIcon color="primary" sx={{ fontSize: 40 }} />

                <Box>
                  <Typography color="text.secondary">
                    Total Registered Students
                  </Typography>

                  <Typography
  variant="h4"
  sx={{ fontWeight: "bold" }}
>
  {students.length}
</Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Stack
  direction="row"
  spacing={2}
  sx={{ alignItems: "center" }}
>
                <PersonAddIcon color="success" sx={{ fontSize: 40 }} />

                <Box>
                  <Typography color="text.secondary">
                    Department
                  </Typography>

                  <Typography
  variant="h6"
  sx={{ fontWeight: "bold" }}
>
                    Software Engineering
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* REGISTRATION FORM */}

        <Paper
          elevation={3}
          sx={{ p: 4, borderRadius: 4, mb: 4 }}
        >
         <Typography
  variant="h5"
  sx={{ fontWeight: "bold", mb: 2 }}
>
            Register New Student
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Enter the students information below.
          </Typography>

          <Box component="form" onSubmit={registerStudent}>
            <Grid container spacing={3}>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Full Name"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Phone Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  select
                  label="Gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Department"
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  select
                  label="Year of Study"
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  <MenuItem value="Year 1">Year 1</MenuItem>
                  <MenuItem value="Year 2">Year 2</MenuItem>
                  <MenuItem value="Year 3">Year 3</MenuItem>
                  <MenuItem value="Year 4">Year 4</MenuItem>
                  <MenuItem value="Year 5">Year 5</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  select
                  label="Select Course"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  <MenuItem value="Software Engineering">
                    Software Engineering
                  </MenuItem>

                  <MenuItem value="Web Development">
                    Web Development
                  </MenuItem>

                  <MenuItem value="Database Systems">
                    Database Systems
                  </MenuItem>

                  <MenuItem value="Computer Networks">
                    Computer Networks
                  </MenuItem>

                  <MenuItem value="Software Security">
                    Software Security
                  </MenuItem>

                  <MenuItem value="Mobile Application Development">
                    Mobile Application Development
                  </MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<PersonAddIcon />}
                  sx={{
                    py: 1.7,
                    borderRadius: 2,
                    fontWeight: "bold",
                    background: "#1d4ed8",
                  }}
                >
                  Register Student
                </Button>
              </Grid>

            </Grid>
          </Box>
        </Paper>

        {/* REGISTERED STUDENTS */}

        <Paper sx={{ p: 3, borderRadius: 4 }} elevation={3}>
          <Typography
  variant="h5"
  sx={{ fontWeight: "bold", mb: 2 }}
>
            Registered Students
          </Typography>

          {students.length === 0 ?
           (
            <Typography
  color="text.secondary"
  sx={{ textAlign: "center", py: 4 }}
>
              No students registered yet.
            </Typography>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Student ID</b></TableCell>
                    <TableCell><b>Full Name</b></TableCell>
                    <TableCell><b>Email</b></TableCell>
                    <TableCell><b>Year</b></TableCell>
                    <TableCell><b>Course</b></TableCell>
                    <TableCell><b>Action</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>{student.id}</TableCell>
                      <TableCell>{student.fullName}</TableCell>
                      <TableCell>{student.email}</TableCell>
                      <TableCell>
                        <Chip label={student.year} color="primary" />
                      </TableCell>
                      <TableCell>{student.course}</TableCell>
                      <TableCell>
                        <IconButton
                          color="error"
                          onClick={() => deleteStudent(student.id)}
                          aria-label="Delete student"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>

        {/* FOOTER */}

        <Typography
          color="text.secondary"
          sx={{ mt: 4 }}
        >
          Student Registration System | Software Engineering Project
        </Typography>

      </Container>

      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={3000}
        onClose={() => setNotification("")}
      >
        <Alert
          severity="success"
          onClose={() => setNotification("")}
        >
          {notification}
        </Alert>
      </Snackbar>
    </Box>
  );
}
