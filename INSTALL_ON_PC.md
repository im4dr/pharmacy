# How to Install PharmStock PWA on Your Windows PC

## Prerequisites
- A modern web browser (Chrome, Edge, or Firefox)
- Active internet connection (for first installation only)
- Windows 10 or later

---

## Installation Steps

### Option 1: Using Microsoft Edge (Recommended for Windows)

1. **Open Microsoft Edge** on your PC
2. **Navigate to your PharmStock app** (example: `http://localhost:3000` if running locally, or your deployed URL)
3. **Look for the install button** - You'll see one of these:
   - A **"+" icon** in the address bar (right side)
   - An **"Install PharmStock"** button that appears
   - Or go to **Menu (⋮) → Apps → Install this site as an app**
4. **Click the install button**
5. **Name the app** (default is "PharmStock")
6. **Click "Install"**
7. **The app will open** - PharmStock is now installed!

### Option 2: Using Google Chrome

1. **Open Google Chrome** on your PC
2. **Navigate to your PharmStock app**
3. **Look for the install icon** in the address bar (right side of the URL)
4. **Click the install icon**
5. **A popup will appear** - Click **"Install"**
6. **The app will open** - You're done!

### Option 3: Using Firefox

1. **Open Firefox** on your PC
2. **Navigate to your PharmStock app**
3. **Go to Menu (≡) → Add-ons and themes → Extensions**
4. **Install PWA as an add-on** (Firefox PWA support varies)
5. **Or use** Menu (≡) → More tools → Install site as app

---

## After Installation

### Windows Start Menu
Your PharmStock app will appear in:
- **Windows Start Menu** - Search for "PharmStock"
- **Windows Apps** - Find it in your applications list
- **Desktop** - A shortcut may be created (check Desktop folder)

### Launching the App
- **Click the Start menu** and search for "PharmStock"
- **Or find it in your Apps folder**
- **Or double-click the desktop shortcut** (if created)

### Using the App
- **Works Offline** - All data is stored locally
- **No Internet Needed** - After first load, the app works completely offline
- **Data Syncs Automatically** - When online, data syncs to cloud (if connected)
- **Install Size** - Only ~5-10 MB of cache

---

## How to Know It's Working

1. **Offline Indicator** - You'll see "Offline mode" message at the top when not connected
2. **All Features Available** - Medicine inventory, search, filters all work offline
3. **Data Persisted** - All medicines you add are saved locally on your PC
4. **No Browser Needed** - App runs as a standalone program

---

## Uninstall Instructions

### Uninstall from Windows:
1. **Right-click the app shortcut** or search in Start Menu
2. **Select "Uninstall"** or go to **Settings → Apps → Apps & features**
3. **Find "PharmStock"** and click **"Uninstall"**
4. **Confirm** the uninstallation

### Clear Cached Data:
1. **Open the app one more time**
2. **Open browser DevTools** (Press F12)
3. **Go to Application → Storage**
4. **Clear all local storage and cache**
5. **Uninstall the app**

---

## Troubleshooting

### App Won't Install
- **Make sure you're using a modern browser** (Chrome, Edge, or Firefox)
- **Check that HTTPS is enabled** (apps must be served over HTTPS in production)
- **Try a different browser** if the install button doesn't appear
- **Clear browser cache** (Ctrl + Shift + Delete)

### Install Button Not Showing
- **Reload the page** (Ctrl + F5 for hard refresh)
- **Wait 10 seconds** - Sometimes it takes a moment to load
- **Check browser requirements** - Must be on HTTPS (for production) or localhost
- **Try: Menu (⋮) → Apps → Install this site as an app**

### App Not Working Offline
- **Make sure you've loaded the app at least once while online**
- **Check that JavaScript is enabled** in your browser settings
- **Look for error messages** in DevTools (F12 → Console)
- **Reinstall the app** - Uninstall and install again

### Lost Data
- **All data is stored in browser cache** - Clearing browser data will erase it
- **Enable cloud sync** if available - Data will back up automatically
- **Make regular exports** using the "Export" buttons in the app

---

## Tips for Best Experience

✓ **Pin to Taskbar** - Right-click app → Pin to Taskbar (for quick access)
✓ **Create Desktop Shortcut** - Right-click app → Create shortcut
✓ **Allow Notifications** - You may get inventory alerts (when online)
✓ **Use Dark Mode** - Better for laptop screens, go to Settings → Theme
✓ **Export Regularly** - Use Export buttons to backup your data as CSV

---

## System Requirements

- **OS**: Windows 10 or later
- **RAM**: 512 MB minimum (PWA uses very little memory)
- **Storage**: 50 MB minimum (for cache and local storage)
- **Browser**: Chrome 49+, Edge 79+, Firefox 55+, Safari 15.1+

---

## Getting Help

If you have issues:
1. **Check the troubleshooting section above**
2. **Clear browser cache and cookies**
3. **Try a different browser**
4. **Reinstall the app**
5. **Contact support** with error messages from DevTools (F12 → Console)

---

## Security & Privacy

- **Your data stays on your PC** - Nothing is uploaded to the cloud unless you choose to
- **No account required** - Uses simple email login (stored locally only)
- **Works offline** - No internet connection needed after installation
- **Regular backups** - Use Export feature to backup CSV files

---

## Next Steps

After installation:
1. **Open the app**
2. **Sign in with any email** (demo mode - no backend required)
3. **Start adding medicines** to your inventory
4. **Use offline** - Disconnect internet and keep working
5. **Sync online** - Reconnect to update any changes

Enjoy using PharmStock on your PC!
