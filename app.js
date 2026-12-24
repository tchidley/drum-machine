const tracks = [
  { id: 'kick', name: 'Kick', icon: 'K', acousticHz: 60, electronicHz: 52 },
  { id: 'snare', name: 'Snare', icon: 'S', acousticHz: 185, electronicHz: 200 },
  { id: 'clap', name: 'Clap', icon: 'CL', acousticHz: 1200, electronicHz: 1600 },
  { id: 'closedHat', name: 'Closed hat', icon: 'H', acousticHz: 7200, electronicHz: 8500 },
  { id: 'openHat', name: 'Open hat', icon: 'O', acousticHz: 5600, electronicHz: 6800 },
  { id: 'crash', name: 'Crash', icon: 'C', acousticHz: 4200, electronicHz: 5200 },
  { id: 'highTom', name: 'High tom', icon: 'T1', acousticHz: 220, electronicHz: 260 },
  { id: 'midTom', name: 'Mid tom', icon: 'T2', acousticHz: 150, electronicHz: 180 },
  { id: 'floorTom', name: 'Floor tom', icon: 'T3', acousticHz: 90, electronicHz: 105 }
];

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
    openHat: [2, 6, 10, 14], midTom: [14], crash: [0]
  },
  disco: {
    kick: [0, 4, 8, 12], snare: [4, 12], clap: [4, 12], closedHat: [0, 2, 4, 6, 8, 10, 12, 14],
    openHat: [2, 6, 10, 14], crash: [0]
  }
};

const tempoSlider = document.querySelector('#tempoSlider');
const tempoOutput = document.querySelector('#tempoOutput');
const meterSelect = document.querySelector('#meterSelect');
const styleSelect = document.querySelector('#styleSelect');
const kitSelect = document.querySelector('#kitSelect');
const sequencer = document.querySelector('#sequencer');
const kitPads = document.querySelector('#kitPads');
const playButton = document.querySelector('#playButton');
const statusText = document.querySelector('#statusText');
const volumeSlider = document.querySelector('#volumeSlider');

let pattern = {};
let stepCount = 16;
let currentStep = 0;
let isPlaying = false;
let schedulerTimer;
let nextNoteTime = 0;
let audioContext;
let masterGain;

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

function patternForGroove() {
  const { steps } = getMeter();
  const source = grooves[styleSelect.value];
  return Object.fromEntries(tracks.map(track => {
    const positions = source[track.id] || [];
    const adapted = new Set(positions.map(position => Math.round(position * steps / 16) % steps));
    return [track.id, Array.from({ length: steps }, (_, index) => adapted.has(index))];
  }));
}

function renderSequencer() {
  const { steps } = getMeter();
  stepCount = steps;
  sequencer.style.setProperty('--step-count', stepCount);
  document.querySelector('#barCount').textContent = `${stepCount} STEPS`;

  const header = document.createElement('div');
  header.className = 'step-header';
  const trackHeading = document.createElement('span');
  trackHeading.className = 'track-heading';
  trackHeading.textContent = 'INSTRUMENT';
  header.append(trackHeading);
  for (let index = 0; index < stepCount; index += 1) {
    const number = document.createElement('span');
    number.className = `step-number${index % getMeter().subdivisions === 0 ? ' bar-line' : ''}`;
    number.textContent = index % getMeter().subdivisions === 0 ? String(index / getMeter().subdivisions + 1) : '·';
    header.append(number);
  }

  const grid = document.createDocumentFragment();
  grid.append(header);
  for (const track of tracks) {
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
  renderKitPads();
}

function renderKitPads() {
  const pads = document.createDocumentFragment();
  for (const track of tracks) {
    const pad = document.createElement('button');
    const count = pattern[track.id].filter(Boolean).length;
    pad.type = 'button';
    pad.className = `kit-pad kit-pad-${track.id}${count ? ' has-pattern' : ''}`;
    pad.dataset.track = track.id;
    pad.setAttribute('aria-label', `Play ${track.name}${count ? `, ${count} pattern ${count === 1 ? 'hit' : 'hits'} per bar` : ''}`);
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
  document.querySelector('#kitStage').classList.toggle('is-electronic', kitSelect.value === 'electronic');
}

function toggleStep(trackId, index, button) {
  pattern[trackId][index] = !pattern[trackId][index];
  button.classList.toggle('is-active', pattern[trackId][index]);
  button.setAttribute('aria-pressed', String(pattern[trackId][index]));
  renderKitPads();
  if (pattern[trackId][index]) {
    const track = tracks.find(item => item.id === trackId);
    previewTrack(track);
  }
}

function showSoundFrequency(track) {
  const isElectronic = kitSelect.value === 'electronic';
  const frequency = isElectronic ? track.electronicHz : track.acousticHz;
  const wavelength = (343 / frequency).toFixed(2);
  document.querySelector('#soundFrequency').textContent =
    `${track.name} · approx. ${frequency.toLocaleString()} Hz · ${wavelength} m wavelength in air`;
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
  }
  if (audioContext.state === 'suspended') await audioContext.resume();
  return true;
}

function envelope(gain, time, peak, duration, decay = 0.01) {
  gain.gain.cancelScheduledValues(time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), time + decay);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
}

function makeNoise(time, duration, filterType, filterFrequency, peak) {
  const sampleCount = Math.ceil(audioContext.sampleRate * duration);
  const buffer = audioContext.createBuffer(1, sampleCount, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }
  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  const filter = audioContext.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(filterFrequency, time);
  const gain = audioContext.createGain();
  envelope(gain, time, peak, duration, 0.002);
  source.connect(filter).connect(gain).connect(masterGain);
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
  oscillator.connect(gain).connect(masterGain);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

function playSound(track, time) {
  if (!audioContext || !masterGain || audioContext.state !== 'running') return;
  const electronic = kitSelect.value === 'electronic';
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
      makeNoise(time, electronic ? 0.62 : 0.85, 'highpass', electronic ? 4700 : 3600, 0.24);
      break;
    default:
      break;
  }
}

async function previewTrack(track) {
  if (!await ensureAudio()) return;
  playSound(track, audioContext.currentTime);
  showSoundFrequency(track);
}

function stepDuration() {
  const { denominator, subdivisions } = getMeter();
  return 60 / Number(tempoSlider.value) * 4 / denominator / subdivisions;
}

function scheduleStep(step, time) {
  for (const track of tracks) {
    if (pattern[track.id][step]) playSound(track, time);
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
  const restart = isPlaying;
  if (restart) stopPlayback();
  pattern = patternForGroove();
  renderSequencer();
  updateFrequency();
  if (restart) startPlayback();
});

styleSelect.addEventListener('change', () => {
  pattern = patternForGroove();
  renderSequencer();
  document.querySelector('#announcer').textContent = `${styleSelect.selectedOptions[0].text} pattern loaded.`;
});

kitSelect.addEventListener('change', () => {
  document.querySelector('#kitHint').textContent = kitSelect.value === 'electronic'
    ? 'Punchy, synthesized drum tones' : 'Warm, natural drum tones';
  document.querySelector('#kitStage').classList.toggle('is-electronic', kitSelect.value === 'electronic');
  const track = tracks.find(item => document.querySelector('#soundFrequency').textContent.startsWith(item.name));
  if (track) showSoundFrequency(track);
});

playButton.addEventListener('click', () => {
  if (isPlaying) stopPlayback();
  else startPlayback();
});

document.querySelector('#clearButton').addEventListener('click', () => {
  pattern = Object.fromEntries(tracks.map(track => [track.id, Array(stepCount).fill(false)]));
  renderSequencer();
  document.querySelector('#announcer').textContent = 'Pattern cleared.';
});

volumeSlider.addEventListener('input', () => {
  const value = Number(volumeSlider.value);
  document.querySelector('#volumeOutput').textContent = `${value}%`;
  if (masterGain && audioContext) masterGain.gain.setTargetAtTime(value / 100, audioContext.currentTime, 0.015);
});

document.addEventListener('keydown', event => {
  if (event.code === 'Space' && !['INPUT', 'SELECT', 'BUTTON'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    if (isPlaying) stopPlayback();
    else startPlayback();
  }
});

pattern = patternForGroove();
renderSequencer();
updateTempo();
