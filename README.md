<div align="center">

# {LaunchPad}
### Zero Noise. Direct Official Redirects. The Curated Student and Builder Hub.

[![Expo](https://img.shields.io/badge/Expo-SDK_52+-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-Cross_Platform-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Expo Router](https://img.shields.io/badge/Expo_Router-File_Based-EC4899?style=for-the-badge)](https://docs.expo.dev/router/introduction/)

**Stop losing momentum across dozens of open tabs, broken links, and scattered resource threads.**  
**LaunchPad** brings 200+ verified tools, open-source repositories, free university courses, podcasts, and student perks into one mobile workspace—taking you directly to official sources in a single tap.

</div>

---

## The Problem

Students and early-career developers deal with the same recurring friction every day:

* **Fragmented Discovery:** High-value GitHub repositories, DSA roadmaps, open-access textbooks, and internship boards get buried inside bookmarks, chat threads, and expired folders.
* **Algorithmic Distraction:** Searching general feeds for career advice, speaking practice, or technical tutorials pulls you into passive scrolling instead of structured execution.
* **Unclaimed Student Benefits:** Many students graduate without claiming free cloud credits, professional IDEs, design tools, and developer subscriptions available through their academic email.

**LaunchPad removes the search tax.** Every resource card states clearly what the platform is and the practical benefit it delivers, then routes you straight to the official source.

---

## What Makes LaunchPad Different

### 1. Outcome-First Curation Across 12 Dedicated Vaults
Every entry is selected for utility and organized around concrete student goals rather than generic link dumps:

* **Gen Z Podcasts (35 Channels and Episodes):** Curated YouTube channels and standalone episodes grouped across **Money**, **Love**, **Health**, **Passion and Goals**, and **Motivation**.
* **GitHub Repositories (32 Verified Repos):** Open-source contribution starters (`first-contributions`, `good-first-issue`), distributed architecture guides (`system-design-primer`), Low-Level Design collections, AI and RAG agent starters, and `build-your-own-x`.
* **Free Courses (30 University and Developer Tracks):** Harvard CS50x, MIT OpenCourseWare, SWAYAM NPTEL, Spring Academy, Fast.ai, DeepLearning.AI, and freeCodeCamp.
* **Communication Prep (30 Websites and Video Masterclasses):** Interactive tools and talks divided into **Vocabulary**, **Confidence**, **Sentence Creation**, **TED Talks**, **Presentations**, and **Pitching**.
* **Resume and Portfolio Kits (32 Career Tools):** Jake's LaTeX Resume, Reactive Resume, OpenResume ATS parser, GitHub Profile README builders, and Peerlist or Vercel portfolio hosting.
* **Self-Improvement Books (24 Free Editions and Summaries):** Official open editions (*Naval Almanack*, *Eloquent JavaScript*, *OSTEP*, *Pro Git*), OpenStax peer-reviewed textbooks, and concise non-fiction notes.
* **Free Student Perks:** Direct access to the GitHub Student Developer Pack, JetBrains Free Educational Licenses, Figma Education, and Microsoft Azure student credits.
* **Hackathons, Roadmaps, AI Tools, Productivity, and Internships:** Devfolio, Unstop, MLH, roadmap.sh, Striver A2Z DSA, Google NotebookLM, Wellfound, and Google Summer of Code.

### 2. Engineered for Speed and Daily Utility
* **4-Second Auto-Scrolling Spotlight Carousel:** Warm pink, orange, and white spotlight banners highlight featured vaults with pause-on-drag interaction and one-tap navigation.
* **Quick Launch Strip:** Instant horizontal access to daily essentials including *GitHub Student Pack*, *Striver A2Z DSA*, *Google NotebookLM*, and *Devfolio*.
* **Cross-Vault Search and Subcategory Filters:** Search across all 200+ resources from the home screen or narrow down any vault using horizontal topic chips.
* **Persistent Wishlist and Floating Dock:** Save any link locally and switch between **Vaults**, **Wishlist**, and **Perks** from anywhere in the app through a fixed bottom navigation dock.

---

## Visual Direction

LaunchPad uses a high-contrast **Pink, Orange, and White** palette (`#FFE4E6` to `#FFEDD5` to `#FFFFFF`) paired with clean Bento cards and crisp typography—designed to feel fast, uncluttered, and legible on both Android and iOS devices.

---

## Architecture and Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | React Native + Expo SDK | Cross-platform native Android and iOS runtime |
| **Routing** | Expo Router | File-based stack navigation with `[id].tsx` dynamic fallback safety |
| **State** | React Context (`SavedContext`) | Global Wishlist persistence and live badge counters |
| **UI and Styling** | `expo-linear-gradient`, `@expo/vector-icons` | Gradients, Bento grid layouts, and floating dock |
| **Language** | TypeScript | Strictly typed `CategoryItem` and `ResourceItem` models |

```text
src/
├── app/
│   ├── _layout.tsx                 # Root Stack and global FloatingDock
│   ├── index.tsx                   # Home hub, Spotlight Carousel, Search, and Bento Grid
│   └── category/
│       ├── [id].tsx                # Dynamic fallback route for category resolution
│       ├── podcasts.tsx            # 35 Gen Z Podcast channels and episodes
│       ├── github-repos.tsx        # 32 Open-source, system design, and AI repositories
│       ├── free-courses.tsx        # 30 University and coding tracks
│       ├── communication.tsx       # 30 Websites and videos for speaking and pitching
│       ├── resume-kits.tsx         # 32 LaTeX, ATS, GitHub README, and portfolio tools
│       ├── books.tsx               # 24 Free books, CS textbooks, and summaries
│       └── ...                     # Hackathons, Roadmaps, AI Tools, Internships, and Perks
├── components/
│   ├── FloatingDock.tsx            # Persistent bottom navigation bar
│   ├── CategoryVaultView.tsx       # Reusable category screen with search and tag filters
│   └── ResourceLinkCard.tsx        # External redirect card with domain badge and Wishlist toggle
├── context/
│   └── SavedContext.tsx            # Wishlist state management
└── data/
    ├── podcastsData.ts             # Podcast dataset
    └── resourcesData.ts            # Master category registry and search index
