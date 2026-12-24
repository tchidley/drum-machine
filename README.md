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
- **Frequency readout** — see the beat rate in hertz and each drum's approximate frequency and wavelength
- **Volume control** — set the master playback level
- **Mobile friendly** — the pad grid adapts to phone and tablet screens

## 🎹 Controls

| Action | How |
|---|---|
| Preview a drum | Click or tap one of the nine pads |
| Build a pattern | Click a step in the sequencer grid |
| Start or stop playback | Use the Play beat button, or press Space when focus is outside a control |
| Change speed | Adjust the BPM slider or use the +/− buttons |
| Change time or groove | Use the time signature and groove menus |
| Change drum sound | Select the acoustic or electronic kit |
| Clear the pattern | Select Clear |
| Adjust volume | Use the volume slider |

## 🛠️ Built with

- HTML5
- CSS3
- Vanilla JavaScript
- Web Audio API

There are no framework or package dependencies and no build step.

## 🚀 Run it locally

1. Clone this repository:
   ```bash
   git clone https://github.com/tchidley/drum-machine.git
   ```
2. Open `index.html` in a modern browser.
3. Click or tap a drum pad or press Play beat to enable audio. Browsers require a user gesture before audio can play.

The app is made up of `index.html`, `styles.css`, and `app.js`.

## 💡 How it works

Drum voices are synthesized with Web Audio API oscillators and noise buffers, shaped with gain envelopes. A lookahead scheduler keeps sequencer playback on time.

## 📄 License

MIT — free to use, modify, and share.
