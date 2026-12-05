 
"use client";

import { useState, type FormEvent } from "react";

import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
  TextField,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Snackbar,
  Alert,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import SchoolIcon from "@mui/icons-material/School";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import GroupsIcon from "@mui/icons-material/Groups";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FavoriteIcon from "@mui/icons-material/Favorite";

type Language = "en" | "om";

const green = "#14532D";
const gold = "#D4AF37";

const content = {
  en: {
    home: "Home",
    about: "About Us",
    programs: "Our Programs",
    contact: "Contact",
    heroSmall: "WELCOME TO MESERET TAYE FOUNDATION",
    heroTitle: "Together, We Can Make a Difference",
    heroText:
      "Building hope, supporting communities, and creating opportunities for a better tomorrow.",
    aboutTitle: "About Our Foundation",
    aboutText:
      "Meseret Taye Foundation is dedicated to supporting people in need, strengthening communities, and creating opportunities for a brighter future.",
    mission: "Our Mission",
    missionText:
      "To serve communities with compassion, dignity, and practical support.",
    vision: "Our Vision",
    visionText:
      "A society where everyone has opportunities to live a healthy and meaningful life.",
    programTitle: "Our Programs",
    programText:
      "We aim to support communities through meaningful programs and initiatives.",
    education: "Education Support",
    educationText:
      "Encouraging learning and helping children and young people access educational opportunities.",
    health: "Health and Wellbeing",
    healthText:
      "Promoting healthy communities and supporting access to essential wellbeing services.",
    community: "Community Support",
    communityText:
      "Working together to support vulnerable people and strengthen local communities.",
    impactTitle: "Creating a Positive Impact",
    impactText:
      "Every act of kindness can help create a stronger and more hopeful community. We believe in working together to make meaningful change.",
    contactTitle: "Contact Us",
    contactText:
      "Have a question or want to learn more about our work? Send us a message.",
    name: "Your Name",
    email: "Email Address",
    subject: "Subject",
    message: "Your Message",
    send: "Send Message",
    footer: "Together for a better tomorrow.",
    learn: "Learn More",
  },
  om: {
    home: "Mana",
    about: "Waa'ee Keenya",
    programs: "Sagantaalee Keenya",
    contact: "Nu Qunnamaa",
    heroSmall: "BAGA GARA MESERET TAYE FOUNDATION DHUFTAN",
    heroTitle: "Waliin Taanee Jijjiirama Gaarii FIDUU NI DANDEENYA",
    heroText:
      "Abdii ijaaruu, hawaasa deeggaruu fi carraa jireenya fooyya'aa uumuu.",
    aboutTitle: "Waa'ee Dhaabbata Keenya",
    aboutText:
      "Meseret Taye Foundation namoota deeggarsa barbaadan gargaaruu, hawaasa cimsuu fi egeree ifa ta'e uumuuf kan hojjetu dha.",
    mission: "Kaayyoo Keenya",
    missionText:
      "Hawaasa gara-laafina, kabaja fi deeggarsa qabatamaa ta'een tajaajiluu.",
    vision: "Mul'ata Keenya",
    visionText:
      "Hawaasa namni hundi carraa jireenya fayya qabeessaa fi hiika qabu itti argatu ijaaruu.",
    programTitle: "Sagantaalee Keenya",
    programText:
      "Sagantaalee fi hojiiwwan hiika qaban raawwachuun hawaasa deeggaruuf ni hojjenna.",
    education: "Deeggarsa Barnootaa",
    educationText:
      "Barnoota jajjabeessuu fi daa'immanii fi dargaggoonni carraa barnootaa akka argatan deeggaruu.",
    health: "Fayyaa fi Jireenya Gaarii",
    healthText:
      "Hawaasa fayya qabeessa ta'e jajjabeessuu fi tajaajila fayyaa deeggaruu.",
    community: "Deeggarsa Hawaasaa",
    communityText:
      "Namoota deeggarsa barbaadan gargaaruu fi hawaasa keenya cimsuuf waliin hojjechuu.",
    impactTitle: "Jijjiirama Gaarii Uumuu",
    impactText:
      "Gocha gaarummaan tokkoon tokkoon isaa hawaasa cimaa fi abdii qabu ijaaruu keessatti gumaacha qaba. Waliin hojjechuun jijjiirama fiduu ni dandeenya.",
    contactTitle: "Nu Qunnamaa",
    contactText:
      "Gaaffii qabduu yookaan waa'ee hojii keenya beekuu barbaadduu? Ergaa nuuf ergaa.",
    name: "Maqaa Keessan",
    email: "Imeelii",
    subject: "Mata Duree",
    message: "Ergaa Keessan",
    send: "Ergaa Ergaa",
    footer: "Egeree gaarii waliin ijaarra.",
    learn: "Dabalataan Baradhaa",
  },
};

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState(false);

  const t = content[language];

  const links = [
    { label: t.home, href: "#home" },
    { label: t.about, href: "#about" },
    { label: t.programs, href: "#programs" },
    { label: t.contact, href: "#contact" },
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(true);
    event.currentTarget.reset();
  }

  const programs = [
    {
      icon: <SchoolIcon sx={{ fontSize: 38 }} />,
      title: t.education,
      description: t.educationText,
    },
    {
      icon: <HealthAndSafetyIcon sx={{ fontSize: 38 }} />,
      title: t.health,
      description: t.healthText,
    },
    {
      icon: <GroupsIcon sx={{ fontSize: 38 }} />,
      title: t.community,
      description: t.communityText,
    },
  ];

  return (
    <Box sx={{ bgcolor: "#FAFAF5", minHeight: "100vh" }}>
      {/* NAVIGATION */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ bgcolor: "#FFFFFF", color: green, borderBottom: "1px solid #eee" }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between", py: 1 }}>
            <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  bgcolor: green,
                  color: gold,
                  width: 43,
                  height: 43,
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <FavoriteIcon />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: 16 }}>
  MESERET TAYE
</Typography>
                 <Typography
  sx={{ fontSize: 10, letterSpacing: 2, color: "text.secondary" }}
>
  FOUNDATION
</Typography>
              </Box>
            </Stack>

             <Stack
  direction="row"
  spacing={3}
  sx={{
    alignItems: "center",
    display: { xs: "none", md: "flex" },
  }}
            >
              {links.map((link) => (
                <Typography
                  key={link.href}
                  component="a"
                  href={link.href}
                  sx={{
                    textDecoration: "none",
                    color: green,
                    fontWeight: 600,
                    fontSize: 14,
                    "&:hover": { color: gold },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
              <Button
                onClick={() =>
                  setLanguage(language === "en" ? "om" : "en")
                }
                variant="outlined"
                sx={{ borderColor: green, color: green, borderRadius: 5 }}
              >
                {language === "en" ? "Afaan Oromoo" : "English"}
              </Button>
            </Stack>

            <IconButton
              onClick={() => setMenuOpen(true)}
              sx={{ display: { xs: "flex", md: "none" }, color: green }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* MOBILE MENU */}
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 260, p: 2 }}>
       <Stack
  direction="row"
  sx={{ justifyContent: "flex-end" }}
>
            <IconButton onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <List>
            {links.map((link) => (
              <ListItemButton
                key={link.href}
                component="a"
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => {
              setLanguage(language === "en" ? "om" : "en");
              setMenuOpen(false);
            }}
          >
            {language === "en" ? "Afaan Oromoo" : "English"}
          </Button>
        </Box>
      </Drawer>

      {/* HERO */}
      <Box
        id="home"
        sx={{
          background: `linear-gradient(110deg, ${green} 0%, #166534 65%, #276749 100%)`,
          color: "white",
          py: { xs: 9, md: 15 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 350,
            height: 350,
            border: "1px solid rgba(255,255,255,0.13)",
            borderRadius: "50%",
            right: -100,
            top: -100,
          }}
        />
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 750, position: "relative" }}>
            <Typography
              sx={{ color: gold, fontWeight: 800, letterSpacing: 2, mb: 2 }}
            >
              {t.heroSmall}
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontWeight: 900,
                fontSize: { xs: 37, md: 62 },
                lineHeight: 1.12,
                mb: 3,
              }}
            >
              {t.heroTitle}
            </Typography>
            <Typography
              sx={{
                color: "#E5E7EB",
                fontSize: { xs: 16, md: 19 },
                lineHeight: 1.8,
                maxWidth: 650,
                mb: 4,
              }}
            >
              {t.heroText}
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                href="#about"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: gold,
                  color: "#17210F",
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 800,
                  "&:hover": { bgcolor: "#E5C45B" },
                }}
              >
                {t.learn}
              </Button>
              <Button
                href="#contact"
                variant="outlined"
                sx={{
                  color: "white",
                  borderColor: "white",
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                }}
              >
                {t.contact}
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* ABOUT */}
      <Container id="about" maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 6,
            alignItems: "center",
          }}
        >
          <Box>
            <Typography
              sx={{ color: gold, fontWeight: 800, letterSpacing: 2, mb: 1 }}
            >
              WHO WE ARE
            </Typography>
            <Typography
              variant="h3"
              sx={{ color: green, fontWeight: 900, mb: 3 }}
            >
              {t.aboutTitle}
            </Typography>
            <Typography sx={{ color: "#555", lineHeight: 1.9, fontSize: 17 }}>
              {t.aboutText}
            </Typography>
          </Box>

          <Stack spacing={2}>
            <Card elevation={0} sx={{ borderLeft: `5px solid ${gold}` }}>
              <CardContent sx={{ p: 3 }}>
                 <Typography
  variant="h5"
  sx={{ fontWeight: 800, color: green, mb: 1 }}
>
                  {t.mission}
                </Typography>
                <Typography
  color="text.secondary"
  sx={{ lineHeight: 1.8 }}
>
                  {t.missionText}
                </Typography>
              </CardContent>
            </Card>
            <Card elevation={0} sx={{ borderLeft: `5px solid ${green}` }}>
              <CardContent sx={{ p: 3 }}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, color: green, mb: 1 }}
                >
                  {t.vision}
                </Typography>
                <Typography
  color="text.secondary"
  sx={{ lineHeight: 1.8 }}
>
                  {t.visionText}
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Box>
      </Container>

      {/* PROGRAMS */}
      <Box id="programs" sx={{ bgcolor: "#F0F5EF", py: { xs: 8, md: 11 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography
              sx={{ color: gold, fontWeight: 800, letterSpacing: 2, mb: 1 }}
            >
              WHAT WE DO
            </Typography>
            <Typography
              variant="h3"
              sx={{ color: green, fontWeight: 900, mb: 2 }}
            >
              {t.programTitle}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 2 }}>
              {t.programText}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 3,
            }}
          >
            {programs.map((program) => (
              <Card
                key={program.title}
                elevation={0}
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid #E5E7EB",
                  transition: "0.25s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 30px rgba(20,83,45,0.10)",
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box
                    sx={{
                      bgcolor: "#E7F0E6",
                      color: green,
                      width: 70,
                      height: 70,
                      borderRadius: 3,
                      display: "grid",
                      placeItems: "center",
                      mb: 3,
                    }}
                  >
                    {program.icon}
                  </Box>
                   <Typography
  variant="h5"
  sx={{ color: green, fontWeight: 800, mb: 2 }}
>
                    {program.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                    {program.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>
      {/* IMPACT */}
      <Box sx={{ bgcolor: green, color: "white", py: { xs: 8, md: 10 } }}>
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <VolunteerActivismIcon sx={{ color: gold, fontSize: 55, mb: 2 }} />
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 3 }}>
            {t.impactTitle}
          </Typography>
          <Typography sx={{ color: "#E5E7EB", fontSize: 18, lineHeight: 1.9 }}>
            {t.impactText}
          </Typography>
        </Container>
      </Box>
{/* GALLERY */}
<Box id="gallery" sx={{ py: { xs: 8, md: 11 }, bgcolor: "#FFFFFF" }}>
  <Container maxWidth="lg">
    <Box sx={{ textAlign: "center", mb: 6 }}>
      <Typography sx={{ color: "#D4AF37", fontWeight: 800, letterSpacing: 2 }}>
        OUR MEMORIES
      </Typography>
      <Typography variant="h3" sx={{ color: "#14532D", fontWeight: 900, mt: 1 }}>
        Our Gallery
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 2 }}>
        Moments of kindness, hope and community support.
      </Typography>
    </Box>

    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
        gap: 3,
      }}
      >
      {[
        "Community Support",
        "Education Programs",
        "Health Activities",
        "Helping Families",
        "Youth Development",
        "Community Events",
      ].map((title) => (
        <Box
          key={title}
          sx={{
            minHeight: 220,
            border: "2px dashed #D4AF37",
            borderRadius: 3,
            bgcolor: "#F0F5EF",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: "#14532D", fontSize: 40 }}>＋</Typography>
           <Typography sx={{ fontWeight: 800, color: "#14532D" }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Photo will be added soon
          </Typography>
        </Box>
      ))}
    </Box>
  </Container>
</Box>
      {/* CONTACT */}
      <Container id="contact" maxWidth="md" sx={{ py: { xs: 8, md: 11 } }}>
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            sx={{ color: gold, fontWeight: 800, letterSpacing: 2, mb: 1 }}
          >
            GET IN TOUCH
          </Typography>
          <Typography variant="h3" sx={{ color: green, fontWeight: 900, mb: 2 }}>
            {t.contactTitle}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2 }}>
            {t.contactText}
          </Typography>
        </Box>

        <Card elevation={0} sx={{ border: "1px solid #E5E7EB", borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 2, md: 4 } }}>
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <TextField label={t.name} name="name" required fullWidth />
                <TextField
                  label={t.email}
                  name="email"
                  type="email"
                  required
                  fullWidth
                />
                <TextField label={t.subject} name="subject" fullWidth />
                <TextField
                  label={t.message}
                  name="message"
                  multiline
                  rows={5}
                  required
                  fullWidth
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    bgcolor: green,
                    py: 1.5,
                    fontWeight: 800,
                    "&:hover": { bgcolor: "#166534" },
                  }}
                >
                  {t.send}
                </Button>
              </Stack>
            </Box>
            <Typography
  variant="caption"
  color="text.secondary"
  sx={{ display: "block", mt: 2 }}
>
              Contact form is currently a frontend demonstration. We will
              connect it to a backend later.
            </Typography>
          </CardContent>
        </Card>
         <Stack
  direction={{ xs: "column", sm: "row" }}
  spacing={3}
  sx={{ justifyContent: "center", mt: 4 }}
>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>  
            <EmailIcon sx={{ color: green }} />
             <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              Email details to be added
            </Typography>
          </Stack>
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <LocationOnIcon sx={{ color: green }} />
             <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              Location to be added
                       </Typography>
          </Stack>
        </Stack>
      </Container>

      {/* FOOTER */}
      <Box sx={{ bgcolor: "#103D23", color: "white", py: 4 }}>
        <Container maxWidth="lg">
         <Stack
  direction={{ xs: "column", sm: "row" }}
  spacing={2}
  sx={{
    alignItems: "center",
    justifyContent: "space-between",
  }}
>
            <Typography sx={{ fontWeight: 800 }}>
              MESERET TAYE FOUNDATION
            </Typography>
            <Typography color="#D1D5DB" sx={{ fontSize: 14 }}>
              {t.footer}
            </Typography>
            <Typography color="#D1D5DB" sx={{ fontSize: 12 }}>
              © {new Date().getFullYear()} Meseret Taye Foundation
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Snackbar
        open={notice}
        autoHideDuration={4000}
        onClose={() => setNotice(false)}
      >
        <Alert severity="info" onClose={() => setNotice(false)}>
          Your message form is ready for backend connection.
        </Alert>
      </Snackbar>
    </Box>
  );
}
