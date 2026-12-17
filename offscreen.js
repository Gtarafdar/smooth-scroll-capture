// Hidden page that does the actual recording (service workers can't use MediaRecorder)
let recorder = null;
let chunks = [];
let stream = null;
let audioCtx = null;
let stopTimer = null;

chrome.runtime.onMessage.addListener((msg, _s, send) => {
  if (msg?.target !== "offscreen") return;
  if (msg.type === "OFFSCREEN_START") {
    start(msg.streamId, msg.autoStopMs)
      .then(() => send({ ok: true }))
      .catch(e => send({ ok: false, error: e.message || String(e) }));
    return true;
  }
  if (msg.type === "OFFSCREEN_STOP") {
    stop();
    send({ ok: true });
    return true;
  }
});

async function start(streamId, autoStopMs) {
  if (recorder && recorder.state !== "inactive") throw new Error("Already recording");

  const source = { chromeMediaSource: "tab", chromeMediaSourceId: streamId };
  stream = await navigator.mediaDevices.getUserMedia({
    audio: { mandatory: source },
    video: { mandatory: { ...source, maxFrameRate: 30 } }
  });

  // Tab capture mutes the tab, so play its audio back to keep it audible
  try {
    audioCtx = new AudioContext();
    audioCtx.createMediaStreamSource(stream).connect(audioCtx.destination);
  } catch (_) {}

  const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
    ? "video/webm;codecs=vp9,opus"
    : "video/webm;codecs=vp8,opus";

  chunks = [];
  recorder = new MediaRecorder(stream, { mimeType: mime });
  recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: mime });
    const url = URL.createObjectURL(blob);
    chunks = [];
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null;
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
    recorder = null;
    chrome.runtime.sendMessage({ type: "RECORDING_READY", url });
  };
  recorder.start(1000);

  if (autoStopMs > 0) stopTimer = setTimeout(stop, autoStopMs);
}

function stop() {
  if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
  if (recorder && recorder.state !== "inactive") recorder.stop();
}
