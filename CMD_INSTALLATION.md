# PharmStock - Installation via Command Line (CMD)

## Prerequisites

Before installing PharmStock via CMD, make sure you have the following installed on your Windows PC:

### 1. Node.js and npm
Node.js comes with npm (Node Package Manager)

**Download and Install:**
- Go to https://nodejs.org/
- Download the **LTS (Long Term Support)** version
- Run the installer and follow the prompts
- Accept all defaults
- Restart your PC after installation

**Verify Installation:**
Open CMD (Command Prompt) and run:
```bash
node --version
npm --version
```
You should see version numbers like `v18.17.0` and `9.8.1`

### 2. Git (Optional, for cloning)
- Download from https://git-scm.com/
- Install with default settings
- Verify: `git --version`

---

## Installation Steps

### Step 1: Create a Project Folder

Open CMD and create a folder for your project:

```bash
mkdir PharmStock
cd PharmStock
```

### Step 2: Download Project Files

**Option A: Using Git (Recommended)**
```bash
git clone <your-repository-url>
cd <project-folder>
```

**Option B: Manual Download**
- Download the project as ZIP from your repository
- Extract it to your PharmStock folder
- Open CMD and navigate to that folder

### Step 3: Install Dependencies

Install all required packages:

```bash
npm install
```

This will take 2-5 minutes. Wait for it to complete. You'll see a new `node_modules` folder created.

### Step 4: Run Development Server

Start the development server:

```bash
npm run dev
```

You should see output like:
```
> next dev
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
```

### Step 5: Open in Browser

Open your web browser and go to:
```
http://localhost:3000
```

The PharmStock app should load! You can now test it offline mode.

---

## Building for Production

To create an optimized production build:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

---

## Useful Commands

| Command | What it does |
|---------|------------|
| `npm run dev` | Start development server (http://localhost:3000) |
| `npm run build` | Create optimized production build |
| `npm start` | Run production build |
| `npm run lint` | Check for code errors |
| `npm install` | Install/update dependencies |
| `npm update` | Update all packages to latest versions |

---

## Troubleshooting

### Error: "npm is not recognized"
- **Solution:** Node.js not installed properly. Restart CMD and reinstall Node.js. Make sure to restart your PC.

### Error: "Port 3000 already in use"
Use a different port:
```bash
npm run dev -- -p 3001
```
Then access at `http://localhost:3001`

### Error: "node_modules not found"
Run this command:
```bash
npm install
```

### Error: Dependencies issues
Clear cache and reinstall:
```bash
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

### App loads but shows blank page
- Open browser Developer Tools (F12)
- Check Console tab for errors
- Clear browser cache (Ctrl+Shift+Delete)
- Try in private/incognito window

---

## First Time Using CMD?

### Opening Command Prompt

**Method 1:**
- Press `Windows Key + R`
- Type `cmd`
- Press Enter

**Method 2:**
- Search for "Command Prompt" in Start Menu
- Click to open

**Method 3:**
- Hold `Shift` and Right-click in a folder
- Select "Open PowerShell window here"

### Basic CMD Commands

| Command | What it does |
|---------|------------|
| `cd folder` | Go into a folder |
| `cd ..` | Go back to parent folder |
| `dir` | List files in current folder |
| `mkdir foldername` | Create new folder |
| `pwd` | Show current location |
| `cls` | Clear screen |

---

## Environment Variables (.env.local)

PharmStock uses localStorage for data, so no environment variables are needed. The app works offline out of the box!

---

## Installing Globally (Optional)

If you want to serve PharmStock on your local network:

```bash
npm install -g serve
serve -s .next -l 3000
```

Then access from other devices on your network at:
```
http://your-computer-ip:3000
```

Find your computer IP:
```bash
ipconfig
```
Look for "IPv4 Address" (usually starts with 192.168.x.x)

---

## Uninstalling/Cleaning Up

To remove PharmStock:

```bash
cd ..
rmdir /s PharmStock
```

Or simply delete the PharmStock folder manually.

---

## Next Steps

1. **Test Offline Mode:**
   - Open DevTools (F12)
   - Go to Application tab
   - Click Service Workers
   - Check "Offline"
   - App should still work!

2. **Install as PWA:**
   - Click the install icon in address bar
   - App installs as desktop app

3. **Deploy Online (Optional):**
   - Deploy to Vercel, Netlify, or your own server
   - Follow their documentation for deployment

---

## Getting Help

If you encounter issues:
1. Check this guide's Troubleshooting section
2. Look at error messages in CMD
3. Check browser console (F12)
4. Try restarting Node.js server
5. Reinstall with `npm install`

---

## Performance Tips

- Keep your node_modules folder: don't delete it
- Use `npm run dev` for development, `npm start` for production
- Close other heavy applications while developing
- Use modern browsers for best PWA support

Enjoy using PharmStock! 🚀
