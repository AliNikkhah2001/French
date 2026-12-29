/** One microphone tap = one recognition attempt. Works with the real API or a fake recogniser. */

const DEBUG_KEY = 'lpf-mic-debug-log';
let active = null;
const debugLines = [];

export function recognitionClass(root = globalThis) {
  return root.SpeechRecognition || root.webkitSpeechRecognition || null;
}

export function micDebugEnabled(root = globalThis) {
  try {
    const search = root.location?.search || '';
    if (new URLSearchParams(search).get('micdebug') === '1') return true;
    const raw = root.localStorage?.getItem('lpf-course-settings');
    const settings = raw ? JSON.parse(raw) : {};
    return Boolean(settings.micDebug);
  } catch { return false; }
}

export function micDebugLog() { return debugLines.slice(); }

export function logMicDebug(entry, root = globalThis) {
  const line = { t: Date.now(), ...entry };
  debugLines.push(line);
  if (debugLines.length > 80) debugLines.shift();
  try { root.localStorage?.setItem(DEBUG_KEY, JSON.stringify(debugLines.slice(-40))); } catch { /* ignore */ }
  if (micDebugEnabled(root) && typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function') {
    root.dispatchEvent(new root.CustomEvent('lpf-mic-debug', { detail: line }));
  }
  return line;
}

export function prepareMicEnvironment(root = globalThis) {
  try { root.speechSynthesis?.cancel(); } catch { /* ignore */ }
  try {
    root.document?.querySelectorAll?.('audio,video').forEach(node => { try { node.pause(); } catch { /* ignore */ } });
  } catch { /* ignore */ }
}

export function transcriptsFromEvent(event) {
  const heard = [];
  const results = event?.results;
  if (!results) return heard;
  for (let i = 0; i < results.length; i += 1) {
    const row = results[i];
    if (!row) continue;
    for (let j = 0; j < row.length; j += 1) {
      const text = row[j]?.transcript;
      if (text) heard.push(String(text));
    }
  }
  return heard;
}

export function combinedTranscript(event) {
  const results = event?.results;
  if (!results) return '';
  let text = '';
  for (let i = 0; i < results.length; i += 1) text += results[i]?.[0]?.transcript || '';
  return text.trim();
}

export function abortActiveSpeech() {
  if (!active) return;
  const current = active;
  active = null;
  current.finish({ status: 'aborted', heard: current.heard, alternatives: current.alternatives, error: 'aborted' });
}

/**
 * Start recognition. `start()` runs before this function returns, so a click handler keeps the user gesture.
 * Resolves once, on end / error / timeout / abort. Late events are ignored.
 */
export function startSpeechAttempt(opts = {}) {
  const root = opts.root || globalThis;
  const Rec = opts.Rec || recognitionClass(root);
  const timeoutMs = opts.timeoutMs ?? 8000;
  abortActiveSpeech();
  prepareMicEnvironment(root);

  const state = {
    id: (opts.id || 'a') + '-' + Date.now().toString(36),
    done: false,
    heard: '',
    alternatives: [],
    rec: null,
    timer: null,
    finish: null
  };

  const promise = new Promise(resolve => {
    state.finish = (result) => {
      if (state.done) return;
      state.done = true;
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      const rec = state.rec;
      state.rec = null;
      if (rec) {
        rec.onresult = null; rec.onerror = null; rec.onend = null;
        try { rec.abort(); } catch { try { rec.stop(); } catch { /* ignore */ } }
      }
      if (active === state) active = null;
      logMicDebug({ type: 'attempt-end', id: state.id, status: result.status, heard: result.heard, error: result.error || '' }, root);
      resolve(result);
    };
  });

  active = state;

  if (!Rec) {
    state.finish({ status: 'unsupported', heard: '', alternatives: [], error: 'unsupported' });
    return promise;
  }

  let rec;
  try { rec = new Rec(); } catch (error) {
    state.finish({ status: 'error', heard: '', alternatives: [], error: 'start-failed' });
    return promise;
  }
  state.rec = rec;
  rec.lang = opts.lang || 'fr-FR';
  rec.interimResults = true;
  rec.maxAlternatives = opts.maxAlternatives ?? 5;
  rec.continuous = false;

  const keep = (event) => {
    const combined = combinedTranscript(event);
    if (combined.length >= state.heard.length) state.heard = combined;
    transcriptsFromEvent(event).forEach(text => {
      if (!state.alternatives.includes(text)) state.alternatives.push(text);
    });
    if (state.heard && !state.alternatives.includes(state.heard)) state.alternatives.unshift(state.heard);
  };

  rec.onresult = (event) => {
    if (state.done || active !== state) return;
    keep(event);
    const finals = [];
    for (let i = event.resultIndex || 0; i < (event.results?.length || 0); i += 1) {
      finals.push({ i, isFinal: Boolean(event.results[i]?.isFinal), transcript: event.results[i]?.[0]?.transcript || '' });
    }
    logMicDebug({ type: 'result', id: state.id, resultIndex: event.resultIndex, results: finals, heard: state.heard, alternatives: state.alternatives.slice(0, 8) }, root);
    opts.onPartial?.(state.heard, state.alternatives.slice());
    const anyFinal = finals.some(row => row.isFinal);
    if (anyFinal) { try { rec.stop(); } catch { /* ignore */ } }
  };

  rec.onerror = (event) => {
    if (state.done || active !== state) return;
    const code = event?.error || 'error';
    logMicDebug({ type: 'error', id: state.id, error: code, message: event?.message || '' }, root);
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      state.finish({ status: 'denied', heard: '', alternatives: [], error: code });
      return;
    }
    if (code === 'aborted' && state.heard) return;
    if (state.heard && (code === 'no-speech' || code === 'aborted')) return;
    state.error = code;
  };

  rec.onend = () => {
    if (state.done || active !== state) return;
    logMicDebug({ type: 'end', id: state.id, heard: state.heard, error: state.error || '' }, root);
    if (state.heard) state.finish({ status: 'ok', heard: state.heard, alternatives: state.alternatives.slice(), error: state.error || '' });
    else if (state.error === 'not-allowed' || state.error === 'service-not-allowed') state.finish({ status: 'denied', heard: '', alternatives: [], error: state.error });
    else if (state.error) state.finish({ status: 'error', heard: '', alternatives: [], error: state.error });
    else state.finish({ status: 'empty', heard: '', alternatives: [], error: 'no-speech' });
  };

  state.timer = setTimeout(() => {
    if (state.done) return;
    logMicDebug({ type: 'timeout', id: state.id, heard: state.heard }, root);
    if (state.heard) state.finish({ status: 'ok', heard: state.heard, alternatives: state.alternatives.slice(), error: 'timeout' });
    else state.finish({ status: 'timeout', heard: '', alternatives: [], error: 'timeout' });
  }, timeoutMs);

  logMicDebug({ type: 'start', id: state.id }, root);
  try { rec.start(); } catch {
    state.finish({ status: 'error', heard: '', alternatives: [], error: 'start-failed' });
  }
  return promise;
}
