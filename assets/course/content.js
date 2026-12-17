/**
 * Le Petit Français — parcours v4, Units 1–4.
 * Original sentences written for this app from the topics of Ali's Français A1-1 class (guide v3, units 0–6).
 * Dialogues marked "guide" come from Ali's own study guide (original text). No textbook (Édito) text is copied:
 * Édito appears only as chapter references in the unit guide.
 */

import { items58, units58, drills58 } from './content-5-8.js';
import { items9, units9, drills9 } from './content-9-plus.js';
import { itemsA1, unitsA1, drillsA1 } from './content-a1-10-17.js';
import { itemsA2, unitsA2, drillsA2 } from './content-a2-18-27.js';
import { itemsA2b, unitsA2b, drillsA2b } from './content-a2-28-36.js';
import { itemsB1a, unitsB1a, drillsB1a } from './content-b1-37-45.js';

const items = [];
function I(unit, id, fr, en, extra = {}) {
  items.push({ unit, id, fr, en, kind: extra.kind || 'phrase', ...extra });
  return id;
}

/* ============ UNIT 1 — Premiers contacts ============ */
const U1 = 'u1';
I(U1, 'u1.bonjour', 'Bonjour !', 'Hello! (daytime)', { pic: '👋', grp: 'hello' });
I(U1, 'u1.bonsoir', 'Bonsoir !', 'Good evening!', { pic: '🌙' });
I(U1, 'u1.salut', 'Salut !', 'Hi! / Bye! (with friends)', { pic: '🙌', grp: 'hello' });
I(U1, 'u1.coucou', 'Coucou !', 'Hey there! (very informal)', { pic: '🤗', grp: 'hello' });
I(U1, 'u1.aurevoir', 'Au revoir !', 'Goodbye!', { pic: '🚪', grp: 'bye' });
I(U1, 'u1.abientot', 'À bientôt !', 'See you soon!', { pic: '👋', grp: 'bye' });
I(U1, 'u1.aplus', 'À plus !', 'See you! (casual)', { pic: '✌️', grp: 'bye' });
I(U1, 'u1.ademain', 'À demain !', 'See you tomorrow!', { pic: '📅' });
I(U1, 'u1.bonnejournee', 'Bonne journée !', 'Have a nice day!', { pic: '☀️' });
I(U1, 'u1.bonnesoiree', 'Bonne soirée !', 'Have a nice evening!', { pic: '🌆' });

I(U1, 'u1.cava', 'Ça va ?', 'All good? (casual)', { grp: 'howareyou' });
I(U1, 'u1.commentcava', 'Comment ça va ?', "How's it going?", { grp: 'howareyou' });
I(U1, 'u1.commentallezvous', 'Comment allez-vous ?', 'How are you? (polite)', { grp: 'howareyou' });
I(U1, 'u1.jevaisbien', 'Je vais bien.', "I'm fine.", { pic: '🙂', grp: 'fine' });
I(U1, 'u1.tresbien', 'Très bien, merci.', 'Very well, thanks.', { grp: 'fine' });
I(U1, 'u1.pasmal', 'Pas mal.', 'Not bad.', { pic: '👌' });
I(U1, 'u1.canevapas', 'Ça ne va pas.', "I'm not OK.", { pic: '🙁' });
I(U1, 'u1.ettoi', 'Et toi ?', 'And you? (to a friend)', { grp: 'andyou' });
I(U1, 'u1.etvous', 'Et vous ?', 'And you? (polite)', { grp: 'andyou' });
I(U1, 'u1.merci', 'Merci !', 'Thank you!', { pic: '🙏', grp: 'thanks' });
I(U1, 'u1.derien', 'De rien.', "You're welcome.");

I(U1, 'u1.jemappelle', "Je m'appelle Ali.", 'My name is Ali.', { why: "je + me → m' before a vowel. « appeler » has two p." });
I(U1, 'u1.tutappelles', "Tu t'appelles comment ?", "What's your name? (to a friend)", { grp: 'yourname' });
I(U1, 'u1.vousappelez', 'Comment vous appelez-vous ?', 'What is your name? (polite)', { alt: ['Vous vous appelez comment ?'] });
I(U1, 'u1.moicest', "Moi, c'est Parsa.", "I'm Parsa. (casual)");
I(U1, 'u1.ilsappelle', "Il s'appelle Marc.", 'His name is Marc.');
I(U1, 'u1.ellesappelle', "Elle s'appelle Léa.", 'Her name is Léa.');
I(U1, 'u1.enchante', 'Enchanté !', 'Nice to meet you! (said by a man)', { grp: 'enchante', why: 'A woman writes Enchantée (same sound).' });
I(U1, 'u1.enchantee', 'Enchantée !', 'Nice to meet you! (said by a woman)', { grp: 'enchante' });
I(U1, 'u1.madame', 'madame', "madam / Mrs", { kind: 'word', pic: '👩' });
I(U1, 'u1.monsieur', 'monsieur', 'sir / Mr', { kind: 'word', pic: '👨' });

I(U1, 'u1.epeler', "Vous pouvez épeler, s'il vous plaît ?", 'Can you spell it, please?', { pic: '🔤' });
I(U1, 'u1.pardon', 'Pardon ?', "Sorry? (I didn't hear)", { pic: '👂' });
I(U1, 'u1.prenom', 'le prénom', 'first name', { kind: 'noun', g: 'm', pic: '🪪' });
I(U1, 'u1.nom', 'le nom de famille', 'last name', { kind: 'noun', g: 'm', pic: '📛' });
I(U1, 'u1.ville', 'la ville', 'city', { kind: 'noun', g: 'f', pic: '🏙️' });
I(U1, 'u1.aigu', "l'accent aigu", 'acute accent (é)', { kind: 'noun', g: 'm', pic: '↗️' });
I(U1, 'u1.grave', "l'accent grave", 'grave accent (è, à, ù)', { kind: 'noun', g: 'm', pic: '↘️' });
I(U1, 'u1.cedille', 'la cédille', 'cedilla (ç)', { kind: 'noun', g: 'f', pic: 'Ç' });
I(U1, 'u1.votrenom', "Votre nom, s'il vous plaît ?", 'Your name, please?', { pic: '📝' });
I(U1, 'u1.parfait', 'Parfait.', 'Perfect.', { pic: '✅' });

I(U1, 'u1.svp', "s'il vous plaît", 'please (polite)', { pic: '🙏', grp: 'please' });
I(U1, 'u1.stp', "s'il te plaît", 'please (to a friend)', { pic: '🤝', grp: 'please' });
I(U1, 'u1.comprendspas', 'Je ne comprends pas.', "I don't understand.", { pic: '🤔' });
I(U1, 'u1.repeter', 'Vous pouvez répéter ?', 'Can you repeat that?', { pic: '🔁' });
I(U1, 'u1.commentdit', 'Comment dit-on « book » en français ?', 'How do you say "book" in French?', { pic: '💬' });
I(U1, 'u1.camera', 'Allumez la caméra !', 'Turn on the camera!', { pic: '📷' });
I(U1, 'u1.retard', 'Je serai en retard.', 'I will be late.', { pic: '⏰' });
I(U1, 'u1.cours', 'Nous avons cours maintenant.', 'We have class now.', { pic: '🏫' });
I(U1, 'u1.ouetesvous', 'Où êtes-vous ?', 'Where are you? (polite)', { pic: '📍' });
I(U1, 'u1.mercibeaucoup', 'Merci beaucoup !', 'Thank you very much!', { pic: '💐', grp: 'thanks' });

I(U1, 'u1.atous', 'Bonjour à tous !', 'Hello, everyone!');
I(U1, 'u1.oncommence', 'On commence !', "Let's start!");
I(U1, 'u1.pause', 'la pause', 'the break', { kind: 'noun', g: 'f', pic: '☕' });
I(U1, 'u1.atoutalheure', "À tout à l'heure !", 'See you later (today)!', { grp: 'bye' });

/* ============ UNIT 2 — Pays et nationalités ============ */
const U2 = 'u2';
I(U2, 'u2.france', 'la France', 'France', { kind: 'noun', g: 'f', pic: '🇫🇷' });
I(U2, 'u2.iran', "l'Iran", 'Iran', { kind: 'noun', g: 'm', pic: '🇮🇷' });
I(U2, 'u2.canada', 'le Canada', 'Canada', { kind: 'noun', g: 'm', pic: '🇨🇦' });
I(U2, 'u2.allemagne', "l'Allemagne", 'Germany', { kind: 'noun', g: 'f', pic: '🇩🇪' });
I(U2, 'u2.italie', "l'Italie", 'Italy', { kind: 'noun', g: 'f', pic: '🇮🇹' });
I(U2, 'u2.royaumeuni', 'le Royaume-Uni', 'the United Kingdom', { kind: 'noun', g: 'm', pic: '🇬🇧' });
I(U2, 'u2.japon', 'le Japon', 'Japan', { kind: 'noun', g: 'm', pic: '🇯🇵' });
I(U2, 'u2.etatsunis', 'les États-Unis', 'the United States', { kind: 'noun', g: 'm', pl: true, pic: '🇺🇸' });
I(U2, 'u2.bresil', 'le Brésil', 'Brazil', { kind: 'noun', g: 'm', pic: '🇧🇷' });
I(U2, 'u2.espagne', "l'Espagne", 'Spain', { kind: 'noun', g: 'f', pic: '🇪🇸' });

I(U2, 'u2.jhabite', "J'habite à Téhéran.", 'I live in Tehran.');
I(U2, 'u2.tuhabites', 'Tu habites où ?', 'Where do you live? (to a friend)', { alt: ['Où habites-tu ?'] });
I(U2, 'u2.voushabitez', 'Vous habitez où ?', 'Where do you live? (polite)', { grp: 'wherelive' });
I(U2, 'u2.ilhabite', 'Il habite au Canada.', 'He lives in Canada.');
I(U2, 'u2.noushabitons', 'Nous habitons en Iran.', 'We live in Iran.');
I(U2, 'u2.ilshabitent', 'Ils habitent aux États-Unis.', 'They live in the United States.');
I(U2, 'u2.enfrance', 'en France', 'in France', { grp: 'inplace' });
I(U2, 'u2.aucanada', 'au Canada', 'in Canada', { grp: 'inplace' });
I(U2, 'u2.auxeu', 'aux États-Unis', 'in the United States', { grp: 'inplace' });
I(U2, 'u2.aparis', 'à Paris', 'in Paris', { grp: 'inplace' });

I(U2, 'u2.iranien', 'iranien', 'Iranian', { kind: 'nat', fem: 'iranienne', pic: '🇮🇷' });
I(U2, 'u2.francais', 'français', 'French', { kind: 'nat', fem: 'française', pic: '🇫🇷' });
I(U2, 'u2.allemand', 'allemand', 'German', { kind: 'nat', fem: 'allemande', pic: '🇩🇪' });
I(U2, 'u2.italien', 'italien', 'Italian', { kind: 'nat', fem: 'italienne', pic: '🇮🇹' });
I(U2, 'u2.anglais', 'anglais', 'English (nationality)', { kind: 'nat', fem: 'anglaise', pic: '🇬🇧', grp: 'english' });
I(U2, 'u2.canadien', 'canadien', 'Canadian', { kind: 'nat', fem: 'canadienne', pic: '🇨🇦' });
I(U2, 'u2.americain', 'américain', 'American', { kind: 'nat', fem: 'américaine', pic: '🇺🇸' });
I(U2, 'u2.espagnol', 'espagnol', 'Spanish', { kind: 'nat', fem: 'espagnole', pic: '🇪🇸' });
I(U2, 'u2.bresilien', 'brésilien', 'Brazilian', { kind: 'nat', fem: 'brésilienne', pic: '🇧🇷' });
I(U2, 'u2.japonais', 'japonais', 'Japanese', { kind: 'nat', fem: 'japonaise', pic: '🇯🇵' });

I(U2, 'u2.douviens', "D'où viens-tu ?", 'Where are you from? (to a friend)', { alt: ["Tu viens d'où ?"] });
I(U2, 'u2.douvenez', "D'où venez-vous ?", 'Where are you from? (polite)', { grp: 'wherefrom' });
I(U2, 'u2.viensiran', "Je viens d'Iran.", 'I come from Iran.', { grp: 'comefrom' });
I(U2, 'u2.viensfrance', 'Je viens de France.', 'I come from France.', { grp: 'comefrom' });
I(U2, 'u2.nationalite', 'De quelle nationalité es-tu ?', "What's your nationality? (to a friend)");
I(U2, 'u2.langues', 'Tu parles quelles langues ?', 'Which languages do you speak?');
I(U2, 'u2.persan', 'le persan', 'Persian (the language)', { kind: 'noun', g: 'm' });
I(U2, 'u2.langlais', "l'anglais", 'English (the language)', { kind: 'noun', g: 'm', grp: 'english' });
I(U2, 'u2.unpeu', 'un peu', 'a little', { kind: 'word', pic: '🤏' });
I(U2, 'u2.jeparle', 'Je parle persan et anglais.', 'I speak Persian and English.');

I(U2, 'u2.quelage', 'Quel âge as-tu ?', 'How old are you? (to a friend)', { alt: ['Tu as quel âge ?'] });
I(U2, 'u2.quelagevous', 'Quel âge avez-vous ?', 'How old are you? (polite)', { grp: 'howold' });
I(U2, 'u2.jai25', "J'ai vingt-cinq ans.", 'I am 25 years old.', { why: 'Age uses avoir: j’ai 25 ans — never « je suis 25 ans ».' });
I(U2, 'u2.ila30', 'Il a trente ans.', 'He is 30.');
I(U2, 'u2.elle26', 'Elle a vingt-six ans.', 'She is 26.');
I(U2, 'u2.vingt', 'vingt', 'twenty (20)', { kind: 'number' });
I(U2, 'u2.trente', 'trente', 'thirty (30)', { kind: 'number' });
I(U2, 'u2.dixhuit', 'dix-huit', 'eighteen (18)', { kind: 'number' });

I(U2, 'u2.mais', 'mais', 'but', { kind: 'word' });
I(U2, 'u2.cafelangues', 'le café des langues', 'language-exchange café', { kind: 'noun', g: 'm', pic: '☕' });
I(U2, 'u2.super', 'Super !', 'Great!', { pic: '🎉' });
I(U2, 'u2.mamere', 'ma mère', 'my mother', { kind: 'noun', g: 'f', pic: '👩‍👦' });

/* ============ UNIT 3 — Les nombres partout ============ */
const U3 = 'u3';
I(U3, 'u3.zero', 'zéro', 'zero (0)', { kind: 'number' });
I(U3, 'u3.dix', 'dix', 'ten (10)', { kind: 'number' });
I(U3, 'u3.quarante', 'quarante', 'forty (40)', { kind: 'number' });
I(U3, 'u3.cinquante', 'cinquante', 'fifty (50)', { kind: 'number' });
I(U3, 'u3.soixante', 'soixante', 'sixty (60)', { kind: 'number' });
I(U3, 'u3.etun', 'vingt et un', 'twenty-one (21)', { kind: 'number', why: '21, 31, 41, 51, 61 take « et un ».' });
I(U3, 'u3.soixantedix', 'soixante-dix', 'seventy (70 = 60 + 10)', { kind: 'number' });
I(U3, 'u3.soixanteetonze', 'soixante et onze', 'seventy-one (71)', { kind: 'number' });
I(U3, 'u3.quatrevingts', 'quatre-vingts', 'eighty (80 = 4 × 20)', { kind: 'number' });
I(U3, 'u3.quatrevingtdix', 'quatre-vingt-dix', 'ninety (90 = 4 × 20 + 10)', { kind: 'number' });
I(U3, 'u3.cent', 'cent', 'one hundred (100)', { kind: 'number' });
I(U3, 'u3.deuxcents', 'deux cents', 'two hundred (200)', { kind: 'number' });
I(U3, 'u3.mille', 'mille', 'one thousand (1000)', { kind: 'number' });
I(U3, 'u3.annee', 'deux mille vingt-six', '2026 (the year)', { kind: 'number' });
I(U3, 'u3.numero', 'le numéro de téléphone', 'phone number', { kind: 'noun', g: 'm', pic: '📱' });
I(U3, 'u3.cestquoi', "C'est quoi, ton numéro ?", "What's your number?");
I(U3, 'u3.apres', 'Pardon, après ?', 'Sorry, what comes after?');
I(U3, 'u3.dacc', "D'accord.", 'OK.', { pic: '👍' });
I(U3, 'u3.combien', 'Ça coûte combien ?', 'How much is it?', { pic: '🏷️' });
I(U3, 'u3.cafait', 'Ça fait trois euros.', "That's three euros.");
I(U3, 'u3.euro', 'un euro', 'one euro', { kind: 'noun', g: 'm', pic: '💶' });
I(U3, 'u3.cher', "C'est cher !", "It's expensive!", { pic: '💸' });
I(U3, 'u3.pascher', "Ce n'est pas cher.", "It's not expensive.", { grp: 'price' });
I(U3, 'u3.cafe', 'un café', 'a coffee', { kind: 'noun', g: 'm', pic: '☕' });
I(U3, 'u3.the', 'un thé', 'a tea', { kind: 'noun', g: 'm', pic: '🍵' });
I(U3, 'u3.croissant', 'un croissant', 'a croissant', { kind: 'noun', g: 'm', pic: '🥐' });
I(U3, 'u3.billet', 'un billet', 'a ticket', { kind: 'noun', g: 'm', pic: '🎫' });

/* ============ UNIT 4 — Mes verbes de base ============ */
const U4 = 'u4';
I(U4, 'u4.jesuis', 'je suis', 'I am', { kind: 'conj' });
I(U4, 'u4.tues', 'tu es', 'you are (friend)', { kind: 'conj' });
I(U4, 'u4.ilest', 'il est / elle est', 'he is / she is', { kind: 'conj' });
I(U4, 'u4.noussommes', 'nous sommes', 'we are', { kind: 'conj' });
I(U4, 'u4.vousetes', 'vous êtes', 'you are (polite / plural)', { kind: 'conj' });
I(U4, 'u4.ilssont', 'ils sont / elles sont', 'they are', { kind: 'conj' });
I(U4, 'u4.fatigue', 'fatigué', 'tired', { kind: 'word', fem: 'fatiguée', pic: '😴' });
I(U4, 'u4.content', 'content', 'happy, pleased', { kind: 'word', fem: 'contente', pic: '😄' });
I(U4, 'u4.enretard', 'en retard', 'late', { kind: 'word', pic: '⏰' });
I(U4, 'u4.enavance', 'en avance', 'early', { kind: 'word', pic: '🕰️' });

I(U4, 'u4.jai', "j'ai", 'I have', { kind: 'conj' });
I(U4, 'u4.tuas', 'tu as', 'you have (friend)', { kind: 'conj' });
I(U4, 'u4.ila', 'il a / elle a', 'he has / she has', { kind: 'conj' });
I(U4, 'u4.nousavons', 'nous avons', 'we have', { kind: 'conj' });
I(U4, 'u4.vousavez', 'vous avez', 'you have (polite / plural)', { kind: 'conj' });
I(U4, 'u4.ilsont', 'ils ont / elles ont', 'they have', { kind: 'conj', why: 'ils‿ont: you hear a z sound (liaison). ils sont: an s sound.' });
I(U4, 'u4.faim', "J'ai faim.", "I'm hungry.", { pic: '🍽️' });
I(U4, 'u4.soif', "J'ai soif.", "I'm thirsty.", { pic: '🥤' });
I(U4, 'u4.frere', 'un frère', 'a brother', { kind: 'noun', g: 'm', pic: '👦' });
I(U4, 'u4.soeur', 'une sœur', 'a sister', { kind: 'noun', g: 'f', pic: '👧' });

I(U4, 'u4.jevais', 'je vais', 'I go', { kind: 'conj' });
I(U4, 'u4.tuvas', 'tu vas', 'you go (friend)', { kind: 'conj' });
I(U4, 'u4.ilva', 'il va / elle va', 'he goes / she goes', { kind: 'conj' });
I(U4, 'u4.nousallons', 'nous allons', 'we go', { kind: 'conj' });
I(U4, 'u4.vousallez', 'vous allez', 'you go (polite / plural)', { kind: 'conj' });
I(U4, 'u4.ilsvont', 'ils vont / elles vont', 'they go', { kind: 'conj' });
I(U4, 'u4.aucafe', 'au café', 'to the café', { pic: '☕' });
I(U4, 'u4.alecole', "à l'école", 'to school', { pic: '🏫' });
I(U4, 'u4.aucinema', 'au cinéma', 'to the cinema', { pic: '🎬' });
I(U4, 'u4.bonneidee', 'Bonne idée !', 'Good idea!', { pic: '💡' });

I(U4, 'u4.jefais', 'je fais', 'I do / I make', { kind: 'conj' });
I(U4, 'u4.ilfait', 'il fait / elle fait', 'he does / she does', { kind: 'conj' });
I(U4, 'u4.nousfaisons', 'nous faisons', 'we do', { kind: 'conj' });
I(U4, 'u4.vousfaites', 'vous faites', 'you do (polite / plural)', { kind: 'conj', why: 'vous faites — not « vous faisez ».' });
I(U4, 'u4.ilsfont', 'ils font / elles font', 'they do', { kind: 'conj' });
I(U4, 'u4.sport', 'faire du sport', 'to do sport', { pic: '🏃' });
I(U4, 'u4.courses', 'faire les courses', 'to do the grocery shopping', { pic: '🛒' });
I(U4, 'u4.cuisine', 'faire la cuisine', 'to cook', { pic: '🍳' });
I(U4, 'u4.questcequetufais', "Qu'est-ce que tu fais ?", 'What are you doing?');
I(U4, 'u4.jogging', 'faire du jogging', 'to go jogging', { pic: '👟' });

I(U4, 'u4.jeprends', 'je prends', "I take / I'll have", { kind: 'conj' });
I(U4, 'u4.nousprenons', 'nous prenons', 'we take', { kind: 'conj' });
I(U4, 'u4.ilsprennent', 'ils prennent', 'they take', { kind: 'conj' });
I(U4, 'u4.jemets', 'je mets', 'I put', { kind: 'conj' });
I(U4, 'u4.nousmettons', 'nous mettons', 'we put', { kind: 'conj' });
I(U4, 'u4.train', 'le train', 'the train', { kind: 'noun', g: 'm', pic: '🚆' });
I(U4, 'u4.petitdej', 'le petit-déjeuner', 'breakfast', { kind: 'noun', g: 'm', pic: '🥞' });
I(U4, 'u4.table', 'mettre la table', 'to set the table', { pic: '🍽️' });
I(U4, 'u4.sac', 'mon sac', 'my bag', { kind: 'noun', g: 'm', pic: '🎒' });
I(U4, 'u4.ici', 'ici', 'here', { kind: 'word', pic: '📍' });

I(U4, 'u4.parler', 'parler', 'to speak', { kind: 'verb', pic: '🗣️' });
I(U4, 'u4.aimer', 'aimer', 'to like / to love', { kind: 'verb', pic: '❤️' });
I(U4, 'u4.travailler', 'travailler', 'to work', { kind: 'verb', pic: '💼' });
I(U4, 'u4.etudier', 'étudier', 'to study', { kind: 'verb', pic: '📚' });
I(U4, 'u4.manger', 'manger', 'to eat', { kind: 'verb', pic: '🍝', why: 'nous mangeons: keep the e after g.' });
I(U4, 'u4.regarder', 'regarder', 'to watch', { kind: 'verb', pic: '📺' });
I(U4, 'u4.chanter', 'chanter', 'to sing', { kind: 'verb', pic: '🎤' });
I(U4, 'u4.danser', 'danser', 'to dance', { kind: 'verb', pic: '💃' });
I(U4, 'u4.ecouter', 'écouter', 'to listen', { kind: 'verb', pic: '🎧' });
I(U4, 'u4.habiter', 'habiter', 'to live (somewhere)', { kind: 'verb', pic: '🏠' });

I(U4, 'u4.jeveux', 'Je veux un café.', 'I want a coffee.', { pic: '☕', tags: ['verb-forms'], source: 'guide-v3 §5.7', say: 'Je veux un café' });
I(U4, 'u4.tuveux', 'Tu veux venir ?', 'Do you want to come?', { tags: ['verb-forms'], source: 'guide-v3 §5.7', say: 'Tu veux venir' });
I(U4, 'u4.nousvoulons', 'Nous voulons étudier.', 'We want to study.', { tags: ['verb-forms'], source: 'guide-v3 §5.7', say: 'Nous voulons étudier' });
I(U4, 'u4.jevien', 'Je viens demain.', "I'm coming tomorrow.", { tags: ['verb-forms'], source: 'guide-v3 §5.7', say: 'Je viens demain' });
I(U4, 'u4.ilsviennent', 'Ils viennent à dix heures.', 'They come at ten.', { tags: ['verb-forms'], source: 'guide-v3 §5.7', say: 'Ils viennent à dix heures' });
I(U4, 'u4.mangeons', 'Nous mangeons à midi.', 'We eat at noon.', { tags: ['er-spelling'], source: 'guide-v3 §6.5', say: 'Nous mangeons à midi' });
I(U4, 'u4.appelle', "J'appelle Léa.", 'I call Léa.', { tags: ['er-spelling'], source: 'guide-v3 §6.5', say: "J'appelle Léa" });
I(U4, 'u4.achete', "J'achète un café.", 'I buy a coffee.', { pic: '🥐', tags: ['er-spelling'], source: 'guide-v3 §6.5', say: "J'achète un café" });
I(U4, 'u4.appellons', 'Nous appelons Marc.', 'We call Marc.', { tags: ['er-spelling'], source: 'guide-v3 §6.5', say: 'Nous appelons Marc' });
I(U4, 'u4.nageons', 'Nous nageons.', 'We swim.', { pic: '🏊', tags: ['er-spelling'], source: 'guide-v3 §6.5', say: 'Nous nageons' });

I(U4, 'u4.pasfatigue', 'Je ne suis pas fatigué.', "I'm not tired.");
I(U4, 'u4.pasparis', "Je n'habite pas à Paris.", "I don't live in Paris.", { why: "ne → n' before a vowel or h." });
I(U4, 'u4.pasallemand', 'Il ne parle pas allemand.', "He doesn't speak German.");
I(U4, 'u4.pasfaim', "Nous n'avons pas faim.", "We're not hungry.");
I(U4, 'u4.pascinema', 'Tu ne vas pas au cinéma ?', "Aren't you going to the cinema?");
I(U4, 'u4.pasthe', "Elle n'aime pas le thé.", "She doesn't like tea.");
I(U4, 'u4.nonmerci', 'Non, merci.', 'No, thank you.', { pic: '🙅' });
I(U4, 'u4.pasdutout', 'Pas du tout !', 'Not at all!');

export const SPEAKERS = ['Prof', 'Ali', 'Parsa', 'Léa', 'Emma', 'Sara', 'Nina', 'Marc', 'Secrétaire', 'Serveur', 'Serveuse', 'Coco', 'Frank'];

/* ============ Units and nodes ============ */

const unit1 = {
  id: 'u1', title: 'Premiers contacts', emoji: '👋', topic: 'Greetings, names, spelling, class phrases',
  can: 'Je peux saluer, me présenter, épeler mon nom et me débrouiller en classe.',
  classRef: 'Classe : unités 0, 1 et 2 (13–23 sept.)',
  guide: {
    notes: [
      'Bonjour (daytime) · Bonsoir (evening) · Salut / Coucou (friends only).',
      'tu = a friend, a classmate · vous = the teacher, someone you don’t know, or several people.',
      "Je m'appelle… : je + me → m' before a vowel. « appeler » has two p, but vous vous appelez has one l.",
      'Enchanté (man) / Enchantée (woman): same sound.',
      'Accents matter: a (has) ≠ à (to), ou (or) ≠ où (where).',
      'Letters that trip people up: E [ə] vs I [i], G [ʒe] vs J [ʒi], U [y].'
    ],
    edito: 'Édito A1 — unité 0 « Bienvenue ! » et unité 1 « Je suis… » (chapter references only).'
  },
  nodes: [
    {
      id: 'u1.l1', kind: 'lesson', title: 'Saluer et partir', topic: 'Hello and goodbye',
      items: ['u1.bonjour', 'u1.bonsoir', 'u1.salut', 'u1.coucou', 'u1.aurevoir', 'u1.abientot', 'u1.aplus', 'u1.ademain', 'u1.bonnejournee', 'u1.bonnesoiree'],
      sentences: [
        { fr: 'Salut, Léa !', en: 'Hi, Léa!', uses: ['u1.salut'] },
        { fr: 'Au revoir, Parsa !', en: 'Goodbye, Parsa!', uses: ['u1.aurevoir'] },
        { fr: 'À demain, Emma !', en: 'See you tomorrow, Emma!', uses: ['u1.ademain'] },
        { fr: 'Bonne soirée, Ali !', en: 'Have a nice evening, Ali!', uses: ['u1.bonnesoiree'] }
      ],
      gaps: [
        { fr: 'Au ___ !', ans: 'revoir', opts: ['bientôt', 'demain'], en: 'Goodbye!', uses: ['u1.aurevoir'] },
        { fr: 'À ___ !', ans: 'bientôt', opts: ['revoir', 'journée'], en: 'See you soon!', uses: ['u1.abientot'] },
        { fr: 'Bonne ___ !', ans: 'journée', opts: ['soirée', 'demain'], en: 'Have a nice day! (it’s 10 a.m.)', uses: ['u1.bonnejournee'] }
      ],
      replies: [
        { sit: 'It is 9 p.m. You walk into a café.', ans: 'Bonsoir !', opts: ['Bonne journée !', 'Au revoir !'], uses: ['u1.bonsoir'] },
        { sit: 'Class is over. You will see everyone tomorrow.', ans: 'À demain !', opts: ['Bonjour !', 'Bonsoir !'], uses: ['u1.ademain'] },
        { sit: 'You leave a bakery at 10 a.m.', ans: 'Bonne journée !', opts: ['Bonne soirée !', 'Bonsoir !'], uses: ['u1.bonnejournee'] },
        { ctx: [{ s: 'Léa', fr: 'Coucou, Ali !' }], sit: 'Your friend Léa texts you.', ans: 'Coucou, Léa !', opts: ['Bonsoir, madame !', 'Au revoir, Léa !'], uses: ['u1.coucou'] },
        { ctx: [{ s: 'Parsa', fr: 'À plus !' }], sit: 'A classmate leaves.', ans: 'Salut, à plus !', opts: ['Bonjour, à plus !', 'Enchanté, à plus !'], uses: ['u1.aplus', 'u1.salut'] }
      ],
      minimal: [{ a: 'Bonjour !', b: 'Bonsoir !', uses: ['u1.bonjour', 'u1.bonsoir'] }],
      speak: ['Bonjour !', 'Bonne journée !', 'Au revoir !']
    },
    {
      id: 'u1.l2', kind: 'lesson', title: 'Demander des nouvelles', topic: 'How are you?',
      items: ['u1.cava', 'u1.commentcava', 'u1.commentallezvous', 'u1.jevaisbien', 'u1.tresbien', 'u1.pasmal', 'u1.canevapas', 'u1.ettoi', 'u1.etvous', 'u1.merci'],
      sentences: [
        { fr: 'Ça va bien, merci.', en: "I'm fine, thanks.", uses: ['u1.merci'] },
        { fr: 'Je vais bien, et toi ?', en: "I'm fine, and you?", uses: ['u1.jevaisbien', 'u1.ettoi'], distract: ['vous', 'va'] },
        { fr: 'Très bien, merci. Et vous ?', en: 'Very well, thanks. And you? (polite)', uses: ['u1.tresbien', 'u1.etvous'], distract: ['toi', 'vais'] },
        { fr: 'Salut ! Ça va ?', en: 'Hi! All good?', uses: ['u1.cava'] }
      ],
      gaps: [
        { ctx: [{ s: 'Léa', fr: 'Comment ça va ?' }], fr: 'Je ___ bien, merci !', ans: 'vais', opts: ['va', 'suis'], en: "I'm fine, thanks!", uses: ['u1.jevaisbien', 'u1.commentcava'] },
        { ctx: [{ s: 'Prof', fr: 'Bonjour, Ali !' }], fr: 'Bonjour, madame ! Comment ___-vous ?', ans: 'allez', opts: ['allons', 'vas'], en: 'Hello, madam! How are you?', uses: ['u1.commentallezvous'] },
        { fr: 'Moi, ça va. Et ___ ?', ans: 'toi', opts: ['tu', 'te'], en: "I'm good. And you? (to a friend)", uses: ['u1.ettoi'] }
      ],
      replies: [
        { ctx: [{ s: 'Prof', fr: 'Comment allez-vous ?' }], sit: 'Your teacher asks you.', ans: 'Très bien, merci. Et vous ?', opts: ['Très bien, merci. Et toi ?', 'Salut ! Ça va ?'], uses: ['u1.etvous', 'u1.tresbien'], why: 'The teacher says vous, so you answer with vous.' },
        { ctx: [{ s: 'Parsa', fr: 'Ça va ?' }], sit: 'A classmate asks you.', ans: 'Ça va, et toi ?', opts: ['Comment allez-vous ?', 'Au revoir !'], uses: ['u1.cava'] },
        { ctx: [{ s: 'Léa', fr: 'Ça va, Ali ?' }], sit: 'You have a bad headache.', ans: 'Ça ne va pas.', opts: ['Très bien, merci.', 'Bonne journée !'], uses: ['u1.canevapas'] },
        { ctx: [{ s: 'Emma', fr: 'Comment ça va ?' }], sit: 'Your day is OK, nothing special.', ans: 'Pas mal, merci !', opts: ['Ça ne va pas du tout.', 'Bonsoir, Emma !'], uses: ['u1.pasmal'] }
      ],
      speak: ['Ça va bien, merci.', 'Comment allez-vous ?']
    },
    {
      id: 'u1.l3', kind: 'lesson', title: 'Se présenter', topic: 'Names and introductions',
      items: ['u1.jemappelle', 'u1.tutappelles', 'u1.vousappelez', 'u1.moicest', 'u1.ilsappelle', 'u1.ellesappelle', 'u1.enchante', 'u1.enchantee', 'u1.madame', 'u1.monsieur'],
      sentences: [
        { fr: "Je m'appelle Ali.", en: 'My name is Ali.', uses: ['u1.jemappelle'], distract: ["t'appelles", "s'appelle"] },
        { fr: 'Comment vous appelez-vous ?', en: 'What is your name? (polite)', alt: ['Vous vous appelez comment ?'], uses: ['u1.vousappelez'] },
        { fr: "Bonjour, madame. Je m'appelle Ali.", en: 'Hello, madam. My name is Ali.', uses: ['u1.madame', 'u1.jemappelle'] },
        { fr: "Il s'appelle Parsa.", en: 'His name is Parsa.', uses: ['u1.ilsappelle'], distract: ['Elle', "m'appelle"] },
        { fr: 'Enchanté, monsieur !', en: 'Nice to meet you, sir! (Ali says it)', uses: ['u1.enchante', 'u1.monsieur'] }
      ],
      gaps: [
        { fr: 'Je ___ Ali.', ans: "m'appelle", opts: ["t'appelles", "s'appelle"], en: 'My name is Ali.', uses: ['u1.jemappelle'] },
        { fr: 'Comment ___ appelez-vous ?', ans: 'vous', opts: ['tu', 'te'], en: 'What is your name? (polite)', uses: ['u1.vousappelez'] },
        { fr: 'Tu ___ comment ?', ans: "t'appelles", opts: ["m'appelle", "s'appelle"], en: "What's your name? (to a friend)", uses: ['u1.tutappelles'] },
        { fr: 'Elle ___ Léa.', ans: "s'appelle", opts: ["m'appelle", "t'appelles"], en: 'Her name is Léa.', uses: ['u1.ellesappelle'] },
        { ctx: [{ s: 'Ali', fr: "Bonjour, je m'appelle Ali." }], sit: 'Léa (a woman) answers.', fr: '___, Ali !', ans: 'Enchantée', opts: ['Enchanté', 'Enchantés'], en: 'Nice to meet you, Ali! (Léa says it)', uses: ['u1.enchantee'], why: 'A woman writes Enchantée.' }
      ],
      replies: [
        { ctx: [{ s: 'Prof', fr: 'Comment vous appelez-vous ?' }], ans: "Je m'appelle Ali.", opts: ["Il s'appelle Ali.", "Tu t'appelles Ali."], uses: ['u1.jemappelle', 'u1.vousappelez'] },
        { ctx: [{ s: 'Parsa', fr: "Salut ! Moi, c'est Parsa." }], ans: "Enchanté ! Moi, c'est Ali.", opts: ["Au revoir ! Moi, c'est Ali.", "De rien ! Moi, c'est Ali."], uses: ['u1.moicest', 'u1.enchante'] },
        { ctx: [{ s: 'Léa', fr: "Tu t'appelles comment ?" }], ans: "Je m'appelle Ali, et toi ?", opts: ["Il s'appelle Ali, et toi ?", "Je m'appelle Ali, et vous, madame ?"], uses: ['u1.tutappelles'] }
      ],
      speak: ["Je m'appelle Ali.", 'Enchanté !', 'Comment vous appelez-vous ?']
    },
    { id: 'u1.d1', kind: 'drill', title: 'Sprint : saluer', domain: 'greet' },
    {
      id: 'u1.l4', kind: 'lesson', title: 'Épeler son nom', topic: 'The alphabet and spelling',
      items: ['u1.epeler', 'u1.pardon', 'u1.prenom', 'u1.nom', 'u1.ville', 'u1.aigu', 'u1.grave', 'u1.cedille', 'u1.votrenom', 'u1.parfait'],
      unlocks: ['letters'],
      sentences: [
        { fr: "Vous pouvez épeler, s'il vous plaît ?", en: 'Can you spell it, please?', uses: ['u1.epeler'] },
        { fr: "Mon prénom, c'est Ali.", en: 'My first name is Ali.', uses: ['u1.prenom'] },
        { fr: 'Téhéran, c’est une ville.', en: 'Tehran is a city.', uses: ['u1.ville'] }
      ],
      gaps: [
        { fr: "Mon ___, c'est Ali.", ans: 'prénom', opts: ['ville', 'cédille'], en: 'My first name is Ali.', uses: ['u1.prenom'] },
        { fr: 'É, c’est un E avec un accent ___.', ans: 'aigu', opts: ['grave', 'cédille'], en: 'É is an E with an acute accent.', uses: ['u1.aigu'] },
        { fr: 'Ç, c’est un C avec une ___.', ans: 'cédille', opts: ['accent', 'ville'], en: 'Ç is a C with a cedilla.', uses: ['u1.cedille'] },
        { fr: 'È, c’est un E avec un accent ___.', ans: 'grave', opts: ['aigu', 'cédille'], en: 'È is an E with a grave accent.', uses: ['u1.grave'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: "Votre nom, s'il vous plaît ?" }], ans: 'Nikkhah.', opts: ['Téhéran.', 'Parfait.'], uses: ['u1.votrenom', 'u1.nom'] },
        { ctx: [{ s: 'Secrétaire', fr: 'Pardon ? Vous pouvez épeler ?' }], ans: 'Oui, N, I, deux K, H, A, H.', opts: ['Oui, T, É, H, É, R, A, N.', 'Oui, merci !'], uses: ['u1.pardon', 'u1.epeler'] },
        { ctx: [{ s: 'Secrétaire', fr: 'A, L, I… Ali. Merci !' }], sit: 'The secretary got everything right.', ans: 'Parfait, merci !', opts: ['Pardon ?', 'Je ne comprends pas.'], uses: ['u1.parfait'] }
      ],
      spell: [
        { word: 'ALI', en: 'Ali', uses: ['u1.prenom'] },
        { word: 'LÉA', en: 'Léa', uses: ['u1.aigu'] },
        { word: 'PARSA', en: 'Parsa', uses: ['u1.prenom'] },
        { word: 'IRAN', en: 'Iran', uses: [] },
        { word: 'MERCI', en: 'thank you', uses: [] },
        { word: 'FRANÇAIS', en: 'French', uses: ['u1.cedille'] }
      ],
      letters: ['E', 'I', 'G', 'J', 'U', 'R'],
      minimal: [
        { a: 'tu', b: 'tout', enA: 'you', enB: 'all', uses: ['u1.prenom'] },
        { a: 'le', b: 'les', enA: 'the (one)', enB: 'the (several)', uses: ['u1.ville'] },
        { a: 'ou', b: 'où', enA: 'or', enB: 'where', uses: ['u1.grave'] }
      ],
      speak: ["Vous pouvez épeler, s'il vous plaît ?", 'Parfait.']
    },
    {
      id: 'u1.l5', kind: 'lesson', title: 'En classe', topic: 'Classroom survival phrases',
      items: ['u1.svp', 'u1.stp', 'u1.comprendspas', 'u1.repeter', 'u1.commentdit', 'u1.camera', 'u1.retard', 'u1.cours', 'u1.ouetesvous', 'u1.mercibeaucoup'],
      sentences: [
        { fr: 'Pardon, je ne comprends pas.', en: "Sorry, I don't understand.", uses: ['u1.comprendspas'] },
        { fr: "Vous pouvez répéter, s'il vous plaît ?", en: 'Can you repeat that, please?', uses: ['u1.repeter', 'u1.svp'], distract: ['te', 'tu'] },
        { fr: 'Je serai en retard.', en: 'I will be late.', uses: ['u1.retard'] },
        { fr: "Une minute, s'il te plaît !", en: 'One minute, please! (to a friend)', uses: ['u1.stp'], distract: ['vous'] }
      ],
      gaps: [
        { sit: 'To the teacher', fr: "S'il ___ plaît.", ans: 'vous', opts: ['te', 'tu'], en: 'Please. (to the teacher)', uses: ['u1.svp'] },
        { sit: 'To a friend', fr: "S'il ___ plaît.", ans: 'te', opts: ['vous', 'toi'], en: 'Please. (to a friend)', uses: ['u1.stp'] },
        { fr: 'Merci ___ !', ans: 'beaucoup', opts: ['bien', 'très'], en: 'Thank you very much!', uses: ['u1.mercibeaucoup'] },
        { fr: 'Nous avons cours ___.', ans: 'maintenant', opts: ['demain', 'bientôt'], en: 'We have class now.', uses: ['u1.cours'] }
      ],
      replies: [
        { sit: 'The teacher speaks too fast.', ans: 'Pardon, vous pouvez répéter ?', opts: ['Allumez la caméra !', 'Bonne soirée !'], uses: ['u1.repeter'] },
        { sit: 'Your bus is stuck in traffic. You text the class group.', ans: 'Je serai en retard.', opts: ['Nous avons cours maintenant.', 'Merci beaucoup !'], uses: ['u1.retard'] },
        { sit: 'You want the French word for "book".', ans: 'Comment dit-on « book » en français ?', opts: ['Où êtes-vous ?', 'Je serai en retard.'], uses: ['u1.commentdit'] },
        { ctx: [{ s: 'Prof', fr: 'Ali ? Où êtes-vous ?' }], sit: 'You are in class, but your camera is off.', ans: 'Je suis là ! Pardon.', opts: ['Allumez la caméra !', 'De rien.'], uses: ['u1.ouetesvous'] },
        { ctx: [{ s: 'Emma', fr: 'Voilà ton livre.' }], sit: 'Emma gives you your book.', ans: 'Merci beaucoup !', opts: ['De rien !', 'Allumez la caméra !'], uses: ['u1.mercibeaucoup'] }
      ],
      sorts: [{
        q: 'À qui dites-vous cela ?', buckets: ['🧑 À un ami', '👩‍🏫 À la professeure'],
        cards: [{ t: "s'il te plaît", b: 0 }, { t: "s'il vous plaît", b: 1 }, { t: 'Comment ça va ?', b: 0 }, { t: 'Comment allez-vous ?', b: 1 }, { t: 'Salut !', b: 0 }, { t: 'Et vous ?', b: 1 }, { t: 'Et toi ?', b: 0 }, { t: 'Vous pouvez répéter ?', b: 1 }],
        uses: ['u1.svp', 'u1.stp']
      }],
      speak: ['Je ne comprends pas.', 'Vous pouvez répéter ?', 'Merci beaucoup !']
    },
    {
      id: 'u1.l6', kind: 'story', title: 'Histoire : le premier cours', topic: 'Story: the first class',
      items: ['u1.atous', 'u1.oncommence', 'u1.pause', 'u1.atoutalheure', 'u1.derien'],
      sentences: [
        { fr: 'Bonjour à tous !', en: 'Hello, everyone!', uses: ['u1.atous'] },
        { fr: "C'est la pause !", en: "It's the break!", uses: ['u1.pause'] },
        { fr: "À tout à l'heure, Parsa !", en: 'See you later, Parsa!', uses: ['u1.atoutalheure'] }
      ],
      replies: [
        { ctx: [{ s: 'Emma', fr: 'Merci !' }], sit: 'You just lent Emma a pen.', ans: 'De rien.', opts: ['Merci !', 'Pardon ?'], uses: ['u1.derien'] },
        { ctx: [{ s: 'Prof', fr: 'Bon, on commence !' }], sit: 'The class starts.', ans: "D'accord !", opts: ['Bonne soirée !', 'À demain !'], uses: ['u1.oncommence'] }
      ],
      story: {
        title: 'Le premier jour du cours',
        lines: [
          { s: 'Prof', fr: "Bonjour à tous ! Je m'appelle Claire. Et vous, comment vous appelez-vous ?", en: 'Hello everyone! My name is Claire. And you, what are your names?' },
          { s: 'Ali', fr: "Bonjour, madame. Je m'appelle Ali.", en: 'Hello, madam. My name is Ali.' },
          { s: 'Prof', fr: 'Enchantée, Ali. Comment ça va ?', en: 'Nice to meet you, Ali. How are you?' },
          { s: 'Ali', fr: 'Ça va bien, merci. Et vous ?', en: "I'm fine, thanks. And you?" },
          { s: 'Prof', fr: "Très bien, merci. Et toi, tu t'appelles comment ?", en: "Very well, thanks. And you, what's your name?" },
          { s: 'Parsa', fr: "Salut ! Je m'appelle Parsa.", en: 'Hi! My name is Parsa.' },
          { s: 'Ali', fr: 'Salut, Parsa ! Enchanté.', en: 'Hi, Parsa! Nice to meet you.' },
          { s: 'Prof', fr: "Bon, on commence ! À tout à l'heure pour la pause.", en: "OK, let's start! See you later for the break." }
        ],
        qs: [
          { q: "Comment s'appelle la professeure ?", ans: 'Claire', opts: ['Léa', 'Emma'], lines: [0] },
          { q: 'Comment va Ali ?', ans: 'Ça va bien.', opts: ['Ça ne va pas.', 'Pas du tout.'], lines: [3] },
          { q: 'Que dit Parsa ?', ans: "Salut ! Je m'appelle Parsa.", opts: ['Bonjour à tous !', 'À demain !'], lines: [5] }
        ]
      },
      speak: ["Bonjour à tous ! Je m'appelle Ali."]
    },
    { id: 'u1.d2', kind: 'drill', title: 'Sprint : alphabet', domain: 'letters' },
    { id: 'u1.cp', kind: 'checkpoint', title: 'Checkpoint : premiers contacts' }
  ]
};

const unit2 = {
  id: 'u2', title: 'Pays et nationalités', emoji: '🌍', topic: 'Countries, where you live, nationalities, languages, age',
  can: 'Je peux dire d’où je viens, où j’habite, ma nationalité, mes langues et mon âge.',
  classRef: 'Classe : unité 3 (19–22 sept. ; 8 nov.)',
  guide: {
    notes: [
      'en + feminine country or a country starting with a vowel: en France, en Iran, en Allemagne.',
      'au + masculine country: au Canada, au Japon, au Brésil · aux + plural: aux États-Unis.',
      'à + city, always: à Téhéran, à Chiraz, à Paris.',
      'Feminine nationality = masculine + e: allemand → allemande (you hear the d). -ien → -ienne: iranien → iranienne.',
      'Nationality uses être (je suis iranien) · age uses avoir (j’ai 30 ans).',
      'habiter: j’habite, tu habites, il habite, nous habitons, vous habitez, ils habitent.'
    ],
    edito: 'Édito A1 — unité 1 « Je suis… » (chapter reference only).'
  },
  nodes: [
    {
      id: 'u2.l1', kind: 'lesson', title: 'Les pays', topic: 'Countries and their article',
      items: ['u2.france', 'u2.iran', 'u2.canada', 'u2.allemagne', 'u2.italie', 'u2.royaumeuni', 'u2.japon', 'u2.etatsunis', 'u2.bresil', 'u2.espagne'],
      sentences: [
        { fr: "C'est le Brésil.", en: 'This is Brazil.', uses: ['u2.bresil'], distract: ['la', 'les'] },
        { fr: "C'est la France.", en: 'This is France.', uses: ['u2.france'], distract: ['le', 'les'] },
        { fr: "Téhéran, c'est l'Iran.", en: 'Tehran is Iran.', uses: ['u2.iran'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['le / l’ (masculin)', 'la / l’ (féminin)'],
        cards: [{ t: 'France', b: 1 }, { t: 'Canada', b: 0 }, { t: 'Japon', b: 0 }, { t: 'Italie', b: 1 }, { t: 'Brésil', b: 0 }, { t: 'Espagne', b: 1 }, { t: 'Allemagne', b: 1 }, { t: 'Iran', b: 0 }],
        uses: ['u2.france', 'u2.canada', 'u2.japon', 'u2.italie', 'u2.bresil', 'u2.espagne', 'u2.allemagne', 'u2.iran'],
        why: 'Most countries ending in -e are feminine (la France). Others are masculine (le Canada, l’Iran).'
      }],
      chooses: [
        { en: 'the United States', ans: 'les États-Unis', opts: ['le États-Unis', 'la États-Unis'], uses: ['u2.etatsunis'] },
        { en: 'the United Kingdom', ans: 'le Royaume-Uni', opts: ['la Royaume-Uni', 'les Royaume-Uni'], uses: ['u2.royaumeuni'] }
      ],
      speak: ["C'est la France.", "l'Allemagne"]
    },
    {
      id: 'u2.l2', kind: 'lesson', title: 'Où vivez-vous ?', topic: 'Where you live: en, au, aux, à',
      items: ['u2.jhabite', 'u2.tuhabites', 'u2.voushabitez', 'u2.ilhabite', 'u2.noushabitons', 'u2.ilshabitent', 'u2.enfrance', 'u2.aucanada', 'u2.auxeu', 'u2.aparis'],
      sentences: [
        { fr: "J'habite à Téhéran, en Iran.", en: 'I live in Tehran, in Iran.', uses: ['u2.jhabite'], distract: ['au', 'aux'] },
        { fr: 'Tu habites où ?', en: 'Where do you live? (to a friend)', alt: ['Où habites-tu ?'], uses: ['u2.tuhabites'] },
        { fr: 'Elle habite à Lyon, en France.', en: 'She lives in Lyon, in France.', uses: ['u2.enfrance'], distract: ['au'] },
        { fr: 'Ils habitent aux États-Unis.', en: 'They live in the United States.', uses: ['u2.ilshabitent', 'u2.auxeu'], distract: ['au', 'habite'] }
      ],
      gaps: [
        { fr: "J'habite ___ France.", ans: 'en', opts: ['au', 'à'], en: 'I live in France.', uses: ['u2.enfrance'], why: 'France is feminine → en.' },
        { fr: 'Il habite ___ Japon.', ans: 'au', opts: ['en', 'à'], en: 'He lives in Japan.', uses: ['u2.ilhabite', 'u2.aucanada'], why: 'le Japon is masculine → au.' },
        { fr: 'Elles habitent ___ États-Unis.', ans: 'aux', opts: ['au', 'en'], en: 'They live in the United States.', uses: ['u2.auxeu'], why: 'les États-Unis is plural → aux.' },
        { fr: 'Nous habitons ___ Chiraz.', ans: 'à', opts: ['en', 'au'], en: 'We live in Shiraz.', uses: ['u2.noushabitons', 'u2.aparis'], why: 'A city → à.' },
        { fr: 'Vous ___ où ?', ans: 'habitez', opts: ['habitons', 'habites'], en: 'Where do you live? (polite)', uses: ['u2.voushabitez'] },
        { fr: 'Ils ___ au Canada.', ans: 'habitent', opts: ['habite', 'habitons'], en: 'They live in Canada.', uses: ['u2.ilshabitent'] }
      ],
      replies: [
        { ctx: [{ s: 'Emma', fr: 'Tu habites où ?' }], ans: "J'habite à Téhéran.", opts: ["J'habite en Téhéran.", "J'habite au Téhéran."], uses: ['u2.jhabite', 'u2.tuhabites'] },
        { ctx: [{ s: 'Secrétaire', fr: 'Vous habitez où, monsieur ?' }], ans: "J'habite en Iran, à Chiraz.", opts: ["J'habite au Iran, à Chiraz.", "J'habite à Iran, en Chiraz."], uses: ['u2.voushabitez'] }
      ],
      sorts: [{
        q: 'J’habite… : en, au, aux ou à ?', buckets: ['en', 'au', 'aux', 'à'],
        cards: [{ t: 'France', b: 0 }, { t: 'Iran', b: 0 }, { t: 'Canada', b: 1 }, { t: 'Japon', b: 1 }, { t: 'États-Unis', b: 2 }, { t: 'Paris', b: 3 }, { t: 'Téhéran', b: 3 }, { t: 'Allemagne', b: 0 }, { t: 'Brésil', b: 1 }],
        uses: ['u2.enfrance', 'u2.aucanada', 'u2.auxeu', 'u2.aparis']
      }],
      conj: ['habiter'],
      conjItems: { habiter: { je: 'u2.jhabite', tu: 'u2.tuhabites', il: 'u2.ilhabite', elle: 'u2.ilhabite', nous: 'u2.noushabitons', vous: 'u2.voushabitez', ils: 'u2.ilshabitent', elles: 'u2.ilshabitent' } },
      speak: ["J'habite à Téhéran, en Iran.", 'Tu habites où ?']
    },
    {
      id: 'u2.l3', kind: 'lesson', title: 'Les nationalités', topic: 'Nationalities, masculine and feminine', matchSide: 'fem',
      items: ['u2.iranien', 'u2.francais', 'u2.allemand', 'u2.italien', 'u2.anglais', 'u2.canadien', 'u2.americain', 'u2.espagnol', 'u2.bresilien', 'u2.japonais'],
      sentences: [
        { fr: 'Je suis iranien.', en: 'I am Iranian. (Ali)', uses: ['u2.iranien'], distract: ['iranienne'] },
        { fr: 'Elle est française.', en: 'She is French.', uses: ['u2.francais'], distract: ['français'] },
        { fr: 'Tu es canadienne ?', en: 'Are you Canadian? (to a woman)', uses: ['u2.canadien'], distract: ['canadien'] }
      ],
      gaps: [
        { fr: 'Marie est de Paris. Elle est ___.', ans: 'française', opts: ['français', 'italienne'], en: 'Marie is from Paris. She is French.', uses: ['u2.francais'] },
        { fr: 'John est de Manchester. Il est ___.', ans: 'anglais', opts: ['anglaise', 'allemand'], en: 'John is from Manchester. He is English.', uses: ['u2.anglais'] },
        { fr: 'Sara est de Rome. Elle est ___.', ans: 'italienne', opts: ['italien', 'espagnole'], en: 'Sara is from Rome. She is Italian.', uses: ['u2.italien'] },
        { fr: 'Frank est de Stuttgart. Il est ___.', ans: 'allemand', opts: ['allemande', 'anglais'], en: 'Frank is from Stuttgart. He is German.', uses: ['u2.allemand'] },
        { fr: 'Ana est de Madrid. Elle est ___.', ans: 'espagnole', opts: ['espagnol', 'brésilienne'], en: 'Ana is from Madrid. She is Spanish.', uses: ['u2.espagnol'] },
        { fr: 'Pedro est de Rio. Il est ___.', ans: 'brésilien', opts: ['brésilienne', 'américain'], en: 'Pedro is from Rio. He is Brazilian.', uses: ['u2.bresilien'] },
        { fr: 'Yuki est de Tokyo. Elle est ___.', ans: 'japonaise', opts: ['japonais', 'américaine'], en: 'Yuki is from Tokyo. She is Japanese.', uses: ['u2.japonais'] },
        { fr: 'Tom est de New York. Il est ___.', ans: 'américain', opts: ['américaine', 'canadienne'], en: 'Tom is from New York. He is American.', uses: ['u2.americain'] }
      ],
      minimal: [
        { a: 'allemand', b: 'allemande', enA: 'German (m)', enB: 'German (f)', uses: ['u2.allemand'] },
        { a: 'italien', b: 'italienne', enA: 'Italian (m)', enB: 'Italian (f)', uses: ['u2.italien'] },
        { a: 'français', b: 'française', enA: 'French (m)', enB: 'French (f)', uses: ['u2.francais'] }
      ],
      speak: ['Je suis iranien.', 'Elle est française.']
    },
    { id: 'u2.d1', kind: 'drill', title: 'Sprint : en, au, aux, à', domain: 'places' },
    {
      id: 'u2.l4', kind: 'lesson', title: 'D’où et quelles langues', topic: 'Where you come from, languages',
      items: ['u2.douviens', 'u2.douvenez', 'u2.viensiran', 'u2.viensfrance', 'u2.nationalite', 'u2.langues', 'u2.persan', 'u2.langlais', 'u2.unpeu', 'u2.jeparle'],
      sentences: [
        { fr: "D'où viens-tu ?", en: 'Where are you from? (to a friend)', alt: ["Tu viens d'où ?"], uses: ['u2.douviens'] },
        { fr: "Je viens d'Iran, de Téhéran.", en: 'I come from Iran, from Tehran.', uses: ['u2.viensiran'] },
        { fr: 'Je parle persan et anglais.', en: 'I speak Persian and English.', uses: ['u2.jeparle', 'u2.persan', 'u2.langlais'], distract: ['parles', 'en'] },
        { fr: 'Je parle un peu français.', en: 'I speak a little French.', uses: ['u2.unpeu'], distract: ['peut', 'parles'] }
      ],
      gaps: [
        { fr: 'Je viens ___ France.', ans: 'de', opts: ['en', 'à'], en: 'I come from France.', uses: ['u2.viensfrance'], why: 'venir de + place.' },
        { ctx: [{ s: 'Prof', fr: "D'où venez-vous ?" }], fr: "Je viens ___ Téhéran.", ans: 'de', opts: ['à', 'en'], en: 'I come from Tehran.', uses: ['u2.douvenez'] },
        { fr: 'De quelle ___ es-tu ?', ans: 'nationalité', opts: ['ville', 'langue'], en: "What's your nationality?", uses: ['u2.nationalite'] },
        { fr: 'Tu parles quelles ___ ?', ans: 'langues', opts: ['villes', 'nationalité'], en: 'Which languages do you speak?', uses: ['u2.langues'] }
      ],
      replies: [
        { ctx: [{ s: 'Emma', fr: "D'où viens-tu ?" }], ans: "Je viens d'Iran.", opts: ["J'ai trente ans.", "Je m'appelle Ali."], uses: ['u2.douviens', 'u2.viensiran'] },
        { ctx: [{ s: 'Frank', fr: 'De quelle nationalité es-tu ?' }], ans: 'Je suis iranien.', opts: ['Je viens à Téhéran.', 'Je suis Téhéran.'], uses: ['u2.nationalite'] },
        { ctx: [{ s: 'Léa', fr: 'Tu parles quelles langues ?' }], ans: 'Persan, anglais et un peu français.', opts: ['Iranien, anglais et un peu France.', 'À Téhéran, en Iran.'], uses: ['u2.langues', 'u2.unpeu'], why: 'The language is le persan; the nationality is iranien.' }
      ],
      speak: ["Je viens d'Iran.", 'Je parle persan et anglais.']
    },
    {
      id: 'u2.l5', kind: 'lesson', title: 'L’âge', topic: 'Saying your age (avoir)',
      items: ['u2.quelage', 'u2.quelagevous', 'u2.jai25', 'u2.ila30', 'u2.elle26', 'u2.vingt', 'u2.trente', 'u2.dixhuit'],
      numbers: { list: [18, 20, 21, 22, 25, 26, 27, 30], age: true },
      sentences: [
        { fr: "J'ai vingt-cinq ans.", en: 'I am 25 years old.', uses: ['u2.jai25'], distract: ['suis', 'es'] },
        { fr: 'Quel âge as-tu ?', en: 'How old are you? (to a friend)', alt: ['Tu as quel âge ?'], uses: ['u2.quelage'] },
        { fr: 'Elle a vingt-six ans.', en: 'She is 26.', uses: ['u2.elle26'], distract: ['est'] },
        { fr: 'Il a trente ans.', en: 'He is 30.', uses: ['u2.ila30', 'u2.trente'], distract: ['est'] }
      ],
      gaps: [
        { fr: "J'___ vingt ans.", ans: 'ai', opts: ['suis', 'es'], en: 'I am 20.', uses: ['u2.vingt'], why: 'Age uses avoir.' },
        { fr: 'Tu ___ quel âge ?', ans: 'as', opts: ['es', 'a'], en: 'How old are you?', uses: ['u2.quelage'] },
        { ctx: [{ s: 'Secrétaire', fr: 'Quel âge avez-vous ?' }], fr: "J'ai ___ ans.", ans: 'dix-huit', opts: ['dix-huit ans', 'ans'], en: 'I am 18.', uses: ['u2.dixhuit', 'u2.quelagevous'] }
      ],
      replies: [
        { ctx: [{ s: 'Coco', fr: 'Quel âge as-tu, Frank ?' }], ans: "J'ai trente ans.", opts: ['Je suis trente ans.', 'Je suis trente.'], uses: ['u2.quelage'] },
        { ctx: [{ s: 'Prof', fr: 'Quel âge avez-vous ?' }], ans: "J'ai vingt-cinq ans.", opts: ['Tu as vingt-cinq ans.', 'Je suis vingt-cinq ans.'], uses: ['u2.quelagevous', 'u2.jai25'] }
      ],
      speak: ["J'ai trente ans.", 'Quel âge as-tu ?']
    },
    {
      id: 'u2.l6', kind: 'story', title: 'Histoire : au café des langues', topic: 'Story: the language café',
      items: ['u2.mais', 'u2.cafelangues', 'u2.super', 'u2.mamere'],
      sentences: [
        { fr: 'Ma mère habite au Canada.', en: 'My mother lives in Canada.', uses: ['u2.mamere'] },
        { fr: "J'habite à Lyon, mais ma mère habite au Canada.", en: 'I live in Lyon, but my mother lives in Canada.', uses: ['u2.mais', 'u2.mamere'] }
      ],
      replies: [
        { ctx: [{ s: 'Emma', fr: 'Ma mère habite au Canada.' }], ans: 'Ah, super !', opts: ['Ah, pardon ?', 'Ah, de rien !'], uses: ['u2.super'] },
        { sit: 'You invite a friend to practise French.', ans: 'On va au café des langues ?', opts: ['On va au café des pays ?', 'On va au langues café ?'], uses: ['u2.cafelangues'] }
      ],
      story: {
        title: 'Au café des langues',
        lines: [
          { s: 'Emma', fr: 'Salut ! Je suis Emma. Je suis française.', en: "Hi! I'm Emma. I'm French." },
          { s: 'Ali', fr: "Salut, Emma ! Moi, c'est Ali. Je suis iranien.", en: "Hi, Emma! I'm Ali. I'm Iranian." },
          { s: 'Emma', fr: 'Tu habites où ?', en: 'Where do you live?' },
          { s: 'Ali', fr: "J'habite à Téhéran, en Iran. Et toi ?", en: 'I live in Tehran, in Iran. And you?' },
          { s: 'Emma', fr: "J'habite à Lyon, en France. Mais ma mère habite au Canada.", en: 'I live in Lyon, in France. But my mother lives in Canada.' },
          { s: 'Ali', fr: 'Ah, super ! Quel âge as-tu ?', en: 'Oh, great! How old are you?' },
          { s: 'Emma', fr: "J'ai vingt-six ans. Et toi ?", en: "I'm 26. And you?" },
          { s: 'Ali', fr: "J'ai trente ans.", en: "I'm 30." }
        ],
        qs: [
          { q: "Quelle est la nationalité d'Emma ?", ans: 'Elle est française.', opts: ['Elle est iranienne.', 'Elle est canadienne.'], lines: [0] },
          { q: "Où habite la mère d'Emma ?", ans: 'Au Canada.', opts: ['À Lyon.', 'En Iran.'], lines: [4] },
          { q: "Quel âge a Ali ?", ans: 'Trente ans.', opts: ['Vingt-six ans.', 'Vingt ans.'], lines: [7] }
        ]
      },
      speak: ["Moi, c'est Ali. Je suis iranien."]
    },
    { id: 'u2.d2', kind: 'drill', title: 'Sprint : nationalités', domain: 'nat' },
    { id: 'u2.cp', kind: 'checkpoint', title: 'Checkpoint : pays et nationalités' }
  ]
};

const unit3 = {
  id: 'u3', title: 'Les nombres partout', emoji: '🔢', topic: 'Numbers 0–1000+, years, phone numbers, prices',
  can: 'Je peux comprendre et dire un âge, un prix, une année et un numéro de téléphone.',
  classRef: 'Classe : unité 4 (20 sept. ; 4 oct. ; 25 nov.)',
  numberCheck: { from: 0, to: 2100 },
  guide: {
    notes: [
      '0–16 are single words (zéro… seize). 17–19: dix-sept, dix-huit, dix-neuf.',
      '21, 31, 41, 51, 61 take « et un »: vingt et un. Other numbers use a hyphen: vingt-deux.',
      '70 = soixante-dix (60 + 10), 71 = soixante et onze, 80 = quatre-vingts (4 × 20), 81 = quatre-vingt-un, 90 = quatre-vingt-dix, 91 = quatre-vingt-onze.',
      'cent, deux cents (s), but deux cent un (no s). mille never takes an s: deux mille vingt-six.',
      'Phone numbers are read in pairs: 06 20 15 40 11 → zéro six, vingt, quinze, quarante, onze.',
      'Prices: 3,50 € → trois euros cinquante.',
      '70–99 stay in the review pool: the 21–99 sprint and the nombres 70–99 card keep them in play.'
    ],
    edito: 'Édito A1 — unités 0, 1 et 4 (number sections; chapter references only).'
  },
  nodes: [
    {
      id: 'u3.l1', kind: 'lesson', title: 'De 0 à 10', topic: 'Numbers 0–10',
      items: ['u3.zero', 'u3.dix'], numbers: { from: 0, to: 10 },
      sentences: [
        { fr: 'Elle a huit ans.', en: 'She is eight.', uses: [], distract: ['est'] },
        { fr: 'Il a six ans.', en: 'He is six.', uses: [], distract: ['est'] }
      ],
      gaps: [{ fr: 'Un, deux, ___, quatre, cinq.', ans: 'trois', opts: ['treize', 'six'], en: 'One, two, three, four, five.', uses: [] }],
      minimal: [{ a: 'deux', b: 'dix', uses: [] }, { a: 'six', b: 'dix', uses: ['u3.dix'] }, { a: 'cinq', b: 'sept', uses: [] }],
      chooses: [{ en: '0', ans: 'zéro', opts: ['dix', 'deux'], uses: ['u3.zero'] }],
      speak: ['un, deux, trois, quatre, cinq']
    },
    {
      id: 'u3.l2', kind: 'lesson', title: 'De 11 à 20', topic: 'Numbers 11–20',
      items: [], numbers: { from: 11, to: 20 },
      gaps: [{ fr: 'dix-sept, dix-huit, ___, vingt', ans: 'dix-neuf', opts: ['neuf', 'seize'], en: '17, 18, 19, 20', uses: [] }],
      minimal: [{ a: 'deux', b: 'douze', uses: [] }, { a: 'trois', b: 'treize', uses: [] }, { a: 'six', b: 'seize', uses: [] }, { a: 'quatre', b: 'quatorze', uses: [] }],
      sentences: [{ fr: "J'ai seize ans.", en: 'I am sixteen.', uses: [], distract: ['six', 'suis'] }],
      speak: ['onze, douze, treize, quatorze, quinze, seize']
    },
    { id: 'u3.d1', kind: 'drill', title: 'Sprint : 0–20', domain: 'num20' },
    {
      id: 'u3.l3', kind: 'lesson', title: 'De 21 à 69', topic: 'Numbers 21–69',
      items: ['u3.quarante', 'u3.cinquante', 'u3.soixante', 'u3.etun'], numbers: { from: 21, to: 69 },
      gaps: [
        { fr: 'trente et un, trente-deux, trente-___', ans: 'trois', opts: ['et trois', 'treize'], en: '31, 32, 33', uses: [] },
        { fr: 'vingt ___ un', ans: 'et', opts: ['-', 'de'], en: '21', uses: ['u3.etun'] },
        { fr: 'quarante, ___, soixante', ans: 'cinquante', opts: ['cinq', 'quinze'], en: '40, 50, 60', uses: ['u3.cinquante', 'u3.quarante', 'u3.soixante'] }
      ],
      sentences: [{ fr: 'Ma mère a cinquante-deux ans.', en: 'My mother is 52.', uses: ['u3.cinquante'] }],
      speak: ['vingt et un, trente et un, quarante et un']
    },
    {
      id: 'u3.l4', kind: 'lesson', title: 'De 70 à 99', topic: 'Numbers 70–99',
      items: ['u3.soixantedix', 'u3.soixanteetonze', 'u3.quatrevingts', 'u3.quatrevingtdix'], numbers: { from: 70, to: 99 },
      gaps: [
        { fr: '70 = soixante-___', ans: 'dix', opts: ['douze', 'sept'], en: '70 = 60 + 10', uses: ['u3.soixantedix'] },
        { fr: '80 = quatre-___', ans: 'vingts', opts: ['dix', 'huit'], en: '80 = 4 × 20', uses: ['u3.quatrevingts'] },
        { fr: '91 = quatre-vingt-___', ans: 'onze', opts: ['un', 'et un'], en: '91 = 80 + 11', uses: ['u3.quatrevingtdix'] },
        { fr: '71 = soixante ___ onze', ans: 'et', opts: ['-', 'dix'], en: '71 = 60 + 11', uses: ['u3.soixanteetonze'] }
      ],
      speak: ['soixante-dix, quatre-vingts, quatre-vingt-dix']
    },
    {
      id: 'u3.l5', kind: 'lesson', title: 'Cent, mille et les années', topic: '100+ and years',
      items: ['u3.cent', 'u3.deuxcents', 'u3.mille', 'u3.annee'], numbers: { list: [100, 101, 120, 150, 200, 250, 300, 500, 999, 1000, 1990, 2000, 2026] },
      gaps: [
        { fr: '200 = deux ___', ans: 'cents', opts: ['cent', 'mille'], en: '200', uses: ['u3.deuxcents'] },
        { fr: '2026 = deux ___ vingt-six', ans: 'mille', opts: ['milles', 'cents'], en: '2026', uses: ['u3.annee', 'u3.mille'], why: 'mille never takes an s.' },
        { fr: '101 = ___ un', ans: 'cent', opts: ['cents', 'un cent'], en: '101', uses: ['u3.cent'] }
      ],
      sentences: [{ fr: 'Nous sommes en deux mille vingt-six.', en: 'It is 2026.', uses: ['u3.annee'] }],
      speak: ['deux mille vingt-six']
    },
    { id: 'u3.d2', kind: 'drill', title: 'Sprint : 21–99', domain: 'num99' },
    {
      id: 'u3.l6', kind: 'story', title: 'Histoire : un numéro à noter', topic: 'Phone numbers',
      items: ['u3.numero', 'u3.cestquoi', 'u3.apres', 'u3.dacc'], unlocks: ['phone'],
      keypads: [{ kind: 'phone', value: '0912345618' }, { kind: 'phone', value: '0620154011' }, { kind: 'phone', value: '0733217080' }],
      sentences: [
        { fr: "C'est quoi, ton numéro ?", en: "What's your number?", uses: ['u3.cestquoi'] },
        { fr: 'Pardon, après ?', en: 'Sorry, what comes after?', uses: ['u3.apres'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: "Tu as un numéro de téléphone français ?" }], ans: "Non, j'ai un numéro iranien.", opts: ["Non, j'ai trente ans.", 'Non, je suis français.'], uses: ['u3.numero'] },
        { ctx: [{ s: 'Ali', fr: "C'est le zéro neuf, douze…" }], sit: 'Léa is noting your number and asks you to go on.', ans: 'Pardon, après ?', opts: ['Bonne soirée !', 'Je serai en retard.'], uses: ['u3.apres'] },
        { ctx: [{ s: 'Léa', fr: 'Je t’appelle demain, à dix heures ?' }], ans: "D'accord !", opts: ['De rien !', 'Pardon, je ne parle pas.'], uses: ['u3.dacc'] }
      ],
      story: {
        title: 'Le numéro de téléphone',
        lines: [
          { s: 'Léa', fr: 'Ali, tu as un numéro de téléphone français ?', en: 'Ali, do you have a French phone number?' },
          { s: 'Ali', fr: "Non, j'ai un numéro iranien.", en: 'No, I have an Iranian number.' },
          { s: 'Léa', fr: "D'accord. C'est quoi, ton numéro ?", en: "OK. What's your number?" },
          { s: 'Ali', fr: "C'est le zéro neuf, douze, trente-quatre, cinquante-six, dix-huit.", en: "It's 09 12 34 56 18." },
          { s: 'Léa', fr: 'Zéro neuf, douze, trente-quatre… pardon, après ?', en: '09, 12, 34… sorry, what comes after?' },
          { s: 'Ali', fr: 'Cinquante-six, dix-huit.', en: '56, 18.' },
          { s: 'Léa', fr: "Merci ! Mon numéro, c'est le zéro six, vingt, quinze, quarante, onze.", en: 'Thanks! My number is 06 20 15 40 11.' },
          { s: 'Ali', fr: 'Merci, Léa. À bientôt !', en: 'Thanks, Léa. See you soon!' }
        ],
        qs: [
          { q: 'Ali a un numéro…', ans: 'iranien.', opts: ['français.', 'canadien.'], lines: [1] },
          { q: "Le numéro d'Ali commence par…", ans: '09', opts: ['06', '07'], lines: [3] },
          { q: 'Le numéro de Léa finit par…', ans: '40 11', opts: ['56 18', '20 15'], lines: [6] }
        ]
      },
      speak: ["C'est quoi, ton numéro ?"]
    },
    {
      id: 'u3.l7', kind: 'lesson', title: 'Les prix', topic: 'Prices and paying',
      items: ['u3.combien', 'u3.cafait', 'u3.euro', 'u3.cher', 'u3.pascher', 'u3.cafe', 'u3.the', 'u3.croissant', 'u3.billet'], unlocks: ['price'],
      keypads: [{ kind: 'price', value: 350 }, { kind: 'price', value: 1290 }, { kind: 'price', value: 6000 }, { kind: 'price', value: 220 }],
      sentences: [
        { fr: "Un café et un croissant, s'il vous plaît.", en: 'A coffee and a croissant, please.', uses: ['u3.cafe', 'u3.croissant'] },
        { fr: 'Ça coûte combien ?', en: 'How much is it?', uses: ['u3.combien'] },
        { fr: 'Ça fait trois euros cinquante.', en: "That's €3.50.", uses: ['u3.cafait'] },
        { fr: 'Un billet pour Chiraz, ça coûte soixante euros.', en: 'A ticket to Shiraz costs sixty euros.', uses: ['u3.billet', 'u3.euro'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Bonjour ! Vous désirez ?' }], ans: "Un thé, s'il vous plaît.", opts: ['Un thé, de rien.', 'Un thé, au revoir.'], uses: ['u3.the'] },
        { ctx: [{ s: 'Serveur', fr: 'Ça fait deux euros.' }], sit: 'Two euros for a coffee in Paris — a good price.', ans: "Ce n'est pas cher !", opts: ["C'est cher !", 'Ça coûte combien ?'], uses: ['u3.pascher'] },
        { ctx: [{ s: 'Serveur', fr: 'Ça fait quatre-vingts euros.' }], sit: 'Eighty euros for two sandwiches!', ans: "C'est cher !", opts: ["Ce n'est pas cher.", 'Parfait, merci.'], uses: ['u3.cher'] }
      ],
      speak: ["Un café, s'il vous plaît.", 'Ça coûte combien ?']
    },
    { id: 'u3.d3', kind: 'drill', title: 'Sprint : téléphone et prix', domain: 'phone' },
    { id: 'u3.cp', kind: 'checkpoint', title: 'Checkpoint : les nombres' }
  ]
};

const conjItems = (verb, map) => ({ [verb]: map });

const unit4 = {
  id: 'u4', title: 'Mes verbes de base', emoji: '⚙️', topic: 'être, avoir, aller, faire, prendre, mettre, -ER verbs, ne… pas',
  can: 'Je peux parler de moi avec les verbes de tous les jours, et dire non.',
  classRef: 'Classe : unités 5 et 6, ateliers être/avoir et négation (20 sept. – 16 oct.)',
  guide: {
    notes: [
      'être: je suis, tu es, il est, nous sommes, vous êtes, ils sont — nationality, job, state (fatigué).',
      'avoir: j’ai, tu as, il a, nous avons, vous avez, ils ont — age, hunger, thirst, family.',
      'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont — the only irregular -er verb.',
      'faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font.',
      'prendre: prends, prends, prend, prenons, prenez, prennent · mettre: mets, mets, met, mettons, mettez, mettent.',
      '-ER: remove -er, add -e, -es, -e, -ons, -ez, -ent. je parle, tu parles, il parle, ils parlent all sound the same.',
      'Spelling changes (§6.5–§6.6): nous mangeons (keep the e), j’appelle but nous appelons, j’achète but nous achetons.',
      'vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. venir: je viens, tu viens, il vient, nous venons, vous venez, ils viennent (§5.7).',
      'ne + verb + pas: je ne parle pas. Before a vowel: je n’habite pas.'
    ],
    edito: 'Édito A1 — unités 1 à 5 (verb sections; chapter references only).'
  },
  nodes: [
    {
      id: 'u4.l1', kind: 'lesson', title: 'Le verbe être', topic: 'être: to be',
      items: ['u4.jesuis', 'u4.tues', 'u4.ilest', 'u4.noussommes', 'u4.vousetes', 'u4.ilssont', 'u4.fatigue', 'u4.content', 'u4.enretard', 'u4.enavance'],
      conj: ['être'], conjItems: conjItems('être', { je: 'u4.jesuis', tu: 'u4.tues', il: 'u4.ilest', elle: 'u4.ilest', nous: 'u4.noussommes', vous: 'u4.vousetes', ils: 'u4.ilssont', elles: 'u4.ilssont' }),
      sentences: [
        { fr: 'Je suis un peu fatigué.', en: "I'm a bit tired. (Ali)", uses: ['u4.jesuis', 'u4.fatigue'], distract: ['es', 'fatiguée'] },
        { fr: 'Nous sommes en avance !', en: "We're early!", uses: ['u4.noussommes', 'u4.enavance'], distract: ['sont', 'retard'] },
        { fr: 'Elle est en retard.', en: 'She is late.', uses: ['u4.ilest', 'u4.enretard'], distract: ['es', 'avance'] },
        { fr: 'Vous êtes contente ?', en: 'Are you happy? (to a woman, polite)', uses: ['u4.vousetes', 'u4.content'], distract: ['content', 'es'] }
      ],
      gaps: [
        { fr: 'Je ___ iranien.', ans: 'suis', opts: ['es', 'est'], en: 'I am Iranian.', uses: ['u4.jesuis'] },
        { fr: 'Tu ___ française ?', ans: 'es', opts: ['est', 'êtes'], en: 'Are you French?', uses: ['u4.tues'] },
        { fr: 'Nous ___ en classe.', ans: 'sommes', opts: ['sont', 'êtes'], en: 'We are in class.', uses: ['u4.noussommes'] },
        { fr: 'Vous ___ où ?', ans: 'êtes', opts: ['est', 'sommes'], en: 'Where are you?', uses: ['u4.vousetes'] },
        { fr: 'Ils ___ allemands.', ans: 'sont', opts: ['sommes', 'est'], en: 'They are German.', uses: ['u4.ilssont'] },
        { fr: 'Léa est ___ aujourd’hui.', ans: 'fatiguée', opts: ['fatigué', 'fatigués'], en: 'Léa is tired today.', uses: ['u4.fatigue'] }
      ],
      speak: ['Je suis un peu fatigué.', 'Nous sommes en avance !']
    },
    {
      id: 'u4.l2', kind: 'lesson', title: 'Le verbe avoir', topic: 'avoir: to have',
      items: ['u4.jai', 'u4.tuas', 'u4.ila', 'u4.nousavons', 'u4.vousavez', 'u4.ilsont', 'u4.faim', 'u4.soif', 'u4.frere', 'u4.soeur'],
      conj: ['avoir'], conjItems: conjItems('avoir', { je: 'u4.jai', tu: 'u4.tuas', il: 'u4.ila', elle: 'u4.ila', nous: 'u4.nousavons', vous: 'u4.vousavez', ils: 'u4.ilsont', elles: 'u4.ilsont' }),
      sentences: [
        { fr: "J'ai faim !", en: "I'm hungry!", uses: ['u4.faim', 'u4.jai'], distract: ['suis'] },
        { fr: 'Tu as un frère ?', en: 'Do you have a brother?', uses: ['u4.tuas', 'u4.frere'], distract: ['es', 'sœur'] },
        { fr: 'Elle a une sœur.', en: 'She has a sister.', uses: ['u4.ila', 'u4.soeur'], distract: ['est', 'frère'] },
        { fr: 'Nous avons soif.', en: "We're thirsty.", uses: ['u4.nousavons', 'u4.soif'], distract: ['sommes', 'faim'] }
      ],
      gaps: [
        { fr: 'Nous ___ faim.', ans: 'avons', opts: ['sommes', 'avez'], en: "We're hungry.", uses: ['u4.nousavons'] },
        { fr: 'Il ___ allemand.', ans: 'est', opts: ['a', 'ai'], en: 'He is German.', uses: ['u4.ila'], why: 'Nationality → être.' },
        { fr: 'Vous ___ un cours aujourd’hui ?', ans: 'avez', opts: ['êtes', 'avons'], en: 'Do you have a class today?', uses: ['u4.vousavez'] },
        { fr: 'Ils ___ vingt ans.', ans: 'ont', opts: ['sont', 'a'], en: 'They are twenty.', uses: ['u4.ilsont'], why: 'Age → avoir. ils ont (z sound) ≠ ils sont (s sound).' }
      ],
      sorts: [{
        q: 'être ou avoir ?', buckets: ['être (je suis…)', 'avoir (j’ai…)'],
        cards: [{ t: '… 25 ans', b: 1 }, { t: '… iranien', b: 0 }, { t: '… faim', b: 1 }, { t: '… fatigué', b: 0 }, { t: '… soif', b: 1 }, { t: '… en retard', b: 0 }, { t: '… un frère', b: 1 }, { t: '… content', b: 0 }],
        uses: ['u4.faim', 'u4.soif', 'u4.frere']
      }],
      minimal: [{ a: 'ils ont', b: 'ils sont', enA: 'they have', enB: 'they are', uses: ['u4.ilsont'] }],
      speak: ["J'ai faim !", 'Tu as un frère ?']
    },
    {
      id: 'u4.l3', kind: 'lesson', title: 'Le verbe aller', topic: 'aller: to go',
      items: ['u4.jevais', 'u4.tuvas', 'u4.ilva', 'u4.nousallons', 'u4.vousallez', 'u4.ilsvont', 'u4.aucafe', 'u4.alecole', 'u4.aucinema', 'u4.bonneidee'],
      conj: ['aller'], conjItems: conjItems('aller', { je: 'u4.jevais', tu: 'u4.tuvas', il: 'u4.ilva', elle: 'u4.ilva', nous: 'u4.nousallons', vous: 'u4.vousallez', ils: 'u4.ilsvont', elles: 'u4.ilsvont' }),
      sentences: [
        { fr: 'On va au café ?', en: 'Shall we go to the café?', uses: ['u4.aucafe'], distract: ['à', 'vais'] },
        { fr: "Ils vont à l'école.", en: 'They go to school.', uses: ['u4.ilsvont', 'u4.alecole'], distract: ['vais', 'au'] },
        { fr: 'Tu vas au cinéma ce soir ?', en: 'Are you going to the cinema tonight?', uses: ['u4.tuvas', 'u4.aucinema'], distract: ['va', 'à'] }
      ],
      gaps: [
        { fr: 'Je ___ au café.', ans: 'vais', opts: ['va', 'vas'], en: "I'm going to the café.", uses: ['u4.jevais'] },
        { fr: 'Nous ___ à Paris.', ans: 'allons', opts: ['allez', 'vont'], en: "We're going to Paris.", uses: ['u4.nousallons'] },
        { fr: 'Vous ___ bien ?', ans: 'allez', opts: ['allons', 'va'], en: 'Are you well? (polite)', uses: ['u4.vousallez'] },
        { fr: 'Elle ___ au cinéma.', ans: 'va', opts: ['vais', 'vont'], en: "She's going to the cinema.", uses: ['u4.ilva'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'On va au café avant le cours ?' }], ans: 'Bonne idée !', opts: ['Je suis iranien.', 'Au revoir !'], uses: ['u4.bonneidee'] },
        { ctx: [{ s: 'Sara', fr: 'Salut, Ali ! Tu vas bien ?' }], ans: 'Oui, je vais bien, merci.', opts: ['Oui, je vas bien, merci.', 'Oui, je va bien, merci.'], uses: ['u4.jevais'] }
      ],
      speak: ['On va au café ?', 'Je vais bien, merci.']
    },
    { id: 'u4.d1', kind: 'drill', title: 'Sprint : être et avoir', domain: 'etreavoir' },
    {
      id: 'u4.l4', kind: 'lesson', title: 'Le verbe faire', topic: 'faire: to do, to make',
      items: ['u4.jefais', 'u4.ilfait', 'u4.nousfaisons', 'u4.vousfaites', 'u4.ilsfont', 'u4.sport', 'u4.courses', 'u4.cuisine', 'u4.questcequetufais', 'u4.jogging'],
      conj: ['faire'], conjItems: conjItems('faire', { je: 'u4.jefais', il: 'u4.ilfait', elle: 'u4.ilfait', nous: 'u4.nousfaisons', vous: 'u4.vousfaites', ils: 'u4.ilsfont', elles: 'u4.ilsfont' }),
      sentences: [
        { fr: "Qu'est-ce que tu fais ?", en: 'What are you doing?', uses: ['u4.questcequetufais'] },
        { fr: 'Je fais du sport le matin.', en: 'I do sport in the morning.', uses: ['u4.jefais', 'u4.sport'], distract: ['fait', 'de'] },
        { fr: 'Nous faisons les courses.', en: 'We do the grocery shopping.', uses: ['u4.nousfaisons', 'u4.courses'], distract: ['faites', 'font'] },
        { fr: 'Elle fait la cuisine.', en: 'She cooks.', uses: ['u4.ilfait', 'u4.cuisine'], distract: ['fais'] }
      ],
      gaps: [
        { fr: 'Je ___ du jogging.', ans: 'fais', opts: ['fait', 'faites'], en: 'I go jogging.', uses: ['u4.jefais', 'u4.jogging'] },
        { fr: 'Vous ___ la cuisine ?', ans: 'faites', opts: ['faisez', 'faisons'], en: 'Do you cook?', uses: ['u4.vousfaites'], why: 'vous faites (like vous êtes, vous dites).' },
        { fr: 'Ils ___ les courses.', ans: 'font', opts: ['faisent', 'fait'], en: 'They do the shopping.', uses: ['u4.ilsfont'] },
        { fr: 'Nous ___ du sport.', ans: 'faisons', opts: ['faites', 'font'], en: 'We do sport.', uses: ['u4.nousfaisons'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: "Qu'est-ce que tu fais ce soir ?" }], ans: 'Je fais la cuisine.', opts: ['Je suis la cuisine.', 'Je vais la cuisine.'], uses: ['u4.questcequetufais', 'u4.cuisine'] }
      ],
      speak: ['Je fais du sport.', "Qu'est-ce que tu fais ?"]
    },
    {
      id: 'u4.l5', kind: 'story', title: 'Prendre et mettre', topic: 'prendre, mettre — and a coffee with Sara',
      items: ['u4.jeprends', 'u4.nousprenons', 'u4.ilsprennent', 'u4.jemets', 'u4.nousmettons', 'u4.train', 'u4.petitdej', 'u4.table', 'u4.sac', 'u4.ici'],
      conj: ['prendre', 'mettre'], conjItems: { prendre: { je: 'u4.jeprends', nous: 'u4.nousprenons', ils: 'u4.ilsprennent', elles: 'u4.ilsprennent' }, mettre: { je: 'u4.jemets', nous: 'u4.nousmettons' } },
      sentences: [
        { fr: 'Je prends le train.', en: 'I take the train.', uses: ['u4.jeprends', 'u4.train'], distract: ['prend', 'mets'] },
        { fr: 'Je mets mon sac ici.', en: 'I put my bag here.', uses: ['u4.jemets', 'u4.sac', 'u4.ici'], distract: ['met', 'prends'] },
        { fr: 'Nous prenons le petit-déjeuner à huit heures.', en: 'We have breakfast at eight.', uses: ['u4.nousprenons', 'u4.petitdej'] },
        { fr: 'Nous mettons la table.', en: 'We set the table.', uses: ['u4.nousmettons', 'u4.table'], distract: ['mettez', 'prenons'] }
      ],
      gaps: [
        { fr: 'Elles ___ un thé.', ans: 'prennent', opts: ['prenons', 'prend'], en: 'They have a tea.', uses: ['u4.ilsprennent'] },
        { fr: 'Je ___ un café.', ans: 'prends', opts: ['prend', 'prenez'], en: "I'll have a coffee.", uses: ['u4.jeprends'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Vous prenez quoi ?' }], ans: "Je prends un thé, s'il vous plaît.", opts: ['Je mets un thé.', "Je fais un thé, s'il vous plaît."], uses: ['u4.jeprends'] }
      ],
      story: {
        title: 'Qu’est-ce que tu prends ?',
        lines: [
          { s: 'Sara', fr: 'Salut, Ali ! Tu vas bien ?', en: 'Hi, Ali! Are you well?' },
          { s: 'Ali', fr: 'Oui, je vais bien. Je suis un peu fatigué.', en: "Yes, I'm fine. I'm a bit tired." },
          { s: 'Sara', fr: "Tu as un cours aujourd'hui ?", en: 'Do you have a class today?' },
          { s: 'Ali', fr: "Oui, j'ai un cours de français à dix-huit heures.", en: 'Yes, I have a French class at 6 p.m.' },
          { s: 'Sara', fr: 'On va au café avant ?', en: 'Shall we go to the café before?' },
          { s: 'Ali', fr: 'Bonne idée ! Je prends un café. Et toi ?', en: "Good idea! I'll have a coffee. And you?" },
          { s: 'Sara', fr: 'Moi, je prends un thé. Et je mets mon sac ici.', en: "I'll have a tea. And I'll put my bag here." },
          { s: 'Ali', fr: 'Parfait. Nous sommes en avance !', en: "Perfect. We're early!" }
        ],
        qs: [
          { q: 'Comment va Ali ?', ans: 'Il est un peu fatigué.', opts: ['Il a faim.', 'Il est en retard.'], lines: [1] },
          { q: "À quelle heure est le cours d'Ali ?", ans: 'À dix-huit heures.', opts: ['À huit heures.', 'À dix heures.'], lines: [3] },
          { q: 'Qu’est-ce que Sara prend ?', ans: 'Un thé.', opts: ['Un café.', 'Un croissant.'], lines: [6] }
        ]
      },
      speak: ['Je prends un café.']
    },
    {
      id: 'u4.l6', kind: 'story', title: 'Les verbes en -ER', topic: '-ER verbs in the present',
      items: ['u4.parler', 'u4.aimer', 'u4.travailler', 'u4.etudier', 'u4.manger', 'u4.regarder', 'u4.chanter', 'u4.danser', 'u4.ecouter', 'u4.habiter'],
      conj: ['parler', 'aimer', 'manger', 'étudier', 'regarder', 'habiter', 'travailler', 'chanter', 'danser', 'écouter'],
      sentences: [
        { fr: "J'aime la musique.", en: 'I like music.', uses: ['u4.aimer'], distract: ['aimes'] },
        { fr: "J'étudie le français.", en: "I'm studying French.", uses: ['u4.etudier'], distract: ['étudies'] },
        { fr: 'Ils regardent un film.', en: 'They are watching a film.', uses: ['u4.regarder'], distract: ['regarde', 'regardons'] },
        { fr: 'Nous travaillons ensemble.', en: 'We work together.', uses: ['u4.travailler'], distract: ['travaillez'] },
        { fr: 'Je chante un peu et je danse mal !', en: 'I sing a little and I dance badly!', uses: ['u4.chanter', 'u4.danser'] },
        { fr: "Tu écoutes la radio ?", en: 'Are you listening to the radio?', uses: ['u4.ecouter'], distract: ['écoute'] }
      ],
      gaps: [
        { fr: 'Je ___ français.', ans: 'parle', opts: ['parles', 'parlez'], en: 'I speak French.', uses: ['u4.parler'] },
        { fr: 'Nous ___ une pizza.', ans: 'mangeons', opts: ['mangons', 'mangez'], en: "We're eating a pizza.", uses: ['u4.manger'], why: 'nous mangeons: the e keeps the soft g.' },
        { fr: 'Vous ___ bien !', ans: 'chantez', opts: ['chantons', 'chante'], en: 'You sing well!', uses: ['u4.chanter'] },
        { fr: 'Tu ___ la musique ?', ans: 'aimes', opts: ['aime', 'aimez'], en: 'Do you like music?', uses: ['u4.aimer'], why: 'With tu, always -s (silent).' },
        { fr: 'Elles ___ à Téhéran.', ans: 'habitent', opts: ['habite', 'habitons'], en: 'They live in Tehran.', uses: ['u4.habiter'] }
      ],
      story: {
        title: 'Les loisirs',
        lines: [
          { s: 'Nina', fr: "Ali, qu'est-ce que tu aimes ?", en: 'Ali, what do you like?' },
          { s: 'Ali', fr: "J'aime la musique. Je chante un peu et je danse mal !", en: 'I like music. I sing a little and I dance badly!' },
          { s: 'Nina', fr: "Ha ha ! Moi, j'adore danser. Tu parles anglais ?", en: 'Ha ha! I love dancing. Do you speak English?' },
          { s: 'Ali', fr: "Oui, je parle anglais et persan. Et j'étudie le français.", en: "Yes, I speak English and Persian. And I'm studying French." },
          { s: 'Nina', fr: 'Nous travaillons ensemble ce soir ?', en: 'Shall we work together tonight?' },
          { s: 'Ali', fr: 'Oui ! Vous commencez à quelle heure, toi et Marc ?', en: 'Yes! What time do you start, you and Marc?' },
          { s: 'Nina', fr: 'Nous commençons à dix-neuf heures. Marc mange avant.', en: 'We start at 7 p.m. Marc eats before.' },
          { s: 'Ali', fr: "D'accord, j'arrive à dix-neuf heures.", en: "OK, I'll be there at 7 p.m." }
        ],
        qs: [
          { q: "Qu'est-ce qu'Ali aime ?", ans: 'La musique.', opts: ['Le sport.', 'La cuisine.'], lines: [1] },
          { q: 'Quelles langues parle Ali ?', ans: 'Anglais et persan.', opts: ['Allemand et anglais.', 'Italien et persan.'], lines: [3] },
          { q: 'Qui mange avant ?', ans: 'Marc.', opts: ['Nina.', 'Ali.'], lines: [6] }
        ]
      },
      speak: ["J'aime la musique.", 'Je parle anglais et persan.']
    },
    { id: 'u4.d2', kind: 'drill', title: 'Sprint : verbes en -ER', domain: 'er' },
    {
      id: 'u4.l8', kind: 'lesson', title: 'Vouloir, venir et les verbes qui changent', topic: 'vouloir, venir, and -ER spelling changes',
      items: ['u4.jeveux', 'u4.tuveux', 'u4.nousvoulons', 'u4.jevien', 'u4.ilsviennent', 'u4.mangeons', 'u4.appelle', 'u4.achete', 'u4.appellons', 'u4.nageons'],
      conj: ['vouloir', 'venir', 'manger', 'appeler', 'acheter', 'nager'],
      sentences: [
        { fr: 'Je veux un café.', en: 'I want a coffee.', uses: ['u4.jeveux'], distract: ['veut', 'voudrais'] },
        { fr: 'Tu veux venir ?', en: 'Do you want to come?', uses: ['u4.tuveux'], distract: ['viens', 'vient'] },
        { fr: 'Je viens demain.', en: "I'm coming tomorrow.", uses: ['u4.jevien'], distract: ['vais', 'vient'] },
        { fr: 'Nous mangeons à midi.', en: 'We eat at noon.', uses: ['u4.mangeons'], distract: ['mangons', 'mangez'] },
        { fr: "J'appelle Léa.", en: 'I call Léa.', uses: ['u4.appelle'], distract: ['apelle', 'appelons'] },
        { fr: "J'achète un café.", en: 'I buy a coffee.', uses: ['u4.achete'], distract: ['achete', 'achetons'] }
      ],
      gaps: [
        { fr: 'Je ___ un café.', ans: 'veux', opts: ['veut', 'voulons'], en: 'I want a coffee.', uses: ['u4.jeveux'], tags: ['verb-forms'] },
        { fr: 'Ils ___ à dix heures.', ans: 'viennent', opts: ['vient', 'venez'], en: 'They come at ten.', uses: ['u4.ilsviennent'], tags: ['verb-forms'] },
        { fr: 'Nous ___ étudier.', ans: 'voulons', opts: ['voulez', 'veulent'], en: 'We want to study.', uses: ['u4.nousvoulons'], tags: ['verb-forms'] },
        { fr: 'Nous ___ à midi.', ans: 'mangeons', opts: ['mangons', 'mangez'], en: 'We eat at noon.', uses: ['u4.mangeons'], tags: ['er-spelling'] },
        { fr: "J'___ Léa.", ans: 'appelle', opts: ['apelle', 'appelons'], en: 'I call Léa.', uses: ['u4.appelle'], tags: ['er-spelling'] },
        { fr: 'Nous ___ Marc.', ans: 'appelons', opts: ['appellent', 'appellez'], en: 'We call Marc.', uses: ['u4.appellons'], tags: ['er-spelling'], why: 'One l before -ons: nous appelons.' },
        { fr: "J'___ un café.", ans: 'achète', opts: ['achetez', 'achetons'], en: 'I buy a coffee.', uses: ['u4.achete'], tags: ['er-spelling'] },
        { fr: 'Nous ___.', ans: 'nageons', opts: ['nagons', 'nagez'], en: 'We swim.', uses: ['u4.nageons'], tags: ['er-spelling'] }
      ],
      chooses: [
        { en: 'We eat at eight. (spelling)', ans: 'Nous mangeons à huit heures.', opts: ['Nous mangons à huit heures.', 'Nous mangez à huit heures.'], uses: ['u4.mangeons'], tags: ['er-spelling'] },
        { en: 'My name is Ali. (two p, one l)', ans: "Je m'appelle Ali.", opts: ["Je m'apelle Ali.", "Je m'appellé Ali."], uses: ['u4.appelle'], tags: ['er-spelling'] },
        { en: 'I speed up.', ans: "J'accélère.", opts: ["J'accelère.", "J'accèlere."], tags: ['er-spelling'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu veux un café ?' }], ans: 'Oui, je veux un café.', opts: ['Oui, je viens un café.', 'Non, je veux pas de venir.'], uses: ['u4.jeveux', 'u4.tuveux'] },
        { ctx: [{ s: 'Marc', fr: 'Tu viens demain ?' }], ans: 'Oui, je viens demain.', opts: ['Oui, je veux demain.', 'Non, ils viennent à dix heures, moi oui.'], uses: ['u4.jevien'] }
      ],
      speak: ['Je veux un café.', "J'appelle Léa.", 'Nous mangeons à midi.']
    },
    {
      id: 'u4.l7', kind: 'lesson', title: 'Dire non : ne… pas', topic: 'Negation',
      items: ['u4.pasfatigue', 'u4.pasparis', 'u4.pasallemand', 'u4.pasfaim', 'u4.pascinema', 'u4.pasthe', 'u4.nonmerci', 'u4.pasdutout'],
      sentences: [
        { fr: 'Je ne suis pas fatigué.', en: "I'm not tired.", uses: ['u4.pasfatigue'], distract: ['non', "n'"] },
        { fr: "Je n'habite pas à Paris.", en: "I don't live in Paris.", uses: ['u4.pasparis'], distract: ['ne', 'non'] },
        { fr: 'Il ne parle pas allemand.', en: "He doesn't speak German.", uses: ['u4.pasallemand'], distract: ["n'", 'parles'] },
        { fr: "Nous n'avons pas faim.", en: "We're not hungry.", uses: ['u4.pasfaim'], distract: ['ne', 'sommes'] }
      ],
      gaps: [
        { fr: 'Je ne parle ___ allemand.', ans: 'pas', opts: ['ne', 'non'], en: "I don't speak German.", uses: ['u4.pasallemand'] },
        { fr: 'Il ___ parle pas anglais.', ans: 'ne', opts: ["n'", 'pas'], en: "He doesn't speak English.", uses: ['u4.pasallemand'] },
        { fr: "Elle ___ aime pas le thé.", ans: "n'", opts: ['ne', 'pas'], en: "She doesn't like tea.", uses: ['u4.pasthe'], why: "ne → n' before a vowel." },
        { fr: 'Tu ne vas ___ au cinéma ?', ans: 'pas', opts: ['non', 'ne'], en: "Aren't you going to the cinema?", uses: ['u4.pascinema'] }
      ],
      chooses: [
        { en: "I don't live in Paris.", ans: "Je n'habite pas à Paris.", opts: ["Je ne habite pas à Paris.", "Je n'habite à Paris pas."], uses: ['u4.pasparis'] },
        { en: "We're not hungry.", ans: "Nous n'avons pas faim.", opts: ['Nous ne sommes pas faim.', "Nous n'avons faim pas."], uses: ['u4.pasfaim'] },
        { en: "She doesn't like tea.", ans: "Elle n'aime pas le thé.", opts: ["Elle ne pas aime le thé.", "Elle aime ne pas le thé."], uses: ['u4.pasthe'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Un croissant avec le café ?' }], sit: "You're not hungry.", ans: 'Non, merci.', opts: ['Oui, merci.', 'De rien.'], uses: ['u4.nonmerci'] },
        { ctx: [{ s: 'Léa', fr: 'Tu es fatigué ?' }], sit: 'You feel great.', ans: 'Pas du tout !', opts: ['Oui, un peu.', 'Je suis en retard.'], uses: ['u4.pasdutout'] }
      ],
      speak: ['Je ne suis pas fatigué.', "Je n'habite pas à Paris."]
    },
    { id: 'u4.d3', kind: 'drill', title: 'Sprint : aller, faire, prendre', domain: 'verbs' },
    { id: 'u4.cp', kind: 'checkpoint', title: 'Checkpoint : mes verbes de base' }
  ]
};

/* ============ Speed-drill domains (automaticity) ============ */
const drills = [
  { id: 'greet', title: 'Saluer et répondre', kind: 'items', items: ['u1.bonjour', 'u1.bonsoir', 'u1.salut', 'u1.aurevoir', 'u1.abientot', 'u1.ademain', 'u1.bonnejournee', 'u1.bonnesoiree', 'u1.cava', 'u1.commentallezvous', 'u1.jevaisbien', 'u1.pasmal', 'u1.canevapas', 'u1.ettoi', 'u1.etvous', 'u1.merci', 'u1.jemappelle', 'u1.enchante'], unlockAt: 'u1.l3' },
  { id: 'letters', title: 'L’alphabet', kind: 'letters', letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), words: [{ word: 'ALI', en: 'Ali' }, { word: 'LÉA', en: 'Léa' }, { word: 'PARSA', en: 'Parsa' }, { word: 'IRAN', en: 'Iran' }, { word: 'MERCI', en: 'thank you' }, { word: 'GIGI', en: 'Gigi' }, { word: 'JULIE', en: 'Julie' }, { word: 'CAFÉ', en: 'coffee' }, { word: 'ÉTÉ', en: 'summer' }], unlockAt: 'u1.l4' },
  { id: 'class', title: 'Phrases de classe', kind: 'items', items: ['u1.svp', 'u1.stp', 'u1.comprendspas', 'u1.repeter', 'u1.commentdit', 'u1.camera', 'u1.retard', 'u1.cours', 'u1.ouetesvous', 'u1.mercibeaucoup', 'u1.pardon', 'u1.epeler'], unlockAt: 'u1.l5' },
  { id: 'places', title: 'en, au, aux, à', kind: 'gaps', unlockAt: 'u2.l2', gaps: [
    { fr: "J'habite ___ France.", ans: 'en', opts: ['au', 'aux', 'à'] }, { fr: "J'habite ___ Iran.", ans: 'en', opts: ['au', 'aux', 'à'] },
    { fr: "J'habite ___ Canada.", ans: 'au', opts: ['en', 'aux', 'à'] }, { fr: "J'habite ___ Japon.", ans: 'au', opts: ['en', 'aux', 'à'] },
    { fr: "J'habite ___ Brésil.", ans: 'au', opts: ['en', 'aux', 'à'] }, { fr: "J'habite ___ États-Unis.", ans: 'aux', opts: ['en', 'au', 'à'] },
    { fr: "J'habite ___ Paris.", ans: 'à', opts: ['en', 'au', 'aux'] }, { fr: "J'habite ___ Téhéran.", ans: 'à', opts: ['en', 'au', 'aux'] },
    { fr: "J'habite ___ Allemagne.", ans: 'en', opts: ['au', 'aux', 'à'] }, { fr: "J'habite ___ Italie.", ans: 'en', opts: ['au', 'aux', 'à'] },
    { fr: "J'habite ___ Royaume-Uni.", ans: 'au', opts: ['en', 'aux', 'à'] }, { fr: "J'habite ___ Chiraz.", ans: 'à', opts: ['en', 'au', 'aux'] },
    { fr: "J'habite ___ Espagne.", ans: 'en', opts: ['au', 'aux', 'à'] }, { fr: "J'habite ___ Lyon.", ans: 'à', opts: ['en', 'au', 'aux'] }
  ] },
  { id: 'countries', title: 'Les pays', kind: 'items', items: ['u2.france', 'u2.iran', 'u2.canada', 'u2.allemagne', 'u2.italie', 'u2.royaumeuni', 'u2.japon', 'u2.etatsunis', 'u2.bresil', 'u2.espagne'], unlockAt: 'u2.l1' },
  { id: 'nat', title: 'Nationalités m/f', kind: 'items', matchSide: 'fem', items: ['u2.iranien', 'u2.francais', 'u2.allemand', 'u2.italien', 'u2.anglais', 'u2.canadien', 'u2.americain', 'u2.espagnol', 'u2.bresilien', 'u2.japonais'], unlockAt: 'u2.l3' },
  { id: 'questions', title: 'Questions de base', kind: 'items', items: ['u1.vousappelez', 'u1.tutappelles', 'u2.tuhabites', 'u2.voushabitez', 'u2.douviens', 'u2.douvenez', 'u2.nationalite', 'u2.langues', 'u2.quelage', 'u2.quelagevous', 'u1.commentallezvous'], unlockAt: 'u2.l5' },
  { id: 'num20', title: 'Nombres 0–20', kind: 'numbers', from: 0, to: 20, unlockAt: 'u3.l2' },
  { id: 'num99', title: 'Nombres 21–99', kind: 'numbers', from: 21, to: 99, unlockAt: 'u3.l4' },
  { id: 'num1000', title: 'Grands nombres et années', kind: 'numbers', from: 100, to: 2100, unlockAt: 'u3.l5' },
  { id: 'phone', title: 'Téléphone et prix', kind: 'phone', unlockAt: 'u3.l7' },
  { id: 'etreavoir', title: 'être et avoir', kind: 'conj', verbs: ['être', 'avoir'], unlockAt: 'u4.l2' },
  { id: 'verbs', title: 'aller, faire, prendre, mettre', kind: 'conj', verbs: ['aller', 'faire', 'prendre', 'mettre', 'vouloir', 'venir'], unlockAt: 'u4.l5' },
  { id: 'er', title: 'Verbes en -ER', kind: 'conj', verbs: ['parler', 'aimer', 'manger', 'étudier', 'regarder', 'habiter', 'travailler', 'chanter', 'danser', 'écouter', 'appeler', 'acheter', 'nager'], unlockAt: 'u4.l6' },
  { id: 'neg', title: 'ne… pas', kind: 'choose', unlockAt: 'u4.l7', chooses: [
    { en: "I'm not tired.", ans: 'Je ne suis pas fatigué.', opts: ['Je suis ne pas fatigué.', 'Je ne pas suis fatigué.'] },
    { en: "I don't live in Paris.", ans: "Je n'habite pas à Paris.", opts: ['Je ne habite pas à Paris.', "Je n'habite à Paris pas."] },
    { en: "He doesn't speak German.", ans: 'Il ne parle pas allemand.', opts: ['Il parle ne pas allemand.', 'Il ne pas parle allemand.'] },
    { en: "We're not hungry.", ans: "Nous n'avons pas faim.", opts: ['Nous ne sommes pas faim.', 'Nous avons pas ne faim.'] },
    { en: "She doesn't like tea.", ans: "Elle n'aime pas le thé.", opts: ['Elle ne aime pas le thé.', 'Elle aime pas ne le thé.'] },
    { en: "They aren't French.", ans: 'Ils ne sont pas français.', opts: ["Ils n'sont pas français.", 'Ils sont ne pas français.'] },
    { en: "I don't understand.", ans: 'Je ne comprends pas.', opts: ['Je comprends ne pas.', 'Je ne pas comprends.'] },
    { en: "You don't have a brother? (friend)", ans: "Tu n'as pas de frère ?", opts: ["Tu ne as pas de frère ?", "Tu n'es pas de frère ?"] }
  ] }
];

export const COURSE = { version: 10, items: [...items, ...items58, ...items9, ...itemsA1, ...itemsA2, ...itemsA2b, ...itemsB1a], units: [unit1, unit2, unit3, unit4, ...units58, ...units9, ...unitsA1, ...unitsA2, ...unitsA2b, ...unitsB1a], drills: [...drills, ...drills58, ...drills9, ...drillsA1, ...drillsA2, ...drillsA2b, ...drillsB1a], speakers: SPEAKERS };

