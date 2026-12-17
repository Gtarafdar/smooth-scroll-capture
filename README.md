<div align="center">

<img src="icons/icon128.png" alt="Smooth Scroll + Capture" width="120" />

# Smooth Scroll + Capture

**Smooth, hands-free page scrolling with a countdown, plus one-click tab recording.**
A tiny Chrome extension for product demos, landing page videos and page builder walkthroughs.

[![Download ZIP](https://img.shields.io/badge/download-v1.4.1%20ZIP-0b0b14?logo=googlechrome&logoColor=white)](https://github.com/Gtarafdar/smooth-scroll-capture/raw/main/docs/downloads/smooth-scroll-capture-v1.4.1.zip)
![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-0b0b14?logo=googlechrome&logoColor=white)
![No tracking](https://img.shields.io/badge/data-stays%20local-0b0b14)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Stars](https://img.shields.io/github/stars/Gtarafdar/smooth-scroll-capture?style=flat&logo=github&color=0b0b14)](https://github.com/Gtarafdar/smooth-scroll-capture/stargazers)

[**⬇ Download the ZIP**](https://github.com/Gtarafdar/smooth-scroll-capture/raw/main/docs/downloads/smooth-scroll-capture-v1.4.1.zip)  ·  [**🌐 Landing page**](https://gtarafdar.github.io/smooth-scroll-capture/)  ·  [**⭐ Star**](https://github.com/Gtarafdar/smooth-scroll-capture)  ·  [**❤️ Donate**](https://gtarafdar.com/donate)

`Chrome 116+` · `Manifest V3` · `≈ 17 KB` · `Free & open source (MIT)`

</div>

---

## What it does

Pick a duration and an optional start delay, hit **Start Smooth Scroll**, and the page glides from where you are to the very bottom at a perfectly even speed. A countdown shows on the page while the delay runs, so you have time to get ready.

Hit **Start Recording** instead and the extension records the current tab (video and sound) while it scrolls, then saves a `.webm` file to your Downloads the moment the scroll ends.

<div align="center">

| The popup | Countdown before the scroll |
| :---: | :---: |
| <img src="docs/assets/shot-popup.png" width="260" alt="Extension popup with duration, start delay, scroll and recording buttons" /> | <img src="docs/assets/shot-countdown.png" width="460" alt="A web page with a Starting in 3 countdown in the top right corner" /> |

</div>

## See it in action

<div align="center">

| A live landing page | Inside the WPBakery frontend editor |
| :---: | :---: |
| <a href="docs/assets/demo-scene1.mp4"><img src="docs/assets/demo-scene1-play.jpg" width="400" alt="Play demo: landing page scrolling smoothly" /></a> | <a href="docs/assets/demo-darkmode.mp4"><img src="docs/assets/demo-darkmode-play.jpg" width="400" alt="Play demo: dark page scrolling inside the WPBakery frontend editor" /></a> |

<sub>Click a preview to play it, or watch both on the <a href="https://gtarafdar.github.io/smooth-scroll-capture/#demo">landing page</a>.</sub>

</div>

## Features

- **Even, smooth scrolling.** Scrolls from your current position to the bottom over exactly the time you set.
- **Start delay with countdown.** A clear "Starting in 3, 2, 1" badge on the page, so you can move your mouse away or start your own recorder.
- **Remembers your settings.** Your duration and delay are saved and filled in next time.
- **Works in the WPBakery frontend editor.** When a page lives inside an editor iframe, it scrolls the page inside the iframe instead of doing nothing.
- **One-click tab recording.** Records the tab with its sound, keeps the sound audible while recording, and stops automatically when the scroll ends.
- **Keeps recording if the popup closes.** Recording runs in the background, and a red **REC** badge on the icon shows it is live.
- **Stop any time.** Stop cancels the scroll, even during the countdown. Stop and Save ends the recording and saves the file.
- **Private.** No accounts, no analytics, no network requests. Everything stays in your browser.

## Why it's useful

- **Product demos and landing page videos.** Recording a page by hand gives you a jerky scroll. This gives you a smooth, even one, every time.
- **Page builder walkthroughs.** Show off a layout built in WPBakery (or any builder) with a clean top-to-bottom pass.
- **Social clips and client previews.** A smooth scroll of a finished site is a quick way to show work in progress.
- **Pairs with any recorder.** Use the built-in recorder, or use the countdown to start Screen Studio, Loom or QuickTime first.

## Install

1. [Download the ZIP](https://github.com/Gtarafdar/smooth-scroll-capture/raw/main/docs/downloads/smooth-scroll-capture-v1.4.1.zip) and unzip it.
2. Open `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and pick the unzipped `smooth-scroll-capture` folder.
5. Pin the extension, open any page and click the icon.

### Update

Download the new ZIP, replace the old folder, then click the reload icon on the extension in `chrome://extensions`. Refresh any open tabs you want to use it on.

## How to use

| You want to | Do this |
| --- | --- |
| Scroll a page smoothly | Set **Duration**, click **Start Smooth Scroll** |
| Get ready first | Set **Start delay** (seconds). A countdown shows on the page |
| Record a scroll video | Click **Start Recording**. It scrolls and records, then saves a `.webm` |
| Stop early | **Stop Scroll** for scrolling, **Stop and Save** for recording |

## Permissions, explained

| Permission | Why |
| --- | --- |
| `activeTab`, `scripting` | Run the scroll script on the tab you clicked the icon on |
| `storage` | Remember your duration, delay and recording state |
| `tabCapture`, `offscreen` | Record the current tab in a hidden extension page (required in Manifest V3) |
| `downloads` | Save the finished recording to your Downloads folder |

No permission is used to read or send your data anywhere. See the [privacy policy](https://gtarafdar.github.io/smooth-scroll-capture/privacy.html).

## FAQ

<details>
<summary><b>Why doesn't it scroll on some pages?</b></summary>

It scrolls the page itself, or a same-site iframe when the page has none (like the WPBakery frontend editor). Pages that scroll inside a custom inner box, or inside an iframe from another site, can't be scrolled this way. Chrome's own pages (`chrome://`) and the Chrome Web Store are off-limits to all extensions.
</details>

<details>
<summary><b>What format are recordings, and how do I get MP4?</b></summary>

Chrome records WebM. To convert, use HandBrake, CloudConvert, or `ffmpeg -i in.webm -c:v libx264 -c:a aac out.mp4`.
</details>

<details>
<summary><b>Does the countdown show up in my recording?</b></summary>

Yes, if you set a start delay, because recording starts right away. Set the delay to 0 for a recording without it.
</details>

<details>
<summary><b>Is it on the Chrome Web Store?</b></summary>

Not yet. For now you install it from the ZIP with Load unpacked, which takes about a minute.
</details>

<details>
<summary><b>Does it collect any data?</b></summary>

No. It makes no network requests, and your settings and recordings never leave your computer.
</details>

## Project structure

```text
smooth-scroll-capture/
├── manifest.json         # Manifest V3 config
├── popup.html / .js      # The popup UI
├── content.js            # Smooth scroll + countdown, runs in the page
├── background.js         # Recording coordinator (service worker)
├── offscreen.html / .js  # Hidden page that does the recording
├── icons/                # 16, 32, 48, 128 and 1024 px icons
└── docs/                 # Landing page (GitHub Pages) + downloadable ZIP
```

## About the maker

<img src="docs/assets/gobinda.png" alt="Gobinda Tarafdar" width="120" align="left" hspace="16" style="border-radius:14px" />

**Gobinda Tarafdar.** WordPress product marketer by trade, stubborn problem-solver by habit, lifelong Harry Potter devotee by heart.

By day I market **[WPBakery](https://wpbakery.com/)**, the page builder that quietly powers a sizeable corner of the WordPress universe. Before that, I helped a single plugin cross **400,000+ active users**. When the day-job owl flies home, I build the small tools I keep wishing already existed. Smooth Scroll + Capture is one of them.

<br clear="left" />

**More tools from the workshop:**

- [**FinderFlow**](https://github.com/Gtarafdar/FinderFlow): the file manager I wanted Finder to be.
- [**Porter**](https://github.com/Gtarafdar/porter): a private file bridge between Macs, no cloud in the middle.
- [**Auto AFK Slack**](https://github.com/Gtarafdar/auto-afk-slack): lock your Mac, Slack goes AFK.
- [**Teammate local time**](https://github.com/Gtarafdar/slack-teammate-local-time): see a teammate's hour next to their name in Slack.
- [**Slack Agent Bridge**](https://github.com/Gtarafdar/slack-agent-bridge): connect Cursor or Claude to Slack locally.
- [**Aligner**](https://github.com/Gtarafdar/aligner): measure a page and check WordPress builders.
- [**Perfect**](https://github.com/Gtarafdar/perfect): let Cursor work in your Chrome.
- [**Last Sign-In**](https://github.com/Gtarafdar/last-sign-in): remembers how you signed in, never the password.
- [**Broken Link Checker**](https://github.com/Gtarafdar/broken-link-checker): scans the page you're already on.
- [**LinkedIn Backspace Fix**](https://github.com/Gtarafdar/linkedin-backspace-fix): fixes Backspace in LinkedIn's editor.
- [**Music notation block**](https://github.com/Gtarafdar/music-notation-block) and a free [**GA4 guidebook**](https://github.com/Gtarafdar/ga4-guidebook).

**And on the web:** [Docscriber](https://thedocscriber.com/) · [TheRecaller](https://therecaller.com/) · [TheEditra](https://theeditra.com/) · [The Quill Press](https://thequillpress.com/) · [Costlas](https://costlas.com/)

## Support this project

- ⭐ **[Star it on GitHub](https://github.com/Gtarafdar/smooth-scroll-capture)**, it helps others find it.
- ❤️ **[Donate](https://gtarafdar.com/donate)**, it keeps the workshop lit.
- 🌐 **[gtarafdar.com](https://gtarafdar.com)** · 🐦 **[X / Twitter](https://x.com/Gtarafdarr)** · 💼 **[LinkedIn](https://www.linkedin.com/in/gobinda-tarafdar/)**

## License

[MIT](LICENSE) © Gobinda Tarafdar.
