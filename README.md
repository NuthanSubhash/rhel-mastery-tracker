# 🎓 RHEL Linux Mastery Tracker

A beautiful, Notion-inspired static website to track your Red Hat Enterprise Linux (RHEL) learning journey. Mark topics as complete, watch your progress bars grow, and stay motivated as you advance from beginner to enterprise-level Linux mastery — all 229 topics, entirely in your browser.

---

## ✨ Features

- **229 topics** organised across 4 phases and 20 subsections
- **Persistent progress** — checkbox states saved to `localStorage` automatically
- **Beautiful UI** — Notion-inspired design with the Inter typeface, clean cards and smooth animations
- **Dark mode** — rich dark palette (not just an inversion) with one-click toggle; preference remembered
- **Animated progress bars** — overall, per-phase, and per-section, colour-coded by phase
- **Section completion badge** — "✓ Complete" badge animates in when all topics in a section are checked
- **Fixed sidebar** with active section highlighting via `IntersectionObserver`
- **Mobile-responsive** — collapsible sidebar with hamburger menu
- **Search / filter** — instantly filter topics by keyword with match highlighting
- **Export progress** — download a plain-text progress report
- **Reset progress** — with a confirmation dialog to prevent accidental resets
- **Scroll-to-top** button (auto-shows after scrolling)
- **Keyboard shortcuts** — `Ctrl/Cmd+K` focuses the search bar; `Escape` closes dialogs
- **Print-friendly** styles
- **Zero dependencies** — pure HTML, CSS, and vanilla JavaScript; no frameworks

---

## 📚 Topic Coverage

| Phase | Level        | Topics | Sections |
|-------|--------------|--------|----------|
| **Phase 1** — Foundation (Beginner)               | 🟦 Beginner     |  60 | 1.1 Linux Basics, 1.2 File System, 1.3 Users & Groups, 1.4 Process & Service Mgmt, 1.5 Software Mgmt |
| **Phase 2** — System Administration (Intermediate) | 🟩 Intermediate |  60 | 2.1 Storage, 2.2 Networking, 2.3 Scheduling & Logging, 2.4 Boot & Troubleshooting, 2.5 Basic Security |
| **Phase 3** — Advanced Administration              | 🟧 Advanced     |  55 | 3.1 Advanced Storage, 3.2 Advanced Networking, 3.3 Web & App Services, 3.4 Directory & Auth, 3.5 Containers, 3.6 Virtualisation |
| **Phase 4** — Enterprise & DevOps                  | 🟪 Enterprise   |  54 | 4.1 Ansible, 4.2 Performance Tuning, 4.3 HA & Clustering, 4.4 Backup & Recovery, 4.5 Monitoring, 4.6 Security Hardening |
| **Total** | | **229** | **20 sections** |

---

## 🚀 Getting Started

No build step required — just open the file:

```bash
# Clone the repo
git clone https://github.com/<your-username>/rhel-mastery-tracker.git
cd rhel-mastery-tracker

# Open in your browser
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

Or simply double-click `index.html` in your file manager.

---

## 🌐 GitHub Pages Deployment

1. Push the repository to GitHub.
2. Go to **Settings → Pages** in your repository.
3. Under **Source**, select the `main` branch and `/ (root)` folder.
4. Click **Save**.
5. Your tracker will be live at `https://<your-username>.github.io/rhel-mastery-tracker/` within a minute.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5      | Semantic page structure |
| CSS3       | Custom properties, animations, responsive layout |
| Vanilla JavaScript (ES6+) | Dynamic rendering, localStorage, IntersectionObserver |
| [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) | Typography |

---

## 📄 License

MIT © 2024 — free to use, modify, and distribute.
