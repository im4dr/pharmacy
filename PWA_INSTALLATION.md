# PharmStock - PWA Installation & Offline Guide

## Quick Start: Installing as an App

### Installation on Different Devices

#### **Windows/Mac (Desktop)**

**Chrome, Edge, or Brave Browser:**
1. Open PharmStock in your browser
2. Look for the install icon in the address bar (looks like a download icon with a box)
3. Click it and select "Install PharmStock"
4. The app will now appear on your desktop and in Start Menu

**Alternative Method:**
1. Click the three-dot menu (⋮)
2. Select "Install app"
3. Confirm the installation

#### **Android Phone/Tablet**

**Using Chrome:**
1. Open PharmStock in Chrome mobile browser
2. Tap the three-dot menu (⋮) at the top right
3. Tap "Install app" or "Add to home screen"
4. Tap "Install"
5. The app shortcut appears on your home screen

**Alternative (Android 7+):**
1. Long-press the address bar
2. Select "Add to home screen"
3. Tap "Install"

#### **iPhone/iPad (iOS)**

**Using Safari:**
1. Open PharmStock in Safari
2. Tap the Share button (box with arrow)
3. Scroll down and tap "Add to Home Screen"
4. Enter the app name or use default
5. Tap "Add"
6. The app will appear on your home screen like a regular app

---

## Offline Features Explained

### What Works Offline? ✓

| Feature | Offline | Online |
|---------|---------|--------|
| View medicines | ✓ | ✓ |
| Add medicines | ✓ | ✓ |
| Edit medicines | ✓ | ✓ |
| Delete medicines | ✓ | ✓ |
| Search medicines | ✓ | ✓ |
| Filter by category | ✓ | ✓ |
| Filter by status | ✓ | ✓ |
| Generate reports | ✓ | ✓ |
| Export to CSV | ✓ | ✓ |
| Change language | ✓ | ✓ |
| Login/Logout | ✓ | ✓ |

### Data Storage

- **All data stored locally** on your device (not in the cloud)
- **No internet required** after first download
- **Automatic save** - all changes saved immediately
- **Persistent** - data survives app restart
- **Secure** - data never leaves your device

---

## Using the App Offline

### First Time Setup (Online Required)

1. **Install the app** as shown above
2. **Open the app** and log in with your credentials
3. **Add your medicines** to the inventory
4. **Browse all pages** to cache them (dashboard, medicines, reports, etc.)
5. **Close and reopen** the app - it will work offline!

### Working Offline

**You can now:**
- Close the browser/app completely
- Disconnect your internet
- Open the app - it works perfectly!
- All your medicine data is available
- Header shows "Offline mode" indicator
- Make all the changes you want

### When You Go Back Online

- **Automatic sync** happens in the background
- Changes are reflected across your devices
- No manual action needed
- Status indicator disappears when online

---

## Features & Capabilities

### 1. Medicine Management
- **Add medicines** with name, category, batch number, quantity, expiry date, supplier, price
- **Edit medicines** - update any field anytime
- **Delete medicines** - with confirmation to prevent accidents
- **Search medicines** - by name, batch number, or other fields
- **Filter by category** - Analgesics, Antibiotics, Vitamins, etc.
- **Filter by status** - OK, Low Stock, Expiring Soon, Expired

### 2. Stock Tracking
- **Real-time alerts** - Low stock, expiring soon, expired items
- **Visual indicators** - Color-coded status badges (green, red, orange, yellow)
- **Inventory value** - Total value in Moroccan Dirham (MAD)
- **Min stock threshold** - Set and monitor stock levels

### 3. Reporting & Export
- **Generate reports** - Export all medicines to CSV
- **Export low stock** - Only items below minimum threshold
- **Export expired** - Quick access to expired medicines
- **Timestamped files** - For record keeping

### 4. Localization
- **English & French** - Full language support
- **Moroccan Dirham** - All prices in MAD currency format
- **Easy switching** - Language toggle in header

### 5. Mobile Friendly
- **Responsive design** - Works on phones, tablets, and desktops
- **Touch optimized** - Easy navigation and input
- **Fast** - Offline-first architecture for speed

---

## System Requirements

### Browsers Supported

| Browser | Desktop | Mobile | Offline |
|---------|---------|--------|---------|
| Chrome 90+ | ✓ Full | ✓ Full | ✓ Yes |
| Edge 90+ | ✓ Full | ✓ Full | ✓ Yes |
| Firefox 88+ | ✓ Full | ⚠ Limited | ✓ Yes |
| Safari 14+ | ⚠ Limited | ✓ Full | ✓ Yes |
| Brave 1.24+ | ✓ Full | ✓ Full | ✓ Yes |

### Storage Space
- **Minimum:** 50MB free space
- **Recommended:** 200MB for optimal performance
- **Database:** All data stored locally, up to 50MB per app

### Internet
- **First load:** Internet required for initial setup
- **After installation:** Works completely offline
- **Sync:** Optional, happens automatically when online

---

## Troubleshooting

### "Install button not showing"
- **Solution:** Update your browser to latest version
- **Browser support:** Make sure you're using Chrome, Edge, Firefox, Safari, or Brave
- **Try:** Clear browser cache (Ctrl+Shift+Delete) and refresh

### "App won't open offline"
- **Solution:** Make sure you've opened it online at least once
- **Check:** Service worker should be registered (see browser console)
- **Try:** Reinstall the PWA

### "Missing medicines when offline"
- **Solution:** You need to visit all pages while online first
- **What to do:** Go to Dashboard → Medicines → Reports while connected
- **Tip:** The app caches pages as you visit them

### "Can't login offline on first attempt"
- **Normal:** First login requires internet
- **Solution:** Login once online, then you can use offline
- **Future:** After first login, credentials are cached

### "Data not syncing across devices"
- **Note:** Data only syncs if using same browser account
- **Option:** Export CSV and import on other device
- **Cloud:** Data stays on your device (not cloud-synced)

### "App getting slow"
- **Solution:** Clear old medicines from inventory
- **Storage:** Check available device storage
- **Cache:** Browser cache might be full - clear it

---

## Offline Indicator

When working offline, you'll see:

```
📡 Offline mode - Data saved locally
```

This appears in the header and indicates:
- ✓ App is working fully offline
- ✓ All changes are saved locally
- ✓ Auto-sync will happen when online
- ✓ No data is being lost

---

## Data Security

### Your Data
- ✓ **Stored locally** - Only on your device
- ✓ **Not sent anywhere** - No cloud storage
- ✓ **Browser storage** - Protected by browser security
- ✓ **Private** - No one else can access it

### Best Practices
- Use a **strong password** for your account
- Keep your **device secure** (password/biometric)
- **Backup data** by exporting CSV regularly
- **Update browser** to latest version

---

## Performance Tips

1. **Faster offline access:** Keep the app installed on your device
2. **Better battery:** Use the installed app instead of browser
3. **More space:** Regular exports keep database clean
4. **Smooth syncing:** Check connection status before going offline
5. **Latest features:** Update your browser regularly

---

## Uninstalling

### Uninstall on Desktop
- **Windows:** Go to Settings → Apps → Find "PharmStock" → Uninstall
- **Mac:** Drag app to Trash from Applications folder
- **Linux:** Use your distribution's app manager

### Uninstall on Mobile
- **Android:** Long-press app icon → Uninstall
- **iOS:** Long-press app → Remove App → Delete App

---

## Frequently Asked Questions

**Q: Will I lose my data if I uninstall?**
A: Yes, uninstalling removes all stored data. Export to CSV first if needed.

**Q: Can I use this on multiple computers?**
A: Yes, each device has its own independent database.

**Q: How much data can I store?**
A: Up to 50MB, which is plenty for thousands of medicines.

**Q: Is my data encrypted?**
A: Data is stored in browser's secure local storage (IndexedDB).

**Q: Can I access data from the web browser still?**
A: Yes, open any browser and go to the website anytime.

**Q: What if I change my password?**
A: Login again and you'll get a new session on that device.

---

## Getting Help

1. **Check browser console** (F12) for error messages
2. **Clear cache** (Ctrl+Shift+Delete) and try again
3. **Update browser** to latest version
4. **Check device storage** - ensure you have space
5. **Reinstall the app** if issues persist

---

## Version Information

- **App Version:** 1.0 (PWA)
- **Last Updated:** January 2026
- **Browser Requirements:** Modern browsers with PWA support
- **Offline Support:** Full offline functionality

---

**Enjoy using PharmStock offline! 🎉**

For the best experience, install it as an app on your device.
