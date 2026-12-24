

# Interactive Drum Machine

A browser-based drum machine built with HTML, CSS, and JavaScript.
No downloads, no audio files — every sound is synthesized live
with the Web Audio API.

## ▶️ Try it live

**[Play the drum machine](https://tchidley.github.io/drum-machine/)**

![Drum machine screenshot](screenshot.png)

## ✨ Features

- **Interactive drum pads** — kick, snare, closed hi-hat, open hi-hat, clap, and tom
- **Tempo control** — adjustable BPM slider
- **Preset patterns** — load a beat instantly, then tweak it
- **Keyboard playable** — trigger pads with your keys
- **Visual feedback** — pads light up in time with the sound
- **Mobile friendly** — works with touch on phones and tablets

## 🎹 Controls

| Action | How |
|---|---|
| Play a sound | Click / tap a pad, or press its key |
| Build a pattern | Click steps in the sequencer grid |
| Start / stop | Play button |
| Change speed | BPM slider |
| Clear pattern | Clear button |

## 🛠️ Built with

- HTML5
- CSS3
- Vanilla JavaScript
- Web Audio API

Everything runs in a single `index.html` file — no frameworks,
no build step, no external assets.

## 🚀 Run it locally

1. Clone this repo:
   ```bash
   git clone https://github.com/tchidley/drum-machine.git
   ```
2. Open `index.html` in your browser.
3. Click a pad first (browsers require a click before audio can play), then hit play.

## 💡 How it works

Each drum sound is generated from scratch using oscillators and
noise buffers, shaped with gain envelopes to mimic real drums.
A lookahead scheduler keeps the sequencer timing tight so the
beat doesn't drift.

## 📄 License

MIT — free to use, modify, and share.
