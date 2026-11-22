# Subhashree — Premium 3D Placement Portfolio

An immersive personal placement portfolio designed and engineered for **Subhashree**, 2nd-year Information Technology undergraduate at **Sathyabama Institute of Science and Technology** (Batch 2025–2029) with a **Current CGPA of 8.1**.

---

## 🎨 Theme & Visual Architecture
- **Palette:** Clean **Ice Blue** (`#eaf4fc` / `#f2f8fd` to `#d8ecfa` gradient).
- **Typography:** Deep Navy (`#0f2438`) and Slate Navy (`#3b5873`) with high-contrast text rendering.
- **Accents:** Ocean Cyan (`#0284c7`), Royal Blue (`#1d4ed8`), and Electric Violet (`#7c3aed`).
- **3D Graphics:** Bespoke Three.js interactive holographic core, orbital concentric rings, orbiting data satellites, and 1,200 depth-distributed constellation particles with mouse parallax and drag-to-rotate inertia.
- **Hero Profile Showcase:** Responsive glass card displaying `Subha_Picture.jpeg` (`object-fit: cover; object-position: 50% 18%`) with stats: **Current CGPA: 8.1**, **2+ IIT NPTEL Elite**, and **2nd Yr B.Tech IT**.

---

## 🎓 Verified Credentials (NPTEL & Swayam)
1. **Programming in Java** — **ELITE (77%)**
   - Issued by IIT Kharagpur (NPTEL, MoE, Govt. of India).
   - Online Assignments: **24.25 / 25** (97%) · Proctored Exam: **52.5 / 75** (70%).
   - Roll No: `NPTEL26CS153S1189102059` · 12-week course · 4 Recommended Credits.
2. **Python for Data Science** — **Elite (65%)**
   - Issued by IIT Madras (NPTEL, MoE, Govt. of India).
   - Online Assignments: **25.0 / 25** (100% Perfect Score) · Proctored Exam: **39.75 / 75**.
   - Roll No: `NPTEL26CS80S358801041` · 4-week course · 2 Recommended Credits.

---

## 📁 Project Structure

```
subhashree-portfolio/
│
├── index.html                                  # Semantic HTML5 with Ice Blue styling
├── style.css                                   # Ice Blue theme, glassmorphism, responsive CSS
├── script.js                                   # Three.js 3D scene, tilt cards, modal viewers
├── run.bat                                     # 1-click Windows launcher
├── serve.ps1                                   # Self-contained PowerShell local HTTP server
├── README.md                                   # Documentation
│
├── Subha_Picture.jpeg                          # Hero profile photo
├── NPTEL_PROGRAMMING_IN_JAVA.pdf               # Original Java certificate
├── NPTEL_PROGRAMMING_FOR_DATA SCIENCE.pdf      # Original Python certificate
│
└── assets/
    ├── certificates/
    │   ├── NPTEL_PROGRAMMING_IN_JAVA.pdf
    │   └── NPTEL_PROGRAMMING_FOR_DATA SCIENCE.pdf
    ├── images/
    │   └── Subha_Picture.jpeg                  # Primary photo asset
    ├── resume/                                 # Place Subhashree_Resume.pdf here
    └── models/                                 # Directory for 3D GLTF models
```

---

## 🚀 How to Run Locally

### 1. One-Click Launcher (Windows)
Double-click **`run.bat`** in the project folder. It starts the local server and automatically opens `http://localhost:5500/` in your default browser.

### 2. Manual PowerShell Command
```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 5500
```
Then navigate to `http://localhost:5500/`.

### 3. Direct Browser Preview
Double-click `index.html` to open it in Chrome, Edge, or Brave.
