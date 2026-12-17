/**
 * Le Petit Français — Units 28–36, A2 part 2.
 * Original sentences written for this app. No textbook (Édito) text is copied:
 * Édito appears only as a chapter reference. Culture notes are original;
 * they are not copied from Vikidia, Wikipedia or Verne.
 */

export const itemsA2b = [];
function I(unit, id, fr, en, extra = {}) {
  const say = extra.say || String(fr).replace(/[«»"""!?]/g, '').trim();
  const source = extra.source || 'original A2 (curriculum map)';
  itemsA2b.push({ unit, id, fr, en, kind: 'phrase', ...extra, say, source });
  return id;
}
const N = (g, extra = {}) => ({ kind: 'noun', g, ...extra });

/* ============ UNIT 28 — Raconter ============ */
const U28 = 'u28';

I(U28, 'u28.dabord', "D'abord, on prend le train.", 'First, we take the train.', { tags: ['connecteurs'], why: "d'abord marks the first step of a story.", introducedIn: 'u28.l1' });
I(U28, 'u28.ensuite', 'Ensuite, on visite la ville.', 'Next, we visit the town.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });
I(U28, 'u28.puis', 'Puis on dîne au café.', 'Then we have dinner at the café.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });
I(U28, 'u28.enfin', 'Enfin, on rentre à la maison.', 'Finally, we go back home.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });
I(U28, 'u28.apres', 'Après le dîner, on marche.', 'After dinner, we walk.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });
I(U28, 'u28.avant', 'Avant le train, on achète les billets.', 'Before the train, we buy the tickets.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });
I(U28, 'u28.soudain', 'Soudain, il pleut.', 'Suddenly, it rains.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });
I(U28, 'u28.finalement', 'Finalement, on arrive à Lyon.', 'In the end, we arrive in Lyon.', { tags: ['connecteurs'], introducedIn: 'u28.l1' });

I(U28, 'u28.parce', 'Je reste parce que je suis fatigué.', 'I stay because I am tired.', { tags: ['connecteurs'], why: 'parce que gives the reason. The verb after it is normal.', introducedIn: 'u28.l2' });
I(U28, 'u28.mais', 'Je veux sortir, mais il pleut.', 'I want to go out, but it is raining.', { tags: ['connecteurs'], introducedIn: 'u28.l2' });
I(U28, 'u28.donc', 'Il pleut, donc je reste.', 'It is raining, so I stay.', { tags: ['connecteurs'], why: 'donc gives the result.', introducedIn: 'u28.l2' });
I(U28, 'u28.alors', 'Je suis en retard, alors je cours.', 'I am late, so I run.', { tags: ['connecteurs'], introducedIn: 'u28.l2' });
I(U28, 'u28.pourquoi', 'Pourquoi tu restes ?', 'Why are you staying?', { tags: ['connecteurs', 'question-forms'], introducedIn: 'u28.l2' });
I(U28, 'u28.car', 'Je pars, car il est tard.', 'I am leaving, since it is late.', { tags: ['connecteurs'], introducedIn: 'u28.l2' });
I(U28, 'u28.pourtant', 'Il fait froid, pourtant je sors.', 'It is cold, and yet I go out.', { tags: ['connecteurs'], introducedIn: 'u28.l2' });
I(U28, 'u28.comme', 'Comme il pleut, je prends le bus.', 'As it is raining, I take the bus.', { tags: ['connecteurs'], introducedIn: 'u28.l2' });

I(U28, 'u28.homme', "l'homme", 'the man', N('m', { pic: '👨', tags: ['relatifs', 'gender-agreement'], introducedIn: 'u28.l3' }));
I(U28, 'u28.femme', 'la femme', 'the woman', N('f', { pic: '👩', tags: ['relatifs', 'gender-agreement'], introducedIn: 'u28.l3' }));
I(U28, 'u28.quiest', "C'est l'homme qui parle.", 'It is the man who is speaking.', { tags: ['relatifs'], why: 'qui replaces the subject: the man speaks.', introducedIn: 'u28.l3' });
I(U28, 'u28.amiqui', "C'est l'ami qui vient.", 'It is the friend who is coming.', { tags: ['relatifs'], introducedIn: 'u28.l3' });
I(U28, 'u28.femmequi', "C'est la femme qui chante.", 'It is the woman who is singing.', { tags: ['relatifs'], introducedIn: 'u28.l3' });
I(U28, 'u28.trainqui', "C'est le train qui part.", 'It is the train that is leaving.', { tags: ['relatifs'], introducedIn: 'u28.l3' });
I(U28, 'u28.villequi', 'La ville qui me plaît est Lyon.', 'The town that I like is Lyon.', { tags: ['relatifs'], why: 'The town is the subject of plaît, so qui.', introducedIn: 'u28.l3' });
I(U28, 'u28.chosequi', "C'est la chose qui tombe.", 'It is the thing that falls.', { tags: ['relatifs'], introducedIn: 'u28.l3' });

I(U28, 'u28.livre', 'Le livre que je lis est court.', 'The book that I am reading is short.', { tags: ['relatifs'], why: 'que replaces the object: I read the book.', introducedIn: 'u28.l4' });
I(U28, 'u28.filmque', "Le film que j'ai vu est drôle.", 'The film that I saw is funny.', { tags: ['relatifs', 'passe-avoir'], introducedIn: 'u28.l4' });
I(U28, 'u28.lettre', 'La lettre que j\'écris est longue.', 'The letter that I am writing is long.', { tags: ['relatifs'], introducedIn: 'u28.l4' });
I(U28, 'u28.amique', "L'ami que je vois habite ici.", 'The friend that I see lives here.', { tags: ['relatifs'], introducedIn: 'u28.l4' });
I(U28, 'u28.villeou', "La ville où j'habite est calme.", 'The town where I live is quiet.', { tags: ['relatifs'], why: 'où replaces a place.', introducedIn: 'u28.l4' });
I(U28, 'u28.cafeou', "Le café où on mange est petit.", 'The café where we eat is small.', { tags: ['relatifs'], introducedIn: 'u28.l4' });
I(U28, 'u28.maisonou', 'La maison où je suis né est à Chiraz.', 'The house where I was born is in Shiraz.', { tags: ['relatifs', 'passe-etre'], introducedIn: 'u28.l4' });
I(U28, 'u28.ouest', 'Je ne sais pas où il est.', 'I do not know where he is.', { tags: ['relatifs'], introducedIn: 'u28.l4' });

I(U28, 'u28.jamais', 'Je ne sors jamais le lundi.', 'I never go out on Monday.', { tags: ['neg-autres'], why: 'jamais replaces pas: ne + verb + jamais.', introducedIn: 'u28.l5' });
I(U28, 'u28.rien', 'Je ne vois rien.', 'I do not see anything.', { tags: ['neg-autres'], introducedIn: 'u28.l5' });
I(U28, 'u28.personne', 'Je ne vois personne.', 'I do not see anyone.', { tags: ['neg-autres'], introducedIn: 'u28.l5' });
I(U28, 'u28.plus', 'Je ne voyage plus seul.', 'I do not travel alone any more.', { tags: ['neg-autres'], introducedIn: 'u28.l5' });
I(U28, 'u28.yarien', "Il n'y a rien dans le sac.", 'There is nothing in the bag.', { tags: ['neg-autres'], introducedIn: 'u28.l5' });
I(U28, 'u28.yapersonne', "Il n'y a personne à la maison.", 'There is nobody at home.', { tags: ['neg-autres'], introducedIn: 'u28.l5' });
I(U28, 'u28.pluspain', "Je n'ai plus de pain.", 'I do not have any bread left.', { tags: ['neg-autres', 'neg-pas-de'], why: 'After plus, un/du become de: plus de pain.', introducedIn: 'u28.l5' });
I(U28, 'u28.jamaisnon', 'Elle ne dit jamais non.', 'She never says no.', { tags: ['neg-autres'], introducedIn: 'u28.l5' });

I(U28, 'u28.rate', 'On a raté le train.', 'We missed the train.', { tags: ['passe-avoir', 'connecteurs'], introducedIn: 'u28.l6' });
I(U28, 'u28.pluie', 'Il a plu toute la journée.', 'It rained all day.', { tags: ['passe-avoir'], introducedIn: 'u28.l6' });
I(U28, 'u28.hotel', "L'hôtel était complet.", 'The hotel was full.', { tags: ['imparfait'], introducedIn: 'u28.l6' });
I(U28, 'u28.complet', "Il n'y avait plus de chambre.", 'There was no room left.', { tags: ['imparfait', 'neg-autres'], introducedIn: 'u28.l6' });
I(U28, 'u28.rire', 'On a ri quand même.', 'We laughed anyway.', { tags: ['passe-avoir'], introducedIn: 'u28.l6' });
I(U28, 'u28.rentres', 'Nous sommes rentrés tard.', 'We got home late.', { tags: ['passe-etre'], introducedIn: 'u28.l6' });

const unit28 = {
  id: 'u28', title: 'Raconter', emoji: '📖', topic: 'Tell a story: connectors, qui/que/où, and ne…jamais',
  can: 'Je peux raconter un voyage dans l\'ordre, avec qui, que, où, et ne…jamais.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      "Order: d'abord, ensuite, puis, enfin. aussi avant, après, soudain, finalement.",
      'parce que gives a reason. mais contrasts. donc and alors give the result.',
      'qui = subject (l\'homme qui parle). que = object (le livre que je lis). où = place (la ville où j\'habite).',
      'ne…jamais, ne…rien, ne…personne, ne…plus. After plus, say de: je n\'ai plus de pain.'
    ],
    edito: 'Édito A2 — raconter (chapter reference only).'
  },
  nodes: [
    {
      id: 'u28.l1', kind: 'lesson', title: "D'abord", topic: 'First, next, finally',
      items: ['u28.dabord', 'u28.ensuite', 'u28.puis', 'u28.enfin', 'u28.apres', 'u28.avant', 'u28.soudain', 'u28.finalement'],
      sentences: [
        { fr: "D'abord, on prend le train.", en: 'First, we take the train.', uses: ['u28.dabord'], distract: ['ensuite', 'enfin'] },
        { fr: 'Ensuite, on visite la ville.', en: 'Next, we visit the town.', uses: ['u28.ensuite'], distract: ['avant', 'soudain'] },
        { fr: 'Enfin, on rentre à la maison.', en: 'Finally, we go back home.', uses: ['u28.enfin'], distract: ['puis', 'avant'] },
        { fr: 'Soudain, il pleut.', en: 'Suddenly, it rains.', uses: ['u28.soudain'], distract: ['finalement', 'après'] }
      ],
      gaps: [
        { fr: "___, on prend le train.", ans: "D'abord", opts: ['Enfin', 'Soudain'], en: 'First, we take the train.', uses: ['u28.dabord'], tags: ['connecteurs'] },
        { fr: '___, on visite la ville.', ans: 'Ensuite', opts: ['Avant', 'Soudain'], en: 'Next, we visit the town.', uses: ['u28.ensuite'], tags: ['connecteurs'] },
        { fr: '___ on dîne au café.', ans: 'Puis', opts: ['Avant', 'Car'], en: 'Then we have dinner at the café.', uses: ['u28.puis'], tags: ['connecteurs'] },
        { fr: '___, on rentre à la maison.', ans: 'Enfin', opts: ["D'abord", 'Avant'], en: 'Finally, we go back home.', uses: ['u28.enfin'], tags: ['connecteurs'] },
        { fr: '___ le dîner, on marche.', ans: 'Après', opts: ['Avant', 'Donc'], en: 'After dinner, we walk.', uses: ['u28.apres'], tags: ['connecteurs'] },
        { fr: '___ le train, on achète les billets.', ans: 'Avant', opts: ['Après', 'Enfin'], en: 'Before the train, we buy the tickets.', uses: ['u28.avant'], tags: ['connecteurs'] },
        { fr: '___, il pleut.', ans: 'Soudain', opts: ['Enfin', 'Avant'], en: 'Suddenly, it rains.', uses: ['u28.soudain'], tags: ['connecteurs'] },
        { fr: '___, on arrive à Lyon.', ans: 'Finalement', opts: ["D'abord", 'Avant'], en: 'In the end, we arrive in Lyon.', uses: ['u28.finalement'], tags: ['connecteurs'] }
      ],
      chooses: [
        { en: 'First, we take the train.', ans: "D'abord, on prend le train.", opts: ['Enfin, on prend le train, au début.', 'Avant, on rentre, puis on part.'], uses: ['u28.dabord'], tags: ['connecteurs'] },
        { en: 'Finally, we go back home.', ans: 'Enfin, on rentre à la maison.', opts: ["D'abord, on rentre à la maison.", 'Soudain, on rentre à la maison.'], uses: ['u28.enfin'], tags: ['connecteurs'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Vous faites quoi à Lyon ?' }], ans: "D'abord le train, ensuite la ville, enfin la maison.", opts: ['Enfin le train, d\'abord la maison.', 'Parce que le train.'], uses: ['u28.dabord', 'u28.ensuite', 'u28.enfin'] },
        { ctx: [{ s: 'Marc', fr: 'Et la pluie ?' }], ans: 'Soudain, il pleut. Finalement, on arrive.', opts: ['Avant, il arrive. Enfin, il part du futur.', 'Donc le billet chante.'], uses: ['u28.soudain', 'u28.finalement'] }
      ],
      sorts: [{
        q: 'Début, milieu ou fin ?', buckets: ['début', 'milieu', 'fin'], tags: ['connecteurs'],
        cards: [{ t: "d'abord", b: 0 }, { t: 'avant le train', b: 0 }, { t: 'ensuite', b: 1 }, { t: 'puis', b: 1 }, { t: 'enfin', b: 2 }, { t: 'finalement', b: 2 }],
        uses: ['u28.dabord', 'u28.avant', 'u28.ensuite', 'u28.puis', 'u28.enfin', 'u28.finalement']
      }],
      speak: ["D'abord, on prend le train.", 'Enfin, on rentre à la maison.']
    },
    {
      id: 'u28.l2', kind: 'lesson', title: 'Donc', topic: 'because, but, so',
      items: ['u28.parce', 'u28.mais', 'u28.donc', 'u28.alors', 'u28.pourquoi', 'u28.car', 'u28.pourtant', 'u28.comme'],
      sentences: [
        { fr: 'Je reste parce que je suis fatigué.', en: 'I stay because I am tired.', uses: ['u28.parce'], distract: ['donc', 'mais'] },
        { fr: 'Je veux sortir, mais il pleut.', en: 'I want to go out, but it is raining.', uses: ['u28.mais'], distract: ['donc', 'car'] },
        { fr: 'Il pleut, donc je reste.', en: 'It is raining, so I stay.', uses: ['u28.donc'], distract: ['parce que', 'mais'] },
        { fr: 'Comme il pleut, je prends le bus.', en: 'As it is raining, I take the bus.', uses: ['u28.comme'], distract: ['donc', 'mais'] }
      ],
      gaps: [
        { fr: 'Je reste ___ je suis fatigué.', ans: 'parce que', opts: ['donc', 'mais'], en: 'I stay because I am tired.', uses: ['u28.parce'], tags: ['connecteurs'], why: 'The reason comes after parce que.' },
        { fr: 'Je veux sortir, ___ il pleut.', ans: 'mais', opts: ['donc', 'car'], en: 'I want to go out, but it is raining.', uses: ['u28.mais'], tags: ['connecteurs'] },
        { fr: 'Il pleut, ___ je reste.', ans: 'donc', opts: ['parce que', 'mais'], en: 'It is raining, so I stay.', uses: ['u28.donc'], tags: ['connecteurs'] },
        { fr: 'Je suis en retard, ___ je cours.', ans: 'alors', opts: ['parce que', 'mais'], en: 'I am late, so I run.', uses: ['u28.alors'], tags: ['connecteurs'] },
        { fr: '___ tu restes ?', ans: 'Pourquoi', opts: ['Parce que', 'Donc'], en: 'Why are you staying?', uses: ['u28.pourquoi'], tags: ['question-forms'] },
        { fr: 'Je pars, ___ il est tard.', ans: 'car', opts: ['mais', 'où'], en: 'I am leaving, since it is late.', uses: ['u28.car'], tags: ['connecteurs'] },
        { fr: 'Il fait froid, ___ je sors.', ans: 'pourtant', opts: ['parce que', 'car'], en: 'It is cold, and yet I go out.', uses: ['u28.pourtant'], tags: ['connecteurs'] },
        { fr: '___ il pleut, je prends le bus.', ans: 'Comme', opts: ['Donc', 'Mais'], en: 'As it is raining, I take the bus.', uses: ['u28.comme'], tags: ['connecteurs'] }
      ],
      chooses: [
        { en: 'It is raining, so I stay.', ans: 'Il pleut, donc je reste.', opts: ['Il pleut, parce que je reste.', 'Il pleut, mais je reste à cause du soleil.'], uses: ['u28.donc'], tags: ['connecteurs'] },
        { en: 'I stay because I am tired.', ans: 'Je reste parce que je suis fatigué.', opts: ['Je reste donc je suis fatigué.', 'Je reste, mais je suis fatigué, sans raison.'], uses: ['u28.parce'], tags: ['connecteurs'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Pourquoi tu restes ?' }], ans: 'Parce que je suis fatigué.', opts: ['Donc je suis fatigué, et c\'est la question.', 'Mais le train, sans raison.'], uses: ['u28.pourquoi', 'u28.parce'] },
        { ctx: [{ s: 'Marc', fr: 'Tu sors ? Il pleut.' }], ans: 'Il pleut, donc je reste.', opts: ['Il pleut, parce que je reste.', 'Comme je reste, il pleut.'], uses: ['u28.donc'] }
      ],
      sorts: [{
        q: 'Raison, contraste ou résultat ?', buckets: ['raison', 'contraste', 'résultat'], tags: ['connecteurs'],
        cards: [{ t: 'parce que', b: 0 }, { t: 'car', b: 0 }, { t: 'comme', b: 0 }, { t: 'mais', b: 1 }, { t: 'pourtant', b: 1 }, { t: 'donc', b: 2 }],
        uses: ['u28.parce', 'u28.car', 'u28.comme', 'u28.mais', 'u28.pourtant', 'u28.donc']
      }],
      speak: ['Je reste parce que je suis fatigué.', 'Il pleut, donc je reste.']
    },
    { id: 'u28.d1', kind: 'drill', title: 'Sprint liens', domain: 'b28lien' },
    {
      id: 'u28.l3', kind: 'lesson', title: 'Qui', topic: 'qui for the subject',
      items: ['u28.homme', 'u28.femme', 'u28.quiest', 'u28.amiqui', 'u28.femmequi', 'u28.trainqui', 'u28.villequi', 'u28.chosequi'],
      sentences: [
        { fr: "C'est l'homme qui parle.", en: 'It is the man who is speaking.', uses: ['u28.quiest', 'u28.homme'], distract: ['que', 'où'] },
        { fr: "C'est la femme qui chante.", en: 'It is the woman who is singing.', uses: ['u28.femmequi', 'u28.femme'], distract: ['que', 'où'] },
        { fr: "C'est le train qui part.", en: 'It is the train that is leaving.', uses: ['u28.trainqui'], distract: ['que', 'où'] },
        { fr: 'La ville qui me plaît est Lyon.', en: 'The town that I like is Lyon.', uses: ['u28.villequi'], distract: ['que', 'où'] }
      ],
      gaps: [
        { fr: "C'est l'homme ___ parle.", ans: 'qui', opts: ['que', 'où'], en: 'It is the man who is speaking.', uses: ['u28.quiest'], tags: ['relatifs'], why: 'parle has no other subject, so qui.' },
        { fr: "C'est l'ami ___ vient.", ans: 'qui', opts: ['que', 'où'], en: 'It is the friend who is coming.', uses: ['u28.amiqui'], tags: ['relatifs'] },
        { fr: "C'est la femme ___ chante.", ans: 'qui', opts: ['que', 'où'], en: 'It is the woman who is singing.', uses: ['u28.femmequi'], tags: ['relatifs'] },
        { fr: "C'est le train ___ part.", ans: 'qui', opts: ['que', 'où'], en: 'It is the train that is leaving.', uses: ['u28.trainqui'], tags: ['relatifs'] },
        { fr: 'La ville ___ me plaît est Lyon.', ans: 'qui', opts: ['que', 'où'], en: 'The town that I like is Lyon.', uses: ['u28.villequi'], tags: ['relatifs'] },
        { fr: "C'est la chose ___ tombe.", ans: 'qui', opts: ['que', 'où'], en: 'It is the thing that falls.', uses: ['u28.chosequi'], tags: ['relatifs'] },
        { fr: "C'est ___ homme qui parle.", ans: "l'", opts: ['la', 'le'], en: 'It is the man who is speaking.', uses: ['u28.homme'], tags: ['elision'] },
        { fr: "C'est ___ femme qui chante.", ans: 'la', opts: ['le', "l'"], en: 'It is the woman who is singing.', uses: ['u28.femme'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'It is the man who is speaking.', ans: "C'est l'homme qui parle.", opts: ["C'est l'homme que parle.", "C'est l'homme où parle."], uses: ['u28.quiest'], tags: ['relatifs'] },
        { en: 'It is the woman who is singing.', ans: "C'est la femme qui chante.", opts: ["C'est le femme qui chante.", "C'est la femme que chante."], uses: ['u28.femmequi'], tags: ['relatifs', 'gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Qui parle ?' }], ans: "C'est l'homme qui parle.", opts: ["C'est l'homme que je parle.", "C'est l'homme où parle."], uses: ['u28.quiest'] },
        { ctx: [{ s: 'Marc', fr: 'Quel train ?' }], ans: "C'est le train qui part.", opts: ["C'est le train que part.", "C'est le train où part."], uses: ['u28.trainqui'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: "l'homme", b: 0 }, { t: "l'ami", b: 0 }, { t: 'le train', b: 0 }, { t: 'la femme', b: 1 }, { t: 'la ville', b: 1 }, { t: 'la chose', b: 1 }],
        uses: ['u28.homme', 'u28.femme', 'u28.trainqui', 'u28.villequi', 'u28.chosequi', 'u28.amiqui']
      }],
      speak: ["C'est l'homme qui parle.", "C'est le train qui part."]
    },
    {
      id: 'u28.l4', kind: 'lesson', title: 'Où', topic: 'que and où',
      items: ['u28.livre', 'u28.filmque', 'u28.lettre', 'u28.amique', 'u28.villeou', 'u28.cafeou', 'u28.maisonou', 'u28.ouest'],
      sentences: [
        { fr: 'Le livre que je lis est court.', en: 'The book that I am reading is short.', uses: ['u28.livre'], distract: ['qui', 'où'] },
        { fr: "Le film que j'ai vu est drôle.", en: 'The film that I saw is funny.', uses: ['u28.filmque'], distract: ['qui', 'où'] },
        { fr: "La ville où j'habite est calme.", en: 'The town where I live is quiet.', uses: ['u28.villeou'], distract: ['qui', 'que'] },
        { fr: 'La maison où je suis né est à Chiraz.', en: 'The house where I was born is in Shiraz.', uses: ['u28.maisonou'], distract: ['qui', 'que'] }
      ],
      gaps: [
        { fr: 'Le livre ___ je lis est court.', ans: 'que', opts: ['qui', 'où'], en: 'The book that I am reading is short.', uses: ['u28.livre'], tags: ['relatifs'], why: 'je is already the subject, so que.' },
        { fr: "Le film ___ j'ai vu est drôle.", ans: 'que', opts: ['qui', 'où'], en: 'The film that I saw is funny.', uses: ['u28.filmque'], tags: ['relatifs'] },
        { fr: "La lettre ___ j'écris est longue.", ans: 'que', opts: ['qui', 'où'], en: 'The letter that I am writing is long.', uses: ['u28.lettre'], tags: ['relatifs'] },
        { fr: "L'ami ___ je vois habite ici.", ans: 'que', opts: ['qui', 'où'], en: 'The friend that I see lives here.', uses: ['u28.amique'], tags: ['relatifs'] },
        { fr: "La ville ___ j'habite est calme.", ans: 'où', opts: ['qui', 'que'], en: 'The town where I live is quiet.', uses: ['u28.villeou'], tags: ['relatifs'] },
        { fr: 'Le café ___ on mange est petit.', ans: 'où', opts: ['qui', 'que'], en: 'The café where we eat is small.', uses: ['u28.cafeou'], tags: ['relatifs'] },
        { fr: 'La maison ___ je suis né est à Chiraz.', ans: 'où', opts: ['qui', 'que'], en: 'The house where I was born is in Shiraz.', uses: ['u28.maisonou'], tags: ['relatifs'] },
        { fr: 'Je ne sais pas ___ il est.', ans: 'où', opts: ['qui', 'que'], en: 'I do not know where he is.', uses: ['u28.ouest'], tags: ['relatifs'] }
      ],
      chooses: [
        { en: 'The book that I am reading is short.', ans: 'Le livre que je lis est court.', opts: ['Le livre qui je lis est court.', 'Le livre où je lis est court.'], uses: ['u28.livre'], tags: ['relatifs'] },
        { en: 'The town where I live is quiet.', ans: "La ville où j'habite est calme.", opts: ["La ville qui j'habite est calme.", "La ville que j'habite est calme."], uses: ['u28.villeou'], tags: ['relatifs'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Quel livre ?' }], ans: 'Le livre que je lis.', opts: ['Le livre qui je lis.', 'Le livre où je lis.'], uses: ['u28.livre'] },
        { ctx: [{ s: 'Sara', fr: 'Tu habites où ?' }], ans: "La ville où j'habite est calme.", opts: ["La ville qui j'habite est calme.", "La ville que je suis est calme."], uses: ['u28.villeou'] }
      ],
      sorts: [{
        q: 'qui, que ou où ?', buckets: ['qui', 'que', 'où'], tags: ['relatifs'],
        cards: [{ t: "l'homme … parle", b: 0 }, { t: 'la femme … chante', b: 0 }, { t: 'le livre … je lis', b: 1 }, { t: "le film … j'ai vu", b: 1 }, { t: "la ville … j'habite", b: 2 }, { t: 'le café … on mange', b: 2 }],
        uses: ['u28.quiest', 'u28.femmequi', 'u28.livre', 'u28.filmque', 'u28.villeou', 'u28.cafeou']
      }],
      speak: ['Le livre que je lis est court.', "La ville où j'habite est calme."]
    },
    {
      id: 'u28.l5', kind: 'lesson', title: 'Jamais', topic: 'never, nothing, nobody, no longer',
      items: ['u28.jamais', 'u28.rien', 'u28.personne', 'u28.plus', 'u28.yarien', 'u28.yapersonne', 'u28.pluspain', 'u28.jamaisnon'],
      sentences: [
        { fr: 'Je ne sors jamais le lundi.', en: 'I never go out on Monday.', uses: ['u28.jamais'], distract: ['pas', 'rien'] },
        { fr: 'Je ne vois rien.', en: 'I do not see anything.', uses: ['u28.rien'], distract: ['personne', 'plus'] },
        { fr: 'Je ne vois personne.', en: 'I do not see anyone.', uses: ['u28.personne'], distract: ['rien', 'jamais'] },
        { fr: "Je n'ai plus de pain.", en: 'I do not have any bread left.', uses: ['u28.pluspain'], distract: ['pas de', 'jamais'] }
      ],
      gaps: [
        { fr: 'Je ne sors ___ le lundi.', ans: 'jamais', opts: ['rien', 'personne'], en: 'I never go out on Monday.', uses: ['u28.jamais'], tags: ['neg-autres'] },
        { fr: 'Je ne vois ___.', ans: 'rien', opts: ['jamais', 'personne'], en: 'I do not see anything.', uses: ['u28.rien'], tags: ['neg-autres'] },
        { fr: 'Je ne vois ___.', ans: 'personne', opts: ['rien', 'jamais'], en: 'I do not see anyone.', uses: ['u28.personne'], tags: ['neg-autres'] },
        { fr: 'Je ne voyage ___ seul.', ans: 'plus', opts: ['jamais de', 'rien'], en: 'I do not travel alone any more.', uses: ['u28.plus'], tags: ['neg-autres'] },
        { fr: "Il n'y a ___ dans le sac.", ans: 'rien', opts: ['personne', 'jamais'], en: 'There is nothing in the bag.', uses: ['u28.yarien'], tags: ['neg-autres'] },
        { fr: "Il n'y a ___ à la maison.", ans: 'personne', opts: ['rien', 'plus'], en: 'There is nobody at home.', uses: ['u28.yapersonne'], tags: ['neg-autres'] },
        { fr: "Je n'ai plus ___ pain.", ans: 'de', opts: ['du', 'le'], en: 'I do not have any bread left.', uses: ['u28.pluspain'], tags: ['neg-pas-de'] },
        { fr: 'Elle ne dit ___ non.', ans: 'jamais', opts: ['rien', 'personne'], en: 'She never says no.', uses: ['u28.jamaisnon'], tags: ['neg-autres'] }
      ],
      chooses: [
        { en: 'I never go out on Monday.', ans: 'Je ne sors jamais le lundi.', opts: ['Je ne jamais sors le lundi.', 'Je sors jamais le lundi.'], uses: ['u28.jamais'], tags: ['neg-autres'] },
        { en: 'I do not have any bread left.', ans: "Je n'ai plus de pain.", opts: ["Je n'ai plus du pain.", "Je n'ai pas plus le pain."], uses: ['u28.pluspain'], tags: ['neg-autres'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu sors le lundi ?' }], ans: 'Non, je ne sors jamais le lundi.', opts: ['Non, je ne sors rien le lundi.', 'Non, je sors personne.'], uses: ['u28.jamais'] },
        { ctx: [{ s: 'Marc', fr: 'Tu vois Léa ?' }], ans: 'Non, je ne vois personne.', opts: ['Non, je ne vois rien de Léa, elle est un objet.', 'Non, je vois jamais personne pas.'], uses: ['u28.personne'] }
      ],
      sorts: [{
        q: 'Quel mot négatif ?', buckets: ['jamais', 'rien', 'personne'], tags: ['neg-autres'],
        cards: [{ t: 'ne sors …', b: 0 }, { t: 'ne dit … non', b: 0 }, { t: 'ne vois … (objet)', b: 1 }, { t: "il n'y a … dans le sac", b: 1 }, { t: 'ne vois … (gens)', b: 2 }, { t: "il n'y a … à la maison", b: 2 }],
        uses: ['u28.jamais', 'u28.jamaisnon', 'u28.rien', 'u28.yarien', 'u28.personne', 'u28.yapersonne']
      }],
      speak: ['Je ne sors jamais le lundi.', 'Je ne vois personne.']
    },
    {
      id: 'u28.l6', kind: 'story', title: 'Raté', topic: 'A trip that went wrong',
      items: ['u28.rate', 'u28.pluie', 'u28.hotel', 'u28.complet', 'u28.rire', 'u28.rentres'],
      sentences: [
        { fr: 'On a raté le train.', en: 'We missed the train.', uses: ['u28.rate'], distract: ['perdu', 'pris'] },
        { fr: 'Il a plu toute la journée.', en: 'It rained all day.', uses: ['u28.pluie'], distract: ['pleut', 'plu pas'] },
        { fr: "L'hôtel était complet.", en: 'The hotel was full.', uses: ['u28.hotel'], distract: ['est', 'a été complet toujours'] },
        { fr: 'Nous sommes rentrés tard.', en: 'We got home late.', uses: ['u28.rentres'], distract: ['avons rentré', 'rentrés'] }
      ],
      gaps: [
        { fr: 'On a ___ le train.', ans: 'raté', opts: ['rater', 'ratée'], en: 'We missed the train.', uses: ['u28.rate'], tags: ['passe-avoir'] },
        { fr: 'Il a ___ toute la journée.', ans: 'plu', opts: ['pleut', 'plu e'], en: 'It rained all day.', uses: ['u28.pluie'], tags: ['passe-avoir'] },
        { fr: "L'hôtel ___ complet.", ans: 'était', opts: ['a', 'est été'], en: 'The hotel was full.', uses: ['u28.hotel'], tags: ['imparfait'] },
        { fr: "Il n'y avait plus ___ chambre.", ans: 'de', opts: ['une', 'la'], en: 'There was no room left.', uses: ['u28.complet'], tags: ['neg-autres'] },
        { fr: 'On a ___ quand même.', ans: 'ri', opts: ['rire', 'ris'], en: 'We laughed anyway.', uses: ['u28.rire'], tags: ['passe-avoir'] },
        { fr: 'Nous sommes ___ tard.', ans: 'rentrés', opts: ['rentré', 'rentrées'], en: 'We got home late. (Ali and Marc)', uses: ['u28.rentres'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Alors, Lyon ?' }], ans: "On a raté le train. Ensuite il a plu.", opts: ['D\'abord on est rentrés, enfin on est partis.', 'Le train qui je rate.'], uses: ['u28.rate', 'u28.pluie'] },
        { ctx: [{ s: 'Léa', fr: 'Et l\'hôtel ?' }], ans: "Il était complet. Il n'y avait plus de chambre.", opts: ['Il a complet.', 'Il n\'y avait plus une chambre.'], uses: ['u28.hotel', 'u28.complet'] }
      ],
      story: {
        title: 'Le voyage raté',
        lines: [
          { s: 'Ali', fr: "D'abord, on a raté le train.", en: 'First, we missed the train.' },
          { s: 'Sara', fr: 'Ensuite, il a plu toute la journée.', en: 'Next, it rained all day.' },
          { s: 'Marc', fr: "Puis l'hôtel était complet.", en: 'Then the hotel was full.' },
          { s: 'Léa', fr: "Il n'y avait plus de chambre.", en: 'There was no room left.' },
          { s: 'Ali', fr: 'On a ri quand même.', en: 'We laughed anyway.' },
          { s: 'Sara', fr: 'Finalement, nous sommes rentrés tard.', en: 'In the end, we got home late.' }
        ],
        qs: [
          { q: "Qu'est-ce qu'ils ont raté ?", ans: 'Le train.', opts: ['L\'avion.', 'Le dîner.'], lines: [0] },
          { q: "L'hôtel était libre ?", ans: 'Non, il était complet.', opts: ['Oui.', 'Il n\'a pas plu.'], lines: [2, 3] },
          { q: 'Ils sont rentrés quand ?', ans: 'Tard.', opts: ['Le matin.', 'Ils ne sont pas rentrés.'], lines: [5] }
        ]
      },
      speak: ['On a raté le train.', 'Nous sommes rentrés tard.']
    },
    { id: 'u28.d2', kind: 'drill', title: 'Sprint qui', domain: 'b28qui' },
    { id: 'u28.cp', kind: 'checkpoint', title: 'Boss récit' }
  ]
};

/* ============ UNIT 29 — Communication pratique ============ */
const U29 = 'u29';

I(U29, 'u29.voudrais', 'Je voudrais un café.', 'I would like a coffee.', { tags: ['conditionnel', 'tu-vous'], why: 'je voudrais is the polite conditional of vouloir.', introducedIn: 'u29.l1' });
I(U29, 'u29.aimerais', "J'aimerais réserver une table.", 'I would like to book a table.', { tags: ['conditionnel'], introducedIn: 'u29.l1' });
I(U29, 'u29.pourrais', 'Je pourrais venir demain ?', 'Could I come tomorrow?', { tags: ['conditionnel'], introducedIn: 'u29.l1' });
I(U29, 'u29.pourriez', 'Pourriez-vous répéter ?', 'Could you repeat that?', { tags: ['conditionnel', 'tu-vous'], why: 'pourriez-vous is the polite conditional of pouvoir.', introducedIn: 'u29.l1' });
I(U29, 'u29.auriez', "Auriez-vous une minute ?", 'Would you have a minute?', { tags: ['conditionnel', 'tu-vous'], introducedIn: 'u29.l1' });
I(U29, 'u29.voudrais2', 'Je voudrais parler à Léa.', 'I would like to speak to Léa.', { tags: ['conditionnel'], introducedIn: 'u29.l1' });
I(U29, 'u29.svp2', "S'il vous plaît.", 'Please. (polite)', { tags: ['tu-vous', 'elision'], introducedIn: 'u29.l1' });
I(U29, 'u29.merci', 'Merci beaucoup.', 'Thank you very much.', { tags: ['tu-vous'], introducedIn: 'u29.l1' });

I(U29, 'u29.serais', 'Je serais content de venir.', 'I would be glad to come.', { tags: ['conditionnel', 'gender-agreement'], introducedIn: 'u29.l2' });
I(U29, 'u29.serait', 'Ce serait parfait.', 'That would be perfect.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });
I(U29, 'u29.irais', "J'irais volontiers.", 'I would gladly go.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });
I(U29, 'u29.ferais', 'Je ferais un gâteau.', 'I would make a cake.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });
I(U29, 'u29.aurais', "J'aurais le temps demain.", 'I would have time tomorrow.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });
I(U29, 'u29.parlerais', 'Je parlerais plus lentement.', 'I would speak more slowly.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });
I(U29, 'u29.voudrait', 'Elle voudrait un thé.', 'She would like a tea.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });
I(U29, 'u29.pourrait', 'Il pourrait nous aider.', 'He could help us.', { tags: ['conditionnel'], introducedIn: 'u29.l2' });

I(U29, 'u29.message', 'un message', 'a text message', N('m', { pic: '💬', tags: ['gender-agreement'], introducedIn: 'u29.l3' }));
I(U29, 'u29.ecrire', "J'écris un message à Sara.", 'I write a message to Sara.', { tags: ['conditionnel'], introducedIn: 'u29.l3' });
I(U29, 'u29.envoyer', "J'envoie le message.", 'I send the message.', { tags: ['conditionnel'], introducedIn: 'u29.l3' });
I(U29, 'u29.repondre', 'Je réponds tout de suite.', 'I reply straight away.', { tags: ['conditionnel'], introducedIn: 'u29.l3' });
I(U29, 'u29.objet', "l'objet", 'the subject line', N('m', { pic: '✉️', tags: ['gender-agreement', 'elision'], introducedIn: 'u29.l3' }));
I(U29, 'u29.bonjour2', 'Bonjour Sara,', 'Hello Sara, (message)', { tags: ['tu-vous'], introducedIn: 'u29.l3' });
I(U29, 'u29.bises', 'Grosses bises.', 'Lots of love. (to a friend)', { tags: ['tu-vous'], introducedIn: 'u29.l3' });
I(U29, 'u29.cordialement', 'Cordialement.', 'Kind regards. (formal)', { tags: ['tu-vous'], why: 'Cordialement closes a formal message. Grosses bises is for a friend.', introducedIn: 'u29.l3' });

I(U29, 'u29.inviter', 'Je voudrais t\'inviter.', 'I would like to invite you.', { tags: ['conditionnel', 'tu-vous'], introducedIn: 'u29.l4' });
I(U29, 'u29.accepter', "J'accepte avec plaisir.", 'I accept with pleasure.', { tags: ['conditionnel'], introducedIn: 'u29.l4' });
I(U29, 'u29.refuser', 'Je suis désolé, je ne peux pas.', 'I am sorry, I cannot.', { tags: ['tu-vous', 'neg-ne-pas'], introducedIn: 'u29.l4' });
I(U29, 'u29.desolee', 'Je suis désolée.', 'I am sorry. (woman)', { tags: ['gender-agreement'], introducedIn: 'u29.l4' });
I(U29, 'u29.disponible2', 'Tu es libre samedi ?', 'Are you free on Saturday?', { tags: ['tu-vous', 'question-forms'], introducedIn: 'u29.l4' });
I(U29, 'u29.autre2', 'Un autre jour, peut-être.', 'Another day, maybe.', { tags: ['conditionnel'], introducedIn: 'u29.l4' });
I(U29, 'u29.rdv', 'On se voit à midi.', 'We meet at noon.', { tags: ['time-telling'], introducedIn: 'u29.l4' });
I(U29, 'u29.super', 'Super, à samedi !', 'Great, see you on Saturday!', { tags: ['tu-vous'], introducedIn: 'u29.l4' });

I(U29, 'u29.pense', 'Je pense que ce film est bien.', 'I think that this film is good.', { tags: ['conditionnel'], why: 'je pense que is followed by the normal present.', introducedIn: 'u29.l5' });
I(U29, 'u29.avis', 'À mon avis, c\'est trop cher.', 'In my opinion, it is too expensive.', { tags: ['conditionnel'], introducedIn: 'u29.l5' });
I(U29, 'u29.daccord', 'Je suis d\'accord.', 'I agree.', { tags: ['conditionnel'], introducedIn: 'u29.l5' });
I(U29, 'u29.pasdaccord', 'Je ne suis pas d\'accord.', 'I do not agree.', { tags: ['neg-ne-pas'], introducedIn: 'u29.l5' });
I(U29, 'u29.trouve', 'Je trouve ça joli.', 'I find that pretty.', { tags: ['gender-agreement'], introducedIn: 'u29.l5' });
I(U29, 'u29.prefere', 'Je préfère le thé.', 'I prefer tea.', { tags: ['conditionnel'], introducedIn: 'u29.l5' });
I(U29, 'u29.moi2', 'Moi aussi.', 'Me too.', { tags: ['conditionnel'], introducedIn: 'u29.l5' });
I(U29, 'u29.moinon', 'Moi, non.', 'Not me.', { tags: ['neg-ne-pas'], introducedIn: 'u29.l5' });

I(U29, 'u29.plainte', 'Je voudrais me plaindre.', 'I would like to complain.', { tags: ['conditionnel', 'tu-vous'], introducedIn: 'u29.l6' });
I(U29, 'u29.froid2', 'La soupe est froide.', 'The soup is cold.', { tags: ['gender-agreement'], introducedIn: 'u29.l6' });
I(U29, 'u29.attendre', 'J\'attends depuis vingt minutes.', 'I have been waiting for twenty minutes.', { tags: ['depuis'], introducedIn: 'u29.l6' });
I(U29, 'u29.desole2', 'Nous sommes désolés.', 'We are sorry.', { tags: ['gender-agreement', 'tu-vous'], introducedIn: 'u29.l6' });
I(U29, 'u29.remplacer', 'Je vais la remplacer.', 'I am going to replace it.', { tags: ['futur-proche', 'pron-cod'], introducedIn: 'u29.l6' });
I(U29, 'u29.gentil', 'C\'est très gentil.', 'That is very kind.', { tags: ['tu-vous'], introducedIn: 'u29.l6' });

const unit29 = {
  id: 'u29', title: 'Communication pratique', emoji: '✉️', topic: 'Polite messages, invitations, opinions, a complaint',
  can: 'Je peux écrire un message poli, inviter, donner mon avis et me plaindre.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'Politeness: je voudrais, j\'aimerais, je pourrais, pourriez-vous, auriez-vous. These are the conditionnel présent.',
      'A friend: Salut, tu, grosses bises. A formal note: Bonjour, vous, cordialement.',
      'Invite: je voudrais t\'inviter. Accept: j\'accepte avec plaisir. Decline: je suis désolé, je ne peux pas.',
      'Opinions: je pense que, à mon avis, je suis d\'accord, je ne suis pas d\'accord.'
    ],
    edito: 'Édito A2 — messages (chapter reference only).'
  },
  nodes: [
    {
      id: 'u29.l1', kind: 'lesson', title: 'Voudrais', topic: 'Polite would like / could',
      items: ['u29.voudrais', 'u29.aimerais', 'u29.pourrais', 'u29.pourriez', 'u29.auriez', 'u29.voudrais2', 'u29.svp2', 'u29.merci'],
      sentences: [
        { fr: 'Je voudrais un café.', en: 'I would like a coffee.', uses: ['u29.voudrais'], distract: ['voudrai', 'veux'] },
        { fr: "J'aimerais réserver une table.", en: 'I would like to book a table.', uses: ['u29.aimerais'], distract: ['aime', 'aimerai'] },
        { fr: 'Pourriez-vous répéter ?', en: 'Could you repeat that?', uses: ['u29.pourriez'], distract: ['pouvez', 'pourrez'] },
        { fr: "Auriez-vous une minute ?", en: 'Would you have a minute?', uses: ['u29.auriez'], distract: ['avez', 'aurez'] }
      ],
      gaps: [
        { fr: 'Je ___ un café.', ans: 'voudrais', opts: ['voudrai', 'veux'], en: 'I would like a coffee.', uses: ['u29.voudrais'], tags: ['conditionnel'], why: 'The polite request uses the conditional, not the future voudrai.' },
        { fr: "J'___ réserver une table.", ans: 'aimerais', opts: ['aime', 'aimerai'], en: 'I would like to book a table.', uses: ['u29.aimerais'], tags: ['conditionnel'] },
        { fr: 'Je ___ venir demain ?', ans: 'pourrais', opts: ['peux', 'pourrai'], en: 'Could I come tomorrow?', uses: ['u29.pourrais'], tags: ['conditionnel'] },
        { fr: '___-vous répéter ?', ans: 'Pourriez', opts: ['Pouvez', 'Pourrez'], en: 'Could you repeat that?', uses: ['u29.pourriez'], tags: ['tu-vous'] },
        { fr: '___-vous une minute ?', ans: 'Auriez', opts: ['Avez', 'Aurez'], en: 'Would you have a minute?', uses: ['u29.auriez'], tags: ['conditionnel'] },
        { fr: 'Je voudrais ___ à Léa.', ans: 'parler', opts: ['parle', 'parlé'], en: 'I would like to speak to Léa.', uses: ['u29.voudrais2'], tags: ['conditionnel'] },
        { fr: "S'il ___ plaît.", ans: 'vous', opts: ['tu', 'te'], en: 'Please. (polite)', uses: ['u29.svp2'], tags: ['tu-vous'] },
        { fr: '___ beaucoup.', ans: 'Merci', opts: ['Pardon', 'Salut'], en: 'Thank you very much.', uses: ['u29.merci'] }
      ],
      chooses: [
        { en: 'I would like a coffee.', ans: 'Je voudrais un café.', opts: ['Je voudrai un café.', 'Je veux un café, madame, sans politesse.'], uses: ['u29.voudrais'], tags: ['conditionnel'] },
        { en: 'Could you repeat that?', ans: 'Pourriez-vous répéter ?', opts: ['Pourrez-vous répéter ?', 'Tu pourriez répéter, monsieur ?'], uses: ['u29.pourriez'], tags: ['tu-vous'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Vous désirez ?' }], ans: "Je voudrais un café, s'il vous plaît.", opts: ['Je veux un café, toi.', 'Je voudrai un café hier.'], uses: ['u29.voudrais', 'u29.svp2'] },
        { ctx: [{ s: 'Prof', fr: 'Pardon ?' }], ans: 'Pourriez-vous répéter ?', opts: ['Tu peux répéter, professeur.', 'Auriez-vous répéter.'], uses: ['u29.pourriez'] }
      ],
      sorts: [{
        q: 'Ami ou politesse ?', buckets: ['ami', 'politesse'], tags: ['tu-vous'],
        cards: [{ t: 'je pourrais', b: 0 }, { t: 'merci beaucoup', b: 0 }, { t: 'je voudrais', b: 1 }, { t: 'pourriez-vous', b: 1 }, { t: 'auriez-vous', b: 1 }, { t: "s'il vous plaît", b: 1 }],
        uses: ['u29.pourrais', 'u29.voudrais', 'u29.pourriez', 'u29.auriez', 'u29.svp2']
      }],
      speak: ['Je voudrais un café.', 'Pourriez-vous répéter ?']
    },
    {
      id: 'u29.l2', kind: 'lesson', title: 'Serais', topic: 'Conditionnel présent forms',
      conj: ['vouloir', 'pouvoir', 'être', 'parler'], conjTense: 'cond',
      items: ['u29.serais', 'u29.serait', 'u29.irais', 'u29.ferais', 'u29.aurais', 'u29.parlerais', 'u29.voudrait', 'u29.pourrait'],
      sentences: [
        { fr: 'Je serais content de venir.', en: 'I would be glad to come.', uses: ['u29.serais'], distract: ['serai', 'suis'] },
        { fr: 'Ce serait parfait.', en: 'That would be perfect.', uses: ['u29.serait'], distract: ['sera', 'est'] },
        { fr: "J'irais volontiers.", en: 'I would gladly go.', uses: ['u29.irais'], distract: ['irai', 'vais'] },
        { fr: 'Elle voudrait un thé.', en: 'She would like a tea.', uses: ['u29.voudrait'], distract: ['veut', 'voudra'] }
      ],
      gaps: [
        { fr: 'Je ___ content de venir.', ans: 'serais', opts: ['serai', 'suis'], en: 'I would be glad to come.', uses: ['u29.serais'], tags: ['conditionnel'] },
        { fr: 'Ce ___ parfait.', ans: 'serait', opts: ['sera', 'est'], en: 'That would be perfect.', uses: ['u29.serait'], tags: ['conditionnel'] },
        { fr: "J'___ volontiers.", ans: 'irais', opts: ['irai', 'vais'], en: 'I would gladly go.', uses: ['u29.irais'], tags: ['conditionnel'] },
        { fr: 'Je ___ un gâteau.', ans: 'ferais', opts: ['ferai', 'fais'], en: 'I would make a cake.', uses: ['u29.ferais'], tags: ['conditionnel'] },
        { fr: "J'___ le temps demain.", ans: 'aurais', opts: ['aurai', 'ai'], en: 'I would have time tomorrow.', uses: ['u29.aurais'], tags: ['conditionnel'] },
        { fr: 'Je ___ plus lentement.', ans: 'parlerais', opts: ['parlerai', 'parle'], en: 'I would speak more slowly.', uses: ['u29.parlerais'], tags: ['conditionnel'] },
        { fr: 'Elle ___ un thé.', ans: 'voudrait', opts: ['voudrais', 'veut'], en: 'She would like a tea.', uses: ['u29.voudrait'], tags: ['conditionnel'] },
        { fr: 'Il ___ nous aider.', ans: 'pourrait', opts: ['pourrais', 'peut'], en: 'He could help us.', uses: ['u29.pourrait'], tags: ['conditionnel'] }
      ],
      chooses: [
        { en: 'I would be glad to come.', ans: 'Je serais content de venir.', opts: ['Je serai content de venir, c\'est sûr.', 'Je suis content de venir hier.'], uses: ['u29.serais'], tags: ['conditionnel'] },
        { en: 'She would like a tea.', ans: 'Elle voudrait un thé.', opts: ['Elle voudrais un thé.', 'Elle voudra un thé, s\'il vous plaît.'], uses: ['u29.voudrait'], tags: ['conditionnel'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu viens samedi ?' }], ans: 'Je serais content de venir.', opts: ['Je serai venu hier.', 'Ce serait je viens.'], uses: ['u29.serais'] },
        { ctx: [{ s: 'Léa', fr: 'Un thé ?' }], ans: 'Elle voudrait un thé.', opts: ['Elle veut un thé, vous.', 'Elle voudrais un thé.'], uses: ['u29.voudrait'] }
      ],
      sorts: [{
        q: 'Futur ou conditionnel ?', buckets: ['futur (sûr)', 'conditionnel (poli)'], tags: ['conditionnel'],
        cards: [{ t: 'je serai', b: 0 }, { t: "j'irai", b: 0 }, { t: 'je ferai', b: 0 }, { t: 'je serais', b: 1 }, { t: "j'irais", b: 1 }, { t: 'je voudrais', b: 1 }],
        uses: ['u29.serais', 'u29.irais', 'u29.ferais', 'u29.voudrais']
      }],
      speak: ['Je serais content de venir.', 'Ce serait parfait.']
    },
    { id: 'u29.d1', kind: 'drill', title: 'Sprint poli', domain: 'b29cond' },
    {
      id: 'u29.l3', kind: 'lesson', title: 'Message', topic: 'Write a short message',
      items: ['u29.message', 'u29.ecrire', 'u29.envoyer', 'u29.repondre', 'u29.objet', 'u29.bonjour2', 'u29.bises', 'u29.cordialement'],
      sentences: [
        { fr: "J'écris un message à Sara.", en: 'I write a message to Sara.', uses: ['u29.ecrire', 'u29.message'], distract: ['lettre', 'objet'] },
        { fr: "J'envoie le message.", en: 'I send the message.', uses: ['u29.envoyer'], distract: ['écris', 'réponds'] },
        { fr: 'Grosses bises.', en: 'Lots of love. (to a friend)', uses: ['u29.bises'], distract: ['cordialement', 'bonjour'] },
        { fr: 'Cordialement.', en: 'Kind regards. (formal)', uses: ['u29.cordialement'], distract: ['bises', 'salut'] }
      ],
      gaps: [
        { fr: "J'écris un ___ à Sara.", ans: 'message', opts: ['objet', 'bise'], en: 'I write a message to Sara.', uses: ['u29.message', 'u29.ecrire'] },
        { fr: "J'___ le message.", ans: 'envoie', opts: ['envoies', 'envoyé'], en: 'I send the message.', uses: ['u29.envoyer'] },
        { fr: 'Je ___ tout de suite.', ans: 'réponds', opts: ['répond', 'répondu'], en: 'I reply straight away.', uses: ['u29.repondre'] },
        { fr: "L'___ du message est court.", ans: 'objet', opts: ['message', 'bise'], en: 'The subject line of the message is short.', uses: ['u29.objet'], tags: ['elision'] },
        { fr: '___ Sara,', ans: 'Bonjour', opts: ['Salut madame', 'Cordialement'], en: 'Hello Sara, (opening)', uses: ['u29.bonjour2'], tags: ['tu-vous'] },
        { fr: 'Grosses ___.', ans: 'bises', opts: ['bise', 'cordialement'], en: 'Lots of love.', uses: ['u29.bises'], tags: ['tu-vous'] },
        { fr: '___. (à un professeur)', ans: 'Cordialement', opts: ['Grosses bises', 'Salut'], en: 'Kind regards. (to a teacher)', uses: ['u29.cordialement'], tags: ['tu-vous'] },
        { fr: "J'___ un message.", ans: 'écris', opts: ['écrit', 'écrivé'], en: 'I write a message.', uses: ['u29.ecrire'] }
      ],
      chooses: [
        { en: 'Lots of love. (to a friend)', ans: 'Grosses bises.', opts: ['Cordialement, mon ami.', 'Bonjour, grosses bises, monsieur.'], uses: ['u29.bises'], tags: ['tu-vous'] },
        { en: 'Kind regards. (formal)', ans: 'Cordialement.', opts: ['Grosses bises.', 'Salut, vous.'], uses: ['u29.cordialement'], tags: ['tu-vous'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu m\'écris ?' }], ans: "Oui, j'écris un message. Grosses bises.", opts: ['Cordialement, Sara, mon amie.', 'Je envoie l\'objet seulement.'], uses: ['u29.ecrire', 'u29.bises'] },
        { ctx: [{ s: 'Prof', fr: 'Votre message ?' }], ans: 'Bonjour. Cordialement.', opts: ['Salut. Grosses bises.', 'Tu vas bien, professeur ?'], uses: ['u29.bonjour2', 'u29.cordialement'] }
      ],
      sorts: [{
        q: 'Ami ou formule polie ?', buckets: ['ami', 'poli'], tags: ['tu-vous'],
        cards: [{ t: 'grosses bises', b: 0 }, { t: 'salut', b: 0 }, { t: 'un message à Sara', b: 0 }, { t: 'cordialement', b: 1 }, { t: 'bonjour madame', b: 1 }, { t: "s'il vous plaît", b: 1 }],
        uses: ['u29.bises', 'u29.message', 'u29.cordialement', 'u29.bonjour2', 'u29.svp2']
      }],
      speak: ["J'écris un message à Sara.", 'Cordialement.']
    },
    {
      id: 'u29.l4', kind: 'lesson', title: 'Inviter', topic: 'Invite, accept, decline',
      items: ['u29.inviter', 'u29.accepter', 'u29.refuser', 'u29.desolee', 'u29.disponible2', 'u29.autre2', 'u29.rdv', 'u29.super'],
      sentences: [
        { fr: 'Je voudrais t\'inviter.', en: 'I would like to invite you.', uses: ['u29.inviter'], distract: ['invite', 'invité'] },
        { fr: "J'accepte avec plaisir.", en: 'I accept with pleasure.', uses: ['u29.accepter'], distract: ['refuse', 'désolé'] },
        { fr: 'Je suis désolé, je ne peux pas.', en: 'I am sorry, I cannot.', uses: ['u29.refuser'], distract: ['accepte', 'super'] },
        { fr: 'On se voit à midi.', en: 'We meet at noon.', uses: ['u29.rdv'], distract: ['minuit', 'hier'] }
      ],
      gaps: [
        { fr: 'Je voudrais t\'___.', ans: 'inviter', opts: ['invite', 'invité'], en: 'I would like to invite you.', uses: ['u29.inviter'], tags: ['conditionnel'] },
        { fr: "J'___ avec plaisir.", ans: 'accepte', opts: ['acceptes', 'accepter'], en: 'I accept with pleasure.', uses: ['u29.accepter'] },
        { fr: 'Je suis ___, je ne peux pas.', ans: 'désolé', opts: ['désolée', 'désolés'], en: 'I am sorry, I cannot. (Ali)', uses: ['u29.refuser'], tags: ['gender-agreement'] },
        { fr: 'Je suis ___. (Léa)', ans: 'désolée', opts: ['désolé', 'désolés'], en: 'I am sorry. (Léa)', uses: ['u29.desolee'], tags: ['gender-agreement'] },
        { fr: 'Tu es ___ samedi ?', ans: 'libre', opts: ['libres', 'occupé pas'], en: 'Are you free on Saturday?', uses: ['u29.disponible2'], tags: ['tu-vous'] },
        { fr: 'Un ___ jour, peut-être.', ans: 'autre', opts: ['autres', 'même'], en: 'Another day, maybe.', uses: ['u29.autre2'] },
        { fr: 'On se voit à ___.', ans: 'midi', opts: ['minuit', 'hier'], en: 'We meet at noon.', uses: ['u29.rdv'], tags: ['time-telling'] },
        { fr: '___, à samedi !', ans: 'Super', opts: ['Désolé', 'Cordialement'], en: 'Great, see you on Saturday!', uses: ['u29.super'] }
      ],
      chooses: [
        { en: 'I accept with pleasure.', ans: "J'accepte avec plaisir.", opts: ['Je suis désolé, avec plaisir.', "J'accepte pas avec plaisir."], uses: ['u29.accepter'] },
        { en: 'I am sorry. (Léa)', ans: 'Je suis désolée.', opts: ['Je suis désolé.', 'Je suis désolés.'], uses: ['u29.desolee'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu es libre samedi ?' }], ans: "Oui. J'accepte avec plaisir.", opts: ['Je suis désolé, avec plaisir, je viens pas.', 'Cordialement, samedi.'], uses: ['u29.disponible2', 'u29.accepter'] },
        { ctx: [{ s: 'Marc', fr: 'Tu viens ?' }], ans: 'Je suis désolé, je ne peux pas. Un autre jour.', opts: ["J'accepte, je ne peux pas.", 'Super, je ne viens jamais.'], uses: ['u29.refuser', 'u29.autre2'] }
      ],
      sorts: [{
        q: 'Oui ou non ?', buckets: ['oui', 'non'], tags: ['conditionnel'],
        cards: [{ t: "j'accepte", b: 0 }, { t: 'avec plaisir', b: 0 }, { t: 'super, à samedi', b: 0 }, { t: 'je suis désolé', b: 1 }, { t: 'je ne peux pas', b: 1 }, { t: 'un autre jour', b: 1 }],
        uses: ['u29.accepter', 'u29.super', 'u29.refuser', 'u29.autre2']
      }],
      speak: ['Je voudrais t\'inviter.', "J'accepte avec plaisir."]
    },
    {
      id: 'u29.l5', kind: 'lesson', title: 'Avis', topic: 'Say what you think',
      items: ['u29.pense', 'u29.avis', 'u29.daccord', 'u29.pasdaccord', 'u29.trouve', 'u29.prefere', 'u29.moi2', 'u29.moinon'],
      sentences: [
        { fr: 'Je pense que ce film est bien.', en: 'I think that this film is good.', uses: ['u29.pense'], distract: ['avis', 'trouve'] },
        { fr: 'À mon avis, c\'est trop cher.', en: 'In my opinion, it is too expensive.', uses: ['u29.avis'], distract: ['pense', 'préfère'] },
        { fr: 'Je suis d\'accord.', en: 'I agree.', uses: ['u29.daccord'], distract: ['pas', 'moi non'] },
        { fr: 'Je préfère le thé.', en: 'I prefer tea.', uses: ['u29.prefere'], distract: ['pense', 'trouve'] }
      ],
      gaps: [
        { fr: 'Je ___ que ce film est bien.', ans: 'pense', opts: ['penses', 'penser'], en: 'I think that this film is good.', uses: ['u29.pense'] },
        { fr: 'À mon ___, c\'est trop cher.', ans: 'avis', opts: ['pense', 'accord'], en: 'In my opinion, it is too expensive.', uses: ['u29.avis'] },
        { fr: 'Je suis d\'___.', ans: 'accord', opts: ['avis', 'accord pas'], en: 'I agree.', uses: ['u29.daccord'] },
        { fr: 'Je ne suis pas d\'___.', ans: 'accord', opts: ['avis', 'moi'], en: 'I do not agree.', uses: ['u29.pasdaccord'], tags: ['neg-ne-pas'] },
        { fr: 'Je ___ ça joli.', ans: 'trouve', opts: ['trouves', 'trouver'], en: 'I find that pretty.', uses: ['u29.trouve'] },
        { fr: 'Je ___ le thé.', ans: 'préfère', opts: ['préfères', 'préférer'], en: 'I prefer tea.', uses: ['u29.prefere'] },
        { fr: 'Moi ___.', ans: 'aussi', opts: ['non', 'pas'], en: 'Me too.', uses: ['u29.moi2'] },
        { fr: 'Moi, ___.', ans: 'non', opts: ['aussi', 'oui'], en: 'Not me.', uses: ['u29.moinon'] }
      ],
      chooses: [
        { en: 'I agree.', ans: 'Je suis d\'accord.', opts: ['Je ne suis pas d\'accord.', 'À mon avis, non, sans phrase.'], uses: ['u29.daccord'] },
        { en: 'I do not agree.', ans: 'Je ne suis pas d\'accord.', opts: ['Je suis pas d\'accord.', 'Je ne suis d\'accord pas.'], uses: ['u29.pasdaccord'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Ce film est bien, non ?' }], ans: 'Je pense que oui. Je suis d\'accord.', opts: ['Je ne suis pas d\'accord, donc oui.', 'À mon avis, le train.'], uses: ['u29.pense', 'u29.daccord'] },
        { ctx: [{ s: 'Marc', fr: 'C\'est trop cher.' }], ans: 'Je ne suis pas d\'accord. Je trouve ça correct.', opts: ['Moi aussi, je ne suis pas d\'accord que c\'est cher, si.', 'Je préfère que non sans verbe.'], uses: ['u29.pasdaccord', 'u29.trouve'] }
      ],
      sorts: [{
        q: 'D\'accord ou pas ?', buckets: ['d\'accord', 'pas d\'accord'], tags: ['neg-ne-pas'],
        cards: [{ t: 'je suis d\'accord', b: 0 }, { t: 'moi aussi', b: 0 }, { t: 'je pense que oui', b: 0 }, { t: 'je ne suis pas d\'accord', b: 1 }, { t: 'moi, non', b: 1 }, { t: 'c\'est trop cher', b: 1 }],
        uses: ['u29.daccord', 'u29.moi2', 'u29.pense', 'u29.pasdaccord', 'u29.moinon', 'u29.avis']
      }],
      speak: ['Je pense que ce film est bien.', 'Je suis d\'accord.']
    },
    {
      id: 'u29.l6', kind: 'story', title: 'Plainte', topic: 'A polite complaint',
      items: ['u29.plainte', 'u29.froid2', 'u29.attendre', 'u29.desole2', 'u29.remplacer', 'u29.gentil'],
      sentences: [
        { fr: 'Je voudrais me plaindre.', en: 'I would like to complain.', uses: ['u29.plainte'], distract: ['plains', 'plaint'] },
        { fr: 'La soupe est froide.', en: 'The soup is cold.', uses: ['u29.froid2'], distract: ['chaud', 'froide pas'] },
        { fr: 'J\'attends depuis vingt minutes.', en: 'I have been waiting for twenty minutes.', uses: ['u29.attendre'], distract: ['pendant', 'il y a'] },
        { fr: 'Je vais la remplacer.', en: 'I am going to replace it.', uses: ['u29.remplacer'], distract: ['remplace', 'remplacé'] }
      ],
      gaps: [
        { fr: 'Je voudrais me ___.', ans: 'plaindre', opts: ['plains', 'plaint'], en: 'I would like to complain.', uses: ['u29.plainte'], tags: ['conditionnel'] },
        { fr: 'La soupe est ___.', ans: 'froide', opts: ['froid', 'froids'], en: 'The soup is cold.', uses: ['u29.froid2'], tags: ['gender-agreement'] },
        { fr: 'J\'attends ___ vingt minutes.', ans: 'depuis', opts: ['pendant', 'il y a'], en: 'I have been waiting for twenty minutes.', uses: ['u29.attendre'], tags: ['depuis'] },
        { fr: 'Nous sommes ___.', ans: 'désolés', opts: ['désolé', 'désolée'], en: 'We are sorry.', uses: ['u29.desole2'], tags: ['gender-agreement'] },
        { fr: 'Je vais la ___.', ans: 'remplacer', opts: ['remplace', 'remplacé'], en: 'I am going to replace it.', uses: ['u29.remplacer'], tags: ['futur-proche'] },
        { fr: 'C\'est très ___.', ans: 'gentil', opts: ['gentille', 'gentils'], en: 'That is very kind.', uses: ['u29.gentil'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Un problème ?' }], ans: 'La soupe est froide. Je voudrais me plaindre.', opts: ['Je suis d\'accord, la soupe est chaude.', 'Grosses bises, la soupe.'], uses: ['u29.froid2', 'u29.plainte'] },
        { ctx: [{ s: 'Serveuse', fr: 'Nous sommes désolés.' }], ans: 'Merci. C\'est très gentil.', opts: ['Je ne suis pas d\'accord que vous êtes désolés, sans merci.', 'Cordialement, la soupe.'], uses: ['u29.desole2', 'u29.gentil'] }
      ],
      story: {
        title: 'La soupe froide',
        lines: [
          { s: 'Ali', fr: 'Pardon. J\'attends depuis vingt minutes.', en: 'Sorry. I have been waiting for twenty minutes.' },
          { s: 'Serveur', fr: 'Oui ?', en: 'Yes?' },
          { s: 'Ali', fr: 'La soupe est froide. Je voudrais me plaindre.', en: 'The soup is cold. I would like to complain.' },
          { s: 'Serveur', fr: 'Nous sommes désolés. Je vais la remplacer.', en: 'We are sorry. I am going to replace it.' },
          { s: 'Ali', fr: 'Merci. C\'est très gentil.', en: 'Thank you. That is very kind.' },
          { s: 'Serveur', fr: 'Je vous en prie.', en: 'You are welcome.' }
        ],
        qs: [
          { q: 'Ali attend depuis combien de temps ?', ans: 'Vingt minutes.', opts: ['Deux minutes.', 'Il n\'attend pas.'], lines: [0] },
          { q: 'Quel est le problème ?', ans: 'La soupe est froide.', opts: ['La soupe est trop chaude.', 'Il n\'y a pas de café.'], lines: [2] },
          { q: 'Le serveur va faire quoi ?', ans: 'Il va remplacer la soupe.', opts: ['Il va partir.', 'Il va rire.'], lines: [3] }
        ]
      },
      speak: ['Je voudrais me plaindre.', 'La soupe est froide.']
    },
    { id: 'u29.d2', kind: 'drill', title: 'Sprint avis', domain: 'b29avis' },
    { id: 'u29.cp', kind: 'checkpoint', title: 'Boss messages' }
  ]
};

/* ============ UNIT 30 — Grande révision A2 (mid-course, not the band exam) ============ */
const U30 = 'u30';

I(U30, 'u30.parle', "J'ai parlé avec Léa hier.", 'I spoke with Léa yesterday.', { tags: ['passe-avoir'], introducedIn: 'u30.l1' });
I(U30, 'u30.pris', "Elle a pris le bus.", 'She took the bus.', { tags: ['passe-avoir'], why: 'With avoir, the participle does not agree: pris, not prise.', introducedIn: 'u30.l1' });
I(U30, 'u30.vu', "Nous avons vu un film.", 'We saw a film.', { tags: ['passe-avoir'], introducedIn: 'u30.l1' });
I(U30, 'u30.pasparle', "Je n'ai pas parlé.", 'I did not speak.', { tags: ['passe-avoir', 'neg-ne-pas'], introducedIn: 'u30.l1' });
I(U30, 'u30.alle', 'Elle est allée à Lyon.', 'She went to Lyon.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u30.l1' });
I(U30, 'u30.parti', 'Ils sont partis le matin.', 'They left in the morning.', { tags: ['passe-etre'], introducedIn: 'u30.l1' });
I(U30, 'u30.nees', 'Elles sont nées en mars.', 'They were born in March. (women)', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u30.l1' });
I(U30, 'u30.levee', "Elle s'est levée tard.", 'She got up late.', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u30.l1' });

I(U30, 'u30.etais', "Quand j'étais petit, j'habitais à Chiraz.", 'When I was little, I lived in Shiraz.', { tags: ['imparfait'], introducedIn: 'u30.l2' });
I(U30, 'u30.faisait', 'Il faisait beau, puis il a plu.', 'It was nice, then it rained.', { tags: ['imparfait', 'passe-avoir'], why: 'Imparfait for the background, passé composé for the event.', introducedIn: 'u30.l2' });
I(U30, 'u30.irai', "L'année prochaine, j'irai à Paris.", 'Next year, I will go to Paris.', { tags: ['futur-simple'], introducedIn: 'u30.l2' });
I(U30, 'u30.si', "Si j'ai le temps, je viendrai.", 'If I have time, I will come.', { tags: ['futur-simple'], why: 'After si, keep the present. The result is the futur simple.', introducedIn: 'u30.l2' });
I(U30, 'u30.serais2', 'Je serais libre demain.', 'I would be free tomorrow.', { tags: ['conditionnel'], introducedIn: 'u30.l2' });
I(U30, 'u30.vais3', 'Je vais réserver ce soir.', 'I am going to book this evening.', { tags: ['futur-proche'], introducedIn: 'u30.l2' });
I(U30, 'u30.lisais', 'Je lisais quand tu as appelé.', 'I was reading when you called.', { tags: ['imparfait', 'passe-avoir'], introducedIn: 'u30.l2' });
I(U30, 'u30.serai2', 'Je serai là à huit heures.', 'I will be there at eight.', { tags: ['futur-simple', 'time-telling'], introducedIn: 'u30.l2' });

I(U30, 'u30.leprends', 'Je le prends.', 'I take it. (masculine)', { tags: ['pron-cod'], introducedIn: 'u30.l3' });
I(U30, 'u30.laprends', 'Je la prends.', 'I take it. (feminine)', { tags: ['pron-cod'], introducedIn: 'u30.l3' });
I(U30, 'u30.lui2', 'Je lui parle.', 'I speak to her.', { tags: ['pron-cod'], introducedIn: 'u30.l3' });
I(U30, 'u30.leur2', 'Je leur écris.', 'I write to them.', { tags: ['pron-cod'], introducedIn: 'u30.l3' });
I(U30, 'u30.yvais', "J'y vais demain.", 'I am going there tomorrow.', { tags: ['pron-yen'], introducedIn: 'u30.l3' });
I(U30, 'u30.enveux', "J'en veux deux.", 'I want two of them.', { tags: ['pron-yen'], introducedIn: 'u30.l3' });
I(U30, 'u30.lai2', "Je l'ai pris ce matin.", 'I took it this morning.', { tags: ['pron-place', 'passe-avoir'], introducedIn: 'u30.l3' });
I(U30, 'u30.nele2', 'Ne le prends pas.', 'Do not take it.', { tags: ['pron-place', 'imperatif'], introducedIn: 'u30.l3' });

I(U30, 'u30.plusgrand', "C'est le plus grand.", 'It is the biggest.', { tags: ['superlatif'], introducedIn: 'u30.l4' });
I(U30, 'u30.moinschere', "C'est la moins chère.", 'It is the least expensive. (feminine)', { tags: ['superlatif', 'gender-agreement'], introducedIn: 'u30.l4' });
I(U30, 'u30.mieux3', 'Il parle mieux que moi.', 'He speaks better than I do.', { tags: ['comparatif'], introducedIn: 'u30.l4' });
I(U30, 'u30.depuis4', 'Je travaille ici depuis un an.', 'I have been working here for a year.', { tags: ['depuis'], introducedIn: 'u30.l4' });
I(U30, 'u30.pendant4', "J'ai habité là pendant six mois.", 'I lived there for six months.', { tags: ['depuis', 'passe-avoir'], introducedIn: 'u30.l4' });
I(U30, 'u30.ilya4', "J'ai commencé il y a un an.", 'I started a year ago.', { tags: ['depuis'], introducedIn: 'u30.l4' });
I(U30, 'u30.aussi', 'Ce café est aussi bon que l\'autre.', 'This coffee is as good as the other one.', { tags: ['comparatif'], introducedIn: 'u30.l4' });
I(U30, 'u30.meilleur3', "C'est le meilleur film.", 'It is the best film.', { tags: ['superlatif'], introducedIn: 'u30.l4' });

I(U30, 'u30.addition2', "L'addition, s'il vous plaît.", 'The bill, please.', { tags: ['tu-vous'], introducedIn: 'u30.l5' });
I(U30, 'u30.mal2', "J'ai mal à la tête.", 'My head hurts.', { tags: ['mal-a'], introducedIn: 'u30.l5' });
I(U30, 'u30.faut2', 'Il faut rester au lit.', 'You have to stay in bed.', { tags: ['il-faut'], introducedIn: 'u30.l5' });
I(U30, 'u30.tournez2', 'Tournez à gauche.', 'Turn left. (polite)', { tags: ['imperatif'], introducedIn: 'u30.l5' });
I(U30, 'u30.chambre2', 'Je voudrais une chambre.', 'I would like a room.', { tags: ['conditionnel'], introducedIn: 'u30.l5' });
I(U30, 'u30.donc2', 'Je suis malade, donc je reste.', 'I am ill, so I stay in.', { tags: ['connecteurs'], introducedIn: 'u30.l5' });
I(U30, 'u30.qui2', "C'est le médecin qui arrive.", 'It is the doctor who is arriving.', { tags: ['relatifs'], introducedIn: 'u30.l5' });
I(U30, 'u30.jamais3', 'Je ne fume jamais.', 'I never smoke.', { tags: ['neg-autres'], introducedIn: 'u30.l5' });

I(U30, 'u30.bilan', 'Hier, tout a bien fini.', 'Yesterday, everything ended well.', { tags: ['passe-avoir'], introducedIn: 'u30.l6' });
I(U30, 'u30.ami3', "L'ami que j'ai vu était content.", 'The friend that I saw was glad.', { tags: ['relatifs', 'imparfait'], introducedIn: 'u30.l6' });
I(U30, 'u30.retour', 'Nous sommes rentrés contents.', 'We came home glad.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u30.l6' });
I(U30, 'u30.demain3', 'Demain, je serai prêt.', 'Tomorrow, I will be ready.', { tags: ['futur-simple'], introducedIn: 'u30.l6' });
I(U30, 'u30.prete', 'Léa sera prête aussi.', 'Léa will be ready too.', { tags: ['futur-simple', 'gender-agreement'], introducedIn: 'u30.l6' });
I(U30, 'u30.merci3', 'Merci pour cette journée.', 'Thank you for this day.', { tags: ['tu-vous'], introducedIn: 'u30.l6' });

const unit30 = {
  id: 'u30', title: 'Grande révision A2', emoji: '🔁', topic: 'Mid-A2 review: past, future, pronouns, comparisons',
  can: 'Je peux réutiliser le passé, le futur, les pronoms, la comparaison et les situations du quotidien.',
  classRef: 'A2 · plan §15 · mi-parcours',
  guide: {
    notes: [
      'Passé composé: j\'ai parlé, elle a pris (no agreement with avoir). elle est allée, elle s\'est levée (agreement with être).',
      'Imparfait for the background, passé composé for the event. Futur simple: j\'irai. After si, present + futur.',
      'Pronouns before the verb: je le prends, je lui parle, j\'y vais, j\'en veux. Negative order: ne le prends pas.',
      'le plus / la moins. mieux with a verb, meilleur with a noun. depuis + present, pendant + passé, il y a = ago.',
      'This is the mid-A2 review. The A2 band exam comes at the end of unit 36. DELF A2 is cited only as the exam shape, with no paper copied.'
    ],
    edito: 'Édito A2 — révision (chapter reference only).'
  },
  nodes: [
    {
      id: 'u30.l1', kind: 'lesson', title: 'Passé', topic: 'avoir, être, agreement',
      conj: ['parler', 'aller', 'prendre'], conjTense: 'pc',
      items: ['u30.parle', 'u30.pris', 'u30.vu', 'u30.pasparle', 'u30.alle', 'u30.parti', 'u30.nees', 'u30.levee'],
      sentences: [
        { fr: "J'ai parlé avec Léa hier.", en: 'I spoke with Léa yesterday.', uses: ['u30.parle'], distract: ['parler', 'parlais'] },
        { fr: 'Elle a pris le bus.', en: 'She took the bus.', uses: ['u30.pris'], distract: ['prise', 'prendre'] },
        { fr: 'Elle est allée à Lyon.', en: 'She went to Lyon.', uses: ['u30.alle'], distract: ['allé', 'a allée'] },
        { fr: "Elle s'est levée tard.", en: 'She got up late.', uses: ['u30.levee'], distract: ['levé', 'a levée'] }
      ],
      gaps: [
        { fr: "J'ai ___ avec Léa hier.", ans: 'parlé', opts: ['parler', 'parlais'], en: 'I spoke with Léa yesterday.', uses: ['u30.parle'], tags: ['passe-avoir'] },
        { fr: 'Elle a ___ le bus.', ans: 'pris', opts: ['prise', 'prendre'], en: 'She took the bus.', uses: ['u30.pris'], tags: ['passe-avoir'] },
        { fr: 'Nous avons ___ un film.', ans: 'vu', opts: ['voir', 'vue'], en: 'We saw a film.', uses: ['u30.vu'], tags: ['passe-avoir'] },
        { fr: "Je n'ai ___ parlé.", ans: 'pas', opts: ['ne', 'plus de'], en: 'I did not speak.', uses: ['u30.pasparle'], tags: ['neg-ne-pas'] },
        { fr: 'Elle est ___ à Lyon.', ans: 'allée', opts: ['allé', 'allés'], en: 'She went to Lyon.', uses: ['u30.alle'], tags: ['passe-etre'] },
        { fr: 'Ils sont ___ le matin.', ans: 'partis', opts: ['parti', 'parties'], en: 'They left in the morning.', uses: ['u30.parti'], tags: ['passe-etre'] },
        { fr: 'Elles sont ___ en mars.', ans: 'nées', opts: ['né', 'nés'], en: 'They were born in March.', uses: ['u30.nees'], tags: ['gender-agreement'] },
        { fr: "Elle s'est ___ tard.", ans: 'levée', opts: ['levé', 'levés'], en: 'She got up late.', uses: ['u30.levee'], tags: ['passe-etre'] }
      ],
      chooses: [
        { en: 'She went to Lyon.', ans: 'Elle est allée à Lyon.', opts: ['Elle est allé à Lyon.', 'Elle a allée à Lyon.'], uses: ['u30.alle'], tags: ['passe-etre'] },
        { en: 'She took the bus.', ans: 'Elle a pris le bus.', opts: ['Elle a prise le bus.', 'Elle est pris le bus.'], uses: ['u30.pris'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as parlé avec Léa ?' }], ans: "Oui, j'ai parlé avec Léa hier.", opts: ['Oui, j\'ai parler hier.', 'Oui, je suis parlé.'], uses: ['u30.parle'] },
        { ctx: [{ s: 'Marc', fr: 'Léa est levée ?' }], ans: "Oui, mais elle s'est levée tard.", opts: ['Oui, elle s\'a levée tard.', 'Oui, elle est levé tard.'], uses: ['u30.levee'] }
      ],
      sorts: [{
        q: 'avoir ou être ?', buckets: ['avoir', 'être'], tags: ['passe-avoir'],
        cards: [{ t: "j'ai parlé", b: 0 }, { t: 'elle a pris', b: 0 }, { t: 'nous avons vu', b: 0 }, { t: 'elle est allée', b: 1 }, { t: 'ils sont partis', b: 1 }, { t: "elle s'est levée", b: 1 }],
        uses: ['u30.parle', 'u30.pris', 'u30.vu', 'u30.alle', 'u30.parti', 'u30.levee']
      }],
      speak: ["J'ai parlé avec Léa hier.", 'Elle est allée à Lyon.']
    },
    {
      id: 'u30.l2', kind: 'lesson', title: 'Temps', topic: 'Imparfait, futur, si, conditionnel',
      conj: ['être', 'vouloir'], conjTense: 'cond',
      items: ['u30.etais', 'u30.faisait', 'u30.irai', 'u30.si', 'u30.serais2', 'u30.vais3', 'u30.lisais', 'u30.serai2'],
      sentences: [
        { fr: "Quand j'étais petit, j'habitais à Chiraz.", en: 'When I was little, I lived in Shiraz.', uses: ['u30.etais'], distract: ['ai été', 'suis'] },
        { fr: 'Il faisait beau, puis il a plu.', en: 'It was nice, then it rained.', uses: ['u30.faisait'], distract: ['a fait', 'fait'] },
        { fr: "Si j'ai le temps, je viendrai.", en: 'If I have time, I will come.', uses: ['u30.si'], distract: ['aurai', 'avais'] },
        { fr: 'Je serai là à huit heures.', en: 'I will be there at eight.', uses: ['u30.serai2'], distract: ['serais', 'suis'] }
      ],
      gaps: [
        { fr: "Quand j'___ petit…", ans: 'étais', opts: ['ai été', 'suis'], en: 'When I was little…', uses: ['u30.etais'], tags: ['imparfait'] },
        { fr: 'Il ___ beau, puis il a plu.', ans: 'faisait', opts: ['a fait', 'fait'], en: 'It was nice, then it rained.', uses: ['u30.faisait'], tags: ['imparfait'] },
        { fr: "L'année prochaine, j'___ à Paris.", ans: 'irai', opts: ['vais', 'irais'], en: 'Next year, I will go to Paris.', uses: ['u30.irai'], tags: ['futur-simple'] },
        { fr: "Si j'___ le temps, je viendrai.", ans: 'ai', opts: ['aurai', 'avais'], en: 'If I have time, I will come.', uses: ['u30.si'], tags: ['futur-simple'] },
        { fr: 'Je ___ libre demain.', ans: 'serais', opts: ['serai', 'suis'], en: 'I would be free tomorrow.', uses: ['u30.serais2'], tags: ['conditionnel'] },
        { fr: 'Je ___ réserver ce soir.', ans: 'vais', opts: ['aller', 'irai'], en: 'I am going to book this evening.', uses: ['u30.vais3'], tags: ['futur-proche'] },
        { fr: 'Je ___ quand tu as appelé.', ans: 'lisais', opts: ['ai lu', 'lis'], en: 'I was reading when you called.', uses: ['u30.lisais'], tags: ['imparfait'] },
        { fr: 'Je ___ là à huit heures.', ans: 'serai', opts: ['serais', 'suis'], en: 'I will be there at eight.', uses: ['u30.serai2'], tags: ['futur-simple'] }
      ],
      chooses: [
        { en: 'If I have time, I will come.', ans: "Si j'ai le temps, je viendrai.", opts: ["Si j'aurai le temps, je viendrai.", "Si j'avais le temps, je viendrai."], uses: ['u30.si'], tags: ['futur-simple'] },
        { en: 'I would be free tomorrow.', ans: 'Je serais libre demain.', opts: ['Je serai libre demain, c\'est déjà sûr.', 'Je suis libre demain au passé.'], uses: ['u30.serais2'], tags: ['conditionnel'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu viens si tu as le temps ?' }], ans: "Oui. Si j'ai le temps, je viendrai.", opts: ['Oui. Si j\'aurai le temps, je viens.', 'Oui. Je venais hier.'], uses: ['u30.si'] },
        { ctx: [{ s: 'Marc', fr: 'Tu es libre demain ?' }], ans: 'Je serais libre demain.', opts: ['Je serai libre hier.', 'J\'étais libre demain.'], uses: ['u30.serais2'] }
      ],
      sorts: [{
        q: 'Quel temps ?', buckets: ['imparfait', 'futur', 'conditionnel'], tags: ['imparfait'],
        cards: [{ t: "j'étais", b: 0 }, { t: 'il faisait', b: 0 }, { t: 'je lisais', b: 0 }, { t: "j'irai", b: 1 }, { t: 'je serai', b: 1 }, { t: 'je serais', b: 2 }],
        uses: ['u30.etais', 'u30.faisait', 'u30.lisais', 'u30.irai', 'u30.serai2', 'u30.serais2']
      }],
      speak: ["Si j'ai le temps, je viendrai.", 'Je serai là à huit heures.']
    },
    { id: 'u30.d1', kind: 'drill', title: 'Sprint passé', domain: 'b30pc' },
    {
      id: 'u30.l3', kind: 'lesson', title: 'Pronoms', topic: 'le, lui, y, en, place',
      items: ['u30.leprends', 'u30.laprends', 'u30.lui2', 'u30.leur2', 'u30.yvais', 'u30.enveux', 'u30.lai2', 'u30.nele2'],
      sentences: [
        { fr: 'Je le prends.', en: 'I take it. (masculine)', uses: ['u30.leprends'], distract: ['la', 'lui'] },
        { fr: 'Je lui parle.', en: 'I speak to her.', uses: ['u30.lui2'], distract: ['le', 'leur'] },
        { fr: "J'y vais demain.", en: 'I am going there tomorrow.', uses: ['u30.yvais'], distract: ['en', 'lui'] },
        { fr: 'Ne le prends pas.', en: 'Do not take it.', uses: ['u30.nele2'], distract: ['prends-le pas', 'ne prends le'] }
      ],
      gaps: [
        { fr: 'Je ___ prends. (le cadeau)', ans: 'le', opts: ['la', 'lui'], en: 'I take the present.', uses: ['u30.leprends'], tags: ['pron-cod'] },
        { fr: 'Je ___ prends. (la fleur)', ans: 'la', opts: ['le', 'lui'], en: 'I take the flower.', uses: ['u30.laprends'], tags: ['pron-cod'] },
        { fr: 'Je ___ parle. (à Léa)', ans: 'lui', opts: ['la', 'leur'], en: 'I speak to Léa.', uses: ['u30.lui2'], tags: ['pron-cod'] },
        { fr: 'Je ___ écris. (à mes amis)', ans: 'leur', opts: ['lui', 'les'], en: 'I write to my friends.', uses: ['u30.leur2'], tags: ['pron-cod'] },
        { fr: "J'___ vais demain.", ans: 'y', opts: ['en', 'lui'], en: 'I am going there tomorrow.', uses: ['u30.yvais'], tags: ['pron-yen'] },
        { fr: "J'___ veux deux.", ans: 'en', opts: ['y', 'le'], en: 'I want two of them.', uses: ['u30.enveux'], tags: ['pron-yen'] },
        { fr: "Je ___ ai pris ce matin.", ans: "l'", opts: ['lui', 'y'], en: 'I took it this morning.', uses: ['u30.lai2'], tags: ['pron-place'] },
        { fr: 'Ne ___ prends pas.', ans: 'le', opts: ['lui', 'en'], en: 'Do not take it.', uses: ['u30.nele2'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'Do not take it.', ans: 'Ne le prends pas.', opts: ['Ne prends-le pas.', 'Prends-le pas.'], uses: ['u30.nele2'], tags: ['pron-place'] },
        { en: 'I am going there tomorrow.', ans: "J'y vais demain.", opts: ["J'en vais demain.", 'Je vais y demain.'], uses: ['u30.yvais'], tags: ['pron-yen'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu prends la fleur ?' }], ans: 'Oui, je la prends.', opts: ['Oui, je le prends, la fleur.', 'Oui, je lui prends.'], uses: ['u30.laprends'] },
        { ctx: [{ s: 'Marc', fr: 'Tu vas à Lyon ?' }], ans: "Oui, j'y vais demain.", opts: ['Oui, j\'en vais demain.', 'Oui, je lui vais.'], uses: ['u30.yvais'] }
      ],
      sorts: [{
        q: 'Quel pronom ?', buckets: ['le / la', 'lui / leur', 'y / en'], tags: ['pron-cod'],
        cards: [{ t: 'je le prends', b: 0 }, { t: 'je la prends', b: 0 }, { t: 'je lui parle', b: 1 }, { t: 'je leur écris', b: 1 }, { t: "j'y vais", b: 2 }, { t: "j'en veux", b: 2 }],
        uses: ['u30.leprends', 'u30.laprends', 'u30.lui2', 'u30.leur2', 'u30.yvais', 'u30.enveux']
      }],
      speak: ['Je le prends.', "J'y vais demain."]
    },
    {
      id: 'u30.l4', kind: 'lesson', title: 'Comparer', topic: 'Superlative, comparison, depuis',
      items: ['u30.plusgrand', 'u30.moinschere', 'u30.mieux3', 'u30.depuis4', 'u30.pendant4', 'u30.ilya4', 'u30.aussi', 'u30.meilleur3'],
      sentences: [
        { fr: "C'est le plus grand.", en: 'It is the biggest.', uses: ['u30.plusgrand'], distract: ['la', 'plus grand que'] },
        { fr: "C'est la moins chère.", en: 'It is the least expensive.', uses: ['u30.moinschere'], distract: ['cher', 'le'] },
        { fr: 'Il parle mieux que moi.', en: 'He speaks better than I do.', uses: ['u30.mieux3'], distract: ['meilleur', 'bon'] },
        { fr: "J'ai commencé il y a un an.", en: 'I started a year ago.', uses: ['u30.ilya4'], distract: ['depuis', 'pendant'] }
      ],
      gaps: [
        { fr: "C'est ___ plus grand.", ans: 'le', opts: ['la', 'les'], en: 'It is the biggest. (masculine)', uses: ['u30.plusgrand'], tags: ['superlatif'] },
        { fr: "C'est la moins ___.", ans: 'chère', opts: ['cher', 'chers'], en: 'It is the least expensive.', uses: ['u30.moinschere'], tags: ['gender-agreement'] },
        { fr: 'Il parle ___ que moi.', ans: 'mieux', opts: ['meilleur', 'bon'], en: 'He speaks better than I do.', uses: ['u30.mieux3'], tags: ['comparatif'] },
        { fr: 'Je travaille ici ___ un an.', ans: 'depuis', opts: ['pendant', 'il y a'], en: 'I have been working here for a year.', uses: ['u30.depuis4'], tags: ['depuis'] },
        { fr: "J'ai habité là ___ six mois.", ans: 'pendant', opts: ['depuis', 'il y a'], en: 'I lived there for six months.', uses: ['u30.pendant4'], tags: ['passe-avoir'] },
        { fr: "J'ai commencé ___ un an.", ans: 'il y a', opts: ['depuis', 'pendant'], en: 'I started a year ago.', uses: ['u30.ilya4'], tags: ['depuis'] },
        { fr: 'Ce café est ___ bon que l\'autre.', ans: 'aussi', opts: ['plus de', 'mieux'], en: 'This coffee is as good as the other one.', uses: ['u30.aussi'], tags: ['comparatif'] },
        { fr: "C'est le ___ film.", ans: 'meilleur', opts: ['mieux', 'pire'], en: 'It is the best film.', uses: ['u30.meilleur3'], tags: ['superlatif'] }
      ],
      chooses: [
        { en: 'It is the least expensive. (feminine)', ans: "C'est la moins chère.", opts: ["C'est la moins cher.", "C'est le moins chère."], uses: ['u30.moinschere'], tags: ['superlatif'] },
        { en: 'I started a year ago.', ans: "J'ai commencé il y a un an.", opts: ["J'ai commencé depuis un an.", 'Je commence il y a un an.'], uses: ['u30.ilya4'], tags: ['depuis'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Quel film ?' }], ans: "C'est le meilleur film.", opts: ['C\'est le mieux film.', 'C\'est le plus meilleur film.'], uses: ['u30.meilleur3'] },
        { ctx: [{ s: 'Marc', fr: 'Depuis quand tu travailles ici ?' }], ans: 'Depuis un an.', opts: ['Pendant un an, et je travaille encore.', 'Il y a un an, je travaille encore, sans depuis.'], uses: ['u30.depuis4'] }
      ],
      sorts: [{
        q: 'depuis, pendant ou il y a ?', buckets: ['depuis', 'pendant', 'il y a'], tags: ['depuis'],
        cards: [{ t: 'je travaille… un an', b: 0 }, { t: 'depuis un an', b: 0 }, { t: "j'ai habité… six mois", b: 1 }, { t: 'pendant six mois', b: 1 }, { t: "j'ai commencé… un an", b: 2 }, { t: 'il y a un an', b: 2 }],
        uses: ['u30.depuis4', 'u30.pendant4', 'u30.ilya4']
      }],
      speak: ["C'est la moins chère.", 'Je travaille ici depuis un an.']
    },
    {
      id: 'u30.l5', kind: 'lesson', title: 'Situations', topic: 'Restaurant, doctor, directions',
      items: ['u30.addition2', 'u30.mal2', 'u30.faut2', 'u30.tournez2', 'u30.chambre2', 'u30.donc2', 'u30.qui2', 'u30.jamais3'],
      sentences: [
        { fr: "L'addition, s'il vous plaît.", en: 'The bill, please.', uses: ['u30.addition2'], distract: ['carte', 'menu'] },
        { fr: "J'ai mal à la tête.", en: 'My head hurts.', uses: ['u30.mal2'], distract: ['au', 'de la'] },
        { fr: 'Il faut rester au lit.', en: 'You have to stay in bed.', uses: ['u30.faut2'], distract: ['de rester', 'resté'] },
        { fr: 'Je ne fume jamais.', en: 'I never smoke.', uses: ['u30.jamais3'], distract: ['pas fume', 'rien'] }
      ],
      gaps: [
        { fr: "L'___, s'il vous plaît.", ans: 'addition', opts: ['entrée', 'hôtel'], en: 'The bill, please.', uses: ['u30.addition2'], tags: ['tu-vous'] },
        { fr: "J'ai mal ___ la tête.", ans: 'à', opts: ['au', 'de'], en: 'My head hurts.', uses: ['u30.mal2'], tags: ['mal-a'] },
        { fr: 'Il faut ___ au lit.', ans: 'rester', opts: ['de rester', 'resté'], en: 'You have to stay in bed.', uses: ['u30.faut2'], tags: ['il-faut'] },
        { fr: '___ à gauche.', ans: 'Tournez', opts: ['Tournes', 'Tu tournez'], en: 'Turn left. (polite)', uses: ['u30.tournez2'], tags: ['imperatif'] },
        { fr: 'Je voudrais une ___.', ans: 'chambre', opts: ['chambres', 'lit'], en: 'I would like a room.', uses: ['u30.chambre2'], tags: ['conditionnel'] },
        { fr: 'Je suis malade, ___ je reste.', ans: 'donc', opts: ['parce que', 'qui'], en: 'I am ill, so I stay in.', uses: ['u30.donc2'], tags: ['connecteurs'] },
        { fr: "C'est le médecin ___ arrive.", ans: 'qui', opts: ['que', 'où'], en: 'It is the doctor who is arriving.', uses: ['u30.qui2'], tags: ['relatifs'] },
        { fr: 'Je ne fume ___.', ans: 'jamais', opts: ['rien', 'personne'], en: 'I never smoke.', uses: ['u30.jamais3'], tags: ['neg-autres'] }
      ],
      chooses: [
        { en: 'You have to stay in bed.', ans: 'Il faut rester au lit.', opts: ['Il faut de rester au lit.', 'Il faut resté au lit.'], uses: ['u30.faut2'], tags: ['il-faut'] },
        { en: 'My head hurts.', ans: "J'ai mal à la tête.", opts: ["J'ai mal au tête.", "J'ai mal de la tête."], uses: ['u30.mal2'], tags: ['mal-a'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Vous avez fini ?' }], ans: "Oui. L'addition, s'il vous plaît.", opts: ['Oui. Tournez à gauche.', 'Oui. Il faut rester au lit.'], uses: ['u30.addition2'] },
        { ctx: [{ s: 'Léa', fr: 'Tu es malade ?' }], ans: "Oui. J'ai mal à la tête, donc je reste.", opts: ['Oui. Je ne fume jamais la tête.', 'Oui. Le médecin que arrive.'], uses: ['u30.mal2', 'u30.donc2'] }
      ],
      sorts: [{
        q: 'Où est-on ?', buckets: ['restaurant', 'médecin', 'rue'], tags: ['tu-vous'],
        cards: [{ t: "l'addition", b: 0 }, { t: 'une chambre', b: 0 }, { t: "j'ai mal à la tête", b: 1 }, { t: 'il faut rester', b: 1 }, { t: 'tournez à gauche', b: 2 }, { t: 'le médecin qui arrive', b: 2 }],
        uses: ['u30.addition2', 'u30.chambre2', 'u30.mal2', 'u30.faut2', 'u30.tournez2', 'u30.qui2']
      }],
      speak: ["L'addition, s'il vous plaît.", "J'ai mal à la tête."]
    },
    {
      id: 'u30.l6', kind: 'story', title: 'Bilan', topic: 'A day that ended well',
      items: ['u30.bilan', 'u30.ami3', 'u30.retour', 'u30.demain3', 'u30.prete', 'u30.merci3'],
      sentences: [
        { fr: 'Hier, tout a bien fini.', en: 'Yesterday, everything ended well.', uses: ['u30.bilan'], distract: ['finir', 'finissait'] },
        { fr: "L'ami que j'ai vu était content.", en: 'The friend that I saw was glad.', uses: ['u30.ami3'], distract: ['qui', 'est'] },
        { fr: 'Nous sommes rentrés contents.', en: 'We came home glad.', uses: ['u30.retour'], distract: ['content', 'rentrées'] },
        { fr: 'Léa sera prête aussi.', en: 'Léa will be ready too.', uses: ['u30.prete'], distract: ['prêt', 'serait'] }
      ],
      gaps: [
        { fr: 'Hier, tout a bien ___.', ans: 'fini', opts: ['finir', 'finie'], en: 'Yesterday, everything ended well.', uses: ['u30.bilan'], tags: ['passe-avoir'] },
        { fr: "L'ami ___ j'ai vu était content.", ans: 'que', opts: ['qui', 'où'], en: 'The friend that I saw was glad.', uses: ['u30.ami3'], tags: ['relatifs'] },
        { fr: 'Nous sommes rentrés ___.', ans: 'contents', opts: ['content', 'contentes'], en: 'We came home glad.', uses: ['u30.retour'], tags: ['gender-agreement'] },
        { fr: 'Demain, je ___ prêt.', ans: 'serai', opts: ['serais', 'suis'], en: 'Tomorrow, I will be ready.', uses: ['u30.demain3'], tags: ['futur-simple'] },
        { fr: 'Léa sera ___ aussi.', ans: 'prête', opts: ['prêt', 'prêts'], en: 'Léa will be ready too.', uses: ['u30.prete'], tags: ['gender-agreement'] },
        { fr: 'Merci ___ cette journée.', ans: 'pour', opts: ['de', 'à'], en: 'Thank you for this day.', uses: ['u30.merci3'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Alors, cette journée ?' }], ans: 'Hier, tout a bien fini. Nous sommes rentrés contents.', opts: ['Demain, tout a fini.', 'Léa était prête hier au futur.'], uses: ['u30.bilan', 'u30.retour'] },
        { ctx: [{ s: 'Marc', fr: 'Et demain ?' }], ans: 'Je serai prêt. Léa sera prête aussi.', opts: ['Je serais prêt hier.', 'Léa sera prêt aussi.'], uses: ['u30.demain3', 'u30.prete'] }
      ],
      story: {
        title: 'Une bonne journée',
        lines: [
          { s: 'Ali', fr: 'Hier, tout a bien fini.', en: 'Yesterday, everything ended well.' },
          { s: 'Sara', fr: "L'ami que j'ai vu était content.", en: 'The friend that I saw was glad.' },
          { s: 'Marc', fr: 'Nous sommes rentrés contents.', en: 'We came home glad.' },
          { s: 'Léa', fr: 'Merci pour cette journée.', en: 'Thank you for this day.' },
          { s: 'Ali', fr: 'Demain, je serai prêt.', en: 'Tomorrow, I will be ready.' },
          { s: 'Léa', fr: 'Et moi, je serai prête aussi.', en: 'And I will be ready too.' }
        ],
        qs: [
          { q: 'La journée a bien fini ?', ans: 'Oui.', opts: ['Non.', 'Ils ont raté le train.'], lines: [0] },
          { q: "L'ami était comment ?", ans: 'Content.', opts: ['Malade.', 'En retard.'], lines: [1] },
          { q: 'Léa sera prête ?', ans: 'Oui, demain.', opts: ['Non.', 'Elle était prête hier seulement.'], lines: [5] }
        ]
      },
      speak: ['Hier, tout a bien fini.', 'Demain, je serai prêt.']
    },
    { id: 'u30.d2', kind: 'drill', title: 'Sprint temps', domain: 'b30temps' },
    { id: 'u30.cp', kind: 'checkpoint', title: 'Boss mi-A2' }
  ]
};

/* ============ UNIT 31 — Pronoms avancés et services ============ */
const U31 = 'u31';

I(U31, 'u31.poste', 'la poste', 'the post office', N('f', { pic: '📮', tags: ['gender-agreement'], introducedIn: 'u31.l1' }));
I(U31, 'u31.colis', 'le colis', 'the parcel', N('m', { pic: '📦', tags: ['gender-agreement'], introducedIn: 'u31.l1' }));
I(U31, 'u31.timbre', 'le timbre', 'the stamp', N('m', { pic: '🏷️', tags: ['gender-agreement'], introducedIn: 'u31.l1' }));
I(U31, 'u31.lettre2', 'une lettre', 'a letter', N('f', { pic: '✉️', tags: ['gender-agreement'], introducedIn: 'u31.l1' }));
I(U31, 'u31.guichet', 'le guichet', 'the counter window', N('m', { pic: '🪟', tags: ['gender-agreement'], introducedIn: 'u31.l1' }));
I(U31, 'u31.envoyer2', "J'envoie un colis.", 'I send a parcel.', { tags: ['pron-double'], introducedIn: 'u31.l1' });
I(U31, 'u31.lourd', 'Ce colis est lourd.', 'This parcel is heavy.', { tags: ['gender-agreement'], introducedIn: 'u31.l1' });
I(U31, 'u31.recommandé', 'en recommandé', 'by registered post', { kind: 'word', tags: ['pron-double'], introducedIn: 'u31.l1' });

I(U31, 'u31.banque', 'la banque', 'the bank', N('f', { pic: '🏦', tags: ['gender-agreement'], introducedIn: 'u31.l2' }));
I(U31, 'u31.compte', 'le compte', 'the bank account', N('m', { pic: '💳', tags: ['gender-agreement'], introducedIn: 'u31.l2' }));
I(U31, 'u31.retirer', 'Je retire de l\'argent.', 'I withdraw some money.', { tags: ['partitive'], introducedIn: 'u31.l2' });
I(U31, 'u31.deposer', 'Je dépose un chèque.', 'I deposit a cheque.', { tags: ['pron-double'], introducedIn: 'u31.l2' });
I(U31, 'u31.cheque', 'un chèque', 'a cheque', N('m', { pic: '🧾', tags: ['gender-agreement'], introducedIn: 'u31.l2' }));
I(U31, 'u31.formulaire', 'le formulaire', 'the form', N('m', { pic: '📝', tags: ['gender-agreement'], introducedIn: 'u31.l2' }));
I(U31, 'u31.signer2', 'Je signe ici.', 'I sign here.', { tags: ['pron-double'], introducedIn: 'u31.l2' });
I(U31, 'u31.carte2', 'Ma carte ne marche pas.', 'My card does not work.', { tags: ['neg-ne-pas', 'poss-gender'], introducedIn: 'u31.l2' });

I(U31, 'u31.lelui', 'Je le lui donne.', 'I give it to her.', { tags: ['pron-double'], why: 'le (the thing) comes before lui (the person): je le lui donne.', introducedIn: 'u31.l3' });
I(U31, 'u31.lalui', 'Je la lui donne.', 'I give it to her. (feminine thing)', { tags: ['pron-double'], introducedIn: 'u31.l3' });
I(U31, 'u31.donnemoi', 'Donne-le-moi.', 'Give it to me.', { tags: ['pron-double', 'imperatif'], why: 'In a positive order, the pronouns follow the verb: donne-le-moi.', introducedIn: 'u31.l3' });
I(U31, 'u31.donnezmoi', 'Donnez-la-moi.', 'Give it to me. (polite, feminine)', { tags: ['pron-double', 'imperatif', 'tu-vous'], introducedIn: 'u31.l3' });
I(U31, 'u31.nemele', 'Ne me le donne pas.', 'Do not give it to me.', { tags: ['pron-double', 'imperatif'], why: 'In a negative order, the pronouns come before the verb: ne me le donne pas.', introducedIn: 'u31.l3' });
I(U31, 'u31.nelui', 'Ne le lui donne pas.', 'Do not give it to her.', { tags: ['pron-double'], introducedIn: 'u31.l3' });
I(U31, 'u31.nousles', 'Tu nous les donnes.', 'You give them to us.', { tags: ['pron-double'], introducedIn: 'u31.l3' });
I(U31, 'u31.passez', 'Passez-les-moi.', 'Hand them to me. (polite)', { tags: ['pron-double', 'imperatif'], introducedIn: 'u31.l3' });

I(U31, 'u31.aidonne', "Je le lui ai donné.", 'I gave it to her.', { tags: ['pron-double', 'passe-avoir'], why: 'In the passé composé the pronouns stay before avoir: je le lui ai donné.', introducedIn: 'u31.l4' });
I(U31, 'u31.mela', "Elle me l'a envoyé.", 'She sent it to me.', { tags: ['pron-double', 'passe-avoir'], introducedIn: 'u31.l4' });
I(U31, 'u31.nelepas', "Je ne le lui ai pas dit.", 'I did not tell her it.', { tags: ['pron-double', 'neg-ne-pas'], introducedIn: 'u31.l4' });
I(U31, 'u31.trompe', "Je me suis trompé de guichet.", 'I went to the wrong window. (man)', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u31.l4' });
I(U31, 'u31.trompee', "Elle s'est trompée de compte.", 'She used the wrong account.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u31.l4' });
I(U31, 'u31.leve2', "Je me suis levé tôt.", 'I got up early. (man)', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u31.l4' });
I(U31, 'u31.levee2', "Elle s'est levée tôt.", 'She got up early.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u31.l4' });
I(U31, 'u31.donne2', 'Nous leur avons donné le colis.', 'We gave them the parcel.', { tags: ['pron-double', 'passe-avoir'], introducedIn: 'u31.l4' });

I(U31, 'u31.combien2', 'Ça coûte combien ?', 'How much does it cost?', { tags: ['num-phone-price', 'question-forms'], introducedIn: 'u31.l5' });
I(U31, 'u31.euros2', 'Ça fait douze euros.', 'That is twelve euros.', { tags: ['num-phone-price'], introducedIn: 'u31.l5' });
I(U31, 'u31.piece', "Une pièce d'identité.", 'An identity document.', { tags: ['gender-agreement'], introducedIn: 'u31.l5' });
I(U31, 'u31.voila3', 'Voilà le formulaire.', 'Here is the form.', { tags: ['accents-cedilla'], introducedIn: 'u31.l5' });
I(U31, 'u31.attendez', 'Veuillez patienter.', 'Please wait.', { tags: ['tu-vous', 'imperatif'], introducedIn: 'u31.l5' });
I(U31, 'u31.recu', 'Voici votre reçu.', 'Here is your receipt.', { tags: ['tu-vous'], introducedIn: 'u31.l5' });
I(U31, 'u31.merci4', 'Merci, bonne journée.', 'Thank you, have a good day.', { tags: ['tu-vous'], introducedIn: 'u31.l5' });
I(U31, 'u31.erreur', "Il y a une erreur.", 'There is a mistake.', { tags: ['il-y-a'], introducedIn: 'u31.l5' });

I(U31, 'u31.pourali', 'Le colis est pour Ali.', 'The parcel is for Ali.', { tags: ['pron-double'], introducedIn: 'u31.l6' });
I(U31, 'u31.lelui2', 'Sara le lui donne.', 'Sara gives it to him.', { tags: ['pron-double'], introducedIn: 'u31.l6' });
I(U31, 'u31.ouvert3', "Il l'a ouvert.", 'He opened it.', { tags: ['pron-place', 'passe-avoir'], introducedIn: 'u31.l6' });
I(U31, 'u31.contenu', 'Le contenu est intact.', 'The contents are undamaged.', { tags: ['gender-agreement'], introducedIn: 'u31.l6' });
I(U31, 'u31.content2', 'Ali est content.', 'Ali is glad.', { tags: ['gender-agreement'], introducedIn: 'u31.l6' });
I(U31, 'u31.merci5', 'Il la remercie.', 'He thanks her.', { tags: ['pron-cod'], introducedIn: 'u31.l6' });

const unit31 = {
  id: 'u31', title: 'Les pronoms avancés et la vie quotidienne', emoji: '📮', topic: 'Double pronouns, the post office and the bank',
  can: 'Je peux envoyer un colis, aller à la banque, et dire je le lui donne.',
  classRef: 'A2 · curriculum map',
  guide: {
    notes: [
      'At the post office: le colis, le timbre, une lettre, le guichet, en recommandé.',
      'At the bank: le compte, retirer, déposer un chèque, le formulaire, signer.',
      'Two pronouns: je le lui donne (thing before person). Positive order: donne-le-moi. Negative order: ne me le donne pas.',
      'In the passé composé they stay before avoir: je le lui ai donné. Pronominal past: je me suis trompé, elle s\'est trompée.'
    ],
    edito: 'Édito A2 — services (chapter reference only).'
  },
  nodes: [
    {
      id: 'u31.l1', kind: 'lesson', title: 'Poste', topic: 'Send a parcel',
      items: ['u31.poste', 'u31.colis', 'u31.timbre', 'u31.lettre2', 'u31.guichet', 'u31.envoyer2', 'u31.lourd', 'u31.recommandé'],
      sentences: [
        { fr: "Je vais à la poste.", en: 'I am going to the post office.', uses: ['u31.poste'], distract: ['banque', 'guichet'] },
        { fr: "J'envoie un colis.", en: 'I send a parcel.', uses: ['u31.envoyer2', 'u31.colis'], distract: ['lettre', 'timbre'] },
        { fr: 'Ce colis est lourd.', en: 'This parcel is heavy.', uses: ['u31.lourd'], distract: ['lourde', 'léger'] },
        { fr: 'Je l\'envoie en recommandé.', en: 'I send it by registered post.', uses: ['u31.recommandé'], distract: ['normal', 'timbre'] }
      ],
      gaps: [
        { fr: 'Je vais à la ___.', ans: 'poste', opts: ['banque', 'colis'], en: 'I am going to the post office.', uses: ['u31.poste'] },
        { fr: "J'envoie un ___.", ans: 'colis', opts: ['timbre', 'compte'], en: 'I send a parcel.', uses: ['u31.colis', 'u31.envoyer2'] },
        { fr: 'Je colle un ___.', ans: 'timbre', opts: ['colis', 'chèque'], en: 'I stick on a stamp.', uses: ['u31.timbre'] },
        { fr: "J'écris une ___.", ans: 'lettre', opts: ['colis', 'compte'], en: 'I write a letter.', uses: ['u31.lettre2'], tags: ['gender-agreement'] },
        { fr: 'Le ___ est au fond.', ans: 'guichet', opts: ['timbre', 'chèque'], en: 'The counter is at the back.', uses: ['u31.guichet'] },
        { fr: "J'___ un colis.", ans: 'envoie', opts: ['envoies', 'envoyé'], en: 'I send a parcel.', uses: ['u31.envoyer2'] },
        { fr: 'Ce colis est ___.', ans: 'lourd', opts: ['lourde', 'légère'], en: 'This parcel is heavy.', uses: ['u31.lourd'], tags: ['gender-agreement'] },
        { fr: 'Je l\'envoie en ___.', ans: 'recommandé', opts: ['recommandée', 'lent'], en: 'I send it by registered post.', uses: ['u31.recommandé'] }
      ],
      chooses: [
        { en: 'This parcel is heavy.', ans: 'Ce colis est lourd.', opts: ['Ce colis est lourde.', 'Cette colis est lourd.'], uses: ['u31.colis', 'u31.lourd'], tags: ['gender-agreement'] },
        { en: 'I send a parcel.', ans: "J'envoie un colis.", opts: ["J'envoie une colis.", 'Je envoie un timbre lourd.'], uses: ['u31.envoyer2'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Vous envoyez quoi ?' }], ans: "J'envoie un colis en recommandé.", opts: ['Je dépose un chèque.', 'Je retire la poste.'], uses: ['u31.envoyer2', 'u31.recommandé'] },
        { ctx: [{ s: 'Sara', fr: 'C\'est lourd ?' }], ans: 'Oui, ce colis est lourd.', opts: ['Oui, cette colis est lourde.', 'Non, le timbre est une banque.'], uses: ['u31.lourd'] }
      ],
      sorts: [{
        q: 'Objet ou lieu ?', buckets: ['objet', 'lieu'], tags: ['gender-agreement'],
        cards: [{ t: 'le colis', b: 0 }, { t: 'le timbre', b: 0 }, { t: 'une lettre', b: 0 }, { t: 'la poste', b: 1 }, { t: 'le guichet', b: 1 }, { t: 'en recommandé', b: 0 }],
        uses: ['u31.colis', 'u31.timbre', 'u31.lettre2', 'u31.poste', 'u31.guichet', 'u31.recommandé']
      }],
      speak: ["J'envoie un colis.", 'Ce colis est lourd.']
    },
    {
      id: 'u31.l2', kind: 'lesson', title: 'Banque', topic: 'Withdraw and deposit',
      items: ['u31.banque', 'u31.compte', 'u31.retirer', 'u31.deposer', 'u31.cheque', 'u31.formulaire', 'u31.signer2', 'u31.carte2'],
      sentences: [
        { fr: 'Je vais à la banque.', en: 'I am going to the bank.', uses: ['u31.banque'], distract: ['poste', 'compte'] },
        { fr: 'Je retire de l\'argent.', en: 'I withdraw some money.', uses: ['u31.retirer'], distract: ['dépose', 'signe'] },
        { fr: 'Je dépose un chèque.', en: 'I deposit a cheque.', uses: ['u31.deposer', 'u31.cheque'], distract: ['retire', 'colis'] },
        { fr: 'Ma carte ne marche pas.', en: 'My card does not work.', uses: ['u31.carte2'], distract: ['mon', 'marche'] }
      ],
      gaps: [
        { fr: 'Je vais à la ___.', ans: 'banque', opts: ['poste', 'carte'], en: 'I am going to the bank.', uses: ['u31.banque'] },
        { fr: 'Le ___ est à mon nom.', ans: 'compte', opts: ['colis', 'timbre'], en: 'The account is in my name.', uses: ['u31.compte'] },
        { fr: 'Je ___ de l\'argent.', ans: 'retire', opts: ['retires', 'retirer'], en: 'I withdraw some money.', uses: ['u31.retirer'], tags: ['partitive'] },
        { fr: 'Je ___ un chèque.', ans: 'dépose', opts: ['déposes', 'déposer'], en: 'I deposit a cheque.', uses: ['u31.deposer'] },
        { fr: 'Un ___ de cinquante euros.', ans: 'chèque', opts: ['compte', 'timbre'], en: 'A cheque for fifty euros.', uses: ['u31.cheque'], tags: ['num-phone-price'] },
        { fr: 'Je remplis le ___.', ans: 'formulaire', opts: ['guichet', 'colis'], en: 'I fill in the form.', uses: ['u31.formulaire'] },
        { fr: 'Je ___ ici.', ans: 'signe', opts: ['signes', 'signer'], en: 'I sign here.', uses: ['u31.signer2'] },
        { fr: '___ carte ne marche pas.', ans: 'Ma', opts: ['Mon', 'Mes'], en: 'My card does not work.', uses: ['u31.carte2'], tags: ['poss-gender'] }
      ],
      chooses: [
        { en: 'My card does not work.', ans: 'Ma carte ne marche pas.', opts: ['Mon carte ne marche pas.', 'Ma carte ne marche pas de.'], uses: ['u31.carte2'], tags: ['poss-gender'] },
        { en: 'I withdraw some money.', ans: 'Je retire de l\'argent.', opts: ['Je retire du argent.', 'Je retire de le argent.'], uses: ['u31.retirer'], tags: ['partitive'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Vous retirez ou vous déposez ?' }], ans: 'Je dépose un chèque.', opts: ['J\'envoie un colis.', 'Je colle un timbre.'], uses: ['u31.deposer'] },
        { ctx: [{ s: 'Sara', fr: 'Ta carte ?' }], ans: 'Ma carte ne marche pas.', opts: ['Mon carte ne marche pas.', 'Le colis est lourd.'], uses: ['u31.carte2'] }
      ],
      sorts: [{
        q: 'Banque ou poste ?', buckets: ['banque', 'poste'], tags: ['gender-agreement'],
        cards: [{ t: 'le compte', b: 0 }, { t: 'un chèque', b: 0 }, { t: 'retirer', b: 0 }, { t: 'le colis', b: 1 }, { t: 'le timbre', b: 1 }, { t: 'le guichet', b: 1 }],
        uses: ['u31.compte', 'u31.cheque', 'u31.retirer', 'u31.colis', 'u31.timbre', 'u31.guichet']
      }],
      speak: ['Je retire de l\'argent.', 'Je dépose un chèque.']
    },
    { id: 'u31.d1', kind: 'drill', title: 'Sprint services', domain: 'b31svc' },
    {
      id: 'u31.l3', kind: 'lesson', title: 'Double', topic: 'Two pronouns together',
      items: ['u31.lelui', 'u31.lalui', 'u31.donnemoi', 'u31.donnezmoi', 'u31.nemele', 'u31.nelui', 'u31.nousles', 'u31.passez'],
      sentences: [
        { fr: 'Je le lui donne.', en: 'I give it to her.', uses: ['u31.lelui'], distract: ['lui le', 'la lui'] },
        { fr: 'Donne-le-moi.', en: 'Give it to me.', uses: ['u31.donnemoi'], distract: ['moi-le', 'le donne'] },
        { fr: 'Ne me le donne pas.', en: 'Do not give it to me.', uses: ['u31.nemele'], distract: ['ne donne-le-moi', 'ne le me'] },
        { fr: 'Tu nous les donnes.', en: 'You give them to us.', uses: ['u31.nousles'], distract: ['les nous', 'leur'] }
      ],
      gaps: [
        { fr: 'Je ___ lui donne.', ans: 'le', opts: ['lui', 'me'], en: 'I give it to her. (masculine)', uses: ['u31.lelui'], tags: ['pron-double'], why: 'The thing (le) comes before the person (lui).' },
        { fr: 'Je ___ lui donne.', ans: 'la', opts: ['le', 'leur'], en: 'I give it to her. (feminine thing)', uses: ['u31.lalui'], tags: ['pron-double'] },
        { fr: 'Donne-___-moi.', ans: 'le', opts: ['lui', 'me'], en: 'Give it to me.', uses: ['u31.donnemoi'], tags: ['imperatif'] },
        { fr: 'Donnez-___-moi.', ans: 'la', opts: ['le', 'moi'], en: 'Give it to me. (polite, feminine)', uses: ['u31.donnezmoi'], tags: ['tu-vous'] },
        { fr: 'Ne me ___ donne pas.', ans: 'le', opts: ['lui', 'moi'], en: 'Do not give it to me.', uses: ['u31.nemele'], tags: ['pron-double'] },
        { fr: 'Ne le ___ donne pas.', ans: 'lui', opts: ['le', 'me'], en: 'Do not give it to her.', uses: ['u31.nelui'], tags: ['pron-double'] },
        { fr: 'Tu ___ les donnes.', ans: 'nous', opts: ['les', 'leur'], en: 'You give them to us.', uses: ['u31.nousles'], tags: ['pron-double'] },
        { fr: 'Passez-___-moi.', ans: 'les', opts: ['leur', 'me'], en: 'Hand them to me.', uses: ['u31.passez'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'I give it to her.', ans: 'Je le lui donne.', opts: ['Je lui le donne.', 'Je donne le lui.'], uses: ['u31.lelui'], tags: ['pron-double'] },
        { en: 'Do not give it to me.', ans: 'Ne me le donne pas.', opts: ['Ne donne-le-moi pas.', 'Ne le me donne pas.'], uses: ['u31.nemele'], tags: ['pron-double'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu donnes le colis à Léa ?' }], ans: 'Oui, je le lui donne.', opts: ['Oui, je lui le donne.', 'Oui, je donne lui le.'], uses: ['u31.lelui'] },
        { ctx: [{ s: 'Marc', fr: 'Donne-le-moi !' }], ans: 'Non, ne me le donne pas. Attends.', opts: ['Non, ne donne-le-moi pas.', 'Oui, je lui le prends.'], uses: ['u31.donnemoi', 'u31.nemele'] }
      ],
      sorts: [{
        q: 'Avant ou après le verbe ?', buckets: ['avant', 'après (ordre +)'], tags: ['pron-double'],
        cards: [{ t: 'je le lui donne', b: 0 }, { t: 'ne me le donne pas', b: 0 }, { t: 'ne le lui donne pas', b: 0 }, { t: 'donne-le-moi', b: 1 }, { t: 'donnez-la-moi', b: 1 }, { t: 'passez-les-moi', b: 1 }],
        uses: ['u31.lelui', 'u31.nemele', 'u31.nelui', 'u31.donnemoi', 'u31.donnezmoi', 'u31.passez']
      }],
      speak: ['Je le lui donne.', 'Donne-le-moi.']
    },
    {
      id: 'u31.l4', kind: 'lesson', title: 'Donné', topic: 'Pronouns in the passé composé',
      conj: ['donner', 'se lever'], conjTense: 'pc',
      items: ['u31.aidonne', 'u31.mela', 'u31.nelepas', 'u31.trompe', 'u31.trompee', 'u31.leve2', 'u31.levee2', 'u31.donne2'],
      sentences: [
        { fr: "Je le lui ai donné.", en: 'I gave it to her.', uses: ['u31.aidonne'], distract: ['ai le lui', 'lui ai le'] },
        { fr: "Elle me l'a envoyé.", en: 'She sent it to me.', uses: ['u31.mela'], distract: ['a me', 'lui a'] },
        { fr: "Je me suis trompé de guichet.", en: 'I went to the wrong window.', uses: ['u31.trompe'], distract: ['ai trompé', 'trompée'] },
        { fr: "Elle s'est levée tôt.", en: 'She got up early.', uses: ['u31.levee2'], distract: ['levé', 'a levée'] }
      ],
      gaps: [
        { fr: 'Je le lui ___ donné.', ans: 'ai', opts: ['suis', 'as'], en: 'I gave it to her.', uses: ['u31.aidonne'], tags: ['passe-avoir'] },
        { fr: "Elle me l'___ envoyé.", ans: 'a', opts: ['est', 'ai'], en: 'She sent it to me.', uses: ['u31.mela'], tags: ['pron-double'] },
        { fr: "Je ne le lui ai ___ dit.", ans: 'pas', opts: ['ne', 'plus de'], en: 'I did not tell her it.', uses: ['u31.nelepas'], tags: ['neg-ne-pas'] },
        { fr: "Je me suis ___ de guichet.", ans: 'trompé', opts: ['trompée', 'tromper'], en: 'I went to the wrong window. (Ali)', uses: ['u31.trompe'], tags: ['passe-etre'] },
        { fr: "Elle s'est ___ de compte.", ans: 'trompée', opts: ['trompé', 'tromper'], en: 'She used the wrong account.', uses: ['u31.trompee'], tags: ['gender-agreement'] },
        { fr: "Je me suis ___ tôt.", ans: 'levé', opts: ['levée', 'lever'], en: 'I got up early. (Ali)', uses: ['u31.leve2'], tags: ['pronominal'] },
        { fr: "Elle s'est ___ tôt.", ans: 'levée', opts: ['levé', 'levés'], en: 'She got up early.', uses: ['u31.levee2'], tags: ['gender-agreement'] },
        { fr: 'Nous leur avons ___ le colis.', ans: 'donné', opts: ['donner', 'donnée'], en: 'We gave them the parcel.', uses: ['u31.donne2'], tags: ['passe-avoir'] }
      ],
      chooses: [
        { en: 'I gave it to her.', ans: "Je le lui ai donné.", opts: ["J'ai le lui donné.", 'Je lui l\'ai donné, sans le.'], uses: ['u31.aidonne'], tags: ['pron-double'] },
        { en: 'She used the wrong account.', ans: "Elle s'est trompée de compte.", opts: ["Elle s'est trompé de compte.", "Elle s'a trompée de compte."], uses: ['u31.trompee'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as donné le colis à Léa ?' }], ans: "Oui, je le lui ai donné.", opts: ['Oui, j\'ai le lui donné.', 'Oui, je lui ai le donné.'], uses: ['u31.aidonne'] },
        { ctx: [{ s: 'Marc', fr: 'Le bon guichet ?' }], ans: "Non, je me suis trompé de guichet.", opts: ['Non, je m\'ai trompé.', 'Non, elle s\'est trompé.'], uses: ['u31.trompe'] }
      ],
      sorts: [{
        q: 'avoir ou être ?', buckets: ['avoir', 'être'], tags: ['passe-avoir'],
        cards: [{ t: 'je le lui ai donné', b: 0 }, { t: "elle me l'a envoyé", b: 0 }, { t: 'nous leur avons donné', b: 0 }, { t: "je me suis trompé", b: 1 }, { t: "je me suis levé", b: 1 }, { t: "elle s'est levée", b: 1 }],
        uses: ['u31.aidonne', 'u31.mela', 'u31.donne2', 'u31.trompe', 'u31.leve2', 'u31.levee2']
      }],
      speak: ["Je le lui ai donné.", "Je me suis trompé de guichet."]
    },
    {
      id: 'u31.l5', kind: 'lesson', title: 'Guichet', topic: 'At the window',
      items: ['u31.combien2', 'u31.euros2', 'u31.piece', 'u31.voila3', 'u31.attendez', 'u31.recu', 'u31.merci4', 'u31.erreur'],
      sentences: [
        { fr: 'Ça coûte combien ?', en: 'How much does it cost?', uses: ['u31.combien2'], distract: ['quand', 'où'] },
        { fr: 'Ça fait douze euros.', en: 'That is twelve euros.', uses: ['u31.euros2'], distract: ['heures', 'timbres'] },
        { fr: 'Voici votre reçu.', en: 'Here is your receipt.', uses: ['u31.recu'], distract: ['colis', 'compte'] },
        { fr: 'Il y a une erreur.', en: 'There is a mistake.', uses: ['u31.erreur'], distract: ['pas', 'rien'] }
      ],
      gaps: [
        { fr: 'Ça coûte ___ ?', ans: 'combien', opts: ['comment', 'quand'], en: 'How much does it cost?', uses: ['u31.combien2'], tags: ['num-phone-price'] },
        { fr: 'Ça fait douze ___.', ans: 'euros', opts: ['heures', 'timbres'], en: 'That is twelve euros.', uses: ['u31.euros2'], tags: ['num-phone-price'] },
        { fr: "Une pièce d'___.", ans: 'identité', opts: ['argent', 'erreur'], en: 'An identity document.', uses: ['u31.piece'] },
        { fr: '___ le formulaire.', ans: 'Voilà', opts: ['Voici', 'Voiles'], en: 'Here is the form.', uses: ['u31.voila3'], tags: ['accents-cedilla'] },
        { fr: 'Veuillez ___.', ans: 'patienter', opts: ['patient', 'patienté'], en: 'Please wait.', uses: ['u31.attendez'], tags: ['tu-vous'] },
        { fr: 'Voici votre ___.', ans: 'reçu', opts: ['reçue', 'colis'], en: 'Here is your receipt.', uses: ['u31.recu'] },
        { fr: 'Merci, ___ journée.', ans: 'bonne', opts: ['bon', 'bons'], en: 'Thank you, have a good day.', uses: ['u31.merci4'], tags: ['gender-agreement'] },
        { fr: 'Il y a une ___.', ans: 'erreur', opts: ['erreurs', 'reçu'], en: 'There is a mistake.', uses: ['u31.erreur'], tags: ['il-y-a'] }
      ],
      chooses: [
        { en: 'Here is the form.', ans: 'Voilà le formulaire.', opts: ['Voila le formulaire.', 'Voilà la formulaire.'], uses: ['u31.voila3'], tags: ['accents-cedilla'] },
        { en: 'Thank you, have a good day.', ans: 'Merci, bonne journée.', opts: ['Merci, bon journée.', 'Merci, bonnes journée.'], uses: ['u31.merci4'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Ça fait douze euros.' }], ans: 'Merci, bonne journée.', opts: ['Voilà le train.', 'Je me suis levée, monsieur.'], uses: ['u31.euros2', 'u31.merci4'] },
        { ctx: [{ s: 'Ali', fr: 'Il y a une erreur.' }], ans: 'Veuillez patienter. Voici votre reçu.', opts: ['Donne-le-moi, madame.', 'Le colis est une banque.'], uses: ['u31.erreur', 'u31.attendez', 'u31.recu'] }
      ],
      sorts: [{
        q: 'On demande ou on reçoit ?', buckets: ['on demande', 'on reçoit'], tags: ['tu-vous'],
        cards: [{ t: 'ça coûte combien', b: 0 }, { t: "une pièce d'identité", b: 0 }, { t: 'le formulaire', b: 0 }, { t: 'le reçu', b: 1 }, { t: 'bonne journée', b: 1 }, { t: 'douze euros', b: 1 }],
        uses: ['u31.combien2', 'u31.piece', 'u31.formulaire', 'u31.recu', 'u31.merci4', 'u31.euros2']
      }],
      speak: ['Ça coûte combien ?', 'Voici votre reçu.']
    },
    {
      id: 'u31.l6', kind: 'story', title: 'Colis', topic: 'A parcel for Ali',
      items: ['u31.pourali', 'u31.lelui2', 'u31.ouvert3', 'u31.contenu', 'u31.content2', 'u31.merci5'],
      sentences: [
        { fr: 'Le colis est pour Ali.', en: 'The parcel is for Ali.', uses: ['u31.pourali'], distract: ['à', 'de'] },
        { fr: 'Sara le lui donne.', en: 'Sara gives it to him.', uses: ['u31.lelui2'], distract: ['lui le', 'la lui'] },
        { fr: "Il l'a ouvert.", en: 'He opened it.', uses: ['u31.ouvert3'], distract: ['a le', 'lui'] },
        { fr: 'Ali est content.', en: 'Ali is glad.', uses: ['u31.content2'], distract: ['contente', 'contents'] }
      ],
      gaps: [
        { fr: 'Le colis est ___ Ali.', ans: 'pour', opts: ['à', 'de'], en: 'The parcel is for Ali.', uses: ['u31.pourali'] },
        { fr: 'Sara ___ lui donne.', ans: 'le', opts: ['la', 'leur'], en: 'Sara gives it to him.', uses: ['u31.lelui2'], tags: ['pron-double'] },
        { fr: "Il ___ a ouvert.", ans: "l'", opts: ['lui', 'y'], en: 'He opened it.', uses: ['u31.ouvert3'], tags: ['pron-place'] },
        { fr: 'Le ___ est intact.', ans: 'contenu', opts: ['colis', 'reçu'], en: 'The contents are undamaged.', uses: ['u31.contenu'] },
        { fr: 'Ali est ___.', ans: 'content', opts: ['contente', 'contents'], en: 'Ali is glad.', uses: ['u31.content2'], tags: ['gender-agreement'] },
        { fr: 'Il ___ remercie.', ans: 'la', opts: ['le', 'lui'], en: 'He thanks her.', uses: ['u31.merci5'], tags: ['pron-cod'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Le colis ?' }], ans: 'Sara le lui donne.', opts: ['Sara lui le donne.', 'Ali le lui envoie à Sara, sans verbe.'], uses: ['u31.lelui2'] },
        { ctx: [{ s: 'Léa', fr: 'Il est content ?' }], ans: "Oui. Il l'a ouvert. Il la remercie.", opts: ['Oui, elle est content.', 'Non, le contenu est une erreur de train.'], uses: ['u31.content2', 'u31.ouvert3', 'u31.merci5'] }
      ],
      story: {
        title: 'Le colis d\'Ali',
        lines: [
          { s: 'Sara', fr: 'Le colis est pour Ali.', en: 'The parcel is for Ali.' },
          { s: 'Marc', fr: 'Tu le lui donnes ?', en: 'Are you giving it to him?' },
          { s: 'Sara', fr: 'Oui, je le lui donne.', en: 'Yes, I give it to him.' },
          { s: 'Ali', fr: "Merci. Je l'ouvre.", en: 'Thank you. I open it.' },
          { s: 'Léa', fr: "Il l'a ouvert. Le contenu est intact.", en: 'He opened it. The contents are undamaged.' },
          { s: 'Ali', fr: 'Je suis content. Je la remercie.', en: 'I am glad. I thank her.' }
        ],
        qs: [
          { q: 'Le colis est pour qui ?', ans: 'Pour Ali.', opts: ['Pour Sara.', 'Pour la banque.'], lines: [0] },
          { q: 'Sara le lui donne ?', ans: 'Oui.', opts: ['Non.', 'Elle le leur donne.'], lines: [2] },
          { q: 'Ali est content ?', ans: 'Oui.', opts: ['Non.', 'Il est malade.'], lines: [5] }
        ]
      },
      speak: ['Sara le lui donne.', 'Ali est content.']
    },
    { id: 'u31.d2', kind: 'drill', title: 'Sprint double', domain: 'b31dbl' },
    { id: 'u31.cp', kind: 'checkpoint', title: 'Boss colis' }
  ]
};

/* ============ UNIT 32 — Fêtes, traditions et francophonie ============ */
const U32 = 'u32';
const SRC32 = 'original A2; festival themes after Wikibooks and Vikidia, no text copied';

I(U32, 'u32.noel', 'Noël', 'Christmas', { kind: 'word', tags: ['souhaits', 'dates'], source: SRC32, introducedIn: 'u32.l1' });
I(U32, 'u32.paques', 'Pâques', 'Easter', { kind: 'word', tags: ['souhaits', 'dates'], source: SRC32, introducedIn: 'u32.l1' });
I(U32, 'u32.juillet', 'le quatorze juillet', 'the fourteenth of July', { kind: 'word', tags: ['dates', 'souhaits'], source: SRC32, introducedIn: 'u32.l1' });
I(U32, 'u32.defile', 'le défilé', 'the parade', N('m', { pic: '🎺', tags: ['gender-agreement', 'souhaits'], source: SRC32, introducedIn: 'u32.l1' }));
I(U32, 'u32.cadeau2', 'un cadeau', 'a present', N('m', { pic: '🎁', tags: ['gender-agreement'], introducedIn: 'u32.l1' }));
I(U32, 'u32.repas', 'un repas de fête', 'a holiday meal', N('m', { pic: '🍽️', tags: ['gender-agreement', 'souhaits'], introducedIn: 'u32.l1' }));
I(U32, 'u32.famille2', 'La famille se réunit.', 'The family gets together.', { tags: ['pronominal', 'souhaits'], source: SRC32, introducedIn: 'u32.l1' });
I(U32, 'u32.galette', 'la galette', 'the king cake', N('f', { pic: '🥧', tags: ['gender-agreement', 'souhaits'], source: SRC32, introducedIn: 'u32.l1' }));

I(U32, 'u32.annee2', 'Bonne année !', 'Happy New Year!', { tags: ['souhaits'], why: 'Bonne agrees with année, which is feminine.', source: SRC32, introducedIn: 'u32.l2' });
I(U32, 'u32.anniv2', 'Joyeux anniversaire !', 'Happy birthday!', { tags: ['souhaits', 'gender-agreement'], why: 'Anniversaire is masculine, so joyeux.', introducedIn: 'u32.l2' });
I(U32, 'u32.voeux', 'Meilleurs vœux.', 'Best wishes.', { tags: ['souhaits', 'gender-agreement'], why: 'vœux is masculine plural, so meilleurs.', source: SRC32, introducedIn: 'u32.l2' });
I(U32, 'u32.bonfete', 'Bonne fête !', 'Happy celebrations!', { tags: ['souhaits', 'gender-agreement'], introducedIn: 'u32.l2' });
I(U32, 'u32.noel2', 'Joyeux Noël !', 'Merry Christmas!', { tags: ['souhaits'], source: SRC32, introducedIn: 'u32.l2' });
I(U32, 'u32.sante', 'Bonne santé !', 'Good health!', { tags: ['souhaits', 'gender-agreement'], introducedIn: 'u32.l2' });
I(U32, 'u32.offrir', 'On offre des cadeaux.', 'People give presents.', { tags: ['souhaits'], introducedIn: 'u32.l2' });
I(U32, 'u32.souhaiter', 'Je te souhaite une bonne année.', 'I wish you a happy new year.', { tags: ['souhaits', 'tu-vous'], introducedIn: 'u32.l2' });

I(U32, 'u32.premier2', "C'est le premier janvier.", 'It is the first of January.', { tags: ['dates'], why: 'Only the 1st uses premier. Other dates use the cardinal: le quatorze.', introducedIn: 'u32.l3' });
I(U32, 'u32.date2', 'Le quatorze juillet est une fête.', 'The fourteenth of July is a holiday.', { tags: ['dates', 'souhaits'], source: SRC32, introducedIn: 'u32.l3' });
I(U32, 'u32.mars2', 'Norouz tombe le vingt et un mars.', 'Nowruz falls on the twenty-first of March.', { tags: ['dates'], source: SRC32, introducedIn: 'u32.l3' });
I(U32, 'u32.queldate', 'Quelle est la date ?', 'What is the date?', { tags: ['dates', 'question-forms'], introducedIn: 'u32.l3' });
I(U32, 'u32.enjuin', 'La fête est en juin.', 'The holiday is in June.', { tags: ['dates'], introducedIn: 'u32.l3' });
I(U32, 'u32.aout2', 'Nous partons en août.', 'We leave in August.', { tags: ['dates'], introducedIn: 'u32.l3' });
I(U32, 'u32.lundi2', 'Cette année, Noël est un lundi.', 'This year, Christmas is a Monday.', { tags: ['dates'], introducedIn: 'u32.l3' });
I(U32, 'u32.saison2', 'Norouz ouvre le printemps.', 'Nowruz opens the spring.', { tags: ['dates', 'souhaits'], source: SRC32, introducedIn: 'u32.l3' });

I(U32, 'u32.norouz2', 'Pour Norouz, on met une belle table.', 'For Nowruz, we set a beautiful table.', { tags: ['souhaits', 'gender-agreement'], source: SRC32, introducedIn: 'u32.l4' });
I(U32, 'u32.printemps2', 'Le printemps commence.', 'Spring begins.', { tags: ['dates'], introducedIn: 'u32.l4' });
I(U32, 'u32.iran', "En Iran, c'est une grande fête.", 'In Iran, it is a big holiday.', { tags: ['prep-country', 'souhaits'], source: SRC32, introducedIn: 'u32.l4' });
I(U32, 'u32.france2', 'En France, Noël est en décembre.', 'In France, Christmas is in December.', { tags: ['prep-country', 'dates'], source: SRC32, introducedIn: 'u32.l4' });
I(U32, 'u32.quebec', 'Au Québec, on fête aussi Noël.', 'In Quebec, people celebrate Christmas too.', { tags: ['prep-country', 'souhaits'], source: SRC32, introducedIn: 'u32.l4' });
I(U32, 'u32.comparer2', "Ce n'est pas la même fête.", 'It is not the same holiday.', { tags: ['neg-ne-pas', 'souhaits'], introducedIn: 'u32.l4' });
I(U32, 'u32.partager', 'On partage un repas.', 'We share a meal.', { tags: ['souhaits'], introducedIn: 'u32.l4' });
I(U32, 'u32.musique2', 'Il y a de la musique.', 'There is some music.', { tags: ['partitive'], introducedIn: 'u32.l4' });

I(U32, 'u32.inviter2', 'Je t\'invite à la fête.', 'I invite you to the holiday.', { tags: ['souhaits', 'tu-vous'], introducedIn: 'u32.l5' });
I(U32, 'u32.venir2', 'Tu peux venir à vingt heures ?', 'Can you come at eight?', { tags: ['time-telling', 'tu-vous'], introducedIn: 'u32.l5' });
I(U32, 'u32.apporte', 'J\'apporte la galette.', 'I am bringing the cake.', { tags: ['souhaits'], introducedIn: 'u32.l5' });
I(U32, 'u32.chez2', 'On se retrouve chez Léa.', 'We meet at Léa\'s.', { tags: ['prep-place'], introducedIn: 'u32.l5' });
I(U32, 'u32.oui2', 'Oui, avec plaisir.', 'Yes, with pleasure.', { tags: ['tu-vous'], introducedIn: 'u32.l5' });
I(U32, 'u32.tenue', 'Une tenue claire.', 'A light-coloured outfit.', { tags: ['gender-agreement'], introducedIn: 'u32.l5' });
I(U32, 'u32.fleur2', 'J\'apporte des fleurs.', 'I am bringing some flowers.', { tags: ['souhaits'], introducedIn: 'u32.l5' });
I(U32, 'u32.merci6', 'Merci pour l\'invitation.', 'Thank you for the invitation.', { tags: ['tu-vous'], introducedIn: 'u32.l5' });

I(U32, 'u32.table2', 'La table est prête.', 'The table is ready.', { tags: ['gender-agreement', 'souhaits'], source: SRC32, introducedIn: 'u32.l6' });
I(U32, 'u32.verte', 'Il y a une nappe verte.', 'There is a green tablecloth.', { tags: ['gender-agreement', 'adj-colour-agreement'], source: SRC32, introducedIn: 'u32.l6' });
I(U32, 'u32.sabzi', 'Les herbes sont fraîches.', 'The herbs are fresh.', { tags: ['gender-agreement'], source: SRC32, introducedIn: 'u32.l6' });
I(U32, 'u32.ensemble', 'Nous mangeons ensemble.', 'We eat together.', { tags: ['souhaits'], introducedIn: 'u32.l6' });
I(U32, 'u32.bonan', 'On dit bonne année.', 'People say happy new year.', { tags: ['souhaits'], introducedIn: 'u32.l6' });
I(U32, 'u32.sourire', 'Tout le monde sourit.', 'Everyone smiles.', { tags: ['souhaits'], introducedIn: 'u32.l6' });

const unit32 = {
  id: 'u32', title: 'Fêtes, traditions et francophonie', emoji: '🎉', topic: 'Holidays, wishes, Nowruz and French celebrations',
  can: 'Je peux souhaiter une bonne fête, donner une date, et comparer Norouz et Noël.',
  classRef: 'A2 · curriculum map',
  guide: {
    notes: [
      'Dates: le premier janvier, but le quatorze juillet, le vingt et un mars. Months: en juin, en août.',
      'Wishes agree: bonne année, joyeux anniversaire, meilleurs vœux, bonne fête, joyeux Noël.',
      'Norouz, in Iran, opens spring and brings the family together. In France, Noël is in December and the 14 July has a parade.',
      'Quebec celebrates Christmas too. These lines are original; festival names only, no article text copied.'
    ],
    edito: 'Édito A2 — fêtes (chapter reference only).'
  },
  nodes: [
    {
      id: 'u32.l1', kind: 'lesson', title: 'Fêtes', topic: 'Holiday names',
      items: ['u32.noel', 'u32.paques', 'u32.juillet', 'u32.defile', 'u32.cadeau2', 'u32.repas', 'u32.famille2', 'u32.galette'],
      sentences: [
        { fr: 'Noël est en décembre.', en: 'Christmas is in December.', uses: ['u32.noel'], distract: ['juin', 'mars'] },
        { fr: 'Le quatorze juillet, il y a un défilé.', en: 'On the fourteenth of July, there is a parade.', uses: ['u32.juillet', 'u32.defile'], distract: ['Noël', 'galette'] },
        { fr: 'On prépare un repas de fête.', en: 'We prepare a holiday meal.', uses: ['u32.repas'], distract: ['cadeau', 'défilé'] },
        { fr: 'La famille se réunit.', en: 'The family gets together.', uses: ['u32.famille2'], distract: ['réunit pas', 'se'] }
      ],
      gaps: [
        { fr: '___ est en décembre.', ans: 'Noël', opts: ['Pâques', 'Norouz'], en: 'Christmas is in December.', uses: ['u32.noel'], tags: ['dates'] },
        { fr: '___ est au printemps.', ans: 'Pâques', opts: ['Noël', 'août'], en: 'Easter is in spring.', uses: ['u32.paques'], tags: ['dates'] },
        { fr: 'Le quatorze ___, il y a un défilé.', ans: 'juillet', opts: ['juin', 'Noël'], en: 'On the fourteenth of July, there is a parade.', uses: ['u32.juillet', 'u32.defile'] },
        { fr: 'Le ___ passe dans la rue.', ans: 'défilé', opts: ['cadeau', 'repas'], en: 'The parade goes down the street.', uses: ['u32.defile'] },
        { fr: 'J\'offre un ___.', ans: 'cadeau', opts: ['fête', 'date'], en: 'I give a present.', uses: ['u32.cadeau2'] },
        { fr: 'Un ___ de fête.', ans: 'repas', opts: ['défilé', 'timbre'], en: 'A holiday meal.', uses: ['u32.repas'] },
        { fr: 'La famille se ___.', ans: 'réunit', opts: ['réunis', 'réunir'], en: 'The family gets together.', uses: ['u32.famille2'], tags: ['pronominal'] },
        { fr: 'On coupe la ___.', ans: 'galette', opts: ['défilé', 'fête'], en: 'We cut the cake.', uses: ['u32.galette'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'The family gets together.', ans: 'La famille se réunit.', opts: ['La famille se réunis.', 'La famille réunit se.'], uses: ['u32.famille2'], tags: ['pronominal'] },
        { en: 'On the fourteenth of July, there is a parade.', ans: 'Le quatorze juillet, il y a un défilé.', opts: ['Le premier juillet, il y a un défilé seulement.', 'En quatorze juillet, il y a le défilé.'], uses: ['u32.juillet'], tags: ['dates'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'C\'est quand, Noël ?' }], ans: 'Noël est en décembre.', opts: ['Noël est en juillet.', 'Pâques est un défilé.'], uses: ['u32.noel'] },
        { ctx: [{ s: 'Marc', fr: 'Et le quatorze juillet ?' }], ans: 'Il y a un défilé.', opts: ['On coupe la galette seulement.', 'C\'est le premier janvier.'], uses: ['u32.defile'] }
      ],
      sorts: [{
        q: 'Hiver ou autre moment ?', buckets: ['hiver', 'autre'], tags: ['dates'],
        cards: [{ t: 'Noël', b: 0 }, { t: 'la galette', b: 0 }, { t: 'décembre', b: 0 }, { t: 'Pâques', b: 1 }, { t: 'le quatorze juillet', b: 1 }, { t: 'le défilé', b: 1 }],
        uses: ['u32.noel', 'u32.galette', 'u32.paques', 'u32.juillet', 'u32.defile']
      }],
      speak: ['Noël est en décembre.', 'La famille se réunit.']
    },
    {
      id: 'u32.l2', kind: 'lesson', title: 'Vœux', topic: 'Holiday wishes',
      items: ['u32.annee2', 'u32.anniv2', 'u32.voeux', 'u32.bonfete', 'u32.noel2', 'u32.sante', 'u32.offrir', 'u32.souhaiter'],
      sentences: [
        { fr: 'Bonne année !', en: 'Happy New Year!', uses: ['u32.annee2'], distract: ['bon', 'joyeux'] },
        { fr: 'Joyeux anniversaire !', en: 'Happy birthday!', uses: ['u32.anniv2'], distract: ['joyeuse', 'bonne'] },
        { fr: 'Meilleurs vœux.', en: 'Best wishes.', uses: ['u32.voeux'], distract: ['meilleures', 'bon'] },
        { fr: 'Je te souhaite une bonne année.', en: 'I wish you a happy new year.', uses: ['u32.souhaiter'], distract: ['souhaite', 'souhaité'] }
      ],
      gaps: [
        { fr: '___ année !', ans: 'Bonne', opts: ['Bon', 'Joyeux'], en: 'Happy New Year!', uses: ['u32.annee2'], tags: ['gender-agreement'], why: 'année is feminine: bonne.' },
        { fr: '___ anniversaire !', ans: 'Joyeux', opts: ['Joyeuse', 'Bonne'], en: 'Happy birthday!', uses: ['u32.anniv2'], tags: ['gender-agreement'] },
        { fr: '___ vœux.', ans: 'Meilleurs', opts: ['Meilleures', 'Meilleur'], en: 'Best wishes.', uses: ['u32.voeux'], tags: ['gender-agreement'] },
        { fr: '___ fête !', ans: 'Bonne', opts: ['Bon', 'Joyeux'], en: 'Happy celebrations!', uses: ['u32.bonfete'], tags: ['gender-agreement'] },
        { fr: '___ Noël !', ans: 'Joyeux', opts: ['Joyeuse', 'Bonne'], en: 'Merry Christmas!', uses: ['u32.noel2'] },
        { fr: 'Bonne ___ !', ans: 'santé', opts: ['fête', 'année'], en: 'Good health!', uses: ['u32.sante'] },
        { fr: 'On ___ des cadeaux.', ans: 'offre', opts: ['offres', 'offert'], en: 'People give presents.', uses: ['u32.offrir'] },
        { fr: 'Je te ___ une bonne année.', ans: 'souhaite', opts: ['souhaites', 'souhaiter'], en: 'I wish you a happy new year.', uses: ['u32.souhaiter'], tags: ['tu-vous'] }
      ],
      chooses: [
        { en: 'Happy birthday!', ans: 'Joyeux anniversaire !', opts: ['Joyeuse anniversaire !', 'Bonne anniversaire !'], uses: ['u32.anniv2'], tags: ['gender-agreement'] },
        { en: 'Best wishes.', ans: 'Meilleurs vœux.', opts: ['Meilleures vœux.', 'Meilleur vœux.'], uses: ['u32.voeux'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'C\'est le premier janvier !' }], ans: 'Bonne année !', opts: ['Joyeux anniversaire !', 'Bon année !'], uses: ['u32.annee2'] },
        { ctx: [{ s: 'Léa', fr: 'C\'est mon anniversaire.' }], ans: 'Joyeux anniversaire !', opts: ['Bonne anniversaire !', 'Meilleurs année !'], uses: ['u32.anniv2'] }
      ],
      sorts: [{
        q: 'Bon / bonne ou joyeux ?', buckets: ['bonne', 'joyeux'], tags: ['gender-agreement'],
        cards: [{ t: '… année', b: 0 }, { t: '… fête', b: 0 }, { t: '… santé', b: 0 }, { t: '… anniversaire', b: 1 }, { t: '… Noël', b: 1 }, { t: 'meilleurs vœux', b: 1 }],
        uses: ['u32.annee2', 'u32.bonfete', 'u32.sante', 'u32.anniv2', 'u32.noel2', 'u32.voeux']
      }],
      speak: ['Bonne année !', 'Joyeux anniversaire !']
    },
    { id: 'u32.d1', kind: 'drill', title: 'Sprint fêtes', domain: 'b32fete' },
    {
      id: 'u32.l3', kind: 'lesson', title: 'Dates', topic: 'Say the date of a holiday',
      items: ['u32.premier2', 'u32.date2', 'u32.mars2', 'u32.queldate', 'u32.enjuin', 'u32.aout2', 'u32.lundi2', 'u32.saison2'],
      dates: [{ d: 1, m: 0 }, { d: 14, m: 6 }, { d: 21, m: 2 }, { d: 25, m: 11 }],
      sentences: [
        { fr: "C'est le premier janvier.", en: 'It is the first of January.', uses: ['u32.premier2'], distract: ['un', 'en'] },
        { fr: 'Le quatorze juillet est une fête.', en: 'The fourteenth of July is a holiday.', uses: ['u32.date2'], distract: ['premier', 'en'] },
        { fr: 'Norouz tombe le vingt et un mars.', en: 'Nowruz falls on the twenty-first of March.', uses: ['u32.mars2'], distract: ['premier', 'en'] },
        { fr: 'Nous partons en août.', en: 'We leave in August.', uses: ['u32.aout2'], distract: ['au', 'à'] }
      ],
      gaps: [
        { fr: "C'est le ___ janvier.", ans: 'premier', opts: ['un', 'une'], en: 'It is the first of January.', uses: ['u32.premier2'], tags: ['dates'] },
        { fr: 'Le ___ juillet est une fête.', ans: 'quatorze', opts: ['quatorzième', 'premier'], en: 'The fourteenth of July is a holiday.', uses: ['u32.date2'], tags: ['dates'] },
        { fr: 'Norouz tombe le vingt et un ___.', ans: 'mars', opts: ['décembre', 'août'], en: 'Nowruz falls on the twenty-first of March.', uses: ['u32.mars2'], tags: ['dates'] },
        { fr: 'Quelle est la ___ ?', ans: 'date', opts: ['fête', 'heure'], en: 'What is the date?', uses: ['u32.queldate'], tags: ['question-forms'] },
        { fr: 'La fête est ___ juin.', ans: 'en', opts: ['au', 'à le'], en: 'The holiday is in June.', uses: ['u32.enjuin'], tags: ['dates'] },
        { fr: 'Nous partons ___ août.', ans: 'en', opts: ['au', 'à'], en: 'We leave in August.', uses: ['u32.aout2'], tags: ['dates'] },
        { fr: 'Cette année, Noël est un ___.', ans: 'lundi', opts: ['lundi e', 'heure'], en: 'This year, Christmas is a Monday.', uses: ['u32.lundi2'] },
        { fr: 'Norouz ouvre le ___.', ans: 'printemps', opts: ['hiver', 'soir'], en: 'Nowruz opens the spring.', uses: ['u32.saison2'], tags: ['dates'] }
      ],
      chooses: [
        { en: 'It is the first of January.', ans: "C'est le premier janvier.", opts: ["C'est le un janvier.", "C'est le première janvier."], uses: ['u32.premier2'], tags: ['dates'] },
        { en: 'We leave in August.', ans: 'Nous partons en août.', opts: ['Nous partons au août.', 'Nous partons à août.'], uses: ['u32.aout2'], tags: ['dates'] }
      ],
      replies: [
        { ctx: [{ s: 'Prof', fr: 'Quelle est la date ?' }], ans: "C'est le premier janvier.", opts: ['C\'est le un janvier.', 'Il est huit heures.'], uses: ['u32.queldate', 'u32.premier2'] },
        { ctx: [{ s: 'Sara', fr: 'Norouz, c\'est quand ?' }], ans: 'Le vingt et un mars.', opts: ['Le vingt-cinquième décembre.', 'En août, à minuit seulement.'], uses: ['u32.mars2'] }
      ],
      sorts: [{
        q: 'premier ou nombre ?', buckets: ['premier', 'nombre'], tags: ['dates'],
        cards: [{ t: 'le … janvier', b: 0 }, { t: 'le 1', b: 0 }, { t: 'le quatorze juillet', b: 1 }, { t: 'le vingt et un mars', b: 1 }, { t: 'le vingt-cinq décembre', b: 1 }, { t: 'en juin', b: 1 }],
        uses: ['u32.premier2', 'u32.date2', 'u32.mars2', 'u32.enjuin']
      }],
      speak: ["C'est le premier janvier.", 'Norouz tombe le vingt et un mars.']
    },
    {
      id: 'u32.l4', kind: 'lesson', title: 'Norouz', topic: 'Nowruz and French holidays',
      items: ['u32.norouz2', 'u32.printemps2', 'u32.iran', 'u32.france2', 'u32.quebec', 'u32.comparer2', 'u32.partager', 'u32.musique2'],
      sentences: [
        { fr: 'Pour Norouz, on met une belle table.', en: 'For Nowruz, we set a beautiful table.', uses: ['u32.norouz2'], distract: ['beau', 'Noël'] },
        { fr: "En Iran, c'est une grande fête.", en: 'In Iran, it is a big holiday.', uses: ['u32.iran'], distract: ['au', 'à'] },
        { fr: 'En France, Noël est en décembre.', en: 'In France, Christmas is in December.', uses: ['u32.france2'], distract: ['au', 'à la'] },
        { fr: 'Au Québec, on fête aussi Noël.', en: 'In Quebec, people celebrate Christmas too.', uses: ['u32.quebec'], distract: ['en', 'à le'] }
      ],
      gaps: [
        { fr: 'Pour Norouz, on met une ___ table.', ans: 'belle', opts: ['beau', 'bels'], en: 'For Nowruz, we set a beautiful table.', uses: ['u32.norouz2'], tags: ['gender-agreement'] },
        { fr: 'Le ___ commence.', ans: 'printemps', opts: ['hiver', 'Noël'], en: 'Spring begins.', uses: ['u32.printemps2'] },
        { fr: '___ Iran, c\'est une grande fête.', ans: 'En', opts: ['Au', 'À'], en: 'In Iran, it is a big holiday.', uses: ['u32.iran'], tags: ['prep-country'] },
        { fr: '___ France, Noël est en décembre.', ans: 'En', opts: ['Au', 'À la'], en: 'In France, Christmas is in December.', uses: ['u32.france2'], tags: ['prep-country'] },
        { fr: '___ Québec, on fête aussi Noël.', ans: 'Au', opts: ['En', 'À le'], en: 'In Quebec, people celebrate Christmas too.', uses: ['u32.quebec'], tags: ['prep-country'] },
        { fr: "Ce n'est pas la ___ fête.", ans: 'même', opts: ['mêmes', 'autre'], en: 'It is not the same holiday.', uses: ['u32.comparer2'] },
        { fr: 'On ___ un repas.', ans: 'partage', opts: ['partages', 'partager'], en: 'We share a meal.', uses: ['u32.partager'] },
        { fr: 'Il y a de la ___.', ans: 'musique', opts: ['musiques', 'cadeau'], en: 'There is some music.', uses: ['u32.musique2'], tags: ['partitive'] }
      ],
      chooses: [
        { en: 'In Quebec, people celebrate Christmas too.', ans: 'Au Québec, on fête aussi Noël.', opts: ['En Québec, on fête aussi Noël.', 'À le Québec, on fête aussi Noël.'], uses: ['u32.quebec'], tags: ['prep-country'] },
        { en: 'For Nowruz, we set a beautiful table.', ans: 'Pour Norouz, on met une belle table.', opts: ['Pour Norouz, on met un belle table.', 'Pour Norouz, on met une beau table.'], uses: ['u32.norouz2'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Norouz, c\'est comme Noël ?' }], ans: "Non. Ce n'est pas la même fête. Norouz ouvre le printemps.", opts: ['Oui, c\'est en décembre.', 'Oui, au Québec seulement.'], uses: ['u32.comparer2', 'u32.saison2'] },
        { ctx: [{ s: 'Marc', fr: 'Vous faites quoi ?' }], ans: 'On partage un repas. Il y a de la musique.', opts: ['On retire un chèque.', 'On envoie un colis.'], uses: ['u32.partager', 'u32.musique2'] }
      ],
      sorts: [{
        q: 'en ou au ?', buckets: ['en', 'au'], tags: ['prep-country'],
        cards: [{ t: '… France', b: 0 }, { t: '… Iran', b: 0 }, { t: '… décembre', b: 0 }, { t: '… Québec', b: 1 }, { t: '… Canada', b: 1 }, { t: '… Japon', b: 1 }],
        uses: ['u32.france2', 'u32.iran', 'u32.quebec']
      }],
      speak: ['Pour Norouz, on met une belle table.', 'Au Québec, on fête aussi Noël.']
    },
    {
      id: 'u32.l5', kind: 'lesson', title: 'Invité', topic: 'Invite someone to a celebration',
      items: ['u32.inviter2', 'u32.venir2', 'u32.apporte', 'u32.chez2', 'u32.oui2', 'u32.tenue', 'u32.fleur2', 'u32.merci6'],
      sentences: [
        { fr: 'Je t\'invite à la fête.', en: 'I invite you to the holiday.', uses: ['u32.inviter2'], distract: ['vous', 'invité'] },
        { fr: 'Tu peux venir à vingt heures ?', en: 'Can you come at eight?', uses: ['u32.venir2'], distract: ['venez', 'heure'] },
        { fr: 'On se retrouve chez Léa.', en: 'We meet at Léa\'s.', uses: ['u32.chez2'], distract: ['à la', 'dans'] },
        { fr: 'J\'apporte des fleurs.', en: 'I am bringing some flowers.', uses: ['u32.fleur2'], distract: ['la galette', 'un colis'] }
      ],
      gaps: [
        { fr: 'Je t\'___ à la fête.', ans: 'invite', opts: ['invites', 'inviter'], en: 'I invite you to the holiday.', uses: ['u32.inviter2'] },
        { fr: 'Tu peux ___ à vingt heures ?', ans: 'venir', opts: ['viens', 'venu'], en: 'Can you come at eight?', uses: ['u32.venir2'], tags: ['time-telling'] },
        { fr: 'J\'___ la galette.', ans: 'apporte', opts: ['apportes', 'apporter'], en: 'I am bringing the cake.', uses: ['u32.apporte'] },
        { fr: 'On se retrouve ___ Léa.', ans: 'chez', opts: ['à la', 'dans'], en: 'We meet at Léa\'s.', uses: ['u32.chez2'], tags: ['prep-place'] },
        { fr: 'Oui, avec ___.', ans: 'plaisir', opts: ['désolé', 'jamais'], en: 'Yes, with pleasure.', uses: ['u32.oui2'] },
        { fr: 'Une tenue ___.', ans: 'claire', opts: ['clair', 'clairs'], en: 'A light-coloured outfit.', uses: ['u32.tenue'], tags: ['gender-agreement'] },
        { fr: 'J\'apporte des ___.', ans: 'fleurs', opts: ['fleur', 'gâteaux'], en: 'I am bringing some flowers.', uses: ['u32.fleur2'] },
        { fr: 'Merci pour l\'___.', ans: 'invitation', opts: ['inviter', 'fête'], en: 'Thank you for the invitation.', uses: ['u32.merci6'] }
      ],
      chooses: [
        { en: 'A light-coloured outfit.', ans: 'Une tenue claire.', opts: ['Une tenue clair.', 'Un tenue claire.'], uses: ['u32.tenue'], tags: ['gender-agreement'] },
        { en: 'We meet at Léa\'s.', ans: 'On se retrouve chez Léa.', opts: ['On se retrouve à la Léa.', 'On se retrouve dans Léa.'], uses: ['u32.chez2'], tags: ['prep-place'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu viens à la fête ?' }], ans: 'Oui, avec plaisir. J\'apporte des fleurs.', opts: ['Non, je dépose un chèque.', 'Cordialement, la fête.'], uses: ['u32.oui2', 'u32.fleur2'] },
        { ctx: [{ s: 'Léa', fr: 'À quelle heure ?' }], ans: 'À vingt heures, chez moi.', opts: ['À vingt euros.', 'Le quatorze juillet seulement.'], uses: ['u32.venir2', 'u32.chez2'] }
      ],
      sorts: [{
        q: 'On apporte quoi ?', buckets: ['à manger', 'autre'], tags: ['souhaits'],
        cards: [{ t: 'la galette', b: 0 }, { t: 'le repas', b: 0 }, { t: 'des fleurs', b: 1 }, { t: 'une tenue', b: 1 }, { t: 'un cadeau', b: 1 }, { t: 'la musique', b: 1 }],
        uses: ['u32.apporte', 'u32.repas', 'u32.fleur2', 'u32.tenue', 'u32.cadeau2', 'u32.musique2']
      }],
      speak: ['Je t\'invite à la fête.', 'J\'apporte des fleurs.']
    },
    {
      id: 'u32.l6', kind: 'story', title: 'Table', topic: 'Nowruz at home',
      items: ['u32.table2', 'u32.verte', 'u32.sabzi', 'u32.ensemble', 'u32.bonan', 'u32.sourire'],
      sentences: [
        { fr: 'La table est prête.', en: 'The table is ready.', uses: ['u32.table2'], distract: ['prêt', 'prêts'] },
        { fr: 'Il y a une nappe verte.', en: 'There is a green tablecloth.', uses: ['u32.verte'], distract: ['vert', 'verts'] },
        { fr: 'Nous mangeons ensemble.', en: 'We eat together.', uses: ['u32.ensemble'], distract: ['seul', 'hier'] },
        { fr: 'Tout le monde sourit.', en: 'Everyone smiles.', uses: ['u32.sourire'], distract: ['sourit pas', 'pleure'] }
      ],
      gaps: [
        { fr: 'La table est ___.', ans: 'prête', opts: ['prêt', 'prêts'], en: 'The table is ready.', uses: ['u32.table2'], tags: ['gender-agreement'] },
        { fr: 'Il y a une nappe ___.', ans: 'verte', opts: ['vert', 'vertes'], en: 'There is a green tablecloth.', uses: ['u32.verte'], tags: ['adj-colour-agreement'] },
        { fr: 'Les herbes sont ___.', ans: 'fraîches', opts: ['frais', 'fraîche'], en: 'The herbs are fresh.', uses: ['u32.sabzi'], tags: ['gender-agreement'] },
        { fr: 'Nous mangeons ___.', ans: 'ensemble', opts: ['seul', 'tard'], en: 'We eat together.', uses: ['u32.ensemble'] },
        { fr: 'On dit ___ année.', ans: 'bonne', opts: ['bon', 'joyeux'], en: 'People say happy new year.', uses: ['u32.bonan'], tags: ['souhaits'] },
        { fr: 'Tout le monde ___.', ans: 'sourit', opts: ['sourient', 'sourire'], en: 'Everyone smiles.', uses: ['u32.sourire'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'La table ?' }], ans: 'Elle est prête. Il y a une nappe verte.', opts: ['Elle est prêt.', 'Il y a un nappe vert.'], uses: ['u32.table2', 'u32.verte'] },
        { ctx: [{ s: 'Sara', fr: 'On commence ?' }], ans: 'Oui. Bonne année ! Nous mangeons ensemble.', opts: ['Oui. Joyeux anniversaire au printemps seulement.', 'Non, le défilé est dans la cuisine.'], uses: ['u32.bonan', 'u32.ensemble'] }
      ],
      story: {
        title: 'La table de Norouz',
        lines: [
          { s: 'Ali', fr: 'Pour Norouz, la table est prête.', en: 'For Nowruz, the table is ready.' },
          { s: 'Sara', fr: 'Il y a une nappe verte.', en: 'There is a green tablecloth.' },
          { s: 'Léa', fr: 'Et les herbes sont fraîches.', en: 'And the herbs are fresh.' },
          { s: 'Marc', fr: 'Nous mangeons ensemble.', en: 'We eat together.' },
          { s: 'Ali', fr: 'Bonne année à tous !', en: 'Happy New Year, everyone!' },
          { s: 'Sara', fr: 'Tout le monde sourit.', en: 'Everyone smiles.' }
        ],
        qs: [
          { q: 'La nappe est de quelle couleur ?', ans: 'Verte.', opts: ['Bleue.', 'Noire.'], lines: [1] },
          { q: 'Les herbes sont fraîches ?', ans: 'Oui.', opts: ['Non.', 'Il n\'y a pas d\'herbes.'], lines: [2] },
          { q: 'Ali dit quoi ?', ans: 'Bonne année.', opts: ['Joyeux anniversaire.', 'Au revoir.'], lines: [4] }
        ]
      },
      speak: ['La table est prête.', 'Nous mangeons ensemble.']
    },
    { id: 'u32.d2', kind: 'drill', title: 'Sprint vœux', domain: 'b32voeu' },
    { id: 'u32.cp', kind: 'checkpoint', title: 'Boss fêtes' }
  ]
};

/* ============ UNIT 33 — Médias, loisirs et technologie ============ */
const U33 = 'u33';

I(U33, 'u33.cinema', 'le cinéma', 'the cinema', N('m', { pic: '🎬', tags: ['gender-agreement', 'gerondif'], introducedIn: 'u33.l1' }));
I(U33, 'u33.film2', 'le film', 'the film', N('m', { pic: '🎥', tags: ['gender-agreement'], introducedIn: 'u33.l1' }));
I(U33, 'u33.concert', 'le concert', 'the concert', N('m', { pic: '🎵', tags: ['gender-agreement'], introducedIn: 'u33.l1' }));
I(U33, 'u33.musique3', 'la musique', 'the music', N('f', { pic: '🎶', tags: ['gender-agreement'], introducedIn: 'u33.l1' }));
I(U33, 'u33.journal', 'le journal', 'the newspaper', N('m', { pic: '📰', tags: ['gender-agreement'], introducedIn: 'u33.l1' }));
I(U33, 'u33.serie', 'une série', 'a series', N('f', { pic: '📺', tags: ['gender-agreement'], introducedIn: 'u33.l1' }));
I(U33, 'u33.billets2', 'deux billets', 'two tickets', { tags: ['num-phone-price'], introducedIn: 'u33.l1' });
I(U33, 'u33.seance', 'la séance', 'the showing', N('f', { pic: '🕗', tags: ['gender-agreement', 'time-telling'], introducedIn: 'u33.l1' }));

I(U33, 'u33.foot', 'Je joue au football.', 'I play football.', { tags: ['jouer-prep'], why: 'jouer à + a sport: au football, au tennis.', introducedIn: 'u33.l2' });
I(U33, 'u33.piano', 'Elle joue du piano.', 'She plays the piano.', { tags: ['jouer-prep'], why: 'jouer de + an instrument: du piano, de la guitare.', introducedIn: 'u33.l2' });
I(U33, 'u33.guitare', 'Il joue de la guitare.', 'He plays the guitar.', { tags: ['jouer-prep'], introducedIn: 'u33.l2' });
I(U33, 'u33.velo', 'Je fais du vélo.', 'I go cycling.', { tags: ['jouer-prep'], why: 'faire de + an activity: du vélo, de la natation.', introducedIn: 'u33.l2' });
I(U33, 'u33.natation', 'Elle fait de la natation.', 'She goes swimming.', { tags: ['jouer-prep'], introducedIn: 'u33.l2' });
I(U33, 'u33.tennis', 'Nous jouons au tennis.', 'We play tennis.', { tags: ['jouer-prep'], introducedIn: 'u33.l2' });
I(U33, 'u33.sport2', 'le sport', 'the sport', N('m', { pic: '⚽', tags: ['gender-agreement'], introducedIn: 'u33.l2' }));
I(U33, 'u33.equipe2', "l'équipe", 'the team', N('f', { pic: '👥', tags: ['gender-agreement', 'elision'], introducedIn: 'u33.l2' }));

I(U33, 'u33.enregardant', 'Je mange en regardant un film.', 'I eat while watching a film.', { tags: ['gerondif'], why: 'en + present participle: two actions at the same time. regarder → regardant.', introducedIn: 'u33.l3' });
I(U33, 'u33.enecoutant', 'Elle marche en écoutant de la musique.', 'She walks while listening to music.', { tags: ['gerondif'], introducedIn: 'u33.l3' });
I(U33, 'u33.enparlant', 'Il apprend en parlant.', 'He learns by speaking.', { tags: ['gerondif'], introducedIn: 'u33.l3' });
I(U33, 'u33.enmarchant', 'Je réfléchis en marchant.', 'I think while walking.', { tags: ['gerondif'], introducedIn: 'u33.l3' });
I(U33, 'u33.enfinissant', 'En finissant, il sourit.', 'As he finishes, he smiles.', { tags: ['gerondif'], introducedIn: 'u33.l3' });
I(U33, 'u33.enprenant', 'Elle part en prenant le bus.', 'She leaves by taking the bus.', { tags: ['gerondif'], why: 'prendre → prenant. The stem is the nous form without -ons.', introducedIn: 'u33.l3' });
I(U33, 'u33.ensouriant', 'Il répond en souriant.', 'He answers while smiling.', { tags: ['gerondif'], introducedIn: 'u33.l3' });
I(U33, 'u33.pasen', 'Je ne téléphone pas en conduisant.', 'I do not phone while driving.', { tags: ['gerondif', 'neg-ne-pas'], introducedIn: 'u33.l3' });

I(U33, 'u33.portable', 'le portable', 'the mobile phone', N('m', { pic: '📱', tags: ['gender-agreement'], introducedIn: 'u33.l4' }));
I(U33, 'u33.ecran', "l'écran", 'the screen', N('m', { pic: '🖥️', tags: ['gender-agreement', 'elision'], introducedIn: 'u33.l4' }));
I(U33, 'u33.appli', 'une appli', 'an app', N('f', { pic: '🧩', tags: ['gender-agreement'], introducedIn: 'u33.l4' }));
I(U33, 'u33.internet', 'sur internet', 'on the internet', { kind: 'word', tags: ['gerondif'], introducedIn: 'u33.l4' });
I(U33, 'u33.courriel', 'un courriel', 'an email', N('m', { pic: '📧', tags: ['gender-agreement'], introducedIn: 'u33.l4' }));
I(U33, 'u33.batterie', 'la batterie', 'the battery', N('f', { pic: '🔋', tags: ['gender-agreement'], introducedIn: 'u33.l4' }));
I(U33, 'u33.eteint', 'Mon portable est éteint.', 'My phone is off.', { tags: ['gender-agreement', 'poss-gender'], introducedIn: 'u33.l4' });
I(U33, 'u33.recharge', 'Je recharge la batterie.', 'I recharge the battery.', { tags: ['gerondif'], introducedIn: 'u33.l4' });

I(U33, 'u33.sortir2', 'On sort ce soir ?', 'Shall we go out this evening?', { tags: ['futur-proche', 'question-forms'], introducedIn: 'u33.l5' });
I(U33, 'u33.reserv2', 'Je réserve deux places.', 'I book two seats.', { tags: ['num-phone-price'], introducedIn: 'u33.l5' });
I(U33, 'u33.devant', 'On se retrouve devant le cinéma.', 'We meet in front of the cinema.', { tags: ['prep-place'], introducedIn: 'u33.l5' });
I(U33, 'u33.heure2', 'La séance est à vingt heures.', 'The showing is at eight.', { tags: ['time-telling'], introducedIn: 'u33.l5' });
I(U33, 'u33.trop2', "C'est complet, dommage.", 'It is sold out, what a shame.', { tags: ['gerondif'], introducedIn: 'u33.l5' });
I(U33, 'u33.autrefilm', 'On prend un autre film.', 'We pick another film.', { tags: ['gender-agreement'], introducedIn: 'u33.l5' });
I(U33, 'u33.ensemble2', 'On y va ensemble.', 'We go there together.', { tags: ['pron-yen'], introducedIn: 'u33.l5' });
I(U33, 'u33.super2', 'Super, à ce soir.', 'Great, see you this evening.', { tags: ['futur-proche'], introducedIn: 'u33.l5' });

I(U33, 'u33.scene', 'Le concert commence.', 'The concert starts.', { tags: ['gerondif'], introducedIn: 'u33.l6' });
I(U33, 'u33.chante2', 'Elle chante en souriant.', 'She sings while smiling.', { tags: ['gerondif'], introducedIn: 'u33.l6' });
I(U33, 'u33.fort', 'La musique est forte.', 'The music is loud.', { tags: ['gender-agreement'], introducedIn: 'u33.l6' });
I(U33, 'u33.applaudit', 'Le public applaudit.', 'The audience claps.', { tags: ['gerondif'], introducedIn: 'u33.l6' });
I(U33, 'u33.photo2', 'Ali prend une photo.', 'Ali takes a photo.', { tags: ['gerondif'], introducedIn: 'u33.l6' });
I(U33, 'u33.encore2', 'On en veut encore.', 'We want more of it.', { tags: ['pron-yen'], introducedIn: 'u33.l6' });

const unit33 = {
  id: 'u33', title: 'Médias, loisirs et technologie', emoji: '🎬', topic: 'Cinema, hobbies, the gerund, phones',
  can: 'Je peux proposer une sortie, dire jouer au football ou du piano, et utiliser en + participe.',
  classRef: 'A2 · curriculum map',
  guide: {
    notes: [
      'jouer à + sport: je joue au football. jouer de + instrument: elle joue du piano, il joue de la guitare.',
      'faire de + activity: je fais du vélo, elle fait de la natation.',
      'The gérondif is en + present participle: en regardant, en écoutant, en parlant, en prenant. Two actions at the same time.',
      'A phone: le portable, l\'écran, une appli, la batterie, un courriel, sur internet.'
    ],
    edito: 'Édito A2 — loisirs (chapter reference only).'
  },
  nodes: [
    {
      id: 'u33.l1', kind: 'lesson', title: 'Cinéma', topic: 'Films, concerts, the paper',
      items: ['u33.cinema', 'u33.film2', 'u33.concert', 'u33.musique3', 'u33.journal', 'u33.serie', 'u33.billets2', 'u33.seance'],
      sentences: [
        { fr: 'On va au cinéma.', en: 'We are going to the cinema.', uses: ['u33.cinema'], distract: ['à le', 'à la'] },
        { fr: 'Le film est drôle.', en: 'The film is funny.', uses: ['u33.film2'], distract: ['drôle e', 'série'] },
        { fr: 'Je lis le journal.', en: 'I read the newspaper.', uses: ['u33.journal'], distract: ['musique', 'concert'] },
        { fr: 'La séance est à vingt heures.', en: 'The showing is at eight.', uses: ['u33.seance'], distract: ['film', 'billet'] }
      ],
      gaps: [
        { fr: 'On va au ___.', ans: 'cinéma', opts: ['concert', 'journal'], en: 'We are going to the cinema.', uses: ['u33.cinema'], tags: ['contraction-a'] },
        { fr: 'Le ___ est drôle.', ans: 'film', opts: ['série', 'musique'], en: 'The film is funny.', uses: ['u33.film2'], tags: ['gender-agreement'] },
        { fr: 'Le ___ est ce soir.', ans: 'concert', opts: ['journal', 'écran'], en: 'The concert is this evening.', uses: ['u33.concert'] },
        { fr: 'J\'écoute de la ___.', ans: 'musique', opts: ['film', 'journal'], en: 'I listen to some music.', uses: ['u33.musique3'], tags: ['partitive'] },
        { fr: 'Je lis le ___.', ans: 'journal', opts: ['série', 'concert'], en: 'I read the newspaper.', uses: ['u33.journal'] },
        { fr: 'Une ___ le soir.', ans: 'série', opts: ['film', 'journal'], en: 'A series in the evening.', uses: ['u33.serie'], tags: ['gender-agreement'] },
        { fr: 'Je prends deux ___.', ans: 'billets', opts: ['billet', 'séances'], en: 'I take two tickets.', uses: ['u33.billets2'], tags: ['num-phone-price'] },
        { fr: 'La ___ est à vingt heures.', ans: 'séance', opts: ['concert', 'batterie'], en: 'The showing is at eight.', uses: ['u33.seance'], tags: ['time-telling'] }
      ],
      chooses: [
        { en: 'We are going to the cinema.', ans: 'On va au cinéma.', opts: ['On va à le cinéma.', 'On va à la cinéma.'], uses: ['u33.cinema'], tags: ['contraction-a'] },
        { en: 'A series in the evening.', ans: 'Une série le soir.', opts: ['Un série le soir.', 'Une film le soir.'], uses: ['u33.serie'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'On fait quoi ?' }], ans: 'On va au cinéma. Le film est drôle.', opts: ['On va à le journal.', 'Je lis le concert.'], uses: ['u33.cinema', 'u33.film2'] },
        { ctx: [{ s: 'Marc', fr: 'À quelle heure ?' }], ans: 'La séance est à vingt heures.', opts: ['La séance est à vingt euros.', 'Le journal est à vingt heures.'], uses: ['u33.seance'] }
      ],
      sorts: [{
        q: 'On regarde ou on lit ?', buckets: ['on regarde', 'on lit'], tags: ['gender-agreement'],
        cards: [{ t: 'le cinéma', b: 0 }, { t: 'le film', b: 0 }, { t: 'une série', b: 0 }, { t: 'le journal', b: 1 }, { t: 'le concert', b: 0 }, { t: 'la musique', b: 0 }],
        uses: ['u33.cinema', 'u33.film2', 'u33.serie', 'u33.journal', 'u33.concert', 'u33.musique3']
      }],
      speak: ['On va au cinéma.', 'Je lis le journal.']
    },
    {
      id: 'u33.l2', kind: 'lesson', title: 'Jouer', topic: 'à, de, faire de',
      items: ['u33.foot', 'u33.piano', 'u33.guitare', 'u33.velo', 'u33.natation', 'u33.tennis', 'u33.sport2', 'u33.equipe2'],
      sentences: [
        { fr: 'Je joue au football.', en: 'I play football.', uses: ['u33.foot'], distract: ['du', 'de la'] },
        { fr: 'Elle joue du piano.', en: 'She plays the piano.', uses: ['u33.piano'], distract: ['au', 'à la'] },
        { fr: 'Je fais du vélo.', en: 'I go cycling.', uses: ['u33.velo'], distract: ['au', 'de la'] },
        { fr: 'Elle fait de la natation.', en: 'She goes swimming.', uses: ['u33.natation'], distract: ['du', 'au'] }
      ],
      gaps: [
        { fr: 'Je joue ___ football.', ans: 'au', opts: ['du', 'de la'], en: 'I play football.', uses: ['u33.foot'], tags: ['jouer-prep'] },
        { fr: 'Elle joue ___ piano.', ans: 'du', opts: ['au', 'de la'], en: 'She plays the piano.', uses: ['u33.piano'], tags: ['jouer-prep'] },
        { fr: 'Il joue ___ guitare.', ans: 'de la', opts: ['du', 'au'], en: 'He plays the guitar.', uses: ['u33.guitare'], tags: ['jouer-prep'] },
        { fr: 'Je fais ___ vélo.', ans: 'du', opts: ['au', 'de la'], en: 'I go cycling.', uses: ['u33.velo'], tags: ['jouer-prep'] },
        { fr: 'Elle fait ___ natation.', ans: 'de la', opts: ['du', 'au'], en: 'She goes swimming.', uses: ['u33.natation'], tags: ['jouer-prep'] },
        { fr: 'Nous jouons ___ tennis.', ans: 'au', opts: ['du', 'de la'], en: 'We play tennis.', uses: ['u33.tennis'], tags: ['jouer-prep'] },
        { fr: 'Le ___ est important.', ans: 'sport', opts: ['équipe', 'film'], en: 'Sport is important.', uses: ['u33.sport2'] },
        { fr: "L'___ gagne.", ans: 'équipe', opts: ['sport', 'piano'], en: 'The team wins.', uses: ['u33.equipe2'], tags: ['elision'] }
      ],
      chooses: [
        { en: 'She plays the piano.', ans: 'Elle joue du piano.', opts: ['Elle joue au piano.', 'Elle joue de le piano.'], uses: ['u33.piano'], tags: ['jouer-prep'] },
        { en: 'I play football.', ans: 'Je joue au football.', opts: ['Je joue du football.', 'Je joue de la football.'], uses: ['u33.foot'], tags: ['jouer-prep'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu fais du sport ?' }], ans: 'Oui, je joue au football et je fais du vélo.', opts: ['Oui, je joue du football.', 'Oui, je fais au vélo.'], uses: ['u33.foot', 'u33.velo'] },
        { ctx: [{ s: 'Léa', fr: 'Et la musique ?' }], ans: 'Elle joue du piano. Il joue de la guitare.', opts: ['Elle joue au piano.', 'Il joue au guitare.'], uses: ['u33.piano', 'u33.guitare'] }
      ],
      sorts: [{
        q: 'au, du ou de la ?', buckets: ['au', 'du', 'de la'], tags: ['jouer-prep'],
        cards: [{ t: '… football', b: 0 }, { t: '… tennis', b: 0 }, { t: '… piano', b: 1 }, { t: '… vélo', b: 1 }, { t: '… guitare', b: 2 }, { t: '… natation', b: 2 }],
        uses: ['u33.foot', 'u33.tennis', 'u33.piano', 'u33.velo', 'u33.guitare', 'u33.natation']
      }],
      speak: ['Je joue au football.', 'Elle joue du piano.']
    },
    { id: 'u33.d1', kind: 'drill', title: 'Sprint jouer', domain: 'b33jouer' },
    {
      id: 'u33.l3', kind: 'lesson', title: 'Gérondif', topic: 'en + present participle',
      items: ['u33.enregardant', 'u33.enecoutant', 'u33.enparlant', 'u33.enmarchant', 'u33.enfinissant', 'u33.enprenant', 'u33.ensouriant', 'u33.pasen'],
      sentences: [
        { fr: 'Je mange en regardant un film.', en: 'I eat while watching a film.', uses: ['u33.enregardant'], distract: ['regarder', 'regardé'] },
        { fr: 'Elle marche en écoutant de la musique.', en: 'She walks while listening to music.', uses: ['u33.enecoutant'], distract: ['écouter', 'écouté'] },
        { fr: 'Il apprend en parlant.', en: 'He learns by speaking.', uses: ['u33.enparlant'], distract: ['parler', 'parlé'] },
        { fr: 'Je ne téléphone pas en conduisant.', en: 'I do not phone while driving.', uses: ['u33.pasen'], distract: ['conduire', 'conduit'] }
      ],
      gaps: [
        { fr: 'Je mange en ___ un film.', ans: 'regardant', opts: ['regarder', 'regardé'], en: 'I eat while watching a film.', uses: ['u33.enregardant'], tags: ['gerondif'] },
        { fr: 'Elle marche en ___ de la musique.', ans: 'écoutant', opts: ['écouter', 'écouté'], en: 'She walks while listening to music.', uses: ['u33.enecoutant'], tags: ['gerondif'] },
        { fr: 'Il apprend en ___.', ans: 'parlant', opts: ['parler', 'parlé'], en: 'He learns by speaking.', uses: ['u33.enparlant'], tags: ['gerondif'] },
        { fr: 'Je réfléchis en ___.', ans: 'marchant', opts: ['marcher', 'marché'], en: 'I think while walking.', uses: ['u33.enmarchant'], tags: ['gerondif'] },
        { fr: 'En ___, il sourit.', ans: 'finissant', opts: ['finir', 'fini'], en: 'As he finishes, he smiles.', uses: ['u33.enfinissant'], tags: ['gerondif'] },
        { fr: 'Elle part en ___ le bus.', ans: 'prenant', opts: ['prendre', 'pris'], en: 'She leaves by taking the bus.', uses: ['u33.enprenant'], tags: ['gerondif'] },
        { fr: 'Il répond en ___.', ans: 'souriant', opts: ['sourire', 'souri'], en: 'He answers while smiling.', uses: ['u33.ensouriant'], tags: ['gerondif'] },
        { fr: 'Je ne téléphone pas en ___.', ans: 'conduisant', opts: ['conduire', 'conduit'], en: 'I do not phone while driving.', uses: ['u33.pasen'], tags: ['gerondif'] }
      ],
      chooses: [
        { en: 'I eat while watching a film.', ans: 'Je mange en regardant un film.', opts: ['Je mange en regarder un film.', 'Je mange en regardé un film.'], uses: ['u33.enregardant'], tags: ['gerondif'] },
        { en: 'She leaves by taking the bus.', ans: 'Elle part en prenant le bus.', opts: ['Elle part en prendre le bus.', 'Elle part en pris le bus.'], uses: ['u33.enprenant'], tags: ['gerondif'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu manges devant un film ?' }], ans: 'Oui, je mange en regardant un film.', opts: ['Oui, je mange en regarder.', 'Oui, je regarde en mange.'], uses: ['u33.enregardant'] },
        { ctx: [{ s: 'Marc', fr: 'Tu téléphones en voiture ?' }], ans: 'Non, je ne téléphone pas en conduisant.', opts: ['Non, je ne conduisant pas.', 'Oui, en conduire.'], uses: ['u33.pasen'] }
      ],
      sorts: [{
        q: 'Participe en -ant', buckets: ['-ant', 'autre forme'], tags: ['gerondif'],
        cards: [{ t: 'regardant', b: 0 }, { t: 'écoutant', b: 0 }, { t: 'prenant', b: 0 }, { t: 'regarder', b: 1 }, { t: 'écouté', b: 1 }, { t: 'pris', b: 1 }],
        uses: ['u33.enregardant', 'u33.enecoutant', 'u33.enprenant']
      }],
      speak: ['Je mange en regardant un film.', 'Il apprend en parlant.']
    },
    {
      id: 'u33.l4', kind: 'lesson', title: 'Portable', topic: 'Phone and internet',
      items: ['u33.portable', 'u33.ecran', 'u33.appli', 'u33.internet', 'u33.courriel', 'u33.batterie', 'u33.eteint', 'u33.recharge'],
      sentences: [
        { fr: 'Mon portable est éteint.', en: 'My phone is off.', uses: ['u33.portable', 'u33.eteint'], distract: ['éteinte', 'allumé'] },
        { fr: 'Je lis un courriel.', en: 'I read an email.', uses: ['u33.courriel'], distract: ['appli', 'écran'] },
        { fr: 'Je cherche sur internet.', en: 'I search on the internet.', uses: ['u33.internet'], distract: ['dans', 'au'] },
        { fr: 'Je recharge la batterie.', en: 'I recharge the battery.', uses: ['u33.recharge', 'u33.batterie'], distract: ['écran', 'film'] }
      ],
      gaps: [
        { fr: 'Mon ___ est éteint.', ans: 'portable', opts: ['appli', 'série'], en: 'My phone is off.', uses: ['u33.portable', 'u33.eteint'] },
        { fr: "L'___ est noir.", ans: 'écran', opts: ['appli', 'courriel'], en: 'The screen is black.', uses: ['u33.ecran'], tags: ['elision'] },
        { fr: 'J\'ouvre une ___.', ans: 'appli', opts: ['écran', 'journal'], en: 'I open an app.', uses: ['u33.appli'], tags: ['gender-agreement'] },
        { fr: 'Je cherche ___ internet.', ans: 'sur', opts: ['dans', 'au'], en: 'I search on the internet.', uses: ['u33.internet'] },
        { fr: 'J\'envoie un ___.', ans: 'courriel', opts: ['écran', 'concert'], en: 'I send an email.', uses: ['u33.courriel'] },
        { fr: 'La ___ est faible.', ans: 'batterie', opts: ['écran', 'appli'], en: 'The battery is low.', uses: ['u33.batterie'], tags: ['gender-agreement'] },
        { fr: 'Mon portable est ___.', ans: 'éteint', opts: ['éteinte', 'éteints'], en: 'My phone is off.', uses: ['u33.eteint'], tags: ['gender-agreement'] },
        { fr: 'Je ___ la batterie.', ans: 'recharge', opts: ['recharges', 'recharger'], en: 'I recharge the battery.', uses: ['u33.recharge'] }
      ],
      chooses: [
        { en: 'My phone is off.', ans: 'Mon portable est éteint.', opts: ['Ma portable est éteinte.', 'Mon portable est éteinte.'], uses: ['u33.eteint'], tags: ['gender-agreement'] },
        { en: 'I open an app.', ans: 'J\'ouvre une appli.', opts: ['J\'ouvre un appli.', 'J\'ouvre une écran.'], uses: ['u33.appli'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as vu mon message ?' }], ans: 'Non, mon portable est éteint.', opts: ['Non, la séance est éteinte.', 'Oui, je joue du portable.'], uses: ['u33.eteint'] },
        { ctx: [{ s: 'Marc', fr: 'Comment tu sais ?' }], ans: 'Je cherche sur internet.', opts: ['Je cherche dans internet.', 'Je joue au internet.'], uses: ['u33.internet'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'le portable', b: 0 }, { t: "l'écran", b: 0 }, { t: 'un courriel', b: 0 }, { t: 'une appli', b: 1 }, { t: 'la batterie', b: 1 }, { t: 'la musique', b: 1 }],
        uses: ['u33.portable', 'u33.ecran', 'u33.courriel', 'u33.appli', 'u33.batterie', 'u33.musique3']
      }],
      speak: ['Mon portable est éteint.', 'Je cherche sur internet.']
    },
    {
      id: 'u33.l5', kind: 'lesson', title: 'Sortie', topic: 'Plan a cinema outing',
      items: ['u33.sortir2', 'u33.reserv2', 'u33.devant', 'u33.heure2', 'u33.trop2', 'u33.autrefilm', 'u33.ensemble2', 'u33.super2'],
      sentences: [
        { fr: 'On sort ce soir ?', en: 'Shall we go out this evening?', uses: ['u33.sortir2'], distract: ['hier', 'matin'] },
        { fr: 'Je réserve deux places.', en: 'I book two seats.', uses: ['u33.reserv2'], distract: ['place', 'un'] },
        { fr: 'On se retrouve devant le cinéma.', en: 'We meet in front of the cinema.', uses: ['u33.devant'], distract: ['dans', 'sous'] },
        { fr: 'On y va ensemble.', en: 'We go there together.', uses: ['u33.ensemble2'], distract: ['en', 'lui'] }
      ],
      gaps: [
        { fr: 'On ___ ce soir ?', ans: 'sort', opts: ['sors', 'sorti'], en: 'Shall we go out this evening?', uses: ['u33.sortir2'] },
        { fr: 'Je ___ deux places.', ans: 'réserve', opts: ['réserves', 'réserver'], en: 'I book two seats.', uses: ['u33.reserv2'] },
        { fr: 'On se retrouve ___ le cinéma.', ans: 'devant', opts: ['dans', 'sous'], en: 'We meet in front of the cinema.', uses: ['u33.devant'], tags: ['prep-place'] },
        { fr: 'La séance est à vingt ___.', ans: 'heures', opts: ['euros', 'films'], en: 'The showing is at eight.', uses: ['u33.heure2'], tags: ['time-telling'] },
        { fr: "C'est ___, dommage.", ans: 'complet', opts: ['complète', 'libre'], en: 'It is sold out, what a shame.', uses: ['u33.trop2'] },
        { fr: 'On prend un ___ film.', ans: 'autre', opts: ['autres', 'même'], en: 'We pick another film.', uses: ['u33.autrefilm'] },
        { fr: 'On ___ va ensemble.', ans: 'y', opts: ['en', 'lui'], en: 'We go there together.', uses: ['u33.ensemble2'], tags: ['pron-yen'] },
        { fr: '___, à ce soir.', ans: 'Super', opts: ['Dommage', 'Complet'], en: 'Great, see you this evening.', uses: ['u33.super2'] }
      ],
      chooses: [
        { en: 'We meet in front of the cinema.', ans: 'On se retrouve devant le cinéma.', opts: ['On se retrouve dans le cinéma, dehors.', 'On se retrouve sous le cinéma.'], uses: ['u33.devant'], tags: ['prep-place'] },
        { en: 'We go there together.', ans: 'On y va ensemble.', opts: ['On en va ensemble.', 'On va y ensemble.'], uses: ['u33.ensemble2'], tags: ['pron-yen'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'On sort ce soir ?' }], ans: 'Oui. Je réserve deux places.', opts: ['Oui, je joue du cinéma.', 'Non, la batterie est un film.'], uses: ['u33.sortir2', 'u33.reserv2'] },
        { ctx: [{ s: 'Marc', fr: 'C\'est complet.' }], ans: 'Dommage. On prend un autre film.', opts: ['Super, on reste dehors sans film.', 'On y va au football.'], uses: ['u33.trop2', 'u33.autrefilm'] }
      ],
      sorts: [{
        q: 'Avant la séance', buckets: ['avant', 'pendant'], tags: ['futur-proche'],
        cards: [{ t: 'réserver', b: 0 }, { t: 'devant le cinéma', b: 0 }, { t: 'deux places', b: 0 }, { t: 'le film', b: 1 }, { t: 'la musique forte', b: 1 }, { t: 'le public', b: 1 }],
        uses: ['u33.reserv2', 'u33.devant', 'u33.film2']
      }],
      speak: ['On sort ce soir ?', 'On se retrouve devant le cinéma.']
    },
    {
      id: 'u33.l6', kind: 'story', title: 'Concert', topic: 'A night out',
      items: ['u33.scene', 'u33.chante2', 'u33.fort', 'u33.applaudit', 'u33.photo2', 'u33.encore2'],
      sentences: [
        { fr: 'Le concert commence.', en: 'The concert starts.', uses: ['u33.scene'], distract: ['fini', 'commencé'] },
        { fr: 'Elle chante en souriant.', en: 'She sings while smiling.', uses: ['u33.chante2'], distract: ['sourire', 'chanté'] },
        { fr: 'La musique est forte.', en: 'The music is loud.', uses: ['u33.fort'], distract: ['fort', 'fortes'] },
        { fr: 'On en veut encore.', en: 'We want more of it.', uses: ['u33.encore2'], distract: ['y', 'le'] }
      ],
      gaps: [
        { fr: 'Le concert ___.', ans: 'commence', opts: ['commences', 'commencer'], en: 'The concert starts.', uses: ['u33.scene'] },
        { fr: 'Elle chante en ___.', ans: 'souriant', opts: ['sourire', 'souri'], en: 'She sings while smiling.', uses: ['u33.chante2'], tags: ['gerondif'] },
        { fr: 'La musique est ___.', ans: 'forte', opts: ['fort', 'forts'], en: 'The music is loud.', uses: ['u33.fort'], tags: ['gender-agreement'] },
        { fr: 'Le public ___.', ans: 'applaudit', opts: ['applaudis', 'applaudi'], en: 'The audience claps.', uses: ['u33.applaudit'] },
        { fr: 'Ali prend une ___.', ans: 'photo', opts: ['photos', 'film'], en: 'Ali takes a photo.', uses: ['u33.photo2'] },
        { fr: 'On ___ veut encore.', ans: 'en', opts: ['y', 'le'], en: 'We want more of it.', uses: ['u33.encore2'], tags: ['pron-yen'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Ça te plaît ?' }], ans: 'Oui. Elle chante en souriant. La musique est forte.', opts: ['Oui, je joue au concert.', 'Non, le journal applaudit.'], uses: ['u33.chante2', 'u33.fort'] },
        { ctx: [{ s: 'Sara', fr: 'Encore ?' }], ans: 'Oui, on en veut encore.', opts: ['Oui, on y veut encore.', 'Oui, on veut en encore pas.'], uses: ['u33.encore2'] }
      ],
      story: {
        title: 'Le concert du soir',
        lines: [
          { s: 'Ali', fr: 'Le concert commence.', en: 'The concert starts.' },
          { s: 'Sara', fr: 'Elle chante en souriant.', en: 'She sings while smiling.' },
          { s: 'Marc', fr: 'La musique est forte.', en: 'The music is loud.' },
          { s: 'Léa', fr: 'Le public applaudit.', en: 'The audience claps.' },
          { s: 'Ali', fr: 'Je prends une photo.', en: 'I take a photo.' },
          { s: 'Sara', fr: 'On en veut encore.', en: 'We want more of it.' }
        ],
        qs: [
          { q: 'Elle chante comment ?', ans: 'En souriant.', opts: ['En conduisant.', 'Sans musique.'], lines: [1] },
          { q: 'La musique est douce ?', ans: 'Non, elle est forte.', opts: ['Oui.', 'Il n\'y a pas de musique.'], lines: [2] },
          { q: 'Ils en veulent encore ?', ans: 'Oui.', opts: ['Non.', 'Ils partent avant.'], lines: [5] }
        ]
      },
      speak: ['Elle chante en souriant.', 'On en veut encore.']
    },
    { id: 'u33.d2', kind: 'drill', title: 'Sprint en', domain: 'b33ger' },
    { id: 'u33.cp', kind: 'checkpoint', title: 'Boss sortie' }
  ]
};

/* ============ UNIT 34 — Émotions, caractère et relations ============ */
const U34 = 'u34';

I(U34, 'u34.content', 'Je suis content.', 'I am glad. (man)', { tags: ['emotions', 'gender-agreement'], why: 'content agrees with the person: content / contente.', introducedIn: 'u34.l1' });
I(U34, 'u34.contente', 'Léa est contente.', 'Léa is glad.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l1' });
I(U34, 'u34.triste', 'Il est triste.', 'He is sad.', { tags: ['emotions'], introducedIn: 'u34.l1' });
I(U34, 'u34.fache', 'Marc est fâché.', 'Marc is angry.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l1' });
I(U34, 'u34.fachee', 'Elle est fâchée.', 'She is angry.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l1' });
I(U34, 'u34.surpris', 'Je suis surpris.', 'I am surprised. (man)', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l1' });
I(U34, 'u34.surprise', 'Elle est surprise.', 'She is surprised.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l1' });
I(U34, 'u34.calme2', 'Reste calme.', 'Stay calm.', { tags: ['emotions', 'imperatif'], introducedIn: 'u34.l1' });

I(U34, 'u34.peur', "J'ai peur.", 'I am afraid.', { tags: ['emotions', 'etre-avoir'], why: 'Fear, shame and envy use avoir: j\'ai peur, j\'ai honte, j\'ai envie.', introducedIn: 'u34.l2' });
I(U34, 'u34.honte', "J'ai honte.", 'I am ashamed.', { tags: ['emotions', 'etre-avoir'], introducedIn: 'u34.l2' });
I(U34, 'u34.envie', "J'ai envie de sortir.", 'I feel like going out.', { tags: ['emotions'], introducedIn: 'u34.l2' });
I(U34, 'u34.colere', 'Elle est en colère.', 'She is angry. (expression)', { tags: ['emotions'], why: 'en colère does not agree: colère is a noun.', introducedIn: 'u34.l2' });
I(U34, 'u34.sens', 'Je me sens bien.', 'I feel well.', { tags: ['emotions', 'pronominal'], introducedIn: 'u34.l2' });
I(U34, 'u34.mal3', 'Je me sens mal.', 'I feel unwell.', { tags: ['emotions', 'pronominal'], introducedIn: 'u34.l2' });
I(U34, 'u34.peur2', 'Tu as peur du noir ?', 'Are you afraid of the dark?', { tags: ['emotions', 'question-forms'], introducedIn: 'u34.l2' });
I(U34, 'u34.rassure', 'Ne t\'inquiète pas.', 'Do not worry.', { tags: ['emotions', 'imperatif', 'tu-vous'], introducedIn: 'u34.l2' });

I(U34, 'u34.gentil2', 'Il est gentil.', 'He is kind.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l3' });
I(U34, 'u34.gentille', 'Elle est gentille.', 'She is kind.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l3' });
I(U34, 'u34.timide', 'Il est timide.', 'He is shy.', { tags: ['emotions'], introducedIn: 'u34.l3' });
I(U34, 'u34.genereux', 'Il est généreux.', 'He is generous.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l3' });
I(U34, 'u34.genereuse', 'Elle est généreuse.', 'She is generous.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l3' });
I(U34, 'u34.patient', 'Soyez patient.', 'Be patient. (polite, man)', { tags: ['emotions', 'imperatif', 'tu-vous'], introducedIn: 'u34.l3' });
I(U34, 'u34.drole2', 'Elle est drôle.', 'She is funny.', { tags: ['emotions'], introducedIn: 'u34.l3' });
I(U34, 'u34.caractere', 'le caractère', 'the personality', N('m', { pic: '🙂', tags: ['gender-agreement', 'emotions'], introducedIn: 'u34.l3' }));

I(U34, 'u34.mieux4', 'Elle chante mieux que lui.', 'She sings better than he does.', { tags: ['adv-comp'], why: 'mieux compares a verb. meilleur compares a noun.', introducedIn: 'u34.l4' });
I(U34, 'u34.vite', 'Il court plus vite que moi.', 'He runs faster than I do.', { tags: ['adv-comp'], introducedIn: 'u34.l4' });
I(U34, 'u34.aussibien', 'Tu parles aussi bien que Léa.', 'You speak as well as Léa.', { tags: ['adv-comp'], introducedIn: 'u34.l4' });
I(U34, 'u34.moinsfort', 'Parle moins fort.', 'Speak less loudly.', { tags: ['adv-comp', 'imperatif'], introducedIn: 'u34.l4' });
I(U34, 'u34.pire3', 'Il chante pire que moi.', 'He sings worse than I do.', { tags: ['adv-comp'], introducedIn: 'u34.l4' });
I(U34, 'u34.mieuxque', "C'est mieux ainsi.", 'It is better this way.', { tags: ['adv-comp'], introducedIn: 'u34.l4' });
I(U34, 'u34.tropvite', 'Tu parles trop vite.', 'You speak too fast.', { tags: ['adv-comp'], introducedIn: 'u34.l4' });
I(U34, 'u34.doucement', 'Parle plus doucement.', 'Speak more gently.', { tags: ['adv-comp', 'imperatif'], introducedIn: 'u34.l4' });

I(U34, 'u34.ecoute', 'Je t\'écoute.', 'I am listening to you.', { tags: ['emotions', 'tu-vous'], introducedIn: 'u34.l5' });
I(U34, 'u34.ca2', 'Ça va aller.', 'It is going to be all right.', { tags: ['futur-proche', 'emotions'], introducedIn: 'u34.l5' });
I(U34, 'u34.la2', 'Je suis là.', 'I am here.', { tags: ['emotions', 'presence'], introducedIn: 'u34.l5' });
I(U34, 'u34.parler2', 'Tu veux en parler ?', 'Do you want to talk about it?', { tags: ['pron-yen', 'question-forms'], introducedIn: 'u34.l5' });
I(U34, 'u34.calin', 'Je te comprends.', 'I understand you.', { tags: ['emotions', 'tu-vous'], introducedIn: 'u34.l5' });
I(U34, 'u34.merci7', 'Merci d\'être là.', 'Thank you for being here.', { tags: ['emotions'], introducedIn: 'u34.l5' });
I(U34, 'u34.mieux5', 'Je me sens mieux.', 'I feel better.', { tags: ['emotions', 'adv-comp'], introducedIn: 'u34.l5' });
I(U34, 'u34.ami4', 'Un ami vrai.', 'A true friend.', { tags: ['emotions', 'gender-agreement'], introducedIn: 'u34.l5' });

I(U34, 'u34.pleure', 'Sara pleure.', 'Sara is crying.', { tags: ['emotions'], introducedIn: 'u34.l6' });
I(U34, 'u34.peur3', 'Elle a peur de l\'examen de demain.', 'She is afraid of tomorrow\'s test.', { tags: ['emotions'], introducedIn: 'u34.l6' });
I(U34, 'u34.ali2', 'Ali reste calme.', 'Ali stays calm.', { tags: ['emotions'], introducedIn: 'u34.l6' });
I(U34, 'u34.parle3', 'Ils en parlent.', 'They talk about it.', { tags: ['pron-yen'], introducedIn: 'u34.l6' });
I(U34, 'u34.sourire2', 'Elle sourit enfin.', 'She smiles at last.', { tags: ['emotions', 'connecteurs'], introducedIn: 'u34.l6' });
I(U34, 'u34.mieux6', 'Elle se sent mieux.', 'She feels better.', { tags: ['emotions'], introducedIn: 'u34.l6' });

const unit34 = {
  id: 'u34', title: 'Émotions, caractère et relations', emoji: '💛', topic: 'Feelings, personality, and comforting a friend',
  can: 'Je peux dire comment je me sens, décrire un caractère, et réconforter un ami.',
  classRef: 'A2 · curriculum map',
  guide: {
    notes: [
      'être + adjective, and the adjective agrees: content / contente, fâché / fâchée, surpris / surprise, gentil / gentille, généreux / généreuse.',
      'avoir for some feelings: j\'ai peur, j\'ai honte, j\'ai envie. être en colère does not change.',
      'je me sens bien, je me sens mal, je me sens mieux.',
      'Adverbs: mieux, plus vite, aussi bien, moins fort, plus doucement. mieux goes with a verb, meilleur with a noun.'
    ],
    edito: 'Édito A2 — émotions (chapter reference only).'
  },
  nodes: [
    {
      id: 'u34.l1', kind: 'lesson', title: 'Content', topic: 'Glad, sad, angry, surprised',
      items: ['u34.content', 'u34.contente', 'u34.triste', 'u34.fache', 'u34.fachee', 'u34.surpris', 'u34.surprise', 'u34.calme2'],
      sentences: [
        { fr: 'Je suis content.', en: 'I am glad. (man)', uses: ['u34.content'], distract: ['contente', 'contents'] },
        { fr: 'Léa est contente.', en: 'Léa is glad.', uses: ['u34.contente'], distract: ['content', 'contents'] },
        { fr: 'Elle est fâchée.', en: 'She is angry.', uses: ['u34.fachee'], distract: ['fâché', 'fâchés'] },
        { fr: 'Elle est surprise.', en: 'She is surprised.', uses: ['u34.surprise'], distract: ['surpris', 'surprises'] }
      ],
      gaps: [
        { fr: 'Je suis ___. (Ali)', ans: 'content', opts: ['contente', 'contents'], en: 'I am glad. (Ali)', uses: ['u34.content'], tags: ['gender-agreement'] },
        { fr: 'Léa est ___.', ans: 'contente', opts: ['content', 'contents'], en: 'Léa is glad.', uses: ['u34.contente'], tags: ['gender-agreement'] },
        { fr: 'Il est ___.', ans: 'triste', opts: ['tristes', 'content'], en: 'He is sad.', uses: ['u34.triste'] },
        { fr: 'Marc est ___.', ans: 'fâché', opts: ['fâchée', 'fâchés'], en: 'Marc is angry.', uses: ['u34.fache'], tags: ['gender-agreement'] },
        { fr: 'Elle est ___.', ans: 'fâchée', opts: ['fâché', 'fâchés'], en: 'She is angry.', uses: ['u34.fachee'], tags: ['gender-agreement'] },
        { fr: 'Je suis ___. (Ali)', ans: 'surpris', opts: ['surprise', 'surprises'], en: 'I am surprised. (Ali)', uses: ['u34.surpris'], tags: ['gender-agreement'] },
        { fr: 'Elle est ___.', ans: 'surprise', opts: ['surpris', 'surprises'], en: 'She is surprised.', uses: ['u34.surprise'], tags: ['gender-agreement'] },
        { fr: 'Reste ___.', ans: 'calme', opts: ['calmes', 'calmée'], en: 'Stay calm.', uses: ['u34.calme2'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'Léa is glad.', ans: 'Léa est contente.', opts: ['Léa est content.', 'Léa est contents.'], uses: ['u34.contente'], tags: ['gender-agreement'] },
        { en: 'She is surprised.', ans: 'Elle est surprise.', opts: ['Elle est surpris.', 'Elle est surprises.'], uses: ['u34.surprise'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu es content ?' }], ans: 'Oui, je suis content.', opts: ['Oui, je suis contente, Ali.', 'Oui, j\'ai content.'], uses: ['u34.content'] },
        { ctx: [{ s: 'Marc', fr: 'Léa est fâchée ?' }], ans: 'Oui, elle est fâchée.', opts: ['Oui, elle est fâché.', 'Oui, elle a fâchée.'], uses: ['u34.fachee'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'content', b: 0 }, { t: 'fâché', b: 0 }, { t: 'surpris', b: 0 }, { t: 'contente', b: 1 }, { t: 'fâchée', b: 1 }, { t: 'surprise', b: 1 }],
        uses: ['u34.content', 'u34.fache', 'u34.surpris', 'u34.contente', 'u34.fachee', 'u34.surprise']
      }],
      speak: ['Je suis content.', 'Léa est contente.']
    },
    {
      id: 'u34.l2', kind: 'lesson', title: 'Peur', topic: 'avoir or être for feelings',
      items: ['u34.peur', 'u34.honte', 'u34.envie', 'u34.colere', 'u34.sens', 'u34.mal3', 'u34.peur2', 'u34.rassure'],
      sentences: [
        { fr: "J'ai peur.", en: 'I am afraid.', uses: ['u34.peur'], distract: ['suis', 'es'] },
        { fr: "J'ai honte.", en: 'I am ashamed.', uses: ['u34.honte'], distract: ['suis', 'ai pas'] },
        { fr: 'Elle est en colère.', en: 'She is angry.', uses: ['u34.colere'], distract: ['a', 'colères'] },
        { fr: 'Je me sens bien.', en: 'I feel well.', uses: ['u34.sens'], distract: ['sens pas', 'suis sens'] }
      ],
      gaps: [
        { fr: "J'___ peur.", ans: 'ai', opts: ['suis', 'es'], en: 'I am afraid.', uses: ['u34.peur'], tags: ['etre-avoir'] },
        { fr: "J'___ honte.", ans: 'ai', opts: ['suis', 'as'], en: 'I am ashamed.', uses: ['u34.honte'], tags: ['etre-avoir'] },
        { fr: "J'ai ___ de sortir.", ans: 'envie', opts: ['peur', 'honte'], en: 'I feel like going out.', uses: ['u34.envie'] },
        { fr: 'Elle est en ___.', ans: 'colère', opts: ['colères', 'fâchée'], en: 'She is angry.', uses: ['u34.colere'], tags: ['emotions'] },
        { fr: 'Je me ___ bien.', ans: 'sens', opts: ['sent', 'sens pas'], en: 'I feel well.', uses: ['u34.sens'], tags: ['pronominal'] },
        { fr: 'Je me sens ___.', ans: 'mal', opts: ['male', 'mals'], en: 'I feel unwell.', uses: ['u34.mal3'] },
        { fr: 'Tu as peur ___ noir ?', ans: 'du', opts: ['de le', 'de la'], en: 'Are you afraid of the dark?', uses: ['u34.peur2'], tags: ['contraction-a'] },
        { fr: 'Ne t\'___ pas.', ans: 'inquiète', opts: ['inquiètes', 'inquiéter'], en: 'Do not worry. (to Léa)', uses: ['u34.rassure'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'I am afraid.', ans: "J'ai peur.", opts: ['Je suis peur.', 'J\'ai peur e.'], uses: ['u34.peur'], tags: ['etre-avoir'] },
        { en: 'She is angry.', ans: 'Elle est en colère.', opts: ['Elle a en colère.', 'Elle est en colères.'], uses: ['u34.colere'], tags: ['emotions'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as peur ?' }], ans: "Un peu. Mais je me sens bien avec toi.", opts: ['Je suis peur.', 'J\'ai colère.'], uses: ['u34.peur', 'u34.sens'] },
        { ctx: [{ s: 'Léa', fr: 'Je suis en colère.' }], ans: 'Ne t\'inquiète pas. Je suis là.', opts: ['Aie honte.', 'Tu es colère.'], uses: ['u34.rassure', 'u34.colere'] }
      ],
      sorts: [{
        q: 'avoir ou être ?', buckets: ['avoir', 'être'], tags: ['etre-avoir'],
        cards: [{ t: '… peur', b: 0 }, { t: '… honte', b: 0 }, { t: '… envie', b: 0 }, { t: '… en colère', b: 1 }, { t: '… content', b: 1 }, { t: '… triste', b: 1 }],
        uses: ['u34.peur', 'u34.honte', 'u34.envie', 'u34.colere', 'u34.content', 'u34.triste']
      }],
      speak: ["J'ai peur.", 'Je me sens bien.']
    },
    { id: 'u34.d1', kind: 'drill', title: 'Sprint peur', domain: 'b34peur' },
    {
      id: 'u34.l3', kind: 'lesson', title: 'Gentil', topic: 'What someone is like',
      items: ['u34.gentil2', 'u34.gentille', 'u34.timide', 'u34.genereux', 'u34.genereuse', 'u34.patient', 'u34.drole2', 'u34.caractere'],
      sentences: [
        { fr: 'Il est gentil.', en: 'He is kind.', uses: ['u34.gentil2'], distract: ['gentille', 'gentils'] },
        { fr: 'Elle est généreuse.', en: 'She is generous.', uses: ['u34.genereuse'], distract: ['généreux', 'généreuses'] },
        { fr: 'Il est timide.', en: 'He is shy.', uses: ['u34.timide'], distract: ['timides', 'fort'] },
        { fr: 'Elle est drôle.', en: 'She is funny.', uses: ['u34.drole2'], distract: ['drôles', 'triste'] }
      ],
      gaps: [
        { fr: 'Il est ___.', ans: 'gentil', opts: ['gentille', 'gentils'], en: 'He is kind.', uses: ['u34.gentil2'], tags: ['gender-agreement'] },
        { fr: 'Elle est ___.', ans: 'gentille', opts: ['gentil', 'gentilles'], en: 'She is kind.', uses: ['u34.gentille'], tags: ['gender-agreement'] },
        { fr: 'Il est ___.', ans: 'timide', opts: ['timides', 'timidée'], en: 'He is shy.', uses: ['u34.timide'] },
        { fr: 'Il est ___.', ans: 'généreux', opts: ['généreuse', 'généreuxs'], en: 'He is generous.', uses: ['u34.genereux'], tags: ['gender-agreement'] },
        { fr: 'Elle est ___.', ans: 'généreuse', opts: ['généreux', 'généreuses'], en: 'She is generous.', uses: ['u34.genereuse'], tags: ['gender-agreement'] },
        { fr: 'Soyez ___. (à Marc)', ans: 'patient', opts: ['patiente', 'patients'], en: 'Be patient. (to Marc)', uses: ['u34.patient'], tags: ['tu-vous'] },
        { fr: 'Elle est ___.', ans: 'drôle', opts: ['drôles', 'triste'], en: 'She is funny.', uses: ['u34.drole2'] },
        { fr: 'Le ___ est calme.', ans: 'caractère', opts: ['peur', 'honte'], en: 'The personality is calm.', uses: ['u34.caractere'] }
      ],
      chooses: [
        { en: 'She is generous.', ans: 'Elle est généreuse.', opts: ['Elle est généreux.', 'Elle a généreuse.'], uses: ['u34.genereuse'], tags: ['gender-agreement'] },
        { en: 'She is kind.', ans: 'Elle est gentille.', opts: ['Elle est gentil.', 'Elle est gentilles.'], uses: ['u34.gentille'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Marc est comment ?' }], ans: 'Il est gentil, mais timide.', opts: ['Il est gentille.', 'Il a timide.'], uses: ['u34.gentil2', 'u34.timide'] },
        { ctx: [{ s: 'Léa', fr: 'Et moi ?' }], ans: 'Tu es drôle et généreuse.', opts: ['Tu es drôle et généreux.', 'Tu as drôle.'], uses: ['u34.drole2', 'u34.genereuse'] }
      ],
      sorts: [{
        q: 'Il ou elle ?', buckets: ['il', 'elle'], tags: ['gender-agreement'],
        cards: [{ t: 'gentil', b: 0 }, { t: 'généreux', b: 0 }, { t: 'patient', b: 0 }, { t: 'gentille', b: 1 }, { t: 'généreuse', b: 1 }, { t: 'drôle', b: 1 }],
        uses: ['u34.gentil2', 'u34.genereux', 'u34.patient', 'u34.gentille', 'u34.genereuse', 'u34.drole2']
      }],
      speak: ['Il est gentil.', 'Elle est généreuse.']
    },
    {
      id: 'u34.l4', kind: 'lesson', title: 'Mieux', topic: 'Compare how people do something',
      items: ['u34.mieux4', 'u34.vite', 'u34.aussibien', 'u34.moinsfort', 'u34.pire3', 'u34.mieuxque', 'u34.tropvite', 'u34.doucement'],
      sentences: [
        { fr: 'Elle chante mieux que lui.', en: 'She sings better than he does.', uses: ['u34.mieux4'], distract: ['meilleur', 'bien'] },
        { fr: 'Il court plus vite que moi.', en: 'He runs faster than I do.', uses: ['u34.vite'], distract: ['vitement', 'meilleur'] },
        { fr: 'Tu parles aussi bien que Léa.', en: 'You speak as well as Léa.', uses: ['u34.aussibien'], distract: ['mieux', 'bon'] },
        { fr: 'Parle moins fort.', en: 'Speak less loudly.', uses: ['u34.moinsfort'], distract: ['plus', 'forte'] }
      ],
      gaps: [
        { fr: 'Elle chante ___ que lui.', ans: 'mieux', opts: ['meilleur', 'bien'], en: 'She sings better than he does.', uses: ['u34.mieux4'], tags: ['adv-comp'] },
        { fr: 'Il court plus ___ que moi.', ans: 'vite', opts: ['vites', 'meilleur'], en: 'He runs faster than I do.', uses: ['u34.vite'], tags: ['adv-comp'] },
        { fr: 'Tu parles aussi ___ que Léa.', ans: 'bien', opts: ['bon', 'mieux'], en: 'You speak as well as Léa.', uses: ['u34.aussibien'], tags: ['adv-comp'] },
        { fr: 'Parle moins ___.', ans: 'fort', opts: ['forte', 'forts'], en: 'Speak less loudly.', uses: ['u34.moinsfort'], tags: ['adv-comp'] },
        { fr: 'Il chante ___ que moi.', ans: 'pire', opts: ['mieux', 'meilleur'], en: 'He sings worse than I do.', uses: ['u34.pire3'] },
        { fr: "C'est ___ ainsi.", ans: 'mieux', opts: ['meilleur', 'bon'], en: 'It is better this way.', uses: ['u34.mieuxque'], tags: ['adv-comp'] },
        { fr: 'Tu parles trop ___.', ans: 'vite', opts: ['vites', 'bien'], en: 'You speak too fast.', uses: ['u34.tropvite'] },
        { fr: 'Parle plus ___.', ans: 'doucement', opts: ['douce', 'doux'], en: 'Speak more gently.', uses: ['u34.doucement'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'She sings better than he does.', ans: 'Elle chante mieux que lui.', opts: ['Elle chante meilleur que lui.', 'Elle chante plus bon que lui.'], uses: ['u34.mieux4'], tags: ['adv-comp'] },
        { en: 'Speak less loudly.', ans: 'Parle moins fort.', opts: ['Parle moins forte.', 'Parle moins forts.'], uses: ['u34.moinsfort'], tags: ['adv-comp'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Je chante mal.' }], ans: 'Non. Tu chantes aussi bien que Léa.', opts: ['Non. Tu chantes meilleur.', 'Non. Tu es plus vite.'], uses: ['u34.aussibien'] },
        { ctx: [{ s: 'Marc', fr: 'Je parle trop vite ?' }], ans: 'Oui. Parle plus doucement.', opts: ['Oui. Parle plus douce.', 'Oui. Chante meilleur.'], uses: ['u34.tropvite', 'u34.doucement'] }
      ],
      sorts: [{
        q: 'Avec un verbe ou un nom ?', buckets: ['verbe (mieux)', 'nom (meilleur)'], tags: ['adv-comp'],
        cards: [{ t: 'chante mieux', b: 0 }, { t: 'court plus vite', b: 0 }, { t: 'parle aussi bien', b: 0 }, { t: 'le meilleur film', b: 1 }, { t: 'le meilleur café', b: 1 }, { t: 'c\'est mieux ainsi', b: 0 }],
        uses: ['u34.mieux4', 'u34.vite', 'u34.aussibien', 'u34.mieuxque']
      }],
      speak: ['Elle chante mieux que lui.', 'Parle moins fort.']
    },
    {
      id: 'u34.l5', kind: 'lesson', title: 'Ami', topic: 'Comfort a friend',
      items: ['u34.ecoute', 'u34.ca2', 'u34.la2', 'u34.parler2', 'u34.calin', 'u34.merci7', 'u34.mieux5', 'u34.ami4'],
      sentences: [
        { fr: 'Je t\'écoute.', en: 'I am listening to you.', uses: ['u34.ecoute'], distract: ['vous', 'écoutes'] },
        { fr: 'Ça va aller.', en: 'It is going to be all right.', uses: ['u34.ca2'], distract: ['va pas', 'allé'] },
        { fr: 'Tu veux en parler ?', en: 'Do you want to talk about it?', uses: ['u34.parler2'], distract: ['y', 'le'] },
        { fr: 'Je me sens mieux.', en: 'I feel better.', uses: ['u34.mieux5'], distract: ['meilleur', 'mal'] }
      ],
      gaps: [
        { fr: 'Je t\'___.', ans: 'écoute', opts: ['écoutes', 'écouter'], en: 'I am listening to you.', uses: ['u34.ecoute'] },
        { fr: 'Ça va ___.', ans: 'aller', opts: ['allé', 'vas'], en: 'It is going to be all right.', uses: ['u34.ca2'], tags: ['futur-proche'] },
        { fr: 'Je suis ___.', ans: 'là', opts: ['ici', 'loin'], en: 'I am here.', uses: ['u34.la2'], tags: ['presence'] },
        { fr: 'Tu veux ___ parler ?', ans: 'en', opts: ['y', 'le'], en: 'Do you want to talk about it?', uses: ['u34.parler2'], tags: ['pron-yen'] },
        { fr: 'Je te ___.', ans: 'comprends', opts: ['comprend', 'compris'], en: 'I understand you.', uses: ['u34.calin'] },
        { fr: 'Merci d\'être ___.', ans: 'là', opts: ['ici', 'loin'], en: 'Thank you for being here.', uses: ['u34.merci7'] },
        { fr: 'Je me sens ___.', ans: 'mieux', opts: ['meilleur', 'mal'], en: 'I feel better.', uses: ['u34.mieux5'], tags: ['adv-comp'] },
        { fr: 'Un ami ___.', ans: 'vrai', opts: ['vraie', 'vrais'], en: 'A true friend.', uses: ['u34.ami4'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'A true friend.', ans: 'Un ami vrai.', opts: ['Un ami vraie.', 'Une ami vrai.'], uses: ['u34.ami4'], tags: ['gender-agreement'] },
        { en: 'Do you want to talk about it?', ans: 'Tu veux en parler ?', opts: ['Tu veux y parler ?', 'Tu veux parler en ?'], uses: ['u34.parler2'], tags: ['pron-yen'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Je suis triste.' }], ans: 'Je t\'écoute. Ça va aller.', opts: ['J\'ai peur de toi.', 'Parle plus fort.'], uses: ['u34.ecoute', 'u34.ca2'] },
        { ctx: [{ s: 'Léa', fr: 'Merci d\'être là.' }], ans: 'Je me sens mieux.', opts: ['Je me sens meilleur.', 'J\'ai honte de toi.'], uses: ['u34.mieux5'] }
      ],
      sorts: [{
        q: 'Réconfort ou peur ?', buckets: ['réconfort', 'peur'], tags: ['emotions'],
        cards: [{ t: 'je t\'écoute', b: 0 }, { t: 'ça va aller', b: 0 }, { t: 'je suis là', b: 0 }, { t: "j'ai peur", b: 1 }, { t: "j'ai honte", b: 1 }, { t: 'en colère', b: 1 }],
        uses: ['u34.ecoute', 'u34.ca2', 'u34.la2', 'u34.peur', 'u34.honte', 'u34.colere']
      }],
      speak: ['Je t\'écoute.', 'Ça va aller.']
    },
    {
      id: 'u34.l6', kind: 'story', title: 'Calme', topic: 'Sara is worried',
      items: ['u34.pleure', 'u34.peur3', 'u34.ali2', 'u34.parle3', 'u34.sourire2', 'u34.mieux6'],
      sentences: [
        { fr: 'Sara pleure.', en: 'Sara is crying.', uses: ['u34.pleure'], distract: ['rit', 'sourit'] },
        { fr: 'Elle a peur de demain.', en: 'She is afraid of tomorrow.', uses: ['u34.peur3'], distract: ['est', 'honte'] },
        { fr: 'Ali reste calme.', en: 'Ali stays calm.', uses: ['u34.ali2'], distract: ['calmes', 'fâché'] },
        { fr: 'Elle se sent mieux.', en: 'She feels better.', uses: ['u34.mieux6'], distract: ['mal', 'pire'] }
      ],
      gaps: [
        { fr: 'Sara ___.', ans: 'pleure', opts: ['pleures', 'pleurer'], en: 'Sara is crying.', uses: ['u34.pleure'] },
        { fr: 'Elle a ___ de demain.', ans: 'peur', opts: ['honte', 'envie'], en: 'She is afraid of tomorrow.', uses: ['u34.peur3'], tags: ['emotions'] },
        { fr: 'Ali reste ___.', ans: 'calme', opts: ['calmes', 'fâché'], en: 'Ali stays calm.', uses: ['u34.ali2'] },
        { fr: 'Ils en ___.', ans: 'parlent', opts: ['parle', 'parlé'], en: 'They talk about it.', uses: ['u34.parle3'], tags: ['pron-yen'] },
        { fr: 'Elle ___ enfin.', ans: 'sourit', opts: ['souris', 'souri'], en: 'She smiles at last.', uses: ['u34.sourire2'] },
        { fr: 'Elle se sent ___.', ans: 'mieux', opts: ['mal', 'meilleure'], en: 'She feels better.', uses: ['u34.mieux6'], tags: ['adv-comp'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Sara pleure ?' }], ans: 'Oui. Elle a peur de demain. Ali reste calme.', opts: ['Oui. Elle est content.', 'Non. Elle chante mieux.'], uses: ['u34.pleure', 'u34.peur3', 'u34.ali2'] },
        { ctx: [{ s: 'Léa', fr: 'Et après ?' }], ans: 'Ils en parlent. Elle se sent mieux.', opts: ['Ils y parlent le noir.', 'Elle se sent meilleur.'], uses: ['u34.parle3', 'u34.mieux6'] }
      ],
      story: {
        title: 'Sara a peur',
        lines: [
          { s: 'Marc', fr: 'Sara pleure.', en: 'Sara is crying.' },
          { s: 'Léa', fr: 'Elle a peur de demain.', en: 'She is afraid of tomorrow.' },
          { s: 'Ali', fr: 'Je reste calme. Je t\'écoute.', en: 'I stay calm. I am listening to you.' },
          { s: 'Sara', fr: 'Merci. On peut en parler ?', en: 'Thank you. Can we talk about it?' },
          { s: 'Ali', fr: 'Oui. Ça va aller.', en: 'Yes. It is going to be all right.' },
          { s: 'Léa', fr: 'Elle sourit. Elle se sent mieux.', en: 'She smiles. She feels better.' }
        ],
        qs: [
          { q: 'Sara a peur de quoi ?', ans: 'De demain.', opts: ['Du train.', 'De la musique.'], lines: [1] },
          { q: 'Ali crie ?', ans: 'Non, il reste calme.', opts: ['Oui.', 'Il est fâché.'], lines: [2] },
          { q: 'À la fin, Sara se sent comment ?', ans: 'Mieux.', opts: ['Mal.', 'En colère.'], lines: [5] }
        ]
      },
      speak: ['Sara pleure.', 'Elle se sent mieux.']
    },
    { id: 'u34.d2', kind: 'drill', title: 'Sprint mieux', domain: 'b34mieux' },
    { id: 'u34.cp', kind: 'checkpoint', title: 'Boss ami' }
  ]
};

/* ============ UNIT 35 — Voyages et récits de voyage ============ */
const U35 = 'u35';
const SRC35 = 'original A2 travel story; journey theme only, no Verne text copied';

I(U35, 'u35.valise', 'la valise', 'the suitcase', N('f', { pic: '🧳', tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l1' }));
I(U35, 'u35.bagage', 'le bagage', 'the luggage', N('m', { pic: '🎒', tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l1' }));
I(U35, 'u35.billet3', 'le billet', 'the ticket', N('m', { pic: '🎫', tags: ['gender-agreement'], introducedIn: 'u35.l1' }));
I(U35, 'u35.quai', 'le quai', 'the platform', N('m', { pic: '🚉', tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l1' }));
I(U35, 'u35.retard', 'le retard', 'the delay', N('m', { pic: '⏱️', tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l1' }));
I(U35, 'u35.perdu3', 'Ma valise est perdue.', 'My suitcase is lost.', { tags: ['gender-agreement', 'poss-gender'], source: SRC35, introducedIn: 'u35.l1' });
I(U35, 'u35.controle', 'le contrôle des billets', 'the ticket check', N('m', { tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l1' }));
I(U35, 'u35.place2', 'la place 12', 'seat 12', N('f', { tags: ['gender-agreement', 'num-phone-price'], introducedIn: 'u35.l1' }));

I(U35, 'u35.etait2', 'Il faisait nuit.', 'It was night-time.', { tags: ['imparfait'], source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.attendait', 'J\'attendais sur le quai.', 'I was waiting on the platform.', { tags: ['imparfait'], source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.arrive2', 'Le train est arrivé en retard.', 'The train arrived late.', { tags: ['passe-etre'], source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.monte', 'Je suis monté vite.', 'I got on quickly. (man)', { tags: ['passe-etre'], source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.montee', 'Elle est montée aussi.', 'She got on too.', { tags: ['passe-etre', 'gender-agreement'], source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.soudain2', 'Soudain, j\'ai vu ma valise.', 'Suddenly, I saw my suitcase.', { tags: ['passe-avoir', 'connecteurs'], source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.parti2', 'Le train était déjà parti.', 'The train had already left.', { tags: ['pqp'], why: 'The plus-que-parfait is an earlier past: the train left before another past moment.', source: SRC35, introducedIn: 'u35.l2' });
I(U35, 'u35.quand2', 'Quand je suis arrivé, il était parti.', 'When I arrived, it had left.', { tags: ['pqp', 'passe-etre'], source: SRC35, introducedIn: 'u35.l2' });

I(U35, 'u35.avais', "J'avais déjà réservé.", 'I had already booked.', { tags: ['pqp'], source: SRC35, introducedIn: 'u35.l3' });
I(U35, 'u35.avait', 'Elle avait perdu son sac.', 'She had lost her bag.', { tags: ['pqp'], source: SRC35, introducedIn: 'u35.l3' });
I(U35, 'u35.avions', 'Nous avions pris le mauvais train.', 'We had taken the wrong train.', { tags: ['pqp'], source: SRC35, introducedIn: 'u35.l3' });
I(U35, 'u35.etaitparti', 'Le film avait commencé.', 'The film had started.', { tags: ['pqp'], source: SRC35, introducedIn: 'u35.l3' });
I(U35, 'u35.etais2', "J'étais déjà sorti.", 'I had already gone out. (man)', { tags: ['pqp', 'passe-etre'], source: SRC35, introducedIn: 'u35.l3' });
I(U35, 'u35.etaisortie', 'Elle était déjà sortie.', 'She had already gone out.', { tags: ['pqp', 'gender-agreement'], source: SRC35, introducedIn: 'u35.l3' });
I(U35, 'u35.deja', 'déjà', 'already', { kind: 'word', tags: ['pqp'], introducedIn: 'u35.l3' });
I(U35, 'u35.avant2', 'avant mon arrivée', 'before I arrived', { kind: 'word', tags: ['pqp'], source: SRC35, introducedIn: 'u35.l3' });

I(U35, 'u35.perdu4', 'J\'ai perdu ma valise.', 'I have lost my suitcase.', { tags: ['passe-avoir'], source: SRC35, introducedIn: 'u35.l4' });
I(U35, 'u35.bureau', 'le bureau des objets trouvés', 'the lost-property office', N('m', { pic: '🏢', tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l4' }));
I(U35, 'u35.decrire', 'Elle est bleue.', 'It is blue. (the suitcase)', { tags: ['adj-colour-agreement'], source: SRC35, introducedIn: 'u35.l4' });
I(U35, 'u35.petite', 'Elle est petite.', 'It is small. (feminine)', { tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l4' });
I(U35, 'u35.nom2', 'Voici mon nom.', 'Here is my name.', { tags: ['poss-gender'], introducedIn: 'u35.l4' });
I(U35, 'u35.retrouver', 'On va la retrouver.', 'We are going to find it.', { tags: ['futur-proche', 'pron-cod'], source: SRC35, introducedIn: 'u35.l4' });
I(U35, 'u35.form2', 'Je remplis la fiche.', 'I fill in the form.', { tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l4' });
I(U35, 'u35.merci8', 'Merci de votre aide.', 'Thank you for your help.', { tags: ['tu-vous'], introducedIn: 'u35.l4' });

I(U35, 'u35.hotel3', "L'hôtel est loin.", 'The hotel is far.', { tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l5' });
I(U35, 'u35.taxi', 'Je prends un taxi.', 'I take a taxi.', { tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l5' });
I(U35, 'u35.cle', 'Voici la clé.', 'Here is the key.', { tags: ['gender-agreement'], source: SRC35, introducedIn: 'u35.l5' });
I(U35, 'u35.etage', 'C\'est au deuxième étage.', 'It is on the second floor.', { tags: ['contraction-a'], source: SRC35, introducedIn: 'u35.l5' });
I(U35, 'u35.calme3', 'La chambre est calme.', 'The room is quiet.', { tags: ['gender-agreement'], introducedIn: 'u35.l5' });
I(U35, 'u35.fatigue', 'Je suis fatigué.', 'I am tired. (man)', { tags: ['gender-agreement', 'emotions'], introducedIn: 'u35.l5' });
I(U35, 'u35.demain4', 'Demain, je repars.', 'Tomorrow, I set off again.', { tags: ['futur-simple'], source: SRC35, introducedIn: 'u35.l5' });
I(U35, 'u35.histoire2', 'Quelle histoire !', 'What a story!', { tags: ['pqp'], source: SRC35, introducedIn: 'u35.l5' });

I(U35, 'u35.rate2', 'Ali a raté le premier train.', 'Ali missed the first train.', { tags: ['passe-avoir'], source: SRC35, introducedIn: 'u35.l6' });
I(U35, 'u35.deja2', 'Il était déjà parti.', 'It had already left.', { tags: ['pqp'], source: SRC35, introducedIn: 'u35.l6' });
I(U35, 'u35.suivant', 'Il a pris le suivant.', 'He took the next one.', { tags: ['passe-avoir'], source: SRC35, introducedIn: 'u35.l6' });
I(U35, 'u35.valise2', 'Sa valise était sur le quai.', 'His suitcase was on the platform.', { tags: ['imparfait', 'poss-gender'], source: SRC35, introducedIn: 'u35.l6' });
I(U35, 'u35.retrouve', 'Un agent l\'a retrouvée.', 'An agent found it.', { tags: ['passe-avoir', 'gender-agreement'], source: SRC35, introducedIn: 'u35.l6' });
I(U35, 'u35.rit2', 'Ali a ri de soulagement.', 'Ali laughed with relief.', { tags: ['passe-avoir'], source: SRC35, introducedIn: 'u35.l6' });

const unit35 = {
  id: 'u35', title: 'Voyages et récits de voyage', emoji: '🧳', topic: 'A travel story, a delay, and the plus-que-parfait',
  can: 'Je peux raconter un voyage, un retard, une valise perdue, et reconnaître le plus-que-parfait.',
  classRef: 'A2 · curriculum map',
  guide: {
    notes: [
      'In a story, the imparfait sets the scene (j\'attendais, il faisait nuit) and the passé composé marks the event (le train est arrivé).',
      'The plus-que-parfait is an earlier past: j\'avais déjà réservé, le train était déjà parti, elle avait perdu son sac.',
      'Avoir or être is the same choice as in the passé composé, but the auxiliary is in the imparfait.',
      'Lost luggage: la valise, le quai, le bureau des objets trouvés. This story is original. It does not quote Verne.'
    ],
    edito: 'Édito A2 — voyages (chapter reference only).'
  },
  nodes: [
    {
      id: 'u35.l1', kind: 'lesson', title: 'Valise', topic: 'Bags, tickets, platforms',
      items: ['u35.valise', 'u35.bagage', 'u35.billet3', 'u35.quai', 'u35.retard', 'u35.perdu3', 'u35.controle', 'u35.place2'],
      sentences: [
        { fr: 'Ma valise est lourde.', en: 'My suitcase is heavy.', uses: ['u35.valise'], distract: ['mon', 'lourd'] },
        { fr: 'Le train a du retard.', en: 'The train is delayed.', uses: ['u35.retard'], distract: ['quai', 'billet'] },
        { fr: 'Je suis sur le quai.', en: 'I am on the platform.', uses: ['u35.quai'], distract: ['dans', 'sous'] },
        { fr: 'Ma valise est perdue.', en: 'My suitcase is lost.', uses: ['u35.perdu3'], distract: ['perdu', 'perdue pas'] }
      ],
      gaps: [
        { fr: 'Ma ___ est lourde.', ans: 'valise', opts: ['billet', 'quai'], en: 'My suitcase is heavy.', uses: ['u35.valise'], tags: ['gender-agreement'] },
        { fr: 'Le ___ est dans le train.', ans: 'bagage', opts: ['retard', 'quai'], en: 'The luggage is on the train.', uses: ['u35.bagage'] },
        { fr: 'Je montre le ___.', ans: 'billet', opts: ['quai', 'retard'], en: 'I show the ticket.', uses: ['u35.billet3'] },
        { fr: 'J\'attends sur le ___.', ans: 'quai', opts: ['billet', 'taxi'], en: 'I wait on the platform.', uses: ['u35.quai'] },
        { fr: 'Le train a du ___.', ans: 'retard', opts: ['quai', 'bagage'], en: 'The train is delayed.', uses: ['u35.retard'] },
        { fr: 'Ma valise est ___.', ans: 'perdue', opts: ['perdu', 'perdus'], en: 'My suitcase is lost.', uses: ['u35.perdu3'], tags: ['gender-agreement'] },
        { fr: 'Le ___ des billets est ici.', ans: 'contrôle', opts: ['quai', 'retard'], en: 'The ticket check is here.', uses: ['u35.controle'] },
        { fr: 'Je suis à la ___ 12.', ans: 'place', opts: ['valise', 'clé'], en: 'I am in seat 12.', uses: ['u35.place2'], tags: ['num-phone-price'] }
      ],
      chooses: [
        { en: 'My suitcase is lost.', ans: 'Ma valise est perdue.', opts: ['Mon valise est perdu.', 'Ma valise est perdu.'], uses: ['u35.perdu3'], tags: ['gender-agreement'] },
        { en: 'I am on the platform.', ans: 'Je suis sur le quai.', opts: ['Je suis dans le quai.', 'Je suis au quai, sous le train.'], uses: ['u35.quai'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Où est ta valise ?' }], ans: 'Elle est perdue.', opts: ['Il est perdu.', 'Le quai est une valise.'], uses: ['u35.perdu3'] },
        { ctx: [{ s: 'Marc', fr: 'Le train ?' }], ans: 'Il a du retard. J\'attends sur le quai.', opts: ['Il a du quai.', 'Je suis le retard.'], uses: ['u35.retard', 'u35.quai'] }
      ],
      sorts: [{
        q: 'Objet ou lieu ?', buckets: ['objet', 'lieu'], tags: ['gender-agreement'],
        cards: [{ t: 'la valise', b: 0 }, { t: 'le billet', b: 0 }, { t: 'le bagage', b: 0 }, { t: 'le quai', b: 1 }, { t: 'le retard', b: 1 }, { t: 'la place 12', b: 0 }],
        uses: ['u35.valise', 'u35.billet3', 'u35.bagage', 'u35.quai', 'u35.retard', 'u35.place2']
      }],
      speak: ['Ma valise est perdue.', 'Je suis sur le quai.']
    },
    {
      id: 'u35.l2', kind: 'lesson', title: 'Récit', topic: 'Scene, then the event',
      items: ['u35.etait2', 'u35.attendait', 'u35.arrive2', 'u35.monte', 'u35.montee', 'u35.soudain2', 'u35.parti2', 'u35.quand2'],
      sentences: [
        { fr: 'Il faisait nuit.', en: 'It was night-time.', uses: ['u35.etait2'], distract: ['a fait', 'fait'] },
        { fr: 'J\'attendais sur le quai.', en: 'I was waiting on the platform.', uses: ['u35.attendait'], distract: ['ai attendu', 'attends'] },
        { fr: 'Le train est arrivé en retard.', en: 'The train arrived late.', uses: ['u35.arrive2'], distract: ['arrivait', 'a arrivé'] },
        { fr: 'Le train était déjà parti.', en: 'The train had already left.', uses: ['u35.parti2'], distract: ['est parti', 'partait'] }
      ],
      gaps: [
        { fr: 'Il ___ nuit.', ans: 'faisait', opts: ['a fait', 'fait'], en: 'It was night-time.', uses: ['u35.etait2'], tags: ['imparfait'] },
        { fr: 'J\'___ sur le quai.', ans: 'attendais', opts: ['ai attendu', 'attends'], en: 'I was waiting on the platform.', uses: ['u35.attendait'], tags: ['imparfait'] },
        { fr: 'Le train est ___ en retard.', ans: 'arrivé', opts: ['arrivait', 'arriver'], en: 'The train arrived late.', uses: ['u35.arrive2'], tags: ['passe-etre'] },
        { fr: 'Je suis ___ vite. (Ali)', ans: 'monté', opts: ['montée', 'montés'], en: 'I got on quickly.', uses: ['u35.monte'], tags: ['passe-etre'] },
        { fr: 'Elle est ___ aussi.', ans: 'montée', opts: ['monté', 'montés'], en: 'She got on too.', uses: ['u35.montee'], tags: ['gender-agreement'] },
        { fr: '___, j\'ai vu ma valise.', ans: 'Soudain', opts: ['Déjà', 'Avant'], en: 'Suddenly, I saw my suitcase.', uses: ['u35.soudain2'], tags: ['connecteurs'] },
        { fr: 'Le train était déjà ___.', ans: 'parti', opts: ['partait', 'partir'], en: 'The train had already left.', uses: ['u35.parti2'], tags: ['pqp'] },
        { fr: 'Quand je suis arrivé, il était ___.', ans: 'parti', opts: ['partait', 'partir'], en: 'When I arrived, it had left.', uses: ['u35.quand2'], tags: ['pqp'] }
      ],
      chooses: [
        { en: 'The train had already left.', ans: 'Le train était déjà parti.', opts: ['Le train a déjà parti.', 'Le train était déjà partait.'], uses: ['u35.parti2'], tags: ['pqp'] },
        { en: 'She got on too.', ans: 'Elle est montée aussi.', opts: ['Elle est monté aussi.', 'Elle a montée aussi.'], uses: ['u35.montee'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as eu le train ?' }], ans: 'Non. Quand je suis arrivé, il était déjà parti.', opts: ['Non. Il partait déjà demain.', 'Oui. J\'attendais, donc je suis dedans.'], uses: ['u35.quand2'] },
        { ctx: [{ s: 'Léa', fr: 'Et toi, tu es montée ?' }], ans: 'Oui, je suis montée aussi.', opts: ['Oui, je suis monté aussi, Léa.', 'Oui, j\'ai monté.'], uses: ['u35.montee'] }
      ],
      sorts: [{
        q: 'Décor ou événement ?', buckets: ['imparfait', 'passé composé'], tags: ['imparfait'],
        cards: [{ t: 'il faisait nuit', b: 0 }, { t: 'j\'attendais', b: 0 }, { t: 'le train était là', b: 0 }, { t: 'le train est arrivé', b: 1 }, { t: 'je suis monté', b: 1 }, { t: 'j\'ai vu ma valise', b: 1 }],
        uses: ['u35.etait2', 'u35.attendait', 'u35.arrive2', 'u35.monte', 'u35.soudain2']
      }],
      speak: ['J\'attendais sur le quai.', 'Le train était déjà parti.']
    },
    { id: 'u35.d1', kind: 'drill', title: 'Sprint récit', domain: 'b35recit' },
    {
      id: 'u35.l3', kind: 'lesson', title: 'Déjà', topic: 'Recognise the plus-que-parfait',
      conj: ['parler', 'aller', 'finir'], conjTense: 'pqp',
      items: ['u35.avais', 'u35.avait', 'u35.avions', 'u35.etaitparti', 'u35.etais2', 'u35.etaisortie', 'u35.deja', 'u35.avant2'],
      sentences: [
        { fr: "J'avais déjà réservé.", en: 'I had already booked.', uses: ['u35.avais', 'u35.deja'], distract: ['ai', 'avais pas'] },
        { fr: 'Elle avait perdu son sac.', en: 'She had lost her bag.', uses: ['u35.avait'], distract: ['a', 'perdue'] },
        { fr: "J'étais déjà sorti.", en: 'I had already gone out.', uses: ['u35.etais2'], distract: ['suis', 'sortais'] },
        { fr: 'Elle était déjà sortie.', en: 'She had already gone out.', uses: ['u35.etaisortie'], distract: ['sorti', 'a sortie'] }
      ],
      gaps: [
        { fr: "J'___ déjà réservé.", ans: 'avais', opts: ['ai', 'suis'], en: 'I had already booked.', uses: ['u35.avais'], tags: ['pqp'] },
        { fr: 'Elle ___ perdu son sac.', ans: 'avait', opts: ['a', 'était'], en: 'She had lost her bag.', uses: ['u35.avait'], tags: ['pqp'] },
        { fr: 'Nous ___ pris le mauvais train.', ans: 'avions', opts: ['avons', 'étions'], en: 'We had taken the wrong train.', uses: ['u35.avions'], tags: ['pqp'] },
        { fr: 'Le film ___ commencé.', ans: 'avait', opts: ['a', 'était'], en: 'The film had started.', uses: ['u35.etaitparti'], tags: ['pqp'] },
        { fr: "J'étais déjà ___. (Ali)", ans: 'sorti', opts: ['sortie', 'sortais'], en: 'I had already gone out.', uses: ['u35.etais2'], tags: ['pqp'] },
        { fr: 'Elle était déjà ___.', ans: 'sortie', opts: ['sorti', 'sortis'], en: 'She had already gone out.', uses: ['u35.etaisortie'], tags: ['gender-agreement'] },
        { fr: "J'avais ___ réservé.", ans: 'déjà', opts: ['hier', 'demain'], en: 'I had already booked.', uses: ['u35.deja'], tags: ['pqp'] },
        { fr: '___ mon arrivée, le train était parti.', ans: 'Avant', opts: ['Après', 'Pendant'], en: 'Before I arrived, the train had left.', uses: ['u35.avant2'], tags: ['pqp'] }
      ],
      chooses: [
        { en: 'I had already booked.', ans: "J'avais déjà réservé.", opts: ["J'ai déjà réservé, avant hier encore.", "J'étais déjà réservé."], uses: ['u35.avais'], tags: ['pqp'] },
        { en: 'She had already gone out.', ans: 'Elle était déjà sortie.', opts: ['Elle était déjà sorti.', 'Elle avait déjà sortie.'], uses: ['u35.etaisortie'], tags: ['pqp'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as réservé à la gare ?' }], ans: "Non. J'avais déjà réservé.", opts: ['Non. Je réservais demain.', 'Oui. J\'étais réservé le billet.'], uses: ['u35.avais'] },
        { ctx: [{ s: 'Marc', fr: 'Léa était là ?' }], ans: 'Non. Elle était déjà sortie.', opts: ['Non. Elle était déjà sorti.', 'Non. Elle a déjà sortir.'], uses: ['u35.etaisortie'] }
      ],
      sorts: [{
        q: 'avoir ou être au plus-que-parfait ?', buckets: ['avais / avait', 'étais / était'], tags: ['pqp'],
        cards: [{ t: "j'avais réservé", b: 0 }, { t: 'elle avait perdu', b: 0 }, { t: 'nous avions pris', b: 0 }, { t: "j'étais sorti", b: 1 }, { t: 'elle était sortie', b: 1 }, { t: 'le train était parti', b: 1 }],
        uses: ['u35.avais', 'u35.avait', 'u35.avions', 'u35.etais2', 'u35.etaisortie', 'u35.parti2']
      }],
      speak: ["J'avais déjà réservé.", 'Elle était déjà sortie.']
    },
    {
      id: 'u35.l4', kind: 'lesson', title: 'Perdu', topic: 'A lost suitcase',
      items: ['u35.perdu4', 'u35.bureau', 'u35.decrire', 'u35.petite', 'u35.nom2', 'u35.retrouver', 'u35.form2', 'u35.merci8'],
      sentences: [
        { fr: 'J\'ai perdu ma valise.', en: 'I have lost my suitcase.', uses: ['u35.perdu4'], distract: ['perdue', 'perds'] },
        { fr: 'Elle est bleue.', en: 'It is blue.', uses: ['u35.decrire'], distract: ['bleu', 'bleus'] },
        { fr: 'On va la retrouver.', en: 'We are going to find it.', uses: ['u35.retrouver'], distract: ['le', 'lui'] },
        { fr: 'Merci de votre aide.', en: 'Thank you for your help.', uses: ['u35.merci8'], distract: ['ton', 'ta'] }
      ],
      gaps: [
        { fr: 'J\'ai ___ ma valise.', ans: 'perdu', opts: ['perdue', 'perdre'], en: 'I have lost my suitcase.', uses: ['u35.perdu4'], tags: ['passe-avoir'], why: 'With avoir, perdu does not agree with valise.' },
        { fr: 'Je vais au bureau des objets ___.', ans: 'trouvés', opts: ['trouvé', 'trouvées'], en: 'I go to the lost-property office.', uses: ['u35.bureau'] },
        { fr: 'Elle est ___. (la valise)', ans: 'bleue', opts: ['bleu', 'bleus'], en: 'It is blue.', uses: ['u35.decrire'], tags: ['adj-colour-agreement'] },
        { fr: 'Elle est ___.', ans: 'petite', opts: ['petit', 'petits'], en: 'It is small.', uses: ['u35.petite'], tags: ['gender-agreement'] },
        { fr: 'Voici ___ nom.', ans: 'mon', opts: ['ma', 'mes'], en: 'Here is my name.', uses: ['u35.nom2'], tags: ['poss-gender'] },
        { fr: 'On va ___ retrouver.', ans: 'la', opts: ['le', 'lui'], en: 'We are going to find it.', uses: ['u35.retrouver'], tags: ['pron-cod'] },
        { fr: 'Je remplis la ___.', ans: 'fiche', opts: ['quai', 'clé'], en: 'I fill in the form.', uses: ['u35.form2'] },
        { fr: 'Merci de ___ aide.', ans: 'votre', opts: ['ton', 'vos'], en: 'Thank you for your help. (polite)', uses: ['u35.merci8'], tags: ['tu-vous'] }
      ],
      chooses: [
        { en: 'It is blue. (the suitcase)', ans: 'Elle est bleue.', opts: ['Elle est bleu.', 'Il est bleue.'], uses: ['u35.decrire'], tags: ['adj-colour-agreement'] },
        { en: 'I have lost my suitcase.', ans: 'J\'ai perdu ma valise.', opts: ['J\'ai perdue ma valise.', 'Je suis perdu ma valise.'], uses: ['u35.perdu4'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Votre valise ?' }], ans: 'Elle est bleue et petite. J\'ai perdu ma valise.', opts: ['Il est bleu.', 'J\'ai perdue le quai.'], uses: ['u35.decrire', 'u35.petite', 'u35.perdu4'] },
        { ctx: [{ s: 'Sara', fr: 'Ils vont la trouver ?' }], ans: 'Oui, on va la retrouver.', opts: ['Oui, on va le retrouver, la valise.', 'Oui, elle était le bureau.'], uses: ['u35.retrouver'] }
      ],
      sorts: [{
        q: 'La valise', buckets: ['féminin', 'masculin'], tags: ['gender-agreement'],
        cards: [{ t: 'elle est bleue', b: 0 }, { t: 'elle est petite', b: 0 }, { t: 'ma valise', b: 0 }, { t: 'le bagage', b: 1 }, { t: 'le quai', b: 1 }, { t: 'le billet', b: 1 }],
        uses: ['u35.decrire', 'u35.petite', 'u35.valise', 'u35.bagage', 'u35.quai', 'u35.billet3']
      }],
      speak: ['J\'ai perdu ma valise.', 'Elle est bleue.']
    },
    {
      id: 'u35.l5', kind: 'lesson', title: 'Hôtel', topic: 'After the delay',
      items: ['u35.hotel3', 'u35.taxi', 'u35.cle', 'u35.etage', 'u35.calme3', 'u35.fatigue', 'u35.demain4', 'u35.histoire2'],
      sentences: [
        { fr: "L'hôtel est loin.", en: 'The hotel is far.', uses: ['u35.hotel3'], distract: ['proche', 'gare'] },
        { fr: 'Je prends un taxi.', en: 'I take a taxi.', uses: ['u35.taxi'], distract: ['train', 'vélo'] },
        { fr: 'C\'est au deuxième étage.', en: 'It is on the second floor.', uses: ['u35.etage'], distract: ['à le', 'en'] },
        { fr: 'Je suis fatigué.', en: 'I am tired.', uses: ['u35.fatigue'], distract: ['fatiguée', 'faim'] }
      ],
      gaps: [
        { fr: "L'hôtel est ___.", ans: 'loin', opts: ['loine', 'proche de'], en: 'The hotel is far.', uses: ['u35.hotel3'] },
        { fr: 'Je prends un ___.', ans: 'taxi', opts: ['quai', 'billet'], en: 'I take a taxi.', uses: ['u35.taxi'] },
        { fr: 'Voici la ___.', ans: 'clé', opts: ['quai', 'valise'], en: 'Here is the key.', uses: ['u35.cle'] },
        { fr: "C'est ___ deuxième étage.", ans: 'au', opts: ['à le', 'en'], en: 'It is on the second floor.', uses: ['u35.etage'], tags: ['contraction-a'] },
        { fr: 'La chambre est ___.', ans: 'calme', opts: ['calmes', 'loin'], en: 'The room is quiet.', uses: ['u35.calme3'] },
        { fr: 'Je suis ___. (Ali)', ans: 'fatigué', opts: ['fatiguée', 'fatigués'], en: 'I am tired.', uses: ['u35.fatigue'], tags: ['gender-agreement'] },
        { fr: 'Demain, je ___.', ans: 'repars', opts: ['repart', 'reparti'], en: 'Tomorrow, I set off again.', uses: ['u35.demain4'] },
        { fr: 'Quelle ___ !', ans: 'histoire', opts: ['valise', 'clé'], en: 'What a story!', uses: ['u35.histoire2'] }
      ],
      chooses: [
        { en: 'It is on the second floor.', ans: 'C\'est au deuxième étage.', opts: ['C\'est à le deuxième étage.', 'C\'est en deuxième étage.'], uses: ['u35.etage'], tags: ['contraction-a'] },
        { en: 'I am tired. (Ali)', ans: 'Je suis fatigué.', opts: ['Je suis fatiguée.', 'J\'ai fatigué.'], uses: ['u35.fatigue'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Votre chambre ?' }], ans: 'C\'est au deuxième étage. La chambre est calme.', opts: ['C\'est à le quai.', 'La valise est l\'hôtel.'], uses: ['u35.etage', 'u35.calme3'] },
        { ctx: [{ s: 'Sara', fr: 'Tu es fatigué ?' }], ans: 'Oui. Demain, je repars.', opts: ['Oui, je suis fatiguée.', 'Non, j\'avais l\'hôtel.'], uses: ['u35.fatigue', 'u35.demain4'] }
      ],
      sorts: [{
        q: 'Le voyage ou la chambre ?', buckets: ['le voyage', 'la chambre'], tags: ['gender-agreement'],
        cards: [{ t: 'le quai', b: 0 }, { t: 'le retard', b: 0 }, { t: 'le taxi', b: 0 }, { t: 'la clé', b: 1 }, { t: 'l\'étage', b: 1 }, { t: 'la chambre calme', b: 1 }],
        uses: ['u35.quai', 'u35.retard', 'u35.taxi', 'u35.cle', 'u35.etage', 'u35.calme3']
      }],
      speak: ['Je prends un taxi.', 'Je suis fatigué.']
    },
    {
      id: 'u35.l6', kind: 'story', title: 'Train', topic: 'The missed train',
      items: ['u35.rate2', 'u35.deja2', 'u35.suivant', 'u35.valise2', 'u35.retrouve', 'u35.rit2'],
      sentences: [
        { fr: 'Ali a raté le premier train.', en: 'Ali missed the first train.', uses: ['u35.rate2'], distract: ['ratée', 'rater'] },
        { fr: 'Il était déjà parti.', en: 'It had already left.', uses: ['u35.deja2'], distract: ['est', 'partait'] },
        { fr: 'Sa valise était sur le quai.', en: 'His suitcase was on the platform.', uses: ['u35.valise2'], distract: ['son', 'ses'] },
        { fr: 'Un agent l\'a retrouvée.', en: 'An agent found it.', uses: ['u35.retrouve'], distract: ['retrouvé', 'le'] }
      ],
      gaps: [
        { fr: 'Ali a ___ le premier train.', ans: 'raté', opts: ['rater', 'ratée'], en: 'Ali missed the first train.', uses: ['u35.rate2'], tags: ['passe-avoir'] },
        { fr: 'Il était déjà ___.', ans: 'parti', opts: ['partait', 'partir'], en: 'It had already left.', uses: ['u35.deja2'], tags: ['pqp'] },
        { fr: 'Il a pris le ___.', ans: 'suivant', opts: ['suivante', 'premier'], en: 'He took the next one.', uses: ['u35.suivant'] },
        { fr: '___ valise était sur le quai.', ans: 'Sa', opts: ['Son', 'Ses'], en: 'His suitcase was on the platform.', uses: ['u35.valise2'], tags: ['poss-gender'] },
        { fr: 'Un agent l\'a ___.', ans: 'retrouvée', opts: ['retrouvé', 'retrouvés'], en: 'An agent found it. (the suitcase)', uses: ['u35.retrouve'], tags: ['gender-agreement'], why: 'With avoir, the participle agrees with the pronoun l\' when it comes before: la valise → retrouvée.' },
        { fr: 'Ali a ___ de soulagement.', ans: 'ri', opts: ['rire', 'ris'], en: 'Ali laughed with relief.', uses: ['u35.rit2'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as eu le train ?' }], ans: 'Non. Il était déjà parti. J\'ai pris le suivant.', opts: ['Oui. J\'avais le quai.', 'Non. Je partais demain seulement.'], uses: ['u35.deja2', 'u35.suivant'] },
        { ctx: [{ s: 'Léa', fr: 'Et la valise ?' }], ans: 'Elle était sur le quai. Un agent l\'a retrouvée.', opts: ['Il était sur le quai.', 'Un agent l\'a retrouvé, la valise.'], uses: ['u35.valise2', 'u35.retrouve'] }
      ],
      story: {
        title: 'Le train suivant',
        lines: [
          { s: 'Ali', fr: "J'avais déjà réservé. Mais j'ai raté le premier train.", en: 'I had already booked. But I missed the first train.' },
          { s: 'Sara', fr: 'Il était déjà parti ?', en: 'Had it already left?' },
          { s: 'Ali', fr: "Oui. J'ai pris le suivant.", en: 'Yes. I took the next one.' },
          { s: 'Léa', fr: 'Et ta valise ?', en: 'And your suitcase?' },
          { s: 'Ali', fr: 'Elle était sur le quai. Un agent l\'a retrouvée.', en: 'It was on the platform. An agent found it.' },
          { s: 'Sara', fr: 'Quelle histoire !', en: 'What a story!' }
        ],
        qs: [
          { q: 'Ali avait réservé ?', ans: 'Oui, déjà.', opts: ['Non.', 'Il a réservé après le train.'], lines: [0] },
          { q: 'Quel train a-t-il pris ?', ans: 'Le suivant.', opts: ['Le premier.', 'Aucun.'], lines: [2] },
          { q: 'Où était la valise ?', ans: 'Sur le quai.', opts: ['Dans le taxi.', 'À l\'hôtel.'], lines: [4] }
        ]
      },
      speak: ['Ali a raté le premier train.', 'Un agent l\'a retrouvée.']
    },
    { id: 'u35.d2', kind: 'drill', title: 'Sprint déjà', domain: 'b35pqp' },
    { id: 'u35.cp', kind: 'checkpoint', title: 'Boss train' }
  ]
};

/* ============ UNIT 36 — Grande révision A2 et examen ============ */
const U36 = 'u36';

I(U36, 'u36.parle', "Hier, j'ai écrit à Sara.", 'Yesterday, I wrote to Sara.', { tags: ['passe-avoir'], introducedIn: 'u36.l1' });
I(U36, 'u36.pris', 'Nous avons pris le train.', 'We took the train.', { tags: ['passe-avoir'], introducedIn: 'u36.l1' });
I(U36, 'u36.allee', 'Léa est allée à la poste.', 'Léa went to the post office.', { tags: ['passe-etre'], introducedIn: 'u36.l1' });
I(U36, 'u36.pas2', "Je n'ai pas oublié le billet.", 'I did not forget the ticket.', { tags: ['passe-avoir', 'neg-ne-pas'], introducedIn: 'u36.l1' });
I(U36, 'u36.leve', "Je me suis levé à sept heures.", 'I got up at seven. (man)', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u36.l1' });
I(U36, 'u36.levee', "Elle s'est levée après moi.", 'She got up after me.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u36.l1' });
I(U36, 'u36.vu2', "J'ai vu le médecin.", 'I saw the doctor.', { tags: ['passe-avoir'], introducedIn: 'u36.l1' });
I(U36, 'u36.fini3', 'La journée a bien fini.', 'The day ended well.', { tags: ['passe-avoir'], introducedIn: 'u36.l1' });

I(U36, 'u36.etais', "Quand j'étais enfant, je lisais beaucoup.", 'When I was a child, I read a lot.', { tags: ['imparfait'], introducedIn: 'u36.l2' });
I(U36, 'u36.irai', "L'été prochain, j'irai à Lyon.", 'Next summer, I will go to Lyon.', { tags: ['futur-simple'], introducedIn: 'u36.l2' });
I(U36, 'u36.si2', "S'il fait beau, nous sortirons.", 'If the weather is nice, we will go out.', { tags: ['futur-simple'], introducedIn: 'u36.l2' });
I(U36, 'u36.voudrais', 'Je voudrais une chambre calme.', 'I would like a quiet room.', { tags: ['conditionnel'], introducedIn: 'u36.l2' });
I(U36, 'u36.pourriez', 'Pourriez-vous parler moins vite ?', 'Could you speak more slowly?', { tags: ['conditionnel', 'tu-vous', 'adv-comp'], introducedIn: 'u36.l2' });
I(U36, 'u36.avais', "J'avais déjà mangé.", 'I had already eaten.', { tags: ['pqp'], introducedIn: 'u36.l2' });
I(U36, 'u36.vais', 'Je vais me reposer.', 'I am going to rest.', { tags: ['futur-proche', 'pronominal'], introducedIn: 'u36.l2' });
I(U36, 'u36.serai', 'Je serai là demain.', 'I will be there tomorrow.', { tags: ['futur-simple'], introducedIn: 'u36.l2' });

I(U36, 'u36.lui', 'Je lui téléphone ce soir.', 'I will phone her this evening.', { tags: ['pron-cod', 'futur-simple'], introducedIn: 'u36.l3' });
I(U36, 'u36.lelui', 'Je le lui ai envoyé.', 'I sent it to him.', { tags: ['pron-double', 'passe-avoir'], introducedIn: 'u36.l3' });
I(U36, 'u36.y2', "J'y suis allé lundi.", 'I went there on Monday. (man)', { tags: ['pron-yen', 'passe-etre'], introducedIn: 'u36.l3' });
I(U36, 'u36.en2', "J'en ai pris deux.", 'I took two of them.', { tags: ['pron-yen', 'passe-avoir'], introducedIn: 'u36.l3' });
I(U36, 'u36.nele', 'Ne le lui dis pas.', 'Do not tell her it.', { tags: ['pron-double', 'imperatif'], introducedIn: 'u36.l3' });
I(U36, 'u36.donne', 'Donne-le-moi, s\'il te plaît.', 'Give it to me, please.', { tags: ['pron-double', 'tu-vous'], introducedIn: 'u36.l3' });
I(U36, 'u36.la', 'Je la cherche encore.', 'I am still looking for it.', { tags: ['pron-cod'], introducedIn: 'u36.l3' });
I(U36, 'u36.leur', 'Je leur écris demain.', 'I will write to them tomorrow.', { tags: ['pron-cod', 'futur-simple'], introducedIn: 'u36.l3' });

I(U36, 'u36.dabord', "D'abord le train, ensuite l'hôtel.", 'First the train, then the hotel.', { tags: ['connecteurs'], introducedIn: 'u36.l4' });
I(U36, 'u36.donc', 'Il pleut, donc je reste.', 'It is raining, so I stay.', { tags: ['connecteurs'], introducedIn: 'u36.l4' });
I(U36, 'u36.qui', "C'est l'ami qui m'aide.", 'It is the friend who helps me.', { tags: ['relatifs'], introducedIn: 'u36.l4' });
I(U36, 'u36.ou', "La ville où je vais est Lyon.", 'The town where I am going is Lyon.', { tags: ['relatifs'], introducedIn: 'u36.l4' });
I(U36, 'u36.jamais', 'Je ne voyage jamais sans billet.', 'I never travel without a ticket.', { tags: ['neg-autres'], introducedIn: 'u36.l4' });
I(U36, 'u36.rien', 'Je ne vois rien de grave.', 'I do not see anything serious.', { tags: ['neg-autres'], introducedIn: 'u36.l4' });
I(U36, 'u36.plus', "Je n'ai plus de monnaie.", 'I do not have any change left.', { tags: ['neg-autres'], introducedIn: 'u36.l4' });
I(U36, 'u36.que', 'Le message que tu envoies est clair.', 'The message that you send is clear.', { tags: ['relatifs'], introducedIn: 'u36.l4' });

I(U36, 'u36.contente', 'Nous sommes contents.', 'We are glad.', { tags: ['gender-agreement', 'emotions'], introducedIn: 'u36.l5' });
I(U36, 'u36.prete', 'Léa est prête.', 'Léa is ready.', { tags: ['gender-agreement'], introducedIn: 'u36.l5' });
I(U36, 'u36.bleue', 'Une valise bleue.', 'A blue suitcase.', { tags: ['adj-colour-agreement'], introducedIn: 'u36.l5' });
I(U36, 'u36.bonne', 'Bonne journée !', 'Have a good day!', { tags: ['souhaits', 'gender-agreement'], introducedIn: 'u36.l5' });
I(U36, 'u36.meilleur', "C'est le meilleur hôtel.", 'It is the best hotel.', { tags: ['superlatif'], introducedIn: 'u36.l5' });
I(U36, 'u36.mieux', 'Tu parles mieux qu\'avant.', 'You speak better than before.', { tags: ['adv-comp'], introducedIn: 'u36.l5' });
I(U36, 'u36.depuis', 'J\'habite ici depuis mars.', 'I have lived here since March.', { tags: ['depuis'], introducedIn: 'u36.l5' });
I(U36, 'u36.peur', "N'aie pas peur.", 'Do not be afraid.', { tags: ['emotions', 'imperatif'], introducedIn: 'u36.l5' });

I(U36, 'u36.salut', 'Salut Léa !', 'Hi Léa!', { tags: ['tu-vous'], introducedIn: 'u36.l6' });
I(U36, 'u36.arrive', 'Je suis bien arrivé.', 'I arrived safely. (man)', { tags: ['passe-etre'], introducedIn: 'u36.l6' });
I(U36, 'u36.hotel', "L'hôtel est calme.", 'The hotel is quiet.', { tags: ['gender-agreement'], introducedIn: 'u36.l6' });
I(U36, 'u36.demain', 'Demain, je visite la ville.', 'Tomorrow, I visit the town.', { tags: ['futur-simple'], introducedIn: 'u36.l6' });
I(U36, 'u36.bises', 'Grosses bises.', 'Lots of love.', { tags: ['tu-vous'], introducedIn: 'u36.l6' });
I(U36, 'u36.reponds', 'Réponds-moi vite.', 'Reply to me soon.', { tags: ['imperatif', 'pron-double'], introducedIn: 'u36.l6' });

const unit36 = {
  id: 'u36', title: 'Grande révision A2 et examen', emoji: '🎓', topic: 'A2 review and the A2 band exam',
  can: 'Je peux réutiliser les temps, les pronoms, les liens et les accords de l\'A2 dans des situations simples.',
  classRef: 'A2 · curriculum map · examen',
  guide: {
    notes: [
      'Past: j\'ai écrit, elle est allée, je me suis levé. Imparfait for a habit, passé composé for one event.',
      'Future and politeness: j\'irai, si + present, je voudrais, pourriez-vous. Plus-que-parfait: j\'avais déjà mangé.',
      'Pronouns: je lui téléphone, je le lui ai envoyé, j\'y suis allé, j\'en ai pris deux, ne le lui dis pas.',
      'Links: d\'abord, donc, qui, que, où, ne…jamais, ne…rien, ne…plus.',
      'The band task is tap-only. DELF A2 is cited only as the exam shape; no paper is copied.'
    ],
    edito: 'Édito A2 — examen (chapter reference only).'
  },
  nodes: [
    {
      id: 'u36.l1', kind: 'lesson', title: 'Passé', topic: 'A2 past tenses together',
      conj: ['écrire', 'aller', 'se lever'], conjTense: 'pc',
      items: ['u36.parle', 'u36.pris', 'u36.allee', 'u36.pas2', 'u36.leve', 'u36.levee', 'u36.vu2', 'u36.fini3'],
      sentences: [
        { fr: "Hier, j'ai écrit à Sara.", en: 'Yesterday, I wrote to Sara.', uses: ['u36.parle'], distract: ['écrire', 'écrivais'] },
        { fr: 'Léa est allée à la poste.', en: 'Léa went to the post office.', uses: ['u36.allee'], distract: ['allé', 'a allée'] },
        { fr: "Je me suis levé à sept heures.", en: 'I got up at seven.', uses: ['u36.leve'], distract: ['levée', 'ai levé'] },
        { fr: "Je n'ai pas oublié le billet.", en: 'I did not forget the ticket.', uses: ['u36.pas2'], distract: ['oublié pas', 'suis'] }
      ],
      gaps: [
        { fr: "Hier, j'ai ___ à Sara.", ans: 'écrit', opts: ['écrire', 'écrivais'], en: 'Yesterday, I wrote to Sara.', uses: ['u36.parle'], tags: ['passe-avoir'] },
        { fr: 'Nous avons ___ le train.', ans: 'pris', opts: ['prendre', 'prise'], en: 'We took the train.', uses: ['u36.pris'], tags: ['passe-avoir'] },
        { fr: 'Léa est ___ à la poste.', ans: 'allée', opts: ['allé', 'allés'], en: 'Léa went to the post office.', uses: ['u36.allee'], tags: ['passe-etre'] },
        { fr: "Je n'ai ___ oublié le billet.", ans: 'pas', opts: ['ne', 'plus de'], en: 'I did not forget the ticket.', uses: ['u36.pas2'], tags: ['neg-ne-pas'] },
        { fr: "Je me suis ___ à sept heures.", ans: 'levé', opts: ['levée', 'lever'], en: 'I got up at seven. (Ali)', uses: ['u36.leve'], tags: ['pronominal'] },
        { fr: "Elle s'est ___ après moi.", ans: 'levée', opts: ['levé', 'levés'], en: 'She got up after me.', uses: ['u36.levee'], tags: ['gender-agreement'] },
        { fr: "J'ai ___ le médecin.", ans: 'vu', opts: ['voir', 'vue'], en: 'I saw the doctor.', uses: ['u36.vu2'], tags: ['passe-avoir'] },
        { fr: 'La journée a bien ___.', ans: 'fini', opts: ['finir', 'finie'], en: 'The day ended well.', uses: ['u36.fini3'], tags: ['passe-avoir'] }
      ],
      chooses: [
        { en: 'Léa went to the post office.', ans: 'Léa est allée à la poste.', opts: ['Léa est allé à la poste.', 'Léa a allée à la poste.'], uses: ['u36.allee'], tags: ['passe-etre'] },
        { en: 'She got up after me.', ans: "Elle s'est levée après moi.", opts: ["Elle s'est levé après moi.", "Elle s'a levée après moi."], uses: ['u36.levee'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as écrit ?' }], ans: "Oui, hier, j'ai écrit à Sara.", opts: ['Oui, j\'ai écrire.', 'Oui, je suis écrit.'], uses: ['u36.parle'] },
        { ctx: [{ s: 'Marc', fr: 'Le billet ?' }], ans: "Je n'ai pas oublié le billet.", opts: ['J\'ai pas oublié le billet.', 'Je suis oublié le billet.'], uses: ['u36.pas2'] }
      ],
      sorts: [{
        q: 'avoir ou être ?', buckets: ['avoir', 'être'], tags: ['passe-avoir'],
        cards: [{ t: "j'ai écrit", b: 0 }, { t: 'nous avons pris', b: 0 }, { t: "j'ai vu", b: 0 }, { t: 'elle est allée', b: 1 }, { t: "je me suis levé", b: 1 }, { t: "elle s'est levée", b: 1 }],
        uses: ['u36.parle', 'u36.pris', 'u36.vu2', 'u36.allee', 'u36.leve', 'u36.levee']
      }],
      speak: ["Hier, j'ai écrit à Sara.", 'Léa est allée à la poste.']
    },
    {
      id: 'u36.l2', kind: 'lesson', title: 'Futur', topic: 'Future, si, and polite conditional',
      conj: ['aller', 'vouloir', 'être'], conjTense: 'cond',
      items: ['u36.etais', 'u36.irai', 'u36.si2', 'u36.voudrais', 'u36.pourriez', 'u36.avais', 'u36.vais', 'u36.serai'],
      sentences: [
        { fr: "Quand j'étais enfant, je lisais beaucoup.", en: 'When I was a child, I read a lot.', uses: ['u36.etais'], distract: ['ai été', 'suis'] },
        { fr: "S'il fait beau, nous sortirons.", en: 'If the weather is nice, we will go out.', uses: ['u36.si2'], distract: ['fera', 'faisait'] },
        { fr: 'Je voudrais une chambre calme.', en: 'I would like a quiet room.', uses: ['u36.voudrais'], distract: ['voudrai', 'veux'] },
        { fr: "J'avais déjà mangé.", en: 'I had already eaten.', uses: ['u36.avais'], distract: ['ai', 'mangeais'] }
      ],
      gaps: [
        { fr: "Quand j'___ enfant, je lisais.", ans: 'étais', opts: ['ai été', 'suis'], en: 'When I was a child, I read.', uses: ['u36.etais'], tags: ['imparfait'] },
        { fr: "L'été prochain, j'___ à Lyon.", ans: 'irai', opts: ['vais', 'irais'], en: 'Next summer, I will go to Lyon.', uses: ['u36.irai'], tags: ['futur-simple'] },
        { fr: "S'il ___ beau, nous sortirons.", ans: 'fait', opts: ['fera', 'faisait'], en: 'If the weather is nice, we will go out.', uses: ['u36.si2'], tags: ['futur-simple'] },
        { fr: 'Je ___ une chambre calme.', ans: 'voudrais', opts: ['voudrai', 'veux'], en: 'I would like a quiet room.', uses: ['u36.voudrais'], tags: ['conditionnel'] },
        { fr: '___-vous parler moins vite ?', ans: 'Pourriez', opts: ['Pourrez', 'Pouvez'], en: 'Could you speak more slowly?', uses: ['u36.pourriez'], tags: ['tu-vous'] },
        { fr: "J'___ déjà mangé.", ans: 'avais', opts: ['ai', 'étais'], en: 'I had already eaten.', uses: ['u36.avais'], tags: ['pqp'] },
        { fr: 'Je ___ me reposer.', ans: 'vais', opts: ['aller', 'irai'], en: 'I am going to rest.', uses: ['u36.vais'], tags: ['futur-proche'] },
        { fr: 'Je ___ là demain.', ans: 'serai', opts: ['serais', 'suis'], en: 'I will be there tomorrow.', uses: ['u36.serai'], tags: ['futur-simple'] }
      ],
      chooses: [
        { en: 'If the weather is nice, we will go out.', ans: "S'il fait beau, nous sortirons.", opts: ["S'il fera beau, nous sortirons.", "S'il faisait beau, nous sortons demain sûr."], uses: ['u36.si2'], tags: ['futur-simple'] },
        { en: 'I had already eaten.', ans: "J'avais déjà mangé.", opts: ["J'ai déjà mangé avant encore.", "J'étais déjà mangé."], uses: ['u36.avais'], tags: ['pqp'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Vous désirez ?' }], ans: 'Je voudrais une chambre calme.', opts: ['Je voudrai une chambre hier.', 'Je veux, toi, une chambre.'], uses: ['u36.voudrais'] },
        { ctx: [{ s: 'Prof', fr: 'Vous comprenez ?' }], ans: 'Pourriez-vous parler moins vite ?', opts: ['Tu pourrais parler, professeur.', 'Pourrez-vous parlé moins vite ?'], uses: ['u36.pourriez'] }
      ],
      sorts: [{
        q: 'Quel temps ?', buckets: ['imparfait', 'futur', 'conditionnel'], tags: ['futur-simple'],
        cards: [{ t: "j'étais", b: 0 }, { t: 'je lisais', b: 0 }, { t: "j'irai", b: 1 }, { t: 'nous sortirons', b: 1 }, { t: 'je voudrais', b: 2 }, { t: 'pourriez-vous', b: 2 }],
        uses: ['u36.etais', 'u36.irai', 'u36.si2', 'u36.voudrais', 'u36.pourriez']
      }],
      speak: ['Je voudrais une chambre calme.', "J'avais déjà mangé."]
    },
    { id: 'u36.d1', kind: 'drill', title: 'Sprint temps', domain: 'b36temps' },
    {
      id: 'u36.l3', kind: 'lesson', title: 'Pronoms', topic: 'One pronoun and two',
      items: ['u36.lui', 'u36.lelui', 'u36.y2', 'u36.en2', 'u36.nele', 'u36.donne', 'u36.la', 'u36.leur'],
      sentences: [
        { fr: 'Je lui téléphone ce soir.', en: 'I phone her this evening.', uses: ['u36.lui'], distract: ['la', 'leur'] },
        { fr: 'Je le lui ai envoyé.', en: 'I sent it to him.', uses: ['u36.lelui'], distract: ['lui le', 'ai le'] },
        { fr: "J'y suis allé lundi.", en: 'I went there on Monday.', uses: ['u36.y2'], distract: ['en', 'lui'] },
        { fr: 'Ne le lui dis pas.', en: 'Do not tell her it.', uses: ['u36.nele'], distract: ['dis-le-lui pas', 'ne lui le'] }
      ],
      gaps: [
        { fr: 'Je ___ téléphone ce soir.', ans: 'lui', opts: ['la', 'leur'], en: 'I phone her this evening.', uses: ['u36.lui'], tags: ['pron-cod'] },
        { fr: 'Je le ___ ai envoyé.', ans: 'lui', opts: ['leur', 'y'], en: 'I sent it to him.', uses: ['u36.lelui'], tags: ['pron-double'] },
        { fr: "J'___ suis allé lundi.", ans: 'y', opts: ['en', 'lui'], en: 'I went there on Monday.', uses: ['u36.y2'], tags: ['pron-yen'] },
        { fr: "J'___ ai pris deux.", ans: 'en', opts: ['y', 'le'], en: 'I took two of them.', uses: ['u36.en2'], tags: ['pron-yen'] },
        { fr: 'Ne le ___ dis pas.', ans: 'lui', opts: ['le', 'me'], en: 'Do not tell her it.', uses: ['u36.nele'], tags: ['pron-double'] },
        { fr: 'Donne-___-moi.', ans: 'le', opts: ['lui', 'me'], en: 'Give it to me.', uses: ['u36.donne'], tags: ['imperatif'] },
        { fr: 'Je ___ cherche encore.', ans: 'la', opts: ['le', 'lui'], en: 'I am still looking for it.', uses: ['u36.la'], tags: ['pron-cod'] },
        { fr: 'Je ___ écris demain.', ans: 'leur', opts: ['lui', 'les'], en: 'I write to them tomorrow.', uses: ['u36.leur'], tags: ['pron-cod'] }
      ],
      chooses: [
        { en: 'I sent it to him.', ans: 'Je le lui ai envoyé.', opts: ['Je lui l\'ai envoyé sans le.', "J'ai le lui envoyé."], uses: ['u36.lelui'], tags: ['pron-double'] },
        { en: 'Do not tell her it.', ans: 'Ne le lui dis pas.', opts: ['Ne dis-le-lui pas.', 'Ne lui le dis pas.'], uses: ['u36.nele'], tags: ['pron-double'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as envoyé le colis à Marc ?' }], ans: 'Oui, je le lui ai envoyé.', opts: ['Oui, je lui le ai envoyé.', 'Oui, j\'y ai envoyé Marc.'], uses: ['u36.lelui'] },
        { ctx: [{ s: 'Léa', fr: 'Tu es allé à Lyon ?' }], ans: "Oui, j'y suis allé lundi.", opts: ['Oui, j\'en suis allé.', 'Oui, je suis y allé.'], uses: ['u36.y2'] }
      ],
      sorts: [{
        q: 'Un pronom ou deux ?', buckets: ['un', 'deux'], tags: ['pron-double'],
        cards: [{ t: 'je lui téléphone', b: 0 }, { t: "j'y suis allé", b: 0 }, { t: "j'en ai pris", b: 0 }, { t: 'je le lui ai envoyé', b: 1 }, { t: 'ne le lui dis pas', b: 1 }, { t: 'donne-le-moi', b: 1 }],
        uses: ['u36.lui', 'u36.y2', 'u36.en2', 'u36.lelui', 'u36.nele', 'u36.donne']
      }],
      speak: ['Je le lui ai envoyé.', "J'y suis allé lundi."]
    },
    {
      id: 'u36.l4', kind: 'lesson', title: 'Liens', topic: 'Connectors, relatives, negation',
      items: ['u36.dabord', 'u36.donc', 'u36.qui', 'u36.ou', 'u36.jamais', 'u36.rien', 'u36.plus', 'u36.que'],
      sentences: [
        { fr: "D'abord le train, ensuite l'hôtel.", en: 'First the train, then the hotel.', uses: ['u36.dabord'], distract: ['enfin', 'donc'] },
        { fr: 'Il pleut, donc je reste.', en: 'It is raining, so I stay.', uses: ['u36.donc'], distract: ['parce que', 'qui'] },
        { fr: "La ville où je vais est Lyon.", en: 'The town where I am going is Lyon.', uses: ['u36.ou'], distract: ['qui', 'que'] },
        { fr: 'Je ne voyage jamais sans billet.', en: 'I never travel without a ticket.', uses: ['u36.jamais'], distract: ['pas', 'rien'] }
      ],
      gaps: [
        { fr: "___, le train.", ans: "D'abord", opts: ['Enfin', 'Donc'], en: 'First, the train.', uses: ['u36.dabord'], tags: ['connecteurs'] },
        { fr: 'Il pleut, ___ je reste.', ans: 'donc', opts: ['parce que', 'où'], en: 'It is raining, so I stay.', uses: ['u36.donc'], tags: ['connecteurs'] },
        { fr: "C'est l'ami ___ m'aide.", ans: 'qui', opts: ['que', 'où'], en: 'It is the friend who helps me.', uses: ['u36.qui'], tags: ['relatifs'] },
        { fr: 'La ville ___ je vais est Lyon.', ans: 'où', opts: ['qui', 'que'], en: 'The town where I am going is Lyon.', uses: ['u36.ou'], tags: ['relatifs'] },
        { fr: 'Je ne voyage ___ sans billet.', ans: 'jamais', opts: ['rien', 'personne'], en: 'I never travel without a ticket.', uses: ['u36.jamais'], tags: ['neg-autres'] },
        { fr: 'Je ne vois ___ de grave.', ans: 'rien', opts: ['jamais', 'personne'], en: 'I do not see anything serious.', uses: ['u36.rien'], tags: ['neg-autres'] },
        { fr: "Je n'ai plus ___ monnaie.", ans: 'de', opts: ['du', 'la'], en: 'I do not have any change left.', uses: ['u36.plus'], tags: ['neg-autres'] },
        { fr: 'Le message ___ tu envoies est clair.', ans: 'que', opts: ['qui', 'où'], en: 'The message that you send is clear.', uses: ['u36.que'], tags: ['relatifs'] }
      ],
      chooses: [
        { en: 'The town where I am going is Lyon.', ans: "La ville où je vais est Lyon.", opts: ["La ville qui je vais est Lyon.", "La ville que je vais est Lyon."], uses: ['u36.ou'], tags: ['relatifs'] },
        { en: 'I never travel without a ticket.', ans: 'Je ne voyage jamais sans billet.', opts: ['Je ne jamais voyage sans billet.', 'Je voyage jamais sans billet.'], uses: ['u36.jamais'], tags: ['neg-autres'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Pourquoi tu restes ?' }], ans: 'Il pleut, donc je reste.', opts: ['Il pleut, parce que je reste.', 'Le train qui pleut.'], uses: ['u36.donc'] },
        { ctx: [{ s: 'Marc', fr: 'Tu voyages sans billet ?' }], ans: 'Non, je ne voyage jamais sans billet.', opts: ['Non, je ne voyage rien.', 'Non, je voyage personne.'], uses: ['u36.jamais'] }
      ],
      sorts: [{
        q: 'qui, que ou où ?', buckets: ['qui', 'que', 'où'], tags: ['relatifs'],
        cards: [{ t: "l'ami … m'aide", b: 0 }, { t: 'la femme … parle', b: 0 }, { t: 'le message … tu envoies', b: 1 }, { t: 'le livre … je lis', b: 1 }, { t: 'la ville … je vais', b: 2 }, { t: 'le café … on mange', b: 2 }],
        uses: ['u36.qui', 'u36.que', 'u36.ou']
      }],
      speak: ["D'abord le train, ensuite l'hôtel.", 'Je ne voyage jamais sans billet.']
    },
    {
      id: 'u36.l5', kind: 'lesson', title: 'Accord', topic: 'Agreement one more time',
      items: ['u36.contente', 'u36.prete', 'u36.bleue', 'u36.bonne', 'u36.meilleur', 'u36.mieux', 'u36.depuis', 'u36.peur'],
      sentences: [
        { fr: 'Nous sommes contents.', en: 'We are glad.', uses: ['u36.contente'], distract: ['content', 'contentes'] },
        { fr: 'Léa est prête.', en: 'Léa is ready.', uses: ['u36.prete'], distract: ['prêt', 'prêts'] },
        { fr: 'Une valise bleue.', en: 'A blue suitcase.', uses: ['u36.bleue'], distract: ['bleu', 'bleus'] },
        { fr: 'Tu parles mieux qu\'avant.', en: 'You speak better than before.', uses: ['u36.mieux'], distract: ['meilleur', 'bon'] }
      ],
      gaps: [
        { fr: 'Nous sommes ___.', ans: 'contents', opts: ['content', 'contentes'], en: 'We are glad. (mixed group)', uses: ['u36.contente'], tags: ['gender-agreement'] },
        { fr: 'Léa est ___.', ans: 'prête', opts: ['prêt', 'prêts'], en: 'Léa is ready.', uses: ['u36.prete'], tags: ['gender-agreement'] },
        { fr: 'Une valise ___.', ans: 'bleue', opts: ['bleu', 'bleus'], en: 'A blue suitcase.', uses: ['u36.bleue'], tags: ['adj-colour-agreement'] },
        { fr: '___ journée !', ans: 'Bonne', opts: ['Bon', 'Joyeux'], en: 'Have a good day!', uses: ['u36.bonne'], tags: ['souhaits'] },
        { fr: "C'est le ___ hôtel.", ans: 'meilleur', opts: ['mieux', 'pire'], en: 'It is the best hotel.', uses: ['u36.meilleur'], tags: ['superlatif'] },
        { fr: 'Tu parles ___ qu\'avant.', ans: 'mieux', opts: ['meilleur', 'bon'], en: 'You speak better than before.', uses: ['u36.mieux'], tags: ['adv-comp'] },
        { fr: 'J\'habite ici ___ mars.', ans: 'depuis', opts: ['pendant', 'il y a'], en: 'I have lived here since March.', uses: ['u36.depuis'], tags: ['depuis'] },
        { fr: "N'aie pas ___.", ans: 'peur', opts: ['honte', 'colère'], en: 'Do not be afraid.', uses: ['u36.peur'], tags: ['emotions'] }
      ],
      chooses: [
        { en: 'A blue suitcase.', ans: 'Une valise bleue.', opts: ['Une valise bleu.', 'Un valise bleue.'], uses: ['u36.bleue'], tags: ['adj-colour-agreement'] },
        { en: 'It is the best hotel.', ans: "C'est le meilleur hôtel.", opts: ["C'est le mieux hôtel.", "C'est le plus meilleur hôtel."], uses: ['u36.meilleur'], tags: ['superlatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Vous êtes prêts ?' }], ans: 'Nous sommes contents. Léa est prête.', opts: ['Nous sommes content.', 'Léa est prêt.'], uses: ['u36.contente', 'u36.prete'] },
        { ctx: [{ s: 'Marc', fr: 'Ton français ?' }], ans: 'Tu parles mieux qu\'avant.', opts: ['Tu parles meilleur qu\'avant.', 'Tu es plus bien.'], uses: ['u36.mieux'] }
      ],
      sorts: [{
        q: 'Adjectif ou adverbe ?', buckets: ['adjectif', 'adverbe'], tags: ['adv-comp'],
        cards: [{ t: 'contents', b: 0 }, { t: 'prête', b: 0 }, { t: 'bleue', b: 0 }, { t: 'mieux', b: 1 }, { t: 'moins vite', b: 1 }, { t: 'aussi bien', b: 1 }],
        uses: ['u36.contente', 'u36.prete', 'u36.bleue', 'u36.mieux']
      }],
      speak: ['Nous sommes contents.', 'Bonne journée !']
    },
    {
      id: 'u36.l6', kind: 'story', title: 'Message', topic: 'A note from the hotel',
      items: ['u36.salut', 'u36.arrive', 'u36.hotel', 'u36.demain', 'u36.bises', 'u36.reponds'],
      sentences: [
        { fr: 'Salut Léa !', en: 'Hi Léa!', uses: ['u36.salut'], distract: ['Bonjour madame', 'Cordialement'] },
        { fr: 'Je suis bien arrivé.', en: 'I arrived safely.', uses: ['u36.arrive'], distract: ['arrivée', 'ai arrivé'] },
        { fr: "L'hôtel est calme.", en: 'The hotel is quiet.', uses: ['u36.hotel'], distract: ['calmes', 'loin'] },
        { fr: 'Réponds-moi vite.', en: 'Reply to me soon.', uses: ['u36.reponds'], distract: ['me réponds', 'réponds moi pas'] }
      ],
      gaps: [
        { fr: '___ Léa !', ans: 'Salut', opts: ['Cordialement', 'Bonjour madame'], en: 'Hi Léa!', uses: ['u36.salut'], tags: ['tu-vous'] },
        { fr: 'Je suis bien ___. (Ali)', ans: 'arrivé', opts: ['arrivée', 'arriver'], en: 'I arrived safely.', uses: ['u36.arrive'], tags: ['passe-etre'] },
        { fr: "L'hôtel est ___.", ans: 'calme', opts: ['calmes', 'cher'], en: 'The hotel is quiet.', uses: ['u36.hotel'] },
        { fr: 'Demain, je ___ la ville.', ans: 'visite', opts: ['visites', 'visiter'], en: 'Tomorrow, I visit the town.', uses: ['u36.demain'] },
        { fr: 'Grosses ___.', ans: 'bises', opts: ['bise', 'cordialement'], en: 'Lots of love.', uses: ['u36.bises'], tags: ['tu-vous'] },
        { fr: 'Réponds-___ vite.', ans: 'moi', opts: ['me', 'lui'], en: 'Reply to me soon.', uses: ['u36.reponds'], tags: ['imperatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu es bien arrivé ?' }], ans: "Oui. L'hôtel est calme.", opts: ['Oui. Cordialement, l\'hôtel.', 'Non. Je suis arrivée, Ali.'], uses: ['u36.arrive', 'u36.hotel'] },
        { ctx: [{ s: 'Sara', fr: 'Tu écris à Léa ?' }], ans: 'Oui. Salut Léa ! Grosses bises.', opts: ['Oui. Cordialement, Léa, mon amie.', 'Oui. Pourriez-vous, Léa.'], uses: ['u36.salut', 'u36.bises'] }
      ],
      story: {
        title: 'Un message de l\'hôtel',
        lines: [
          { s: 'Ali', fr: 'Salut Léa ! Je suis bien arrivé.', en: 'Hi Léa! I arrived safely.' },
          { s: 'Ali', fr: "L'hôtel est calme.", en: 'The hotel is quiet.' },
          { s: 'Ali', fr: "J'avais déjà réservé, donc tout va bien.", en: 'I had already booked, so everything is fine.' },
          { s: 'Ali', fr: 'Demain, je visite la ville.', en: 'Tomorrow, I visit the town.' },
          { s: 'Ali', fr: 'Réponds-moi vite.', en: 'Reply to me soon.' },
          { s: 'Ali', fr: 'Grosses bises.', en: 'Lots of love.' }
        ],
        qs: [
          { q: 'Ali est bien arrivé ?', ans: 'Oui.', opts: ['Non.', 'Il a raté l\'hôtel.'], lines: [0] },
          { q: "L'hôtel est bruyant ?", ans: 'Non, il est calme.', opts: ['Oui.', 'Il est complet.'], lines: [1] },
          { q: 'Il avait réservé ?', ans: 'Oui, déjà.', opts: ['Non.', 'Il réserve demain.'], lines: [2] }
        ]
      },
      speak: ['Je suis bien arrivé.', 'Grosses bises.']
    },
    { id: 'u36.d2', kind: 'drill', title: 'Sprint accord', domain: 'b36acc' },
    { id: 'u36.cp', kind: 'checkpoint', title: 'Boss A2' },
    { id: 'u36.exam', kind: 'checkpoint', bandExam: 'A2', title: 'Examen A2' }
  ]
};

export const unitsA2b = [unit28, unit29, unit30, unit31, unit32, unit33, unit34, unit35, unit36];

export const drillsA2b = [
  { id: 'b28lien', title: 'Liens', kind: 'items', items: ['u28.dabord', 'u28.ensuite', 'u28.puis', 'u28.enfin', 'u28.parce', 'u28.mais', 'u28.donc', 'u28.comme'], unlockAt: 'u28.l2' },
  { id: 'b28qui', title: 'Qui, que, où', kind: 'gaps', unlockAt: 'u28.l5', gaps: [
    { fr: "C'est l'homme ___ parle.", ans: 'qui', opts: ['que', 'où'], en: 'It is the man who is speaking.' },
    { fr: 'Le livre ___ je lis.', ans: 'que', opts: ['qui', 'où'], en: 'The book that I am reading.' },
    { fr: "La ville ___ j'habite.", ans: 'où', opts: ['qui', 'que'], en: 'The town where I live.' },
    { fr: 'Je ne sors ___ le lundi.', ans: 'jamais', opts: ['rien', 'personne'], en: 'I never go out on Monday.' },
    { fr: 'Je ne vois ___.', ans: 'personne', opts: ['rien', 'jamais'], en: 'I do not see anyone.' },
    { fr: "Je n'ai plus ___ pain.", ans: 'de', opts: ['du', 'le'], en: 'I do not have any bread left.' }
  ] },
  { id: 'b29cond', title: 'Conditionnel', kind: 'conj', verbs: ['vouloir', 'pouvoir', 'être', 'parler'], tense: 'cond', unlockAt: 'u29.l2' },
  { id: 'b29avis', title: 'Avis', kind: 'items', items: ['u29.pense', 'u29.avis', 'u29.daccord', 'u29.pasdaccord', 'u29.voudrais', 'u29.pourriez', 'u29.accepter', 'u29.refuser'], unlockAt: 'u29.l5' },
  { id: 'b30pc', title: 'Passé', kind: 'conj', verbs: ['parler', 'aller', 'prendre'], tense: 'pc', unlockAt: 'u30.l1' },
  { id: 'b30temps', title: 'Temps', kind: 'items', items: ['u30.etais', 'u30.faisait', 'u30.irai', 'u30.si', 'u30.serais2', 'u30.leprends', 'u30.yvais', 'u30.depuis4'], unlockAt: 'u30.l4' },
  { id: 'b31svc', title: 'Services', kind: 'items', items: ['u31.poste', 'u31.colis', 'u31.timbre', 'u31.banque', 'u31.compte', 'u31.retirer', 'u31.deposer', 'u31.cheque'], unlockAt: 'u31.l2' },
  { id: 'b31dbl', title: 'Double', kind: 'conj', verbs: ['donner', 'se lever'], tense: 'pc', unlockAt: 'u31.l4' },
  { id: 'b32fete', title: 'Fêtes', kind: 'items', items: ['u32.noel', 'u32.paques', 'u32.juillet', 'u32.defile', 'u32.annee2', 'u32.anniv2', 'u32.voeux', 'u32.bonfete'], unlockAt: 'u32.l2' },
  { id: 'b32voeu', title: 'Dates', kind: 'choose', unlockAt: 'u32.l3', chooses: [
    { en: 'It is the first of January.', ans: "C'est le premier janvier.", opts: ["C'est le un janvier.", "C'est le première janvier."] },
    { en: 'Happy New Year!', ans: 'Bonne année !', opts: ['Bon année !', 'Joyeux année !'] },
    { en: 'Happy birthday!', ans: 'Joyeux anniversaire !', opts: ['Joyeuse anniversaire !', 'Bonne anniversaire !'] },
    { en: 'In Quebec, people celebrate Christmas too.', ans: 'Au Québec, on fête aussi Noël.', opts: ['En Québec, on fête aussi Noël.', 'À le Québec, on fête aussi Noël.'] },
    { en: 'We leave in August.', ans: 'Nous partons en août.', opts: ['Nous partons au août.', 'Nous partons à août.'] },
    { en: 'Best wishes.', ans: 'Meilleurs vœux.', opts: ['Meilleures vœux.', 'Meilleur vœux.'] }
  ] },
  { id: 'b33jouer', title: 'Jouer', kind: 'gaps', unlockAt: 'u33.l2', gaps: [
    { fr: 'Je joue ___ football.', ans: 'au', opts: ['du', 'de la'], en: 'I play football.' },
    { fr: 'Elle joue ___ piano.', ans: 'du', opts: ['au', 'de la'], en: 'She plays the piano.' },
    { fr: 'Il joue ___ guitare.', ans: 'de la', opts: ['du', 'au'], en: 'He plays the guitar.' },
    { fr: 'Je fais ___ vélo.', ans: 'du', opts: ['au', 'de la'], en: 'I go cycling.' },
    { fr: 'Elle fait ___ natation.', ans: 'de la', opts: ['du', 'au'], en: 'She goes swimming.' },
    { fr: 'Nous jouons ___ tennis.', ans: 'au', opts: ['du', 'de la'], en: 'We play tennis.' }
  ] },
  { id: 'b33ger', title: 'Gérondif', kind: 'items', items: ['u33.enregardant', 'u33.enecoutant', 'u33.enparlant', 'u33.enprenant', 'u33.portable', 'u33.cinema', 'u33.foot', 'u33.piano'], unlockAt: 'u33.l4' },
  { id: 'b34peur', title: 'Peur', kind: 'items', items: ['u34.content', 'u34.contente', 'u34.peur', 'u34.honte', 'u34.colere', 'u34.sens', 'u34.gentil2', 'u34.gentille'], unlockAt: 'u34.l3' },
  { id: 'b34mieux', title: 'Mieux', kind: 'gaps', unlockAt: 'u34.l4', gaps: [
    { fr: 'Elle chante ___ que lui.', ans: 'mieux', opts: ['meilleur', 'bien'], en: 'She sings better than he does.' },
    { fr: 'Il court plus ___ que moi.', ans: 'vite', opts: ['vites', 'meilleur'], en: 'He runs faster than I do.' },
    { fr: "J'___ peur.", ans: 'ai', opts: ['suis', 'es'], en: 'I am afraid.' },
    { fr: 'Léa est ___.', ans: 'contente', opts: ['content', 'contents'], en: 'Léa is glad.' },
    { fr: 'Elle est ___.', ans: 'généreuse', opts: ['généreux', 'généreuses'], en: 'She is generous.' },
    { fr: 'Parle moins ___.', ans: 'fort', opts: ['forte', 'forts'], en: 'Speak less loudly.' }
  ] },
  { id: 'b35recit', title: 'Récit', kind: 'items', items: ['u35.valise', 'u35.quai', 'u35.retard', 'u35.attendait', 'u35.arrive2', 'u35.parti2', 'u35.perdu3', 'u35.bagage'], unlockAt: 'u35.l2' },
  { id: 'b35pqp', title: 'Plus-que-parfait', kind: 'conj', verbs: ['parler', 'aller', 'finir'], tense: 'pqp', unlockAt: 'u35.l3' },
  { id: 'b36temps', title: 'Examen temps', kind: 'conj', verbs: ['aller', 'vouloir', 'être'], tense: 'cond', unlockAt: 'u36.l2' },
  { id: 'b36acc', title: 'Accord', kind: 'choose', unlockAt: 'u36.l5', chooses: [
    { en: 'Léa went to the post office.', ans: 'Léa est allée à la poste.', opts: ['Léa est allé à la poste.', 'Léa a allée à la poste.'] },
    { en: 'I would like a quiet room.', ans: 'Je voudrais une chambre calme.', opts: ['Je voudrai une chambre calme.', 'Je veux une chambre, vous.'] },
    { en: 'I sent it to him.', ans: 'Je le lui ai envoyé.', opts: ["J'ai le lui envoyé.", 'Je lui le ai envoyé.'] },
    { en: 'A blue suitcase.', ans: 'Une valise bleue.', opts: ['Une valise bleu.', 'Un valise bleue.'] },
    { en: 'I never travel without a ticket.', ans: 'Je ne voyage jamais sans billet.', opts: ['Je ne jamais voyage sans billet.', 'Je voyage jamais sans billet.'] },
    { en: 'I had already eaten.', ans: "J'avais déjà mangé.", opts: ["J'ai déjà mangé avant encore.", "J'étais déjà mangé."] }
  ] }
];
