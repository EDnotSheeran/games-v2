"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight, Gamepad2, Grid2X2, Heart, Moon, Search,
  Settings2, Sparkles, Sun, Trophy, UserRound
} from "lucide-react";

type Theme = "dark" | "light";

const profileUrl = "https://github.com/EDnotSheeran";
const avatarUrl = "https://avatars.githubusercontent.com/u/55529750?v=4";

export default function HomePage() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Discover");

  useEffect(() => {
    const saved = window.localStorage.getItem("games-v2-theme") as Theme | null;
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("games-v2-theme", theme);
  }, [theme]);

  const tabs = useMemo(() => [
    { label: "Discover", icon: Grid2X2 },
    { label: "Favorites", icon: Heart },
    { label: "Achievements", icon: Trophy }
  ], []);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Games home">
          <span className="brand-mark"><Gamepad2 size={22} /></span>
          <span>PLAY<span className="brand-accent">ROOM</span></span>
          <span className="brand-version">V2</span>
        </a>

        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {tabs.map(({ label, icon: Icon }) => (
            <button key={label} className={activeTab === label ? "nav-item active" : "nav-item"} onClick={() => setActiveTab(label)}>
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "Discover" && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-label">PREFERENCES</div>
          <button className="nav-item" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            <span>{theme === "dark" ? "Light appearance" : "Dark appearance"}</span>
          </button>
          <a className="profile-card" href={profileUrl} target="_blank" rel="noreferrer">
            <img src={avatarUrl} alt="EDnotSheeran GitHub avatar" />
            <span className="profile-copy"><strong>EDnotSheeran</strong><small>GitHub profile</small></span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb"><span>YOUR ARCADE</span><span className="crumb-slash">/</span><strong>{activeTab.toUpperCase()}</strong></div>
          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your library..." aria-label="Search games" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="avatar-button" href={profileUrl} target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
              <img src={avatarUrl} alt="" />
              <span className="online-indicator" />
            </a>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> THE ARCADE IS YOURS</div>
              <h1>Ready, player<span className="accent-period">.</span></h1>
              <p className="welcome-subtitle">Your next favorite game is just around the corner.</p>
            </div>
            <div className="session-chip"><span className="pulse-dot" /> PERSONAL ARCADE</div>
          </section>

          <section className="hero-card">
            <div className="hero-glow" />
            <div className="hero-content">
              <div className="hero-kicker"><Sparkles size={14} /> A NEW ERA OF PLAY</div>
              <h2>A world of games.<br /><span>One place to play.</span></h2>
              <p>A growing collection of experiences, built one game at a time.</p>
              <div className="hero-meta"><span className="meta-icon"><Gamepad2 size={16} /></span><span>YOUR PERSONAL GAME LIBRARY</span><span className="meta-divider" /><span>BUILT TO PLAY</span></div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
              <div className="art-core"><Gamepad2 size={76} strokeWidth={1.1} /></div>
              <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span><span className="art-cross">＋</span>
            </div>
            <div className="hero-index">01 <span>/ 01</span></div>
          </section>

          <section className="library-section">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> THE COLLECTION</div><h2>{activeTab === "Discover" ? "Game library" : activeTab}</h2></div>
              <button className="filter-button" onClick={() => setQuery("")}><Settings2 size={16} /> Clear search</button>
            </div>
            <div className="library-toolbar">
              <div className="library-tabs"><button className="library-tab selected">All games <span>00</span></button><button className="library-tab" disabled>Recently added</button></div>
              <span className="sort-label">SORT BY <strong>FEATURED</strong></span>
            </div>
            <div className="empty-state">
              <div className="empty-icon"><Gamepad2 size={28} /></div>
              <div className="empty-kicker">SOMETHING GOOD IS LOADING</div>
              <h3>{query ? "No games found" : "Your library starts here."}</h3>
              <p>{query ? "Try another search, or clear the search field." : "We're rebuilding the collection from the ground up. The first game is up next."}</p>
              {query && <button className="text-action" onClick={() => setQuery("")}>Clear search <ArrowUpRight size={15} /></button>}
            </div>
          </section>

          <footer className="footer"><span>© 2026 PLAYROOM</span><span>MADE FOR THE LOVE OF PLAY <span className="footer-heart">♥</span></span><a href={profileUrl} target="_blank" rel="noreferrer">BUILT BY EDNOTSHEERAN <ArrowUpRight size={12} /></a></footer>
        </div>
      </section>
    </main>
  );
}