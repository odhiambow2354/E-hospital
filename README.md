# 🏥 Virtual Hospital Visit Project

A modern web application designed to simulate virtual hospital visits for patients and healthcare providers — now installable as a **PWA** (Progressive Web App) for Android!

---

## 🌐 Live URL

**Project URL**: https://e-hospital-ruby.vercel.app/

---

## 🚀 Getting Started

### 🖥️ Option 1: Clone and Run Locally

Ensure you have **Node.js** and **npm** installed. I recommend using [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) for version management.

```bash
# Clone the repo
git clone <YOUR_GIT_URL>

# Navigate into the project
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start the dev server
npm run dev

App should be running on http://localhost: 3000 or similar.


✏️ Option 2: Edit in GitHub

    Open any file and click the 🖉 Edit icon.

    Commit your changes directly.

🧑‍💻 Option 3: Use GitHub Codespaces

    Click the green Code button > Codespaces tab > New codespace.

    Make edits, test the app, and commit when ready.

🛠️ Tech Stack

This project uses:

    ⚡ Vite – fast build tool

    💻 React

    📘 TypeScript

    🎨 Tailwind CSS

    🧩 shadcn/ui

    📱 PWA support via Vite Plugin PWA

📲 PWA Support

This project is built as a Progressive Web App, meaning users can:

    Install it on Android phones from the browser (Chrome/Edge).

    Use it offline or on low connections.

    Receive updates in the background.

🧪 Testing PWA Locally

To test the PWA on your device:

npm run build
npm run preview

    Then visit the preview URL (http://localhost:4173 by default).

    You should see an install prompt in Chrome or be able to "Add to Home screen" on Android.

🧾 PWA Files Included

    manifest.webmanifest – defines app name, icons, colors, and install behavior.

    service-worker.ts – caches files and enables offline support.

    Icons for Android are stored in public/icons/.

📦 Deployment

You can deploy the PWA to:

    🔥 Firebase Hosting

    🌐 Netlify

    🚀 Vercel

    🛰️ Any static host

Make sure to upload the full dist/ folder after build.

npm run build

🤝 Contributing

Pull requests and feedback are welcome!
📄 License

Add license here if applicable.
