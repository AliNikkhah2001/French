import { card, fill, line, mc, order, vocab, write } from './format.mjs';

const v = vocab;

/** Units 3–7: nationalities through jobs. */
export const partB = [
  {
    slug: 'classe-03-nationalites',
    title: 'Nationalités, pays, âge',
    emoji: '🌍',
    order: 53,
    duration: '30 min',
    description: '19–22 sept. : nationalités, j’habite en / au / aux / à, âge avec avoir. Point difficile : au / à la et être / avoir.',
    tags: ['A1', 'classe', 'nationalites', 'habiter', 'au', 'septembre'],
    overview: `**19–22 septembre.** D’où venez-vous ? Quelle nationalité ? Quel âge ? Où habitez-vous ?

🌍 France · 🇨🇦 Canada · 🇩🇪 Allemagne · 🇮🇹 Italie · 🇮🇷 Iran · 🏙️ Chiraz

**Points difficiles :** âge = **avoir** (*j'ai 25 ans*). Pays : **en / au / aux**. Ville : **à**.`,
    grammar: `## Nationalités (masc. / fém.)

Féminin = masculin + **-e** (souvent). *-ien → -ienne*, *-ois → -oise*.

- Royaume-Uni : anglais / anglaise
- Canada : canadien / canadienne
- France : français / française
- Allemagne : allemand / allemande
- Italie : italien / italienne
- Portugal : portugais / portugaise
- Autriche : autrichien / autrichienne
- Luxembourg : luxembourgeois / luxembourgeoise
- Brésil : brésilien / brésilienne
- Danemark : danois / danoise

## Âge et origine

- *Quel âge as-tu ?* / *Tu as quel âge ?* / *Quel âge avez-vous ?*
- *J'ai … ans.* (avoir, pas être)
- *Je suis* + nationalité. *Je viens de* + pays / ville. *D'où viens-tu ?*

## Habiter

- **en** + pays féminin ou qui commence par une voyelle : *en France, en Allemagne, en Iran, en Suisse*
- **au** + pays masculin : *au Canada, au Japon, au Mexique*
- **aux** + pays pluriel : *aux États-Unis*
- **à** + ville : *j'habite à Chiraz, à Téhéran, à Paris*

## Habiter au présent

*j'habite, tu habites, il/elle habite, nous habitons, vous habitez, ils/elles habitent* — on enlève **-er** et on ajoute la terminaison.`,
    notes: `**Point difficile — au / à.** *au Canada* (pays masculin), *en France* (féminin ou voyelle), *à Chiraz* (ville). Ce n’est pas *à le Canada*.

**Point difficile — être / avoir.** *J'ai 25 ans.* *Je suis iranien.* Jamais « je suis 25 ans ».

**À vérifier.** La slide écrit la règle avec « (la/l') » devant *en* : la formulation exacte du tableau n’est pas nette. Les exemples *en France / au Canada / aux États-Unis / à Chiraz* sont clairs.`,
    vocabulary: [
      v('français / française', 'French', 'adjective', '🇫🇷'),
      v('anglais / anglaise', 'English', 'adjective', '🇬🇧'),
      v('canadien / canadienne', 'Canadian', 'adjective', '🇨🇦'),
      v('allemand / allemande', 'German', 'adjective', '🇩🇪'),
      v('italien / italienne', 'Italian', 'adjective', '🇮🇹'),
      v('portugais / portugaise', 'Portuguese', 'adjective', '🇵🇹'),
      v('iranien / iranienne', 'Iranian', 'adjective', '🇮🇷 dialogue'),
      v('habiter', 'to live', 'verb', 'en / au / à'),
      v('en France', 'in France', 'expression', 'en + féminin'),
      v('au Canada', 'in Canada', 'expression', 'au + masculin'),
      v('aux États-Unis', 'in the United States', 'expression', 'aux'),
      v('à Téhéran', 'in Tehran', 'expression', 'à + ville'),
      v("J'ai … ans", 'I am … years old', 'expression', 'avoir'),
      v('Je viens de…', 'I come from…', 'expression', 'venir')
    ],
    flashcards: [
      card('J’ai 25 ans.', 'I am 25.', 'avoir'),
      card('Je suis française.', 'I am French. (f.)', 'être'),
      card('J’habite en Iran.', 'I live in Iran.', 'en + voyelle'),
      card('J’habite au Canada.', 'I live in Canada.', 'au'),
      card('J’habite à Chiraz.', 'I live in Shiraz.', 'à + ville'),
      card('aux États-Unis', 'in the USA', 'aux')
    ],
    transcript: [
      line('Emma : Salut ! Je suis Emma. Je suis française.', 'Hi! I’m Emma. I’m French.', ''),
      line('Ali : Salut, Emma ! Moi, c’est Ali. Je suis iranien.', 'Hi, Emma! I’m Ali. I’m Iranian.', 'moi, c’est'),
      line('Emma : Tu habites où ?', 'Where do you live?', ''),
      line('Ali : J’habite à Téhéran, en Iran. Et toi ?', 'I live in Tehran, in Iran. And you?', 'à + en'),
      line('Emma : J’habite à Lyon, en France. Mais ma mère habite au Canada.', 'I live in Lyon, in France. But my mother lives in Canada.', 'au Canada'),
      line('Ali : Ah, super ! Quel âge as-tu ?', 'Oh, great! How old are you?', ''),
      line('Emma : J’ai 26 ans. Et toi ?', 'I’m 26. And you?', 'avoir'),
      line('Ali : J’ai 30 ans.', 'I’m 30.', '')
    ],
    exam: [
      mc('Emma est…', ['allemande', 'française', 'iranienne', 'canadienne'], 'B', 'dialogue'),
      mc('La mère d’Emma habite…', ['en Iran', 'à Lyon', 'au Canada', 'aux États-Unis'], 'C', 'au + masculin'),
      mc('Ali a…', ['25 ans', '26 ans', '30 ans', '20 ans'], 'C', 'dialogue'),
      mc('J’habite ___ France.', ['à', 'au', 'en', 'aux'], 'C', 'pays féminin'),
      mc('J’habite ___ Japon.', ['en', 'à', 'au', 'aux'], 'C', 'pays masculin'),
      mc('J’habite ___ Chiraz.', ['en', 'au', 'à', 'aux'], 'C', 'ville'),
      fill('allemand → féminin : ___', 'allemande', '+ e'),
      fill('brésilien → féminin : ___', 'brésilienne', '-ien → -ienne'),
      fill('portugais → féminin : ___', 'portugaise', '-ois → -oise'),
      fill('Je ___ 20 ans.', 'ai', 'avoir'),
      fill('Nous ___ à Téhéran. (habiter)', 'habitons', '-ons'),
      fill('Ils ___ en Allemagne. (habiter)', 'habitent', '-ent'),
      order('Remettez dans l’ordre.', 'J’habite à Téhéran, en Iran.', 'ville + pays'),
      write('Traduisez : I am Iranian. I am 30.', 'Je suis iranien. J’ai 30 ans.', 'être + avoir')
    ]
  },
  {
    slug: 'classe-04-nombres',
    title: 'Les nombres',
    emoji: '🔢',
    order: 54,
    duration: '25 min',
    description: '0–20, les dizaines, 70 / 80 / 90, et les nombres du guide (21, 71…).',
    tags: ['A1', 'classe', 'nombres', 'septembre'],
    overview: `Nombres vus avec l’heure, les prix et le téléphone.

🔢 0–20 · 🔟 dizaines · 70 soixante-dix · 80 quatre-vingts · 90 quatre-vingt-dix · 💯 cent

**70, 80, 90** ne ressemblent pas à l’anglais. *Ça coûte 60 euros.*`,
    grammar: `## 0 à 20

zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt.

## Dizaines

trente, quarante, cinquante, soixante, **soixante-dix** (70), **quatre-vingts** (80), **quatre-vingt-dix** (90), cent.

Sur la slide de l’heure : 40 quarante, 45 quarante-cinq, 50 cinquante, 55 cinquante-cinq, 60 soixante.

## Prix

*Ça coûte 60 euros.* (*coûter* = to cost)

## 21 et après (guide + cahier)

Le guide écrit : *vingt et un* (21), *trente-cinq* (35), *soixante et onze* (71), *quatre-vingt-dix-neuf* (99). Le cahier a *le vingt-un mars*.

**À vérifier :** il n’y a pas de diapositive claire pour 21–69 dans les images sauvegardées. On pratique la forme du guide.`,
    notes: `**Quatre-vingts** prend un **-s**. **Quatre-vingt-dix** n’en prend pas.

**Et** seulement pour 21, 31, 41, 51, 61, 71 : *vingt et un*, *soixante et onze*. Pas *vingt et deux* : *vingt-deux* (forme du guide pour les autres).`,
    vocabulary: [
      v('zéro', 'zero', 'number', '0'),
      v('onze', 'eleven', 'number', '11'),
      v('seize', 'sixteen', 'number', '16'),
      v('vingt', 'twenty', 'number', '20'),
      v('trente', 'thirty', 'number', '30'),
      v('quarante', 'forty', 'number', '40'),
      v('cinquante', 'fifty', 'number', '50'),
      v('soixante', 'sixty', 'number', '60'),
      v('soixante-dix', 'seventy', 'number', '70'),
      v('quatre-vingts', 'eighty', 'number', '80 + s'),
      v('quatre-vingt-dix', 'ninety', 'number', '90'),
      v('cent', 'one hundred', 'number', '100'),
      v('vingt et un', 'twenty-one', 'number', 'guide'),
      v('Ça coûte…', 'It costs…', 'expression', '💶')
    ],
    flashcards: [
      card('70', 'soixante-dix', '60+10'),
      card('80', 'quatre-vingts', 'avec s'),
      card('90', 'quatre-vingt-dix', 'sans s'),
      card('16', 'seize', 'pas dix-six'),
      card('21', 'vingt et un', 'et'),
      card('60 euros', 'Ça coûte soixante euros.', 'coûter')
    ],
    transcript: [
      line('Léa : Ali, tu as un numéro de téléphone français ?', 'Ali, do you have a French phone number?', ''),
      line('Ali : Non, j’ai un numéro iranien.', 'No, I have an Iranian number.', ''),
      line('Léa : D’accord. C’est quoi, ton numéro ?', 'OK. What’s your number?', ''),
      line('Ali : C’est le zéro neuf, douze, trente-quatre, cinquante-six, dix-huit.', 'It’s zero nine, twelve, thirty-four, fifty-six, eighteen.', '09 12 34 56 18'),
      line('Léa : Zéro neuf, douze, trente-quatre… pardon, après ?', 'Zero nine, twelve, thirty-four… sorry, after that?', 'après'),
      line('Ali : Cinquante-six, dix-huit.', 'Fifty-six, eighteen.', '56 18'),
      line('Léa : Merci ! Mon numéro, c’est le zéro six, vingt, quinze, quarante, onze.', 'Thanks! My number is zero six, twenty, fifteen, forty, eleven.', '06 20 15 40 11'),
      line('Ali : Merci, Léa. À bientôt !', 'Thanks, Léa. See you soon!', 'à bientôt')
    ],
    exam: [
      mc('16 s’écrit :', ['dix-six', 'seize', 'six-dix', 'soixante'], 'B', 'seize est irrégulier'),
      mc('70 s’écrit :', ['septante', 'soixante-dix', 'quarante-dix', 'dix-sept'], 'B', 'forme du cours'),
      mc('80 s’écrit :', ['quatre-vingt', 'huitante', 'quatre-vingts', 'quatre-vingt-dix'], 'C', 'avec s'),
      mc('Ali a un numéro français ?', ['Oui', 'Non, iranien', 'Oui, 06', 'Il n’a pas de numéro'], 'B', 'dialogue'),
      fill('12 en lettres : ___', 'douze', ''),
      fill('19 en lettres : ___', 'dix-neuf', ''),
      fill('45 en lettres : ___', 'quarante-cinq', 'slide de l’heure'),
      fill('90 en lettres : ___', 'quatre-vingt-dix', 'sans s'),
      fill('100 en lettres : ___', 'cent', ''),
      fill('21 en lettres : ___', 'vingt et un', 'guide'),
      fill('71 en lettres : ___', 'soixante et onze', 'et + onze'),
      order('Remettez dans l’ordre.', 'Ça coûte soixante euros.', 'transport'),
      write('Écrivez en lettres : 55 et 99.', 'cinquante-cinq et quatre-vingt-dix-neuf', 'guide')
    ]
  },
  {
    slug: 'classe-05-verbes',
    title: 'Être, avoir, aller, prendre, mettre, faire',
    emoji: '⚙️',
    order: 55,
    duration: '30 min',
    description: 'Verbes essentiels du cours. Points difficiles : être / avoir, et l’apostrophe de j’ai.',
    tags: ['A1', 'classe', 'verbes', 'etre', 'avoir'],
    overview: `Les verbes irréguliers vus en classe, plus les tableaux du guide quand la slide ne donne pas toute la conjugaison.

⚙️ être · avoir · aller · prendre · mettre · faire

**être** = nationalité, métier, identité. **avoir** = âge, faim, soif, famille. *j'ai* prend une apostrophe ; *je suis* non.`,
    grammar: `## être

je **suis**, tu **es**, il/elle **est**, nous **sommes**, vous **êtes**, ils/elles **sont**.

Poster : passé composé *avoir été*, participe présent *étant* (à reconnaître, pas à produire).

## avoir

j'**ai**, tu **as**, il/elle **a**, nous **avons**, vous **avez**, ils/elles **ont**.

Le tableau complet est dans le guide. En classe : *j'ai 25 ans*, *tu as un frère ?*, *j'ai faim*, *j'ai soif*.

## aller

je **vais**, tu **vas**, il/elle **va**, nous **allons**, vous **allez**, ils/elles **vont**.

Seul verbe en *-er* **irrégulier** (« sauf aller »). Sert au futur proche et aux transports.

## prendre

je **prends**, tu **prends**, il/elle **prend**, nous **prenons**, vous **prenez**, ils/elles **prennent**.

*prendre un rendez-vous*, *prendre le petit-déjeuner*, *prendre le train*.

## mettre

je **mets**, tu **mets**, il/elle **met**, nous **mettons**, vous **mettez**, ils/elles **mettent**.

Poster : passé composé *avoir mis*, participe présent *mettant*.

## faire

je **fais**, tu **fais**, il/elle **fait**, nous **faisons**, vous **faites**, ils/elles **font**.

En classe : *nous faisons les courses*, *faire du jogging*, *faire le lit*. Le tableau complet est dans le guide.

## Formes seulement reconnues

- *Je voudrais…* / *J'aimerais…* (politesse). Pas de conjugaison de *vouloir* en classe.
- *Je viens de…* / *D'où viens-tu ?*
- Futur simple, lecture seule : *je mangerai, elle ira, nous ferons, tu prendras*. En A1-1 on dit le **futur proche**.`,
    notes: `**Point difficile — être / avoir.** *J'ai faim. J'ai soif. J'ai 20 ans. J'ai un frère.* *Je suis allemand. Elle est infirmière. C'est…*

**Point difficile — apostrophe.** *j'ai* (je + ai). *je suis* ne prend pas d’apostrophe.

**À vérifier.** Les tableaux complets d’*avoir* et de *faire* viennent du guide (ch. 10), pas d’une affiche. Aucun temps du passé n’est à produire : *avoir été* et *avoir mis* sont des étiquettes sur les posters.`,
    vocabulary: [
      v('être', 'to be', 'verb', 'suis, es, est…'),
      v('avoir', 'to have', 'verb', 'ai, as, a…'),
      v('aller', 'to go', 'verb', 'vais, vas, va…'),
      v('prendre', 'to take', 'verb', 'prends, prenons…'),
      v('mettre', 'to put', 'verb', 'mets, mettons…'),
      v('faire', 'to do / to make', 'verb', 'fais, faisons, font'),
      v("j'ai faim", "I'm hungry", 'expression', 'avoir'),
      v("j'ai soif", "I'm thirsty", 'expression', 'avoir'),
      v('Je voudrais…', 'I would like…', 'expression', 'politesse'),
      v("J'aimerais…", 'I would like…', 'expression', 'politesse'),
      v('Je viens de…', 'I come from…', 'expression', 'venir'),
      v('fatigué', 'tired', 'adjective', 'être')
    ],
    flashcards: [
      card('je / être', 'je suis', ''),
      card('nous / être', 'nous sommes', ''),
      card('vous / être', 'vous êtes', ''),
      card('j’ / avoir', "j'ai", 'apostrophe'),
      card('ils / avoir', 'ils ont', ''),
      card('je / aller', 'je vais', 'irrégulier'),
      card('nous / aller', 'nous allons', ''),
      card('ils / prendre', 'ils prennent', 'deux n'),
      card('nous / faire', 'nous faisons', 'cours'),
      card('je mangerai', 'infinitif : manger', 'lecture seule')
    ],
    transcript: [
      line('Sara : Salut, Ali ! Tu vas bien ?', 'Hi, Ali! Are you well?', 'aller'),
      line('Ali : Oui, je vais bien. Je suis un peu fatigué.', 'Yes, I’m well. I’m a bit tired.', 'être'),
      line('Sara : Tu as un cours aujourd’hui ?', 'Do you have class today?', 'avoir'),
      line('Ali : Oui, j’ai un cours de français à 18 h.', 'Yes, I have a French class at 6 p.m.', ''),
      line('Sara : On va au café avant ?', 'Shall we go to the café before?', 'aller'),
      line('Ali : Bonne idée ! Je prends un café. Et toi ?', 'Good idea! I’ll have a coffee. And you?', 'prendre'),
      line('Sara : Moi, je prends un thé. Et je mets mon sac ici.', 'I’ll have a tea. And I put my bag here.', 'mettre'),
      line('Ali : Parfait. Nous sommes en avance !', 'Perfect. We’re early!', 'être')
    ],
    exam: [
      mc('Nationalité : Je ___ iranien.', ['ai', 'suis', 'vais', 'fais'], 'B', 'être'),
      mc('Âge : Je ___ 20 ans.', ['suis', 'ai', 'es', 'est'], 'B', 'avoir'),
      mc('Faim : Nous ___ faim.', ['sommes', 'allons', 'avons', 'faisons'], 'C', 'avoir'),
      mc('« elle ira » vient du verbe :', ['être', 'avoir', 'aller', 'faire'], 'C', 'ira → aller'),
      fill('Tu ___ française ? (être)', 'es', ''),
      fill('Vous ___ où ? (être)', 'êtes|etes', ''),
      fill('Ils ___ allemands. (être)', 'sont', ''),
      fill('Tu ___ un frère ? (avoir)', 'as', ''),
      fill('J’___ soif.', 'ai', 'apostrophe déjà dans J’'),
      fill('Je ___ au café. (aller)', 'vais', ''),
      fill('Nous ___ à Paris. (aller)', 'allons', ''),
      fill('Vous ___ au travail. (aller)', 'allez', ''),
      fill('Je ___ un café. (prendre)', 'prends', ''),
      fill('Nous ___ la table. (mettre)', 'mettons', ''),
      fill('Ils ___ la vaisselle. (faire)', 'font', ''),
      fill('Nous ___ les courses. (faire)', 'faisons', 'vu en classe'),
      order('Remettez dans l’ordre.', 'Je voudrais un rendez-vous.', 'politesse'),
      write('Traduisez : Where do you come from? (tu) I come from France.', "D'où viens-tu ? Je viens de France.", 'venir')
    ]
  },
  {
    slug: 'classe-06-verbes-er',
    title: 'Le présent des verbes en -ER',
    emoji: '✏️',
    order: 56,
    duration: '30 min',
    description: '22 sept. – 16 oct. : terminaisons, manger/nager, appeler, acheter, accélérer. Sauf aller.',
    tags: ['A1', 'classe', 'conjugaison', 'er', 'appeler'],
    overview: `**22 septembre – 16 octobre.** « Nous sommes les verbes qui finissent par ER, **sauf aller**. »

1. enlever **-er** · 2. choisir le pronom · 3. ajouter la terminaison.

**e · es · e · ons · ez · ent** — et « tu promènes ton S en laisse ».`,
    grammar: `## Modèle : parler

je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent.

## Verbes du 1er groupe (oui)

chanter, manger, désirer, fêter, avaler, acheter, mener, donner, nager, trier, lier, accélérer, freiner, transpirer, s'étonner, danser, monter, arriver, appeler.

## Pas du 1er groupe

dormir, mentir, polir, vouloir, pleuvoir, vomir, vendre, prendre, plaindre, s'asseoir, rire. **aller** finit par -er mais il est irrégulier.

## Changements

- **-ger** : *nous mangeons, nous nageons* (on garde le e)
- **appeler** : *j'appelle, tu appelles, ils appellent* mais *nous appelons, vous appelez* (un seul l)
- **appeler** s’écrit avec **deux p**
- **acheter** : *j'achète, nous achetons, ils achètent*
- **accélérer** : *j'accélère, nous accélérons, ils accélèrent*
- **lier** : *je lie, nous lions, vous liez* · **freiner** : *je freine*`,
    notes: `**Point difficile — apostrophe et orthographe.** *Je m'appelle* (deux p, deux l). *Nous mangeons* (pas « mangons »). *J'accélère* (è), *nous accélérons* (é).

La liste « entoure ceux du 1er groupe » est classée ici par la règle -ER. On ne sait pas exactement quels verbes le professeur a entourés.`,
    vocabulary: [
      v('parler', 'to speak', 'verb', 'je parle'),
      v('aimer', 'to like', 'verb', 'tu aimes'),
      v('travailler', 'to work', 'verb', ''),
      v('manger', 'to eat', 'verb', 'nous mangeons'),
      v('nager', 'to swim', 'verb', 'nous nageons'),
      v('appeler', 'to call', 'verb', 'deux p'),
      v('acheter', 'to buy', 'verb', "j'achète"),
      v('accélérer', 'to accelerate', 'verb', "j'accélère"),
      v('danser', 'to dance', 'verb', '💃'),
      v('chanter', 'to sing', 'verb', '🎤'),
      v('étudier', 'to study', 'verb', ''),
      v('regarder', 'to watch', 'verb', ''),
      v('cuisiner', 'to cook', 'verb', '🍳'),
      v('rentrer', 'to come home', 'verb', '')
    ],
    flashcards: [
      card('terminaisons -er', 'e, es, e, ons, ez, ent', ''),
      card('nous + manger', 'nous mangeons', 'e avant ons'),
      card('ils + appeler', 'ils appellent', 'll'),
      card('nous + appeler', 'nous appelons', 'un l'),
      card('j’ + acheter', "j'achète", 'è'),
      card('nous + acheter', 'nous achetons', 'e'),
      card('aller', 'irrégulier, pas le modèle -er', 'sauf aller')
    ],
    transcript: [
      line('Nina : Ali, qu’est-ce que tu aimes ?', 'Ali, what do you like?', ''),
      line('Ali : J’aime la musique. Je chante un peu et je danse mal !', 'I like music. I sing a little and I dance badly!', 'mal'),
      line('Nina : Ha ha ! Moi, j’adore danser. Tu parles anglais ?', 'Ha ha! I love dancing. Do you speak English?', ''),
      line('Ali : Oui, je parle anglais et persan. Et j’étudie le français.', 'Yes, I speak English and Persian. And I study French.', ''),
      line('Nina : Nous travaillons ensemble ce soir ?', 'Are we working together tonight?', 'ensemble'),
      line('Ali : Oui ! Vous commencez à quelle heure, toi et Marc ?', 'Yes! What time do you and Marc start?', ''),
      line('Nina : Nous commençons à 19 h. Marc mange avant.', 'We start at 7 p.m. Marc eats before.', ''),
      line('Ali : D’accord, j’arrive à 19 h.', 'OK, I’ll arrive at 7.', "j'arrive")
    ],
    exam: [
      mc('Quel verbe n’est PAS du 1er groupe ?', ['chanter', 'nager', 'dormir', 'acheter'], 'C', 'dormir'),
      mc('« aller » est…', ['régulier en -er', 'irrégulier', 'un nom', 'un adjectif'], 'B', 'sauf aller'),
      mc('nous + manger', ['nous mangons', 'nous mangeons', 'nous mangent', 'nous mangez'], 'B', 'on garde le e'),
      mc('appeler s’écrit avec', ['un p', 'deux p', 'un accent', 'pas de p'], 'B', '23 sept.'),
      fill('je + parler = je ___', 'parle', '-e'),
      fill('tu + aimer = tu ___', 'aimes', '-es'),
      fill('nous + chanter = nous ___', 'chantons', '-ons'),
      fill('vous + travailler = vous ___', 'travaillez', '-ez'),
      fill('ils + jouer = ils ___', 'jouent', '-ent'),
      fill('nous + nager = nous ___', 'nageons', 'e'),
      fill('j’ + acheter = j’___', 'achète|achete', 'è'),
      fill('il + accélérer = il ___', 'accélère|accelere', 'è'),
      fill('ils + appeler = ils ___', 'appellent', 'll'),
      fill('nous + danser = nous ___', 'dansons', ''),
      order('Corrigez en remettant la bonne phrase.', "Je m'appelle Ali.", 'deux p, deux l'),
      write('Traduisez : I work in an office. They cook.', 'Je travaille dans un bureau. Ils cuisinent.', 'exercice 6.7')
    ]
  },
  {
    slug: 'classe-07-professions',
    title: 'Métiers, lieux, négation',
    emoji: '💼',
    order: 57,
    duration: '30 min',
    description: '27–29 sept. : métiers, où on travaille, ne… pas, questions avec vous. Point difficile : la négation.',
    tags: ['A1', 'classe', 'metiers', 'negation', 'septembre'],
    overview: `**27–29 septembre.** Dire son métier et son lieu de travail. Mettre une phrase au négatif.

💼 médecin · 🏥 hôpital · 🍞 boulanger · 🍽️ restaurant

**Négation :** *ne* + verbe + *pas*. *Je ne travaille pas à l'hôpital.*`,
    grammar: `## Métiers (masc. / fém.)

- médecin (pareil) · infirmier / infirmière · enseignant / enseignante
- serveur / serveuse · cuisinier / cuisinière · boulanger / boulangère
- policier / policière · acteur / actrice · chanteur / chanteuse · vendeur / vendeuse

Modèles : *-ier → -ière*, *-eur → -euse*, *-teur → -trice*, *-ant → -ante*.

Le guide dit : *Je suis enseignant* — **sans article**. (Cette règle précise est marquée guide.)

## Lieux

bureau, hôpital, école, restaurant, usine, chantier, magasin, ferme, bibliothèque, laboratoire, aéroport, atelier.

## Où ?

- *travailler **à** l'hôpital*
- *travailler **dans** une banque / une usine*
- *travailler **chez** « Picret »*

Texte « Sophie infirmière / Bertrand employé / Eric ouvrier » : clinique « les Marronniers », banque suisse, usine.

## Négation et questions

- *Je ne travaille pas à l'hôpital central.*
- *Travaillez-vous à l'hôpital ?* · *Où travaillez-vous ?* (inversion avec **vous**)`,
    notes: `**Point difficile — négation.** *ne* devant le verbe, *pas* après. Pas « je ne travaille à l’hôpital pas ».

Devant une voyelle : *je n'habite pas*. On y revient dans l’atelier négation.

**À vérifier.** « Pas d’article devant le métier » vient du guide, ch. 9.3.`,
    vocabulary: [
      v('médecin', 'doctor', 'noun', 'm = f 🩺'),
      v('infirmier / infirmière', 'nurse', 'noun', '🏥'),
      v('enseignant / enseignante', 'teacher', 'noun', 'école'),
      v('serveur / serveuse', 'waiter / waitress', 'noun', ''),
      v('cuisinier / cuisinière', 'cook', 'noun', '🍳'),
      v('boulanger / boulangère', 'baker', 'noun', '🍞'),
      v('policier / policière', 'police officer', 'noun', ''),
      v('acteur / actrice', 'actor', 'noun', ''),
      v("l'hôpital", 'hospital', 'noun', 'à l’hôpital'),
      v('une usine', 'a factory', 'noun', 'dans'),
      v('un bureau', 'an office', 'noun', ''),
      v('chez', 'at (someone’s / a firm)', 'preposition', 'chez Picret'),
      v('ne… pas', 'not', 'grammar', 'négation'),
      v('ingénieur', 'engineer', 'noun', 'dialogue, m = f ici')
    ],
    flashcards: [
      card('infirmier', 'infirmière', '-ier → -ière'),
      card('serveur', 'serveuse', '-eur → -euse'),
      card('acteur', 'actrice', '-teur → -trice'),
      card('à l’hôpital', 'at the hospital', 'à'),
      card('dans une banque', 'in a bank', 'dans'),
      card('Je ne travaille pas.', 'I don’t work.', 'ne… pas')
    ],
    transcript: [
      line('Marc : Ali, tu es enseignant ?', 'Ali, are you a teacher?', ''),
      line('Ali : Non, je ne suis pas enseignant. Je suis ingénieur.', 'No, I’m not a teacher. I’m an engineer.', 'négation'),
      line('Marc : Ah ! Tu travailles dans une usine ?', 'Ah! Do you work in a factory?', ''),
      line('Ali : Non, je ne travaille pas dans une usine. Je travaille dans un bureau.', 'No, I don’t work in a factory. I work in an office.', ''),
      line('Marc : Et ta sœur ?', 'And your sister?', ''),
      line('Ali : Elle est infirmière. Elle travaille à l’hôpital.', 'She is a nurse. She works at the hospital.', 'à'),
      line('Marc : Moi, je suis cuisinier. Je travaille dans un restaurant, chez « Chez Paul ».', 'I’m a cook. I work in a restaurant, at Chez Paul.', 'chez'),
      line('Ali : Super ! Je viens manger un jour !', 'Great! I’ll come and eat one day!', '')
    ],
    exam: [
      mc('infirmier au féminin :', ['infirmier', 'infirmière', 'infirmièreuse', 'infirmeuse'], 'B', '-ière'),
      mc('acteur au féminin :', ['acteuse', 'actrice', 'chanteuse', 'acteur'], 'B', '-teur → -trice'),
      mc('Où travaille une infirmière, dans le dialogue ?', ['dans une usine', 'à l’hôpital', 'dans un bureau', 'chez Paul'], 'B', 'sœur d’Ali'),
      mc('Marc est…', ['médecin', 'enseignant', 'cuisinier', 'ingénieur'], 'C', 'dialogue'),
      fill('serveur → féminin : ___', 'serveuse', ''),
      fill('enseignant → féminin : ___', 'enseignante', ''),
      fill('boulanger → féminin : ___', 'boulangère|boulangere', ''),
      fill('Je ___ travaille pas à l’hôpital.', 'ne', 'ne… pas'),
      fill('Il ne travaille ___ dans une banque.', 'pas', 'après le verbe'),
      order('Mettez à la forme négative, dans l’ordre.', 'Je ne travaille pas à l’hôpital.', 'Sophie'),
      order('Question avec vous.', 'Où travaillez-vous ?', 'inversion'),
      write('Traduisez : He is a teacher. She is a nurse.', 'Il est enseignant. Elle est infirmière.', 'sans article')
    ]
  }
];
