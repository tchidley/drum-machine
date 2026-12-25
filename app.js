const tracks = [
  { id: 'kick', name: 'Kick', icon: 'K', acousticHz: 60, electronicHz: 52 },
  { id: 'snare', name: 'Snare', icon: 'S', acousticHz: 185, electronicHz: 200 },
  { id: 'clap', name: 'Clap', icon: 'CL', acousticHz: 1200, electronicHz: 1600 },
  { id: 'closedHat', name: 'Closed hat', icon: 'H', acousticHz: 7200, electronicHz: 8500 },
  { id: 'openHat', name: 'Open hat', icon: 'O', acousticHz: 5600, electronicHz: 6800 },
  { id: 'crash', name: 'Crash', icon: 'C', acousticHz: 4200, electronicHz: 5200 },
  { id: 'ride', name: 'Ride', icon: 'R', acousticHz: 6000, electronicHz: 7400 },
  { id: 'highTom', name: 'High tom', icon: 'T1', acousticHz: 220, electronicHz: 260 },
  { id: 'midTom', name: 'Mid tom', icon: 'T2', acousticHz: 150, electronicHz: 180 },
  { id: 'floorTom', name: 'Floor tom', icon: 'T3', acousticHz: 90, electronicHz: 105 },
  { id: 'rim', name: 'Rim shot', icon: 'RM', acousticHz: 1500, electronicHz: 1900 },
  { id: 'cowbell', name: 'Cowbell', icon: 'CB', acousticHz: 800, electronicHz: 680 },
  { id: 'metal', name: 'Metal', icon: 'MT', acousticHz: 3200, electronicHz: 2800 }
];

const sampleKits = {
  techno: [
    { id: 'techno1', name: 'Techno 1', icon: '01', sample: 'samples/techno/000_0.wav' },
    { id: 'techno2', name: 'Techno 2', icon: '02', sample: 'samples/techno/001_1.wav' },
    { id: 'techno3', name: 'Techno 3', icon: '03', sample: 'samples/techno/002_3.wav' },
    { id: 'techno4', name: 'Techno 4', icon: '04', sample: 'samples/techno/003_4.wav' },
    { id: 'techno5', name: 'Techno 5', icon: '05', sample: 'samples/techno/004_5.wav' },
    { id: 'techno6', name: 'Techno 6', icon: '06', sample: 'samples/techno/005_6.wav' },
    { id: 'techno7', name: 'Techno 7', icon: '07', sample: 'samples/techno/006_7.wav' }
  ],
  tink: [
    { id: 'tink1', name: 'Tink 1', icon: '01', sample: 'samples/tink/000_tink1.wav' },
    { id: 'tink2', name: 'Tink 2', icon: '02', sample: 'samples/tink/001_tink2.wav' },
    { id: 'tink3', name: 'Tink 3', icon: '03', sample: 'samples/tink/002_tink3.wav' },
    { id: 'tink4', name: 'Tink 4', icon: '04', sample: 'samples/tink/003_tink4.wav' },
    { id: 'tink5', name: 'Tink 5', icon: '05', sample: 'samples/tink/004_tink5.wav' }
  ],
  tok: [
    { id: 'tok1', name: 'Tok 1', icon: '01', sample: 'samples/tok/000_0.wav' },
    { id: 'tok2', name: 'Tok 2', icon: '02', sample: 'samples/tok/001_1.wav' },
    { id: 'tok3', name: 'Tok 3', icon: '03', sample: 'samples/tok/002_2.wav' },
    { id: 'tok4', name: 'Tok 4', icon: '04', sample: 'samples/tok/003_3.wav' }
  ],
  club: [
    { id: 'club1', name: 'Club 1', icon: '01', sample: 'samples/club/1.wav' },
    { id: 'club2', name: 'Club 2', icon: '02', sample: 'samples/club/2.wav' },
    { id: 'club3', name: 'Club 3', icon: '03', sample: 'samples/club/3.wav' },
    { id: 'club4', name: 'Club 4', icon: '04', sample: 'samples/club/4.wav' },
    { id: 'club5', name: 'Club 5', icon: '05', sample: 'samples/club/5.wav' }
  ],
  hardcore: [
    { id: 'hardcoreHat', name: 'Closed hat', icon: 'CH', sample: 'samples/hardcore/000_hcclosedhh.wav' },
    { id: 'hardcoreHit1', name: 'Hit 1', icon: 'H1', sample: 'samples/hardcore/001_hchit1.wav' },
    { id: 'hardcoreCrash', name: 'Crash', icon: 'C', sample: 'samples/hardcore/002_hccrash.wav' },
    { id: 'hardcoreHit2', name: 'Hit 2', icon: 'H2', sample: 'samples/hardcore/003_hchit2.wav' },
    { id: 'hardcoreKick1', name: 'Kick 1', icon: 'K1', sample: 'samples/hardcore/004_hckick1.wav' },
    { id: 'hardcoreKick2', name: 'Kick 2', icon: 'K2', sample: 'samples/hardcore/005_hckick2.wav' },
    { id: 'hardcoreOpenHat', name: 'Open hat', icon: 'OH', sample: 'samples/hardcore/006_hcopenhh.wav' },
    { id: 'hardcorePerc1', name: 'Percussion 1', icon: 'P1', sample: 'samples/hardcore/007_hcperc1.wav' },
    { id: 'hardcorePerc2', name: 'Percussion 2', icon: 'P2', sample: 'samples/hardcore/008_hcperc2.wav' },
    { id: 'hardcoreRide', name: 'Ride', icon: 'R', sample: 'samples/hardcore/009_hcride.wav' },
    { id: 'hardcoreSnare1', name: 'Snare 1', icon: 'S1', sample: 'samples/hardcore/010_hcsnare1.wav' },
    { id: 'hardcoreSnare2', name: 'Snare 2', icon: 'S2', sample: 'samples/hardcore/011_hcsnare2.wav' }
  ],
  jungle: [
    { id: 'jungleHat', name: 'Closed hat', icon: 'CH', sample: 'samples/jungle/jungle4closedhh.wav' },
    { id: 'jungleCrash', name: 'Crash', icon: 'C', sample: 'samples/jungle/jungle4crash.wav' },
    { id: 'jungleHit1', name: 'Hit 1', icon: 'H1', sample: 'samples/jungle/jungle4hit1.wav' },
    { id: 'jungleHit2', name: 'Hit 2', icon: 'H2', sample: 'samples/jungle/jungle4hit2.wav' },
    { id: 'jungleHit3', name: 'Hit 3', icon: 'H3', sample: 'samples/jungle/jungle4hit3.wav' },
    { id: 'jungleKick1', name: 'Kick 1', icon: 'K1', sample: 'samples/jungle/jungle4kick1.wav' },
    { id: 'jungleKick2', name: 'Kick 2', icon: 'K2', sample: 'samples/jungle/jungle4kick2.wav' },
    { id: 'jungleOpenHat', name: 'Open hat', icon: 'OH', sample: 'samples/jungle/jungle4openhh.wav' },
    { id: 'junglePerc1', name: 'Percussion 1', icon: 'P1', sample: 'samples/jungle/jungle4perc1.wav' },
    { id: 'junglePerc2', name: 'Percussion 2', icon: 'P2', sample: 'samples/jungle/jungle4perc2.wav' },
    { id: 'jungleRide', name: 'Ride', icon: 'R', sample: 'samples/jungle/jungle4ride.wav' },
    { id: 'jungleSnare1', name: 'Snare 1', icon: 'S1', sample: 'samples/jungle/jungle4snare1.wav' },
    { id: 'jungleSnare2', name: 'Snare 2', icon: 'S2', sample: 'samples/jungle/jungle4snare2.wav' }
  ],
  toys: [
    { id: 'toyClassical', name: 'Classical Music', icon: 'CM', sample: 'samples/toys/000_ClassicalMusic.wav' },
    { id: 'toyClassicalNotes', name: 'Music Notes', icon: 'MN', sample: 'samples/toys/001_ClassicalMusic-Notes.wav' },
    { id: 'toyClassicalWords', name: 'Music Words', icon: 'MW', sample: 'samples/toys/002_ClassicalMusic-Words.wav' },
    { id: 'toyColors', name: 'Colors', icon: 'C', sample: 'samples/toys/003_Colors.wav' },
    { id: 'toyColorsNotes', name: 'Color Notes', icon: 'CN', sample: 'samples/toys/004_Colors-Notes.wav' },
    { id: 'toyColorsWords', name: 'Color Words', icon: 'CW', sample: 'samples/toys/005_Colors-Words.wav' },
    { id: 'toyMedley', name: 'Musical Medley', icon: 'MM', sample: 'samples/toys/006_MusicalMedley.wav' },
    { id: 'toyMedleyNotes', name: 'Medley Notes', icon: 'MN', sample: 'samples/toys/007_MusicalMedley-Notes.wav' },
    { id: 'toyMedleyWords', name: 'Medley Words', icon: 'MW', sample: 'samples/toys/008_MusicalMedley-Words.wav' },
    { id: 'toyNumbers', name: 'Numbers', icon: 'N', sample: 'samples/toys/009_Numbers.wav' },
    { id: 'toyNumbersNotes', name: 'Number Notes', icon: 'NN', sample: 'samples/toys/010_Numbers-Notes.wav' },
    { id: 'toyNumbersWords', name: 'Number Words', icon: 'NW', sample: 'samples/toys/011_Numbers-Words.wav' },
    { id: 'toyNotes', name: 'Toy Notes', icon: 'TN', sample: 'samples/toys/012_ToyNotes.wav' }
  ]
};
const allTracks = [...tracks, ...Object.values(sampleKits).flat()];
const analogVoiceIds = new Set(['kick', 'snare', 'closedHat', 'openHat', 'highTom', 'floorTom']);
const grooves = {
  rock: {
    kick: [0, 8], snare: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
    openHat: [14], crash: [0]
  },
  funk: {
    kick: [0, 6, 10], snare: [4, 12, 14], clap: [12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
    openHat: [7, 15], highTom: [11]
  },
  jazz: {
    kick: [0, 10], snare: [4, 12], clap: [12], closedHat: [4, 12],
    openHat: [2, 6, 10, 14], midTom: [14], crash: [0], ride: [0, 2, 4, 6, 8, 10, 12, 14]
  },
  disco: {
    kick: [0, 4, 8, 12], snare: [4, 12], clap: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
    openHat: [2, 6, 10, 14], crash: [0]
  },
  techno: {
    techno1: [0, 4, 8, 12], techno2: [4, 12], techno3: [0, 2, 4, 6, 8, 10, 12, 14],
    techno4: [2, 6, 10, 14], techno5: [0, 8], techno6: [3, 7, 11, 15], techno7: [0, 4, 8, 12]
  },
  tink: {
    tink1: [0, 8], tink2: [4, 12], tink3: [0, 4, 8, 12], tink4: [2, 6, 10, 14], tink5: [0, 6, 12]
  },
  tok: {
    tok1: [0, 4, 8, 12], tok2: [4, 12], tok3: [2, 6, 10, 14], tok4: [0, 3, 8, 11]
  },
  club: {
    club1: [0, 4, 8, 12], club2: [4, 12], club3: [0, 2, 4, 6, 8, 10, 12, 14],
    club4: [2, 6, 10, 14], club5: [0, 8]
  },
  hardcore: {
    hardcoreHat: [0, 2, 4, 6, 8, 10, 12, 14], hardcoreHit1: [4, 12], hardcoreCrash: [0],
    hardcoreHit2: [7, 15], hardcoreKick1: [0, 4, 8, 12], hardcoreKick2: [6, 14],
    hardcoreOpenHat: [2, 6, 10, 14], hardcorePerc1: [3, 11], hardcorePerc2: [7, 15],
    hardcoreRide: [0, 4, 8, 12], hardcoreSnare1: [4, 12], hardcoreSnare2: [14]
  },
  jungle: {
    jungleHat: [0, 2, 4, 6, 8, 10, 12, 14], jungleCrash: [0], jungleHit1: [3, 11],
    jungleHit2: [7, 15], jungleHit3: [5, 13], jungleKick1: [0, 8], jungleKick2: [6, 14],
    jungleOpenHat: [2, 6, 10, 14], junglePerc1: [3, 11], junglePerc2: [7, 15],
    jungleRide: [0, 4, 8, 12], jungleSnare1: [4, 12], jungleSnare2: [6, 14]
  },
  toys: {
    toyClassical: [0, 8], toyClassicalNotes: [4, 12], toyClassicalWords: [7, 15],
    toyColors: [0, 8], toyColorsNotes: [2, 10], toyColorsWords: [6, 14],
    toyMedley: [0, 4, 8, 12], toyMedleyNotes: [3, 11], toyMedleyWords: [5, 13],
    toyNumbers: [0, 8], toyNumbersNotes: [4, 12], toyNumbersWords: [2, 10], toyNotes: [0, 6, 12]
  }
};

const tempoSlider = document.querySelector('#tempoSlider');
const tempoOutput = document.querySelector('#tempoOutput');
const meterSelect = document.querySelector('#meterSelect');
const styleSelect = document.querySelector('#styleSelect');
const kitSelect = document.querySelector('#kitSelect');
const stepSelect = document.querySelector('#stepSelect');
const sequencer = document.querySelector('#sequencer');
const kitPads = document.querySelector('#kitPads');
const playButton = document.querySelector('#playButton');
const statusText = document.querySelector('#statusText');
const volumeSlider = document.querySelector('#volumeSlider');
const savedSelect = document.querySelector('#savedSelect');
const midiOutputSelect = document.querySelector('#midiOutputSelect');
const effectSliders = ['reverb', 'distortion', 'delay', 'phaser'];
const savedBeatsKey = 'pulse-saved-beats-v1';

let pattern = {};
let stepCount = Number(stepSelect.value);
let currentStep = 0;
let isPlaying = false;
let schedulerTimer;
let nextNoteTime = 0;
let audioContext;
let masterGain;
let dryGain;
let effects = {};
let midiAccess;
let activeMidiOutput;
const sampleBuffers = new Map();
const sampleLoadPromises = new Map();

function visibleTracks() {
  return sampleKits[kitSelect.value] ||
    (kitSelect.value === 'analog' ? tracks.filter(track => analogVoiceIds.has(track.id)) : tracks);
}

function getMeter() {
  const [numerator, denominator] = meterSelect.value.split('/').map(Number);
  const subdivisions = denominator === 8 ? 2 : 4;
  return { numerator, denominator, subdivisions, steps: numerator * subdivisions };
}

function updateFrequency() {
  const { denominator } = getMeter();
  const bpm = Number(tempoSlider.value);
  const frequency = bpm * denominator / 4 / 60;
  document.querySelector('#frequencyValue').textContent = frequency.toFixed(2);
  document.querySelector('#beatPeriod').textContent = `${(1 / frequency).toFixed(2)} s per beat`;
  document.querySelector('#beatUnitLabel').textContent = denominator === 4 ? 'quarter-note pulses' : 'eighth-note pulses';
}

function blankPattern(steps = stepCount) {
  return Object.fromEntries(allTracks.map(track => [track.id, Array(steps).fill(false)]));
}

function patternForPreset(presetIndex, steps = stepCount) {
  const grooveNames = Object.keys(grooves);
  const grooveName = grooveNames[presetIndex % grooveNames.length];
  const groove = grooves[grooveName];
  const variation = Math.floor(presetIndex / grooveNames.length);
  const result = blankPattern(steps);
  for (const track of allTracks) {
    const base = new Set(groove[track.id] || []);
    for (let index = 0; index < steps; index += 1) {
      const bar = Math.floor(index / 16);
      const local = index % 16;
      const shifted = (local + (variation % 4) * 2) % 16;
      let active = base.has(shifted);
      if (variation > 0 && track.id === 'closedHat' && shifted % 2 === variation % 2) active = true;
      if (variation > 1 && track.id === 'kick' && shifted === (variation * 2) % 16) active = true;
      if (variation > 2 && track.id === 'snare' && shifted === (variation * 2 + 4) % 16) active = true;
      if (variation > 3 && track.id === 'ride' && shifted % 4 === variation % 4) active = true;
      if (bar > 0 && variation % 3 === 2 && track.id === 'clap' && shifted === (bar * 4 + variation) % 16) active = !active;
      result[track.id][index] = active;
    }
  }
  return result;
}

function patternForGroove() {
  const source = grooves[styleSelect.value];
  const result = blankPattern(stepCount);
  for (const track of allTracks) {
    const positions = new Set(source[track.id] || []);
    for (let index = 0; index < stepCount; index += 1) {
      result[track.id][index] = positions.has(index % 16);
    }
  }
  return result;
}

function renderSequencer() {
  stepCount = Number(stepSelect.value);
  sequencer.style.setProperty('--step-count', stepCount);
  document.querySelector('#barCount').textContent = `${stepCount} STEPS`;
  const { subdivisions } = getMeter();
  const header = document.createElement('div');
  header.className = 'step-header';
  const trackHeading = document.createElement('span');
  trackHeading.className = 'track-heading';
  trackHeading.textContent = 'INSTRUMENT';
  header.append(trackHeading);
  for (let index = 0; index < stepCount; index += 1) {
    const number = document.createElement('span');
    number.className = `step-number${index % subdivisions === 0 ? ' bar-line' : ''}`;
    number.textContent = index % subdivisions === 0 ? String(index / subdivisions + 1) : '·';
    header.append(number);
  }

  const grid = document.createDocumentFragment();
  grid.append(header);
  for (const track of visibleTracks()) {
    const row = document.createElement('div');
    row.className = 'track-row';
    row.dataset.track = track.id;
    const label = document.createElement('div');
    label.className = 'track-label';
    const icon = document.createElement('span');
    icon.className = 'track-icon';
    icon.textContent = track.icon;
    const name = document.createElement('span');
    name.className = 'track-name';
    name.textContent = track.name;
    label.append(icon, name);
    label.title = `${track.name} · preview`;
    label.setAttribute('role', 'button');
    label.tabIndex = 0;
    label.setAttribute('aria-label', `Preview ${track.name}`);
    label.addEventListener('click', () => previewTrack(track));
    label.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        previewTrack(track);
      }
    });
    row.append(label);
    for (let index = 0; index < stepCount; index += 1) {
      const button = document.createElement('button');
      const active = pattern[track.id]?.[index] ?? false;
      button.type = 'button';
      button.className = `step-button${active ? ' is-active' : ''}`;
      button.dataset.track = track.id;
      button.dataset.step = index;
      button.setAttribute('aria-label', `${track.name}, step ${index + 1}`);
      button.setAttribute('aria-pressed', String(active));
      button.addEventListener('click', () => toggleStep(track.id, index, button));
      row.append(button);
    }
    grid.append(row);
  }
  sequencer.replaceChildren(grid);
  const sampleKit = sampleKits[kitSelect.value];
  document.querySelector('#voiceCount').textContent = sampleKit
    ? `${sampleKit.length} ${kitSelect.value.toUpperCase()} SAMPLES · CLICK TO PLAY`
    : kitSelect.value === 'analog' ? '6 ANALOG VOICES · CLICK TO PLAY' : `${tracks.length} DRUM SOUNDS · CLICK TO PLAY`;
  renderKitPads();
}

function renderKitPads() {
  const pads = document.createDocumentFragment();
  for (const track of visibleTracks()) {
    const pad = document.createElement('button');
    const count = (pattern[track.id] || []).filter(Boolean).length;
    pad.type = 'button';
    pad.className = `kit-pad kit-pad-${track.id}${count ? ' has-pattern' : ''}`;
    pad.dataset.track = track.id;
    pad.setAttribute('aria-label', `Play ${track.name}${count ? `, ${count} pattern ${count === 1 ? 'hit' : 'hits'} per sequence` : ''}`);
    pad.title = `Play ${track.name}`;

    const surface = document.createElement('span');
    surface.className = 'pad-surface';
    const icon = document.createElement('span');
    icon.className = 'pad-icon';
    icon.textContent = track.icon;
    const label = document.createElement('span');
    label.className = 'pad-name';
    label.textContent = track.name;
    const hits = document.createElement('span');
    hits.className = 'pad-hits';
    hits.textContent = count ? `${count} HITS` : 'TAP TO PLAY';
    surface.append(icon, label, hits);
    pad.append(surface);
    pad.addEventListener('click', () => {
      pad.classList.remove('is-hit');
      void pad.offsetWidth;
      pad.classList.add('is-hit');
      window.setTimeout(() => pad.classList.remove('is-hit'), 180);
      previewTrack(track);
    });
    pads.append(pad);
  }
  kitPads.replaceChildren(pads);
  document.querySelector('#kitStage').classList.toggle('is-electronic', kitSelect.value !== 'acoustic');
  document.querySelector('#kitStage').classList.toggle('is-analog', kitSelect.value === 'analog');
  document.querySelector('#kitStage').classList.toggle('is-sample-kit', Boolean(sampleKits[kitSelect.value]));
}

function toggleStep(trackId, index, button) {
  pattern[trackId][index] = !pattern[trackId][index];
  button.classList.toggle('is-active', pattern[trackId][index]);
  button.setAttribute('aria-pressed', String(pattern[trackId][index]));
  renderKitPads();
  if (pattern[trackId][index]) previewTrack(allTracks.find(item => item.id === trackId));
}

function showSoundFrequency(track) {
  if (track.sample) {
    document.querySelector('#soundFrequency').textContent = `${track.name} · local WAV sample`;
    return;
  }
  const isElectronic = kitSelect.value !== 'acoustic';
  const frequency = isElectronic ? track.electronicHz : track.acousticHz;
  const wavelength = (343 / frequency).toFixed(2);
  document.querySelector('#soundFrequency').textContent =
    `${track.name} · approx. ${frequency.toLocaleString()} Hz · ${wavelength} m wavelength in air`;
}

function distortionCurve(amount) {
  const samples = 2048;
  const curve = new Float32Array(samples);
  const drive = 1 + amount * 90;
  for (let index = 0; index < samples; index += 1) {
    const x = index * 2 / samples - 1;
    curve[index] = (1 + drive) * x / (1 + drive * Math.abs(x));
  }
  return curve;
}

function initEffects() {
  dryGain = audioContext.createGain();
  dryGain.connect(masterGain);
  const distortion = audioContext.createWaveShaper();
  distortion.oversample = '4x';
  const distortionWet = audioContext.createGain();
  distortion.connect(distortionWet).connect(masterGain);

  const delay = audioContext.createDelay(1);
  delay.delayTime.value = 0.28;
  const delayFeedback = audioContext.createGain();
  delayFeedback.gain.value = 0.28;
  const delayWet = audioContext.createGain();
  delay.connect(delayFeedback).connect(delay);
  delay.connect(delayWet).connect(masterGain);

  const phaser = audioContext.createBiquadFilter();
  phaser.type = 'allpass';
  phaser.frequency.value = 950;
  const phaserWet = audioContext.createGain();
  const lfo = audioContext.createOscillator();
  const lfoDepth = audioContext.createGain();
  lfo.frequency.value = 0.35;
  lfoDepth.gain.value = 700;
  lfo.connect(lfoDepth).connect(phaser.frequency);
  lfo.start();
  phaser.connect(phaserWet).connect(masterGain);

  const reverb = audioContext.createDelay(2.5);
  reverb.delayTime.value = 1.15;
  const reverbFeedback = audioContext.createGain();
  reverbFeedback.gain.value = 0.56;
  const reverbWet = audioContext.createGain();
  reverb.connect(reverbFeedback).connect(reverb);
  reverb.connect(reverbWet).connect(masterGain);

  effects = { distortion, distortionWet, delay, delayWet, phaser, phaserWet, reverb, reverbWet };
  for (const slider of effectSliders) updateEffect(slider);
}

async function ensureAudio() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      statusText.textContent = 'AUDIO NOT SUPPORTED';
      return false;
    }
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = Number(volumeSlider.value) / 100;
    masterGain.connect(audioContext.destination);
    initEffects();
  }
  if (audioContext.state === 'suspended') await audioContext.resume();
  return true;
}

async function ensureSampleKitLoaded(kitName) {
  if (!audioContext) {
    statusText.textContent = 'TAP A PAD TO START AUDIO';
    return false;
  }
  if (sampleLoadPromises.has(kitName)) return sampleLoadPromises.get(kitName);
  const tracksToLoad = sampleKits[kitName];
  const loading = Promise.all(tracksToLoad.map(async track => {
    const response = await fetch(track.sample);
    if (!response.ok) throw new Error(`Could not load ${track.sample}: HTTP ${response.status}`);
    const decoded = await audioContext.decodeAudioData(await response.arrayBuffer());
    return [track.id, decoded];
  })).then(decodedSamples => {
    for (const [trackId, buffer] of decodedSamples) sampleBuffers.set(trackId, buffer);
    return true;
  }).catch(error => {
    for (const track of tracksToLoad) sampleBuffers.delete(track.id);
    console.error(`Could not load the ${kitName} sample kit.`, error);
    statusText.textContent = 'SAMPLE LOAD FAILED';
    document.querySelector('#announcer').textContent =
      `The ${kitName} samples could not be loaded. Run the app from a local web server and check that its sample files are present.`;
    return false;
  });
  sampleLoadPromises.set(kitName, loading);
  const loaded = await loading;
  if (!loaded) sampleLoadPromises.delete(kitName);
  return loaded;
}

function envelope(gain, time, peak, duration, decay = 0.01) {
  gain.gain.cancelScheduledValues(time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), time + decay);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
}

function connectVoice(node) {
  node.connect(dryGain);
  if (effects.distortion) node.connect(effects.distortion);
  if (effects.delay) node.connect(effects.delay);
  if (effects.phaser) node.connect(effects.phaser);
  if (effects.reverb) node.connect(effects.reverb);
}

function makeNoise(time, duration, filterType, filterFrequency, peak, decay = 0.002) {
  const sampleCount = Math.ceil(audioContext.sampleRate * duration);
  const buffer = audioContext.createBuffer(1, sampleCount, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index += 1) data[index] = Math.random() * 2 - 1;
  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  const filter = audioContext.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(filterFrequency, time);
  const gain = audioContext.createGain();
  envelope(gain, time, peak, duration, decay);
  source.connect(filter).connect(gain);
  connectVoice(gain);
  source.start(time);
  source.stop(time + duration);
}

function makeTone(time, startFrequency, endFrequency, duration, wave = 'sine', peak = 0.65) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(startFrequency, time);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), time + duration);
  envelope(gain, time, peak, duration, 0.003);
  oscillator.connect(gain);
  connectVoice(gain);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

function playSound(track, time) {
  if (!audioContext || !masterGain || audioContext.state !== 'running') return;
  if (track.sample) {
    const buffer = sampleBuffers.get(track.id);
    if (!buffer) return;
    const source = audioContext.createBufferSource();
    const gain = audioContext.createGain();
    source.buffer = buffer;
    gain.gain.value = 0.82;
    source.connect(gain);
    connectVoice(gain);
    source.start(time);
    return;
  }
  const electronic = kitSelect.value !== 'acoustic';
  switch (track.id) {
    case 'kick':
      makeTone(time, electronic ? 150 : 135, electronic ? 42 : 48, electronic ? 0.34 : 0.4, 'sine', 0.9);
      if (electronic) makeTone(time, 900, 90, 0.025, 'sine', 0.32);
      break;
    case 'snare':
      makeNoise(time, 0.22, 'highpass', electronic ? 1200 : 850, electronic ? 0.42 : 0.48);
      makeTone(time, electronic ? 210 : 190, electronic ? 175 : 145, 0.12, electronic ? 'triangle' : 'sine', 0.38);
      break;
    case 'clap':
      makeNoise(time, 0.025, 'highpass', electronic ? 1700 : 1300, 0.34);
      makeNoise(time + 0.035, 0.035, 'highpass', electronic ? 1700 : 1300, 0.3);
      makeNoise(time + 0.075, 0.075, 'highpass', electronic ? 1500 : 1100, 0.24);
      break;
    case 'closedHat':
      makeNoise(time, 0.055, 'highpass', electronic ? 6500 : 7200, 0.22);
      break;
    case 'openHat':
      makeNoise(time, electronic ? 0.38 : 0.28, 'highpass', electronic ? 5000 : 4400, 0.2);
      break;
    case 'highTom':
    case 'midTom':
    case 'floorTom': {
      const frequencies = electronic ? { highTom: 260, midTom: 180, floorTom: 105 } :
        { highTom: 220, midTom: 150, floorTom: 90 };
      const start = frequencies[track.id];
      makeTone(time, start * 1.45, start * 0.72, 0.23, electronic ? 'triangle' : 'sine', 0.58);
      break;
    }
    case 'crash':
      makeNoise(time, electronic ? 1.8 : 2.2, 'highpass', electronic ? 5200 : 4200, 0.36, 0.006);
      [4300, 5710, 6840, 8170, 9320].forEach((frequency, index) =>
        makeTone(time, frequency, frequency * 0.985, 1.35 + index * 0.08, 'sine', 0.055));
      break;
    case 'ride':
      makeNoise(time, 0.95, 'highpass', electronic ? 6200 : 5200, 0.19, 0.003);
      [3500, 5100, 6800].forEach((frequency, index) =>
        makeTone(time, frequency, frequency * 0.995, 0.48 + index * 0.08, 'sine', 0.035));
      break;
    case 'rim':
      makeTone(time, electronic ? 1900 : 1500, electronic ? 1350 : 900, 0.055, 'triangle', 0.42);
      makeNoise(time, 0.018, 'bandpass', electronic ? 2200 : 1800, 0.2);
      break;
    case 'cowbell':
      makeTone(time, electronic ? 680 : 800, electronic ? 660 : 780, 0.34, 'square', 0.18);
      makeTone(time, electronic ? 930 : 1100, electronic ? 910 : 1070, 0.34, 'square', 0.12);
      break;
    case 'metal':
      makeNoise(time, 0.65, 'bandpass', electronic ? 3300 : 2800, 0.3, 0.004);
      [1100, 1760, 2490, 3920].forEach((frequency, index) =>
        makeTone(time, frequency, frequency * 0.97, 0.5 + index * 0.06, 'square', 0.035));
      break;
    default:
      break;
  }
}

function sendMidi(track, time = 0) {
  if (!activeMidiOutput) return;
  const note = 36 + allTracks.findIndex(item => item.id === track.id);
  const timestamp = performance.now() + Math.max(0, time - (audioContext?.currentTime || 0)) * 1000;
  activeMidiOutput.send([0x99, note, 100], timestamp);
  activeMidiOutput.send([0x89, note, 0], timestamp + 100);
}

async function previewTrack(track) {
  if (!await ensureAudio()) return;
  if (track.sample && !await ensureSampleKitLoaded(kitSelect.value)) return;
  playSound(track, audioContext.currentTime);
  sendMidi(track);
  showSoundFrequency(track);
}

function stepDuration() {
  const { denominator, subdivisions } = getMeter();
  return 60 / Number(tempoSlider.value) * 4 / denominator / subdivisions;
}

function scheduleStep(step, time) {
  for (const track of visibleTracks()) {
    if (pattern[track.id][step]) {
      playSound(track, time);
      sendMidi(track, time);
    }
  }
  const delay = Math.max(0, (time - audioContext.currentTime) * 1000);
  window.setTimeout(() => {
    if (!isPlaying) return;
    document.querySelectorAll('.step-button.is-playing').forEach(button => button.classList.remove('is-playing'));
    document.querySelectorAll('.track-row.is-current').forEach(row => row.classList.remove('is-current'));
    document.querySelectorAll('.kit-pad.is-playing').forEach(pad => pad.classList.remove('is-playing'));
    document.querySelectorAll(`.step-button[data-step="${step}"]`).forEach(button => button.classList.add('is-playing'));
    document.querySelectorAll('.track-row').forEach(row => {
      const active = pattern[row.dataset.track][step];
      if (active) {
        row.classList.add('is-current');
        document.querySelector(`.kit-pad[data-track="${row.dataset.track}"]`)?.classList.add('is-playing');
      }
    });
  }, delay);
}

function scheduler() {
  while (nextNoteTime < audioContext.currentTime + 0.12) {
    scheduleStep(currentStep, nextNoteTime);
    nextNoteTime += stepDuration();
    currentStep = (currentStep + 1) % stepCount;
  }
}

function stopPlayback() {
  isPlaying = false;
  window.clearInterval(schedulerTimer);
  playButton.setAttribute('aria-label', 'Play drum pattern');
  document.querySelector('#playSymbol').textContent = '▶';
  document.querySelector('#playLabel').textContent = 'Play beat';
  statusText.textContent = 'READY TO PLAY';
  document.querySelectorAll('.step-button.is-playing').forEach(button => button.classList.remove('is-playing'));
  document.querySelectorAll('.track-row.is-current').forEach(row => row.classList.remove('is-current'));
  document.querySelectorAll('.kit-pad.is-playing').forEach(pad => pad.classList.remove('is-playing'));
}

async function startPlayback() {
  if (!await ensureAudio()) return;
  if (sampleKits[kitSelect.value] && !await ensureSampleKitLoaded(kitSelect.value)) return;
  isPlaying = true;
  currentStep = 0;
  nextNoteTime = audioContext.currentTime + 0.05;
  playButton.setAttribute('aria-label', 'Stop drum pattern');
  document.querySelector('#playSymbol').textContent = '■';
  document.querySelector('#playLabel').textContent = 'Stop beat';
  statusText.textContent = 'BEAT IN MOTION';
  scheduler();
  schedulerTimer = window.setInterval(scheduler, 25);
}

function updateTempo() {
  tempoOutput.value = tempoSlider.value;
  tempoOutput.textContent = tempoSlider.value;
  updateFrequency();
}

function updateEffect(name) {
  const slider = document.querySelector(`#${name}Slider`);
  const amount = Number(slider.value) / 100;
  document.querySelector(`#${name}Output`).textContent = `${slider.value}%`;
  if (!audioContext || !effects[name === 'distortion' ? 'distortionWet' : `${name}Wet`]) return;
  const wet = effects[name === 'distortion' ? 'distortionWet' : `${name}Wet`];
  wet.gain.setTargetAtTime(amount * (name === 'reverb' ? 0.34 : name === 'delay' ? 0.45 : 0.7), audioContext.currentTime, 0.02);
  if (name === 'distortion') effects.distortion.curve = distortionCurve(amount);
}

function populatePresets() {
  const grooveNames = Object.keys(grooves);
  const options = Array.from({ length: 50 }, (_, index) => {
    const option = document.createElement('option');
    const grooveName = grooveNames[index % grooveNames.length];
    option.value = String(index);
    option.textContent = `Preset ${String(index + 1).padStart(2, '0')} · ${grooveName}`;
    return option;
  });
  document.querySelector('#presetSelect').replaceChildren(...options);
}

function readSavedBeats() {
  try {
    const stored = JSON.parse(localStorage.getItem(savedBeatsKey) || '[]');
    return Array.isArray(stored) ? stored.filter(beat => beat && typeof beat.name === 'string' && beat.settings && beat.pattern) : [];
  } catch (error) {
    console.error('Could not read saved beats from local storage.', error);
    document.querySelector('#announcer').textContent = 'Saved beats could not be read from this browser.';
    return [];
  }
}

function refreshSavedBeats(selectedName = '') {
  const options = [new Option('Choose a saved beat', '')];
  for (const beat of readSavedBeats()) options.push(new Option(beat.name, beat.name));
  savedSelect.replaceChildren(...options);
  savedSelect.value = selectedName;
}

function saveBeat() {
  const name = document.querySelector('#beatName').value.trim();
  if (!name) {
    document.querySelector('#announcer').textContent = 'Enter a name before saving this beat.';
    document.querySelector('#beatName').focus();
    return;
  }
  const beat = {
    name,
    settings: {
      tempo: tempoSlider.value, meter: meterSelect.value, groove: styleSelect.value,
      kit: kitSelect.value, steps: stepCount, volume: volumeSlider.value,
      effects: Object.fromEntries(effectSliders.map(effect => [effect, document.querySelector(`#${effect}Slider`).value]))
    },
    pattern
  };
  const saved = readSavedBeats().filter(item => item.name !== name);
  saved.push(beat);
  try {
    localStorage.setItem(savedBeatsKey, JSON.stringify(saved));
    refreshSavedBeats(name);
    document.querySelector('#announcer').textContent = `Beat saved as ${name}.`;
  } catch (error) {
    console.error('Could not save beat to local storage.', error);
    document.querySelector('#announcer').textContent = 'This beat could not be saved. Check browser storage availability.';
  }
}

function loadSavedBeat(name) {
  const beat = readSavedBeats().find(item => item.name === name);
  if (!beat) return;
  const settings = beat.settings;
  tempoSlider.value = settings.tempo;
  meterSelect.value = settings.meter;
  styleSelect.value = settings.groove;
  kitSelect.value = settings.kit;
  updateKitHint();
  stepSelect.value = settings.steps;
  stepCount = Number(settings.steps);
  volumeSlider.value = settings.volume;
  updateTempo();
  document.querySelector('#volumeOutput').textContent = `${settings.volume}%`;
  if (masterGain && audioContext) masterGain.gain.setTargetAtTime(Number(settings.volume) / 100, audioContext.currentTime, 0.015);
  effectSliders.forEach(effect => {
    document.querySelector(`#${effect}Slider`).value = settings.effects?.[effect] || 0;
    updateEffect(effect);
  });
  pattern = blankPattern(stepCount);
  for (const track of allTracks) {
    const steps = beat.pattern[track.id];
    if (Array.isArray(steps)) pattern[track.id] = Array.from({ length: stepCount }, (_, index) => Boolean(steps[index]));
  }
  document.querySelector('#beatName').value = beat.name;
  renderSequencer();
  document.querySelector('#announcer').textContent = `${beat.name} loaded.`;
}

async function connectMidi() {
  if (!navigator.requestMIDIAccess) {
    document.querySelector('#midiStatus').textContent = 'Web MIDI is not supported in this browser. Try a supported desktop browser over HTTPS.';
    return;
  }
  try {
    midiAccess = await navigator.requestMIDIAccess();
    midiAccess.onstatechange = updateMidiDevices;
    for (const input of midiAccess.inputs.values()) input.onmidimessage = handleMidiMessage;
    updateMidiDevices();
  } catch (error) {
    console.error('MIDI access was not granted.', error);
    document.querySelector('#midiStatus').textContent = 'MIDI access was denied or unavailable. Check browser permissions and interface connection.';
  }
}

function updateMidiDevices() {
  if (!midiAccess) return;
  const inputs = [...midiAccess.inputs.values()];
  const outputs = [...midiAccess.outputs.values()];
  for (const input of inputs) input.onmidimessage = handleMidiMessage;
  midiOutputSelect.replaceChildren(new Option('MIDI out · off', ''));
  for (const output of outputs) midiOutputSelect.add(new Option(output.name || 'MIDI output', output.id));
  activeMidiOutput = midiAccess.outputs.get(midiOutputSelect.value) || null;
  document.querySelector('#midiStatus').textContent =
    `MIDI ready · ${inputs.length} input${inputs.length === 1 ? '' : 's'} · ${outputs.length} output${outputs.length === 1 ? '' : 's'} · note in/out enabled where connected.`;
}

function handleMidiMessage(event) {
  const [status, note, velocity] = event.data;
  const command = status & 0xf0;
  if (command !== 0x90 || velocity === 0) return;
  const track = note >= 36 ? allTracks[note - 36] : null;
  if (track && visibleTracks().includes(track)) previewTrack(track);
}

tempoSlider.addEventListener('input', updateTempo);
document.querySelector('#tempoDown').addEventListener('click', () => {
  tempoSlider.value = Math.max(Number(tempoSlider.min), Number(tempoSlider.value) - 1);
  updateTempo();
});
document.querySelector('#tempoUp').addEventListener('click', () => {
  tempoSlider.value = Math.min(Number(tempoSlider.max), Number(tempoSlider.value) + 1);
  updateTempo();
});

meterSelect.addEventListener('change', () => {
  if (isPlaying) stopPlayback();
  pattern = patternForGroove();
  renderSequencer();
  updateFrequency();
});

styleSelect.addEventListener('change', () => {
  if (sampleKits[styleSelect.value]) kitSelect.value = styleSelect.value;
  else if (sampleKits[kitSelect.value]) kitSelect.value = 'electronic';
  updateKitHint();
  pattern = patternForGroove();
  renderSequencer();
  document.querySelector('#announcer').textContent = `${styleSelect.selectedOptions[0].text} pattern loaded.`;
});

function updateKitHint() {
  document.querySelector('#kitHint').textContent = sampleKits[kitSelect.value]
    ? `${sampleKits[kitSelect.value].length} local WAV sample voices`
    : kitSelect.value === 'analog' ? 'Six analog-style synthesized voices'
      : kitSelect.value === 'electronic' ? 'Digital synthesis and metallic percussion' : 'Warm, natural drum tones';
}

kitSelect.addEventListener('change', () => {
  if (sampleKits[kitSelect.value]) styleSelect.value = kitSelect.value;
  else if (sampleKits[styleSelect.value]) styleSelect.value = 'rock';
  updateKitHint();
  pattern = patternForGroove();
  renderSequencer();
  const track = allTracks.find(item => document.querySelector('#soundFrequency').textContent.startsWith(item.name));
  if (track) showSoundFrequency(track);
});

stepSelect.addEventListener('change', () => {
  const previousCount = stepCount;
  const nextCount = Number(stepSelect.value);
  const nextPattern = blankPattern(nextCount);
  for (const track of allTracks) {
    for (let index = 0; index < nextCount; index += 1) nextPattern[track.id][index] = Boolean(pattern[track.id]?.[index % previousCount]);
  }
  pattern = nextPattern;
  renderSequencer();
});

document.querySelector('#presetSelect').addEventListener('change', event => {
  const grooveNames = Object.keys(grooves);
  const grooveName = grooveNames[Number(event.target.value) % grooveNames.length];
  styleSelect.value = grooveName;
  if (sampleKits[grooveName]) kitSelect.value = grooveName;
  else if (sampleKits[kitSelect.value]) kitSelect.value = 'electronic';
  updateKitHint();
  pattern = patternForPreset(Number(event.target.value));
  renderSequencer();
  document.querySelector('#announcer').textContent = `${event.target.selectedOptions[0].text} loaded.`;
});

document.querySelector('#saveButton').addEventListener('click', saveBeat);
savedSelect.addEventListener('change', event => loadSavedBeat(event.target.value));
document.querySelector('#midiButton').addEventListener('click', connectMidi);
midiOutputSelect.addEventListener('change', () => {
  activeMidiOutput = midiAccess?.outputs.get(midiOutputSelect.value) || null;
});

playButton.addEventListener('click', () => {
  if (isPlaying) stopPlayback();
  else startPlayback();
});

document.querySelector('#clearButton').addEventListener('click', () => {
  pattern = blankPattern(stepCount);
  renderSequencer();
  document.querySelector('#announcer').textContent = 'Pattern cleared.';
});

volumeSlider.addEventListener('input', () => {
  const value = Number(volumeSlider.value);
  document.querySelector('#volumeOutput').textContent = `${value}%`;
  if (masterGain && audioContext) masterGain.gain.setTargetAtTime(value / 100, audioContext.currentTime, 0.015);
});

for (const effect of effectSliders) {
  document.querySelector(`#${effect}Slider`).addEventListener('input', () => updateEffect(effect));
}

document.addEventListener('keydown', event => {
  if (event.code === 'Space' && !['INPUT', 'SELECT', 'BUTTON'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    if (isPlaying) stopPlayback();
    else startPlayback();
  }
});

populatePresets();
pattern = patternForGroove();
renderSequencer();
refreshSavedBeats();
updateTempo();
