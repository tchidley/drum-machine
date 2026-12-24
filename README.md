# Interactive Drum Machine
A browser-based drum machine built with HTML, CSS, and JavaScript. No downloads or audio samples are needed—every drum sound is synthesized live with the Web Audio API.


## ▶️ Try it live
**[Play the drum machine](https://tchidley.github.io/drum-machine/)**
![Electric drum pad set](https://raw.githubusercontent.com/tchidley/drum-machine/main/electric-drum-set.png)


## ✨ Features
- **Nine playable drum pads** — kick, snare, clap, closed and open hi-hat, crash, and three toms
- **Tempo control** — adjust the tempo from 40 to 240 BPM
- **Time signatures** — choose 3/4, 4/4, 5/4, or 6/8
- **Preset grooves** — start with rock, funk, jazz, or disco, then customize the steps
- **Step sequencer** — toggle hits for each sound and watch the playhead as the beat runs
- **Two kit styles** — switch between acoustic and electronic sounds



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




https://raw.githubusercontent.com/tchidley/drum-machine/main/screenshot.png

