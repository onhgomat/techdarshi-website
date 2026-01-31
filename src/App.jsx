import React, { useEffect, useState } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from "react-router-dom";
import Navbar from "./components/Navbar";

import "./App.css";
import "./components/About.css";


/* ---------- LANGUAGE DATA ---------- */

const languageData = {
  en: {
    nav: {
      about: "About",
      editorial: "Editorial Board",
      magazines: "Magazines",
      audiobooks: "Audiobooks",
      podcasts: "Podcasts",
      news: "News",
    },
  },
  bn: {
    nav: {
      about: "আমাদের সম্পর্কে",
      editorial: "সম্পাদক মণ্ডলী",
      magazines: "ম্যাগাজিন",
      audiobooks: "অডিওবুক",
      podcasts: "পডকাস্ট",
      news: "সংবাদ",
    },
  },
};

/* ---------------- MAGAZINES DATA ---------------- */
const magazinesRows = Array.from({ length: 8 }, () =>
  Array.from({ length: 25 }, (_, i) => ({
    id: i,
    title: `Magazine ${i + 1}`,
    date: new Date(),
    image: "https://via.placeholder.com/200x250",
  }))
);
const topics = [
  {
    name: "MIT Technology Review",
    coverImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/MIT_Technology_Review_Cover_Sep-Oct_2024.jpg/640px-MIT_Technology_Review_Cover_Sep-Oct_2024.jpg",
    titles: [
      "AI & Machine Learning",
      "Future Computing",
      "Quantum Technology",
      "Biotech & Health Tech",
      "Cyber Insights",
      "Space & Satellites",
      "Innovation Leaders",
      "Tech Policy",
      "Data & Code",
      "Quantum Frontiers",
    ],
  },
  {
    name: "Wired",
    coverImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Wired_US_magazine_Nov-Dec_2024_cover.jpg/640px-Wired_US_magazine_Nov-Dec_2024_cover.jpg",
    // public thumbnail from Wikipedia (may remain stable)
    titles: [
      "Tech & Society",
      "Cybersecurity",
      "AI Culture",
      "Future of Work",
      "Blockchain & Crypto",
      "VR/AR Tech",
      "Innovation Labs",
      "Mobile & Devices",
      "Tech Business",
      "Digital Culture",
    ],
  },
  {
    name: "Popular Mechanics",
    coverImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Popular_Mechanics_Cover_%281902%29.jpg/640px-Popular_Mechanics_Cover_%281902%29.jpg",
    // iconic *first issue* cover (public domain) from Wikipedia
    titles: [
      "Engineering Marvels",
      "DIY Tech",
      "Gadgets & Gear",
      "Space Exploration",
      "Home Innovation",
      "Future Machines",
      "Energy Solutions",
      "Automotive Tech",
      "Outdoor Tech",
      "World of Science",
    ],
  },
  {
    name: "IEEE Spectrum",
    coverImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/IEEE_Spectrum_January_2022.webp/640px-IEEE_Spectrum_January_2022.webp",
    // public cover image from Wikipedia — relatively recent
    titles: [
      "Engineering Frontiers",
      "AI & Robotics",
      "Quantum Breakthroughs",
      "Energy Tech",
      "Biomedical Systems",
      "Future Cities",
      "Computing Trends",
      "Tech Policy",
      "Smart Materials",
      "Network Innovation",
    ],
  },
  {
    name: "Scientific American",
    coverImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/SciAm-July-2023.jpg/640px-SciAm-July-2023.jpg",
    // example cover from Wikipedia (used because SciAm often features tech topics)
    titles: [
      "Science & Tech Today",
      "AI in Society",
      "Biotech Frontiers",
      "Quantum Mysteries",
      "Cosmic Discoveries",
      "Human Cognition",
      "Environmental Tech",
      "Brain & Behavior",
      "Materials Revolution",
      "Future of Computing",
    ],
  },
];

// Month names
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Topic-wise indexes (DIFFERENT FOR EACH MAGAZINE TYPE)
const topicIndexes = {
  "Future of AI": [
    "Rise of Generative AI",
    "Ethical Challenges in AI",
    "AI in Healthcare",
    "Automation & Jobs",
    "Future of Intelligent Systems",
  ],

  "Quantum Computing": [
    "What Are Qubits?",
    "Superposition Explained",
    "Quantum Supremacy",
    "Real-World Applications",
    "Post-Quantum Security",
  ],

  "Cyber Security": [
    "Modern Cyber Threats",
    "Ransomware Attacks",
    "Zero Trust Security",
    "Cloud & Network Security",
    "Cybersecurity Careers",
  ],

  "Robotics": [
    "Industrial Automation",
    "Humanoid Robots",
    "AI in Robotics",
    "Autonomous Navigation",
    "Robots in Healthcare",
  ],

  "Space Technology": [
    "Reusable Rockets",
    "Satellite Communication",
    "Mars Exploration",
    "Space Mining",
    "Future of Space Travel",
  ],
};

// Random month generator
function getRandomMonth() {
  const randomIndex = Math.floor(Math.random() * monthNames.length);
  return monthNames[randomIndex];
}

// FINAL MAGAZINE ARRAY
export const magazines = Array.from({ length: 100 }, (_, i) => {
  const topic = topics[i % topics.length];
  const title = topic.titles[i % topic.titles.length];

  // Random month
  const monthName = getRandomMonth();
  const monthIndex = monthNames.indexOf(monthName);
  const date = new Date(2025, monthIndex, 1);

  return {
    id: i + 1,
    title,
    date,
    month: monthName,

    // ✅ DIFFERENT INDEX BASED ON TOPIC
    index: topicIndexes[topic.name] || [
      "Editorial",
      "Industry Overview",
      "Expert Insights",
      "Case Studies",
      "Future Outlook",
    ],

    mainTopic: topic.name,
    coverImage: topic.coverImage,

    // keep routing consistent
    url: `/magazines/${i + 1}`,
  };
});

/* ---------------- AUDIOBOOKS DATA (PUBLIC DOMAIN) ---------------- */
/* ---------------- AUDIOBOOKS DATA (50+ Technology-focused) ---------------- */
export const audiobooks = [
  { id: 1, title: "Pride and Prejudice", narrator: "LibriVox", duration: "≈11h", image: "https://archive.org/services/img/prideprejudice_librivox", url: "https://archive.org/stream/prideprejudice_librivox/prideprejudice_librivox_dj.mp3" },
  { id: 2, title: "Frankenstein", narrator: "LibriVox", duration: "≈7h", image: "https://archive.org/services/img/frankenstein_1004_librivox", url: "https://archive.org/stream/frankenstein_1004_librivox/frankenstein_1004_librivox_dj.mp3" },
  { id: 3, title: "Dracula", narrator: "LibriVox", duration: "≈21h", image: "https://archive.org/services/img/dracula_0907_librivox", url: "https://archive.org/stream/dracula_0907_librivox/dracula_0907_librivox_dj.mp3" },
  { id: 4, title: "Alice’s Adventures in Wonderland", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/alicesadventuresinwonderland_librivox", url: "https://archive.org/stream/alicesadventuresinwonderland_librivox/alicesadventuresinwonderland_librivox_dj.mp3" },
  { id: 5, title: "The Adventures of Sherlock Holmes", narrator: "LibriVox", duration: "≈10h", image: "https://archive.org/services/img/adventuresofsherlockholmes_librivox", url: "https://archive.org/stream/adventuresofsherlockholmes_librivox/adventuresofsherlockholmes_librivox_dj.mp3" },
  { id: 6, title: "War and Peace", narrator: "LibriVox", duration: "≈60h", image: "https://archive.org/services/img/warandpeace_librivox", url: "https://archive.org/stream/warandpeace_librivox/warandpeace_librivox_dj.mp3" },
  { id: 7, title: "The Count of Monte Cristo", narrator: "LibriVox", duration: "≈52h", image: "https://archive.org/services/img/countofmontecristo_librivox", url: "https://archive.org/stream/countofmontecristo_librivox/countofmontecristo_librivox_dj.mp3" },
  { id: 8, title: "Les Misérables (Part 1)", narrator: "LibriVox", duration: "≈16h", image: "https://archive.org/services/img/lesmiserablespart1_librivox", url: "https://archive.org/stream/lesmiserablespart1_librivox/lesmiserablespart1_librivox_dj.mp3" },
  { id: 9, title: "The Time Machine", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/timemachine_librivox", url: "https://archive.org/stream/timemachine_librivox/timemachine_librivox_dj.mp3" },
  { id: 10, title: "The Invisible Man", narrator: "LibriVox", duration: "≈6h", image: "https://archive.org/services/img/invisibleman_librivox", url: "https://archive.org/stream/invisibleman_librivox/invisibleman_librivox_dj.mp3" },
  { id: 11, title: "Treasure Island", narrator: "LibriVox", duration: "≈8h", image: "https://archive.org/services/img/treasureisland_librivox", url: "https://archive.org/stream/treasureisland_librivox/treasureisland_librivox_dj.mp3" },
  { id: 12, title: "Jane Eyre", narrator: "LibriVox", duration: "≈19h", image: "https://archive.org/services/img/janeeyre_librivox", url: "https://archive.org/stream/janeeyre_librivox/janeeyre_librivox_dj.mp3" },
  { id: 13, title: "Sense and Sensibility", narrator: "LibriVox", duration: "≈9h", image: "https://archive.org/services/img/senseandsensibility_librivox", url: "https://archive.org/stream/senseandsensibility_librivox/senseandsensibility_librivox_dj.mp3" },
  { id: 14, title: "A Tale of Two Cities", narrator: "LibriVox", duration: "≈11h", image: "https://archive.org/services/img/taleoftwocities_librivox", url: "https://archive.org/stream/taleoftwocities_librivox/taleoftwocities_librivox_dj.mp3" },
  { id: 15, title: "Gulliver’s Travels", narrator: "LibriVox", duration: "≈10h", image: "https://archive.org/services/img/gulliverstravels_librivox", url: "https://archive.org/stream/gulliverstravels_librivox/gulliverstravels_librivox_dj.mp3" },
  { id: 16, title: "The Secret Garden", narrator: "LibriVox", duration: "≈6h", image: "https://archive.org/services/img/secretgarden_librivox", url: "https://archive.org/stream/secretgarden_librivox/secretgarden_librivox_dj.mp3" },
  { id: 17, title: "Peter Pan", narrator: "LibriVox", duration: "≈4h", image: "https://archive.org/services/img/peterpan_librivox", url: "https://archive.org/stream/peterpan_librivox/peterpan_librivox_dj.mp3" },
  { id: 18, title: "Black Beauty", narrator: "LibriVox", duration: "≈12h", image: "https://archive.org/services/img/blackbeauty_librivox", url: "https://archive.org/stream/blackbeauty_librivox/blackbeauty_librivox_dj.mp3" },
  { id: 19, title: "The War of the Worlds", narrator: "LibriVox", duration: "≈6h", image: "https://archive.org/services/img/warworlds_librivox", url: "https://archive.org/stream/warworlds_librivox/warworlds_librivox_dj.mp3" },
  { id: 20, title: "The Call of the Wild", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/callofthewild_librivox", url: "https://archive.org/stream/callofthewild_librivox/callofthewild_librivox_dj.mp3" },
  { id: 21, title: "Metamorphosis", narrator: "LibriVox", duration: "≈1h", image: "https://archive.org/services/img/metamorphosis_librivox", url: "https://archive.org/stream/metamorphosis_librivox/metamorphosis_librivox_dj.mp3" },
  { id: 22, title: "Crime and Punishment", narrator: "LibriVox", duration: "≈30h", image: "https://archive.org/services/img/crimeandpunishment_librivox", url: "https://archive.org/stream/crimeandpunishment_librivox/crimeandpunishment_librivox_dj.mp3" },
  { id: 23, title: "The Adventures of Tom Sawyer", narrator: "LibriVox", duration: "≈8h", image: "https://archive.org/services/img/tomsawyer_librivox", url: "https://archive.org/stream/tomsawyer_librivox/tomsawyer_librivox_dj.mp3" },
  { id: 24, title: "The Prince and the Pauper", narrator: "LibriVox", duration: "≈4h", image: "https://archive.org/services/img/princeandpauper_librivox", url: "https://archive.org/stream/princeandpauper_librivox/princeandpauper_librivox_dj.mp3" },
  { id: 25, title: "The Odyssey", narrator: "LibriVox", duration: "≈12h", image: "https://archive.org/services/img/odyssey_librivox", url: "https://archive.org/stream/odyssey_librivox/odyssey_librivox_dj.mp3" },
  { id: 26, title: "The Iliad", narrator: "LibriVox", duration: "≈15h", image: "https://archive.org/services/img/iliad_librivox", url: "https://archive.org/stream/iliad_librivox/iliad_librivox_dj.mp3" },
  { id: 27, title: "Anna Karenina", narrator: "LibriVox", duration: "≈32h", image: "https://archive.org/services/img/annakarenina_librivox", url: "https://archive.org/stream/annakarenina_librivox/annakarenina_librivox_dj.mp3" },
  { id: 28, title: "Emma", narrator: "LibriVox", duration: "≈14h", image: "https://archive.org/services/img/emma_librivox", url: "https://archive.org/stream/emma_librivox/emma_librivox_dj.mp3" },
  { id: 29, title: "Little Women", narrator: "LibriVox", duration: "≈18h", image: "https://archive.org/services/img/littlewomen_librivox", url: "https://archive.org/stream/littlewomen_librivox/littlewomen_librivox_dj.mp3" },
  { id: 30, title: "Aesop’s Fables", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/aesopsfables_librivox", url: "https://archive.org/stream/aesopsfables_librivox/aesopsfables_librivox_dj.mp3" },
  { id: 31, title: "The Pilgrim’s Progress", narrator: "LibriVox", duration: "≈10h", image: "https://archive.org/services/img/pilgrimsprogress_librivox", url: "https://archive.org/stream/pilgrimsprogress_librivox/pilgrimsprogress_librivox_dj.mp3" },
  { id: 32, title: "Ivanhoe", narrator: "LibriVox", duration: "≈19h", image: "https://archive.org/services/img/ivanhoe_librivox", url: "https://archive.org/stream/ivanhoe_librivox/ivanhoe_librivox_dj.mp3" },
  { id: 33, title: "Don Quixote", narrator: "LibriVox", duration: "≈60h", image: "https://archive.org/services/img/donquixote_librivox", url: "https://archive.org/stream/donquixote_librivox/donquixote_librivox_dj.mp3" },
  { id: 34, title: "The Count of Monte Cristo (Part II)", narrator: "LibriVox", duration: "≈55h", image: "https://archive.org/services/img/countofmontecristoII_librivox", url: "https://archive.org/stream/countofmontecristoII_librivox/countofmontecristoII_librivox_dj.mp3" },
  { id: 35, title: "The Three Musketeers", narrator: "LibriVox", duration: "≈22h", image: "https://archive.org/services/img/threemusketeers_librivox", url: "https://archive.org/stream/threemusketeers_librivox/threemusketeers_librivox_dj.mp3" },
  { id: 36, title: "The Secret Adversary", narrator: "LibriVox", duration: "≈6h", image: "https://archive.org/services/img/secretadversary_librivox", url: "https://archive.org/stream/secretadversary_librivox/secretadversary_librivox_dj.mp3" },
  { id: 37, title: "Kim (Rudyard Kipling)", narrator: "LibriVox", duration: "≈12h", image: "https://archive.org/services/img/kim_librivox", url: "https://archive.org/stream/kim_librivox/kim_librivox_dj.mp3" },
  { id: 38, title: "Sherlock Holmes: The Hound of the Baskervilles", narrator: "LibriVox", duration: "≈7h", image: "https://archive.org/services/img/baskervilles_librivox", url: "https://archive.org/stream/baskervilles_librivox/baskervilles_librivox_dj.mp3" },
  { id: 39, title: "The Red Badge of Courage", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/redbadgeofcourage_librivox", url: "https://archive.org/stream/redbadgeofcourage_librivox/redbadgeofcourage_librivox_dj.mp3" },
  { id: 40, title: "Middlemarch", narrator: "LibriVox", duration: "≈28h", image: "https://archive.org/services/img/middlemarch_librivox", url: "https://archive.org/stream/middlemarch_librivox/middlemarch_librivox_dj.mp3" },
  { id: 41, title: "The Republic (Plato)", narrator: "LibriVox", duration: "≈10h", image: "https://archive.org/services/img/republic_librivox", url: "https://archive.org/stream/republic_librivox/republic_librivox_dj.mp3" },
  { id: 42, title: "Paradise Lost", narrator: "LibriVox", duration: "≈21h", image: "https://archive.org/services/img/paradisefound_librivox", url: "https://archive.org/stream/paradisefound_librivox/paradisefound_librivox_dj.mp3" },
  { id: 43, title: "Beowulf", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/beowulf_librivox", url: "https://archive.org/stream/beowulf_librivox/beowulf_librivox_dj.mp3" },
  { id: 44, title: "Leaves of Grass", narrator: "LibriVox", duration: "≈12h", image: "https://archive.org/services/img/leavesofgrass_librivox", url: "https://archive.org/stream/leavesofgrass_librivox/leavesofgrass_librivox_dj.mp3" },
  { id: 45, title: "The Prince (Machiavelli)", narrator: "LibriVox", duration: "≈2h", image: "https://archive.org/services/img/prince_machiavelli_librivox", url: "https://archive.org/stream/prince_machiavelli_librivox/prince_machiavelli_librivox_dj.mp3" },
  { id: 46, title: "The Federalist Papers", narrator: "LibriVox", duration: "≈11h", image: "https://archive.org/services/img/federalistpapers_librivox", url: "https://archive.org/stream/federalistpapers_librivox/federalistpapers_librivox_dj.mp3" },
  { id: 47, title: "Walden", narrator: "LibriVox", duration: "≈7h", image: "https://archive.org/services/img/walden_librivox", url: "https://archive.org/stream/walden_librivox/walden_librivox_dj.mp3" },
  { id: 48, title: "The Pearl", narrator: "John Steinbeck (public domain)", duration: "≈3h", image: "https://archive.org/services/img/thepearl_librivox", url: "https://archive.org/stream/thepearl_librivox/thepearl_librivox_dj.mp3" },
  { id: 49, title: "The Wind in the Willows", narrator: "LibriVox", duration: "≈9h", image: "https://archive.org/services/img/windinthemwillows_librivox", url: "https://archive.org/stream/windinthemwillows_librivox/windinthemwillows_librivox_dj.mp3" },
  { id: 50, title: "A Christmas Carol", narrator: "LibriVox", duration: "≈3h", image: "https://archive.org/services/img/achristmascarol_librivox", url: "https://archive.org/stream/achristmascarol_librivox/achristmascarol_librivox_dj.mp3" },
];


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}
/* ---------------- LOGIN ---------------- */

function Login({ setUser }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [isSignup, setIsSignup] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(60);
  const [resendCount, setResendCount] = useState(0);

  const timerRef = React.useRef(null);

  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users") || "{}")
  );

  // 🔐 LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    if (!users[username] || users[username].password !== password) {
      alert("Invalid username or password");
      return;
    }

    localStorage.setItem("user", username);
    setUser(username);
    navigate("/");
  };

  // 🆕 SIGN UP
  const handleSignup = (e) => {
    e.preventDefault();

    if (users[username]) {
      alert("Username already exists");
      return;
    }

    const updatedUsers = {
      ...users,
      [username]: { password, phone },
    };

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Account created successfully!");
    setIsSignup(false);
    setUsername("");
    setPassword("");
    setPhone("");
  };

  // 📩 SEND OTP
  const sendOtp = () => {
    if (!users[username]) {
      alert("Username not found");
      return;
    }

    if (resendCount >= 3) {
      alert("OTP resend limit reached. Try later.");
      return;
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);
    setOtpSent(true);
    setOtpTimer(60);
    setResendCount((prev) => prev + 1);

    alert(
      `OTP sent to ${users[username].phone}\n(Demo OTP: ${otpCode})`
    );

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 🔁 RESET PASSWORD
  const handleResetPassword = () => {
    if (otpTimer === 0) {
      alert("OTP expired. Please resend OTP.");
      return;
    }

    if (otp !== generatedOtp) {
      alert("Invalid OTP");
      return;
    }

    const updatedUsers = {
      ...users,
      [username]: {
        ...users[username],
        password: newPassword,
      },
    };

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Password reset successful!");
    setIsForgot(false);
    setOtpSent(false);
    setOtp("");
    setNewPassword("");
    setResendCount(0);
  };

  // 🔴 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>
          {isSignup ? "Create Account" : isForgot ? "Reset Password" : "Login"}
        </h1>

        {!isForgot && (
          <form onSubmit={isSignup ? handleSignup : handleLogin}>
            <div style={fieldStyle}>
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={inputStyle}
              />
            </div>

            {isSignup && (
              <div style={fieldStyle}>
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
            )}

            <div style={fieldStyle}>
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={inputStyle}
              />
            </div>

            {!isSignup && (
              <div style={{ textAlign: "right", marginBottom: "15px" }}>
                <button
                  type="button"
                  onClick={() => setIsForgot(true)}
                  style={forgotBtn}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button type="submit" style={loginBtn}>
              {isSignup ? "Sign Up" : "Login"}
            </button>
          </form>
        )}

        {isForgot && (
          <>
            <div style={fieldStyle}>
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={inputStyle}
              />
            </div>

            {!otpSent ? (
              <button style={loginBtn} onClick={sendOtp}>
                Send OTP
              </button>
            ) : (
              <>
                <div style={fieldStyle}>
                  <label>OTP</label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div style={fieldStyle}>
                  <label>New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <button style={loginBtn} onClick={handleResetPassword}>
                  Reset Password
                </button>

                <button
                  style={toggleBtn}
                  disabled={otpTimer !== 0}
                  onClick={sendOtp}
                >
                  {otpTimer > 0
                    ? `Resend OTP in ${otpTimer}s`
                    : "Resend OTP"}
                </button>
              </>
            )}

            <button
              style={toggleBtn}
              onClick={() => {
                setIsForgot(false);
                setOtpSent(false);
                setResendCount(0);
              }}
            >
              Back to Login
            </button>
          </>
        )}

        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}

/* 🎨 Styles */
const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
};

const cardStyle = {
  width: "380px",
  background: "white",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 4px 25px rgba(0,0,0,0.1)",
};

const titleStyle = {
  marginBottom: "25px",
  textAlign: "center",
};

const fieldStyle = {
  marginBottom: "20px",
};



const loginBtn = {
  width: "100%",
  padding: "12px",
  background: "#4f46e5",
  color: "white",
  fontSize: "16px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const toggleBtn = {
  width: "100%",
  marginTop: "15px",
  background: "transparent",
  color: "#4f46e5",
  border: "none",
  cursor: "pointer",
};

const logoutBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  background: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const forgotBtn = {
  background: "transparent",
  border: "none",
  color: "#4f46e5",
  cursor: "pointer",
  fontSize: "14px",
  textDecoration: "underline",
};

/* ---------------- SUBMIT MANUSCRIPT PAGE (WITH CONSENT) ---------------- */
function SubmitManuscript() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const [abstractError, setAbstractError] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const title = e.target.title.value.trim();
    const abstract = e.target.abstract.value.trim();
    const file = e.target.file.files[0];

    if (!title || !abstract || !file) {
      setError("⚠️ Please fill all fields");
      return;
    }

    const wordCount = abstract.split(/\s+/).filter(Boolean).length;
    if (wordCount > 100) {
      setError("⚠️ Abstract must be within 100 words");
      return;
    }

    if (file.type !== "application/pdf") {
      setError("❌ Only PDF files are allowed");
      return;
    }

    if (!agreed) {
      setError("⚠️ You must agree to all terms before submitting");
      return;
    }

    console.log("Manuscript Submitted:", { title, abstract, file });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "3rem" }}>
        🎉 Manuscript Submitted Successfully!
      </h2>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "2rem auto",
        padding: "35px",
        background: "#ffffff",
        borderRadius: "14px",
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "25px" }}>
        📝 Submit Manuscript
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          type="text"
          placeholder="Manuscript Title"
          required
          style={inputStyle}
        />

        <textarea
          name="abstract"
          placeholder="Abstract (max 100 words)"
          rows="4"
          required
          style={inputStyle}
          onChange={(e) => {
            const words = e.target.value.trim().split(/\s+/).filter(Boolean);
            setAbstractError(
              words.length > 100 ? "⚠️ Abstract must be within 100 words" : ""
            );
          }}
        />

        {abstractError && (
          <div style={{ color: "red", marginBottom: "15px", fontWeight: "600" }}>
            {abstractError}
          </div>
        )}

        <input
          name="file"
          type="file"
          accept="application/pdf"
          required
          style={{ marginBottom: "15px" }}
        />

        {/* UPDATED LEGAL TEXT */}
 <div
  style={{
    maxHeight: "320px",
    overflowY: "auto",
    border: "1px solid #ccc",
    padding: "18px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "18px",
    background: "#fafafa",
    lineHeight: "1.7",
  }}
>
  <h3>Author Compliance & Consent Agreement</h3>

  <h4>1. Author Compliance Declaration</h4>
  <ul>
    <li>The submitted work is original and created by me.</li>
    <li>I own the copyright and have full authority to submit it to Techdorshi.</li>
    <li>No plagiarism, fabricated data, or uncredited material is included.</li>
    <li>The work complies with all ethical, editorial, and legal standards.</li>
    <li>
      Techdorshi shall not be responsible for any disputes or controversies arising
      from the content.
    </li>
  </ul>

  <hr />

  <h4>2. Author Consent Form</h4>
  <ul>
    <li>
      I grant Techdorshi a non-exclusive, royalty-free, worldwide license to publish,
      display, distribute, and archive the work.
    </li>
    <li>
      Permission includes use of excerpts for promotional purposes, including
      newsletters and social media.
    </li>
    <li>
      Minor edits for grammar, formatting, and clarity are permitted.
    </li>
    <li>No major content changes will be made without my approval.</li>
  </ul>

  <h4 style={{ marginTop: "12px" }}>YouTube & Audio Rights</h4>
  <ul>
    <li>
      I grant full consent to create, publish, and distribute audio versions and
      YouTube/video content derived from my work.
    </li>
    <li>
      This permission applies across all Techdorshi digital platforms.
    </li>
    <li>
      I accept full responsibility for any legal, public, or copyright issues
      arising from such usage.
    </li>
  </ul>

  <hr />

  <h4>3. Copyright Agreement</h4>
  <ul>
    <li>The author retains full copyright ownership of the work.</li>
    <li>
      Techdorshi receives a non-exclusive, royalty-free, worldwide license while the
      work remains published.
    </li>
    <li>Author attribution is mandatory and shall not be removed.</li>
  </ul>

  <p>
    <strong>
      By checking the box below, I confirm that I have read, understood, and agreed to
      all the above terms.
    </strong>
  </p>
</div>


        <label
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "15px",
            fontWeight: "600",
          }}
        >
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          I agree to all terms and agreements
        </label>

        {error && (
          <div style={{ color: "red", marginBottom: "12px", fontWeight: "600" }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={!agreed}
          style={{
            width: "100%",
            padding: "14px",
            background: agreed ? "#01a5ec" : "#bdbdbd",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: agreed ? "pointer" : "not-allowed",
            fontSize: "16px",
          }}
        >
          Submit Manuscript
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};


/* ---------------- MAGAZINE DETAILS ---------------- */
function MagazinePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const mag = magazines.find((m) => m.id === parseInt(id));
  const user = localStorage.getItem("user");

  const [focusMode, setFocusMode] = useState(false);

  if (!mag) return <h2 style={{ padding: "2rem" }}>Magazine not found</h2>;

  const month = new Date(mag.date).toLocaleString("default", {
    month: "long",
  });

  const handlePlanSelect = (plan) => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!plan) return;
    navigate(`/purchase/${mag.id}/${plan}`);
  };

  return (
    <div className={focusMode ? "mx-wrapper" : "app"}>
      <div
        className={focusMode ? "mx-mag-detail" : "mag-detail"}
        onClick={() => {
          if (!focusMode) setFocusMode(true);
        }}
      >
        <h1>{mag.title}</h1>
        <p>{month}</p>

        {/* INDEX (no zoom trigger) */}
        <div
          style={{ marginTop: "1.5rem" }}
          onClick={(e) => e.stopPropagation()}
        >
          <h2>📚 Index</h2>
          <ol>
            {mag.index.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        </div>

        {/* OFFER BOX (no zoom trigger) */}
        <div
          className="offer-box"
          onClick={(e) => e.stopPropagation()}
        >
          🎁 Subscribe Annually to get:
          <br />
          Free gifts 🎁 | Free webinar/seminar 📚 | Job-oriented courses 💼
          <br /><br />
          🎁 Special Referral Rewards!
          <br />
          ⭐ Refer 5 → 1 Month FREE
          <br />
          ⭐ Refer 10 → 2 Months FREE
        </div>

        {/* PAYMENT (no zoom trigger) */}
        <div
          className="payment-box"
          onClick={(e) => e.stopPropagation()}
        >
          <h2>Subscribe</h2>
          <select
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => handlePlanSelect(e.target.value)}
          >
            <option value="">Select Plan</option>
            <option value="half">Half-Yearly – ₹160</option>
            <option value="yearly">Yearly – ₹300</option>
          </select>
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPANY FOOTER ---------------- */
function CompanyFooter() {
  return (
    <footer
      style={{
      
        color: "#f9fafb",
        padding: "30px 50px 20px",
        paddingTop: "70px",
      }}
    >
      {/* TOP GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
        }}
      >
        {/* COMPANY INFO */}
        <div>
          <h2 style={{ color: "#7dd3fc", marginBottom: "12px" }}>
            Techdarshi
          </h2>
          <p style={{ lineHeight: "1.8", fontSize: "14px", color: "#f1f5f9" }}>
            Techdarshi is West Bengal’s first technology-focused magazine,
            dedicated to simplifying complex technologies and making them
            accessible to everyone.
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h3 style={footerHeading}>Contact</h3>

          <a href="mailto:contact@qusbi.com" style={footerLink}>
            📧 contact@qusbi.com
          </a>

          <a href="tel:+919999999999" style={footerLink}>
            📞 +91 8240523951
          </a>

          <a
            href="https://www.qusbi.com"
            target="_blank"
            rel="noopener noreferrer"
            style={footerLink}
          >
            🌐 www.qusbi.com
          </a>

          <a
              href="https://www.google.com/maps/search/?api=1&query=Triguna+Sen+Auditorium,+Jadavpur+University,+Kolkata+700032"
            target="_blank"
            rel="noopener noreferrer"
            style={footerLink}
          >
            📍 706/A3, 7th Floor, Technology Bhavan, Jadavpur University, Kolkata - 700032
          </a>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 style={footerHeading}>Quick Links</h3>
          <Link to="/about" style={footerLink}>About Us</Link>
          <Link to="/editorial" style={footerLink}>Editorial Board</Link>
          <Link to="/submit-manuscript" style={footerLink}>Submit Manuscript</Link>
          <Link to="/" style={footerLink}>Magazines</Link>
          <Link to="/news" style={footerLink}>News</Link>
          <Link to="/podcasts" style={footerLink}>Podcasts</Link>
          <Link to="/audiobooks" style={footerLink}>Audiobooks</Link>
        </div>

        {/* LEGAL */}
        <div>
          <h3 style={footerHeading}>Legal</h3>
          <p style={footerText}>Privacy Policy</p>
          <p style={footerText}>Terms & Conditions</p>
          <p style={footerText}>Copyright Policy</p>
          <p style={footerText}>Author Ethics & Compliance</p>
        </div>
      </div>

      {/* SEND MESSAGE FORM */}
      <div
        style={{
          marginTop: "50px",
          paddingTop: "30px",
          borderTop: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <h3 style={{ ...footerHeading, textAlign: "center" }}>
          Send Us a Message
        </h3>

        <form
          style={{
            maxWidth: "600px",
            margin: "20px auto 0",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            style={formInput}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            style={formInput}
            required
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            style={formInput}
            required
          />

          <button type="submit" style={submitBtn}>
            Send Message
          </button>
        </form>
      </div>

      {/* BOTTOM BAR */}
      <div
        style={{
          marginTop: "40px",
          borderTop: "1px solid rgba(255,255,255,0.35)",
          paddingTop: "12px",
          textAlign: "center",
          fontSize: "13px",
          color: "#f8fafc",
        }}
      >
        © {new Date().getFullYear()} Techdarshi Magazine. All rights reserved.
      </div>
    </footer>
  );
}

/* STYLES */
const footerHeading = {
  marginBottom: "12px",
  color: "#7dd3fc",
  fontSize: "16px",
};

const footerText = {
  fontSize: "14px",
  marginBottom: "6px",
  color: "#f1f5f9",
};

const footerLink = {
  display: "block",
  fontSize: "14px",
  marginBottom: "6px",
  color: "#f1f5f9",
  textDecoration: "none",
};

const formInput = {
  padding: "10px 12px",
  borderRadius: "6px",
  border: "none",
  fontSize: "14px",
  outline: "none",
};

const submitBtn = {
  background: "#38bdf8",
  color: "#020617",
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
};


/* ---------------- PURCHASE PAGE ---------------- */
function PurchasePage() {
  const { id, plan } = useParams();
  const mag = magazines.find((m) => m.id === parseInt(id));
  const user = localStorage.getItem("user");

  const [showQR, setShowQR] = useState(false);
  const [upiLink, setUpiLink] = useState("");
  const [qrAmount, setQrAmount] = useState("");

  if (!user) return <Login />;
  if (!mag) return <h2 style={{ padding: "2rem" }}>Magazine not found</h2>;

  const handleBuy = (type) => {
    let amount = plan === "half" ? 99950 : 199900;
    if (type === "ebook") amount = Math.floor(amount / 2);

    /* ---------- QR SETUP (NO UI CHANGE) ---------- */
    const rupees = (amount / 100).toFixed(2);
    const upiId = "techdarshi@upi"; // 🔴 replace with your real UPI ID
    const upi = `upi://pay?pa=${upiId}&pn=Techdarshi&am=${rupees}&cu=INR&tn=${type}-${mag.title}`;

    setQrAmount(rupees);
    setUpiLink(upi);
    setShowQR(true);

    /* ---------- RAZORPAY (UNCHANGED) ---------- */
    const options = {
      key: "rzp_live_XXXXXXXX",
      amount,
      currency: "INR",
      name: "Techdarshi",
      description: `${type.toUpperCase()} for ${mag.title}`,
      handler: function (response) {
        alert(
          "Payment Successful 🎉\nPayment ID: " +
            response.razorpay_payment_id
        );
        setShowQR(false);
      },
      theme: { color: "#0f172a" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="app" style={{ padding: "2rem", textAlign: "center" }}>
      <h1>{mag.title}</h1>
      <p style={{ fontSize: "18px", marginTop: "10px" }}>
        Selected Plan: {plan === "half" ? "Half-Yearly" : "Yearly"}
      </p>

      <h2 style={{ marginTop: "40px", marginBottom: "20px" }}>
        Choose Format to Buy
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "80px",
          flexWrap: "wrap",
        }}
      >
        {/* e-Book Box (UNCHANGED) */}
        <div style={{ border: "2px solid #0f172a", borderRadius: "12px", padding: "30px 20px", width: "250px", cursor: "pointer", background: "linear-gradient(135deg, #e0f7fa, #b2ebf2)", color: "#0f172a", boxShadow: "0 8px 20px rgba(0,0,0,0.1)", transition: "transform 0.3s, box-shadow 0.3s" }}>
          <button style={{ width: "100%", padding: "12px 0", fontSize: "16px", fontWeight: "600", background: "#0f172a", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", marginBottom: "15px" }} onClick={() => handleBuy("ebook")}>
            Buy e-Book
          </button>
          <h2>e-Book</h2>
          <p style={{ fontSize: "26px", fontWeight: "bold", margin: "20px 0" }}>
            ₹{Math.floor(plan === "half" ? 99950 / 2 : 199900 / 2)}
          </p>
          <p>Instant digital access</p>
        </div>

        {/* Hardcover Box (UNCHANGED) */}
        <div style={{ border: "2px solid #0f172a", borderRadius: "12px", padding: "30px 20px", width: "250px", cursor: "pointer", background: "linear-gradient(135deg, #fff3e0, #ffe0b2)", color: "#0f172a", boxShadow: "0 8px 20px rgba(0,0,0,0.1)", transition: "transform 0.3s, box-shadow 0.3s" }}>
          <button style={{ width: "100%", padding: "12px 0", fontSize: "16px", fontWeight: "600", background: "#0f172a", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", marginBottom: "15px" }} onClick={() => handleBuy("hardcover")}>
            Buy Hardcover
          </button>
          <h2>Hardcover</h2>
          <p style={{ fontSize: "26px", fontWeight: "bold", margin: "20px 0" }}>
            ₹{plan === "half" ? 99950 : 199900}
          </p>
          <p>Physical copy delivered to you</p>
        </div>
      </div>

      {/* ---------- QR POPUP (OVERLAY ONLY) ---------- */}
      {showQR && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              width: "300px",
            }}
          >
            <h2>Scan to Pay</h2>
            <p><strong>₹{qrAmount}</strong></p>
            <QRCode value={upiLink} size={200} />
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Google Pay / PhonePe / Paytm
            </p>
            <button
              style={{
                marginTop: "10px",
                padding: "8px",
                width: "100%",
                background: "#0f172a",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
              }}
              onClick={() => setShowQR(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- MAGAZINES HOME ---------------- */
function Magazines() {
  const getMonth = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleString("default", { month: "long" });
  };

  // current month
  const currentMonth = new Date().toLocaleString("default", {
    month: "long",
  });

  // safely find trending magazine
  const trendingMagazine = Array.isArray(magazines)
    ? magazines.find((mag) => getMonth(mag.date) === currentMonth)
    : null;

  return (
    <div className="app">
      {/* HERO */}
      <section className="hero">
        <h1>Tech Knowledge. Future Vision.</h1>

        {trendingMagazine ? (
          <p>
            📚 Trending this {currentMonth}:{" "}
            <strong>{trendingMagazine.title}</strong>
          </p>
        ) : (
          <p>Explore magazines curated for you</p>
        )}
      </section>

      {/* ALL MAGAZINES */}
      <section className="all-magazines">
        <h2>📚 All Magazines</h2>

        <div className="mag-grid">
          {Array.isArray(magazines) &&
            magazines.map((mag) => (
              <Link
                key={mag.id}
                to={`/magazine/${mag.id}`}
                className="mag-card card-hover"
              >
                <img
                  src={mag.image}
                  alt={mag.title}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/300x400?text=Techdarshi";
                  }}
                />
                <h4>{mag.title}</h4>
                <p>{getMonth(mag.date)}</p>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}

/* ---------------- AUDIOBOOKS PAGE ---------------- */
function Audiobooks({ playBook, currentBook, isPlaying }) {
  return (
    <div style={{ padding: "2rem", paddingBottom: "100px" }}>
      <h1>🎧 Audiobooks</h1>

      <div style={grid}>
        {audiobooks.map((book) => {
          const active = currentBook?.id === book.id;

          return (
            <div
              key={book.id}
              style={{
                ...card,
                border: active ? "2px solid #1db954" : "1px solid #222",
              }}
              onClick={() => playBook(book)}
            >
              {/* 🖼 IMAGE */}
              <img src={book.image} alt={book.title} style={img} />

              {/* ▶ PLAY BUTTON */}
              <button style={playOverlay}>
                {active && isPlaying ? "⏸" : "▶"}
              </button>

              {/* 📘 TEXT */}
              <div style={content}>
                <h4 style={title}>{book.title}</h4>
                <p style={meta}>{book.narrator}</p>
                <p style={meta}>{book.duration}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* styles */
const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "1.5rem",
};

const card = {
  background: "#181818",
  color: "#fff",
  borderRadius: "14px",
  cursor: "pointer",
  position: "relative",
  overflow: "hidden",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

const img = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
};

const content = {
  padding: "1rem",
};

const title = {
  fontSize: "15px",
  fontWeight: "600",
  marginBottom: "8px",
};

const meta = {
  fontSize: "13px",
  color: "#aaa",
};

const playOverlay = {
  position: "absolute",
  top: "100px",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "58px",
  height: "58px",
  borderRadius: "50%",
  border: "none",
  background: "#1db954",
  color: "black",
  fontSize: "1.6rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0.95,
  zIndex: 2,
};

/* ---------------- NEWS SECTION (100+ TECH RSS AGGREGATOR) ---------------- */
function News() {
  const [articles, setArticles] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // A set of popular RSS feed URLs from a top 100 tech list
  const feeds = [
    "https://techcrunch.com/feed",
    "https://www.theverge.com/rss/index.xml",
    "https://www.engadget.com/rss.xml",
    "https://cnet.com/rss/all",
    "https://feeds.feedburner.com/venturebeat",
    "https://techradar.com/feeds.xml",
    "https://feeds.arstechnica.com/arstechnica/technology-lab",
    "https://rss.slashdot.org/Slashdot/slashdotMain",
    "https://www.gadgets360.com/rss",
    "https://tech.hindustantimes.com/rss",
    "https://feeds.feedburner.com/thenextweb",
    "https://geekwire.com/feed",
    "https://digit.in/feed",
    "https://appleinsider.com/rss/news",
    "https://macworld.com/feed",
    "https://techinasia.com/feed",
    "https://slashgear.com/feed",
    "https://feeds.feedblitz.com/newatlas",
    "https://extremetech.com/feed",
    "https://computerweekly.com/rss/All-Content.rss",
    "https://techobserver.in/rss-feed/",
    "https://www.techpartner.news/rss/rss.ashx",
    "https://www.techbuzz.ai/api/rss/articles",
    "https://rss.reutersagency.com/feed/?best-topics=tech&post_type=best",
    "https://feeds.a.dj.com/rss/RSSWSJD.xml",
    "https://www.theguardian.com/us/technology/rss",
    "https://anandtech.com/rss",
    "https://vox.com/rss/technology/index.xml",
    
  ];

  React.useEffect(() => {
    let isMounted = true;

    async function fetchAllFeeds() {
      try {
        if (isMounted) setLoading(true);

        const allArticles = [];

        for (const url of feeds) {
          try {
            const response = await fetch(
              `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`
            );
            const data = await response.json();
            if (data.items) {
              allArticles.push(...data.items);
            }
          } catch (err) {
            console.error("RSS fetch failed for:", url, err);
          }
        }

        // Sort articles by most recent first
        allArticles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

        if (isMounted) {
          // Limit to 100 latest articles, adjust as you like
          setArticles(allArticles.slice(0, 100));
        }
      } catch (err) {
        console.error("Error aggregating feeds:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchAllFeeds();

    // Auto‑refresh every 10 minutes
    const intervalId = setInterval(fetchAllFeeds, 10 * 60 * 1000);
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  if (loading) return <h2 style={{ padding: "2rem" }}>Loading tech news...</h2>;

  return (
    <div className="app" style={{ padding: "2rem" }}>
      <h1>📰 Latest Tech News </h1>

      <div className="news-grid" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {articles.map((news, idx) => (
          <a
            key={idx}
            href={news.link}
            target="_blank"
            rel="noopener noreferrer"
            className="news-card card-hover"
            style={{
              width: "300px",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "15px",
              textDecoration: "none",
              color: "#000",
              background: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
            }}
          >
            <img
              src={news.thumbnail || "https://via.placeholder.com/300"}
              alt=""
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3 style={{ marginTop: "10px" }}>{news.title}</h3>
            <p style={{ fontSize: "14px", color: "#555" }}>{news.description}</p>
            <small style={{ color: "#888" }}>{news.author || "Tech Source"}</small>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
function About({ language }) {
  const navigate = useNavigate();
  const techdarshi = "Techdarshi";

  const text = {
    en: {
      subtitle: "We simplify Technology to amplify life",
      banner1: "Vision: Technology for everyone",
      banner2: "Job-oriented courses · Free job ads",
      description: `Techdarshi is the aboriginal initiative, of its kind in West Bengal, which is dedicated to simplify the world
                    of technology and integrating it into every aspect of modern life. In the rapidly evolving modern time, our goal is to shed light on the fundamental elements of
current and upcoming technologies, turning the "unknown facts" into information that each
reader can understand and use.`,
      btn1: "Submit Manuscript",
    },
    bn: {
      subtitle: "We simplify Technology to amplify life",
      banner1: "ভিশন: সবার জন্য প্রযুক্তি",
      banner2: "চাকরিমুখী কোর্স · ফ্রি জব বিজ্ঞাপন",
      description: `Techdarshi প্রযুক্তির উদ্দেশ্যে তৈরী হওয়া পশ্চিমবঙ্গের প্রথম ম্যাগাজিন, যার লক্ষ্য প্রযুক্তিকে সহজ এবং সবার জন্য উপযোগী করে তোলা। যেখানে আমরা প্রযুক্তিকে সবার জন্য সহজ করে উপস্থাপন করি। আধুনিক জীবনে প্রযুক্তি কীভাবে কাজে লাগে এবং ভবিষ্যতে কীভাবে আমাদের  সাহায্য করতে পারে, জটিল প্রযুক্তির গুরুত্বপূর্ণ বিষয়গুলো যাতে পাঠকরা তা বুঝতে পারেন এবং নিজের জীবনে কাজে লাগাতে পারেন—আমরা সহজ ভাষায় সেগুলি বুঝিয়ে দিই।
`,
      btn1: "Manuscript জমা দিন",
    },
  };

  const t = text[language];

  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-hero-text">
          <h1>
            {techdarshi.split("").map((ch, i) => (
              <span
                key={i}
                className="letter"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {ch}
              </span>
            ))}
          </h1>
          <h2>{t.subtitle}</h2>
        </div>

        <div className="small-banners">
          <div className="banner">{t.banner1}</div>
          <div className="banner">{t.banner2}</div>
        </div>

        <div className="about-text-container left-aligned-text">
          <p>{t.description}</p>
        </div>

        {/* ✅ FIXED BUTTON */}
        <div className="about-cta">
          <button
            className="submit-manuscript"
            onClick={() => navigate("/submit-manuscript")}
          >
            {t.btn1}
          </button>
        </div>
      </div>
    </div>
  );
}


/* ---------------- EDITORIAL BOARD ---------------- */
function EditorialBoard() {
  const editorsInChief = [
    { role: "Editor-in-Chief", name: "Dr. Jane Doe", image: "" },
    { role: "Editor-in-Chief", name: "Prof. Mark Taylor", image: "" },
  ];

  const associateEditors = [
    { role: "Associate Editor", name: "Ms. Alice Johnson", image: "" },
    { role: "Associate Editor", name: "Prof. John Smith", image: "" },
    { role: "Associate Editor", name: "Mr. Robert Brown", image: "" },
  ];

  const areaEditors = [
    { role: "Area Editor", name: "Ms. Clara Green", image: "" },
    { role: "Area Editor", name: "Mr. David Lee", image: "" },
    { role: "Area Editor", name: "Ms. Emma White", image: "" },
    { role: "Area Editor", name: "Mr. Frank Black", image: "" },
    { role: "Area Editor", name: "Ms. Grace Kim", image: "" },
  ];

  const editorCard = (ed) => (
    <div
      key={ed.name}
      style={{
        width: "220px",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        background: "#fff",
      }}
    >
      <div
        style={{
          width: "150px",
          height: "150px",
          margin: "0 auto 15px",
          borderRadius: "50%",
          background: "#f0f0f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "24px",
          color: "#aaa",
          overflow: "hidden",
        }}
      >
        {ed.image ? (
          <img
            src={ed.image}
            alt={ed.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          "📷"
        )}
      </div>

      <h3
        style={{
          marginBottom: "6px",
          color: "#0d47a1", // changed name colour
          fontWeight: "700",
        }}
      >
        {ed.name}
      </h3>

      <p style={{ color: "#555", fontWeight: "600" }}>{ed.role}</p>
    </div>
  );

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1 style={{ marginBottom: "40px" }}>🖋️ Editorial Board</h1>

      {/* Editors-in-Chief */}
      <h2>Editors-in-Chief</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        {editorsInChief.map(editorCard)}
      </div>

      {/* Associate Editors */}
      <h2 style={{ marginTop: "60px" }}>Associate Editors</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        {associateEditors.map(editorCard)}
      </div>

      {/* Area Editors */}
      <h2 style={{ marginTop: "60px" }}>Area Editors</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        {areaEditors.map(editorCard)}
      </div>
    </div>
  );
}



/* ---------------- APP ---------------- */


function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [language, setLanguage] = useState("en");

  // ===== Visitor Counter =====
  const [viewers, setViewers] = useState(0);

  useEffect(() => {
    fetch("https://api.countapi.xyz/hit/techdarshi.com/visitors")
      .then((res) => res.json())
      .then((data) => setViewers(data.value))
      .catch((err) =>
        console.error("Failed to fetch visitor count:", err)
      );
  }, []);

  return (
    <Router>
      {/* 🌐 MAIN APP LAYOUT */}
      <div className="app-layout">
        <Navbar
          user={user}
          setUser={(val) => {
            setUser(val);
            if (val) localStorage.setItem("user", val);
            else localStorage.removeItem("user");
          }}
          language={language}
          setLanguage={setLanguage}
          navText={languageData[language].nav}
        />

        {/* 📄 PAGE CONTENT (PREVENTS FOOTER STRETCHING) */}
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Magazines />} />
            <Route path="/magazine/:id" element={<MagazinePage />} />
            <Route path="/purchase/:id/:plan" element={<PurchasePage />} />
            <Route path="/about" element={<About language={language} />} />
            <Route path="/editorial" element={<EditorialBoard />} />
            <Route path="/news" element={<News />} />
            <Route path="/audiobooks" element={<Audiobooks />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route
              path="/submit-manuscript"
              element={<SubmitManuscript />}
            />
          </Routes>
        </main>

        {/* 👀 VISITOR COUNTER (FLOATING) */}
        {/* 
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            background: "#fdf6e3",
            color: "#5a1a1a",
            padding: "8px 12px",
            borderRadius: "8px",
            boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
            fontWeight: "600",
            zIndex: 1000,
          }}
        >
          👀 Visitors: {viewers}
        </div>
        */}

        {/* 🦶 FOOTER */}
        <CompanyFooter />
      </div>
    </Router>
  );
}

export default App;