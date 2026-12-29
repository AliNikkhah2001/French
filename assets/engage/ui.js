/** Engagement screens: home widgets, calendar, league, celebration. Strings go through t(). */
import { t } from '../i18n.js';
import { el } from '../v6/util.js';
import { monthGrid, parseDayKey } from './clock.js';
import { bootEngage, loadActivity, masteryCounts, setGoal, snapshot } from './index.js';
import { GOAL_CHOICES } from './goals.js';
import { burstConfetti, celebrateClassNames, countUp } from './celebrate.js';
import { dayCount, isFreezeDay } from './streak.js';

let pendingCelebration = null;
let celebrateWait = null;

function readStore(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}

export function ringSvg(pct, label) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const dash = Math.max(0, Math.min(100, pct)) / 100 * c;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 88 88');
  svg.setAttribute('class', 'engage-ring');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);
  svg.innerHTML = '<circle class="engage-ring-bg" cx="44" cy="44" r="' + r + '"></circle>'
    + '<circle class="engage-ring-fg" cx="44" cy="44" r="' + r + '" stroke-dasharray="' + dash + ' ' + c + '"></circle>';
  return svg;
}

function questLabel(id) {
  return t('engage.quest.' + id);
}

export function mountEngageHome(container, opts = {}) {
  if (!container) return;
  bootEngage();
  container.querySelector('#engage-home')?.remove();
  container.querySelector('#engage-risk')?.remove();
  const snap = snapshot();
  const srs = readStore('lpf-srs-v2', {});
  const deck = readStore('lpf-deck-v1', {});
  const mastery = masteryCounts(srs, deck);
  const risk = snap.atRisk ? el('aside', { class: 'engage-risk', id: 'engage-risk', role: 'status' },
    el('b', null, t('engage.riskTitle')),
    el('p', null, t('engage.riskBody', { n: snap.streak }))) : null;
  const ringLabel = t('engage.goalAria', { xp: snap.goal.xp, goal: snap.goal.goal });
  const ring = el('div', { class: 'engage-ring-wrap' }, ringSvg(snap.goal.pct, ringLabel),
    el('div', { class: 'engage-ring-label' }, el('b', { id: 'engage-xp-today' }, String(snap.goal.xp)), el('small', null, t('engage.goalOf', { n: snap.goal.goal }))));
  const homeRoot = container.querySelector('#lpf-home') || container;
  const goalCard = homeRoot.querySelector('#lpf-daily-goal');
  if (goalCard) {
    goalCard.replaceChildren(
      ring,
      el('div', { class: 'engage-hero-stats' },
        el('span', { class: 'lpf-kicker', text: t('path.goal') }),
        el('b', { id: 'engage-streak' }, t(snap.streak === 1 ? 'engage.streakOne' : 'engage.streakN', { n: snap.streak })),
        el('span', { class: 'lpf-muted', id: 'engage-level' }, t('engage.levelN', { n: snap.level.level, xp: snap.totalXp })),
        el('span', { class: 'lpf-muted', id: 'engage-gems' }, t('engage.gemsN', { n: snap.gems })),
        el('span', { class: 'lpf-muted', id: 'engage-freezes' }, t('engage.freezesN', { n: snap.freezes }))));
  }
  const home = el('section', { class: 'engage-home', id: 'engage-home', 'aria-label': t('engage.homeAria') },
    goalCard ? null : el('div', { class: 'engage-hero' }, ring,
      el('div', { class: 'engage-hero-stats' },
        el('p', { class: 'engage-streak', id: 'engage-streak' }, t(snap.streak === 1 ? 'engage.streakOne' : 'engage.streakN', { n: snap.streak })),
        el('p', { class: 'engage-level', id: 'engage-level' }, t('engage.levelN', { n: snap.level.level, xp: snap.totalXp })),
        el('p', { class: 'engage-gems', id: 'engage-gems' }, t('engage.gemsN', { n: snap.gems })),
        el('p', { class: 'engage-freezes', id: 'engage-freezes' }, t('engage.freezesN', { n: snap.freezes })))),
    el('p', { class: 'engage-mastery', id: 'engage-mastery' }, t('engage.mastery', { learned: mastery.learned, due: mastery.due })),
    mastery.due >= 10 ? el('button', { type: 'button', class: 'v6-btn primary', id: 'engage-review-cta', onClick: () => opts.openReview?.() }, t('engage.reviewCta', { n: mastery.due })) : null,
    el('div', { class: 'engage-quests', id: 'engage-quests' },
      el('span', { class: 'v6-kicker' }, t('engage.quests')),
      ...snap.quests.items.map(q => el('div', { class: 'engage-quest' + (q.done ? ' done' : ''), 'data-quest': q.id },
        el('span', null, questLabel(q.id)),
        el('b', null, q.done ? t('engage.questDone') : t('engage.questProg', { n: q.progress, total: q.target }))))),
    el('div', { class: 'engage-goal-pick', id: 'engage-goal-pick' },
      el('span', { class: 'v6-kicker' }, t('engage.goalPick')),
      el('div', { class: 'v6-segs' }, GOAL_CHOICES.map(n => el('button', {
        type: 'button', class: 'v6-seg' + (snap.state.goal === n ? ' on' : ''), 'data-goal': String(n),
        'aria-pressed': String(snap.state.goal === n),
        onClick: () => { setGoal(n); mountEngageHome(container, opts); }
      }, t('engage.goalChoice', { n }))))));
  if (risk) homeRoot.prepend(risk);
  if (goalCard) goalCard.after(home);
  else homeRoot.prepend(home);
}

export function mountEngageProgress(container) {
  if (!container) return;
  bootEngage();
  container.querySelector('#engage-calendar')?.remove();
  container.querySelector('#engage-week')?.remove();
  container.querySelector('#engage-league')?.remove();
  const snap = snapshot();
  const today = snap.today;
  const { y, m } = parseDayKey(today);
  const cells = monthGrid(y, m);
  const activity = loadActivity();
  const notices = new Set(snap.freezeNotices);
  const cal = el('section', { class: 'v6-card engage-calendar', id: 'engage-calendar' },
    el('span', { class: 'v6-kicker' }, t('engage.calendar')),
    el('h3', null, t('engage.month.' + m)),
    el('div', { class: 'engage-cal-weekdays' }, [1, 2, 3, 4, 5, 6, 7].map(d => el('span', null, t('engage.wd.' + d)))),
    el('div', { class: 'engage-cal-grid', id: 'engage-cal-grid' }, cells.map(key => {
      const rec = activity[key];
      const inMonth = parseDayKey(key).m === m;
      const freeze = isFreezeDay(rec);
      const active = dayCount(rec) > 0;
      const cls = 'engage-cal-day' + (inMonth ? '' : ' out') + (key === today ? ' today' : '') + (active ? ' on' : '') + (freeze ? ' freeze' : '');
      return el('div', { class: cls, 'data-day': key, title: freeze ? t('engage.freezeUsed') : '' },
        el('span', null, String(parseDayKey(key).d)),
        freeze ? el('small', null, t('engage.freezeMark')) : active ? el('small', { 'aria-hidden': 'true' }, '●') : null);
    })),
    notices.size ? el('p', { class: 'engage-freeze-card', id: 'engage-freeze-card' }, t('engage.freezeCard', { n: notices.size })) : null,
    snap.streak && [7, 14, 30, 50, 100].includes(snap.streak) ? el('p', { class: 'engage-milestone', id: 'engage-milestone' }, t('engage.milestone', { n: snap.streak })) : null);
  const maxXp = Math.max(1, ...snap.week.map(d => d.xp));
  const week = el('section', { class: 'v6-card engage-week', id: 'engage-week' },
    el('span', { class: 'v6-kicker' }, t('engage.weekChart')),
    el('div', { class: 'engage-bars', role: 'img', 'aria-label': t('engage.weekAria') }, snap.week.map((d, i) =>
      el('div', { class: 'engage-bar' },
        el('span', { class: 'engage-bar-fill', style: 'height:' + Math.round(100 * d.xp / maxXp) + '%' }),
        el('small', null, t('engage.wd.' + (i + 1))),
        el('b', null, String(d.xp))))));
  const league = el('section', { class: 'v6-card engage-league', id: 'engage-league' },
    el('span', { class: 'v6-kicker' }, t('engage.league')),
    el('p', { class: 'v6-sub' }, t('engage.leagueHelp')),
    el('ol', { class: 'engage-league-list' }, snap.league.table.map((row, i) =>
      el('li', { class: row.ghost ? 'ghost' : 'you', 'data-league': row.id },
        el('b', null, String(i + 1)),
        el('span', null, row.ghost ? t('engage.ghostWeek', { n: 5 - Number(String(row.id).slice(2)) }) : t('engage.you')),
        el('span', null, t('engage.xpN', { n: row.xp }))))),
    el('p', { id: 'engage-league-rank' }, t('engage.leagueRank', { n: snap.league.rank })));
  const facts = container.querySelector('#progres-facts');
  if (facts) facts.after(cal, week, league);
  else container.append(cal, week, league);
}

export function queueCelebration(result) {
  pendingCelebration = result;
  scheduleCelebration();
}

function sessionOpen() {
  return Boolean(document.querySelector('#lpf-session, #lv-stepper'));
}

function scheduleCelebration() {
  if (!pendingCelebration || celebrateWait) return;
  celebrateWait = setInterval(() => {
    if (sessionOpen()) return;
    clearInterval(celebrateWait);
    celebrateWait = null;
    setTimeout(() => {
      if (!pendingCelebration) return;
      if (sessionOpen()) { scheduleCelebration(); return; }
      const result = pendingCelebration;
      pendingCelebration = null;
      showCelebration(result);
    }, 800);
  }, 150);
}

export function showCelebration(result) {
  if (!result || typeof document === 'undefined') return;
  document.getElementById('engage-celebrate')?.remove();
  const names = celebrateClassNames();
  const canvas = el('canvas', { class: 'engage-confetti', id: 'engage-confetti', 'aria-hidden': 'true' });
  const xpNode = el('b', { id: 'engage-cele-xp' }, '0');
  const sheet = el('div', {
    class: 'engage-celebrate' + names.motion + names.transparency,
    id: 'engage-celebrate',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'engage-cele-title'
  },
    canvas,
    el('div', { class: 'engage-cele-card' },
      el('div', { class: 'engage-flame', 'aria-hidden': 'true' }, '🔥'),
      el('h2', { id: 'engage-cele-title' }, t('engage.celeTitle')),
      el('p', { class: 'engage-cele-xp' }, xpNode, ' ', t('engage.xpWord')),
      el('div', { class: 'engage-ring-wrap' }, ringSvg(result.goal?.pct || 0, t('engage.goalAria', { xp: result.goal?.xp || 0, goal: result.goal?.goal || 20 })),
        el('div', { class: 'engage-ring-label' }, el('b', null, String(result.goal?.xp || 0)), el('small', null, t('engage.goalOf', { n: result.goal?.goal || 20 })))),
      el('p', { id: 'engage-cele-streak' }, t((result.streak || 0) === 1 ? 'engage.streakOne' : 'engage.streakN', { n: result.streak || 0 })),
      result.milestone ? el('p', { class: 'engage-milestone', id: 'engage-cele-mile' }, t('engage.milestone', { n: result.milestone })) : null,
      result.freezeEarned ? el('p', { id: 'engage-cele-freeze' }, t('engage.freezeEarned')) : null,
      result.questGems ? el('p', null, t(result.questGems === 1 ? 'engage.questRewardOne' : 'engage.questReward', { gems: result.questGems, xp: result.questXp })) : null,
      el('button', { type: 'button', class: 'v6-btn primary', id: 'engage-cele-close', onClick: closeCelebration }, t('engage.celeContinue'))));
  document.body.append(sheet);
  countUp(xpNode, 0, result.xp || 0, 800);
  burstConfetti(canvas);
  document.getElementById('engage-cele-close')?.focus();
}

export function closeCelebration() {
  document.getElementById('engage-celebrate')?.remove();
}

export function mountGoalSettings(host) {
  if (!host) return;
  const snap = snapshot();
  host.append(el('div', { class: 'v6-field', id: 'settings-engage-goal' },
    el('span', { class: 'v6-kicker' }, t('engage.goalPick')),
    el('div', { class: 'v6-segs' }, GOAL_CHOICES.map(n => el('button', {
      type: 'button', class: 'v6-seg' + (snap.state.goal === n ? ' on' : ''),
      onClick: () => { setGoal(n); }
    }, t('engage.goalChoice', { n })))),
    el('p', { class: 'v6-sub' }, t('engage.goalHelp'))));
}
