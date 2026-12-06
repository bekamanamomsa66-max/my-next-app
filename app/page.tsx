 "use client";

import { useMemo, useState, type FormEvent } from "react";

import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  ButtonBase,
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
  Dialog,
  DialogContent,
  Chip,
  InputAdornment,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import SchoolIcon from "@mui/icons-material/School";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import GroupsIcon from "@mui/icons-material/Groups";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";

type Language = "en" | "om" | "am";
type CatalogCategory = "all" | "programs" | "gallery";

interface CatalogItem {
  id: string;
  category: "programs" | "gallery";
  titleEn: string;
  titleOm: string;
  titleAm: string;
  summaryEn: string;
  summaryOm: string;
  summaryAm: string;
  detailEn: string;
  detailOm: string;
  detailAm: string;
  imageUrl?: string;
}

const green = "#14532D";
const greenDark = "#103D23";
const gold = "#D4AF37";

const contactEmail = "";
const contactLocation = "";

const catalogItems: CatalogItem[] = [
  {
    id: "education-support",
    category: "programs",
    titleEn: "Education Support",
    titleOm: "Deeggarsa Barnootaa",
    titleAm: "የትምህርት ድጋፍ",
    summaryEn: "Learning materials, mentorship, and school continuity.",
    summaryOm: "Meeshaalee barnootaa, gorsaafi barnoota itti fufsiisuu.",
    summaryAm: "የመማሪያ ቁሳቁሶች፣ የምክር እና ትምህርትን ማስቀጠል።",
    detailEn:
      "Encouraging learning and helping children and young people stay in school with essential study materials, mentorship, and educational support.",
    detailOm:
      "Barattoonni barnoota isaanii akka itti fufanii fi meeshaalee barnootaa, gorsaafi jajjabina akka argatan deeggaruu.",
    detailAm:
      "ተማሪዎች በትምህርት ገበታ ላይ እንዲቆዩ እና የመማሪያ ቁሳቁሶችን፣ የምክር እና የትምህርት ማበረታቻ እንዲያገኙ መርዳት።",
  },
  {
    id: "health-wellbeing",
    category: "programs",
    titleEn: "Health and Wellbeing",
    titleOm: "Fayyaa fi Jireenya Gaarii",
    titleAm: "ጤና እና ደህንነት",
    summaryEn: "Preventive health awareness and essential care access.",
    summaryOm: "Hubannoo eegumsa fayyaa fi tajaajila fayyaa bu'uuraa.",
    summaryAm: "የመከላከል ጤና ግንዛቤ እና መሰረታዊ የጤና አገልግሎት ተደራሽነት።",
    detailEn:
      "Promoting healthy communities, preventive health education, and connecting families with essential wellbeing initiatives.",
    detailOm:
      "Hubannoo eegumsa fayyaa ittisaarratti xiyyeeffate babal'isuu fi maatiiwwan tajaajila fayyaa bu'uuraa waliin wal qunnamsiisuu.",
    detailAm:
      "የመከላከል ጤና ግንዛቤን ማሳደግ እና ቤተሰቦችን ከመሰረታዊ የጤና እና ደህንነት ተነሳሽነቶች ጋር ማገናኘት።",
  },
  {
    id: "community-support",
    category: "gallery",
    titleEn: "Community Support",
    titleOm: "Deeggarsa Hawaasaa",
    titleAm: "የማህበረሰብ ድጋፍ",
    summaryEn: "Working with local leaders on daily household needs.",
    summaryOm: "Fedhii hawaasaa guyyaa guyyaa guutuuf waliin hojjechuu.",
    summaryAm: "የእለት ተእለት የማህበረሰብ ፍላጎቶችን ለመፍታት በጋራ መስራት።",
    detailEn:
      "Supporting vulnerable households and working alongside local leaders to address everyday community needs.",
    detailOm:
      "Maatiiwwan deeggarsa barbaadan cinaa dhaabbachuu fi fedhii hawaasaa guyyaa guyyaa guutuuf waliin hojjechuu.",
    detailAm:
      "የድጋፍ የሚሹ ቤተሰቦችን መደገፍ እና የእለት ተእለት የማህበረሰብ ፍላጎቶችን ለመፍታት ከአካባቢው መሪዎች ጋር ተባብሮ መስራት።",
    imageUrl: "/images/community-support.jpg",
  },
  {
    id: "education-programs",
    category: "gallery",
    titleEn: "Education Programs",
    titleOm: "Sagantaalee Barnootaa",
    titleAm: "የትምህርት ፕሮግራሞች",
    summaryEn: "Supporting students with books, guidance, and hope.",
    summaryOm: "Barattoota meeshaa barnootaa fi gorsaan deeggaruu.",
    summaryAm: "ተማሪዎችን በመጽሃፍት፣ በምክር እና በተስፋ መደገፍ።",
    detailEn:
      "Helping students stay in school and access learning materials, mentorship, and educational encouragement.",
    detailOm:
      "Barattoonni barnoota isaanii akka itti fufanii fi meeshaalee barnootaa, gorsaafi jajjabina akka argatan deeggaruu.",
    detailAm:
      "ተማሪዎች በትምህርት ገበታ ላይ እንዲቆዩ እና የመማሪያ ቁሳቁሶችን፣ የምክር እና የትምህርት ማበረታቻ እንዲያገኙ መርዳት።",
    imageUrl: "/images/education-programs.jpg",
  },
  {
    id: "health-activities",
    category: "gallery",
    titleEn: "Health Activities",
    titleOm: "Hojiiwwan Fayyaa",
    titleAm: "የጤና እንቅስቃሴዎች",
    summaryEn: "Community wellness outreach and health awareness.",
    summaryOm: "Daddabarsa fayyaa hawaasaa fi hubannoo eegumsaa.",
    summaryAm: "የማህበረሰብ ጤና ግንዛቤ እና የደህንነት መርሃ ግብሮች።",
    detailEn:
      "Promoting preventive health awareness and connecting families with essential wellbeing initiatives.",
    detailOm:
      "Hubannoo eegumsa fayyaa ittisaarratti xiyyeeffate babal'isuu fi maatiiwwan tajaajila fayyaa bu'uuraa waliin wal qunnamsiisuu.",
    detailAm:
      "የመከላከል ጤና ግንዛቤን ማሳደግ እና ቤተሰቦችን ከመሰረታዊ የጤና እና ደህንነት ተነሳሽነቶች ጋር ማገናኘት።",
    imageUrl: "/images/health-activities.jpg",
  },
  {
    id: "helping-families",
    category: "gallery",
    titleEn: "Helping Families",
    titleOm: "Maatiiwwan Gargaaruu",
    titleAm: "ቤተሰቦችን መርዳት",
    summaryEn: "Compassionate outreach for stability and dignity.",
    summaryOm: "Deeggarsa gara-laafinaa tasgabbii fi kabajaaf qophaa'e.",
    summaryAm: "ለመረጋጋት እና ለክብር የሚሰጥ አዛኝ ድጋፍ።",
    detailEn:
      "Direct assistance and compassionate outreach designed to bring stability and dignity to families in need.",
    detailOm:
      "Deeggarsa kallattii fi gara-laafinaan maatiiwwan rakkina keessa jiraniif tasgabbii fi kabaja fiduuf qophaa'e.",
    detailAm:
      "በችግር ውስጥ ላሉ ቤተሰቦች መረጋጋት እና ክብር ለማምጣት የተዘጋጀ ቀጥተኛ ድጋፍ እና አዛኝ አገልግሎት።",
    imageUrl: "/images/helping-families.jpg",
  },
  {
    id: "youth-development",
    category: "gallery",
    titleEn: "Youth Development",
    titleOm: "Guddina Dargaggoo",
    titleAm: "የወጣቶች እድገት",
    summaryEn: "Building skills, confidence, and future pathways.",
    summaryOm: "Dandeettii, ofitti amanamummaa fi carraa ijaaruu.",
    summaryAm: "ክህሎትን፣ በራስ መተማመንን እና የወደፊት እድሎችን ማጎልበት።",
    detailEn:
      "Empowering young people with skills, confidence, and positive opportunities to shape their future.",
    detailOm:
      "Dargaggoonni dandeettii, ofitti amanamummaa fi carraa gaarii horachuun egeree isaanii akka ijaaran jajjabeessuu.",
    detailAm:
      "ወጣቶች የወደፊት ህይወታቸውን እንዲቀርጹ በክህሎት፣ በራስ መተማመን እና በአወንታዊ እድሎች ማብቃት።",
    imageUrl: "/images/youth-development.jpg",
  },
  {
    id: "community-events",
    category: "gallery",
    titleEn: "Community Events",
    titleOm: "Sagantaalee Walgahii Hawaasaa",
    titleAm: "የማህበረሰብ ዝግጅቶች",
    summaryEn: "Bringing neighbors, volunteers, and partners together.",
    summaryOm: "Ollaa, namoota gargaaranii fi michoota walitti fiduu.",
    summaryAm: "ጎረቤቶችን፣ በጎ ፈቃደኞችን እና አጋሮችን ማሰባሰብ።",
    detailEn:
      "Gatherings that bring neighbors, volunteers, and partners together around shared hope and service.",
    detailOm:
      "Walga'iiwwan ollaa, namoota fedhii ofiitiin gargaaranii fi michoota abdii fi tajaajila waloo jalatti walitti fidan.",
    detailAm:
      "ጎረቤቶችን፣ በጎ ፈቃደኞችን እና አጋሮችን በጋራ ተስፋ እና አገልግሎት ዙሪያ የሚያሰባስቡ መርሃ ግብሮች።",
    imageUrl: "/images/community-events.jpg",
  },
];

const content = {
  en: {
    foundationSub: "FOUNDATION",
    home: "Home",
    about: "About Us",
    programs: "Catalog",
    gallery: "Gallery",
    contact: "Contact",
    heroSmall: "MESERET TAYE FOUNDATION • OFFICIAL PORTAL",
    heroTitle: "Structured Hope & Community Impact",
    heroText:
      "Explore our core programs, community initiatives, and visual memories in a clean, easy-to-browse layout.",
    whoWeAre: "WHO WE ARE",
    aboutTitle: "About Our Foundation",
    aboutText:
      "Meseret Taye Foundation is dedicated to supporting people in need, strengthening communities, and creating opportunities for a brighter future.",
    mission: "Our Mission",
    missionText:
      "To serve communities with compassion, dignity, and practical support.",
    vision: "Our Vision",
    visionText:
      "A society where everyone has opportunities to live a healthy and meaningful life.",
    whatWeDo: "PROGRAMS & GALLERY DIRECTORY",
    programTitle: "Programs & Community Highlights",
    programText:
      "Filter by category, search topics, and open any item for full details.",
    searchPlaceholder: "Search programs or gallery items...",
    filterAll: "All Items",
    filterPrograms: "Programs",
    filterGallery: "Gallery",
    badgeProgram: "Program",
    badgeGallery: "Gallery",
    quickView: "Quick View",
    noResults: "No matching items found. Try clearing your search or filter.",
    galleryPlaceholder: "Photo will be added soon",
    previous: "Previous",
    next: "Next",
    impactTitle: "Creating a Positive Impact",
    impactText:
      "Every act of kindness can help create a stronger and more hopeful community. We believe in working together to make meaningful change.",
    getInTouch: "GET IN TOUCH",
    contactTitle: "Contact Us",
    contactText:
      "Have a question, partnership idea, or want to support our work? Send us a message.",
    name: "Your Name",
    email: "Email Address",
    subject: "Subject",
    message: "Your Message",
    send: "Send Message",
    contactDemoNote:
      "Your message is sent through our contact form endpoint. Additional backend settings can be updated anytime.",
    contactEmailPlaceholder: "Email details to be added",
    contactLocationPlaceholder: "Location to be added",
    sentSuccess: "Your message has been sent successfully!",
    sentError: "Message could not be sent. Please try again.",
    footer: "Together for a better tomorrow.",
    learn: "Explore Directory",
  },
  om: {
    foundationSub: "DHAABBATA",
    home: "Mana",
    about: "Waa'ee Keenya",
    programs: "Tarree",
    gallery: "Gaalerii",
    contact: "Nu Qunnamaa",
    heroSmall: "MESERET TAYE FOUNDATION • FUULA OLAANAA",
    heroTitle: "Abdii Qindaa'aa fi Gumaacha Hawaasaa",
    heroText:
      "Sagantaalee keenya, hojiiwwan hawaasaa, fi yaadannoowwan suuraa qindaa'ina salphaa fi ifa ta'een ilaalaa.",
    whoWeAre: "EENYU AKKA TAANE",
    aboutTitle: "Waa'ee Dhaabbata Keenya",
    aboutText:
      "Meseret Taye Foundation namoota deeggarsa barbaadan gargaaruu, hawaasa cimsuu fi egeree ifa ta'e uumuuf kan hojjetu dha.",
    mission: "Kaayyoo Keenya",
    missionText:
      "Hawaasa gara-laafina, kabaja fi deeggarsa qabatamaa ta'een tajaajiluu.",
    vision: "Mul'ata Keenya",
    visionText:
      "Hawaasa namni hundi carraa jireenya fayya qabeessaa fi hiika qabu itti argatu ijaaruu.",
    whatWeDo: "TARREE SAGANTAAWWANII FI GAALERII",
    programTitle: "Sagantaalee fi Ibsa Hawaasaa",
    programText:
      "Ramaddiin filadhaa, barbaadaa, fi kaardii kamuu tuquun ibsa bal'aa ilaalaa.",
    searchPlaceholder: "Sagantaa ykn kaardii gallery barbaadi...",
    filterAll: "Hunda",
    filterPrograms: "Sagantaalee",
    filterGallery: "Gaalerii",
    badgeProgram: "Sagantaa",
    badgeGallery: "Gaalerii",
    quickView: "Ibsa Ilaali",
    noResults: "Wanti walsimu hin argamne. Barbaacha ykn filter jijjiiraa.",
    galleryPlaceholder: "Suuraan dhiyootti ni dabalaama",
    previous: "Duraa",
    next: "Itti Aanu",
    impactTitle: "Jijjiirama Gaarii Uumuu",
    impactText:
      "Gocha gaarummaan tokkoon tokkoon isaa hawaasa cimaa fi abdii qabu ijaaruu keessatti gumaacha qaba. Waliin hojjechuun jijjiirama fiduu ni dandeenya.",
    getInTouch: "NU QUNNAMAA",
    contactTitle: "Nu Qunnamaa",
    contactText:
      "Gaaffii qabduu, yaada michummaa qabduu yookaan waa'ee hojii keenya beekuu barbaadduu? Ergaa nuuf ergaa.",
    name: "Maqaa Keessan",
    email: "Imeelii",
    subject: "Mata Duree",
    message: "Ergaa Keessan",
    send: "Ergaa Ergaa",
    contactDemoNote:
      "Ergaan keessan karaa formii quunnamtii ergama. Qindaa'inni backend dabalataa yeroo barbaaddan fooyya'uu ni danda'a.",
    contactEmailPlaceholder: "Odeeffannoon imeelii dhiyootti ni dabalaama",
    contactLocationPlaceholder: "Odeeffannoon iddoo dhiyootti ni dabalaama",
    sentSuccess: "Ergaan keessan milkaa'inaan ergameera!",
    sentError: "Ergaan ergamuu hin dandeenye. Maaloo irra deebi'ii yaalaa.",
    footer: "Egeree gaarii waliin ijaarra.",
    learn: "Tarree Ilaali",
  },
  am: {
    foundationSub: "ፋውንዴሽን",
    home: "መነሻ",
    about: "ስለ እኛ",
    programs: "ዝርዝር",
    gallery: "ጋለሪ",
    contact: "ያግኙን",
    heroSmall: "መሰረት ታዬ ፋውንዴሽን • ዋና ገጽ",
    heroTitle: "የተደራጀ ተስፋ እና የማህበረሰብ ተጽዕኖ",
    heroText:
      "ፕሮግራሞቻችንን፣ የማህበረሰብ ስራዎቻችንን እና የፎቶ ትዝታዎቻችንን ግልጽ እና ለመቃኘት ቀላል በሆነ አቀማመጥ ይመልከቱ።",
    whoWeAre: "እኛ ማን ነን",
    aboutTitle: "ስለ ፋውንዴሽናችን",
    aboutText:
      "መሰረት ታዬ ፋውንዴሽን ድጋፍ የሚሹ ሰዎችን ለመርዳት፣ ማህበረሰቦችን ለማጠናከር እና ብሩህ የወደፊት እድሎችን ለመፍጠር የሚሰራ ተቋም ነው።",
    mission: "ተልዕኮአችን",
    missionText:
      "ማህበረሰቡን በርህራሄ፣ በክብር እና በተግባራዊ ድጋፍ ማገልገል።",
    vision: "ራዕያችን",
    visionText:
      "እያንዳንዱ ሰው ጤናማ እና ትርጉም ያለው ህይወት የሚመራበት እድል ያለው ማህበረሰብ መገንባት።",
    whatWeDo: "የፕሮግራሞች እና የጋለሪ ማውጫ",
    programTitle: "ፕሮግራሞች እና የማህበረሰብ ቅንብር",
    programText:
      "በምድብ ይምረጡ፣ ይፈልጉ እና ዝርዝር መረጃ ለማየት ማንኛውንም ካርድ ይክፈቱ።",
    searchPlaceholder: "ፕሮግራም ወይም የጋለሪ ርዕስ ይፈልጉ...",
    filterAll: "ሁሉም",
    filterPrograms: "ፕሮግራሞች",
    filterGallery: "ጋለሪ",
    badgeProgram: "ፕሮግራም",
    badgeGallery: "ጋለሪ",
    quickView: "ዝርዝር እይታ",
    noResults: "የሚዛመድ ውጤት አልተገኘም። ፍለጋዎን ወይም ማጣሪያውን ይቀይሩ።",
    galleryPlaceholder: "ፎቶ በቅርቡ ይታከላል",
    previous: "ቀዳሚ",
    next: "ቀጣይ",
    impactTitle: "አዎንታዊ ተጽዕኖ መፍጠር",
    impactText:
      "እያንዳንዱ የበጎነት ተግባር ይበልጥ ጠንካራ እና ተስፋ ያለው ማህበረሰብ ለመገንባት ያግዛል። ትርጉም ያለው ለውጥ ለማምጣት በጋራ መስራት ላይ እናምናለን።",
    getInTouch: "ያግኙን",
    contactTitle: "ያግኙን",
    contactText:
      "ጥያቄ አለዎት፣ የትብብር ሀሳብ አለዎት ወይም ስራችንን መደገፍ ይፈልጋሉ? መልእክት ይላኩልን።",
    name: "ስምዎ",
    email: "ኢሜይል አድራሻ",
    subject: "ርዕሰ ጉዳይ",
    message: "መልእክትዎ",
    send: "መልእክት ላክ",
    contactDemoNote:
      "መልእክትዎ በመገናኛ ቅጽ መድረሻ በኩል ይላካል። ተጨማሪ የባክኤንድ ቅንብሮች በማንኛውም ጊዜ ሊዘምኑ ይችላሉ።",
    contactEmailPlaceholder: "የኢሜይል መረጃ በቅርቡ ይታከላል",
    contactLocationPlaceholder: "የአድራሻ መረጃ በቅርቡ ይታከላል",
    sentSuccess: "መልእክትዎ በተሳካ ሁኔታ ተልኳል!",
    sentError: "መልእክቱን መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።",
    footer: "ለተሻለ ነገ በጋራ እንገንባ።",
    learn: "ማውጫውን ይመልከቱ",
  },
};

const languageOrder: Language[] = ["en", "om", "am"];

const languageLabels: Record<Language, string> = {
  en: "English",
  om: "Afaan Oromoo",
  am: "አማርኛ",
};

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CatalogCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState("");
  const [noticeSeverity, setNoticeSeverity] = useState<"success" | "error">("success");
  const t = content[language];

  const links = [
    { label: t.home, href: "#home" },
    { label: t.about, href: "#about" },
    { label: t.programs, href: "#catalog" },
    { label: t.gallery, href: "#catalog" },
    { label: t.contact, href: "#contact" },
  ];

  function getItemTitle(item: CatalogItem) {
    if (language === "om") return item.titleOm;
    if (language === "am") return item.titleAm;
    return item.titleEn;
  }

  function getItemSummary(item: CatalogItem) {
    if (language === "om") return item.summaryOm;
    if (language === "am") return item.summaryAm;
    return item.summaryEn;
  }

  function getItemDetail(item: CatalogItem) {
    if (language === "om") return item.detailOm;
    if (language === "am") return item.detailAm;
    return item.detailEn;
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogItems.filter((item) => {
      const matchesCategory =
        categoryFilter === "all" || item.category === categoryFilter;
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        item.titleEn,
        item.titleOm,
        item.titleAm,
        item.summaryEn,
        item.summaryOm,
        item.summaryAm,
        item.detailEn,
        item.detailOm,
        item.detailAm,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [categoryFilter, searchQuery]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const selectedItem =
    selectedIndex >= 0 ? filteredItems[selectedIndex] ?? null : null;

  function handlePreviousItem() {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const prevIndex =
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[prevIndex].id);
  }

  function handleNextItem() {
    if (filteredItems.length === 0 || selectedIndex < 0) return;
    const nextIndex = (selectedIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIndex].id);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Message could not be sent.");
      }

      setNoticeMessage(t.sentSuccess);
      setNoticeSeverity("success");
      setNotice(true);
      form.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      setNoticeMessage(t.sentError);
      setNoticeSeverity("error");
      setNotice(true);
    }
  }

  function renderCategoryIcon(item: CatalogItem) {
    if (item.id === "education-support") {
      return <SchoolIcon sx={{ fontSize: 28, color: green }} />;
    }
    if (item.id === "health-wellbeing") {
      return <HealthAndSafetyIcon sx={{ fontSize: 28, color: green }} />;
    }
    return <GroupsIcon sx={{ fontSize: 28, color: green }} />;
  }

  return (
    <Box sx={{ bgcolor: "#F3F4F6", minHeight: "100vh" }}>
      {/* TOP UTILITY & NAVIGATION BAR */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ bgcolor: greenDark, color: "#FFFFFF", borderBottom: `2px solid ${gold}` }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between", py: 1 }}>
            <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  bgcolor: gold,
                  color: greenDark,
                  width: 42,
                  height: 42,
                  borderRadius: 1.5,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <FavoriteIcon />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: 16, letterSpacing: 0.4 }}>
                  MESERET TAYE
                </Typography>
                <Typography
                  sx={{ fontSize: 10, letterSpacing: 2, color: gold }}
                >
                  {t.foundationSub}
                </Typography>
              </Box>
            </Stack>

            <Stack
              direction="row"
              spacing={2.5}
              sx={{
                alignItems: "center",
                display: { xs: "none", md: "flex" },
              }}
            >
              {links.map((link) => (
                <Typography
                  key={link.label}
                  component="a"
                  href={link.href}
                  sx={{
                    textDecoration: "none",
                    color: "#F9FAFB",
                    fontWeight: 600,
                    fontSize: 14,
                    "&:hover": { color: gold },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
              <Stack direction="row" spacing={0.75}>
                {languageOrder.map((lang) => (
                  <Button
                    key={lang}
                    size="small"
                    onClick={() => setLanguage(lang)}
                    variant={language === lang ? "contained" : "outlined"}
                    sx={{
                      borderColor: language === lang ? gold : "rgba(255,255,255,0.35)",
                      color: language === lang ? greenDark : "#FFFFFF",
                      bgcolor: language === lang ? gold : "transparent",
                      borderRadius: 1.5,
                      textTransform: "none",
                      fontWeight: 700,
                      px: 1.25,
                      "&:hover": {
                        borderColor: gold,
                        bgcolor: language === lang ? "#E5C45B" : "rgba(255,255,255,0.1)",
                      },
                    }}
                  >
                    {languageLabels[lang]}
                  </Button>
                ))}
              </Stack>
            </Stack>

            <IconButton
              onClick={() => setMenuOpen(true)}
              sx={{ display: { xs: "flex", md: "none" }, color: "#FFFFFF" }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 260, p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
            <IconButton onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <List>
            {links.map((link) => (
              <ListItemButton
                key={link.label}
                component="a"
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
          <Stack spacing={1} sx={{ mt: 1 }}>
            {languageOrder.map((lang) => (
              <Button
                key={lang}
                fullWidth
                variant={language === lang ? "contained" : "outlined"}
                onClick={() => {
                  setLanguage(lang);
                  setMenuOpen(false);
                }}
                sx={{
                  borderColor: green,
                  color: language === lang ? "#FFFFFF" : green,
                  bgcolor: language === lang ? green : "transparent",
                  textTransform: "none",
                }}
              >
                {languageLabels[lang]}
              </Button>
            ))}
          </Stack>
        </Box>
      </Drawer>

      {/* HERO BANNER */}
      <Box
        id="home"
        sx={{
          background: `linear-gradient(120deg, ${green} 0%, #166534 70%, #1E4620 100%)`,
          color: "#FFFFFF",
          py: { xs: 7, md: 10 },
          borderBottom: "1px solid #D1D5DB",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 780 }}>
            <Typography
              sx={{ color: gold, fontWeight: 800, letterSpacing: 1.5, fontSize: 13, mb: 1.5 }}
            >
              {t.heroSmall}
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontWeight: 900,
                fontSize: { xs: 32, md: 50 },
                lineHeight: 1.15,
                mb: 2,
              }}
            >
              {t.heroTitle}
            </Typography>
            <Typography
              sx={{
                color: "#E5E7EB",
                fontSize: { xs: 15, md: 18 },
                lineHeight: 1.75,
                maxWidth: 660,
                mb: 3.5,
              }}
            >
              {t.heroText}
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                href="#catalog"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: gold,
                  color: greenDark,
                  px: 3,
                  py: 1.25,
                  borderRadius: 1.5,
                  fontWeight: 800,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#E5C45B" },
                }}
              >
                {t.learn}
              </Button>
              <Button
                href="#contact"
                variant="outlined"
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255,255,255,0.7)",
                  px: 3,
                  py: 1.25,
                  borderRadius: 1.5,
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                {t.contact}
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* ABOUT SECTION */}
      <Container id="about" maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.85fr" },
            gap: 4,
            alignItems: "stretch",
          }}
        >
          <Card
            elevation={0}
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: 2,
              p: { xs: 3, md: 4 },
            }}
          >
            <Typography
              sx={{ color: gold, fontWeight: 800, letterSpacing: 1.5, fontSize: 12, mb: 1 }}
            >
              {t.whoWeAre}
            </Typography>
            <Typography
              variant="h4"
              sx={{ color: green, fontWeight: 900, mb: 2 }}
            >
              {t.aboutTitle}
            </Typography>
            <Typography sx={{ color: "#374151", lineHeight: 1.8, fontSize: 16 }}>
              {t.aboutText}
            </Typography>
          </Card>

          <Stack spacing={2}>
            <Card
              elevation={0}
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderLeft: `5px solid ${gold}`,
                borderRadius: 2,
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography sx={{ fontWeight: 800, color: green, fontSize: 18, mb: 0.75 }}>
                  {t.mission}
                </Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.65, fontSize: 14 }}>
                  {t.missionText}
                </Typography>
              </CardContent>
            </Card>
            <Card
              elevation={0}
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderLeft: `5px solid ${green}`,
                borderRadius: 2,
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography sx={{ fontWeight: 800, color: green, fontSize: 18, mb: 0.75 }}>
                  {t.vision}
                </Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.65, fontSize: 14 }}>
                  {t.visionText}
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Box>
      </Container>

      {/* STRUCTURED CATALOG (SEARCH + CATEGORY FILTER + GRID CARDS) */}
      <Box id="catalog" sx={{ pb: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Card
            elevation={0}
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: 2,
              p: { xs: 2.5, md: 3.5 },
              mb: 3,
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{ justifyContent: "space-between", alignItems: { md: "center" }, mb: 2.5 }}
            >
              <Box>
                <Typography
                  sx={{ color: gold, fontWeight: 800, letterSpacing: 1.5, fontSize: 12 }}
                >
                  {t.whatWeDo}
                </Typography>
                <Typography variant="h4" sx={{ color: green, fontWeight: 900, mt: 0.5 }}>
                  {t.programTitle}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, fontSize: 14 }}>
                  {t.programText}
                </Typography>
              </Box>

              <TextField
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                sx={{ minWidth: { xs: "100%", md: 300 }, bgcolor: "#F9FAFB" }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Stack>

            <Divider sx={{ mb: 2 }} />

            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
              {(
                [
                  { key: "all", label: t.filterAll },
                  { key: "programs", label: t.filterPrograms },
                  { key: "gallery", label: t.filterGallery },
                ] as const
              ).map((tab) => (
                <Button
                  key={tab.key}
                  size="small"
                  onClick={() => setCategoryFilter(tab.key)}
                  variant={categoryFilter === tab.key ? "contained" : "outlined"}
                  sx={{
                    borderColor: green,
                    color: categoryFilter === tab.key ? "#FFFFFF" : green,
                    bgcolor: categoryFilter === tab.key ? green : "transparent",
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 1.5,
                    "&:hover": {
                      borderColor: green,
                      bgcolor: categoryFilter === tab.key ? "#166534" : "#F0F5EF",
                    },
                  }}
                >
                  {tab.label}
                </Button>
              ))}
            </Stack>
          </Card>

          {filteredItems.length === 0 ? (
            <Card
              elevation={0}
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: 2,
                p: 5,
                textAlign: "center",
              }}
            >
              <Typography color="text.secondary">{t.noResults}</Typography>
            </Card>
          ) : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: 2.5,
              }}
            >
              {filteredItems.map((item) => {
                const title = getItemTitle(item);
                const summary = getItemSummary(item);
                const badgeLabel =
                  item.category === "programs" ? t.badgeProgram : t.badgeGallery;

                return (
                  <Card
                    key={item.id}
                    elevation={0}
                    sx={{
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E5E7EB",
                      borderRadius: 2,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      overflow: "hidden",
                      transition: "0.2s",
                      "&:hover": {
                        borderColor: gold,
                        boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
                      },
                    }}
                  >
                    <Box>
                      <ButtonBase
                        onClick={() => setSelectedId(item.id)}
                        sx={{
                          width: "100%",
                          height: 165,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "#F0F5EF",
                          borderBottom: "1px solid #E5E7EB",
                          p: item.imageUrl ? 0 : 2,
                        }}
                      >
                        {item.imageUrl ? (
                          <Box
                            component="img"
                            src={item.imageUrl}
                            alt={title}
                            sx={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <Stack spacing={0.5} sx={{ alignItems: "center" }}>
                            {renderCategoryIcon(item)}
                            <Typography variant="caption" color="text.secondary">
                              {t.galleryPlaceholder}
                            </Typography>
                          </Stack>
                        )}
                      </ButtonBase>

                      <CardContent sx={{ p: 2.25, pb: 1.5 }}>
                        <Chip
                          label={badgeLabel}
                          size="small"
                          sx={{
                            mb: 1,
                            bgcolor: item.category === "programs" ? "#E7F0E6" : "#FEF9E7",
                            color: green,
                            fontWeight: 700,
                            fontSize: 11,
                          }}
                        />
                        <Typography
                          sx={{ fontWeight: 800, color: green, fontSize: 17, mb: 0.75 }}
                        >
                          {title}
                        </Typography>
                        <Typography
                          color="text.secondary"
                          sx={{ fontSize: 14, lineHeight: 1.6 }}
                        >
                          {summary}
                        </Typography>
                      </CardContent>
                    </Box>

                    <Box sx={{ px: 2.25, pb: 2.25, pt: 0.5 }}>
                      <Button
                        fullWidth
                        size="small"
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => setSelectedId(item.id)}
                        sx={{
                          borderColor: "#D1D5DB",
                          color: green,
                          fontWeight: 700,
                          textTransform: "none",
                          borderRadius: 1.5,
                          "&:hover": { borderColor: green, bgcolor: "#F0F5EF" },
                        }}
                      >
                        {t.quickView}
                      </Button>
                    </Box>
                  </Card>
                );
              })}
            </Box>
          )}
        </Container>
      </Box>

      {/* QUICK VIEW / LIGHTBOX MODAL */}
      <Dialog
        open={Boolean(selectedItem)}
        onClose={() => setSelectedId(null)}
        maxWidth="sm"
        fullWidth
      >
        {selectedItem && selectedIndex >= 0 && (
          <DialogContent sx={{ p: { xs: 3, sm: 4 }, position: "relative" }}>
            <IconButton
              aria-label="Close modal"
              onClick={() => setSelectedId(null)}
              sx={{ position: "absolute", top: 12, right: 12, color: green }}
            >
              <CloseIcon />
            </IconButton>

            {selectedItem.imageUrl ? (
              <Box
                component="img"
                src={selectedItem.imageUrl}
                alt={getItemTitle(selectedItem)}
                sx={{
                  width: "100%",
                  maxHeight: 300,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 2.5,
                }}
              />
            ) : (
              <Box
                sx={{
                  minHeight: 150,
                  border: `1.5px dashed ${gold}`,
                  borderRadius: 2,
                  bgcolor: "#F0F5EF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 2.5,
                  mb: 2.5,
                  textAlign: "center",
                }}
              >
                {renderCategoryIcon(selectedItem)}
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                  {t.galleryPlaceholder}
                </Typography>
              </Box>
            )}

            <Typography
              variant="h5"
              sx={{ color: green, fontWeight: 800, mb: 1.25, pr: 4 }}
            >
              {getItemTitle(selectedItem)}
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              {getItemDetail(selectedItem)}
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: "space-between", alignItems: "center", mt: 3 }}
            >
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={handlePreviousItem}
                sx={{
                  borderColor: green,
                  color: green,
                  textTransform: "none",
                  "&:hover": { borderColor: green, bgcolor: "#F0F5EF" },
                }}
              >
                {t.previous}
              </Button>

              <Typography variant="body2" color="text.secondary">
                {selectedIndex + 1} / {filteredItems.length}
              </Typography>

              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                onClick={handleNextItem}
                sx={{
                  bgcolor: green,
                  color: "#FFFFFF",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#166534" },
                }}
              >
                {t.next}
              </Button>
            </Stack>
          </DialogContent>
        )}
      </Dialog>

      {/* IMPACT STRIP */}
      <Box sx={{ bgcolor: green, color: "#FFFFFF", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <VolunteerActivismIcon sx={{ color: gold, fontSize: 46, mb: 1.5 }} />
          <Typography variant="h4" sx={{ fontWeight: 900, mb: 2 }}>
            {t.impactTitle}
          </Typography>
          <Typography sx={{ color: "#E5E7EB", fontSize: 16, lineHeight: 1.85 }}>
            {t.impactText}
          </Typography>
        </Container>
      </Box>

      {/* CONTACT SECTION */}
      <Container id="contact" maxWidth="md" sx={{ py: { xs: 7, md: 9 } }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            sx={{ color: gold, fontWeight: 800, letterSpacing: 1.5, fontSize: 12, mb: 0.75 }}
          >
            {t.getInTouch}
          </Typography>
          <Typography variant="h4" sx={{ color: green, fontWeight: 900, mb: 1.5 }}>
            {t.contactTitle}
          </Typography>
          <Typography color="text.secondary">{t.contactText}</Typography>
        </Box>

        <Card elevation={0} sx={{ bgcolor: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 2 }}>
          <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2.25}>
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
                    py: 1.4,
                    fontWeight: 800,
                    textTransform: "none",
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
              {t.contactDemoNote}
            </Typography>
          </CardContent>
        </Card>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          sx={{ justifyContent: "center", mt: 3.5 }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <EmailIcon sx={{ color: green }} />
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              {contactEmail || t.contactEmailPlaceholder}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <LocationOnIcon sx={{ color: green }} />
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              {contactLocation || t.contactLocationPlaceholder}
            </Typography>
          </Stack>
        </Stack>
      </Container>

      {/* FOOTER */}
      <Box sx={{ bgcolor: greenDark, color: "#FFFFFF", py: 3.5 }}>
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
        <Alert
          severity={noticeSeverity}
          onClose={() => setNotice(false)}
          sx={{ width: "100%" }}
        >
          {noticeMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}