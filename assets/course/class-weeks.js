/**
 * Class weeks for Français A1-1 (Sep 13 – Dec 23, 2026).
 * Schema is append-only: add a week object to CLASS_WEEKS and homework sheets to homework sheets.
 * Teacher homework items live in class-homework.js (537 PDF items + Dec 20 slide extras).
 */
export const CLASS_WEEKS = [
  {
    id: 'w01', n: 1, dates: '13–14 Sep 2026', title: 'Salutations et présentation', latest: false,
    vocab: [
      { fr: 'bonjour', en: 'hello / good morning', g: '' },
      { fr: 'bonsoir', en: 'good evening', g: '' },
      { fr: 'salut', en: 'hi (informal)', g: '' },
      { fr: 'au revoir', en: 'goodbye', g: '' },
      { fr: 'merci', en: 'thank you', g: '' },
      { fr: 'de rien', en: 'you’re welcome', g: '' },
      { fr: 'enchanté / enchantée', en: 'nice to meet you', g: '' }
    ],
    expressions: ['Ça va ? / Comment ça va ?', 'Je m’appelle…', 'Comment vous appelez-vous ?'],
    grammar: ['s’appeler in the present', 'Spelling names with the alphabet'],
    homework: []
  },
  {
    id: 'w02', n: 2, dates: '19–22 Sep 2026', title: 'Nationalités, pays, habiter, âge, origine', latest: false,
    vocab: [
      { fr: 'anglais / anglaise', en: 'English', g: '' },
      { fr: 'français / française', en: 'French', g: '' },
      { fr: 'iranien / iranienne', en: 'Iranian', g: '' },
      { fr: 'danois / danoise', en: 'Danish', g: '' },
      { fr: 'le pays', en: 'country', g: 'm' }
    ],
    expressions: ['Quel âge as-tu ?', 'D’où viens-tu ?', 'J’habite en / au / aux / à…'],
    grammar: ['habiter in the present', 'en / au / aux + country'],
    homework: []
  },
  {
    id: 'w03', n: 3, dates: '22–30 Sep 2026', title: 'Présent des verbes en -ER ; être', latest: false,
    vocab: [
      { fr: 'parler', en: 'to speak', g: '' },
      { fr: 'danser', en: 'to dance', g: '' },
      { fr: 'manger', en: 'to eat', g: '' },
      { fr: 'appeler', en: 'to call', g: '' },
      { fr: 'acheter', en: 'to buy', g: '' }
    ],
    expressions: ['Je parle français.', 'Nous mangeons ensemble.'],
    grammar: ['-er endings: -e, -es, -e, -ons, -ez, -ent', '-ger verbs keep e before -ons', 'appeler doubles l; é → è'],
    homework: [],
    note: 'The 30 Sep / 2 Oct assessment PDF was never downloaded, so those items are not in the app.'
  },
  {
    id: 'w04', n: 4, dates: '27–29 Sep 2026', title: 'Professions, lieux de travail, négation, questions', latest: false,
    vocab: [
      { fr: 'le médecin', en: 'doctor', g: 'm' },
      { fr: 'l’infirmier / l’infirmière', en: 'nurse', g: '' },
      { fr: 'l’enseignant / l’enseignante', en: 'teacher', g: '' },
      { fr: 'le bureau', en: 'office', g: 'm' },
      { fr: 'l’hôpital', en: 'hospital', g: 'm' },
      { fr: 'l’école', en: 'school', g: 'f' }
    ],
    expressions: ['Je suis médecin.', 'Je travaille à l’hôpital.'],
    grammar: ['ne … pas', 'inversion: Travaillez-vous ?'],
    homework: []
  },
  {
    id: 'w05', n: 5, dates: '4–11 Oct 2026', title: 'L’heure et les moments de la journée', latest: false,
    vocab: [
      { fr: 'l’heure', en: 'hour / time', g: 'f' },
      { fr: 'midi', en: 'noon', g: 'm' },
      { fr: 'minuit', en: 'midnight', g: 'm' },
      { fr: 'le matin', en: 'morning', g: 'm' },
      { fr: 'le soir', en: 'evening', g: 'm' }
    ],
    expressions: ['Quelle heure est-il ?', 'Il est huit heures et quart.', 'Il est dix heures et demie.', 'Il est midi moins le quart.'],
    grammar: ['à + clock time', 'et quart, et demie, moins le quart'],
    homework: ['c1']
  },
  {
    id: 'w06', n: 6, dates: '8 Oct 2026', title: 'Calendrier : saisons, mois, jours, dates', latest: false,
    vocab: [
      { fr: 'le printemps', en: 'spring', g: 'm' },
      { fr: 'l’été', en: 'summer', g: 'm' },
      { fr: 'l’automne', en: 'autumn', g: 'm' },
      { fr: 'l’hiver', en: 'winter', g: 'm' },
      { fr: 'lundi', en: 'Monday', g: '' },
      { fr: 'janvier', en: 'January', g: '' }
    ],
    expressions: ['Quelle est la date ?', 'Nous sommes lundi.'],
    grammar: ['le premier / le + number', 'Months and days are not capitalised in French'],
    homework: ['c1']
  },
  {
    id: 'w07', n: 7, dates: '11–16 Oct 2026', title: 'Rendez-vous, téléphone, sorties', latest: false,
    vocab: [
      { fr: 'le rendez-vous', en: 'appointment', g: 'm' },
      { fr: 'disponible / dispo', en: 'available', g: '' },
      { fr: 'le cinéma', en: 'cinema', g: 'm' },
      { fr: 'le musée', en: 'museum', g: 'm' },
      { fr: 'la balade', en: 'walk / stroll', g: 'f' }
    ],
    expressions: ['Je voudrais prendre rendez-vous.', 'Est-ce que vous êtes disponible ?', 'On va au cinéma ?'],
    grammar: ['Negation placement', 'au / à la for places'],
    homework: ['c2']
  },
  {
    id: 'w08', n: 8, dates: '18–24 Oct 2026', title: 'Routine quotidienne, verbes pronominaux', latest: false,
    vocab: [
      { fr: 'se réveiller', en: 'to wake up', g: '' },
      { fr: 'se lever', en: 'to get up', g: '' },
      { fr: 'se doucher', en: 'to shower', g: '' },
      { fr: 'se coucher', en: 'to go to bed', g: '' },
      { fr: 'faire du jogging', en: 'to go jogging', g: '' }
    ],
    expressions: ['Je me lève à 7 heures.', 'Je fais du sport le week-end.'],
    grammar: ['Reflexive pronouns: me / te / se / nous / vous / se'],
    homework: ['c3']
  },
  {
    id: 'w09', n: 9, dates: '26–28 Oct 2026', title: 'Objets, possession, famille', latest: false,
    vocab: [
      { fr: 'la montre', en: 'watch', g: 'f' },
      { fr: 'le stylo', en: 'pen', g: 'm' },
      { fr: 'la mère', en: 'mother', g: 'f' },
      { fr: 'le père', en: 'father', g: 'm' },
      { fr: 'la sœur', en: 'sister', g: 'f' },
      { fr: 'le frère', en: 'brother', g: 'm' }
    ],
    expressions: ['C’est à qui ?', 'Je te présente ma sœur.'],
    grammar: ['Possessive adjectives: mon / ma / mes, ton / ta / tes, son / sa / ses'],
    homework: ['c4']
  },
  {
    id: 'w10', n: 10, dates: '1–8 Nov 2026', title: 'Futur proche + météo', latest: false,
    vocab: [
      { fr: 'le soleil', en: 'sun', g: 'm' },
      { fr: 'le vent', en: 'wind', g: 'm' },
      { fr: 'la pluie', en: 'rain', g: 'f' },
      { fr: 'la neige', en: 'snow', g: 'f' },
      { fr: 'le nuage', en: 'cloud', g: 'm' }
    ],
    expressions: ['Quel temps fait-il ?', 'Il fait beau.', 'Il y a du soleil.', 'Je vais voyager.'],
    grammar: ['futur proche: aller + infinitive', 'il fait / il y a + partitive'],
    homework: ['c5']
  },
  {
    id: 'w11', n: 11, dates: '15–19 Nov 2026', title: 'Maison, meubles, lieux, couleurs', latest: false,
    vocab: [
      { fr: 'la chambre', en: 'bedroom', g: 'f' },
      { fr: 'la cuisine', en: 'kitchen', g: 'f' },
      { fr: 'le salon', en: 'living room', g: 'm' },
      { fr: 'le lit', en: 'bed', g: 'm' },
      { fr: 'rouge', en: 'red', g: '' },
      { fr: 'blanc / blanche', en: 'white', g: '' }
    ],
    expressions: ['Il y a un lit.', 'Il n’y a pas de télévision.', 'Où se trouve la pharmacie ?'],
    grammar: ['il y a / il n’y a pas de', 'Colour agreement', 'de + le = du'],
    homework: ['c6']
  },
  {
    id: 'w12', n: 12, dates: '22 Nov 2026', title: 'Tâches ménagères, mettre', latest: false,
    vocab: [
      { fr: 'faire le lit', en: 'to make the bed', g: '' },
      { fr: 'faire la vaisselle', en: 'to do the dishes', g: '' },
      { fr: 'mettre', en: 'to put / to put on', g: '' }
    ],
    expressions: ['J’ai faim.', 'J’ai soif.'],
    grammar: ['mettre in the present'],
    homework: []
  },
  {
    id: 'w13', n: 13, dates: '24–30 Nov 2026', title: 'Transports et voyage ; nombres jusqu’à 100', latest: false,
    vocab: [
      { fr: 'le train', en: 'train', g: 'm' },
      { fr: 'l’avion', en: 'plane', g: 'm' },
      { fr: 'le bus', en: 'bus', g: 'm' },
      { fr: 'le vélo', en: 'bicycle', g: 'm' },
      { fr: 'aller simple', en: 'one-way ticket', g: '' },
      { fr: 'aller-retour', en: 'return ticket', g: '' }
    ],
    expressions: ['Combien coûte… ?', 'Je vais au travail en bus.'],
    grammar: ['en / à + transport', 'à pied, à vélo, à cheval'],
    homework: []
  },
  {
    id: 'w14', n: 14, dates: '30 Nov 2026', title: 'Comparatifs', latest: false,
    vocab: [
      { fr: 'plus … que', en: 'more … than', g: '' },
      { fr: 'moins … que', en: 'less … than', g: '' },
      { fr: 'aussi … que', en: 'as … as', g: '' },
      { fr: 'meilleur', en: 'better (adjective)', g: '' },
      { fr: 'pire', en: 'worse', g: '' }
    ],
    expressions: ['Le train est plus rapide que le vélo.'],
    grammar: ['Adjective agreement in comparisons'],
    homework: []
  },
  {
    id: 'w15', n: 15, dates: '1 Dec 2026', title: 'Aliments et articles partitifs', latest: false,
    vocab: [
      { fr: 'la carotte', en: 'carrot', g: 'f' },
      { fr: 'la pomme', en: 'apple', g: 'f' },
      { fr: 'le fromage', en: 'cheese', g: 'm' },
      { fr: 'le pain', en: 'bread', g: 'm' },
      { fr: 'le lait', en: 'milk', g: 'm' },
      { fr: 'les pâtes', en: 'pasta', g: 'f pl' }
    ],
    expressions: ['Je mange du fromage.', 'Qu’est-ce que tu manges pour le petit-déjeuner ?'],
    grammar: ['du / de la / de l’ / des', 'de + le = du'],
    homework: ['c7']
  },
  {
    id: 'w16', n: 16, dates: '13 Dec 2026', title: 'Connecteurs ; fréquence ; le quartier', latest: false,
    vocab: [
      { fr: 'le quartier', en: 'neighbourhood', g: 'm' },
      { fr: 'la banque', en: 'bank', g: 'f' },
      { fr: 'souvent', en: 'often', g: '' },
      { fr: 'toujours', en: 'always', g: '' },
      { fr: 'jamais', en: 'never (with ne)', g: '' }
    ],
    expressions: ['Pourquoi ? → parce que…', 'Dans mon quartier il y a…', 'Je ne vais jamais au parc.'],
    grammar: ['pour / parce que / mais / avec / sans', 'Frequency adverbs after the verb', 'jamais only in the negative'],
    homework: []
  },
  {
    id: 'w17', n: 17, dates: '14 Dec 2026', title: 'Quantités ; au restaurant ; verbes en -ir', latest: false,
    vocab: [
      { fr: 'l’entrée', en: 'starter', g: 'f' },
      { fr: 'le plat', en: 'main course', g: 'm' },
      { fr: 'le dessert', en: 'dessert', g: 'm' },
      { fr: 'la boisson', en: 'drink', g: 'f' },
      { fr: 'choisir', en: 'to choose', g: '' },
      { fr: 'finir', en: 'to finish', g: '' }
    ],
    expressions: ['Je voudrais…', 'L’addition, s’il vous plaît.', 'un peu de / beaucoup de'],
    grammar: ['Precise quantities + de', 'pas de in the negative', '-ir verbs: -is, -is, -it, -issons, -issez, -issent'],
    homework: ['c8']
  },
  {
    id: 'w18', n: 18, dates: '15 Dec 2026', title: 'Les vêtements, les achats', latest: false,
    vocab: [
      { fr: 'la veste', en: 'jacket', g: 'f' },
      { fr: 'le manteau', en: 'coat', g: 'm' },
      { fr: 'la robe', en: 'dress', g: 'f' },
      { fr: 'le pantalon', en: 'trousers', g: 'm' },
      { fr: 'les chaussures', en: 'shoes', g: 'f pl' },
      { fr: 'la taille', en: 'size', g: 'f' }
    ],
    expressions: ['Je peux l’essayer ?', 'Je paie par carte.', 'Quelle est votre taille ?'],
    grammar: ['porter / mettre', 'Demonstratives ce / cette / ces'],
    homework: []
  },
  {
    id: 'w19', n: 19, dates: '19–20 Dec 2026', title: 'Le corps, la santé, les émotions', latest: true,
    vocab: [
      { fr: 'la tête', en: 'head', g: 'f' },
      { fr: 'les yeux', en: 'eyes', g: 'm pl' },
      { fr: 'le dos', en: 'back', g: 'm' },
      { fr: 'le ventre', en: 'stomach', g: 'm' },
      { fr: 'la gorge', en: 'throat', g: 'f' },
      { fr: 'l’oreille', en: 'ear', g: 'f' },
      { fr: 'un rhume', en: 'a cold', g: 'm' },
      { fr: 'la fièvre', en: 'fever', g: 'f' },
      { fr: 'content / contente', en: 'happy / glad', g: '' },
      { fr: 'fatigué / fatiguée', en: 'tired', g: '' },
      { fr: 'inquiet / inquiète', en: 'worried', g: '' }
    ],
    expressions: ['Je suis malade.', 'J’ai mal à la tête.', 'Où avez-vous mal ?', 'Je me sens bien.', 'Je suis en forme.'],
    grammar: ['avoir mal à + contracted article: au / à la / à l’ / aux', 'avoir is always conjugated: j’ai, tu as, il a…'],
    homework: ['c9', 'slides-dec20']
  },
  {
    id: 'w20', n: 20, dates: '23 Dec 2026', title: 'Class held (Google Meet, 17:00)', latest: true,
    vocab: [],
    expressions: ['Review Les vêtements and Les moyens de transport (teacher DM, 24 Dec).'],
    grammar: [],
    homework: ['c9'],
    note: 'No slides were posted for 23 Dec. The 24 Dec Body & Health assessment is the homework for this stretch.'
  }
];

export function weekById(id) {
  return CLASS_WEEKS.find(w => w.id === id) || null;
}
