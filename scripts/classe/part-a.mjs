import { card, fill, line, mc, order, vocab, write } from './format.mjs';

const v = vocab;

/** Units 0–7, class timeline 13 Sept – early October. Content from the study guide, topics outline, and unit dialogues. */
export const partA = [
  {
    slug: 'classe-00-en-classe',
    title: 'En classe — les phrases du groupe',
    emoji: '🎒',
    order: 50,
    duration: '15 min',
    description: 'Phrases du groupe Français A1-1 : merci, de rien, s’il vous plaît, où êtes-vous, allumez la caméra.',
    tags: ['A1', 'classe', 'politesse', 'septembre'],
    overview: `Première séance : **dimanche 13 septembre 2026**. En classe on parle **français**. Les cinq dernières minutes sont pour les questions en persan.

Phrases déjà utiles dans le groupe :

👋 Bonjour · 🙏 Merci · 🤝 De rien · 📷 Allumez la caméra · 📍 Où êtes-vous ?`,
    grammar: `## Règles du cours

- Ordinateur, caméra allumée, cahier.
- **On parle seulement français** en classe.
- Les questions en persan : les **5 dernières minutes**.

## Phrases vues dans le groupe

- *Merci (beaucoup).* · *De rien.* (= you're welcome)
- *S'il vous plaît.*
- *À plus !*
- *Où êtes-vous ?*
- *Allumez la caméra !* (*allumer* = to turn on)
- *Nous avons cours maintenant.*`,
    notes: `**À vérifier.** *Je serai en retard* est un message d’Ali (24 nov.), au futur simple. En A1-1, le cours privilégie le **futur proche** (*je vais être en retard*). On revoit cette phrase à l’unité 21.`,
    vocabulary: [
      v('Bonjour !', 'Hello!', 'expression', '👋 jour'),
      v('Merci beaucoup', 'Thank you very much', 'expression', '🙏'),
      v('De rien', "You're welcome", 'expression', 'correction de « Ur wlc »'),
      v("S'il vous plaît", 'Please (vous)', 'expression', 'apostrophe'),
      v('À plus !', 'See you!', 'expression', 'familier'),
      v('Où êtes-vous ?', 'Where are you?', 'expression', 'vous'),
      v('Allumez la caméra !', 'Turn on the camera!', 'expression', '📷 allumer'),
      v('Nous avons cours maintenant.', 'We have class now.', 'expression', 'avoir')
    ],
    flashcards: [
      card('Merci beaucoup', 'Thank you very much', '🙏'),
      card('De rien', "You're welcome", 'pas « de rien » = no'),
      card("S'il vous plaît", 'Please', "s' + il"),
      card('Allumez la caméra !', 'Turn on the camera!', 'allumer'),
      card('Où êtes-vous ?', 'Where are you?', 'êtes'),
      card('À plus !', 'See you!', 'familier')
    ],
    transcript: [
      line('Bonjour !', 'Hello!', '👋'),
      line('Merci beaucoup.', 'Thank you very much.', '🙏'),
      line('De rien.', "You're welcome.", 'réponse à merci'),
      line("S'il vous plaît.", 'Please.', 'vous'),
      line('À plus !', 'See you!', 'fin de message'),
      line('Où êtes-vous ?', 'Where are you?', 'groupe, 1er déc.'),
      line('Allumez la caméra !', 'Turn on the camera!', '📷'),
      line('Nous avons cours maintenant.', 'We have class now.', '1er déc.')
    ],
    exam: [
      mc('On vous dit « Merci ». Vous répondez :', ['De rien.', 'Bonjour.', 'Au revoir.', "S'il vous plaît."], 'A', 'De rien = you’re welcome.'),
      mc('Pour allumer la caméra, le professeur dit :', ['Éteignez la caméra !', 'Allumez la caméra !', 'Où êtes-vous ?', 'De rien.'], 'B', 'allumer = to turn on'),
      mc('« Où êtes-vous ? » veut dire :', ['What is your name?', 'Where are you?', 'How are you?', 'See you!'], 'B', 'où = where'),
      fill('Traduisez : Thank you very much. → ___', 'Merci beaucoup.|Merci beaucoup !', 'unité 0'),
      fill("Traduisez : You're welcome. → ___", 'De rien.|De rien !', 'pas « vous êtes le bienvenu » ici'),
      fill('Traduisez : Where are you? (vous) → ___', 'Où êtes-vous ?|Ou etes-vous ?', 'êtes, accent sur Où'),
      fill('Traduisez : Turn on the camera! → ___', 'Allumez la caméra !|Allumez la camera !', 'allumer'),
      order('Remettez dans l’ordre.', "S'il vous plaît, allumez la caméra !", 'politesse + impératif'),
      order('Remettez dans l’ordre.', 'Nous avons cours maintenant.', '1er décembre'),
      write('Écrivez deux phrases pour arriver en classe : une salutation et « please ».', "Bonjour ! S'il vous plaît.", 'vous')
    ]
  },
  {
    slug: 'classe-01-salutations',
    title: 'Salutations et présentation',
    emoji: '👋',
    order: 51,
    duration: '25 min',
    description: '13–14 sept. : bonjour, ça va, je m’appelle, tu / vous. Point difficile : l’apostrophe.',
    tags: ['A1', 'classe', 'salutations', 'apostrophe', 'septembre'],
    overview: `**13–14 septembre.** Se saluer, dire comment ça va, se présenter.

👋 Bonjour · 🌆 Bonsoir · 🤝 Enchanté · 😊 Ça va bien · 🙋 Salut

**Point difficile — apostrophe :** *je m'appelle* (je + me → **m'** devant une voyelle). *Appeler* s’écrit avec **deux p**.`,
    grammar: `## Saluer

- *Bonjour !* (jour) · *Bonsoir !* (soir) · *Salut !* / *Coucou !* (amis)
- *Au revoir !* · *Merci !* · *De rien* · *Enchanté !*

## Comment ça va ?

- *Ça va ?* → *Ça va !* · *Ça va bien, merci !* · *Je vais bien !*
- *Comment ça va ?* · *Comment allez-vous ?* (vous)
- Familier, affiche du 19 sept. : *Ça va, t'inquiète.*

## Se présenter

- *Je m'appelle Ali.* · *Je m'appelle Parsa.*
- Trois formes vues au tableau : *Comment vous appelez-vous ?* · *Comment vous vous appelez ?* · *Vous vous appelez comment ?*
- La forme correcte avec *vous* est **vous vous appelez** (pas « appellez »).

## Tu ou vous

- Ami : *s'il te plaît* · *Comment ça va ?* · *Es-tu disponible ?*
- Professeur : *s'il vous plaît* · *Comment allez-vous ?* · *Êtes-vous disponible ?*`,
    notes: `**Point difficile — apostrophe.** *Je m'appelle*, *j'habite*, *c'est*, *s'il vous plaît* : on élide devant une voyelle.

**Deux p.** *appeler / s'appeler* (réponse du professeur, 23 sept.).

**Diapositive.** Une slide écrit « vous vous appellez ». La forme correcte est *vous vous appelez*.`,
    vocabulary: [
      v('Bonjour !', 'Hello! (day)', 'expression', '👋'),
      v('Bonsoir !', 'Good evening!', 'expression', '🌆'),
      v('Salut !', 'Hi! (friends)', 'expression', 'informel'),
      v('Coucou !', 'Hi! (very informal)', 'expression', ''),
      v('Au revoir !', 'Goodbye!', 'expression', '👋'),
      v('Enchanté !', 'Nice to meet you!', 'expression', '🤝 Enchantée au féminin'),
      v('Ça va ?', 'How are you?', 'expression', '😊'),
      v('Je vais bien.', 'I am well.', 'expression', 'aller'),
      v("Je m'appelle…", 'My name is…', 'expression', 'apostrophe + deux p'),
      v('Comment vous appelez-vous ?', 'What is your name? (vous)', 'expression', 'vous vous appelez'),
      v("S'il te plaît", 'Please (tu)', 'expression', 'ami'),
      v("S'il vous plaît", 'Please (vous)', 'expression', 'professeur')
    ],
    flashcards: [
      card("Je m'appelle Ali.", 'My name is Ali.', "m' + deux p"),
      card('Comment allez-vous ?', 'How are you? (vous)', 'vous'),
      card('Ça va bien, merci.', "I'm well, thank you.", 'ça va'),
      card('Enchanté !', 'Nice to meet you!', '🤝'),
      card("S'il te plaît", 'Please (to a friend)', 'te'),
      card('vous vous appelez', 'you are called (vous)', 'pas « appellez »')
    ],
    transcript: [
      line('Prof : Bonjour à tous ! Je m’appelle Claire. Et vous, comment vous appelez-vous ?', 'Hello everyone! My name is Claire. And you, what is your name?', 'à tous'),
      line('Ali : Bonjour, madame. Je m’appelle Ali.', 'Hello, madam. My name is Ali.', ''),
      line('Prof : Enchantée, Ali. Comment ça va ?', 'Nice to meet you, Ali. How are you?', 'enchantée'),
      line('Ali : Ça va bien, merci. Et vous ?', "I'm well, thank you. And you?", ''),
      line('Prof : Très bien, merci. Et toi, tu t’appelles comment ?', "Very well, thanks. And you, what's your name?", 'tu'),
      line('Parsa : Salut ! Je m’appelle Parsa.', 'Hi! My name is Parsa.', ''),
      line('Ali : Salut, Parsa ! Enchanté.', 'Hi, Parsa! Nice to meet you.', ''),
      line('Prof : Bon, on commence ! À tout à l’heure pour la pause.', "Right, let's start! See you at the break.", 'la pause')
    ],
    exam: [
      mc('Il est 21 h. Vous arrivez :', ['Bonjour !', 'Bonsoir !', 'Au revoir !', 'Coucou, monsieur.'], 'B', 'le soir → Bonsoir'),
      mc('Vous quittez la classe.', ['Enchanté !', 'Ça va ?', 'Au revoir !', 'Bonjour !'], 'C', 'goodbye'),
      mc('« Appeler » s’écrit avec :', ['un p', 'deux p', 'trois p', 'un accent sur le a'], 'B', 'réponse du professeur'),
      mc('Au professeur, on dit :', ["s'il te plaît", "s'il vous plaît", 'salut mec', 'coucou'], 'B', 'vous'),
      mc('Comment s’appelle la professeure du dialogue ?', ['Parsa', 'Ali', 'Claire', 'Emma'], 'C', 'dialogue 1'),
      mc('Comment va Ali dans le dialogue ?', ['Il est malade.', 'Ça va bien.', 'Il est en retard.', 'Il ne parle pas.'], 'B', 'Ça va bien, merci.'),
      fill('Je ___ Ali. (s’appeler)', "m'appelle", 'apostrophe'),
      fill('Comment ___ appelez-vous ?', 'vous', 'Comment vous appelez-vous ?'),
      fill('A : Comment allez-vous ? B : Je ___ bien, merci.', 'vais', 'aller'),
      fill('À un ami : « s’il ___ plaît ».', 'te', 'tu → te'),
      fill('À un ami : « ___-tu disponible ? »', 'Es', 'tu es'),
      order('Remettez le mini-dialogue.', 'Bonjour ! Comment vous appelez-vous ? Je m’appelle Ali. Enchanté !', 'exercice 1.3-B'),
      write('Présentez-vous en deux phrases : nom + comment ça va.', "Je m'appelle Ali. Ça va bien, merci.", 'apostrophe')
    ]
  },
  {
    slug: 'classe-02-alphabet',
    title: "L'alphabet et les accents",
    emoji: '🔤',
    order: 52,
    duration: '20 min',
    description: '26 lettres, épeler un nom, accents (guide) et le -s de « tu ».',
    tags: ['A1', 'classe', 'alphabet', 'accents', 'septembre'],
    overview: `Épeler son nom : **26 lettres**. Affiche d’alphabet en classe le **14 septembre**.

🔤 A B C … Z · é è ê ë · ç · « Tu promènes ton **S** en laisse »

Les nasales et la liaison sont seulement dans le guide personnel, pas sur une diapositive de classe.`,
    grammar: `## Épeler

- L’alphabet français a **26 lettres**.
- *Vous pouvez épeler, s'il vous plaît ?*
- Exemple du dialogue : *Nikkhah* → N – I – **deux K** – H – A – H.
- *Téhéran* : le **E** a un accent aigu (é).

## Accents (guide personnel)

- aigu : **é**
- grave : **è, à, ù**
- circonflexe : **ê, î, ô, û, â**
- tréma : **ï, ë, ü**
- cédille : **ç**

## Un rappel de prononciation vu en classe

- Mnémonique sur la slide des verbes en *-er* : **« Tu promènes ton S en laisse »** — la forme *tu* prend **-s** (*tu parles*).
- *nous parlons*, *vous parlez* : le *-ons* et le *-ez* s’entendent.`,
    notes: `**À vérifier.** Les accents détaillés (aigu, grave, circonflexe, tréma, cédille) viennent du guide, chapitre 1.2, pas d’une diapositive datée. Les messages vocaux du groupe n’ont pas été écoutés : on ne sait pas ce qu’ils couvrent.

**Point difficile — apostrophe.** Dans *Téhéran* on épelle l’accent : « E accent aigu ».`,
    vocabulary: [
      v('épeler', 'to spell', 'verb', '🔤'),
      v("l'alphabet", 'the alphabet', 'noun', '26 lettres'),
      v('une lettre', 'a letter', 'noun', ''),
      v('le prénom', 'first name', 'noun', 'Ali'),
      v('le nom', 'last name / name', 'noun', 'Nikkhah'),
      v('accent aigu', 'acute accent (é)', 'noun', 'é'),
      v('accent grave', 'grave accent (è, à, ù)', 'noun', 'guide'),
      v('cédille', 'cedilla (ç)', 'noun', 'ç'),
      v('Pardon ?', "Sorry? (I didn't hear)", 'expression', ''),
      v('Tu parles', 'You speak', 'verb', 'tu + -s')
    ],
    flashcards: [
      card('26', "lettres de l'alphabet", 'A à Z'),
      card('é', 'accent aigu', 'Téhéran'),
      card('ç', 'cédille', 'ça'),
      card('Nikkhah', 'N-I-deux K-H-A-H', 'deux K'),
      card('tu + verbe en -er', 'tu parles', 'le S'),
      card('épeler', 'to spell', '🔤')
    ],
    transcript: [
      line('Secrétaire : Bonjour, monsieur. Votre nom, s’il vous plaît ?', 'Hello, sir. Your last name, please?', ''),
      line('Ali : Nikkhah.', 'Nikkhah.', ''),
      line('Secrétaire : Pardon ? Vous pouvez épeler, s’il vous plaît ?', 'Sorry? Can you spell it, please?', 'épeler'),
      line('Ali : Oui : N – I – deux K – H – A – H.', 'Yes: N – I – double K – H – A – H.', 'deux K'),
      line('Secrétaire : Merci. Et votre prénom ?', 'Thank you. And your first name?', 'prénom'),
      line('Ali : Ali : A – L – I.', 'Ali: A – L – I.', ''),
      line('Secrétaire : Parfait. Et votre ville ?', 'Perfect. And your city?', ''),
      line('Ali : Téhéran : T – E accent aigu – H – E accent aigu – R – A – N.', 'Tehran: T – E acute accent – H – E acute accent – R – A – N.', 'é')
    ],
    exam: [
      mc('Combien de lettres a l’alphabet français ?', ['24', '25', '26', '29'], 'C', 'comme l’alphabet latin'),
      mc('Combien de K dans Nikkhah ?', ['Un', 'Deux', 'Trois', 'Zéro'], 'B', 'dialogue'),
      mc('Quelle lettre a un accent aigu dans Téhéran ?', ['Le T', 'Le H', 'Le E', 'Le R'], 'C', 'é'),
      mc('La forme « tu » d’un verbe en -er prend :', ['-ons', '-ez', '-s', '-ent'], 'C', 'Tu promènes ton S en laisse.'),
      fill('Épelez MERCI en lettres séparées.', 'M-E-R-C-I|M E R C I', 'exercice 2.1'),
      fill('Épelez IRAN.', 'I-R-A-N|I R A N', ''),
      fill('Ajoutez l’accent : preferee → ___', 'préférée', 'aigu'),
      fill('Ajoutez les accents : Ou etes-vous ? → ___', 'Où êtes-vous ?', 'où + êtes'),
      fill('Ajoutez la cédille : Ca va ? → ___', 'Ça va ?', 'ç'),
      fill('tu + parler = tu ___', 'parles', '-es / -s'),
      order('Remettez dans l’ordre.', 'Vous pouvez épeler, s’il vous plaît ?', 'secrétaire'),
      write('Épelez votre prénom, puis écrivez : Je m’appelle …', "A-L-I. Je m'appelle Ali.", 'réponse personnelle possible')
    ]
  }
];
