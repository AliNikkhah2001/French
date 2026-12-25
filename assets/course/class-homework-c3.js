import { choose, gap } from './class-homework-util.js';

const S = { sheet: 'c3', week: 8 };
const q = (id, prompt, answer, wrongs, en, why) => choose(id, prompt, answer, wrongs, en, why, S);
const g = (id, fr, answer, bank, en, why) => gap(id, fr, answer, bank, en, why, S);

export const C3_ITEMS = [
  g('c3-1a', 'Je ___ à 7 heures. (se réveiller)', 'me réveille', ['te réveilles', 'se réveille', 'nous réveillons'], 'I wake up at 7.', 'je + reflexive: me réveille.'),
  g('c3-1b', 'Tu ___ le matin. (se doucher)', 'te douches', ['me douche', 'se douche', 'vous douchez'], 'You shower in the morning.', 'tu → te douches.'),
  g('c3-1c', 'Nous ___ avant de dormir. (se laver)', 'nous lavons', ['me lave', 'se lavent', 'vous lavez'], 'We wash before sleeping.', 'nous → nous lavons.'),
  g('c3-1d', 'Il ___ à 8 heures. (se lever)', 'se lève', ['me lève', 'te lèves', 'se lever'], 'He gets up at 8.', 'il → se lève. Accent on the e.'),
  g('c3-1e', 'Vous ___ à quelle heure ? (se coucher)', 'vous couchez', ['se couchent', 'te couches', 'nous couchons'], 'What time do you go to bed?', 'vous → vous couchez.'),
  q('c3-2a', 'Le matin, je …', 'me réveille', ['te réveilles', 'se réveille', 'nous réveillons'], 'In the morning, I wake up.', 'je takes me réveille.'),
  q('c3-2b', 'Elle fait …', 'du jogging', ['de la jogging', 'de jogging', 'des jogging'], 'She goes jogging.', 'faire du jogging. jogging is masculine.'),
  q('c3-2c', 'Pour faire du sport, je …', 'fais de la musculation', ['me douche', 'se couche', 'te couches'], 'To do sport, I do weight training.', 'The sport option is fais de la musculation.'),
  q('c3-2d', 'Qu’est-ce que tu fais le soir ?', 'Je fais du yoga.', ['Tu fais du yoga.', 'Il fait du yoga.', 'Nous faisons du yoga.'], 'What do you do in the evening? — I do yoga.', 'The answer uses je, matching the question tu.'),
  g('c3-3a', 'Je ____ les dents après le petit-déjeuner.', 'me brosse', ['me couche', 'me prépare', 'fais'], 'I brush my teeth after breakfast.', 'se brosser les dents.'),
  g('c3-3b', 'Nous ____ à 23 heures.', 'nous couchons', ['faisons', 'me brosse', 'te prépares'], 'We go to bed at 23:00.', 'se coucher.'),
  g('c3-3c', 'Tu ____ pour sortir.', 'te prépares', ['fais', 'nous couchons', 'se brosse'], 'You get ready to go out.', 'se préparer.'),
  g('c3-3d', 'Ils ____ de la course à pied le week-end.', 'font', ['se couchent', 'me brosse', 'te prépares'], 'They go running at the weekend.', 'faire de la course à pied → ils font.'),
  q('c3-4a', 'À quelle heure est-ce que tu te réveilles ? (modèle)', 'Je me réveille à sept heures.', ['Tu te réveilles à sept heures.', 'Il se réveille à sept heures.', 'Je réveille à sept heures.'], 'I wake up at seven. (model)', 'Answer with je me réveille.'),
  q('c3-4b', 'Qu’est-ce que tu fais le matin ? (modèle)', 'Le matin, je me douche et je prends le petit-déjeuner.', ['Le matin, tu te douches.', 'Le matin, il fait beau.', 'Je suis médecin.'], 'In the morning I shower and have breakfast. (model)', 'Use a reflexive verb and a morning activity.'),
  q('c3-4c', 'À quelle heure est-ce que tu te couches ? (modèle)', 'Je me couche à vingt-trois heures.', ['Tu te couches à vingt-trois heures.', 'Je couche à vingt-trois heures.', 'Il est midi.'], 'I go to bed at 23:00. (model)', 'je me couche + time.'),
  q('c3-4d', 'Qu’est-ce que tu fais pendant ton temps libre ? (modèle)', 'Pendant mon temps libre, je fais du sport et je lis.', ['Pendant ton temps libre, tu lis.', 'Je m’appelle Ali.', 'Il est huit heures.'], 'In my free time I do sport and read. (model)', 'mon temps libre + activities.'),
  q('c3-4e', 'Est-ce que tu fais du jogging, de la course à pied ou de la musculation ? (modèle)', 'Je fais du jogging le week-end.', ['Je fais de jogging.', 'Tu fais du jogging.', 'Je suis jogging.'], 'I go jogging at the weekend. (model)', 'faire du jogging.')
];
