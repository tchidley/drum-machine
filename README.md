# Chemmy Tunes

A browser-based drum machine built with HTML, CSS, and JavaScript. Drum voices are synthesized live with the Web Audio API, with optional locally bundled WAV sample kits.

## ▶️ Try it live

**[Play Chemmy Tunes](https://tchidley.github.io/drum-machine/)**

![Electric drum pad set](https://raw.githubusercontent.com/tchidley/drum-machine/main/danny-carey-drum-set.png)

## ✨ Features

- **13 synthesized drum voices** — kick, snare, clap, hats, crash, ride, toms, rim shot, cowbell, and metallic percussion
- **Tempo control** — adjust the tempo from 40 to 240 BPM
- **Time signatures** — choose 3/4, 4/4, 5/4, or 6/8
- **Preset grooves** — start with rock, funk, jazz, disco, Techno, Tink, Tok, Club, Hardcore, Jungle, or Toys
- **16/32/64-step sequencer** — build longer patterns and watch the playhead as the beat runs
- **Three engines** — acoustic and digital kits, plus a six-voice analog-style engine
- **Seven sample kits** — Techno, Tink, Tok, Club, Hardcore, Jungle, and Toys WAV packs, alongside the synthesized kits
- **50 groove presets** — load a starting pattern and customize it step by step
- **Saveable beats** — store the pattern, tempo, meter, engine, volume, and effect settings in your browser
- **Digital effects** — adjustable reverb, distortion, digital delay, and phaser
- **Web MIDI input and output** — connect compatible MIDI devices from a supported browser
- **Frequency readout** — see the beat rate in hertz and each drum's approximate frequency and wavelength
- **Volume control** — set the master playback level
- **Mobile friendly** — the pad grid adapts to phone and tablet screens

## 🎹 Controls

| Action | How |
|---|---|
| Preview a drum | Click or tap a kit pad |
| Build a pattern | Click a step in the sequencer grid |
| Start or stop playback | Use the Play beat button, or press Space when focus is outside a control |
| Change speed | Adjust the BPM slider or use the +/− buttons |
| Change time or groove | Use the time signature and groove menus |
| Change drum sound | Select a synthesized engine or sample kit |
| Change engine | Choose acoustic, digital, or six-voice analog |
| Change sample kit | Choose Techno, Tink, Tok, Club, Hardcore, Jungle, or Toys |
| Change sequence length | Select 16, 32, or 64 steps |
| Load a starting beat | Choose one of 50 preset grooves |
| Save or load a beat | Enter a name and select Save beat; saved beats stay in this browser |
| Shape the sound | Adjust the reverb, distortion, digital delay, or phaser controls |
| Connect MIDI | Select Connect MIDI, grant browser permission, then choose an output if available |
| Clear the pattern | Select Clear |
| Adjust volume | Use the volume slider |

## 🛠️ Built with

- HTML5
- CSS3
- Vanilla JavaScript
- Web Audio API

There are no framework or package dependencies and no build step. Sample WAVs are bundled under `samples/` and load on first use; no external sample service is contacted.

Web MIDI availability depends on the browser, permissions, and a connected MIDI interface; the app cannot provide a physical USB port or 2.5 mm/TRS MIDI jack. Use a compatible USB or TRS MIDI interface when connecting external hardware.

## 🚀 Run it locally

1. Clone this repository:
   ```bash
   git clone https://github.com/tchidley/drum-machine.git
   ```
2. From the repository directory, run `python3 -m http.server 8000 --bind 127.0.0.1`.
3. Open `http://127.0.0.1:8000` in a modern browser.
4. Click or tap a drum pad or press Play beat to enable audio. Browsers require a user gesture before audio can play.

The app uses `index.html`, `styles.css`, `app.js`, the logo in `assets/`, and sample WAVs in `samples/`.

## 💡 How it works

Synthesized voices use Web Audio API oscillators and noise buffers, shaped with gain envelopes and routed through optional effects. Sample kits are decoded locally on demand and share the same effects and sequencer. A lookahead scheduler keeps playback on time. Saved beats use browser local storage; MIDI uses Web MIDI when the browser supports it.

## 📄 License

The application code is MIT-licensed. The bundled WAVs were supplied from the [Dirt-Samples collection](https://github.com/tidalcycles/Dirt-Samples); their original licensing is separate, so check the source terms before reusing or redistributing those audio files.
