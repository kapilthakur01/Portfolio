# Kapil Thakur — Cyber-Minimalist Dual-Mode Portfolio

> An interactive developer portfolio featuring an **Obsidian Bento-Grid GUI Mode** and a **full-featured CLI Terminal Mode** — switch seamlessly via the navbar toggle or keyboard shortcuts (`Ctrl + K` / `` ` ``).

---

## 🔗 Live Links

| Project | URL |
|---------|-----|
| **Portfolio** | [kapil-wt1r.onrender.com](https://kapil-wt1r.onrender.com/) |
| **Quick Pull** | [krishthakur248.github.io/QuickPull](https://krishthakur248.github.io/QuickPull/) |
| **SkillXchange** | [krishthakur248.github.io/SkillXChange_Landing_Page](https://krishthakur248.github.io/SkillXChange_Landing_Page/) |

---

## ✨ Features at a Glance

| Feature | Description |
|---------|-------------|
| **Dual-Mode Switcher** | Instant switching between **GUI Mode** and **CLI Mode** via navbar toggle, `Ctrl + K` / `Cmd + K`, or `` ` `` |
| **Obsidian Bento UI** | Dark `#09090b` theme with dot-grid backdrop, glassmorphic cards, and emerald/cyan accents |
| **Sticky Glass Navbar** | Quick section navigation (`About`, `Projects`, `Stack`, `Contact`), direct **Resume** download button, and mode switcher |
| **Engineering Bento Grid** | Categorized Full-Stack & Real-Time skills, Core CS & Languages, and Engineering Focus pillars |
| **Interactive Projects Grid** | Project cards with stack tags, **Live** demo links, **GitHub** links, and **>_ Inspect in CLI** trigger |
| **Resume & CV Download** | Direct PDF download from both the top navbar (**Resume**) and the Contact section (**Download CV**), plus `resume --download` in CLI |
| **One-Click Copy Email** | Copies email to clipboard with toast confirmation notification |
| **Interactive CLI Terminal** | Shell emulator with 20+ commands, tab auto-completion, command history (`↑`/`↓`), virtual filesystem, and themes |
| **MongoDB + Express API** | Portfolio data served from MongoDB Atlas via Express API with local `demoData.json` fallback |
| **Responsive Design** | Mobile-first responsive layouts across GUI Bento cards and CLI terminal views |
| **Zero CSS Framework Bloat** | Built with React 18 and scoped CSS Modules |

---

## 🖥️ GUI Mode

A clean, cyber-minimalist single-page web experience:

- **Sticky Glassmorphic Navbar**: Brand badge (`KT` / `kapil.dev`), section anchor links, **Resume** PDF download pill, segmented `GUI Mode` / `>_ CLI Mode` switcher, and keyboard shortcut hint
- **Hero Section**: Animated status badge (*Open to Software Engineering Roles*), display heading, bio/tagline, and `Explore Projects` / `Open Terminal >_` CTAs
- **Engineering Bento Grid**:
  - **Full-Stack & Real-Time** (`Frontend` & `Backend` skills + `Socket.IO` highlight)
  - **Core CS & Languages** (`Languages` & `CS Fundamentals`)
  - **Engineering Focus Bar** (Real-Time Systems, Geospatial Indexing, Container Sandboxing, MERN Architecture)
- **Featured Projects Grid**: 2-column Bento project cards with stack tags, `>_ Inspect in CLI` button, `Live` demo redirect (where hosted), and `GitHub` link
- **Contact Card**: One-click **Copy Email** with toast notification, **GitHub**, **LinkedIn**, and **Download CV** PDF download button

---

## ⌨️ CLI Mode

A real interactive terminal emulator (`src/cli/Terminal.jsx`) with:

- macOS-style window controls with windowed/fullscreen toggle and `GUI mode →` switcher
- Quick-run command chips (`help`, `about`, `skills`, `projects`, `contact`, `whoami`)
- Tab auto-completion & `↑`/`↓` command history navigation
- In-memory Linux-like filesystem (`ls`, `cd`, `cat`, `pwd`)
- Dynamic color themes (`theme hacker`, `theme matrix`, `theme synthwave`)
- Easter egg command (`sudo hire-me`)

### Commands

```text
help              List all available commands
about             Background, contact details, and links
skills            Technical skills organized by category
projects          Browse all featured projects
project <slug>    Detailed view for a project (e.g. project quick-pull)
experience        Work experience and internships
education         Education background & CGPA
contact           Email, phone, and social links
resume            View formatted resume in terminal
resume --download Download resume PDF
whoami / neofetch Profile card with system info
ls / cd / cat / pwd  Navigate the virtual home filesystem (/home/kapil)
theme <name>      Switch terminal palette (hacker · matrix · synthwave)
history           Show executed command history
date / echo       Print current date/time or echo text
clear / restart   Clear output or restore welcome banner
sudo hire-me      Easter egg
gui / exit        Switch back to GUI Mode
```

---

## 🚀 Projects

### Quick Pull
**Real-Time Peer-to-Peer Ride-Sharing System**  
🔗 [Live Demo](https://krishthakur248.github.io/QuickPull/)  
Stack: `JavaScript`, `Node.js`, `Express.js`, `MongoDB`, `Socket.IO`, `OSRM`, `H3`, `Turf.js`

### SkillXchange
**Mutual Mentoring Learning Platform**  
🔗 [Live Demo](https://krishthakur248.github.io/SkillXChange_Landing_Page/)  
Stack: `Node.js`, `Express.js`, `MongoDB`, `JavaScript`, `Jitsi Meet API`

### PerfectXams
**Blockchain-Based Secure Examination Platform**  
Stack: `React.js`, `Node.js`, `Express.js`, `MongoDB`, `Solidity`, `Hardhat`, `AES Encryption`, `JWT`

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite 6, CSS Modules |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB Atlas (with `demoData.json` fallback) |
| Fonts | Space Grotesk, Plus Jakarta Sans, JetBrains Mono, Fira Code, IBM Plex Sans |
| Deployment | Render (`render.yaml` static frontend + Node web service) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/kapilthakur01/Portfolio.git
cd Portfolio
npm install
cd server
npm install
cd ..
```

### Running (Development)

**Terminal 1 — Backend:**
```bash
cd server
npm start
```

**Terminal 2 — Frontend:**
```bash
npm run dev
```

Open `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```text
Portfolio/
├── index.html                   # Entry HTML + Google Fonts
├── package.json                 # Frontend scripts & dependencies
├── vite.config.js               # Vite configuration
├── render.yaml                  # Render blueprint (API + Static Site)
├── .env                         # VITE_API_URL
├── server/                      # Node/Express backend
│   ├── index.js                 # API server + DB seeding
│   ├── models.js                # Mongoose schemas
│   ├── updatePortfolio.js       # Data update utility
│   ├── .env                     # MongoDB connection string
│   └── package.json
├── public/
│   ├── Resume.pdf               # Static resume PDF
│   ├── resume.html              # Printable resume page
│   └── img/                     # Static images & /img/Resume.pdf
└── src/
    ├── App.jsx                  # Dual-mode layout (Bento GUI + CLI view switcher)
    ├── App.module.css           # Obsidian cyber-minimalist theme & Bento styles
    ├── main.jsx                 # React root mount
    ├── data/
    │   └── demoData.json        # Portfolio profile, skills, projects & fallback data
    ├── services/
    │   ├── dataService.js       # MongoDB API + local fallback
    │   ├── leetcodeService.js
    │   ├── leetcodeActivityService.js
    │   └── githubService.js
    ├── cli/                     # Interactive CLI Terminal mode
    │   ├── Terminal.jsx
    │   ├── Terminal.module.css
    │   ├── WelcomeBanner.jsx
    │   ├── commandRegistry.jsx
    │   ├── fileSystem.jsx
    │   ├── parser.jsx
    │   ├── useTerminal.jsx
    │   └── commands/
    ├── gui/                     # Desktop components & activity widgets
    ├── modes/                   # Legacy mode wrappers
    └── styles/
        └── global.css           # Base terminal variables & resets
```

---

## 📬 Contact

- **Name**: Kapil Thakur
- **Email**: [thakurkapil2007@gmail.com](mailto:thakurkapil2007@gmail.com)
- **GitHub**: [github.com/kapilthakur01](https://github.com/kapilthakur01)
- **LinkedIn**: [linkedin.com/in/kapilthakur1](https://www.linkedin.com/in/kapilthakur1/)
- **LeetCode**: [leetcode.com/u/EJtucT1f8w](https://leetcode.com/u/EJtucT1f8w/)
- **Portfolio**: [kapil-wt1r.onrender.com](https://kapil-wt1r.onrender.com/)

---

© 2026 Kapil Thakur. Built with React and Vite.
