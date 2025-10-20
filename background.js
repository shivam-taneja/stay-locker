// ===== CONFIG (TEST MODE) =====
const SITE_URL = "https://x.com";
const LOCK_DURATION = 10 * 1000; // 30 seconds (for testing)
const OPEN_INTERVAL = 1 * 30 * 1000; // 30 seconds (for testing)
// ===============================

let lockedTabId = null;
let lockTimer = null;

// Create an alarm when installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("stayLock", { periodInMinutes: OPEN_INTERVAL / 60000 });
  console.log("Stay Locker initialized (test mode).");
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "stayLock") startLock();
});

async function startLock() {
  // Find open tabs for x.com or twitter.com
  const existingTabs = await chrome.tabs.query({
    url: ["*://x.com/*", "*://twitter.com/*"]
  });

  let targetTab;
  if (existingTabs.length > 0) {
    // Reuse the first one
    targetTab = existingTabs[0];
    await chrome.tabs.update(targetTab.id, { active: true });
  } else {
    // Open a new tab if none found
    targetTab = await chrome.tabs.create({ url: SITE_URL, active: true });
  }

  lockedTabId = targetTab.id;

  // Inject the lock script
  chrome.scripting.executeScript({
    target: { tabId: lockedTabId },
    files: ["lock.js"]
  });

  // Keep refocusing if user switches away
  lockTimer = setInterval(async () => {
    if (!lockedTabId) return;
    try {
      const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!active || active.id !== lockedTabId) {
        await chrome.tabs.update(lockedTabId, { active: true });
      }
    } catch (err) {
      console.error("Refocus error:", err);
    }
  }, 2000);

  // Unlock after LOCK_DURATION
  setTimeout(() => {
    clearInterval(lockTimer);
    lockedTabId = null;
    console.log("Lock released.");
  }, LOCK_DURATION);
}
