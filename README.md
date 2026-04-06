# Fidelitus Technologies GCCaaS Website

A premium landing page for **Fidelitus Technologies** showcasing the GCCaaS (Global Capability Center as a Service) offering.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18 or higher: [Download](https://nodejs.org/)
- Verify installation:
  ```bash
  node -v
  npm -v
  ```

### Step 1: Unzip the Package

**Windows:**
1. Right-click on `fidelitus-website.zip`
2. Select **"Extract All..."**
3. Choose a destination folder (e.g., `C:\Projects\`)
4. Click **Extract**

**Mac/Linux:**
```bash
unzip fidelitus-website.zip -d /path/to/destination/
```

### Step 2: Open Terminal in Project Folder

**Windows:**
1. Open the extracted `fidelitus-website` folder
2. Click the address bar, type `cmd` or `powershell`, press Enter

**Mac/Linux:**
```bash
cd /path/to/fidelitus-website
```

### Step 3: Install & Run
1. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown (usually `http://localhost:5173`) in your browser.

---

## 📁 Project Structure

```
fidelitus-website/
├── index.html              # Main HTML entry
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
└── src/
    ├── main.js             # App logic & interactivity
    ├── style.css           # Global styles & design system
    ├── playbook_data.js    # 90-Day War Plan data
    └── components/         # UI Sections
        ├── hero.js
        ├── stats.js
        ├── federation.js
        ├── leadership.js
        ├── dbot.js
        ├── playbook.js
        ├── outcomes.js
        ├── usps.js
        └── footer.js
```

---

## 🔨 Building for Production

To create an optimized production bundle:
```bash
npm run build
```
Output will be in the `dist/` folder. Deploy these static files to any web host.

---

## 🛠 Troubleshooting

| Issue | Solution |
|-------|----------|
| `node` not found | Install Node.js from [nodejs.org](https://nodejs.org/) |
| `npm install` fails | Delete `package-lock.json` and retry |
| Port in use | Run `npm run dev -- --port 3000` |
| Blank page | Check browser console (F12) for errors |

---

## ✨ Features

- **Interactive Federation Tabs**: Explore Fidelitus Projects, HR Labs, and FM
- **90-Day War Plan Modal**: Full weekly breakdown of the GCC setup process
- **Leadership Profiles**: Mr. Achut Gowda & Dr. Srinivas
- **DBOT Methodology**: Establish → Operate → Transfer visual guide
- **Rich Aesthetics**: Dark mode, glassmorphism, scroll animations

---

## 📞 Support

For issues, contact the development team or refer to the `Baseline.txt` document for content specifications.
