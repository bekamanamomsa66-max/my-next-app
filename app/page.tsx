 "use client";

import { useState, type FormEvent } from "react";
import {
  AppBar, Toolbar, Container, Box, Typography, Button, Stack,
  Card, CardContent, IconButton, Snackbar, Alert, Chip, Divider, TextField, InputBase
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FavoriteIcon from "@mui/icons-material/Favorite";

type Lang = "om" | "en" | "am";

const textData = {
  om: {
    search: "Sagantaalee fi baankota barbaadi...",
    hero: "Abdii Ijaaruu fi Jijjiirama Hawaasaa",
    sub: "Barnoota, Fayyaa fi Deeggarsa Hawaasaa — Meseret Taye Foundation",
    progs: [
      { title: "Deeggarsa Barnootaa", tag: "Barnoota", desc: "Meeshaalee barnootaa fi gorsa barattootaaf." },
      { title: "Fayyaa fi Jireenya Gaarii", tag: "Fayyaa", desc: "Hubannoo eegumsa fayyaa fi tajaajila bu'uuraa." },
      { title: "Deeggarsa Hawaasaa", tag: "Hawaasa", desc: "Maatiiwwan rakkina keessa jiran deeggaruu." },
    ],
    bankSec: "Lakkoofsa Herrega Baankii (Donate)",
    holder: "Meseret Taye Foundation",
    contactSec: "Nu Quunnamaa",
    send: "Ergaa Ergi",
    copied: "Lakkoofsi baankii waraabameera!",
    sent: "Ergaan keessan ergameera!",
  },
  en: {
    search: "Search programs or bank accounts...",
    hero: "Structured Hope & Community Impact",
    sub: "Education, Health & Community Support — Meseret Taye Foundation",
    progs: [
      { title: "Education Support", tag: "Education", desc: "Study materials and mentorship for students." },
      { title: "Health & Wellbeing", tag: "Health", desc: "Preventive health awareness and essential care." },
      { title: "Community Support", tag: "Community", desc: "Direct assistance for vulnerable families." },
    ],
    bankSec: "Official Bank Accounts (Donate)",
    holder: "Meseret Taye Foundation",
    contactSec: "Contact Us",
    send: "Send Message",
    copied: "Account number copied!",
    sent: "Message sent successfully!",
  },
  am: {
    search: "ፕሮግራሞችን እና ባንኮችን ይፈልጉ...",
    hero: "ተስፋን መገንባት እና የማህበረሰብ ለውጥ",
    sub: "ትምህርት፣ ጤና እና የማህበረሰብ ድጋፍ — መሰረት ታዬ ፋውንዴሽን",
    progs: [
      { title: "የትምህርት ድጋፍ", tag: "ትምህርት", desc: "ለተማሪዎች የመማሪያ ቁሳቁሶች እና ምክር።" },
      { title: "ጤና እና ደህንነት", tag: "ጤና", desc: "የመከላከል ጤና ግንዛቤ እና መሰረታዊ እንክብካቤ።" },
      { title: "የማህበረሰብ ድጋፍ", tag: "ማህበረሰብ", desc: "ለተቸገሩ ቤተሰቦች ቀጥተኛ ድጋፍ።" },
    ],
    bankSec: "የባንክ ሂሳብ ቁጥሮች (ይለግሱ)",
    holder: "Meseret Taye Foundation",
    contactSec: "ያግኙን",
    send: "መልዕክት ላክ",
    copied: "የባንክ ሂሳብ ቁጥሩ ተቀድቷል!",
    sent: "መልዕክትዎ ተልኳል!",
  },
};

const banks = [
  { name: "CBE", acc: "1000XXXXXXXXX" },
  { name: "Awash Bank", acc: "013XXXXXXXXXX" },
  { name: "Coop Bank", acc: "1000XXXXXXXXX" },
  { name: "Oromia Bank", acc: "14XXXXXXXXXXX" },
  { name: "Siinqee Bank", acc: "10XXXXXXXXXXX" },
];

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("om");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const t = textData[lang];

  const handleCopy = (acc: string) => {
    navigator.clipboard.writeText(acc);
    setToast(t.copied);
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    setToast(t.sent);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#EAEDED" }}>
      {/* AMAZON-STYLE TOP NAVBAR */}
      <AppBar position="sticky" sx={{ bgcolor: "#131921", boxShadow: "none" }}>
        <Toolbar sx={{ gap: 2, justifyContent: "space-between", flexWrap: "wrap", py: 1 }}>
          <Stack direction="row" sx={{ alignItems: "center", cursor: "pointer" }}>
            <FavoriteIcon sx={{ color: "#FEBD69", mr: 1 }} />
            <Typography variant="h6" sx={{ fontWeight: "bold", color: "white", letterSpacing: 0.5 }}>
              MESERET<span style={{ color: "#FEBD69" }}>.ORG</span>
            </Typography>
          </Stack>

          {/* AMAZON SEARCH BAR */}
          <Box sx={{ display: "flex", flexGrow: 1, maxWidth: 600, bgcolor: "white", borderRadius: 1, overflow: "hidden" }}>
            <InputBase
              placeholder={t.search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ px: 2, py: 0.5, flexGrow: 1, fontSize: 14 }}
            />
            <Box sx={{ bgcolor: "#FEBD69", px: 2, display: "flex", alignItems: "center", color: "#131921" }}>
              <SearchIcon />
            </Box>
          </Box>

          {/* LANGUAGE & DONATE */}
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            {(["om", "en", "am"] as Lang[]).map((l) => (
              <Button
                key={l}
                size="small"
                onClick={() => setLang(l)}
                sx={{
                  minWidth: 34,
                  color: lang === l ? "#131921" : "white",
                  bgcolor: lang === l ? "#FEBD69" : "transparent",
                  fontWeight: "bold",
                }}
              >
                {l.toUpperCase()}
              </Button>
            ))}
          </Stack>
        </Toolbar>

        {/* AMAZON SUB-BAR */}
        <Box sx={{ bgcolor: "#232F3E", px: 3, py: 0.8, display: "flex", gap: 3, overflowX: "auto" }}>
          <Typography component="a" href="#programs" sx={{ color: "white", fontSize: 13, textDecoration: "none", fontWeight: 500 }}>
            All Programs
          </Typography>
          <Typography component="a" href="#donate" sx={{ color: "#FEBD69", fontSize: 13, textDecoration: "none", fontWeight: "bold" }}>
            Donate (Bank Accounts)
          </Typography>
          <Typography component="a" href="#contact" sx={{ color: "white", fontSize: 13, textDecoration: "none", fontWeight: 500 }}>
            Contact Us
          </Typography>
        </Box>
      </AppBar>

      {/* HERO BANNER */}
      <Box sx={{ background: "linear-gradient(180deg, #14532D 0%, #EAEDED 100%)", pt: 6, pb: 10, px: 2, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: "bold", color: "white", mb: 1 }}>
            {t.hero}
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.9)", mb: 3 }}>{t.sub}</Typography>
        </Container>
      </Box>

      {/* MAIN CONTENT (FLOATING CARDS LIKE AMAZON) */}
      <Container maxWidth="lg" sx={{ mt: -6, pb: 8 }}>
        {/* PROGRAMS GRID */}
        <Box id="programs" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2.5, mb: 4 }}>
          {t.progs
            .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
            .map((p) => (
              <Card key={p.title} sx={{ borderRadius: 1, boxShadow: 1 }}>
                <CardContent>
                  <Chip label={p.tag} size="small" sx={{ bgcolor: "#14532D", color: "white", mb: 1.5, fontSize: 11 }} />
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>{p.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{p.desc}</Typography>
                </CardContent>
              </Card>
            ))}
        </Box>

        {/* BANK ACCOUNTS GRID */}
        <Card id="donate" sx={{ p: 3, mb: 4, borderRadius: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2, color: "#131921" }}>
            {t.bankSec}
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {banks
              .filter((b) => b.name.toLowerCase().includes(query.toLowerCase()))
              .map((b) => (
                <Box key={b.name} sx={{ border: "1px solid #DDD", borderRadius: 1, p: 2, bgcolor: "#FAFAFA" }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
                    <AccountBalanceIcon sx={{ color: "#14532D", fontSize: 22 }} />
                    <Typography sx={{ fontWeight: "bold", fontSize: 15 }}>{b.name}</Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">{t.holder}</Typography>
                  <Divider sx={{ my: 1 }} />
                  <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", bgcolor: "white", px: 1.5, py: 0.5, border: "1px solid #E0E0E0", borderRadius: 1 }}>
                    <Typography sx={{ fontWeight: "bold", color: "#B12704", fontSize: 14 }}>{b.acc}</Typography>
                    <IconButton size="small" onClick={() => handleCopy(b.acc)}>
                      <ContentCopyIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Box>
              ))}
          </Box>
        </Card>

        {/* CONTACT CARD */}
        <Card id="contact" sx={{ p: 3, maxWidth: 600, mx: "auto", borderRadius: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>{t.contactSec}</Typography>
          <Box component="form" onSubmit={handleSend}>
            <Stack spacing={2}>
              <TextField size="small" label="Name / Maqaa" required fullWidth />
              <TextField size="small" label="Email" type="email" required fullWidth />
              <TextField size="small" label="Message / Ergaa" multiline rows={3} required fullWidth />
              <Button type="submit" variant="contained" sx={{ bgcolor: "#FFD814", color: "#0F1111", fontWeight: "bold", "&:hover": { bgcolor: "#F7CA00" } }}>
                {t.send}
              </Button>
            </Stack>
          </Box>
        </Card>
      </Container>

      <Snackbar open={Boolean(toast)} autoHideDuration={3000} onClose={() => setToast("")}>
        <Alert severity="success">{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
