import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogIn, Menu, X, Search } from "lucide-react";
import "./Navbar.css";


export default function Navbar({
  user,
  setUser,
  language,
  setLanguage,
  navText,
}) {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        {/* LOGO */}
        <h2 className="logo" onClick={() => navigate("/")}>
          <span className="logo-tech">Tech</span>
          <span className="logo-dorshi">দর্শী</span>
        </h2>

        {/* NAV LINKS */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/about" className="nav-item">
            {" "}
            {navText.about}{" "}
          </Link>
          <Link to="/editorial" className="nav-item nav-editorial">
            {" "}
            {navText.editorial}{" "}
          </Link>
          <Link to="/" className="nav-item">
            {" "}
            {navText.magazines}{" "}
          </Link>
          <Link to="/audiobooks" className="nav-item">
            {" "}
            {navText.audiobooks}{" "}
          </Link>
          <Link to="/podcasts" className="nav-item">
            {" "}
            {navText.podcasts}{" "}
          </Link>
          <Link to="/news" className="nav-item">
            {" "}
            {navText.news}{" "}
          </Link>
        </nav>

        {/* RIGHT SECTION */}
        <div className="auth-section">
          {/* 🔍 SEARCH ICON (MX PLAYER STYLE) */}
          <div className="search-wrapper">
            <button
              className="search-icon-btn"
              onClick={() => setShowSearch(!showSearch)}
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {showSearch && (
              <input
                type="text"
                placeholder="Search..."
                className="navbar-search-input"
                autoFocus
              />
            )}
          </div>

          {/* LANGUAGE */}
          <select
            className="netflix-lang-dropdown"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="bn">বাংলা</option>
          </select>

          {/* AUTH */}
          {user ? (
            <>
              <div className="user-info">
                <User size={18} /> {user}
              </div>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => navigate("/login")} className="login-btn">
              <LogIn size={16} /> Login
            </button>
          )}
        </div>
        {/* HAMBURGER */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>
    </>
  );
}
