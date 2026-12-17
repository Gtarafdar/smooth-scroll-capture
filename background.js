// Coordinates recording: gets the tab stream id, runs the recorder in an offscreen page, saves the file
const OFFSCREEN_URL = "offscreen.html";

async function hasOffscreen() {
  const ctx = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
    documentUrls: [chrome.runtime.getURL(OFFSCREEN_URL)]
  });
  return ctx.length > 0;
}

async function ensureOffscreen() {
  if (await hasOffscreen()) return;
  await chrome.offscreen.createDocument({
    url: OFFSCREEN_URL,
    reasons: ["USER_MEDIA"],
    justification: "Record the current tab"
  });
}

async function setRecording(on) {
  await chrome.storage.session.set({ recording: on });
  chrome.action.setBadgeText({ text: on ? "REC" : "" });
  if (on) chrome.action.setBadgeBackgroundColor({ color: "#d00" });
}

async function startRecording(tabId, autoStopMs) {
  const { recording } = await chrome.storage.session.get("recording");
  if (recording) throw new Error("Already recording");
  const streamId = await chrome.tabCapture.getMediaStreamId({ targetTabId: tabId });
  await ensureOffscreen();
  const res = await chrome.runtime.sendMessage({ target: "offscreen", type: "OFFSCREEN_START", streamId, autoStopMs });
  if (!res?.ok) throw new Error(res?.error || "Recorder failed to start");
  await setRecording(true);
}

async function saveRecording(url) {
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  try {
    const id = await chrome.downloads.download({ url, filename: `tab-recording-${ts}.webm` });
    // keep the offscreen page alive until the file is written, then close it
    const done = async (delta) => {
      if (delta.id !== id || !delta.state || delta.state.current === "in_progress") return;
      chrome.downloads.onChanged.removeListener(done);
      if (await hasOffscreen()) chrome.offscreen.closeDocument().catch(() => {});
    };
    chrome.downloads.onChanged.addListener(done);
  } catch (e) {
    console.error("Download failed", e);
  }
  await setRecording(false);
  chrome.runtime.sendMessage({ type: "RECORDING_DONE" }).catch(() => {});
}

chrome.runtime.onMessage.addListener((msg, _sender, send) => {
  if (msg?.target === "offscreen") return; // meant for the offscreen page

  if (msg?.type === "START_RECORDING") {
    startRecording(msg.tabId, msg.autoStopMs || 0)
      .then(() => send({ ok: true }))
      .catch(e => send({ ok: false, error: e.message || String(e) }));
    return true;
  }
  if (msg?.type === "STOP_RECORDING") {
    hasOffscreen()
      .then(has => has ? chrome.runtime.sendMessage({ target: "offscreen", type: "OFFSCREEN_STOP" }) : setRecording(false))
      .finally(() => send({ ok: true }));
    return true;
  }
  if (msg?.type === "GET_RECORDING_STATE") {
    chrome.storage.session.get("recording").then(r => send({ recording: !!r.recording }));
    return true;
  }
  if (msg?.type === "RECORDING_READY" && msg.url) {
    saveRecording(msg.url);
  }
});

// Clear stale state when the extension starts
chrome.runtime.onStartup?.addListener(() => setRecording(false));
chrome.runtime.onInstalled.addListener(() => setRecording(false));
