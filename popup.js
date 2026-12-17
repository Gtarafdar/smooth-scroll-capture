// ensure content.js is in the page before messaging
async function sendToTab(type, payload) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] });
  return chrome.tabs.sendMessage(tab.id, { type, payload });
}

// smooth scroll controls
const durationEl = document.getElementById("duration");
const delayEl = document.getElementById("delay");

// remember the user's duration and delay
chrome.storage.local.get(["duration", "delay"]).then(v => {
  if (v.duration != null) durationEl.value = v.duration;
  if (v.delay != null) delayEl.value = v.delay;
});
durationEl.addEventListener("input", () => chrome.storage.local.set({ duration: durationEl.value }));
delayEl.addEventListener("input", () => chrome.storage.local.set({ delay: delayEl.value }));

document.getElementById("startScroll").addEventListener("click", async () => {
  const durationMs = Math.max(1, Number(durationEl.value)) * 1000;
  const delayMs = Math.max(0, Number(delayEl.value)) * 1000;
  await sendToTab("SMOOTH_SCROLL_START", { durationMs, delayMs });
});

document.getElementById("stopScroll").addEventListener("click", async () => {
  await sendToTab("SMOOTH_SCROLL_STOP");
});

// recording via background (recorder runs in an offscreen page, so it keeps going if the popup closes)
const btnStart = document.getElementById("startRec");
const btnStop = document.getElementById("stopRec");

function setRecButtons(recording) {
  btnStart.disabled = !!recording;
  btnStop.disabled = !recording;
}

chrome.runtime.sendMessage({ type: "GET_RECORDING_STATE" })
  .then(r => setRecButtons(r?.recording))
  .catch(() => {});

btnStart.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) { alert("No active tab"); return; }

  const durationMs = Math.max(1, Number(durationEl.value)) * 1000;
  const delayMs = Math.max(0, Number(delayEl.value)) * 1000;

  const res = await chrome.runtime.sendMessage({ type: "START_RECORDING", tabId: tab.id, autoStopMs: durationMs + delayMs });
  if (!res?.ok) { alert("Recording could not start: " + (res?.error || "unknown error")); return; }
  setRecButtons(true);

  // start smooth scroll synced with recording
  try { await sendToTab("SMOOTH_SCROLL_START", { durationMs, delayMs }); } catch {}
});

btnStop.addEventListener("click", async () => {
  await chrome.runtime.sendMessage({ type: "STOP_RECORDING" });
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === "RECORDING_DONE") setRecButtons(false);
});
