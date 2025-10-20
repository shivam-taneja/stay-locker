const LOCK_DURATION = 10 * 1000; // match testing duration

// Prevent tab close or reload
window.onbeforeunload = () => "You have to stay until time is up!";

// Block keypresses (Alt+Tab won't be caught - Chrome limitation)
document.addEventListener("keydown", (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
});

// Disable right-click
document.addEventListener("contextmenu", (e) => e.preventDefault());

// Timer to release lock
setTimeout(() => {
  window.onbeforeunload = null;
  alert("Time's up — you're free to leave!");
}, LOCK_DURATION);
