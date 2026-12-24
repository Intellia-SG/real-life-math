// src/utils/audio.js — Alice voice narration engine (static .mp3 -> ElevenLabs -> clean fallback) + Web Audio UI SFX
import { audioMap } from './audioMap.js';
import { VOICE_ID, VOICE_MODEL, VOICE_SETTINGS } from '../config/audio.config.js';

const BASE_URL = import.meta.env.BASE_URL || '/';

let _isMuted = false;
let _currentAudio = null;
let _audioQueue = [];
let _isPlayingQueue = false;
let _currentPlaybackSession = 0;

const _dynamicAudioCache = new Map();
let _audioCtx = null;

function getAudioContext() {
  if (!_audioCtx && typeof window !== 'undefined') {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) _audioCtx = new AC();
  }
  if (_audioCtx && _audioCtx.state === 'suspended') {
    _audioCtx.resume().catch(() => {});
  }
  return _audioCtx;
}

function tone(freq, dur, type = 'sine', vol = 0.14) {
  if (_isMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch {
    // ignore
  }
}

export function playClickSound() {
  if (_isMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // ignore
  }
}

export function playCorrectChime() {
  if (_isMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.12, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  } catch {
    // ignore
  }
}

export const sounds = {
  click:   playClickSound,
  correct: playCorrectChime,
  wrong:   () => tone(190, 0.22, 'sawtooth', 0.12),
  streak:  () => { tone(659, 0.1); setTimeout(() => tone(880, 0.18), 80); },
  badge:   () => { tone(523, 0.12); setTimeout(() => tone(659, 0.12), 100); setTimeout(() => tone(880, 0.2), 200); },
};

export function setMuted(muted) {
  _isMuted = Boolean(muted);
  if (_isMuted) {
    stopNarration();
  }
}

export function isMuted() {
  return _isMuted;
}

export function isAudioMuted() {
  return _isMuted;
}

export function stopAudio() {
  _currentPlaybackSession += 1;
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.onended = null;
    _currentAudio.onerror = null;
    _currentAudio.src = '';
    _currentAudio = null;
  }
  _audioQueue = [];
  _isPlayingQueue = false;
}

export const stopNarration = stopAudio;

function resolveStaticUrl(path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  const clean = path.replace(/^\//, '');
  return `${BASE_URL}${clean}`;
}

export async function getAudioUrl(segment) {
  const text = typeof segment === 'string' ? segment : segment?.text;
  const style = (typeof segment === 'object' && segment?.style) || 'statement';
  if (!text) return null;

  // 1. Pre-generated static Alice MP3 asset
  if (audioMap && audioMap[text]) {
    return resolveStaticUrl(audioMap[text]);
  }

  // 2. Cached dynamic ElevenLabs audio
  const cacheKey = `${style}::${text}`;
  if (_dynamicAudioCache.has(cacheKey)) {
    return _dynamicAudioCache.get(cacheKey);
  }

  // 3. On-demand ElevenLabs Alice TTS if API key is configured
  const apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) return null;

  try {
    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: VOICE_MODEL,
          voice_settings: settings,
        }),
      }
    );
    if (!res.ok) return null;
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    _dynamicAudioCache.set(cacheKey, blobUrl);
    return blobUrl;
  } catch {
    return null;
  }
}

export function narrate(segments, optsOrRestart = true) {
  if (_isMuted) return;
  const restart = typeof optsOrRestart === 'boolean' ? optsOrRestart : true;
  const shouldContinue = typeof optsOrRestart === 'object' ? optsOrRestart?.shouldContinue : undefined;

  if (restart) {
    stopAudio();
  }
  if (!segments) return;
  const queue = Array.isArray(segments) ? [...segments] : [segments];
  if (queue.length === 0) return;

  _audioQueue = queue;
  if (!_isPlayingQueue) {
    playNextInQueue(shouldContinue);
  }
}

async function playNextInQueue(shouldContinue) {
  if (_isMuted || _audioQueue.length === 0) {
    _isPlayingQueue = false;
    _currentAudio = null;
    return;
  }
  if (shouldContinue && !shouldContinue()) {
    _isPlayingQueue = false;
    return;
  }

  const sessionId = _currentPlaybackSession;
  _isPlayingQueue = true;

  const item = _audioQueue.shift();
  const text = typeof item === 'string' ? item : item?.text;
  if (!text) {
    playNextInQueue(shouldContinue);
    return;
  }

  const url = await getAudioUrl(item);

  if (sessionId !== _currentPlaybackSession || _isMuted) {
    _isPlayingQueue = false;
    return;
  }

  if (!url) {
    playNextInQueue(shouldContinue);
    return;
  }

  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.onended = null;
    _currentAudio.onerror = null;
    _currentAudio = null;
  }

  try {
    const audio = new Audio(url);
    _currentAudio = audio;
    audio.onended = () => {
      if (sessionId === _currentPlaybackSession) {
        _currentAudio = null;
        playNextInQueue(shouldContinue);
      }
    };
    audio.onerror = () => {
      if (sessionId === _currentPlaybackSession) {
        _currentAudio = null;
        playNextInQueue(shouldContinue);
      }
    };
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (sessionId === _currentPlaybackSession) {
          _currentAudio = null;
          _isPlayingQueue = false;
          _audioQueue = [];
        }
      });
    }
  } catch {
    if (sessionId === _currentPlaybackSession) {
      playNextInQueue(shouldContinue);
    }
  }
}

export function preloadNarration(segment) {
  return getAudioUrl(segment);
}
