import { choose, gap } from './class-homework-util.js';

const S = { sheet: 'c4', week: 9 };
const q = (id, prompt, answer, wrongs, en, why) => choose(id, prompt, answer, wrongs, en, why, S);
const g = (id, fr, answer, bank, en, why) => gap(id, fr, answer, bank, en, why, S);

export const C4_ITEMS = [
  g('c4-1a', 'Je te présente ____ mère.', 'ma', ['mon', 'mes', 'ta'], 'I introduce my mother to you.', 'mère is feminine: ma.'),
  g('c4-1b', 'Il aime beaucoup ____ sœur.', 'sa', ['son', 'ses', 'ma'], 'He likes his sister a lot.', 'sœur is feminine: sa. son would be for a masculine noun.'),
  g('c4-1c', 'Tu habites avec ____ parents ?', 'tes', ['ton', 'ta', 'mes'], 'Do you live with your parents?', 'parents is plural: tes.'),
  g('c4-1d', 'Elle téléphone à ____ père.', 'son', ['sa', 'ses', 'ton'], 'She phones her father.', 'père is masculine: son.'),
  g('c4-1e', 'J’adore ____ famille.', 'ma', ['mon', 'mes', 'sa'], 'I love my family.', 'famille is feminine: ma.'),
  g('c4-1f', 'Tu aimes ____ frère ?', 'ton', ['ta', 'tes', 'mon'], 'Do you like your brother?', 'frère is masculine: ton.'),
  g('c4-1g', 'Il cherche ____ clés.', 'ses', ['son', 'sa', 'mes'], 'He is looking for his keys.', 'clés is plural: ses.'),
  g('c4-1h', 'Je regarde ____ photos de famille.', 'mes', ['mon', 'ma', 'tes'], 'I look at my family photos.', 'photos is plural: mes.'),
  q('c4-2a', 'C’est (mon / ma) sœur.', 'ma', ['mon', 'mes', 'son'], 'She is my sister.', 'sœur is feminine.'),
  q('c4-2b', 'Il parle avec (son / sa) mère.', 'sa', ['son', 'ses', 'ma'], 'He talks with his mother.', 'mère is feminine: sa.'),
  q('c4-2c', 'Tu présentes (ton / ta) famille.', 'ta', ['ton', 'tes', 'sa'], 'You introduce your family.', 'famille is feminine: ta.'),
  q('c4-2d', 'Elle aime (son / sa) frère.', 'son', ['sa', 'ses', 'ton'], 'She likes her brother.', 'frère is masculine: son.'),
  q('c4-2e', 'Ce sont (mes / ma) parents.', 'mes', ['ma', 'mon', 'tes'], 'They are my parents.', 'parents is plural.'),
  q('c4-2f', 'Il adore (ses / son) grands-parents.', 'ses', ['son', 'sa', 'mes'], 'He loves his grandparents.', 'grands-parents is plural.'),
  g('c4-3a', 'Le père de ma mère est mon ____.', 'grand-père', ['frère', 'fils', 'oncle seulement'], 'My mother’s father is my grandfather.', 'père de ma mère = grand-père.'),
  g('c4-3b', 'La fille de mes parents est ma ____.', 'sœur', ['mère', 'tante', 'cousine'], 'My parents’ daughter is my sister.', 'fille de mes parents = sœur.'),
  g('c4-3c', 'Le fils de mes parents est mon ____.', 'frère', ['père', 'fils', 'grand-père'], 'My parents’ son is my brother.', 'fils de mes parents = frère.'),
  g('c4-3d', 'La mère de mon père est ma ____.', 'grand-mère', ['sœur', 'mère', 'fille'], 'My father’s mother is my grandmother.', 'mère de mon père = grand-mère.'),
  g('c4-3e', 'Le père et la mère sont les ____.', 'parents', ['enfants', 'frères', 'grands-parents'], 'The father and mother are the parents.', 'père + mère = parents.'),
  g('c4-3f', 'Le garçon de mes parents est leur ____.', 'fils', ['frère', 'père', 'oncle'], 'My parents’ boy is their son.', 'leur fils.'),
  q('c4-4a', 'Corrigez : C’est ma père.', 'C’est mon père.', ['C’est ma père.', 'C’est mes père.', 'C’est sa père.'], 'This is my father.', 'père is masculine: mon.'),
  q('c4-4b', 'Corrigez : Il aime sa frère.', 'Il aime son frère.', ['Il aime sa frère.', 'Il aime ses frère.', 'Il aime ma frère.'], 'He likes his brother.', 'frère is masculine: son.'),
  q('c4-4c', 'Corrigez : Elle téléphone à son mère.', 'Elle téléphone à sa mère.', ['Elle téléphone à son mère.', 'Elle téléphone à ses mère.', 'Elle téléphone à mon mère.'], 'She phones her mother.', 'mère is feminine: sa.'),
  q('c4-4d', 'Corrigez : Ce sont mon parents.', 'Ce sont mes parents.', ['Ce sont mon parents.', 'Ce sont ma parents.', 'Ce sont son parents.'], 'They are my parents.', 'plural: mes.'),
  g('c4-5a', 'Je m’appelle Paul. ____ sœur s’appelle Julie.', 'Ma', ['Mon', 'Mes', 'Ta'], 'My sister is called Julie.', 'Paul speaks about his sister: Ma.'),
  g('c4-5b', 'Tu as un frère ? Comment s’appelle ____ frère ?', 'ton', ['ta', 'tes', 'mon'], 'What is your brother called?', 'tu → ton frère.'),
  g('c4-5c', 'Marie aime ____ parents.', 'ses', ['son', 'sa', 'mes'], 'Marie likes her parents.', 'elle → ses parents.'),
  q('c4-5d', 'Lucas habite avec ____ mère et ____ père.', 'sa mère et son père', ['son mère et sa père', 'ses mère et ses père', 'ma mère et ton père'], 'Lucas lives with his mother and his father.', 'mère feminine → sa; père masculine → son.'),
  g('c4-5e', 'Nous aimons ____ famille.', 'notre', ['nos', 'votre', 'leur'], 'We love our family.', 'nous → notre (famille singular).'),
  g('c4-5f', 'Vous présentez ____ frères et sœurs.', 'vos', ['votre', 'nos', 'leurs'], 'You introduce your brothers and sisters.', 'vous + plural → vos.'),
  q('c4-6', 'Production orale : Ma famille. Quelle phrase utilise un possessif ?', 'Mon frère s’appelle Amir et ma sœur s’appelle Nina.', ['Je m’appelle Sara seulement.', 'Il est midi.', 'On va au cinéma ?'], 'My brother is called Amir and my sister is called Nina.', 'The homework asks for possessives: mon / ma.'),
  q('c4-7', 'Production orale : présentez un membre de la famille.', 'Je te présente ma sœur. Elle s’appelle Nina. Elle a 22 ans.', ['Il fait beau.', 'Je vais au cinéma.', 'Quelle heure est-il ?'], 'This is my sister. She is called Nina. She is 22.', 'Present one person with ma / son / ses.')
];
