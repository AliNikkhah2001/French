/**
 * Le Petit Français — parcours, Unit 9 and later (guide v3 unit 11: daily routine).
 * Original sentences written for this app. The story follows Ali's own study guide (his class notes).
 * No textbook (Édito) text is copied: Édito appears only as a chapter reference.
 */

export const items9 = [];
function I(unit, id, fr, en, extra = {}) {
  const say = extra.say || String(fr).replace(/[«»“”"!?]/g, '').trim();
  const source = extra.source || 'guide-v3 §11';
  items9.push({ unit, id, fr, en, kind: 'phrase', ...extra, say, source });
  return id;
}
const N = (g, extra = {}) => ({ kind: 'noun', g, ...extra });

/* ============ UNIT 9 — Ma journée (guide §11) ============ */
const U9 = 'u9';
const SRC = 'guide-v3 §11';

I(U9, 'u9.reveiller', 'se réveiller', 'to wake up', { kind: 'verb', pic: '⏰', tags: ['pronominal'], source: SRC });
I(U9, 'u9.lever', 'se lever', 'to get up', { kind: 'verb', pic: '🛏️', tags: ['pronominal'], source: SRC });
I(U9, 'u9.doucher', 'se doucher', 'to have a shower', { kind: 'verb', pic: '🚿', tags: ['pronominal'], source: SRC });
I(U9, 'u9.habiller', "s'habiller", 'to get dressed', { kind: 'verb', pic: '👕', tags: ['pronominal'], source: SRC });
I(U9, 'u9.dents', 'se brosser les dents', "to brush one's teeth", { pic: '🪥', tags: ['pronominal'], source: SRC });
I(U9, 'u9.dejeuner', 'le déjeuner', 'lunch', N('m', { pic: '🥗', source: SRC }));
I(U9, 'u9.diner', 'le dîner', 'dinner (the meal)', N('m', { pic: '🍽️', source: SRC }));
I(U9, 'u9.coucher', 'se coucher', 'to go to bed', { kind: 'verb', pic: '🛌', tags: ['pronominal'], source: SRC });
I(U9, 'u9.rentrer', 'rentrer à la maison', 'to go back home', { pic: '🏠', source: SRC });
I(U9, 'u9.serie', 'une série', 'a TV series', N('f', { pic: '📺', source: SRC }));

I(U9, 'u9.meleve', 'Je me lève à sept heures.', 'I get up at seven.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.televes', 'Tu te lèves tôt ?', 'Do you get up early?', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.seleve', 'Il se lève à huit heures.', 'He gets up at eight.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.nouslevons', 'Nous nous levons à sept heures.', 'We get up at seven.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.vouslevez', 'Vous vous levez à quelle heure ?', 'What time do you get up? (polite)', { tags: ['pronominal', 'question-forms'], source: SRC });
I(U9, 'u9.ilslevent', 'Ils se lèvent tard.', 'They get up late.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.mhabille', "Je m'habille vite.", 'I get dressed quickly.', { tags: ['pronominal', 'elision'], source: SRC });
I(U9, 'u9.tedouches', 'Tu te douches le matin.', 'You shower in the morning.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.sereveille', 'Elle se réveille à six heures.', 'She wakes up at six.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.nouscouchons', 'Nous nous couchons tôt.', 'We go to bed early.', { tags: ['pronominal'], source: SRC });

I(U9, 'u9.pastot', 'Je ne me lève pas tôt.', "I don't get up early.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });
I(U9, 'u9.pasreveille', 'Tu ne te réveilles pas à six heures.', "You don't wake up at six.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });
I(U9, 'u9.pascouche', 'Elle ne se couche pas à minuit.', "She doesn't go to bed at midnight.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });
I(U9, 'u9.paslevons', 'Nous ne nous levons pas tard.', "We don't get up late.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });
I(U9, 'u9.tard', 'tard', 'late (in the day)', { kind: 'word', pic: '🌙', source: SRC });
I(U9, 'u9.tot', 'tôt', 'early (in the day)', { kind: 'word', pic: '🌅', source: SRC });
I(U9, 'u9.pasdouche', 'Je ne me douche pas le soir.', "I don't shower in the evening.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });
I(U9, 'u9.pashabille', "Il ne s'habille pas le matin.", "He doesn't get dressed in the morning.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });
I(U9, 'u9.laver', 'se laver', 'to wash (oneself)', { kind: 'verb', pic: '🧼', tags: ['pronominal'], source: SRC });
I(U9, 'u9.paslaver', 'Je ne me lave pas à midi.', "I don't wash at noon.", { tags: ['pronominal', 'neg-ne-pas'], source: SRC });

I(U9, 'u9.yoga', 'Je fais du yoga.', 'I do yoga.', { pic: '🧘', tags: ['partitive'], source: SRC });
I(U9, 'u9.muscu', 'faire de la musculation', 'to do weight training', { pic: '🏋️', tags: ['partitive'], source: SRC });
I(U9, 'u9.course', 'faire de la course à pied', 'to go running', { pic: '🏃', tags: ['partitive'], source: SRC });
I(U9, 'u9.nager', 'nager', 'to swim', { kind: 'verb', pic: '🏊', tags: ['er-spelling'], source: SRC });
I(U9, 'u9.football', 'jouer au football', 'to play football', { pic: '⚽', source: SRC });
I(U9, 'u9.pasdesport', 'Je ne fais pas de sport.', "I don't do any sport.", { tags: ['neg-pas-de'], source: SRC });
I(U9, 'u9.ellejog', 'Elle fait du jogging.', 'She goes jogging.', { tags: ['partitive'], source: SRC });
I(U9, 'u9.sporttu', 'Tu fais du sport ?', 'Do you do sport?', { source: SRC });
I(U9, 'u9.piscine', 'la piscine', 'the swimming pool', N('f', { pic: '🏊', source: SRC }));
I(U9, 'u9.jenage', 'Je nage à la piscine.', 'I swim at the pool.', { source: SRC });

I(U9, 'u9.toujours', 'toujours', 'always', { kind: 'word', source: SRC });
I(U9, 'u9.souvent', 'souvent', 'often', { kind: 'word', source: SRC });
I(U9, 'u9.jamais', 'jamais', 'never', { kind: 'word', source: SRC });
I(U9, 'u9.parfois', 'parfois', 'sometimes', { kind: 'word', source: SRC });
I(U9, 'u9.habitude', "d'habitude", 'usually', { kind: 'word', source: SRC });
I(U9, 'u9.toujoursspt', 'Je me lève toujours à sept heures.', 'I always get up at seven.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.jamaisport', 'Je ne fais jamais de sport.', 'I never do sport.', { tags: ['neg-pas-de'], source: SRC });
I(U9, 'u9.souventtard', 'Je me couche souvent tard.', 'I often go to bed late.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.parfoissoir', 'Je me douche parfois le soir.', 'I sometimes shower in the evening.', { tags: ['pronominal'], source: SRC });
I(U9, 'u9.dhab', "D'habitude, je me lève à sept heures.", 'Usually, I get up at seven.', { tags: ['pronominal'], source: SRC });

I(U9, 'u9.totex', 'Tôt !', 'Early!', { source: SRC });
I(U9, 'u9.etapres', 'Et après ?', 'And after that?', { source: SRC });
I(U9, 'u9.moinonplus', 'Moi non plus.', 'Me neither.', { source: SRC });
I(U9, 'u9.vingttrois', 'Je me couche à vingt-trois heures.', 'I go to bed at 11 pm.', { tags: ['pronominal', 'time-telling'], source: SRC });

const unit9 = {
  id: 'u9', title: 'Ma journée', emoji: '🌅', topic: 'Daily routine, reflexive verbs, frequency',
  can: 'Je peux décrire ma journée : me lever, me coucher, faire du sport, et dire toujours, souvent ou jamais.',
  classRef: 'Classe : unité 11 (18 oct. – 8 nov.)',
  guide: {
    notes: [
      'Reflexive verbs (§11.2): je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent. lever takes è before a silent ending: je me lève, nous nous levons.',
      'Before a vowel: je m’habille, tu t’habilles, il s’habille.',
      'Negative (§11.3): ne comes before the reflexive pronoun, pas after the verb. Je ne me lève pas tôt. Never « je me lève pas » or « je ne lève pas me ».',
      'Sport (§11.4): faire du + masculine (du yoga, du jogging), faire de la + feminine (de la musculation, de la course à pied). Negative: je ne fais pas de sport.',
      'How often: toujours, souvent, parfois, d’habitude, jamais (je ne fais jamais de sport).'
    ],
    edito: 'Édito A1 — la routine quotidienne (chapter reference only).'
  },
  nodes: [
    {
      id: 'u9.l1', kind: 'lesson', title: 'Les actions de la journée', topic: 'Morning, afternoon and evening actions',
      items: ['u9.reveiller', 'u9.lever', 'u9.doucher', 'u9.habiller', 'u9.dents', 'u9.dejeuner', 'u9.diner', 'u9.coucher', 'u9.rentrer', 'u9.serie'],
      sentences: [
        { fr: 'Le matin, je me réveille et je me lève.', en: 'In the morning I wake up and I get up.', uses: ['u9.reveiller', 'u9.lever'], distract: ['réveilles', 'lèves'] },
        { fr: 'Je me douche et je m’habille.', en: 'I shower and I get dressed.', uses: ['u9.doucher', 'u9.habiller'], distract: ['douches', 'habilles'] },
        { fr: 'Je prends le déjeuner à midi.', en: 'I have lunch at noon.', uses: ['u9.dejeuner'], distract: ['dîner', 'petit'] },
        { fr: 'Le soir, je rentre à la maison et je regarde une série.', en: 'In the evening I go home and I watch a series.', uses: ['u9.rentrer', 'u9.serie'], distract: ['rentres', 'un'] }
      ],
      gaps: [
        { fr: 'Le matin, je me ___ les dents.', ans: 'brosse', opts: ['brosses', 'brossons'], en: 'In the morning I brush my teeth.', uses: ['u9.dents'], tags: ['pronominal'] },
        { fr: 'Le soir, je me ___.', ans: 'couche', opts: ['couches', 'lève'], en: 'In the evening I go to bed.', uses: ['u9.coucher'], tags: ['pronominal'] },
        { fr: 'À midi, c’est le ___.', ans: 'déjeuner', opts: ['dîner', 'petit-déjeuner'], en: 'At noon, it’s lunch.', uses: ['u9.dejeuner'] },
        { fr: 'Le soir, c’est le ___.', ans: 'dîner', opts: ['déjeuner', 'matin'], en: 'In the evening, it’s dinner.', uses: ['u9.diner'] }
      ],
      sorts: [{
        q: 'Le matin, la journée ou le soir ?', buckets: ['le matin', 'la journée', 'le soir'], tags: ['pronominal'],
        cards: [{ t: 'se réveiller', b: 0 }, { t: 'se brosser les dents', b: 0 }, { t: 'le déjeuner', b: 1 }, { t: 'rentrer à la maison', b: 1 }, { t: 'le dîner', b: 2 }, { t: 'se coucher', b: 2 }],
        uses: ['u9.reveiller', 'u9.dents', 'u9.dejeuner', 'u9.rentrer', 'u9.diner', 'u9.coucher']
      }],
      speak: ['Le matin, je me réveille et je me lève.', 'Le soir, je me couche.']
    },
    {
      id: 'u9.l2', kind: 'lesson', title: 'Je me lève', topic: 'Present of se lever, s’habiller, se doucher',
      items: ['u9.meleve', 'u9.televes', 'u9.seleve', 'u9.nouslevons', 'u9.vouslevez', 'u9.ilslevent', 'u9.mhabille', 'u9.tedouches', 'u9.sereveille', 'u9.nouscouchons'],
      conj: ['se lever', "s'habiller", 'se doucher', 'se réveiller', 'se coucher'],
      sentences: [
        { fr: 'Je me lève à sept heures.', en: 'I get up at seven.', uses: ['u9.meleve'], distract: ['te', 'se'] },
        { fr: 'Nous nous levons à sept heures.', en: 'We get up at seven.', uses: ['u9.nouslevons'], distract: ['se', 'lèvent'] },
        { fr: "Je m'habille vite.", en: 'I get dressed quickly.', uses: ['u9.mhabille'], distract: ['me', 'habilles'] },
        { fr: 'Elle se réveille à six heures.', en: 'She wakes up at six.', uses: ['u9.sereveille'], distract: ['me', 'réveilles'] }
      ],
      gaps: [
        { fr: 'Je ___ lève à sept heures.', ans: 'me', opts: ['se', 'te'], en: 'I get up at seven.', uses: ['u9.meleve'], tags: ['pronominal'] },
        { fr: 'Tu ___ lèves tôt ?', ans: 'te', opts: ['me', 'se'], en: 'Do you get up early?', uses: ['u9.televes'], tags: ['pronominal'] },
        { fr: 'Ils se ___ tard.', ans: 'lèvent', opts: ['lève', 'levons'], en: 'They get up late.', uses: ['u9.ilslevent'], tags: ['pronominal', 'er-spelling'], why: 'Silent ending: lèvent, with è.' },
        { fr: 'Nous nous ___ à sept heures.', ans: 'levons', opts: ['lèvent', 'levez'], en: 'We get up at seven.', uses: ['u9.nouslevons'], tags: ['pronominal', 'er-spelling'], why: 'Before -ons the e stays: levons.' },
        { fr: "Je ___ habille vite.", ans: "m'", opts: ['me', "s'"], en: 'I get dressed quickly.', uses: ['u9.mhabille'], tags: ['pronominal', 'elision'] }
      ],
      chooses: [
        { en: 'What time do you get up? (polite)', ans: 'Vous vous levez à quelle heure ?', opts: ['Vous se levez à quelle heure ?', 'Vous vous lève à quelle heure ?'], uses: ['u9.vouslevez'], tags: ['pronominal'] },
        { en: 'We go to bed early.', ans: 'Nous nous couchons tôt.', opts: ['Nous se couchons tôt.', 'Nous nous couchent tôt.'], uses: ['u9.nouscouchons'], tags: ['pronominal'] }
      ],
      speak: ['Je me lève à sept heures.', "Je m'habille vite."]
    },
    { id: 'u9.d1', kind: 'drill', title: 'Sprint : verbes pronominaux', domain: 'reflex' },
    {
      id: 'u9.l3', kind: 'lesson', title: 'Dire non le matin', topic: 'je ne me lève pas tôt — ne before the pronoun',
      items: ['u9.pastot', 'u9.pasreveille', 'u9.pascouche', 'u9.paslevons', 'u9.tard', 'u9.tot', 'u9.pasdouche', 'u9.pashabille', 'u9.laver', 'u9.paslaver'],
      sentences: [
        { fr: 'Je ne me lève pas tôt.', en: "I don't get up early.", uses: ['u9.pastot', 'u9.tot'], distract: ['se', 'lèves'] },
        { fr: 'Elle ne se couche pas à minuit.', en: "She doesn't go to bed at midnight.", uses: ['u9.pascouche'], distract: ['me', 'couchent'] },
        { fr: 'Nous ne nous levons pas tard.', en: "We don't get up late.", uses: ['u9.paslevons', 'u9.tard'], distract: ['se', 'lèvent'] },
        { fr: "Il ne s'habille pas le matin.", en: "He doesn't get dressed in the morning.", uses: ['u9.pashabille'], distract: ['me', 'habilles'] }
      ],
      chooses: [
        { en: "I don't get up early.", ans: 'Je ne me lève pas tôt.', opts: ['Je me lève pas tôt.', 'Je ne lève pas me tôt.'], uses: ['u9.pastot'], tags: ['pronominal', 'neg-ne-pas'] },
        { en: "You don't wake up at six.", ans: 'Tu ne te réveilles pas à six heures.', opts: ['Tu te réveilles pas à six heures.', 'Tu ne réveilles pas te à six heures.'], uses: ['u9.pasreveille'], tags: ['pronominal'] },
        { en: "I don't shower in the evening.", ans: 'Je ne me douche pas le soir.', opts: ['Je me douche pas le soir.', 'Je ne douche pas me le soir.'], uses: ['u9.pasdouche'], tags: ['pronominal'] }
      ],
      gaps: [
        { fr: 'Je ___ me lève pas tôt.', ans: 'ne', opts: ['pas', 'me'], en: "I don't get up early.", uses: ['u9.pastot'], tags: ['pronominal', 'neg-ne-pas'] },
        { fr: 'Elle ne ___ couche pas à minuit.', ans: 'se', opts: ['me', 'te'], en: "She doesn't go to bed at midnight.", uses: ['u9.pascouche'], tags: ['pronominal'] },
        { fr: 'Je ne me ___ pas à midi.', ans: 'lave', opts: ['laves', 'lavons'], en: "I don't wash at noon.", uses: ['u9.paslaver', 'u9.laver'], tags: ['pronominal'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu te lèves à six heures ?' }], sit: 'You get up later.', ans: 'Non, je ne me lève pas tôt.', opts: ['Oui, je ne me lève pas tôt.', 'Non, je me lève tôt.'], uses: ['u9.pastot', 'u9.televes'] },
        { ctx: [{ s: 'Léa', fr: 'Tu te couches à minuit ?' }], ans: 'Non, je me couche tôt.', opts: ['Oui, je ne me couche pas.', 'Non, je me lève à minuit.'], uses: ['u9.tot', 'u9.coucher'] }
      ],
      speak: ['Je ne me lève pas tôt.', 'Elle ne se couche pas à minuit.']
    },
    {
      id: 'u9.l4', kind: 'lesson', title: 'Jogging et yoga', topic: 'Faire du sport: du, de la, pas de',
      items: ['u9.yoga', 'u9.muscu', 'u9.course', 'u9.nager', 'u9.football', 'u9.pasdesport', 'u9.ellejog', 'u9.sporttu', 'u9.piscine', 'u9.jenage'],
      conj: ['nager'],
      sentences: [
        { fr: 'Je fais du yoga le matin.', en: 'I do yoga in the morning.', uses: ['u9.yoga'], distract: ['de la', 'de'] },
        { fr: 'Il fait de la musculation.', en: 'He does weight training.', uses: ['u9.muscu'], distract: ['du', 'des'] },
        { fr: 'Ils font de la course à pied.', en: 'They go running.', uses: ['u9.course'], distract: ['du', 'de le'] },
        { fr: 'Je nage à la piscine.', en: 'I swim at the pool.', uses: ['u9.jenage', 'u9.piscine', 'u9.nager'], distract: ['nages', 'au'] }
      ],
      gaps: [
        { fr: 'Elle fait ___ jogging.', ans: 'du', opts: ['de la', 'de'], en: 'She goes jogging.', uses: ['u9.ellejog'], tags: ['partitive'] },
        { fr: 'Il fait ___ musculation.', ans: 'de la', opts: ['du', 'de le'], en: 'He does weight training.', uses: ['u9.muscu'], tags: ['partitive'] },
        { fr: 'Nous faisons ___ yoga.', ans: 'du', opts: ['de la', 'de'], en: 'We do yoga.', uses: ['u9.yoga'], tags: ['partitive'] },
        { fr: 'Ils font ___ course à pied.', ans: 'de la', opts: ['du', 'de le'], en: 'They go running.', uses: ['u9.course'], tags: ['partitive'] },
        { fr: 'Je ne fais pas ___ sport.', ans: 'de', opts: ['du', 'de la'], en: "I don't do any sport.", uses: ['u9.pasdesport'], tags: ['neg-pas-de'] },
        { fr: 'Nous ___ le samedi.', ans: 'nageons', opts: ['nageons pas', 'nagent'], en: 'We swim on Saturday.', uses: ['u9.nager'], tags: ['er-spelling'], why: 'nager keeps the e: nous nageons.' }
      ],
      chooses: [
        { en: 'I play football.', ans: 'Je joue au football.', opts: ['Je joue du football.', 'Je fais au football.'], uses: ['u9.football'] },
        { en: "I don't do any sport.", ans: 'Je ne fais pas de sport.', opts: ['Je ne fais pas du sport.', 'Je fais pas de sport.'], uses: ['u9.pasdesport'], tags: ['neg-pas-de'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu fais du sport ?' }], ans: 'Oui, le soir, je fais du jogging.', opts: ['Oui, je ne fais pas de sport.', 'Non, je fais de la musculation le matin, oui.'], uses: ['u9.sporttu', 'u9.ellejog'] },
        { ctx: [{ s: 'Marc', fr: 'Tu nages ?' }], ans: 'Oui, je nage à la piscine.', opts: ['Oui, je fais de la piscine du yoga.', 'Non, je joue de la piscine.'], uses: ['u9.jenage', 'u9.piscine'] }
      ],
      sorts: [{
        q: 'du ou de la ?', buckets: ['du', 'de la'], tags: ['partitive'],
        cards: [{ t: '… yoga', b: 0 }, { t: '… jogging', b: 0 }, { t: '… musculation', b: 1 }, { t: '… course à pied', b: 1 }],
        uses: ['u9.yoga', 'u9.muscu', 'u9.course', 'u9.ellejog']
      }],
      speak: ['Je fais du yoga.', 'Je ne fais pas de sport.']
    },
    {
      id: 'u9.l5', kind: 'lesson', title: 'Souvent ou jamais', topic: 'toujours, souvent, parfois, jamais',
      items: ['u9.toujours', 'u9.souvent', 'u9.jamais', 'u9.parfois', 'u9.habitude', 'u9.toujoursspt', 'u9.jamaisport', 'u9.souventtard', 'u9.parfoissoir', 'u9.dhab'],
      sentences: [
        { fr: 'Je me lève toujours à sept heures.', en: 'I always get up at seven.', uses: ['u9.toujours', 'u9.toujoursspt'], distract: ['jamais', 'souvent'] },
        { fr: 'Je ne fais jamais de sport.', en: 'I never do sport.', uses: ['u9.jamais', 'u9.jamaisport'], distract: ['toujours', 'pas de jamais'] },
        { fr: 'Je me couche souvent tard.', en: 'I often go to bed late.', uses: ['u9.souvent', 'u9.souventtard'], distract: ['jamais', 'toujours'] },
        { fr: "D'habitude, je me lève à sept heures.", en: 'Usually, I get up at seven.', uses: ['u9.habitude', 'u9.dhab'], distract: ['jamais', 'parfois'] }
      ],
      gaps: [
        { fr: 'Je me lève ___ à sept heures. (tous les jours)', ans: 'toujours', opts: ['jamais', 'parfois'], en: 'I always get up at seven.', uses: ['u9.toujours'], tags: ['pronominal'] },
        { fr: 'Je ne fais ___ de sport.', ans: 'jamais', opts: ['toujours', 'souvent'], en: 'I never do sport.', uses: ['u9.jamais'], tags: ['neg-pas-de'] },
        { fr: 'Je me douche ___ le soir. (pas tous les soirs)', ans: 'parfois', opts: ['toujours', 'jamais'], en: 'I sometimes shower in the evening.', uses: ['u9.parfois'], tags: ['pronominal'] },
        { fr: '___ , je me lève à sept heures.', ans: "D'habitude", opts: ['Jamais', 'Parfois'], en: 'Usually, I get up at seven.', uses: ['u9.habitude'] }
      ],
      chooses: [
        { en: 'I often go to bed late.', ans: 'Je me couche souvent tard.', opts: ['Je me couche jamais tard.', 'Je ne me couche souvent tard.'], uses: ['u9.souventtard'], tags: ['pronominal'] },
        { en: 'I never do sport.', ans: 'Je ne fais jamais de sport.', opts: ['Je fais jamais de sport.', 'Je ne fais toujours de sport.'], uses: ['u9.jamaisport'], tags: ['neg-pas-de'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu fais du sport ?' }], sit: 'You never do.', ans: 'Non, je ne fais jamais de sport.', opts: ['Oui, je ne fais jamais de sport.', 'Non, je fais toujours du sport.'], uses: ['u9.jamaisport'] },
        { ctx: [{ s: 'Sara', fr: 'À quelle heure tu te lèves ?' }], ans: "D'habitude, à sept heures.", opts: ['Jamais à sept heures, toujours.', 'Parfois, je ne me lève pas jamais.'], uses: ['u9.dhab', 'u9.habitude'] }
      ],
      sorts: [{
        q: 'Souvent ou presque pas ?', buckets: ['souvent', 'rarement'],
        cards: [{ t: 'toujours', b: 0 }, { t: 'souvent', b: 0 }, { t: "d'habitude", b: 0 }, { t: 'parfois', b: 1 }, { t: 'jamais', b: 1 }],
        uses: ['u9.toujours', 'u9.souvent', 'u9.habitude', 'u9.parfois', 'u9.jamais']
      }],
      speak: ['Je me lève toujours à sept heures.', 'Je ne fais jamais de sport.']
    },
    {
      id: 'u9.l6', kind: 'story', title: 'Histoire : une journée typique', topic: 'Story: Ali tells Sara about his day (guide §11)',
      items: ['u9.totex', 'u9.etapres', 'u9.moinonplus', 'u9.vingttrois'],
      sentences: [
        { fr: 'Tôt !', en: 'Early!', uses: ['u9.totex'], distract: ['tard', 'après'] },
        { fr: 'Moi non plus.', en: 'Me neither.', uses: ['u9.moinonplus'], distract: ['aussi', 'tard'] },
        { fr: 'Je me couche à vingt-trois heures.', en: 'I go to bed at 11 pm.', uses: ['u9.vingttrois'], distract: ['lève', 'minuit'] }
      ],
      gaps: [
        { fr: '___ ! Et après ?', ans: 'Tôt', opts: ['Tard', 'Jamais'], en: 'Early! And after that?', uses: ['u9.totex', 'u9.etapres'] },
        { fr: 'Sara ne se couche pas tard. Ali dit : moi ___ plus.', ans: 'non', opts: ['oui', 'ne'], en: 'Sara doesn’t go to bed late. Ali says: me neither.', uses: ['u9.moinonplus'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Je ne me couche pas tard.' }], ans: 'Moi non plus.', opts: ['Moi aussi, je me couche tard.', 'Tôt, je me couche à minuit.'], uses: ['u9.moinonplus'] },
        { ctx: [{ s: 'Sara', fr: 'Et après la douche ?' }], ans: "Je m'habille et je prends le petit-déjeuner.", opts: ['Je me couche à vingt-trois heures.', 'Je fais de la musculation à six heures.'], uses: ['u9.etapres'] }
      ],
      story: {
        title: 'La journée d’Ali',
        lines: [
          { s: 'Sara', fr: 'Ali, à quelle heure tu te réveilles ?', en: 'Ali, what time do you wake up?' },
          { s: 'Ali', fr: 'Je me réveille à six heures et demie. Je me lève à sept heures.', en: 'I wake up at half past six. I get up at seven.' },
          { s: 'Sara', fr: 'Tôt ! Et après ?', en: 'Early! And after that?' },
          { s: 'Ali', fr: "Je me douche, je m'habille et je prends le petit-déjeuner.", en: 'I shower, I get dressed and I have breakfast.' },
          { s: 'Sara', fr: 'Tu fais du sport ?', en: 'Do you do sport?' },
          { s: 'Ali', fr: 'Oui, le soir, je fais du jogging. Et toi ?', en: 'Yes, in the evening I go jogging. And you?' },
          { s: 'Sara', fr: 'Moi, je fais de la musculation. Je ne me couche pas tard.', en: "I do weight training. I don't go to bed late." },
          { s: 'Ali', fr: 'Moi non plus. Je me couche à vingt-trois heures.', en: "Me neither. I go to bed at 11 pm." }
        ],
        qs: [
          { q: 'À quelle heure Ali se lève-t-il ?', ans: 'À sept heures.', opts: ['À six heures et demie.', 'À vingt-trois heures.'], lines: [1] },
          { q: 'Quel sport fait Ali ?', ans: 'Il fait du jogging.', opts: ['Il fait de la musculation.', 'Il nage à la piscine.'], lines: [5] },
          { q: 'À quelle heure Ali se couche-t-il ?', ans: 'À vingt-trois heures.', opts: ['À minuit.', 'À sept heures.'], lines: [7] }
        ]
      },
      speak: ['Je me couche à vingt-trois heures.', 'Moi non plus.']
    },
    { id: 'u9.d2', kind: 'drill', title: 'Sprint : ma journée', domain: 'journee' },
    { id: 'u9.cp', kind: 'checkpoint', title: 'Boss : ma journée' }
  ]
};

export const units9 = [unit9];

export const drills9 = [
  { id: 'reflex', title: 'Verbes pronominaux', kind: 'conj', verbs: ['se lever', "s'habiller", 'se doucher', 'se réveiller', 'se coucher'], unlockAt: 'u9.l2' },
  { id: 'journee', title: 'Ma journée', kind: 'items', items: ['u9.reveiller', 'u9.lever', 'u9.doucher', 'u9.habiller', 'u9.dents', 'u9.coucher', 'u9.yoga', 'u9.muscu', 'u9.course', 'u9.toujours', 'u9.souvent', 'u9.jamais', 'u9.pastot', 'u9.pasdesport'], unlockAt: 'u9.l5' }
];
