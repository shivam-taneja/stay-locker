# Stay Locker

Stay Locker is a minimalist Chrome extension that helps you build discipline by forcing you to stay on a website for a fixed amount of time.

Every hour, it automatically opens a chosen site (default: Twitter) and keeps you there no switching tabs, no escaping until your timer runs out.

## Features

- [x] Automatically opens your chosen website at fixed intervals
- [x] Locks you on that site for a set time (default: 15 minutes)
- [x] Prevents closing, reloading, or navigating away
- [x] Refocuses the locked tab if you switch to another one
- [x] 100% local meaning no tracking, no data collection

## How It Works

- Every hour, the extension opens your target website.
- For 15 minutes, you’re “locked” there.
- Attempts to change tabs, close, or refresh will be stopped or reversed.
- After the timer ends, you’re free to browse normally again.

## Folder Structure
```bash
stay-locker/
├── manifest.json # Chrome Extension manifest (v3)
├── background.js # Handles timing, locking logic, tab refocus
└── lock.js       # Runs inside the website to block navigation & shortcuts
```

## Installation
1. Clone or download this repo:

```bash
git clone https://github.com/shivam-taneja/stay-locker.git
cd stay-locker
```

2. Open Chrome and go to:
```bash
chrome://extensions/
```

3. Turn on Developer Mode (top right).
4. Click Load unpacked and select the stay-locker folder.
5. Done ✅

Chrome will now automatically open the target website (default: Twitter) every hour and lock it for 15 minutes.

## Configuration

Open `background.js` and edit these constants:

```js
const SITE_URL = "https://twitter.com"; // Website to open
const LOCK_DURATION = 15 * 60 * 1000;   // How long to stay (in ms)
const OPEN_INTERVAL = 60 * 60 * 1000;   // How often to open (in ms)
```

If you want to open LinkedIn every 2 hours for 10 mins, you should change the variables like this:
```js
const SITE_URL = "https://www.linkedin.com";
const LOCK_DURATION = 10 * 60 * 1000; // 10 mins
const OPEN_INTERVAL = 2 * 60 * 60 * 1000; // every 2 hours
```

## Limitations
- Chrome extensions can’t fully prevent you from closing Chrome or killing the process.
- If you restart Chrome, the next scheduled lock will happen at the next interval.
- The extension only affects your current Chrome profile.

### Contributions welcome!