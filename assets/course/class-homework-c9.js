import { choose, gap } from './class-homework-util.js';

const S = { sheet: 'c9', week: 19 };
const q = (id, prompt, answer, wrongs, en, why) => choose(id, prompt, answer, wrongs, en, why, S);
const g = (id, fr, answer, bank, en, why) => gap(id, fr, answer, bank, en, why, S);

export const C9_ITEMS = [
  g('c9-1-1', 'Je vois avec mes ____.', 'yeux', ['oreilles', 'pieds', 'mains'], 'I see with my eyes.', 'voir → les yeux.'),
  g('c9-1-2', 'Je mange avec ma ____.', 'bouche', ['tête', 'main', 'jambe'], 'I eat with my mouth.', 'manger → la bouche.'),
  g('c9-1-3', 'Je marche avec mes ____.', 'pieds', ['yeux', 'oreilles', 'dents'], 'I walk with my feet.', 'marcher → les pieds.'),
  g('c9-1-4', 'J’écoute avec mes ____.', 'oreilles', ['yeux', 'dents', 'pieds'], 'I listen with my ears.', 'écouter → les oreilles.'),
  g('c9-1-5', 'Je parle avec ma ____.', 'bouche', ['main', 'jambe', 'tête'], 'I speak with my mouth.', 'parler → la bouche.'),
  g('c9-1-6', 'Je porte un sac sur mon ____.', 'dos', ['nez', 'œil', 'genou'], 'I carry a bag on my back.', 'sac → le dos.'),
  g('c9-1-7', 'Je plie mon ____ pour m’asseoir.', 'genou', ['nez', 'oreille', 'doigt'], 'I bend my knee to sit down.', 's’asseoir → le genou.'),
  g('c9-2-1', 'J’ai mal ___ tête.', 'à la', ['au', 'à l’', 'aux'], 'My head hurts.', 'tête feminine: à la.'),
  g('c9-2-2', 'Elle a mal ___ dos.', 'au', ['à la', 'à l’', 'aux'], 'Her back hurts.', 'dos masculine: au.'),
  g('c9-2-3', 'Tu as mal ___ oreilles.', 'aux', ['au', 'à la', 'à l’'], 'Your ears hurt.', 'oreilles plural: aux.'),
  g('c9-2-4', 'Il a mal ___ ventre.', 'au', ['à la', 'à l’', 'aux'], 'His stomach hurts.', 'ventre masculine: au.'),
  g('c9-2-5', 'Nous avons mal ___ yeux.', 'aux', ['au', 'à la', 'à l’'], 'Our eyes hurt.', 'yeux plural: aux.'),
  g('c9-2-6', 'Vous avez mal ___ estomac.', 'à l’', ['au', 'à la', 'aux'], 'Your stomach hurts.', 'estomac starts with a vowel: à l’.'),
  g('c9-2-7', 'Ils ont mal ___ jambes.', 'aux', ['au', 'à la', 'à l’'], 'Their legs hurt.', 'jambes plural: aux.'),
  g('c9-2-8', 'J’ai mal ___ gorge.', 'à la', ['au', 'à l’', 'aux'], 'My throat hurts.', 'gorge feminine: à la.'),
  g('c9-3-1', 'Je ___ mal à la tête.', 'ai', ['as', 'a', 'avons'], 'I have a headache.', 'je → ai.'),
  g('c9-3-2', 'Tu ___ mal au dos.', 'as', ['ai', 'a', 'avez'], 'Your back hurts.', 'tu → as.'),
  g('c9-3-3', 'Elle ___ mal aux dents.', 'a', ['ai', 'as', 'ont'], 'Her teeth hurt.', 'elle → a.'),
  g('c9-3-4', 'Nous ___ mal au ventre.', 'avons', ['avez', 'ont', 'ai'], 'Our stomachs hurt.', 'nous → avons.'),
  g('c9-3-5', 'Vous ___ mal à la gorge.', 'avez', ['avons', 'ont', 'as'], 'Your throat hurts.', 'vous → avez.'),
  g('c9-3-6', 'Ils ___ mal aux pieds.', 'ont', ['avons', 'avez', 'a'], 'Their feet hurt.', 'ils → ont.'),
  q('c9-4-1', 'Elle a mal (au / à la) tête.', 'à la', ['au', 'à l’', 'aux'], 'Her head hurts.', 'tête: à la.'),
  q('c9-4-2', 'J’ai mal (aux / au) yeux.', 'aux', ['au', 'à la', 'à l’'], 'My eyes hurt.', 'yeux: aux.'),
  q('c9-4-3', 'Il a mal (à la / à l’) oreille.', 'à l’', ['à la', 'au', 'aux'], 'His ear hurts.', 'oreille: à l’.'),
  q('c9-4-4', 'Nous avons mal (aux / à la) jambes.', 'aux', ['à la', 'au', 'à l’'], 'Our legs hurt.', 'jambes: aux.'),
  q('c9-4-5', 'Tu as mal (au / à la) dos.', 'au', ['à la', 'à l’', 'aux'], 'Your back hurts.', 'dos: au.'),
  q('c9-4-6', 'Ils ont mal (à l’ / aux) estomac.', 'à l’', ['aux', 'au', 'à la'], 'Their stomach hurts. (estomac singular on the sheet)', 'estomac: à l’.'),
  q('c9-5a1', 'Image : une femme tient son front. Phrase avec avoir mal à.', 'Elle a mal à la tête.', ['Elle a mal au pied.', 'Elle a mal aux dents.', 'Elle a mal au genou.'], 'She has a headache.', 'Hand on the forehead → la tête.'),
  q('c9-5a2', 'Image : un homme tient son ventre.', 'Il a mal au ventre.', ['Il a mal à la tête.', 'Il a mal aux yeux.', 'Il a mal à l’oreille.'], 'He has a stomach ache.', 'Hand on the stomach → le ventre.'),
  q('c9-5a3', 'Image : une femme tient le bas du dos.', 'Elle a mal au dos.', ['Elle a mal à la gorge.', 'Elle a mal au nez.', 'Elle a mal aux cheveux.'], 'She has back pain.', 'Lower back → le dos.'),
  q('c9-5a4', 'Image : un homme tousse / mal de gorge.', 'Il a mal à la gorge.', ['Il a mal au pied.', 'Il a mal à la main.', 'Il a mal au genou.'], 'He has a sore throat.', 'Cough / throat → la gorge.'),
  q('c9-5b1', 'Qu’est-ce que tu fais quand tu as un rhume ? (modèle)', 'Quand j’ai un rhume, je reste à la maison et je me repose.', ['Quand j’ai un rhume, je suis rhume.', 'Je fais lundi.', 'Il fait rhume.'], 'When I have a cold, I stay home and rest. (model)', 'quand + illness + action.'),
  q('c9-5b2', 'Qu’est-ce que tu fais quand tu as mal à la tête ? (modèle)', 'Quand j’ai mal à la tête, je bois de l’eau et je me repose.', ['Je suis tête.', 'Il fait tête.', 'Lundi tête.'], 'When I have a headache, I drink water and rest. (model)', 'avoir mal à la tête.'),
  q('c9-5b3', 'Quelle partie du corps est-ce que tu utilises pour marcher ?', 'J’utilise mes pieds et mes jambes pour marcher.', ['J’utilise mes yeux pour marcher.', 'J’utilise mes oreilles.', 'J’utilise mon nez.'], 'I use my feet and legs to walk.', 'marcher → pieds / jambes.'),
  q('c9-5b4', 'Quand est-ce que tu vas chez le médecin ? (modèle)', 'Je vais chez le médecin quand je suis malade.', ['Je vais chez le doctor. (slip)', 'Je vais lundi médecin.', 'Je suis médecin chez.'], 'I go to the doctor when I am ill. (model)', 'chez le médecin, not chez le doctor.')
];

const SL = { sheet: 'slides-dec20', week: 19 };
const sq = (id, prompt, answer, wrongs, en, why) => choose(id, prompt, answer, wrongs, en, why, SL);

export const DEC20_SLIDE_ITEMS = [
  sq('d20-1-01', 'Nommez la partie du corps. 1 — tête', 'la tête', ['le bras', 'le pied', 'la main'], 'the head', 'Slide exercice 1: body labels.'),
  sq('d20-1-02', 'Nommez : le visage, partie 2', 'les cheveux', ['les pieds', 'les genoux', 'le dos'], 'the hair', 'cheveux.'),
  sq('d20-1-03', 'Nommez : les yeux', 'les yeux', ['les oreilles', 'les dents', 'les mains'], 'the eyes', 'yeux.'),
  sq('d20-1-04', 'Nommez : le nez', 'le nez', ['la bouche', 'le cou', 'le bras'], 'the nose', 'nez.'),
  sq('d20-1-05', 'Nommez : l’oreille', 'l’oreille', ['l’œil', 'le nez', 'la dent'], 'the ear', 'oreille.'),
  sq('d20-1-06', 'Nommez : la bouche', 'la bouche', ['le nez', 'le cou', 'la main'], 'the mouth', 'bouche.'),
  sq('d20-1-07', 'Nommez : le cou', 'le cou', ['le bras', 'la jambe', 'le pied'], 'the neck', 'cou.'),
  sq('d20-1-08', 'Nommez : le bras', 'le bras', ['la jambe', 'le pied', 'la tête'], 'the arm', 'bras.'),
  sq('d20-1-09', 'Nommez : la main', 'la main', ['le pied', 'le genou', 'le dos'], 'the hand', 'main.'),
  sq('d20-1-10', 'Nommez : le ventre', 'le ventre', ['le dos', 'la tête', 'le pied'], 'the stomach', 'ventre.'),
  sq('d20-1-11', 'Nommez : le dos', 'le dos', ['le ventre', 'la main', 'le nez'], 'the back', 'dos.'),
  sq('d20-1-12', 'Nommez : la jambe', 'la jambe', ['le bras', 'la main', 'la tête'], 'the leg', 'jambe.'),
  sq('d20-1-13', 'Nommez : le genou', 'le genou', ['le coude seulement', 'le nez', 'l’oreille'], 'the knee', 'genou.'),
  sq('d20-1-14', 'Nommez : le pied', 'le pied', ['la main', 'la tête', 'le bras'], 'the foot', 'pied.'),
  sq('d20-4a', 'Émotion : inquiet → quel emoji ?', '😟 worried face', ['😀 smiling', '😢 crying', '😴 sleepy'], 'worried', 'inquiet → worried face.'),
  sq('d20-4b', 'Émotion : fatigué → quel emoji ?', '😴 sleepy', ['😀 smiling', '😢 crying', '😟 worried'], 'tired', 'fatigué → sleepy.'),
  sq('d20-4c', 'Émotion : content → quel emoji ?', '😀 smiling', ['😢 crying', '😟 worried', '😴 sleepy'], 'happy', 'content → smiling.'),
  sq('d20-4d', 'Émotion : triste → quel emoji ?', '😢 crying', ['😀 smiling', '😟 worried', '😴 sleepy'], 'sad', 'triste → crying.'),
  sq('d20-e1', 'Je suis malade = ?', 'I’m sick', ['I’m a doctor', 'I’m early', 'I’m hungry only'], 'I’m sick', 'Slide expression.'),
  sq('d20-e2', 'Où avez-vous mal ? = ?', 'Where does it hurt?', ['Where do you live?', 'What time is it?', 'How old are you?'], 'Where does it hurt?', 'Health question.'),
  sq('d20-e3', 'Je me sens bien. = ?', 'I feel well.', ['I am late.', 'I am a teacher.', 'I am lost.'], 'I feel well.', 'Positive emotion.'),
  sq('d20-e4', 'Je suis stressé(e). = ?', 'I am stressed.', ['I am early.', 'I am French.', 'I am tall.'], 'I am stressed.', 'Negative emotion.')
];
