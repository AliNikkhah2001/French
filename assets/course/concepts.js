/**
 * Concept tags, teaching cards and "Corrige l'erreur" sentences.
 * Rules, tables and traps are taken from Ali's own class guide (guide-francais-a1-1 v3, his class notes):
 * section numbers point into that guide. Example sentences are original. No textbook (Édito) text.
 * practice: tap items (gap or choose) shown after a card; each has 'after' = the first path node where its words are known.
 */

const IRREGULAR_VERBS = new Set(['aller', 'faire', 'prendre', 'mettre', 'venir', 'vouloir', 'pouvoir', 'devoir', 'savoir', 'voir', 'dire', 'lire', 'écrire', 'boire', 'sortir', 'partir', 'dormir', 'mourir', 'naître', 'ouvrir', 'finir']);
const SPELLING_VERBS = new Set(['manger', 'nager', 'appeler', 'acheter', 'lever', 'accélérer']);

export const CONCEPTS = {
  'etre-avoir': {
    title: 'être ou avoir ?', guide: '§5.1, §5.2, §20.8', after: 'u4.l2',
    en: 'Age, hunger and thirst use avoir. Nationality, job, state and where you are use être.',
    rule: 'âge, faim, soif = avoir · nationalité, métier, état = être',
    rows: [["je suis faim", "j'ai faim"], ['je suis 25 ans', "j'ai 25 ans"]],
    examples: [{ fr: "J'ai faim.", en: "I'm hungry." }, { fr: "J'ai vingt-cinq ans.", en: "I'm 25." }, { fr: 'Je suis iranien.', en: "I'm Iranian." }],
    practice: [
      { fr: 'Il ___ trente ans.', ans: 'a', opts: ['est', 'ai'], en: 'He is thirty.', after: 'u4.l2' },
      { fr: 'Nous ___ soif.', ans: 'avons', opts: ['sommes', 'avez'], en: "We're thirsty.", after: 'u4.l2' },
      { fr: 'Je ___ fatigué.', ans: 'suis', opts: ['ai', 'es'], en: "I'm tired.", after: 'u4.l2' },
      { fr: 'Elle ___ une sœur.', ans: 'a', opts: ['est', 'es'], en: 'She has a sister.', after: 'u4.l2' },
      { fr: 'Vous ___ iranien ?', ans: 'êtes', opts: ['avez', 'est'], en: 'Are you Iranian?', after: 'u4.l2' },
      { fr: 'Ils ___ faim.', ans: 'ont', opts: ['sont', 'a'], en: "They're hungry.", after: 'u4.l2' }
    ]
  },
  'contraction-a': {
    title: 'au, à la, à l’, aux', guide: '§10.4, §20.8', after: 'u4.l3',
    en: 'à + le becomes au, à + les becomes aux. à la and à l’ stay as they are.',
    rule: 'à + le = au ; à + la = à la ; à + l’ = à l’ ; à + les = aux',
    rows: [['à le café', 'au café'], ['à le cinéma', 'au cinéma']],
    examples: [{ fr: 'On va au café ?', en: 'Shall we go to the café?' }, { fr: "Ils vont à l'école.", en: 'They go to school.' }],
    practice: [
      { fr: 'On va ___ café ?', ans: 'au', opts: ['à le', 'à la'], en: 'Shall we go to the café?', after: 'u4.l3' },
      { fr: 'Tu vas ___ cinéma ce soir ?', ans: 'au', opts: ['à le', 'aux'], en: 'Are you going to the cinema tonight?', after: 'u4.l3' },
      { fr: 'Ils vont ___ école.', ans: "à l'", opts: ['au', 'à le'], en: 'They go to school.', after: 'u4.l3' },
      { fr: 'Je vais ___ restaurant.', ans: 'au', opts: ['à le', 'à la'], en: "I'm going to the restaurant.", after: 'u5.l3' },
      { fr: 'Elle travaille ___ banque.', ans: 'à la', opts: ['au', 'à le'], en: 'She works at the bank.', after: 'u5.l3' },
      { fr: 'Il travaille ___ hôpital.', ans: "à l'", opts: ['au', 'à le'], en: 'He works at the hospital.', after: 'u5.l3' },
      { fr: 'On va ___ musée samedi ?', ans: 'au', opts: ['à le', 'à la'], en: 'Shall we go to the museum on Saturday?', after: 'u8.l5' }
    ]
  },
  'prep-country': {
    title: 'en, au, aux, à + lieu', guide: '§3.3', after: 'u2.l2',
    en: 'en + feminine country, au + masculine country, aux + plural country, à + city.',
    rule: 'en France · au Canada · aux États-Unis · à Téhéran',
    rows: [['à France', 'en France'], ['en Canada', 'au Canada']],
    examples: [{ fr: "J'habite en Iran, à Téhéran.", en: 'I live in Iran, in Tehran.' }, { fr: 'Elle habite au Canada.', en: 'She lives in Canada.' }],
    practice: [
      { fr: "J'habite ___ France.", ans: 'en', opts: ['au', 'à'], en: 'I live in France.', after: 'u2.l2' },
      { fr: "J'habite ___ Canada.", ans: 'au', opts: ['en', 'aux'], en: 'I live in Canada.', after: 'u2.l2' },
      { fr: "J'habite ___ États-Unis.", ans: 'aux', opts: ['au', 'en'], en: 'I live in the United States.', after: 'u2.l2' },
      { fr: "J'habite ___ Téhéran.", ans: 'à', opts: ['en', 'au'], en: 'I live in Tehran.', after: 'u2.l2' },
      { fr: "J'habite ___ Japon.", ans: 'au', opts: ['en', 'à'], en: 'I live in Japan.', after: 'u2.l2' },
      { fr: "J'habite ___ Italie.", ans: 'en', opts: ['au', 'aux'], en: 'I live in Italy.', after: 'u2.l2' }
    ]
  },
  'neg-ne-pas': {
    title: 'ne … pas autour du verbe', guide: '§7.3, §10.1, §20.2', after: 'u4.l7',
    en: 'ne goes before the verb and pas right after it. Before a vowel, ne becomes n’.',
    rule: 'ne … pas autour du verbe · n’ devant une voyelle',
    rows: [['je suis pas', 'je ne suis pas'], ['je ne suis dispo pas', 'je ne suis pas dispo']],
    examples: [{ fr: 'Je ne suis pas fatigué.', en: "I'm not tired." }, { fr: "Elle n'habite pas à Paris.", en: "She doesn't live in Paris." }],
    practice: [
      { en: "I'm not tired.", ans: 'Je ne suis pas fatigué.', opts: ['Je suis pas fatigué.', 'Je ne suis fatigué pas.'], after: 'u4.l7' },
      { en: "She doesn't live in Paris.", ans: "Elle n'habite pas à Paris.", opts: ['Elle ne habite pas à Paris.', 'Elle habite ne pas à Paris.'], after: 'u4.l7' },
      { fr: 'Je ___ parle pas allemand.', ans: 'ne', opts: ["n'", 'pas'], en: "I don't speak German.", after: 'u4.l7' },
      { fr: "Il n'est ___ en retard.", ans: 'pas', opts: ['ne', 'non'], en: "He isn't late.", after: 'u4.l7' },
      { en: "I don't work in a factory.", ans: 'Je ne travaille pas dans une usine.', opts: ['Je travaille pas dans une usine.', 'Je ne pas travaille dans une usine.'], after: 'u5.l5' },
      { en: "I'm not available.", ans: 'Je ne suis pas disponible.', opts: ['Je ne suis disponible pas.', 'Je suis ne pas disponible.'], after: 'u8.l2' }
    ]
  },
  'neg-pas-de': {
    title: 'pas de après la négation', guide: '§12.4, §20.8', after: 'u4.l7',
    en: 'After a negative, un, une and des become de (d’ before a vowel).',
    rule: 'un / une / des → de après ne … pas',
    rows: [["je n'ai pas un frère", "je n'ai pas de frère"]],
    examples: [{ fr: "Je n'ai pas de frère.", en: "I don't have a brother." }, { fr: "Tu n'as pas de sœur ?", en: "You don't have a sister?" }],
    practice: [
      { fr: "Je n'ai pas ___ frère.", ans: 'de', opts: ['un', 'une'], en: "I don't have a brother.", after: 'u4.l7' },
      { fr: "Tu n'as pas ___ sœur ?", ans: 'de', opts: ['une', 'la'], en: "You don't have a sister?", after: 'u4.l7' },
      { fr: "Il n'a pas ___ cours aujourd'hui.", ans: 'de', opts: ['un', 'le'], en: "He doesn't have a class today.", after: 'u4.l7' },
      { fr: "Nous n'avons pas ___ rendez-vous.", ans: 'de', opts: ['un', 'le'], en: "We don't have an appointment.", after: 'u8.l1' }
    ]
  },
  'elision': {
    title: 'L’apostrophe : j’, m’, n’, s’il', guide: '§2.3, §20.8, §21.2', after: 'u1.l3',
    en: 'je, me, ne, le, la and si drop their vowel before a vowel or a silent h: j’habite, s’il vous plaît.',
    rule: 'je + voyelle = j’ · si + il = s’il',
    rows: [["je habite", "j'habite"], ['Sil vous plaît', "S'il vous plaît"]],
    examples: [{ fr: "J'habite à Téhéran.", en: 'I live in Tehran.' }, { fr: "S'il vous plaît.", en: 'Please. (polite)' }],
    practice: [
      { fr: '___ habite à Téhéran.', ans: "J'", opts: ['Je', 'Me'], en: 'I live in Tehran.', after: 'u2.l2' },
      { fr: "Je ___ appelle Léa.", ans: "m'", opts: ['me', 'ma'], en: 'My name is Léa.', after: 'u1.l3' },
      { fr: '___ il vous plaît.', ans: "S'", opts: ['Si', 'Se'], en: 'Please. (polite)', after: 'u1.l5' },
      { fr: 'Je ___ habite pas ici.', ans: "n'", opts: ['ne', 'pas'], en: "I don't live here.", after: 'u4.l7' }
    ]
  },
  'accents-cedilla': {
    title: 'Accents et cédille', guide: '§2.2, §21.2', after: 'u1.l4',
    en: 'Accents change the word: ou (or) / où (where). ç sounds like s before a, o, u: ça.',
    rule: 'ça (cédille) · où (accent grave) · très, êtes',
    rows: [['Ca va.', 'Ça va.'], ['Ou êtes-vous ?', 'Où êtes-vous ?']],
    examples: [{ fr: 'Ça va ?', en: 'All good?' }, { fr: 'Où êtes-vous ?', en: 'Where are you? (polite)' }],
    practice: [
      { en: 'All good? (casual)', ans: 'Ça va ?', opts: ['Ca va ?', 'Sa va ?'], after: 'u1.l4' },
      { en: 'Where are you? (polite)', ans: 'Où êtes-vous ?', opts: ['Ou êtes-vous ?', 'Où etes-vous ?'], after: 'u1.l5' },
      { en: 'Very well, thanks.', ans: 'Très bien, merci.', opts: ['Tres bien, merci.', 'Trés bien, merci.'], after: 'u1.l4' },
      { en: 'Hello!', ans: 'Bonjour !', opts: ['Bojour !', 'Bonjours !'], after: 'u1.l4' }
    ]
  },
  'tu-vous': {
    title: 'tu ou vous ?', guide: '§1.1, §1.4', after: 'u1.l3',
    en: 'tu for friends, family and children; vous for strangers, staff, teachers, and for several people.',
    rule: 'tu = ami · vous = politesse ou pluriel',
    rows: [['Salut, madame !', 'Bonjour, madame !'], ['Comment tu vas, monsieur ?', 'Comment allez-vous, monsieur ?']],
    examples: [{ fr: 'Comment allez-vous ?', en: 'How are you? (polite)' }, { fr: "Tu t'appelles comment ?", en: "What's your name? (to a friend)" }],
    practice: [
      { en: 'How are you? (to your teacher)', ans: 'Comment allez-vous ?', opts: ['Ça va, toi ?', 'Et toi, ça va ?'], after: 'u1.l3' },
      { en: 'And you? (to a friend)', ans: 'Et toi ?', opts: ['Et vous, madame ?', 'Et vous, monsieur ?'], after: 'u1.l3' },
      { en: "What's your name? (to a new classmate, casual)", ans: "Tu t'appelles comment ?", opts: ['Comment vous appelez-vous, monsieur ?', 'Vous vous appelez comment, madame ?'], after: 'u1.l3' },
      { en: 'Goodbye! (to a shopkeeper)', ans: 'Au revoir, madame !', opts: ['Salut, madame !', 'Coucou, madame !'], after: 'u1.l3' }
    ]
  },
  'num-70-99': {
    title: 'Les nombres 70–99', guide: '§4.2, §4.4', after: 'u3.l4',
    en: '70 = soixante-dix (60 + 10), 80 = quatre-vingts (4 × 20), 90 = quatre-vingt-dix (4 × 20 + 10).',
    rule: '77 = soixante-dix-sept · 80 = quatre-vingts · 91 = quatre-vingt-onze',
    rows: [['soixante-dix-sept = 67', 'soixante-dix-sept = 77']],
    examples: [{ fr: 'soixante et onze', en: '71' }, { fr: 'quatre-vingt-dix-neuf', en: '99' }],
    practice: [], practiceKind: { numbers: [70, 99] }
  },
  'num-phone-price': {
    title: 'Téléphone et prix', guide: '§4.3, §4.5', after: 'u3.l7',
    en: 'Phone numbers are read in pairs: 06 12 34 56 78. Prices: euros, then centimes: 3,50 € = trois euros cinquante.',
    rule: 'zéro six, douze, trente-quatre… · trois euros cinquante',
    rows: [['zéro, six, un, deux…', 'zéro six, douze…']],
    examples: [{ fr: 'Ça fait trois euros cinquante.', en: "That's €3.50." }],
    practice: [], practiceKind: { phone: true }
  },
  'er-endings': {
    title: 'Les verbes en -ER', guide: '§6.1, §6.2', after: 'u4.l6',
    en: 'Drop -er and add -e, -es, -e, -ons, -ez, -ent. je parle, tu parles, il parle and ils parlent sound the same.',
    rule: '-e, -es, -e, -ons, -ez, -ent',
    rows: [['tu parle', 'tu parles'], ['ils parlont', 'ils parlent']],
    examples: [{ fr: 'Nous parlons français.', en: 'We speak French.' }, { fr: 'Ils travaillent à Paris.', en: 'They work in Paris.' }],
    practice: [], practiceKind: { conj: ['parler', 'aimer', 'habiter', 'travailler', 'regarder', 'écouter'] }
  },
  'verb-forms': {
    title: 'Les verbes irréguliers', guide: '§5.3–§5.7', after: 'u4.l5',
    en: 'aller, faire, prendre, mettre, vouloir and venir have their own forms. Learn them as a little song: je vais, tu vas, il va… je veux, je viens.',
    rule: 'je vais · je fais · je prends · je mets · je veux · je viens',
    rows: [['je va', 'je vais'], ['vous faisez', 'vous faites'], ['je veut', 'je veux']],
    examples: [{ fr: 'Nous allons au café.', en: "We're going to the café." }, { fr: 'Vous faites du sport ?', en: 'Do you do sport?' }, { fr: 'Je veux un café.', en: 'I want a coffee.' }],
    practice: [], practiceKind: { conj: ['aller', 'faire', 'prendre', 'mettre', 'vouloir', 'venir'] }
  },
  'gender-agreement': {
    title: 'Masculin et féminin', guide: '§3.1, §7.1, §20.5', after: 'u2.l3',
    en: 'Nationalities and jobs agree with the person: -ien → -ienne, -ier → -ière, -eur → -euse, -teur → -trice.',
    rule: 'iranien → iranienne · infirmier → infirmière · serveur → serveuse · acteur → actrice',
    rows: [['elle est canadien', 'elle est canadienne'], ['une infirmier', 'une infirmière']],
    examples: [{ fr: 'Elle est iranienne.', en: 'She is Iranian.' }, { fr: 'Sophie est infirmière.', en: 'Sophie is a nurse.' }],
    practice: [
      { fr: 'Léa est ___.', ans: 'canadienne', opts: ['canadien', 'canadiens'], en: 'Léa is Canadian.', after: 'u2.l3' },
      { fr: 'Paul est ___.', ans: 'italien', opts: ['italienne', 'italiennes'], en: 'Paul is Italian.', after: 'u2.l3' },
      { fr: 'Sophie est ___.', ans: 'infirmière', opts: ['infirmier', 'infirmiers'], en: 'Sophie is a nurse.', after: 'u5.l1' },
      { fr: 'Marc est ___.', ans: 'serveur', opts: ['serveuse', 'serveurs'], en: 'Marc is a waiter.', after: 'u5.l1' },
      { fr: 'Elle est ___.', ans: 'actrice', opts: ['acteur', 'acteurs'], en: 'She is an actress.', after: 'u5.l1' },
      { fr: 'Nina est ___.', ans: 'vendeuse', opts: ['vendeur', 'vendeurs'], en: 'Nina is a sales assistant.', after: 'u5.l1' }
    ]
  },
  'job-no-article': {
    title: 'Il est médecin / c’est un médecin', guide: '§7.4', after: 'u5.l2',
    en: 'After il est / elle est / je suis, no article before a job. With c’est, use un / une.',
    rule: 'il est enseignant · c’est un enseignant',
    rows: [['il est un enseignant', 'il est enseignant'], ["c'est médecin", "c'est un médecin"]],
    examples: [{ fr: 'Elle est infirmière.', en: 'She is a nurse.' }, { fr: "C'est un cuisinier.", en: "He's a cook." }],
    practice: [
      { en: 'He is a teacher.', ans: 'Il est enseignant.', opts: ['Il est un enseignant.', 'Il a enseignant.'], after: 'u5.l2' },
      { en: 'She is a nurse.', ans: 'Elle est infirmière.', opts: ['Elle est une infirmière.', 'Elle est infirmier.'], after: 'u5.l2' },
      { en: "He's a doctor. (pointing him out)", ans: "C'est un médecin.", opts: ["C'est médecin.", 'Il est un médecin.'], after: 'u5.l2' },
    ]
  },
  'work-prep': {
    title: 'à, dans, chez + lieu de travail', guide: '§7.2, §7.3', after: 'u5.l3',
    en: 'travailler à + a known place (à l’hôpital), dans + un/une (dans une usine), chez + a company or a person (chez Picret).',
    rule: 'à l’hôpital · dans une banque · chez Picret',
    rows: [['je travaille chez une usine', 'je travaille dans une usine']],
    examples: [{ fr: 'Je travaille dans un bureau.', en: 'I work in an office.' }, { fr: 'Il travaille chez Picret.', en: 'He works at Picret.' }],
    practice: [
      { fr: 'Je travaille ___ une usine.', ans: 'dans', opts: ['chez', 'à'], en: 'I work in a factory.', after: 'u5.l3' },
      { fr: 'Il travaille ___ Picret.', ans: 'chez', opts: ['dans', 'à la'], en: 'He works at Picret.', after: 'u5.l3' },
      { fr: "Elle travaille ___ l'hôpital.", ans: 'à', opts: ['chez', 'dans'], en: 'She works at the hospital.', after: 'u5.l3' },
      { fr: 'Tu travailles ___ un restaurant ?', ans: 'dans', opts: ['chez', 'à'], en: 'Do you work in a restaurant?', after: 'u5.l3' }
    ]
  },
  'question-forms': {
    title: 'Trois façons de poser une question', guide: '§7.3, §8.5, §20.3', after: 'u5.l4',
    en: 'Rising voice (Tu travailles où ?), est-ce que (Est-ce que tu travailles ?) or inversion with a hyphen (Travaillez-vous ?).',
    rule: 'intonation · est-ce que · verbe-sujet',
    rows: [['Travaillez vous ?', 'Travaillez-vous ?'], ['Est-ce que vous travaillez-vous ?', 'Est-ce que vous travaillez ?']],
    examples: [{ fr: 'Où travaillez-vous ?', en: 'Where do you work? (polite)' }, { fr: 'Est-ce que tu es enseignant ?', en: 'Are you a teacher?' }],
    practice: [
      { en: 'Do you work in a bank? (polite)', ans: 'Travaillez-vous dans une banque ?', opts: ['Travaillez vous dans une banque ?', 'Est-ce que travaillez-vous dans une banque ?'], after: 'u5.l4' },
      { en: 'Are you a teacher? (friend)', ans: 'Est-ce que tu es enseignant ?', opts: ['Est-ce que es-tu enseignant ?', 'Est-ce tu es enseignant ?'], after: 'u5.l4' },
      { fr: 'À quelle heure ___ le cours ?', ans: 'commence', opts: ['commencez', 'commençons'], en: 'What time does the class start?', after: 'u6.l5' }
    ]
  },
  'question-words': {
    title: 'Où, quand, combien, quel', guide: '§20.3', after: 'u5.l4',
    en: 'où = where · quand = when · combien = how much / how many · quel / quelle = which, what.',
    rule: 'où ? lieu · quand ? moment · combien ? quantité · quelle heure ?',
    rows: [['Quand habites-tu ?', 'Où habites-tu ?']],
    examples: [{ fr: 'Où travaillez-vous ?', en: 'Where do you work?' }, { fr: 'Quelle heure est-il ?', en: 'What time is it?' }],
    practice: [
      { fr: '___ habites-tu ?', ans: 'Où', opts: ['Quand', 'Combien'], en: 'Where do you live?', after: 'u5.l4' },
      { fr: '___ heure est-il ?', ans: 'Quelle', opts: ['Quel', 'Quand'], en: 'What time is it?', after: 'u6.l1' },
      { fr: '___ est ton anniversaire ?', ans: 'Quand', opts: ['Où', 'Combien'], en: 'When is your birthday?', after: 'u7.l5' },
      { fr: '___ de mois y a-t-il dans une année ?', ans: 'Combien', opts: ['Quand', 'Où'], en: 'How many months are there in a year?', after: 'u7.l5' }
    ]
  },
  'time-telling': {
    title: 'Dire l’heure : et demie, moins le quart', guide: '§8.2, §20.8', after: 'u6.l2',
    en: 'heure is feminine: et demie. moins takes minutes off the NEXT hour: 7:45 = huit heures moins le quart. midi et demi (midi is masculine).',
    rule: '7:30 = sept heures et demie · 7:45 = huit heures moins le quart',
    rows: [['sept heures et demi', 'sept heures et demie'], ['huit heures moins le quart = 8:15', '= 7:45']],
    examples: [{ fr: 'Il est sept heures et demie.', en: "It's half past seven." }, { fr: 'Il est huit heures moins le quart.', en: "It's a quarter to eight." }],
    practice: [
      { fr: 'Il est sept heures et ___.', ans: 'demie', opts: ['demi', 'demis'], en: "It's half past seven.", after: 'u6.l2' },
      { fr: 'Il est huit heures moins le ___.', ans: 'quart', opts: ['demie', 'quarts'], en: "It's a quarter to eight.", after: 'u6.l3' },
      { fr: 'Le cours commence ___ neuf heures.', ans: 'à', opts: ['en', 'au'], en: 'The class starts at nine.', after: 'u6.l5' }
    ],
    practiceKind: { clock: true }
  },
  'dates': {
    title: 'Dire la date', guide: '§9.3', after: 'u7.l4',
    en: 'le + number + month: le quatorze février. Only the 1st is different: le premier janvier.',
    rule: 'le premier mars · le deux mars · le vingt et un mars',
    rows: [['le un mars', 'le premier mars']],
    examples: [{ fr: 'Noël, c’est le vingt-cinq décembre.', en: 'Christmas is on 25 December.' }, { fr: 'Aujourd’hui, c’est le premier avril.', en: "Today is 1 April." }],
    practice: [
      { fr: 'Aujourd’hui, c’est le ___ mars.', ans: 'premier', opts: ['un', 'une'], en: 'Today is 1 March.', after: 'u7.l4' },
      { fr: 'Noël, c’est le ___ décembre.', ans: 'vingt-cinq', opts: ['vingt-cinquième', 'vingt et cinq'], en: 'Christmas is on 25 December.', after: 'u7.l4' }
    ],
    practiceKind: { calendar: true }
  },
  'seasons': {
    title: 'au printemps, en été', guide: '§9.1', after: 'u7.l3',
    en: 'au printemps, but en été, en automne, en hiver (they start with a vowel sound).',
    rule: 'au printemps · en été · en automne · en hiver',
    rows: [['en printemps', 'au printemps'], ['au hiver', 'en hiver']],
    examples: [{ fr: 'Il fait froid en hiver.', en: "It's cold in winter." }, { fr: 'Les fleurs poussent au printemps.', en: 'Flowers grow in spring.' }],
    practice: [
      { fr: 'Mon anniversaire est ___ printemps.', ans: 'au', opts: ['en', 'à la'], en: 'My birthday is in spring.', after: 'u7.l3' },
      { fr: 'Il fait chaud ___ été.', ans: 'en', opts: ['au', 'à'], en: "It's hot in summer.", after: 'u7.l3' },
      { fr: 'Il fait froid ___ hiver.', ans: 'en', opts: ['au', 'à'], en: "It's cold in winter.", after: 'u7.l3' },
      { fr: 'Les feuilles tombent ___ automne.', ans: 'en', opts: ['au', 'à la'], en: 'Leaves fall in autumn.', after: 'u7.l3' }
    ]
  },
  'presence': {
    title: 'Être là : tu es ici ?', guide: '§21.2', after: 'u4.l1',
    en: 'To say where someone is, French uses être, never avoir: Tu es là ? Vous êtes ici ?',
    rule: 'présence = être',
    rows: [['Tu as ici ?', 'Tu es ici ?']],
    examples: [{ fr: 'Tu es ici ?', en: 'Are you here?' }, { fr: 'Vous êtes où ?', en: 'Where are you? (polite)' }],
    practice: [
      { en: 'Are you here? (to a friend)', ans: 'Tu es ici ?', opts: ['Tu as ici ?', 'Tu es à ici ?'], after: 'u4.l1' },
      { en: 'Where are you? (polite)', ans: 'Vous êtes où ?', opts: ['Vous avez où ?', 'Vous est où ?'], after: 'u4.l1' },
      { en: 'She is in class.', ans: 'Elle est en classe.', opts: ['Elle a en classe.', 'Elle es en classe.'], after: 'u4.l1' }
    ]
  },
  'rdv-pour': {
    title: 'Un rendez-vous pour mardi', guide: '§10.1, §20.8', after: 'u8.l1',
    en: 'You book an appointment pour a day: un rendez-vous pour mardi (not de mardi).',
    rule: 'rendez-vous pour + jour',
    rows: [['rendez-vous de mardi', 'rendez-vous pour mardi']],
    examples: [{ fr: 'Je voudrais un rendez-vous pour mardi.', en: "I'd like an appointment for Tuesday." }],
    practice: [
      { fr: 'Je voudrais un rendez-vous ___ mardi.', ans: 'pour', opts: ['de', 'en'], en: "I'd like an appointment for Tuesday.", after: 'u8.l1' },
      { fr: 'Un rendez-vous ___ demain, c’est possible ?', ans: 'pour', opts: ['de', 'en'], en: 'An appointment for tomorrow, is that possible?', after: 'u8.l1' }
    ]
  },
  'sounds': {
    title: 'Des sons proches', guide: '§2.3', after: 'u1.l4',
    en: 'Some French sounds are close: u / ou, deux / douze, il / ils with a liaison. Listen to the vowel and the ending.',
    rule: 'ils ont (z) ≠ ils sont (s)',
    rows: [['ils sont = they have', 'ils ont = they have']],
    examples: [{ fr: 'ils ont', en: 'they have' }, { fr: 'ils sont', en: 'they are' }],
    practice: [], practiceKind: { minimal: true }
  },
  'spelling': {
    title: 'Épeler en français', guide: '§2.1–§2.3', after: 'u1.l4',
    en: 'E sounds like "euh", I like "ee", G like "jé", J like "ji". Say accents aloud: E accent aigu.',
    rule: 'G = jé · J = ji · E = euh · I = i',
    rows: [['G = ji', 'G = jé']],
    examples: [{ fr: 'A, L, I', en: 'Ali' }],
    practice: [], practiceKind: { spell: true }
  },
  'er-spelling': {
    title: 'Les verbes en -ER qui changent', guide: '§6.5, §6.6', after: 'u4.l8',
    en: 'Keep the e after g and c: nous mangeons, nous commençons. appeler doubles the l before a silent ending (j’appelle) but not before -ons (nous appelons). acheter and lever take è before a silent ending: j’achète, je me lève, but nous achetons, nous levons.',
    rule: 'nous mangeons · j’appelle / nous appelons · j’achète / nous achetons',
    rows: [['nous mangons', 'nous mangeons'], ["j'apelle", "j'appelle"], ["j'achete", "j'achète"]],
    examples: [{ fr: 'Nous mangeons à midi.', en: 'We eat at noon.' }, { fr: "J'appelle Léa.", en: 'I call Léa.' }, { fr: "J'achète un café.", en: 'I buy a coffee.' }],
    practice: [
      { fr: 'Nous ___ à midi.', ans: 'mangeons', opts: ['mangons', 'mangez'], en: 'We eat at noon.', after: 'u4.l8' },
      { fr: "J'___ Léa ce soir.", ans: 'appelle', opts: ['apelle', 'appelons'], en: 'I call Léa this evening.', after: 'u4.l8' },
      { fr: 'Nous ___ Marc.', ans: 'appelons', opts: ['appellent', 'appellez'], en: 'We call Marc.', after: 'u4.l8' },
      { fr: "J'___ un café.", ans: 'achète', opts: ['achetez', 'achetons'], en: 'I buy a coffee.', after: 'u4.l8' },
      { en: 'We eat at eight. (spelling)', ans: 'Nous mangeons à huit heures.', opts: ['Nous mangons à huit heures.', 'Nous mangez à huit heures.'], after: 'u4.l8' },
      { en: 'My name is Ali. (two p, one l)', ans: "Je m'appelle Ali.", opts: ["Je m'apelle Ali.", "Je m'appellé Ali."], after: 'u4.l8' }
    ]
  },
  'pronominal': {
    title: 'Les verbes pronominaux', guide: '§11.2, §11.3', after: 'u9.l2',
    en: 'The little pronoun matches the subject: je me lève, tu te lèves, il se lève, nous nous levons. Before a vowel, me, te and se become m’, t’ and s’: je m’habille. In the negative, ne comes before that pronoun: je ne me lève pas.',
    rule: 'je me lève · je m’habille · je ne me lève pas',
    rows: [['je se lève', 'je me lève'], ['je me lève pas', 'je ne me lève pas'], ["je m'habille pas", "je ne m'habille pas"]],
    examples: [{ fr: 'Je me lève à sept heures.', en: 'I get up at seven.' }, { fr: "Je m'habille.", en: 'I get dressed.' }, { fr: 'Je ne me lève pas tôt.', en: "I don't get up early." }],
    practice: [
      { fr: 'Je ___ lève à sept heures.', ans: 'me', opts: ['se', 'te'], en: 'I get up at seven.', after: 'u9.l2' },
      { fr: 'Tu ___ lèves tôt ?', ans: 'te', opts: ['me', 'se'], en: 'Do you get up early?', after: 'u9.l2' },
      { fr: 'Nous ___ levons à sept heures.', ans: 'nous', opts: ['se', 'vous'], en: 'We get up at seven.', after: 'u9.l2' },
      { fr: "Je ___ habille.", ans: "m'", opts: ['me', "s'"], en: 'I get dressed.', after: 'u9.l2' },
      { en: "I don't get up early.", ans: 'Je ne me lève pas tôt.', opts: ['Je me lève pas tôt.', 'Je ne lève pas me tôt.'], after: 'u9.l3' },
      { en: "She doesn't go to bed at midnight.", ans: 'Elle ne se couche pas à minuit.', opts: ['Elle se couche pas à minuit.', 'Elle ne couche pas se à minuit.'], after: 'u9.l3' },
      { fr: 'Je ___ me douche pas le soir.', ans: 'ne', opts: ['pas', 'te'], en: "I don't shower in the evening.", after: 'u9.l3' }
    ]
  },
  'futur-proche': {
    title: 'Le futur proche', guide: '§13.1', after: 'u11.l1',
    en: 'Near future is aller in the present plus an infinitive: je vais voyager, tu vas faire quoi ? The infinitive does not change. In the negative, ne… pas wraps the form of aller: je ne vais pas voyager.',
    rule: 'aller (présent) + infinitif',
    rows: [['je vais à voyager', 'je vais voyager'], ['je vais voyage', 'je vais voyager'], ['je vais pas voyager', 'je ne vais pas voyager']],
    examples: [{ fr: 'Je vais voyager samedi.', en: "I'm going to travel on Saturday." }, { fr: 'Tu vas faire quoi ce soir ?', en: 'What are you going to do this evening?' }, { fr: 'Je ne vais pas voyager.', en: "I'm not going to travel." }],
    practice: [
      { fr: 'Je ___ voyager.', ans: 'vais', opts: ['vas', 'voyagerai'], en: "I'm going to travel.", after: 'u11.l1' },
      { fr: 'Tu ___ venir ?', ans: 'vas', opts: ['vais', 'vont'], en: 'Are you going to come?', after: 'u11.l1' },
      { fr: 'Nous ___ manger.', ans: 'allons', opts: ['allez', 'vont'], en: "We're going to eat.", after: 'u11.l1' },
      { fr: 'Je ne ___ pas voyager.', ans: 'vais', opts: ['vas', 'aller'], en: "I'm not going to travel.", after: 'u11.l2' },
      { fr: 'Je vais sortir ___.', ans: 'ce soir', opts: ['hier', 'jamais'], en: "I'm going to go out this evening.", after: 'u11.l4' },
      { en: "I'm going to travel on Saturday.", ans: 'Je vais voyager samedi.', opts: ['Je voyagerai samedi.', 'Je suis voyager samedi.'], after: 'u11.l5' }
    ]
  },
  'futur-simple-reco': {
    title: 'Reconnaître le futur', guide: '§13.1', after: 'u11.l5',
    en: 'A form like je voyagerai or tu feras is the simple future. You only need to recognise it when you read. To talk about a plan, use aller + infinitive.',
    rule: 'je voyagerai = lecture · je vais voyager = plan',
    rows: [['je vais voyager (plan)', 'je voyagerai (lecture)']],
    examples: [{ fr: 'Je voyagerai samedi.', en: 'I will travel on Saturday. (recognise)' }, { fr: 'Je vais voyager samedi.', en: "I'm going to travel on Saturday." }],
    practice: [
      { fr: 'Je ___ samedi. (written future)', ans: 'voyagerai', opts: ['vais voyager', 'voyage'], en: 'I will travel on Saturday.', after: 'u11.l5' },
      { fr: 'Tu ___ un gâteau. (written future)', ans: 'feras', opts: ['vas faire', 'fais'], en: 'You will make a cake.', after: 'u11.l5' },
      { en: 'A plan, not the written future.', ans: 'Je vais lire un livre.', opts: ['Je lirai un livre.', 'Je suis lire un livre.'], after: 'u11.l5' }
    ]
  },
  'meteo': {
    title: 'Il fait ou il y a ?', guide: '§14.3, §14.4', after: 'u12.l1',
    en: 'Weather with an adjective uses il fait: il fait beau, il fait froid. Weather with a noun uses il y a: il y a du soleil, il y a du vent. Rain and snow are verbs: il pleut, il neige.',
    rule: 'il fait beau · il y a du soleil · il pleut',
    rows: [['il est beau', 'il fait beau'], ['il fait du soleil', 'il y a du soleil']],
    examples: [{ fr: 'Il fait beau aujourd’hui.', en: "It's nice weather today." }, { fr: 'Il y a du soleil.', en: "It's sunny." }, { fr: 'Il pleut.', en: "It's raining." }],
    practice: [
      { fr: 'Il ___ beau.', ans: 'fait', opts: ['est', 'a'], en: "It's nice weather.", after: 'u12.l1' },
      { fr: 'Il fait ___.', ans: 'froid', opts: ['soleil', 'pluie'], en: "It's cold.", after: 'u12.l1' },
      { fr: 'Il ___ du soleil.', ans: 'y a', opts: ['fait', 'est'], en: "It's sunny.", after: 'u12.l2' },
      { fr: 'Il y a ___ vent.', ans: 'du', opts: ['de la', 'de'], en: "It's windy.", after: 'u12.l2' },
      { fr: 'Il ___.', ans: 'pleut', opts: ['pleuvoir', 'fait pluie'], en: "It's raining.", after: 'u12.l3' },
      { fr: '___ hiver, il neige.', ans: 'En', opts: ['Au', 'À le'], en: 'In winter, it snows.', after: 'u12.l4' }
    ]
  },
  'partitive': {
    title: 'du, de la, des, pas de', guide: '§11.4, §19.7', after: 'u9.l4',
    en: 'Some, not a whole one: du before a masculine noun (du pain), de la before a feminine noun (de la salade), de l’ before a vowel (de l’eau), des in the plural. After a negative, all of them become de: pas de pain. The same articles appear with sport: faire du yoga, faire de la musculation.',
    rule: 'du pain · de la salade · de l’eau · pas de café',
    rows: [['je veux de le pain', 'je veux du pain'], ["je n'ai pas du pain", "je n'ai pas de pain"]],
    examples: [{ fr: 'Je voudrais du pain.', en: "I'd like some bread." }, { fr: 'Elle fait de la musculation.', en: 'She does weight training.' }, { fr: "Je ne fais pas de sport.", en: "I don't do sport." }],
    practice: [
      { fr: 'Elle fait ___ jogging.', ans: 'du', opts: ['de la', 'de'], en: 'She goes jogging.', after: 'u9.l4' },
      { fr: 'Il fait ___ musculation.', ans: 'de la', opts: ['du', 'de le'], en: 'He does weight training.', after: 'u9.l4' },
      { fr: 'Je ne fais pas ___ sport.', ans: 'de', opts: ['du', 'de la'], en: "I don't do any sport.", after: 'u9.l4' },
      { fr: 'Je voudrais ___ pain.', ans: 'du', opts: ['de la', 'de le'], en: "I'd like some bread.", after: 'u16.l4' },
      { fr: 'Je voudrais ___ salade.', ans: 'de la', opts: ['du', 'de le'], en: "I'd like some lettuce.", after: 'u16.l4' },
      { fr: 'Je voudrais ___ eau.', ans: "de l'", opts: ['du', 'de la'], en: "I'd like some water.", after: 'u16.l4' },
      { fr: 'Je ne veux pas ___ café.', ans: 'de', opts: ['du', 'de la'], en: "I don't want any coffee.", after: 'u16.l4' }
    ]
  },
  'prep-place': {
    title: 'Où est… ? dans, sur, sous', guide: '§15.1', after: 'u13.l4',
    en: 'Place: dans (inside), sur (on), sous (under), devant (in front of), derrière (behind), entre (between). Ask with où: Où est le chat ?',
    rule: 'dans le sac · sur la table · sous la chaise · devant la porte',
    rows: [['le chat est dans la table', 'le chat est sur la table'], ['devant de la porte', 'devant la porte']],
    examples: [{ fr: 'Le chat est sur la table.', en: 'The cat is on the table.' }, { fr: 'Le sac est sous la chaise.', en: 'The bag is under the chair.' }],
    practice: [
      { fr: 'Le chat est ___ la table.', ans: 'sur', opts: ['dans', 'sous'], en: 'The cat is on the table.', after: 'u13.l4' },
      { fr: 'Le sac est ___ la chaise.', ans: 'sous', opts: ['sur', 'devant'], en: 'The bag is under the chair.', after: 'u13.l4' },
      { fr: 'Le livre est ___ le sac.', ans: 'dans', opts: ['sur', 'sous'], en: 'The book is in the bag.', after: 'u13.l4' },
      { fr: 'Le chat est ___ la porte.', ans: 'devant', opts: ['derrière', 'sous'], en: 'The cat is in front of the door.', after: 'u13.l4' },
      { fr: 'La lampe est ___ la table et la chaise.', ans: 'entre', opts: ['dans', 'sur'], en: 'The lamp is between the table and the chair.', after: 'u13.l4' }
    ]
  },
  'il-y-a': {
    title: 'Il y a / il n’y a pas de', guide: '§15.5', after: 'u13.l3',
    en: 'Il y a means there is or there are. The noun keeps un, une or a number. In the negative, that article becomes de: il n’y a pas de jardin.',
    rule: 'il y a un salon · il n’y a pas de jardin',
    rows: [["il n'y a pas un jardin", "il n'y a pas de jardin"], ["il n'y a pas du lait", "il n'y a pas de lait"]],
    examples: [{ fr: 'Il y a un salon.', en: 'There is a living room.' }, { fr: "Il n'y a pas de jardin.", en: 'There is no garden.' }],
    practice: [
      { fr: 'Il y a ___ salon.', ans: 'un', opts: ['une', 'de'], en: 'There is a living room.', after: 'u13.l3' },
      { fr: "Il n'y a pas ___ jardin.", ans: 'de', opts: ['un', 'du'], en: 'There is no garden.', after: 'u13.l3' },
      { fr: "Il n'y a pas ___ balcon.", ans: 'de', opts: ['un', 'le'], en: 'There is no balcony.', after: 'u13.l3' },
      { en: 'There is no garden.', ans: "Il n'y a pas de jardin.", opts: ["Il n'y a pas un jardin.", "Il n'y a pas du jardin."], after: 'u13.l3' }
    ]
  },
  'adj-colour-agreement': {
    title: 'Les couleurs et l’accord', guide: '§15.6', after: 'u13.l5',
    en: 'Most colour adjectives agree: un sac bleu, une voiture bleue. marron and orange never change: des sacs marron, une lampe orange.',
    rule: 'une voiture bleue · des sacs marron (invariable)',
    rows: [['une voiture bleu', 'une voiture bleue'], ['des sacs marrons', 'des sacs marron']],
    examples: [{ fr: 'Une voiture bleue.', en: 'A blue car.' }, { fr: 'Des sacs marron.', en: 'Brown bags.' }, { fr: 'Une lampe orange.', en: 'An orange lamp.' }],
    practice: [
      { fr: 'Une voiture ___.', ans: 'bleue', opts: ['bleu', 'bleus'], en: 'A blue car.', after: 'u13.l5' },
      { fr: 'Un sac ___.', ans: 'noir', opts: ['noire', 'noirs'], en: 'A black bag.', after: 'u13.l5' },
      { fr: 'Des sacs ___.', ans: 'marron', opts: ['marrons', 'marronne'], en: 'Brown bags.', after: 'u13.l5' },
      { fr: 'Une lampe ___.', ans: 'orange', opts: ['oranges', 'orangee'], en: 'An orange lamp.', after: 'u13.l5' },
      { en: 'A blue car.', ans: 'Une voiture bleue.', opts: ['Une voiture bleu.', 'Une voiture bleus.'], after: 'u13.l5' }
    ]
  },
  'poss-gender': {
    title: 'mon, ma, mes', guide: '§12.3, §20.8', after: 'u10.l3',
    en: 'The possessive agrees with the thing owned, not with the person who owns it: mon père, ma sœur, mes parents. Before a vowel, ma becomes mon: mon amie.',
    rule: 'mon père · ma sœur · mon amie · mes parents',
    rows: [['ma père', 'mon père'], ['ma amie', 'mon amie'], ['mon sœur', 'ma sœur']],
    examples: [{ fr: 'Mon père est médecin.', en: 'My father is a doctor.' }, { fr: "Mon amie s'appelle Léa.", en: 'My female friend is called Léa.' }],
    practice: [
      { fr: '___ père est médecin.', ans: 'Mon', opts: ['Ma', 'Mes'], en: 'My father is a doctor.', after: 'u10.l3' },
      { fr: '___ sœur habite à Paris.', ans: 'Ma', opts: ['Mon', 'Mes'], en: 'My sister lives in Paris.', after: 'u10.l3' },
      { fr: "___ amie s'appelle Léa.", ans: 'Mon', opts: ['Ma', 'Mes'], en: 'My female friend is called Léa.', after: 'u10.l3' },
      { fr: '___ parents sont iraniens.', ans: 'Mes', opts: ['Mon', 'Ma'], en: 'My parents are Iranian.', after: 'u10.l3' },
      { en: 'My father is a doctor.', ans: 'Mon père est médecin.', opts: ['Ma père est médecin.', 'Mes père est médecin.'], after: 'u10.l3' }
    ]
  },
  'poss-son-sa': {
    title: 'son, sa, ses', guide: '§12.3, §20.8', after: 'u10.l4',
    en: 'son / sa / ses mean his AND her. They agree with the thing, not with the owner: il aime sa sœur, elle aime son frère.',
    rule: 'pas le possesseur · sa sœur · son frère',
    rows: [['il aime son sœur', 'il aime sa sœur'], ['elle aime sa frère', 'elle aime son frère']],
    examples: [{ fr: 'Il aime sa sœur.', en: 'He loves his sister.' }, { fr: 'Elle aime son frère.', en: 'She loves her brother.' }],
    practice: [
      { fr: 'Il aime ___ sœur.', ans: 'sa', opts: ['son', 'ses'], en: 'He loves his sister.', after: 'u10.l4' },
      { fr: 'Elle aime ___ frère.', ans: 'son', opts: ['sa', 'ses'], en: 'She loves her brother.', after: 'u10.l4' },
      { fr: '___ chat est ici.', ans: 'Leur', opts: ['Notre', 'Son'], en: 'Their cat is here.', after: 'u10.l4' },
      { en: 'He loves his sister.', ans: 'Il aime sa sœur.', opts: ['Il aime son sœur.', 'Il aime ses sœur.'], after: 'u10.l4' }
    ]
  },
  'comparatif': {
    title: 'plus, moins, aussi … que', guide: '§18.1, §20.8', after: 'u15.l1',
    en: 'plus, moins or aussi, then the adjective, then que. moins is spelt with -s. meilleur and pire go with a noun; mieux goes with a verb. Never plus meilleur. Before a noun, plus de / moins de, with no article.',
    rule: 'moins grande · meilleur (nom) · mieux (verbe) · plus de livres',
    rows: [['moin cher', 'moins cher'], ['plus meilleur', 'meilleur'], ['plus des livres', 'plus de livres']],
    examples: [{ fr: 'Paris est moins grande que Téhéran.', en: 'Paris is smaller than Tehran.' }, { fr: 'Il parle mieux français.', en: 'He speaks French better.' }, { fr: "J'ai plus de livres.", en: 'I have more books.' }],
    practice: [
      { fr: 'Paris est ___ grande que Téhéran.', ans: 'moins', opts: ['moin', 'plus'], en: 'Paris is smaller than Tehran.', after: 'u15.l1' },
      { fr: 'Ce café est ___.', ans: 'meilleur', opts: ['mieux', 'meilleure'], en: 'This coffee is better.', after: 'u15.l3' },
      { fr: 'Il parle ___ français.', ans: 'mieux', opts: ['meilleur', 'meilleure'], en: 'He speaks French better.', after: 'u15.l3' },
      { fr: "J'ai plus ___ livres.", ans: 'de', opts: ['des', 'du'], en: 'I have more books.', after: 'u15.l5' },
      { en: 'This coffee is better.', ans: 'Ce café est meilleur.', opts: ['Ce café est plus meilleur.', 'Ce café est plus mieux.'], after: 'u15.l3' }
    ]
  },
  'prep-transport': {
    title: 'en bus, à pied', guide: '§17.2, §20.8', after: 'u14.l2',
    en: 'en + a vehicle you get into: en bus, en métro, en train, en avion, en taxi, en voiture. à pied and à vélo. à + le becomes au: au travail. à + la stays à la: à la gare.',
    rule: 'à pied · à vélo · en métro · au travail · à la gare',
    rows: [['en pied', 'à pied'], ['en vélo', 'à vélo'], ['à le travail', 'au travail']],
    examples: [{ fr: 'Je vais au travail en bus.', en: 'I go to work by bus.' }, { fr: 'Je vais à la gare à pied.', en: 'I walk to the station.' }],
    practice: [
      { fr: 'Je vais au travail ___ bus.', ans: 'en', opts: ['à', 'au'], en: 'I go to work by bus.', after: 'u14.l2' },
      { fr: 'Je vais à la gare ___ pied.', ans: 'à', opts: ['en', 'au'], en: 'I walk to the station.', after: 'u14.l2' },
      { fr: 'Je vais au parc ___ vélo.', ans: 'à', opts: ['en', 'au'], en: 'I go to the park by bicycle.', after: 'u14.l2' },
      { fr: 'Je vais ___ musée.', ans: 'au', opts: ['à le', 'à la'], en: "I'm going to the museum.", after: 'u14.l5' },
      { en: 'I walk to the station.', ans: 'Je vais à la gare à pied.', opts: ['Je vais à la gare en pied.', 'Je vais au gare à pied.'], after: 'u14.l2' }
    ]
  },
  'vais-prendre': {
    title: 'Je vais prendre', guide: '§40.1', after: 'u18.l2',
    en: 'To order, use aller in the present plus prendre, or je voudrais. prendre stays in the infinitive: je vais prendre le plat, not je vais prends.',
    rule: 'je vais prendre · je voudrais · de l’eau',
    rows: [['je vais prends', 'je vais prendre'], ['je voudrais le soupe', 'je voudrais la soupe']],
    examples: [{ fr: 'Je vais prendre le plat.', en: "I'm going to have the main course." }, { fr: 'Je voudrais la soupe.', en: "I'd like the soup." }, { fr: "Je vais prendre de l'eau.", en: "I'm going to have some water." }],
    practice: [
      { fr: 'Je vais ___ le plat.', ans: 'prendre', opts: ['prends', 'pris'], en: "I'm going to have the main course.", after: 'u18.l2' },
      { fr: 'Je ___ la soupe.', ans: 'voudrais', opts: ['voudrait', 'prendre'], en: "I'd like the soup.", after: 'u18.l2' },
      { fr: "Je vais prendre ___ eau.", ans: "de l'", opts: ['du', 'de la'], en: "I'm going to have some water.", after: 'u18.l2' },
      { en: "I'm going to have the main course.", ans: 'Je vais prendre le plat.', opts: ['Je vais prends le plat.', 'Je suis prendre le plat.'], after: 'u18.l2' }
    ]
  },
  'demonstratif': {
    title: 'ce, cet, cette, ces', guide: '§40.2', after: 'u19.l3',
    en: 'ce before a masculine noun that starts with a consonant (ce pantalon). cet before a masculine noun that starts with a vowel or a silent h (cet imperméable). cette before a feminine noun (cette robe). ces before any plural (ces chaussures).',
    rule: 'ce pantalon · cet imperméable · cette robe · ces chaussures',
    rows: [['ce robe', 'cette robe'], ['ce imperméable', 'cet imperméable'], ['cette chaussures', 'ces chaussures']],
    examples: [{ fr: 'Je prends ce pantalon.', en: 'I take this pair of trousers.' }, { fr: 'Je prends cet imperméable.', en: 'I take this raincoat.' }, { fr: 'Je prends cette robe.', en: 'I take this dress.' }],
    practice: [
      { fr: 'Je prends ___ pantalon.', ans: 'ce', opts: ['cet', 'cette'], en: 'I take this pair of trousers.', after: 'u19.l3' },
      { fr: 'Je prends ___ imperméable.', ans: 'cet', opts: ['ce', 'cette'], en: 'I take this raincoat.', after: 'u19.l3' },
      { fr: 'Je prends ___ robe.', ans: 'cette', opts: ['ce', 'cet'], en: 'I take this dress.', after: 'u19.l3' },
      { fr: 'Je prends ___ chaussures.', ans: 'ces', opts: ['ce', 'cette'], en: 'I take these shoes.', after: 'u19.l3' },
      { en: 'I take this dress.', ans: 'Je prends cette robe.', opts: ['Je prends ce robe.', 'Je prends cet robe.'], after: 'u19.l3' }
    ]
  },
  'trop-assez': {
    title: 'trop et assez', guide: '§40.3', after: 'u19.l2',
    en: 'trop means too, assez means enough. The adjective still agrees: une robe trop grande, un manteau trop cher, la robe est trop chère.',
    rule: 'trop grand · assez grand · trop chère',
    rows: [['la robe est trop grand', 'la robe est trop grande'], ['c’est trop assez', 'c’est assez grand']],
    examples: [{ fr: "C'est trop grand.", en: "It's too big." }, { fr: "C'est assez grand.", en: "It's big enough." }, { fr: 'La robe est trop chère.', en: 'The dress is too expensive.' }],
    practice: [
      { fr: "C'est ___ grand.", ans: 'trop', opts: ['assez', 'très'], en: "It's too big.", after: 'u19.l2' },
      { fr: "C'est ___ grand.", ans: 'assez', opts: ['trop', 'moins'], en: "It's big enough.", after: 'u19.l2' },
      { fr: 'La robe est trop ___.', ans: 'grande', opts: ['grand', 'grands'], en: 'The dress is too big.', after: 'u19.l2' },
      { fr: 'La robe est trop ___.', ans: 'chère', opts: ['cher', 'chers'], en: 'The dress is too expensive.', after: 'u19.l5' },
      { en: 'The dress is too big.', ans: 'La robe est trop grande.', opts: ['La robe est trop grand.', 'La robe est assez trop.'], after: 'u19.l2' }
    ]
  },
  'mal-a': {
    title: 'avoir mal à', guide: '§40.4', after: 'u20.l2',
    en: 'Pain uses avoir, not être: j’ai mal à la tête. à + le becomes au (au dos), à + les becomes aux (aux jambes). à + la stays à la.',
    rule: 'à la tête · au dos · aux jambes',
    rows: [['je suis mal à la tête', 'j’ai mal à la tête'], ['j’ai mal à le dos', 'j’ai mal au dos'], ['j’ai mal à les jambes', 'j’ai mal aux jambes']],
    examples: [{ fr: "J'ai mal à la tête.", en: 'My head hurts.' }, { fr: "J'ai mal au dos.", en: 'My back hurts.' }, { fr: "J'ai mal aux jambes.", en: 'My legs hurt.' }],
    practice: [
      { fr: "J'ai mal ___ la tête.", ans: 'à', opts: ['au', 'aux'], en: 'My head hurts.', after: 'u20.l2' },
      { fr: "J'ai mal ___ dos.", ans: 'au', opts: ['à la', 'aux'], en: 'My back hurts.', after: 'u20.l2' },
      { fr: "J'ai mal ___ jambes.", ans: 'aux', opts: ['au', 'à la'], en: 'My legs hurt.', after: 'u20.l2' },
      { en: 'My back hurts.', ans: "J'ai mal au dos.", opts: ["J'ai mal à le dos.", "Je suis mal au dos."], after: 'u20.l2' }
    ]
  },
  'il-faut': {
    title: 'il faut + infinitif', guide: '§40.5', after: 'u20.l5',
    en: 'il faut is followed by an infinitive, with no de: il faut rester. devoir agrees with the person: je dois, tu dois, vous devez, then the infinitive. Negative: il ne faut pas sortir, tu ne dois pas travailler.',
    rule: 'il faut rester · tu dois · il ne faut pas',
    rows: [['il faut de rester', 'il faut rester'], ['il faut ne pas sortir', 'il ne faut pas sortir']],
    examples: [{ fr: 'Il faut rester au lit.', en: 'You have to stay in bed.' }, { fr: 'Tu dois te reposer.', en: 'You must rest.' }, { fr: 'Il ne faut pas sortir.', en: 'You must not go out.' }],
    practice: [
      { fr: 'Il faut ___ au lit.', ans: 'rester', opts: ['de rester', 'resté'], en: 'You have to stay in bed.', after: 'u20.l5' },
      { fr: 'Tu ___ te reposer.', ans: 'dois', opts: ['doit', 'devez'], en: 'You must rest.', after: 'u20.l5' },
      { fr: 'Vous ___ rester au lit.', ans: 'devez', opts: ['dois', 'doit'], en: 'You must stay in bed.', after: 'u20.l5' },
      { fr: 'Il ne ___ pas sortir.', ans: 'faut', opts: ['dois', 'falloir'], en: 'You must not go out.', after: 'u20.l5' },
      { en: 'You have to stay in bed.', ans: 'Il faut rester au lit.', opts: ['Il faut de rester au lit.', 'Il faut resté au lit.'], after: 'u20.l5' }
    ]
  },
  'imperatif': {
    title: 'L’impératif', guide: '§40.6', after: 'u21.l3',
    en: 'Orders have no subject. vous: tournez, prenez, continuez. tu of an -er verb drops the final s: tourne, continue. nous: tournons, allons. Negative: ne tournez pas.',
    rule: 'tourne · tournons · tournez · ne tournez pas',
    rows: [['tournes à droite', 'tourne à droite'], ['ne pas tournez', 'ne tournez pas']],
    examples: [{ fr: 'Tournez à gauche.', en: 'Turn left. (polite)' }, { fr: 'Tourne à droite.', en: 'Turn right. (friend)' }, { fr: 'Ne tournez pas à droite.', en: "Don't turn right." }],
    practice: [
      { fr: '___ à gauche.', ans: 'Tournez', opts: ['Tournes', 'Tu tournez'], en: 'Turn left. (polite)', after: 'u21.l2' },
      { fr: '___ à droite.', ans: 'Tourne', opts: ['Tournes', 'Tournez'], en: 'Turn right. (friend)', after: 'u21.l3' },
      { fr: '___ à gauche.', ans: 'Tournons', opts: ['Tourne', 'Tournez'], en: "Let's turn left.", after: 'u21.l3' },
      { fr: 'Ne ___ pas à droite.', ans: 'tournez', opts: ['tourne', 'tournons'], en: "Don't turn right.", after: 'u21.l3' },
      { en: 'Turn right. (friend)', ans: 'Tourne à droite.', opts: ['Tournes à droite.', 'Tu tourne à droite.'], after: 'u21.l3' }
    ]
  },
  'passe-avoir': {
    title: 'Le passé avec avoir', guide: '§40.7', after: 'u22.l1',
    en: 'A finished event in the past: present of avoir + past participle. Regular: parlé, fini. Irregular: fait, pris, eu, vu. Negation wraps avoir: je n’ai pas parlé. With avoir, the participle does not agree: elle a pris, elle a vu.',
    rule: 'j’ai parlé · j’ai pris · je n’ai pas parlé',
    rows: [['j’ai parler', 'j’ai parlé'], ['j’ai prendu', 'j’ai pris'], ['j’ai pas parlé', 'je n’ai pas parlé'], ['elle a prise', 'elle a pris']],
    examples: [{ fr: "J'ai parlé avec Sara.", en: 'I spoke with Sara.' }, { fr: "J'ai pris le bus.", en: 'I took the bus.' }, { fr: "Je n'ai pas parlé.", en: "I didn't speak." }],
    practice: [
      { fr: "J'ai ___ avec Sara.", ans: 'parlé', opts: ['parler', 'parlai'], en: 'I spoke with Sara.', after: 'u22.l1' },
      { fr: "J'ai ___ le bus.", ans: 'pris', opts: ['prendre', 'prendu'], en: 'I took the bus.', after: 'u22.l2' },
      { fr: "J'ai ___ un film.", ans: 'vu', opts: ['voir', 'vue'], en: 'I saw a film.', after: 'u22.l2' },
      { fr: 'Elle a ___ le train.', ans: 'pris', opts: ['prise', 'prendre'], en: 'She took the train.', after: 'u22.l2' },
      { en: "I didn't speak.", ans: "Je n'ai pas parlé.", opts: ["J'ai pas parlé.", 'Je ne ai pas parlé.'], after: 'u22.l3' }
    ]
  },
  'passe-etre': {
    title: 'Le passé avec être', guide: '§41.1', after: 'u23.l1',
    en: 'aller, arriver, partir, sortir, venir, entrer, rester, tomber and naître take être. The participle agrees with the subject: allé, allée, allés, allées. Pronominal verbs also take être: je me suis levé, elle s’est levée.',
    rule: 'je suis allé · elle est allée · je me suis levé',
    rows: [['j’ai allé', 'je suis allé'], ['elle est allé', 'elle est allée'], ['elle s’a levée', 'elle s’est levée']],
    examples: [{ fr: 'Je suis allé à Lyon.', en: 'I went to Lyon. (man)' }, { fr: 'Elle est allée à Paris.', en: 'She went to Paris.' }, { fr: "Elle s'est levée tard.", en: 'She got up late.' }],
    practice: [
      { fr: 'Je ___ allé à Lyon.', ans: 'suis', opts: ['ai', 'es'], en: 'I went to Lyon.', after: 'u23.l1' },
      { fr: 'Elle est ___ à Paris.', ans: 'allée', opts: ['allé', 'allés'], en: 'She went to Paris.', after: 'u23.l1' },
      { fr: 'Elles sont ___ à la poste.', ans: 'allées', opts: ['allés', 'allée'], en: 'They went to the post office.', after: 'u23.l2' },
      { fr: "Elle s'est ___ tard.", ans: 'levée', opts: ['levé', 'levés'], en: 'She got up late.', after: 'u23.l3' },
      { en: 'She went to Paris.', ans: 'Elle est allée à Paris.', opts: ['Elle est allé à Paris.', 'Elle a allée à Paris.'], after: 'u23.l1' }
    ]
  },
  'imparfait': {
    title: 'L’imparfait', guide: '§41.2', after: 'u24.l1',
    en: 'Use the imparfait for a description or a habit in the past: j’étais, j’avais, il faisait, je jouais. Use the passé composé for one finished event: un jour, je suis tombé. c’était and il y avait describe the scene.',
    rule: 'j’étais · il faisait · un jour je suis tombé',
    rows: [['quand j’ai été petit', 'quand j’étais petit'], ['il a fait chaud toujours', 'il faisait chaud']],
    examples: [{ fr: "Quand j'étais petit, j'habitais à Chiraz.", en: 'When I was little, I lived in Shiraz.' }, { fr: 'Il faisait froid.', en: 'It was cold.' }, { fr: 'Je lisais quand le téléphone a sonné.', en: 'I was reading when the phone rang.' }],
    practice: [
      { fr: "Quand j'___ petit…", ans: 'étais', opts: ['suis', 'ai été'], en: 'When I was little…', after: 'u24.l1' },
      { fr: 'Il ___ chaud.', ans: 'faisait', opts: ['fait', 'a fait'], en: 'It was hot.', after: 'u24.l2' },
      { fr: 'Il y ___ un jardin.', ans: 'avait', opts: ['a', 'est'], en: 'There was a garden.', after: 'u24.l2' },
      { fr: 'Je ___ quand le téléphone a sonné.', ans: 'lisais', opts: ['ai lu', 'lis'], en: 'I was reading when the phone rang.', after: 'u24.l4' },
      { en: 'One day, I fell.', ans: 'Un jour, je suis tombé.', opts: ['Un jour, je tombais.', 'D’habitude, je suis tombé.'], after: 'u24.l4' }
    ]
  },
  'futur-simple': {
    title: 'Le futur simple', guide: '§41.4', after: 'u25.l1',
    en: 'The futur simple is the infinitive plus -ai, -as, -a, -ons, -ez, -ont: je parlerai. Irregular stems: serai, aurai, irai, ferai, viendrai. After si, keep the present: si j’ai le temps, je viendrai.',
    rule: 'je parlerai · je serai · si j’ai, je viendrai',
    rows: [['je vais parlerai', 'je parlerai'], ["si j'aurai", "si j'ai"], ["j'allerai", "j'irai"]],
    examples: [{ fr: 'Je parlerai français.', en: 'I will speak French.' }, { fr: "J'irai à Paris.", en: 'I will go to Paris.' }, { fr: "Si j'ai le temps, je viendrai.", en: 'If I have time, I will come.' }],
    practice: [
      { fr: 'Je ___ français.', ans: 'parlerai', opts: ['parleras', 'parle'], en: 'I will speak French.', after: 'u25.l1' },
      { fr: "J'___ à Paris.", ans: 'irai', opts: ['vais', 'allerai'], en: 'I will go to Paris.', after: 'u25.l2' },
      { fr: "Si j'___ le temps, je viendrai.", ans: 'ai', opts: ['aurai', 'avais'], en: 'If I have time, I will come.', after: 'u25.l3' },
      { en: 'I will go to Paris.', ans: "J'irai à Paris.", opts: ["J'allerai à Paris.", 'Je vais irai à Paris.'], after: 'u25.l2' }
    ]
  },
  'pron-cod': {
    title: 'le, la, les, lui, leur', guide: '§41.6', after: 'u26.l1',
    en: 'le, la, les replace the thing and agree with it. lui replaces à + one person. leur replaces à + several people. They stand before the verb: je la prends, je lui parle.',
    rule: 'je le prends · je la prends · je lui parle · je leur parle',
    rows: [['je prends le', 'je le prends'], ['je parle lui', 'je lui parle'], ['je lui parle à mes amis', 'je leur parle']],
    examples: [{ fr: 'Je le prends.', en: 'I take it. (masculine)' }, { fr: 'Je la prends.', en: 'I take it. (feminine)' }, { fr: 'Je leur parle.', en: 'I speak to them.' }],
    practice: [
      { fr: 'Je ___ prends. (le cadeau)', ans: 'le', opts: ['la', 'lui'], en: 'I take the present.', after: 'u26.l1' },
      { fr: 'Je ___ prends. (la fleur)', ans: 'la', opts: ['le', 'les'], en: 'I take the flower.', after: 'u26.l1' },
      { fr: 'Je ___ parle. (à Léa)', ans: 'lui', opts: ['la', 'leur'], en: 'I speak to Léa.', after: 'u26.l2' },
      { fr: 'Je ___ parle. (à mes amis)', ans: 'leur', opts: ['lui', 'les'], en: 'I speak to my friends.', after: 'u26.l2' },
      { en: 'I give her the present.', ans: 'Je lui donne le cadeau.', opts: ['Je la donne le cadeau.', 'Je donne lui le cadeau.'], after: 'u26.l2' }
    ]
  },
  'pron-yen': {
    title: 'y et en', guide: '§41.8', after: 'u26.l3',
    en: 'y replaces à + a place: j’y vais. en replaces de + a thing or a number: j’en veux, j’en prends deux.',
    rule: 'j’y vais · j’en veux · je n’en veux pas',
    rows: [["j'en vais", "j'y vais"], ["j'y veux du pain", "j'en veux"], ['je veux en', "j'en veux"]],
    examples: [{ fr: "J'y vais.", en: "I'm going there." }, { fr: "J'en veux.", en: 'I want some.' }, { fr: "Je n'en veux pas.", en: "I don't want any." }],
    practice: [
      { fr: "J'___ vais.", ans: 'y', opts: ['en', 'lui'], en: "I'm going there.", after: 'u26.l3' },
      { fr: "J'___ veux.", ans: 'en', opts: ['y', 'le'], en: 'I want some.', after: 'u26.l4' },
      { fr: "Je n'___ veux pas.", ans: 'en', opts: ['y', 'le'], en: "I don't want any.", after: 'u26.l4' },
      { en: "I'm going there.", ans: "J'y vais.", opts: ["J'en vais.", 'Je vais y.'], after: 'u26.l3' }
    ]
  },
  'pron-place': {
    title: 'Où va le pronom', guide: '§41.9', after: 'u26.l5',
    en: 'Before a normal verb, and before avoir in the passé composé: je l’ai pris, je lui ai parlé. After the verb in a positive order: prends-le. Before the verb again in a negative order: ne le prends pas.',
    rule: 'je l’ai pris · prends-le · ne le prends pas',
    rows: [["j'ai le pris", "je l'ai pris"], ['ne prends-le pas', 'ne le prends pas']],
    examples: [{ fr: "Je l'ai pris.", en: 'I took it.' }, { fr: 'Prends-le.', en: 'Take it.' }, { fr: 'Ne le prends pas.', en: "Don't take it." }],
    practice: [
      { fr: "Je ___ ai pris.", ans: "l'", opts: ['lui', 'y'], en: 'I took it.', after: 'u26.l5' },
      { fr: 'Prends-___.', ans: 'le', opts: ['la', 'lui'], en: 'Take it.', after: 'u26.l5' },
      { fr: 'Ne ___ prends pas.', ans: 'le', opts: ['lui', 'en'], en: "Don't take it.", after: 'u26.l5' },
      { en: "Don't take it.", ans: 'Ne le prends pas.', opts: ['Ne prends-le pas.', 'Prends-le pas.'], after: 'u26.l5' }
    ]
  },
  'superlatif': {
    title: 'Le plus, le moins', guide: '§42.1', after: 'u27.l2',
    en: 'le plus / le moins + adjective. The article and the adjective agree: le plus grand, la plus grande, le moins cher, la moins chère. meilleur goes with a noun. mieux goes with a verb.',
    rule: 'le plus grand · la moins chère · le meilleur · le mieux',
    rows: [['la plus grand', 'la plus grande'], ['le mieux studio', 'le meilleur studio'], ['le plus meilleur', 'le meilleur']],
    examples: [{ fr: "C'est le plus grand.", en: "It's the biggest." }, { fr: "C'est la moins chère.", en: "It's the least expensive." }, { fr: "C'est le meilleur studio.", en: "It's the best studio." }],
    practice: [
      { fr: "C'est la plus ___.", ans: 'grande', opts: ['grand', 'grands'], en: "It's the biggest.", after: 'u27.l2' },
      { fr: "C'est la moins ___.", ans: 'chère', opts: ['cher', 'chers'], en: "It's the least expensive.", after: 'u27.l2' },
      { fr: "C'est le ___ studio.", ans: 'meilleur', opts: ['mieux', 'pire'], en: "It's the best studio.", after: 'u27.l2' },
      { en: "It's the least expensive.", ans: "C'est la moins chère.", opts: ["C'est la moins cher.", "C'est le moins chère."], after: 'u27.l2' }
    ]
  },
  'depuis': {
    title: 'depuis, pendant, il y a', guide: '§42.2', after: 'u27.l3',
    en: 'depuis + the present means it is still true: je travaille ici depuis deux ans. pendant + the passé composé is a finished period. il y a + a length means ago: j’ai commencé il y a deux ans.',
    rule: 'depuis + présent · pendant + passé · il y a = ago',
    rows: [['je travaille ici il y a deux ans', 'je travaille ici depuis deux ans'], ["j'ai commencé depuis deux ans", "j'ai commencé il y a deux ans"]],
    examples: [{ fr: 'Je travaille ici depuis deux ans.', en: "I've worked here for two years." }, { fr: "J'ai travaillé ici pendant deux ans.", en: 'I worked here for two years.' }, { fr: "J'ai commencé il y a deux ans.", en: 'I started two years ago.' }],
    practice: [
      { fr: 'Je travaille ici ___ deux ans.', ans: 'depuis', opts: ['pendant', 'il y a'], en: "I've worked here for two years.", after: 'u27.l3' },
      { fr: "J'ai travaillé ici ___ deux ans.", ans: 'pendant', opts: ['depuis', 'il y a'], en: 'I worked here for two years.', after: 'u27.l3' },
      { fr: "J'ai commencé ___ deux ans.", ans: 'il y a', opts: ['depuis', 'pendant'], en: 'I started two years ago.', after: 'u27.l3' },
      { en: 'I started two years ago.', ans: "J'ai commencé il y a deux ans.", opts: ["J'ai commencé depuis deux ans.", 'Je commence il y a deux ans.'], after: 'u27.l3' }
    ]
  },
  'connecteurs': {
    title: 'D’abord, parce que, donc', guide: '§43.1', after: 'u28.l2',
    en: 'd’abord, ensuite, puis and enfin put events in order. parce que gives a reason. mais contrasts. donc and alors give the result.',
    rule: 'd’abord … ensuite … enfin · parce que · donc',
    rows: [['je reste pour que je suis fatigué', 'je reste parce que je suis fatigué'], ['dabord le train', "d'abord le train"]],
    examples: [{ fr: "D'abord, on prend le train.", en: 'First, we take the train.' }, { fr: 'Il pleut, donc je reste.', en: 'It is raining, so I stay.' }, { fr: 'Je reste parce que je suis fatigué.', en: 'I stay because I am tired.' }],
    practice: [
      { fr: 'Je reste ___ je suis fatigué.', ans: 'parce que', opts: ['donc', 'mais'], en: 'I stay because I am tired.', after: 'u28.l2' },
      { fr: 'Il pleut, ___ je reste.', ans: 'donc', opts: ['parce que', 'où'], en: 'It is raining, so I stay.', after: 'u28.l2' },
      { fr: '___, on prend le train.', ans: "D'abord", opts: ['Enfin', 'Soudain'], en: 'First, we take the train.', after: 'u28.l1' },
      { en: 'It is raining, so I stay.', ans: 'Il pleut, donc je reste.', opts: ['Il pleut, parce que je reste.', 'Il pleut, mais je reste au soleil.'], after: 'u28.l2' }
    ]
  },
  'relatifs': {
    title: 'qui, que, où', guide: '§43.2', after: 'u28.l4',
    en: 'qui replaces the subject. que replaces the object. où replaces a place.',
    rule: 'l’homme qui parle · le livre que je lis · la ville où j’habite',
    rows: [["l'homme que parle", "l'homme qui parle"], ["la ville qui j'habite", "la ville où j'habite"]],
    examples: [{ fr: "C'est l'homme qui parle.", en: 'It is the man who is speaking.' }, { fr: 'Le livre que je lis est court.', en: 'The book that I am reading is short.' }, { fr: "La ville où j'habite est calme.", en: 'The town where I live is quiet.' }],
    practice: [
      { fr: "C'est l'homme ___ parle.", ans: 'qui', opts: ['que', 'où'], en: 'It is the man who is speaking.', after: 'u28.l3' },
      { fr: 'Le livre ___ je lis est court.', ans: 'que', opts: ['qui', 'où'], en: 'The book that I am reading is short.', after: 'u28.l4' },
      { fr: "La ville ___ j'habite est calme.", ans: 'où', opts: ['qui', 'que'], en: 'The town where I live is quiet.', after: 'u28.l4' },
      { en: 'The book that I am reading is short.', ans: 'Le livre que je lis est court.', opts: ['Le livre qui je lis est court.', 'Le livre où je lis est court.'], after: 'u28.l4' }
    ]
  },
  'neg-autres': {
    title: 'jamais, rien, personne, plus', guide: '§43.3', after: 'u28.l5',
    en: 'These words replace pas. ne comes before the verb: je ne sors jamais, je ne vois rien, je ne vois personne, je ne voyage plus. After plus, say de.',
    rule: 'ne … jamais · ne … rien · ne … personne · ne … plus de',
    rows: [['je ne jamais sors', 'je ne sors jamais'], ["je n'ai plus du pain", "je n'ai plus de pain"]],
    examples: [{ fr: 'Je ne sors jamais le lundi.', en: 'I never go out on Monday.' }, { fr: 'Je ne vois personne.', en: 'I do not see anyone.' }, { fr: "Je n'ai plus de pain.", en: 'I do not have any bread left.' }],
    practice: [
      { fr: 'Je ne sors ___ le lundi.', ans: 'jamais', opts: ['rien', 'personne'], en: 'I never go out on Monday.', after: 'u28.l5' },
      { fr: 'Je ne vois ___.', ans: 'rien', opts: ['jamais', 'personne'], en: 'I do not see anything.', after: 'u28.l5' },
      { fr: "Je n'ai plus ___ pain.", ans: 'de', opts: ['du', 'le'], en: 'I do not have any bread left.', after: 'u28.l5' },
      { en: 'I never go out on Monday.', ans: 'Je ne sors jamais le lundi.', opts: ['Je ne jamais sors le lundi.', 'Je sors jamais le lundi.'], after: 'u28.l5' }
    ]
  },
  'conditionnel': {
    title: 'Le conditionnel de politesse', guide: '§44.1', after: 'u29.l2',
    en: 'The conditionnel présent uses the futur stem and the imparfait endings: je voudrais, je pourrais, vous pourriez, je serais. It is the polite way to ask. The futur is for a plan you present as sure: je voudrai means I will want.',
    rule: 'je voudrais · pourriez-vous · je serais',
    rows: [['je voudrai un café', 'je voudrais un café'], ['pourrez-vous répéter', 'pourriez-vous répéter']],
    examples: [{ fr: 'Je voudrais un café.', en: 'I would like a coffee.' }, { fr: 'Pourriez-vous répéter ?', en: 'Could you repeat that?' }, { fr: 'Je serais content de venir.', en: 'I would be glad to come.' }],
    practice: [
      { fr: 'Je ___ un café.', ans: 'voudrais', opts: ['voudrai', 'veux'], en: 'I would like a coffee.', after: 'u29.l1' },
      { fr: '___-vous répéter ?', ans: 'Pourriez', opts: ['Pouvez', 'Pourrez'], en: 'Could you repeat that?', after: 'u29.l1' },
      { fr: 'Je ___ content de venir.', ans: 'serais', opts: ['serai', 'suis'], en: 'I would be glad to come.', after: 'u29.l2' },
      { en: 'Could you repeat that?', ans: 'Pourriez-vous répéter ?', opts: ['Pourrez-vous répéter ?', 'Tu pourriez répéter, monsieur ?'], after: 'u29.l1' }
    ]
  },
  'pron-double': {
    title: 'Deux pronoms', guide: '§45.1', after: 'u31.l3',
    en: 'The thing comes before the person: je le lui donne. In a positive order they follow the verb: donne-le-moi. In a negative order they come before it: ne me le donne pas. In the passé composé they stay before avoir: je le lui ai donné.',
    rule: 'je le lui donne · donne-le-moi · ne me le donne pas',
    rows: [['je lui le donne', 'je le lui donne'], ['donne-moi-le', 'donne-le-moi'], ['ne donne-le-moi pas', 'ne me le donne pas']],
    examples: [{ fr: 'Je le lui donne.', en: 'I give it to her.' }, { fr: 'Donne-le-moi.', en: 'Give it to me.' }, { fr: "Je le lui ai donné.", en: 'I gave it to her.' }],
    practice: [
      { fr: 'Je ___ lui donne.', ans: 'le', opts: ['lui', 'me'], en: 'I give it to her.', after: 'u31.l3' },
      { fr: 'Donne-___-moi.', ans: 'le', opts: ['lui', 'me'], en: 'Give it to me.', after: 'u31.l3' },
      { fr: 'Ne me ___ donne pas.', ans: 'le', opts: ['lui', 'moi'], en: 'Do not give it to me.', after: 'u31.l3' },
      { en: 'I give it to her.', ans: 'Je le lui donne.', opts: ['Je lui le donne.', 'Je donne le lui.'], after: 'u31.l3' }
    ]
  },
  'souhaits': {
    title: 'Bonne année, joyeux anniversaire', guide: '§45.2', after: 'u32.l2',
    en: 'The wish agrees with the noun. année and fête are feminine: bonne. anniversaire and Noël take joyeux. vœux is masculine plural: meilleurs vœux.',
    rule: 'bonne année · joyeux anniversaire · meilleurs vœux',
    rows: [['bon année', 'bonne année'], ['joyeuse anniversaire', 'joyeux anniversaire'], ['meilleures vœux', 'meilleurs vœux']],
    examples: [{ fr: 'Bonne année !', en: 'Happy New Year!' }, { fr: 'Joyeux anniversaire !', en: 'Happy birthday!' }, { fr: 'Meilleurs vœux.', en: 'Best wishes.' }],
    practice: [
      { fr: '___ année !', ans: 'Bonne', opts: ['Bon', 'Joyeux'], en: 'Happy New Year!', after: 'u32.l2' },
      { fr: '___ anniversaire !', ans: 'Joyeux', opts: ['Joyeuse', 'Bonne'], en: 'Happy birthday!', after: 'u32.l2' },
      { fr: '___ vœux.', ans: 'Meilleurs', opts: ['Meilleures', 'Meilleur'], en: 'Best wishes.', after: 'u32.l2' },
      { en: 'Happy birthday!', ans: 'Joyeux anniversaire !', opts: ['Joyeuse anniversaire !', 'Bonne anniversaire !'], after: 'u32.l2' }
    ]
  },
  'jouer-prep': {
    title: 'jouer à, jouer de, faire de', guide: '§46.1', after: 'u33.l2',
    en: 'jouer à a sport: au football, au tennis. jouer de an instrument: du piano, de la guitare. faire de an activity: du vélo, de la natation.',
    rule: 'jouer au football · jouer du piano · faire de la natation',
    rows: [['je joue du football', 'je joue au football'], ['elle joue au piano', 'elle joue du piano']],
    examples: [{ fr: 'Je joue au football.', en: 'I play football.' }, { fr: 'Elle joue du piano.', en: 'She plays the piano.' }, { fr: 'Elle fait de la natation.', en: 'She goes swimming.' }],
    practice: [
      { fr: 'Je joue ___ football.', ans: 'au', opts: ['du', 'de la'], en: 'I play football.', after: 'u33.l2' },
      { fr: 'Elle joue ___ piano.', ans: 'du', opts: ['au', 'de la'], en: 'She plays the piano.', after: 'u33.l2' },
      { fr: 'Il joue ___ guitare.', ans: 'de la', opts: ['du', 'au'], en: 'He plays the guitar.', after: 'u33.l2' },
      { en: 'She plays the piano.', ans: 'Elle joue du piano.', opts: ['Elle joue au piano.', 'Elle joue de le piano.'], after: 'u33.l2' }
    ]
  },
  'gerondif': {
    title: 'en + participe présent', guide: '§46.2', after: 'u33.l3',
    en: 'en plus the present participle links two actions at the same time: en regardant, en écoutant, en parlant. prendre becomes prenant.',
    rule: 'en regardant · en parlant · en prenant',
    rows: [['en regarder', 'en regardant'], ['en prendre', 'en prenant']],
    examples: [{ fr: 'Je mange en regardant un film.', en: 'I eat while watching a film.' }, { fr: 'Il apprend en parlant.', en: 'He learns by speaking.' }, { fr: 'Elle part en prenant le bus.', en: 'She leaves by taking the bus.' }],
    practice: [
      { fr: 'Je mange en ___ un film.', ans: 'regardant', opts: ['regarder', 'regardé'], en: 'I eat while watching a film.', after: 'u33.l3' },
      { fr: 'Il apprend en ___.', ans: 'parlant', opts: ['parler', 'parlé'], en: 'He learns by speaking.', after: 'u33.l3' },
      { fr: 'Elle part en ___ le bus.', ans: 'prenant', opts: ['prendre', 'pris'], en: 'She leaves by taking the bus.', after: 'u33.l3' },
      { en: 'I eat while watching a film.', ans: 'Je mange en regardant un film.', opts: ['Je mange en regarder un film.', 'Je mange en regardé un film.'], after: 'u33.l3' }
    ]
  },
  'emotions': {
    title: 'avoir peur, être content', guide: '§47.1', after: 'u34.l2',
    en: 'Some feelings use être and the adjective agrees: content / contente, fâché / fâchée. Fear, shame and envy use avoir: j’ai peur, j’ai honte, j’ai envie. en colère does not agree.',
    rule: 'je suis content · j’ai peur · elle est en colère',
    rows: [['je suis peur', "j'ai peur"], ['elle est content', 'elle est contente']],
    examples: [{ fr: 'Je suis content.', en: 'I am glad.' }, { fr: "J'ai peur.", en: 'I am afraid.' }, { fr: 'Elle est en colère.', en: 'She is angry.' }],
    practice: [
      { fr: "J'___ peur.", ans: 'ai', opts: ['suis', 'es'], en: 'I am afraid.', after: 'u34.l2' },
      { fr: 'Léa est ___.', ans: 'contente', opts: ['content', 'contents'], en: 'Léa is glad.', after: 'u34.l1' },
      { fr: 'Elle est en ___.', ans: 'colère', opts: ['colères', 'peur'], en: 'She is angry.', after: 'u34.l2' },
      { en: 'I am afraid.', ans: "J'ai peur.", opts: ['Je suis peur.', 'Je ai peur.'], after: 'u34.l2' }
    ]
  },
  'adv-comp': {
    title: 'mieux, plus vite', guide: '§47.2', after: 'u34.l4',
    en: 'mieux compares a verb. meilleur compares a noun. Also plus vite, aussi bien, moins fort, plus doucement.',
    rule: 'elle chante mieux · le meilleur film · plus vite',
    rows: [['elle chante meilleur', 'elle chante mieux'], ['parle moins forte', 'parle moins fort']],
    examples: [{ fr: 'Elle chante mieux que lui.', en: 'She sings better than he does.' }, { fr: 'Il court plus vite que moi.', en: 'He runs faster than I do.' }, { fr: 'Parle moins fort.', en: 'Speak less loudly.' }],
    practice: [
      { fr: 'Elle chante ___ que lui.', ans: 'mieux', opts: ['meilleur', 'bien'], en: 'She sings better than he does.', after: 'u34.l4' },
      { fr: 'Il court plus ___ que moi.', ans: 'vite', opts: ['vites', 'lent'], en: 'He runs faster than I do.', after: 'u34.l4' },
      { fr: 'Parle moins ___.', ans: 'fort', opts: ['forte', 'forts'], en: 'Speak less loudly.', after: 'u34.l4' },
      { en: 'She sings better than he does.', ans: 'Elle chante mieux que lui.', opts: ['Elle chante meilleur que lui.', 'Elle chante plus bon que lui.'], after: 'u34.l4' }
    ]
  },
  'pqp': {
    title: 'Le plus-que-parfait', guide: '§48.1', after: 'u35.l3',
    en: 'The plus-que-parfait is an earlier past: the imparfait of avoir or être, plus the participle. j’avais déjà réservé, le train était déjà parti. être still agrees: elle était sortie.',
    rule: 'j’avais réservé · elle était sortie · le train était parti',
    rows: [["j'ai déjà réservé avant", "j'avais déjà réservé"], ['le train a déjà parti', 'le train était déjà parti'], ['elle était déjà sorti', 'elle était déjà sortie']],
    examples: [{ fr: "J'avais déjà réservé.", en: 'I had already booked.' }, { fr: 'Le train était déjà parti.', en: 'The train had already left.' }, { fr: 'Elle était déjà sortie.', en: 'She had already gone out.' }],
    practice: [
      { fr: "J'___ déjà réservé.", ans: 'avais', opts: ['ai', 'suis'], en: 'I had already booked.', after: 'u35.l3' },
      { fr: 'Le train était déjà ___.', ans: 'parti', opts: ['partait', 'partir'], en: 'The train had already left.', after: 'u35.l2' },
      { fr: 'Elle était déjà ___.', ans: 'sortie', opts: ['sorti', 'sortis'], en: 'She had already gone out.', after: 'u35.l3' },
      { en: 'I had already booked.', ans: "J'avais déjà réservé.", opts: ["J'ai déjà réservé avant hier.", "J'étais déjà réservé."], after: 'u35.l3' }
    ]
  },
  'opinion-que': {
    title: 'Je pense que + indicatif', guide: '§37.1', after: 'u37.l2',
    en: 'je pense que, je crois que and je trouve que take the indicative. parce que, car and puisque give the reason, also with the indicative.',
    rule: 'je pense que c’est bon · je reste parce que c’est juste',
    rows: [['je pense que ce film soit bon', 'je pense que ce film est bon'], ['je reste car que c’est juste', 'je reste parce que c’est juste']],
    examples: [{ fr: 'Je pense que ce film est bon.', en: 'I think this film is good.' }, { fr: 'Je reste parce que c’est juste.', en: 'I stay because it is fair.' }, { fr: 'Selon moi, ce livre est clair.', en: 'In my view, this book is clear.' }],
    practice: [
      { fr: 'Je pense que ce film ___ bon.', ans: 'est', opts: ['soit', 'sois'], en: 'I think this film is good.', after: 'u37.l1' },
      { fr: 'Je reste ___ c’est juste.', ans: 'parce que', opts: ['donc', 'mais'], en: 'I stay because it is fair.', after: 'u37.l2' },
      { fr: 'Cette idée est ___.', ans: 'bonne', opts: ['bon', 'bons'], en: 'This idea is good.', after: 'u37.l5' },
      { en: 'I think this film is good.', ans: 'Je pense que ce film est bon.', opts: ['Je pense que ce film soit bon.', 'Je pense ce film est bon.'], after: 'u37.l1' }
    ]
  },
  'subjonctif': {
    title: 'il faut que + subjonctif', guide: '§38.1', after: 'u38.l4',
    en: 'il faut que, je veux que and il est important que take the present subjunctive. Regular: je parle, nous parlions, tu finisses. être: sois, soit. avoir: aie, ait. aller: aille. faire: fasse. conseiller de takes the infinitive.',
    rule: 'il faut que tu sois · il faut que j’aille · je te conseille de dormir',
    rows: [['il faut que tu es là', 'il faut que tu sois là'], ['il faut que je vais', 'il faut que j’aille'], ['je te conseille que dormir', 'je te conseille de dormir']],
    examples: [{ fr: 'Il faut que tu sois là.', en: 'You must be there.' }, { fr: 'Il faut que j’aille au cours.', en: 'I must go to class.' }, { fr: 'Je veux que tu restes.', en: 'I want you to stay.' }],
    practice: [
      { fr: 'Il faut que tu ___ là.', ans: 'sois', opts: ['es', 'est'], en: 'You must be there.', after: 'u38.l4' },
      { fr: 'Il faut que j’___ au cours.', ans: 'aille', opts: ['vais', 'aller'], en: 'I must go to class.', after: 'u38.l4' },
      { fr: 'Il faut que nous ___.', ans: 'parlions', opts: ['parlons', 'parler'], en: 'We must speak.', after: 'u38.l3' },
      { en: 'You must be there.', ans: 'Il faut que tu sois là.', opts: ['Il faut que tu es là.', 'Il faut que tu soit là.'], after: 'u38.l4' }
    ]
  },
  'subjonctif-emo': {
    title: 'Émotion, doute, indicatif', guide: '§39.1', after: 'u39.l5',
    en: 'Emotion, doubt and possibility take the subjunctive. A sure opinion stays in the indicative: je pense que, je sais que, j’espère que. pouvoir: puisse. savoir: sache.',
    rule: 'content que tu sois · je doute qu’il puisse · je pense qu’il peut',
    rows: [['je suis content que tu es là', 'je suis content que tu sois là'], ['je doute qu’il peut venir', 'je doute qu’il puisse venir'], ['je pense qu’il puisse venir', 'je pense qu’il peut venir']],
    examples: [{ fr: 'Je suis content que tu sois là.', en: 'I am glad that you are here.' }, { fr: 'Je doute qu’il puisse venir.', en: 'I doubt that he can come.' }, { fr: 'Je pense qu’il peut venir.', en: 'I think that he can come.' }],
    practice: [
      { fr: 'Je suis content que tu ___ là.', ans: 'sois', opts: ['es', 'est'], en: 'I am glad that you are here.', after: 'u39.l1' },
      { fr: 'Je doute qu’il ___ venir.', ans: 'puisse', opts: ['peut', 'pouvoir'], en: 'I doubt that he can come.', after: 'u39.l4' },
      { fr: 'Je pense qu’il ___ venir.', ans: 'peut', opts: ['puisse', 'pouvoir'], en: 'I think that he can come.', after: 'u39.l5' },
      { en: 'I am glad that you are here.', ans: 'Je suis content que tu sois là.', opts: ['Je suis content que tu es là.', 'Je suis content que tu soit là.'], after: 'u39.l1' }
    ]
  },
  'relatifs-complexes': {
    title: 'dont, lequel, ce qui', guide: '§40.8', after: 'u40.l5',
    en: 'dont replaces de. lequel agrees, and contracts: auquel, duquel. ce qui is the subject, ce que the object, ce dont replaces de + a thing.',
    rule: 'le livre dont je parle · le projet auquel je pense · ce qui me plaît',
    rows: [['le livre que je parle', 'le livre dont je parle'], ['le projet à lequel je pense', 'le projet auquel je pense'], ['ce que me plaît', 'ce qui me plaît']],
    examples: [{ fr: 'C’est le livre dont je parle.', en: 'It is the book I am talking about.' }, { fr: 'Le projet auquel je pense est clair.', en: 'The project I am thinking of is clear.' }, { fr: 'Ce qui me plaît, c’est le calme.', en: 'What I like is the quiet.' }],
    practice: [
      { fr: 'C’est le livre ___ je parle.', ans: 'dont', opts: ['que', 'qui'], en: 'It is the book I am talking about.', after: 'u40.l1' },
      { fr: 'Le projet ___ je pense est clair.', ans: 'auquel', opts: ['duquel', 'laquelle'], en: 'The project I am thinking of is clear.', after: 'u40.l4' },
      { fr: '___ me plaît, c’est le calme.', ans: 'Ce qui', opts: ['Ce que', 'Ce dont'], en: 'What I like is the quiet.', after: 'u40.l5' },
      { en: 'It is the book I am talking about.', ans: 'C’est le livre dont je parle.', opts: ['C’est le livre que je parle.', 'C’est le livre qui je parle.'], after: 'u40.l1' }
    ]
  },
  'discours-present': {
    title: 'Il dit que, il demande si', guide: '§41.3', after: 'u41.l3',
    en: 'In the present, a statement becomes que, a yes/no question becomes si, and an order becomes de + infinitive. A negative order is de ne pas + infinitive.',
    rule: 'il dit qu’il est fatigué · il demande si tu viens · il me dit de venir',
    rows: [['il dit si il est fatigué', 'il dit qu’il est fatigué'], ['il me dit que venir', 'il me dit de venir'], ['il me dit de pas attendre', 'il me dit de ne pas attendre']],
    examples: [{ fr: 'Il dit qu’il est fatigué.', en: 'He says that he is tired.' }, { fr: 'Il demande si tu viens.', en: 'He asks whether you are coming.' }, { fr: 'Il me dit de venir.', en: 'He tells me to come.' }],
    practice: [
      { fr: 'Il dit ___ il est fatigué.', ans: 'qu’', opts: ['si', 'de'], en: 'He says that he is tired.', after: 'u41.l1' },
      { fr: 'Il demande ___ tu viens.', ans: 'si', opts: ['que', 'de'], en: 'He asks whether you are coming.', after: 'u41.l2' },
      { fr: 'Il me dit ___ venir.', ans: 'de', opts: ['que', 'si'], en: 'He tells me to come.', after: 'u41.l3' },
      { en: 'He tells me not to wait.', ans: 'Il me dit de ne pas attendre.', opts: ['Il me dit de pas attendre.', 'Il me dit que ne pas attendre.'], after: 'u41.l3' }
    ]
  },
  'discours-passe': {
    title: 'Il a dit que + temps', guide: '§42.3', after: 'u42.l3',
    en: 'After a past reporting verb, the present becomes the imparfait, the passé composé becomes the plus-que-parfait, and the future becomes the conditional. être still agrees.',
    rule: 'il était fatigué · il avait mangé · elle viendrait',
    rows: [['il a dit qu’il est fatigué', 'il a dit qu’il était fatigué'], ['il a dit qu’il a mangé', 'il a dit qu’il avait mangé'], ['elle a dit qu’elle viendra', 'elle a dit qu’elle viendrait']],
    examples: [{ fr: 'Il a dit qu’il était fatigué.', en: 'He said that he was tired.' }, { fr: 'Il a dit qu’il avait mangé.', en: 'He said that he had eaten.' }, { fr: 'Elle a dit qu’elle viendrait.', en: 'She said that she would come.' }],
    practice: [
      { fr: 'Il a dit qu’il ___ fatigué.', ans: 'était', opts: ['est', 'sera'], en: 'He said that he was tired.', after: 'u42.l1' },
      { fr: 'Il a dit qu’il ___ mangé.', ans: 'avait', opts: ['a', 'était'], en: 'He said that he had eaten.', after: 'u42.l2' },
      { fr: 'Elle a dit qu’elle ___.', ans: 'viendrait', opts: ['viendra', 'venait'], en: 'She said that she would come.', after: 'u42.l3' },
      { en: 'She said that she had left.', ans: 'Elle a dit qu’elle était partie.', opts: ['Elle a dit qu’elle avait partie.', 'Elle a dit qu’elle était parti.'], after: 'u42.l2' }
    ]
  },
  'liens-logiques': {
    title: 'Cause, résultat, but', guide: '§43.4', after: 'u43.l5',
    en: 'grâce à is a happy cause and à cause de is an unhappy one. donc gives the result. pour + infinitive is the purpose when the subject is the same. pour que + subjunctive is the purpose when the subject changes.',
    rule: 'grâce à Léa · à cause du bus · pour que tu comprennes',
    rows: [['j’ai réussi à cause de Léa', 'j’ai réussi grâce à Léa'], ['à cause de le bus', 'à cause du bus'], ['pour que tu comprends', 'pour que tu comprennes']],
    examples: [{ fr: 'J’ai réussi grâce à Léa.', en: 'I succeeded thanks to Léa.' }, { fr: 'Je suis en retard à cause du bus.', en: 'I am late because of the bus.' }, { fr: 'Je parle lentement pour que tu comprennes.', en: 'I speak slowly so that you understand.' }],
    practice: [
      { fr: 'J’ai réussi ___ Léa.', ans: 'grâce à', opts: ['à cause de', 'pour'], en: 'I succeeded thanks to Léa.', after: 'u43.l2' },
      { fr: 'Je suis en retard ___ bus.', ans: 'à cause du', opts: ['grâce au', 'pour le'], en: 'I am late because of the bus.', after: 'u43.l2' },
      { fr: 'Je parle lentement pour que tu ___.', ans: 'comprennes', opts: ['comprends', 'comprendre'], en: 'I speak slowly so that you understand.', after: 'u43.l5' },
      { en: 'I succeeded thanks to Léa.', ans: 'J’ai réussi grâce à Léa.', opts: ['J’ai réussi à cause de Léa.', 'J’ai réussi pour Léa de la cause.'], after: 'u43.l2' }
    ]
  },
  'concession': {
    title: 'bien que, malgré', guide: '§44.2', after: 'u44.l4',
    en: 'mais, cependant and pourtant contrast two facts. bien que and quoique take the subjunctive. malgré is followed by a noun.',
    rule: 'bien qu’il pleuve · malgré la pluie · cependant je t’écoute',
    rows: [['bien qu’il pleut', 'bien qu’il pleuve'], ['malgré qu’il pleuve', 'malgré la pluie'], ['bien que tu es fatigué', 'bien que tu sois fatigué']],
    examples: [{ fr: 'Bien qu’il pleuve, je sors.', en: 'Although it is raining, I go out.' }, { fr: 'Malgré la pluie, je sors.', en: 'Despite the rain, I go out.' }, { fr: 'Il pleut. Cependant, je sors.', en: 'It is raining. However, I go out.' }],
    practice: [
      { fr: 'Bien qu’il ___, je sors.', ans: 'pleuve', opts: ['pleut', 'pleuvoir'], en: 'Although it is raining, I go out.', after: 'u44.l3' },
      { fr: '___ la pluie, je sors.', ans: 'Malgré', opts: ['Bien que', 'Parce que'], en: 'Despite the rain, I go out.', after: 'u44.l4' },
      { fr: 'Bien que tu ___ fatigué, tu restes.', ans: 'sois', opts: ['es', 'seras'], en: 'Although you are tired, you stay.', after: 'u44.l3' },
      { en: 'Although it is raining, I go out.', ans: 'Bien qu’il pleuve, je sors.', opts: ['Bien qu’il pleut, je sors.', 'Malgré qu’il pleuve, je sors.'], after: 'u44.l3' }
    ]
  },
  'hypothese': {
    title: 'si + imparfait, conditionnel', guide: '§45.3', after: 'u45.l2',
    en: 'An unreal present uses si + imparfait, then the conditional. Advice uses tu devrais, vous devriez or à ta place, j’attendrais.',
    rule: 'si j’avais le temps, je lirais · tu devrais · à ta place, j’attendrais',
    rows: [['si j’aurais le temps, je lirais', 'si j’avais le temps, je lirais'], ['si j’avais le temps, je lisais', 'si j’avais le temps, je lirais'], ['à ta place, j’attendrai', 'à ta place, j’attendrais']],
    examples: [{ fr: 'Si j’avais le temps, je lirais.', en: 'If I had time, I would read.' }, { fr: 'Tu devrais dormir ce soir.', en: 'You should sleep tonight.' }, { fr: 'À ta place, j’attendrais.', en: 'In your place, I would wait.' }],
    practice: [
      { fr: 'Si j’___ le temps, je lirais.', ans: 'avais', opts: ['aurais', 'ai'], en: 'If I had time, I would read.', after: 'u45.l1' },
      { fr: 'Tu ___ dormir ce soir.', ans: 'devrais', opts: ['dois', 'devras'], en: 'You should sleep tonight.', after: 'u45.l2' },
      { fr: 'À ta place, j’___.', ans: 'attendrais', opts: ['attends', 'attendrai'], en: 'In your place, I would wait.', after: 'u45.l4' },
      { en: 'If I had time, I would read.', ans: 'Si j’avais le temps, je lirais.', opts: ['Si j’aurais le temps, je lirais.', 'Si j’avais le temps, je lisais.'], after: 'u45.l1' }
    ]
  }
};

/** Items that carry a tag directly (Units 1–4 were written before tags existed). */
export const TAG_ITEMS = {
  'tu-vous': ['u1.ettoi', 'u1.etvous', 'u1.tutappelles', 'u1.vousappelez', 'u1.commentallezvous', 'u1.cava', 'u1.svp', 'u1.stp'],
  'elision': ['u1.jemappelle', 'u1.svp'],
  'accents-cedilla': ['u1.cava', 'u1.ouetesvous'],
  'presence': ['u1.ouetesvous'],
  'etre-avoir': ['u4.jesuis', 'u4.tues', 'u4.ilest', 'u4.noussommes', 'u4.vousetes', 'u4.ilssont', 'u4.jai', 'u4.tuas', 'u4.ila', 'u4.nousavons', 'u4.vousavez', 'u4.ilsont', 'u4.faim', 'u4.soif'],
  'contraction-a': ['u4.aucafe', 'u4.alecole', 'u4.aucinema'],
  'verb-forms': ['u4.jevais', 'u4.tuvas', 'u4.ilva', 'u4.nousallons', 'u4.vousallez', 'u4.ilsvont']
};

const ETRE = new Set(['suis', 'es', 'est', 'sommes', 'êtes', 'sont']);
const AVOIR = new Set(['ai', 'as', 'a', 'avons', 'avez', 'ont']);
const words = s => String(s || '').toLowerCase().split(/[\s'’]+/).filter(Boolean);

/** Concept tags for an exercise: explicit tags, the tags of its items, and rules read off its answer and options. */
export function tagsOf(ex, itemLookup = () => null) {
  const tags = new Set(ex.tags || []);
  (ex.itemIds || []).forEach(id => {
    const item = itemLookup(id);
    (item?.tags || []).forEach(t => tags.add(t));
    Object.entries(TAG_ITEMS).forEach(([tag, ids]) => { if (ids.includes(id)) tags.add(tag); });
    if (id.startsWith('num:')) { const n = Number(id.slice(4)); if (n >= 70 && n <= 99) tags.add('num-70-99'); }
    if (id === 'phone' || id === 'price') tags.add('num-phone-price');
    if (id.startsWith('letter:')) tags.add('spelling');
    if (id.startsWith('time')) tags.add('time-telling');
    if (id.startsWith('date')) tags.add('dates');
  });
  const opts = (ex.options || []).map(o => String(o.text).toLowerCase());
  const optWords = opts.flatMap(words);
  if (optWords.some(w => ETRE.has(w)) && optWords.some(w => AVOIR.has(w)) && ['gap', 'choose', 'fix'].includes(ex.type)) tags.add('etre-avoir');
  if (opts.includes('en') && opts.some(o => o === 'au' || o === 'aux') && opts.length <= 4 && !opts.some(o => /^à l/.test(o))) tags.add(opts.includes('à') || opts.includes('aux') ? 'prep-country' : 'seasons');
  if (opts.some(o => /(^|\s)à le(\s|$)/.test(o))) tags.add('contraction-a');
  const ans = String(ex.answerFr || '').toLowerCase();
  if (['gap', 'choose', 'build', 'listen-build', 'fix'].includes(ex.type)) {
    if (/(^|\s)pas d(e\s|')/.test(ans)) tags.add('neg-pas-de');
    else if (/(^|\s)(ne\s|n')\S.*\spas(\s|$|[.!?])/.test(ans)) tags.add('neg-ne-pas');
  }
  if (ex.type === 'conj') {
    const verb = ex.prompt?.text || '';
    const stem = verb.startsWith("s'") ? verb.slice(2) : verb.startsWith('se ') ? verb.slice(3) : verb;
    if (verb.startsWith('se ') || verb.startsWith("s'")) tags.add('pronominal');
    else if (verb === 'être' || verb === 'avoir') tags.add('etre-avoir');
    else if (IRREGULAR_VERBS.has(verb)) tags.add('verb-forms');
    else tags.add('er-endings');
    if (SPELLING_VERBS.has(verb) || SPELLING_VERBS.has(stem)) tags.add('er-spelling');
  }
  if (ex.type === 'spell') tags.add('spelling');
  if (ex.type === 'minimal') tags.add('sounds');
  if (ex.type === 'clock' || ex.time) tags.add('time-telling');
  if (ex.type === 'calendar') tags.add('dates');
  if (ex.prompt?.label === 'Masculin ↔ féminin') tags.add('gender-agreement');
  return [...tags];
}

/**
 * Corrige l'erreur: one wrong word per sentence. tokens (no final punctuation), bad = index of the wrong token,
 * fix = the right token, opts = other wrong fixes. Sources: guide §20.8 (classic errors) and §21.2 (Ali's own messages).
 * after = first node where the sentence's words are known (null = a future unit).
 */
export const FIXES = [
  { id: 'f-nepas', tokens: ['Je', 'suis', 'pas', 'fatigué'], end: '.', bad: 1, fix: 'ne suis', opts: ['sommes', 'suis ne'], en: "I'm not tired.", tag: 'neg-ne-pas', after: 'u4.l7', src: '§20.8' },
  { id: 'f-nepas-dispo', tokens: ['Je', 'suis', 'pas', 'disponible'], end: '.', bad: 1, fix: 'ne suis', opts: ['sommes', 'suis ne'], en: "I'm not available.", tag: 'neg-ne-pas', after: 'u8.l2', src: '§20.8' },
  { id: 'f-alecafe', tokens: ['On', 'va', 'à le', 'café'], end: ' ?', bad: 2, fix: 'au', opts: ['à la', 'aux'], en: 'Shall we go to the café?', tag: 'contraction-a', after: 'u4.l3', src: '§20.8' },
  { id: 'f-pasun', tokens: ['Je', "n'ai", 'pas', 'un', 'frère'], end: '.', bad: 3, fix: 'de', opts: ['une', 'le'], en: "I don't have a brother.", tag: 'neg-pas-de', after: 'u4.l7', src: '§20.8' },
  { id: 'f-jehabite', tokens: ['Je habite', 'à', 'Téhéran'], end: '.', bad: 0, fix: "J'habite", opts: ['Je habites', 'Jhabite'], en: 'I live in Tehran.', tag: 'elision', after: 'u2.l2', src: '§20.8' },
  { id: 'f-demi', tokens: ['Il', 'est', 'sept', 'heures', 'et', 'demi'], end: '.', bad: 5, fix: 'demie', opts: ['demis', 'quart'], en: "It's half past seven.", tag: 'time-telling', after: 'u6.l2', src: '§20.8' },
  { id: 'f-suisfaim', tokens: ['Je suis', 'faim'], end: '.', bad: 0, fix: "J'ai", opts: ['Je es', 'Je sommes'], en: "I'm hungry.", tag: 'etre-avoir', after: 'u4.l2', src: '§20.8' },
  { id: 'f-suisans', tokens: ['Je suis', 'vingt-cinq', 'ans'], end: '.', bad: 0, fix: "J'ai", opts: ['Je es', 'Je sommes'], en: "I'm 25.", tag: 'etre-avoir', after: 'u4.l2', src: '§20.8' },
  { id: 'f-rdvde', tokens: ["J'ai", 'un', 'rendez-vous', 'de', 'mardi'], end: '.', bad: 3, fix: 'pour', opts: ['en', 'au'], en: 'I have an appointment for Tuesday.', tag: 'rdv-pour', after: 'u8.l1', src: '§20.8' },
  { id: 'f-mapere', tokens: ['Ma', 'père', 'est', 'médecin'], end: '.', bad: 0, fix: 'Mon', opts: ['Mes', 'Ta'], en: 'My father is a doctor.', tag: 'poss-gender', after: 'u10.l3', src: '§20.8' },
  { id: 'f-sonsoeur', tokens: ['Il', 'aime', 'son', 'sœur'], end: '.', bad: 2, fix: 'sa', opts: ['ses', 'ma'], en: 'He loves his sister.', tag: 'poss-son-sa', after: 'u10.l4', src: '§20.8' },
  { id: 'f-moin', tokens: ['Paris', 'est', 'moin', 'grande'], end: '.', bad: 2, fix: 'moins', opts: ['mois', 'moint'], en: 'Paris is less big.', tag: 'comparatif', after: 'u15.l1', src: '§20.8' },
  { id: 'f-enpied', tokens: ['Je', 'vais', 'au', 'travail', 'en', 'pied'], end: '.', bad: 4, fix: 'à', opts: ['au', 'de'], en: 'I walk to work.', tag: 'prep-transport', after: 'u14.l2', src: '§20.8' },
  { id: 'f-bojour', tokens: ['Bojour'], end: ' !', bad: 0, fix: 'Bonjour', opts: ['Bonjours', 'Bonjur'], en: 'Hello!', tag: 'spelling', after: 'u1.l4', src: '§21.2' },
  { id: 'f-tuas', tokens: ['Tu', 'as', 'ici'], end: ' ?', bad: 1, fix: 'es', opts: ['a', 'ai'], en: 'Are you here?', tag: 'presence', after: 'u4.l1', src: '§21.2' },
  { id: 'f-sil', tokens: ['Sil', 'vous', 'plaît'], end: '.', bad: 0, fix: "S'il", opts: ['Si il', 'Cil'], en: 'Please.', tag: 'elision', after: 'u1.l5', src: '§21.2' },
  { id: 'f-ca', tokens: ['Ca', 'va'], end: '.', bad: 0, fix: 'Ça', opts: ['Sa', 'Çà'], en: "I'm fine.", tag: 'accents-cedilla', after: 'u1.l4', src: '§21.2' },
  { id: 'f-ou', tokens: ['Ou', 'êtes-vous'], end: ' ?', bad: 0, fix: 'Où', opts: ['Oú', 'Hou'], en: 'Where are you?', tag: 'accents-cedilla', after: 'u1.l5', src: '§21.2' },
  { id: 'f-vousest', tokens: ['Vous', 'est', 'où'], end: ' ?', bad: 1, fix: 'êtes', opts: ['es', 'avez'], en: 'Where are you? (polite)', tag: 'presence', after: 'u4.l1', src: '§21.2' },
  { id: 'f-voila', tokens: ['Voila', 'mon', 'numéro'], end: '.', bad: 0, fix: 'Voilà', opts: ['Voilá', 'Voilas'], en: "Here's my number.", tag: 'accents-cedilla', after: 'u10.l2', src: '§21.2' },
  { id: 'f-mangeons', tokens: ['Nous', 'mangons', 'à', 'midi'], end: '.', bad: 1, fix: 'mangeons', opts: ['mangez', 'mangent'], en: 'We eat at noon.', tag: 'er-spelling', after: 'u4.l8', src: '§6.5' },
  { id: 'f-apelle', tokens: ['Je', "m'apelle", 'Léa'], end: '.', bad: 1, fix: "m'appelle", opts: ["m'appellé", 'appelle'], en: 'I call Léa.', tag: 'er-spelling', after: 'u4.l8', src: '§6.6' },
  { id: 'f-achete', tokens: ["J'achete", 'un', 'café'], end: '.', bad: 0, fix: "J'achète", opts: ["J'achette", "J'achètez"], en: 'I buy a coffee.', tag: 'er-spelling', after: 'u4.l8', src: '§6.5' },
  { id: 'f-neme', tokens: ['Je', 'me', 'lève', 'pas', 'tôt'], end: '.', bad: 1, fix: 'ne me', opts: ['ne', 'pas me'], en: "I don't get up early.", tag: 'pronominal', after: 'u9.l3', src: '§11.3' },
  { id: 'f-maamie', tokens: ['Ma', 'amie', "s'appelle", 'Léa'], end: '.', bad: 0, fix: 'Mon', opts: ['Mes', 'Ta'], en: 'My friend Léa.', tag: 'poss-gender', after: 'u10.l3', src: '§12.3' },
  { id: 'f-vaisinf', tokens: ['Je', 'vais', 'voyagerai'], end: '.', bad: 2, fix: 'voyager', opts: ['voyage', 'voyages'], en: "I'm going to travel.", tag: 'futur-proche', after: 'u11.l5', src: '§13.1' },
  { id: 'f-ilestbeau', tokens: ['Il', 'est', 'beau'], end: '.', bad: 1, fix: 'fait', opts: ['a', 'y a'], en: "It's nice weather.", tag: 'meteo', after: 'u12.l1', src: '§14.3' },
  { id: 'f-faitsol', tokens: ['Il', 'fait', 'du', 'soleil'], end: '.', bad: 1, fix: 'y a', opts: ['est', 'a'], en: "It's sunny.", tag: 'meteo', after: 'u12.l2', src: '§14.4' },
  { id: 'f-delepain', tokens: ['Je', 'veux', 'de le', 'pain'], end: '.', bad: 2, fix: 'du', opts: ['de la', 'des'], en: 'I want some bread.', tag: 'partitive', after: 'u16.l4', src: '§19.7' },
  { id: 'f-pasdupain', tokens: ['Je', "n'ai", 'pas', 'du', 'pain'], end: '.', bad: 3, fix: 'de', opts: ['de la', 'le'], en: "I don't have any bread.", tag: 'partitive', after: 'u16.l4', src: '§19.7' },
  { id: 'f-chattable', tokens: ['Le', 'chat', 'est', 'dans', 'la', 'table'], end: '.', bad: 3, fix: 'sur', opts: ['sous', 'entre'], en: 'The cat is on the table.', tag: 'prep-place', after: 'u13.l4', src: '§15.1' },
  { id: 'f-bleue', tokens: ['Une', 'voiture', 'bleu'], end: '.', bad: 2, fix: 'bleue', opts: ['bleus', 'bleu e'], en: 'A blue car.', tag: 'adj-colour-agreement', after: 'u13.l5', src: '§15.6' },
  { id: 'f-marrons', tokens: ['Des', 'sacs', 'marrons'], end: '.', bad: 2, fix: 'marron', opts: ['marronne', 'marronnes'], en: 'Brown bags.', tag: 'adj-colour-agreement', after: 'u13.l5', src: '§15.6' },
  { id: 'f-plusmeilleur', tokens: ['Ce', 'café', 'est', 'plus meilleur'], end: '.', bad: 3, fix: 'meilleur', opts: ['mieux', 'pire'], en: 'This coffee is better.', tag: 'comparatif', after: 'u15.l3', src: '§18.4' },
  { id: 'f-pasdejardin', tokens: ['Il', "n'y", 'a', 'pas', 'un', 'jardin'], end: '.', bad: 4, fix: 'de', opts: ['du', 'le'], en: 'There is no garden.', tag: 'il-y-a', after: 'u13.l3', src: '§15.5' },
  { id: 'f-vaisprends', tokens: ['Je', 'vais', 'prends', 'le', 'plat'], end: '.', bad: 2, fix: 'prendre', opts: ['prend', 'pris'], en: "I'm going to have the main course.", tag: 'vais-prendre', after: 'u18.l2', src: 'A2' },
  { id: 'f-cerobe', tokens: ['Je', 'prends', 'ce', 'robe'], end: '.', bad: 2, fix: 'cette', opts: ['cet', 'ces'], en: 'I take this dress.', tag: 'demonstratif', after: 'u19.l3', src: 'A2' },
  { id: 'f-ceimp', tokens: ['Je', 'prends', 'ce', 'imperméable'], end: '.', bad: 2, fix: 'cet', opts: ['cette', 'ces'], en: 'I take this raincoat.', tag: 'demonstratif', after: 'u19.l3', src: 'A2' },
  { id: 'f-tropgrand', tokens: ['La', 'robe', 'est', 'trop', 'grand'], end: '.', bad: 4, fix: 'grande', opts: ['grands', 'grand e'], en: 'The dress is too big.', tag: 'trop-assez', after: 'u19.l2', src: 'A2' },
  { id: 'f-malale', tokens: ["J'ai", 'mal', 'à le', 'dos'], end: '.', bad: 2, fix: 'au', opts: ['à la', 'aux'], en: 'My back hurts.', tag: 'mal-a', after: 'u20.l2', src: 'A2' },
  { id: 'f-ilfautde', tokens: ['Il', 'faut', 'de rester', 'au', 'lit'], end: '.', bad: 2, fix: 'rester', opts: ['resté', 'reste'], en: 'You have to stay in bed.', tag: 'il-faut', after: 'u20.l5', src: 'A2' },
  { id: 'f-tournes', tokens: ['Tournes', 'à', 'droite'], end: '.', bad: 0, fix: 'Tourne', opts: ['Tournez', 'Tournons'], en: 'Turn right.', tag: 'imperatif', after: 'u21.l3', src: 'A2' },
  { id: 'f-aiparle', tokens: ["J'ai", 'parler', 'avec', 'Sara'], end: '.', bad: 1, fix: 'parlé', opts: ['parle', 'parlai'], en: 'I spoke with Sara.', tag: 'passe-avoir', after: 'u22.l1', src: 'A2' },
  { id: 'f-aipris', tokens: ["J'ai", 'prendu', 'le', 'bus'], end: '.', bad: 1, fix: 'pris', opts: ['prendre', 'prise'], en: 'I took the bus.', tag: 'passe-avoir', after: 'u22.l2', src: 'A2' },
  { id: 'f-aipas', tokens: ["J'ai", 'pas', 'parlé'], end: '.', bad: 0, fix: "Je n'ai", opts: ['Je ne', "J'ai ne"], en: "I didn't speak.", tag: 'passe-avoir', after: 'u22.l3', src: 'A2' },
  { id: 'f-aialle', tokens: ["J'ai", 'allé', 'à', 'Lyon'], end: '.', bad: 0, fix: 'Je suis', opts: ['Je es', "J'es"], en: 'I went to Lyon.', tag: 'passe-etre', after: 'u23.l1', src: 'A2' },
  { id: 'f-ellealle', tokens: ['Elle', 'est', 'allé', 'à', 'Paris'], end: '.', bad: 2, fix: 'allée', opts: ['allés', 'aller'], en: 'She went to Paris.', tag: 'passe-etre', after: 'u23.l1', src: 'A2' },
  { id: 'f-etais', tokens: ['Quand', "j'ai été", 'petit'], end: '.', bad: 1, fix: "j'étais", opts: ['je suis', "j'ai"], en: 'When I was little.', tag: 'imparfait', after: 'u24.l1', src: 'A2' },
  { id: 'f-siai', tokens: ['Si', "j'aurai", 'le', 'temps'], end: '.', bad: 1, fix: "j'ai", opts: ["j'avais", "j'auras"], en: 'If I have time.', tag: 'futur-simple', after: 'u25.l3', src: 'A2' },
  { id: 'f-jelap', tokens: ['Je', 'prends', 'la'], end: '.', bad: 1, fix: 'la prends', opts: ['le prends', 'lui prends'], en: 'I take it.', tag: 'pron-cod', after: 'u26.l1', src: 'A2' },
  { id: 'f-neprendsle', tokens: ['Ne', 'prends-le', 'pas'], end: '.', bad: 1, fix: 'le prends', opts: ['la prends', 'lui prends'], en: "Don't take it.", tag: 'pron-place', after: 'u26.l5', src: 'A2' },
  { id: 'f-plusgrand', tokens: ["C'est", 'la', 'plus', 'grand'], end: '.', bad: 3, fix: 'grande', opts: ['grands', 'grand e'], en: "It's the biggest.", tag: 'superlatif', after: 'u27.l2', src: 'A2' },
  { id: 'f-depuisago', tokens: ['Je', 'travaille', 'ici', 'il y a', 'deux', 'ans'], end: '.', bad: 3, fix: 'depuis', opts: ['pendant', 'pour'], en: "I've worked here for two years.", tag: 'depuis', after: 'u27.l3', src: 'A2' },
  { id: 'f-parceque', tokens: ['Je', 'reste', 'pour que', 'je', 'suis', 'fatigué'], end: '.', bad: 2, fix: 'parce que', opts: ['donc', 'mais'], en: 'I stay because I am tired.', tag: 'connecteurs', after: 'u28.l2', src: 'A2' },
  { id: 'f-dabord', tokens: ['Dabord', 'on', 'prend', 'le', 'train'], end: '.', bad: 0, fix: "D'abord", opts: ['Enfin', 'Avant'], en: 'First, we take the train.', tag: 'connecteurs', after: 'u28.l1', src: 'A2' },
  { id: 'f-quiparler', tokens: ["C'est", "l'homme", 'que', 'parle'], end: '.', bad: 2, fix: 'qui', opts: ['où', 'dont'], en: 'It is the man who is speaking.', tag: 'relatifs', after: 'u28.l3', src: 'A2' },
  { id: 'f-ouhabite', tokens: ['La', 'ville', 'qui', "j'habite"], end: '.', bad: 2, fix: 'où', opts: ['que', 'dont'], en: 'The town where I live.', tag: 'relatifs', after: 'u28.l4', src: 'A2' },
  { id: 'f-jamais', tokens: ['Je ne jamais sors'], end: '.', bad: 0, fix: 'Je ne sors jamais', opts: ['Je jamais ne sors', 'Je sors ne pas'], en: 'I never go out.', tag: 'neg-autres', after: 'u28.l5', src: 'A2' },
  { id: 'f-plusde', tokens: ['Je', "n'ai", 'plus', 'du', 'pain'], end: '.', bad: 3, fix: 'de', opts: ['le', 'un'], en: 'I have no bread left.', tag: 'neg-autres', after: 'u28.l5', src: 'A2' },
  { id: 'f-voudrai', tokens: ['Je', 'voudrai', 'un', 'café'], end: '.', bad: 1, fix: 'voudrais', opts: ['veux', 'vouloir'], en: 'I would like a coffee.', tag: 'conditionnel', after: 'u29.l1', src: 'A2' },
  { id: 'f-pourrez', tokens: ['Pourrez-vous', 'répéter'], end: ' ?', bad: 0, fix: 'Pourriez-vous', opts: ['Pouvez-vous', 'Pourrai-vous'], en: 'Could you repeat that?', tag: 'conditionnel', after: 'u29.l1', src: 'A2' },
  { id: 'f-luile', tokens: ['Je', 'lui le', 'donne'], end: '.', bad: 1, fix: 'le lui', opts: ['la lui', 'leur le'], en: 'I give it to her.', tag: 'pron-double', after: 'u31.l3', src: 'A2' },
  { id: 'f-moile', tokens: ['Donne-moi-le'], end: '.', bad: 0, fix: 'Donne-le-moi', opts: ['Donne-lui-le', 'Le-donne-moi'], en: 'Give it to me.', tag: 'pron-double', after: 'u31.l3', src: 'A2' },
  { id: 'f-bonannee', tokens: ['Bon', 'année'], end: ' !', bad: 0, fix: 'Bonne', opts: ['Joyeux', 'Bons'], en: 'Happy New Year!', tag: 'souhaits', after: 'u32.l2', src: 'A2' },
  { id: 'f-jouedu', tokens: ['Je', 'joue', 'du', 'football'], end: '.', bad: 2, fix: 'au', opts: ['de la', 'à le'], en: 'I play football.', tag: 'jouer-prep', after: 'u33.l2', src: 'A2' },
  { id: 'f-enregarder', tokens: ['Je', 'mange', 'en', 'regarder'], end: '.', bad: 3, fix: 'regardant', opts: ['regardé', 'regarde'], en: 'I eat while watching.', tag: 'gerondif', after: 'u33.l3', src: 'A2' },
  { id: 'f-suispeur', tokens: ['Je', 'suis', 'peur'], end: '.', bad: 1, fix: 'ai', opts: ['es', 'as'], en: 'I am afraid.', tag: 'emotions', after: 'u34.l2', src: 'A2' },
  { id: 'f-contente', tokens: ['Léa', 'est', 'content'], end: '.', bad: 2, fix: 'contente', opts: ['contents', 'contentes'], en: 'Léa is glad.', tag: 'emotions', after: 'u34.l1', src: 'A2' },
  { id: 'f-meilleurchante', tokens: ['Elle', 'chante', 'meilleur', 'que', 'lui'], end: '.', bad: 2, fix: 'mieux', opts: ['bien', 'bon'], en: 'She sings better than he does.', tag: 'adv-comp', after: 'u34.l4', src: 'A2' },
  { id: 'f-avaisreserve', tokens: ["J'ai", 'déjà', 'réservé', 'avant'], end: '.', bad: 0, fix: "J'avais", opts: ["J'étais", 'Je suis'], en: 'I had already booked.', tag: 'pqp', after: 'u35.l3', src: 'A2' },
  { id: 'f-trainparti', tokens: ['Le', 'train', 'a', 'déjà', 'parti'], end: '.', bad: 2, fix: 'était', opts: ['est', 'avait'], en: 'The train had already left.', tag: 'pqp', after: 'u35.l2', src: 'A2' },
  { id: 'f-pensesubj', tokens: ['Je', 'pense', 'que', 'ce', 'film', 'soit', 'bon'], end: '.', bad: 5, fix: 'est', opts: ['sois', 'sera'], en: 'I think this film is good.', tag: 'opinion-que', after: 'u37.l1', src: 'B1' },
  { id: 'f-carque', tokens: ['Je', 'reste', 'car que', "c'est", 'juste'], end: '.', bad: 2, fix: 'parce que', opts: ['donc', 'mais'], en: 'I stay because it is fair.', tag: 'opinion-que', after: 'u37.l2', src: 'B1' },
  { id: 'f-fautes', tokens: ['Il', 'faut', 'que', 'tu', 'es', 'là'], end: '.', bad: 4, fix: 'sois', opts: ['est', 'soit'], en: 'You must be there.', tag: 'subjonctif', after: 'u38.l4', src: 'B1' },
  { id: 'f-fautvais', tokens: ['Il', 'faut', 'que', 'je vais'], end: '.', bad: 3, fix: "j'aille", opts: ['je vas', 'je aller'], en: 'I must go.', tag: 'subjonctif', after: 'u38.l4', src: 'B1' },
  { id: 'f-contentes', tokens: ['Je', 'suis', 'content', 'que', 'tu', 'es', 'là'], end: '.', bad: 5, fix: 'sois', opts: ['est', 'soit'], en: 'I am glad that you are here.', tag: 'subjonctif-emo', after: 'u39.l1', src: 'B1' },
  { id: 'f-doutepeut', tokens: ['Je', 'doute', "qu'il", 'peut', 'venir'], end: '.', bad: 3, fix: 'puisse', opts: ['peut pas', 'pouvoir'], en: 'I doubt that he can come.', tag: 'subjonctif-emo', after: 'u39.l4', src: 'B1' },
  { id: 'f-livreque', tokens: ["C'est", 'le', 'livre', 'que', 'je', 'parle'], end: '.', bad: 3, fix: 'dont', opts: ['qui', 'où'], en: 'It is the book I am talking about.', tag: 'relatifs-complexes', after: 'u40.l1', src: 'B1' },
  { id: 'f-alequel', tokens: ['Le', 'projet', 'à lequel', 'je', 'pense'], end: '.', bad: 2, fix: 'auquel', opts: ['duquel', 'dont'], en: 'The project I am thinking of.', tag: 'relatifs-complexes', after: 'u40.l4', src: 'B1' },
  { id: 'f-ditsi', tokens: ['Il', 'dit', 'si il', 'est', 'fatigué'], end: '.', bad: 2, fix: "qu'il", opts: ['de il', 'où il'], en: 'He says that he is tired.', tag: 'discours-present', after: 'u41.l1', src: 'B1' },
  { id: 'f-ditvenir', tokens: ['Il', 'me', 'dit', 'que', 'venir'], end: '.', bad: 3, fix: 'de', opts: ['si', 'à'], en: 'He tells me to come.', tag: 'discours-present', after: 'u41.l3', src: 'B1' },
  { id: 'f-ditest', tokens: ['Il', 'a', 'dit', "qu'il", 'est', 'fatigué'], end: '.', bad: 4, fix: 'était', opts: ['sera', 'soit'], en: 'He said that he was tired.', tag: 'discours-passe', after: 'u42.l1', src: 'B1' },
  { id: 'f-ditviendra', tokens: ['Elle', 'a', 'dit', "qu'elle", 'viendra'], end: '.', bad: 4, fix: 'viendrait', opts: ['venait', 'vient'], en: 'She said that she would come.', tag: 'discours-passe', after: 'u42.l3', src: 'B1' },
  { id: 'f-acauselea', tokens: ["J'ai", 'réussi', 'à cause de', 'Léa'], end: '.', bad: 2, fix: 'grâce à', opts: ['pour', 'donc'], en: 'I succeeded thanks to Léa.', tag: 'liens-logiques', after: 'u43.l2', src: 'B1' },
  { id: 'f-pourcomprends', tokens: ['Je', 'parle', 'pour que', 'tu', 'comprends'], end: '.', bad: 4, fix: 'comprennes', opts: ['comprendre', 'compris'], en: 'I speak so that you understand.', tag: 'liens-logiques', after: 'u43.l5', src: 'B1' },
  { id: 'f-bienpleut', tokens: ['Bien', "qu'il", 'pleut,', 'je', 'sors'], end: '.', bad: 2, fix: 'pleuve,', opts: ['pleuvoir,', 'pleuvait,'], en: 'Although it is raining, I go out.', tag: 'concession', after: 'u44.l3', src: 'B1' },
  { id: 'f-malgreque', tokens: ["Malgré qu'il pleuve", 'je', 'sors'], end: '.', bad: 0, fix: 'Malgré la pluie,', opts: ['Bien que la pluie,', 'Parce que la pluie,'], en: 'Despite the rain, I go out.', tag: 'concession', after: 'u44.l4', src: 'B1' },
  { id: 'f-siaurais', tokens: ['Si', "j'aurais", 'le', 'temps,', 'je', 'lirais'], end: '.', bad: 1, fix: "j'avais", opts: ["j'ai", "j'aurai"], en: 'If I had time, I would read.', tag: 'hypothese', after: 'u45.l1', src: 'B1' },
  { id: 'f-ataplace', tokens: ['À', 'ta', 'place,', "j'attendrai"], end: '.', bad: 3, fix: "j'attendrais", opts: ["j'attendais", "j'attends"], en: 'In your place, I would wait.', tag: 'hypothese', after: 'u45.l4', src: 'B1' }
];

export function fixSentence(f) { const t = f.tokens.slice(); t[f.bad] = f.fix; return t.join(' ').replace(/^./, c => c.toUpperCase()) + f.end; }
export function wrongSentence(f) { return f.tokens.join(' ') + f.end; }

/** Ali's own slips from the group chat (§21.2), preloaded into the mistake queue once. */
export const SEED_21_2 = ['u1.bonjour', 'u1.svp', 'u1.cava', 'u1.ouetesvous'];
