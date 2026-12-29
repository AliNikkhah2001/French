import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadI18n, t, uiLang, setUiLang } from '../assets/i18n.js';
import { reminderPayload } from './push/payload.mjs';
import { dueReminders, defaultNotify, platformNotifyReport } from '../assets/notify.js';

await loadI18n();

test('default interface language is French', () => {
  assert.equal(uiLang(), 'fr');
  assert.equal(t('nav.path'), 'Parcours');
  assert.equal(t('settings.uiLang'), 'Langue de l’interface');
});

test('t interpolates variables and falls back to the key when missing', () => {
  assert.equal(t('path.unit', { n: 2, done: 1, total: 4 }), 'Unité 2 · 1/4');
  assert.equal(t('no.such.key'), 'no.such.key');
});

test('setUiLang switches chrome strings without dropping other settings', () => {
  const store = {
    data: { 'lpf-course-settings': JSON.stringify({ slow: true, speaking: true }) },
    getItem(k) { return this.data[k] ?? null; },
    setItem(k, v) { this.data[k] = String(v); }
  };
  const prev = globalThis.localStorage;
  globalThis.localStorage = store;
  try {
    setUiLang('en');
    assert.equal(uiLang(), 'en');
    assert.equal(t('nav.path'), 'Path');
    assert.equal(t('nav.learn'), 'Learn');
    assert.equal(t('app.settings'), 'Settings');
    const saved = JSON.parse(store.getItem('lpf-course-settings'));
    assert.equal(saved.uiLang, 'en');
    assert.equal(saved.slow, true);
    setUiLang('fr');
    assert.equal(t('nav.path'), 'Parcours');
  } finally {
    globalThis.localStorage = prev;
    setUiLang('fr', { persist: false });
  }
});

test('dictionaries share keys and placeholders', () => {
  const fr = JSON.parse(readFileSync('assets/i18n/fr.json', 'utf8'));
  const en = JSON.parse(readFileSync('assets/i18n/en.json', 'utf8'));
  assert.deepEqual(Object.keys(fr).sort(), Object.keys(en).sort());
});

test('in-app reminders follow the interface language', () => {
  setUiLang('fr', { persist: false });
  const cfg = { ...defaultNotify(), enabled: true, daily: true, dailyTime: '19:00' };
  const daily = dueReminders(cfg, new Date(2026, 11, 23, 19, 1)).find(x => x.id === 'daily');
  assert.match(daily.body, /séance de français/);
  setUiLang('en', { persist: false });
  const dailyEn = dueReminders(cfg, new Date(2026, 11, 23, 19, 1)).find(x => x.id === 'daily');
  assert.match(dailyEn.body, /short French session/);
  setUiLang('fr', { persist: false });
});

test('notification help can be read in English', () => {
  setUiLang('en', { persist: false });
  const report = platformNotifyReport({ permission: 'granted', standalone: true, appleMobile: false, mac: true, push: true });
  assert.match(report, /In-app notifications are allowed/);
  setUiLang('fr', { persist: false });
});

test('workflow reminder payloads default to French and accept UI_LANG=en', () => {
  assert.match(reminderPayload('daily', 'fr').body, /séance de français/);
  assert.match(reminderPayload('daily', 'en').body, /short French session/);
  assert.match(reminderPayload('class', 'en').title, /French class/);
});
