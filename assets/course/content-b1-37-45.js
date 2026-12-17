/**
 * Le Petit Français — Units 37–45, B1 part 1.
 * Original sentences written for this app. No textbook (Édito) text is copied:
 * Édito appears only as a chapter reference. Grammar points follow the curriculum
 * map (Tex's French Grammar and Wikibooks as references only; no text copied).
 */

export const itemsB1a = [];
function I(unit, id, fr, en, extra = {}) {
  const say = extra.say || String(fr).replace(/[«»"""!?]/g, '').trim();
  const source = extra.source || 'original B1 (curriculum map)';
  itemsB1a.push({ unit, id, fr, en, kind: 'phrase', ...extra, say, source });
  return id;
}
const N = (g, extra = {}) => ({ kind: 'noun', g, ...extra });
const g = (fr, ans, opts, en, uses, tags, why) => ({ fr, ans, opts, en, uses: [].concat(uses), tags: [].concat(tags), ...(why ? { why } : {}) });
const s = (fr, en, uses, distract) => ({ fr, en, uses: [].concat(uses), distract });
const ch = (en, ans, opts, uses, tags) => ({ en, ans, opts, uses: [].concat(uses), tags: [].concat(tags) });
const rp = (speaker, ask, ans, opts, uses) => ({ ctx: [{ s: speaker, fr: ask }], ans, opts, uses: [].concat(uses) });
const so = (q, buckets, cards, uses, tags) => ({ q, buckets, tags: [].concat(tags), cards, uses });

/* ============ UNIT 37 — Opinions et arguments ============ */
const U37 = 'u37';
const SRC37 = 'original B1; opinion patterns after public grammar notes, no text copied';

I(U37, 'u37.pense', 'Je pense que ce film est bon.', 'I think this film is good.', { tags: ['opinion-que'], why: 'je pense que takes the indicative: est, not soit.', introducedIn: 'u37.l1', source: SRC37 });
I(U37, 'u37.crois', 'Je crois que Léa a raison.', 'I believe Léa is right.', { tags: ['opinion-que'], introducedIn: 'u37.l1', source: SRC37 });
I(U37, 'u37.trouve', 'Je trouve ce débat utile.', 'I find this debate useful.', { tags: ['opinion-que'], introducedIn: 'u37.l1', source: SRC37 });
I(U37, 'u37.avis', 'À mon avis, le bus est pratique.', 'In my opinion, the bus is handy.', { tags: ['opinion-que'], introducedIn: 'u37.l1', source: SRC37 });
I(U37, 'u37.selon', 'Selon moi, ce livre est clair.', 'In my view, this book is clear.', { tags: ['opinion-que'], introducedIn: 'u37.l1', source: SRC37 });
I(U37, 'u37.opinion', "l'opinion", 'the opinion', N('f', { pic: '💬', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l1', source: SRC37 }));
I(U37, 'u37.idee', "l'idée", 'the idea', N('f', { pic: '💡', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l1', source: SRC37 }));
I(U37, 'u37.point', 'le point de vue', 'the point of view', N('m', { pic: '👀', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l1', source: SRC37 }));

I(U37, 'u37.parce', 'Je reste parce que c\'est juste.', 'I stay because it is fair.', { tags: ['opinion-que', 'connecteurs'], why: 'parce que gives the reason, then a normal verb.', introducedIn: 'u37.l2', source: SRC37 });
I(U37, 'u37.car', 'Je vote pour, car c\'est utile.', 'I vote in favour, since it is useful.', { tags: ['opinion-que', 'connecteurs'], introducedIn: 'u37.l2', source: SRC37 });
I(U37, 'u37.puisque', 'Puisque tu es libre, viens.', 'Since you are free, come.', { tags: ['opinion-que', 'connecteurs'], introducedIn: 'u37.l2', source: SRC37 });
I(U37, 'u37.raison', 'la raison', 'the reason', N('f', { pic: '❓', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l2', source: SRC37 }));
I(U37, 'u37.argument', "l'argument", 'the point in a debate', N('m', { pic: '🗣️', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l2', source: SRC37 }));
I(U37, 'u37.exemple', "l'exemple", 'the example', N('m', { pic: '📌', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l2', source: SRC37 }));
I(U37, 'u37.preuve', 'la preuve', 'the proof', N('f', { pic: '🔎', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l2', source: SRC37 }));
I(U37, 'u37.clair', 'C\'est clair pour moi.', 'It is clear to me.', { tags: ['opinion-que'], introducedIn: 'u37.l2', source: SRC37 });

I(U37, 'u37.pour', 'Je suis pour le vélo.', 'I am in favour of the bike.', { tags: ['opinion-que'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.daccord', 'Je suis d\'accord avec Léa.', 'I agree with Léa.', { tags: ['opinion-que'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.toutafait', 'Tout à fait.', 'Quite so.', { tags: ['opinion-que'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.aussi', 'Moi aussi.', 'Me too. (I agree)', { tags: ['opinion-que'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.bonneidee', 'C\'est une bonne idée.', 'That is a good idea.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.utile', 'Ce projet est utile.', 'This project is useful.', { tags: ['opinion-que'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.important', 'Ce point est important.', 'This point is important.', { tags: ['opinion-que'], introducedIn: 'u37.l3', source: SRC37 });
I(U37, 'u37.juste', 'Cette règle est juste.', 'This rule is fair.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l3', source: SRC37 });

I(U37, 'u37.contre', 'Je suis contre cette idée.', 'I am against this idea.', { tags: ['opinion-que'], introducedIn: 'u37.l4', source: SRC37 });
I(U37, 'u37.pasdaccord', 'Je ne suis pas d\'accord.', 'I do not agree.', { tags: ['opinion-que', 'neg-ne-pas'], introducedIn: 'u37.l4', source: SRC37 });
I(U37, 'u37.pasdutout', 'Pas du tout.', 'Not at all.', { tags: ['opinion-que'], introducedIn: 'u37.l4', source: SRC37 });
I(U37, 'u37.moinon', 'Moi non plus.', 'Me neither.', { tags: ['opinion-que'], introducedIn: 'u37.l4', source: SRC37 });
I(U37, 'u37.faux', 'Je trouve ça faux.', 'I find that wrong.', { tags: ['opinion-que'], introducedIn: 'u37.l4', source: SRC37 });
I(U37, 'u37.probleme', 'le problème', 'the problem', N('m', { pic: '⚠️', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l4', source: SRC37 }));
I(U37, 'u37.risque', 'le risque', 'the risk', N('m', { pic: '🚧', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l4', source: SRC37 }));
I(U37, 'u37.douteux', 'Ce plan est douteux.', 'This plan is doubtful.', { tags: ['opinion-que'], introducedIn: 'u37.l4', source: SRC37 });

I(U37, 'u37.filmbon', 'Ce film est bon.', 'This film is good.', { tags: ['opinion-que', 'gender-agreement'], why: 'bon stays bon with a masculine noun.', introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.ideebonne', 'Cette idée est bonne.', 'This idea is good.', { tags: ['opinion-que', 'gender-agreement'], why: 'bonne agrees with idée, feminine.', introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.argsolide', 'Cet argument est solide.', 'This point is solid.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.preuvesolide', 'Cette preuve est solide.', 'This proof is solid.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.debatutile', 'Un débat utile.', 'A useful debate.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.questionutile', 'Une question utile.', 'A useful question.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.avisclair', 'Un avis clair.', 'A clear view.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l5', source: SRC37 });
I(U37, 'u37.raisonclaire', 'Une raison claire.', 'A clear reason.', { tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l5', source: SRC37 });

I(U37, 'u37.main', 'Je lève la main.', 'I raise my hand.', { tags: ['opinion-que'], introducedIn: 'u37.l6', source: SRC37 });
I(U37, 'u37.parole', 'J\'ai la parole.', 'I have the floor.', { tags: ['opinion-que'], introducedIn: 'u37.l6', source: SRC37 });
I(U37, 'u37.conclure', 'Pour conclure, je suis pour.', 'To conclude, I am in favour.', { tags: ['opinion-que'], introducedIn: 'u37.l6', source: SRC37 });
I(U37, 'u37.eleve', "l'élève", 'the student', N('m', { pic: '🧑‍🎓', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l6', source: SRC37 }));
I(U37, 'u37.prof', 'la professeure', 'the teacher', N('f', { pic: '👩‍🏫', tags: ['opinion-que', 'gender-agreement'], introducedIn: 'u37.l6', source: SRC37 }));
I(U37, 'u37.cours37', 'Le cours parle du vélo.', 'The class is about the bike.', { tags: ['opinion-que'], introducedIn: 'u37.l6', source: SRC37 });

const unit37 = {
  id: 'u37', title: 'Opinions et arguments', emoji: '💬', topic: 'Give an opinion and a reason',
  can: 'Je peux donner un avis, dire pour ou contre, et expliquer avec parce que, car ou puisque.',
  classRef: 'B1 · map U37',
  guide: {
    notes: [
      'je pense que, je crois que and je trouve que take the indicative: je pense que ce film est bon.',
      'parce que, car and puisque give a reason. The verb after them stays in the indicative.',
      'pour / contre, d\'accord / pas d\'accord, tout à fait, moi aussi, pas du tout, moi non plus.',
      'Adjectives agree: ce film est bon, cette idée est bonne, une raison claire, un avis clair.'
    ],
    edito: 'Édito B1 — opinions (chapter reference only).'
  },
  nodes: [
    {
      id: 'u37.l1', kind: 'lesson', title: 'Avis', topic: 'I think that…',
      items: ['u37.pense', 'u37.crois', 'u37.trouve', 'u37.avis', 'u37.selon', 'u37.opinion', 'u37.idee', 'u37.point'],
      sentences: [
        s('Je pense que ce film est bon.', 'I think this film is good.', 'u37.pense', ['crois', 'trouve']),
        s('Je crois que Léa a raison.', 'I believe Léa is right.', 'u37.crois', ['pense', 'selon']),
        s('À mon avis, le bus est pratique.', 'In my opinion, the bus is handy.', 'u37.avis', ['selon', 'trouve']),
        s('Selon moi, ce livre est clair.', 'In my view, this book is clear.', 'u37.selon', ['avis', 'pense'])
      ],
      gaps: [
        g('Je ___ que ce film est bon.', 'pense', ['crois pas', 'soit'], 'I think this film is good.', 'u37.pense', 'opinion-que', 'pense que, then the normal verb est.'),
        g('Je ___ que Léa a raison.', 'crois', ['pense pas', 'soit'], 'I believe Léa is right.', 'u37.crois', 'opinion-que'),
        g('Je ___ ce débat utile.', 'trouve', ['pense que', 'crois que'], 'I find this debate useful.', 'u37.trouve', 'opinion-que'),
        g('___ mon avis, le bus est pratique.', 'À', ['Selon', 'Pour'], 'In my opinion, the bus is handy.', 'u37.avis', 'opinion-que'),
        g('___ moi, ce livre est clair.', 'Selon', ['À mon', 'Pour'], 'In my view, this book is clear.', 'u37.selon', 'opinion-que'),
        g("C'est ___ opinion de Léa.", 'l\'', ['le', 'la'], 'It is Léa\'s opinion.', 'u37.opinion', 'gender-agreement'),
        g("C'est une bonne ___.", 'idée', ['avis', 'point'], 'It is a good idea.', 'u37.idee', 'gender-agreement'),
        g('Mon ___ de vue est simple.', 'point', ['idée', 'avis'], 'My point of view is simple.', 'u37.point', 'opinion-que')
      ],
      chooses: [
        ch('I think this film is good.', 'Je pense que ce film est bon.', ['Je pense que ce film soit bon.', 'Je pense ce film est bon.'], 'u37.pense', 'opinion-que'),
        ch('In my view, this book is clear.', 'Selon moi, ce livre est clair.', ['Selon moi, ce livre soit clair.', 'À le moi, ce livre est clair.'], 'u37.selon', 'opinion-que')
      ],
      replies: [
        rp('Sara', 'Tu aimes ce film ?', 'Je pense que ce film est bon.', ['Je pense que ce film soit bon.', 'Selon le film est.'], 'u37.pense'),
        rp('Marc', 'Et ce livre ?', 'Selon moi, ce livre est clair.', ['Selon moi, ce livre soit clair.', 'Je crois que le livre soit.'], 'u37.selon')
      ],
      sorts: [so('Avis ou nom ?', ['avis', 'nom'], [
        { t: 'je pense que', b: 0 }, { t: 'je crois que', b: 0 }, { t: 'à mon avis', b: 0 },
        { t: "l'opinion", b: 1 }, { t: "l'idée", b: 1 }, { t: 'le point de vue', b: 1 }
      ], ['u37.pense', 'u37.crois', 'u37.avis', 'u37.opinion', 'u37.idee', 'u37.point'], 'opinion-que')],
      speak: ['Je pense que ce film est bon.', 'Selon moi, ce livre est clair.']
    },
    {
      id: 'u37.l2', kind: 'lesson', title: 'Car', topic: 'because, since',
      items: ['u37.parce', 'u37.car', 'u37.puisque', 'u37.raison', 'u37.argument', 'u37.exemple', 'u37.preuve', 'u37.clair'],
      sentences: [
        s('Je reste parce que c\'est juste.', 'I stay because it is fair.', 'u37.parce', ['car', 'puisque']),
        s('Je vote pour, car c\'est utile.', 'I vote in favour, since it is useful.', 'u37.car', ['parce que', 'puisque']),
        s('Puisque tu es libre, viens.', 'Since you are free, come.', 'u37.puisque', ['parce que', 'car']),
        s('C\'est clair pour moi.', 'It is clear to me.', 'u37.clair', ['juste', 'utile'])
      ],
      gaps: [
        g('Je reste ___ c\'est juste.', 'parce que', ['car que', 'donc'], 'I stay because it is fair.', 'u37.parce', 'opinion-que', 'The reason comes after parce que.'),
        g('Je vote pour, ___ c\'est utile.', 'car', ['parce', 'dont'], 'I vote in favour, since it is useful.', 'u37.car', 'connecteurs'),
        g('___ tu es libre, viens.', 'Puisque', ['Car que', 'Donc'], 'Since you are free, come.', 'u37.puisque', 'connecteurs'),
        g('Voici la ___ de mon choix.', 'raison', ['preuve', 'exemple'], 'Here is the reason for my choice.', 'u37.raison', 'gender-agreement'),
        g("Cet ___ est solide.", 'argument', ['opinion', 'idée'], 'This point is solid.', 'u37.argument', 'gender-agreement'),
        g('Je donne un ___.', 'exemple', ['raison', 'preuve'], 'I give an example.', 'u37.exemple', 'opinion-que'),
        g('J\'ai la ___.', 'preuve', ['raison', 'exemple'], 'I have the proof.', 'u37.preuve', 'gender-agreement'),
        g('C\'est ___ pour moi.', 'clair', ['claire', 'clairs'], 'It is clear to me.', 'u37.clair', 'gender-agreement')
      ],
      chooses: [
        ch('I stay because it is fair.', 'Je reste parce que c\'est juste.', ['Je reste car que c\'est juste.', 'Je reste donc c\'est juste, sans raison.'], 'u37.parce', 'opinion-que'),
        ch('Since you are free, come.', 'Puisque tu es libre, viens.', ['Car tu es libre, viens que.', 'Donc tu es libre, viens parce.'], 'u37.puisque', 'connecteurs')
      ],
      replies: [
        rp('Léa', 'Pourquoi tu restes ?', 'Parce que c\'est juste.', ['Car que c\'est juste.', 'Donc c\'est la question.'], 'u37.parce'),
        rp('Sara', 'Tu viens ?', 'Puisque je suis libre, oui.', ['Car que je suis libre.', 'Donc libre, sans verbe.'], 'u37.puisque')
      ],
      sorts: [so('Raison ou nom ?', ['raison', 'nom'], [
        { t: 'parce que', b: 0 }, { t: 'car', b: 0 }, { t: 'puisque', b: 0 },
        { t: 'la raison', b: 1 }, { t: "l'exemple", b: 1 }, { t: 'la preuve', b: 1 }
      ], ['u37.parce', 'u37.car', 'u37.puisque', 'u37.raison', 'u37.exemple', 'u37.preuve'], 'connecteurs')],
      speak: ['Je reste parce que c\'est juste.', 'Puisque tu es libre, viens.']
    },
    { id: 'u37.d1', kind: 'drill', title: 'Sprint avis', domain: 'b37avis' },
    {
      id: 'u37.l3', kind: 'lesson', title: 'Pour', topic: 'in favour',
      items: ['u37.pour', 'u37.daccord', 'u37.toutafait', 'u37.aussi', 'u37.bonneidee', 'u37.utile', 'u37.important', 'u37.juste'],
      sentences: [
        s('Je suis pour le vélo.', 'I am in favour of the bike.', 'u37.pour', ['contre', 'd\'accord']),
        s('Je suis d\'accord avec Léa.', 'I agree with Léa.', 'u37.daccord', ['contre', 'pour']),
        s('C\'est une bonne idée.', 'That is a good idea.', 'u37.bonneidee', ['mauvaise', 'fausse']),
        s('Cette règle est juste.', 'This rule is fair.', 'u37.juste', ['faux', 'douteux'])
      ],
      gaps: [
        g('Je suis ___ le vélo.', 'pour', ['contre', 'chez'], 'I am in favour of the bike.', 'u37.pour', 'opinion-que'),
        g('Je suis ___ avec Léa.', 'd\'accord', ['pour', 'contre'], 'I agree with Léa.', 'u37.daccord', 'opinion-que'),
        g('___.', 'Tout à fait', ['Pas du tout', 'Moi non plus'], 'Quite so.', 'u37.toutafait', 'opinion-que'),
        g('Tu aimes le vélo ? ___.', 'Moi aussi', ['Moi non plus', 'Pas du tout'], 'Me too.', 'u37.aussi', 'opinion-que'),
        g('C\'est une ___ idée.', 'bonne', ['bon', 'bons'], 'That is a good idea.', 'u37.bonneidee', 'gender-agreement'),
        g('Ce projet est ___.', 'utile', ['utiles', 'utile e'], 'This project is useful.', 'u37.utile', 'opinion-que'),
        g('Ce point est ___.', 'important', ['importante', 'importants'], 'This point is important.', 'u37.important', 'gender-agreement'),
        g('Cette règle est ___.', 'juste', ['justes', 'juste e'], 'This rule is fair.', 'u37.juste', 'gender-agreement')
      ],
      chooses: [
        ch('I agree with Léa.', 'Je suis d\'accord avec Léa.', ['Je suis d\'accord de Léa.', 'Je suis accord avec Léa.'], 'u37.daccord', 'opinion-que'),
        ch('That is a good idea.', 'C\'est une bonne idée.', ['C\'est un bonne idée.', 'C\'est une bon idée.'], 'u37.bonneidee', 'gender-agreement')
      ],
      replies: [
        rp('Léa', 'On prend le vélo ?', 'Je suis pour. Tout à fait.', ['Je suis contre le oui.', 'Pas du tout, moi aussi.'], ['u37.pour', 'u37.toutafait']),
        rp('Marc', 'Tu es d\'accord ?', 'Oui, moi aussi.', ['Oui, moi non plus.', 'Non, tout à fait contre le oui.'], 'u37.aussi')
      ],
      sorts: [so('Pour ou adjectif ?', ['pour', 'adjectif'], [
        { t: 'je suis pour', b: 0 }, { t: 'd\'accord', b: 0 }, { t: 'moi aussi', b: 0 },
        { t: 'bonne idée', b: 1 }, { t: 'utile', b: 1 }, { t: 'juste', b: 1 }
      ], ['u37.pour', 'u37.daccord', 'u37.aussi', 'u37.bonneidee', 'u37.utile', 'u37.juste'], 'opinion-que')],
      speak: ['Je suis pour le vélo.', 'Je suis d\'accord avec Léa.']
    },
    {
      id: 'u37.l4', kind: 'lesson', title: 'Contre', topic: 'against',
      items: ['u37.contre', 'u37.pasdaccord', 'u37.pasdutout', 'u37.moinon', 'u37.faux', 'u37.probleme', 'u37.risque', 'u37.douteux'],
      sentences: [
        s('Je suis contre cette idée.', 'I am against this idea.', 'u37.contre', ['pour', 'd\'accord']),
        s('Je ne suis pas d\'accord.', 'I do not agree.', 'u37.pasdaccord', ['d\'accord', 'pour']),
        s('Je trouve ça faux.', 'I find that wrong.', 'u37.faux', ['juste', 'clair']),
        s('Ce plan est douteux.', 'This plan is doubtful.', 'u37.douteux', ['utile', 'juste'])
      ],
      gaps: [
        g('Je suis ___ cette idée.', 'contre', ['pour', 'chez'], 'I am against this idea.', 'u37.contre', 'opinion-que'),
        g('Je ne suis pas ___.', 'd\'accord', ['contre', 'pour'], 'I do not agree.', 'u37.pasdaccord', 'neg-ne-pas'),
        g('Tu aimes ça ? ___.', 'Pas du tout', ['Tout à fait', 'Moi aussi'], 'Not at all.', 'u37.pasdutout', 'opinion-que'),
        g('Je n\'aime pas ça. ___.', 'Moi non plus', ['Moi aussi', 'Tout à fait'], 'Me neither.', 'u37.moinon', 'opinion-que'),
        g('Je trouve ça ___.', 'faux', ['fausse', 'faux e'], 'I find that wrong.', 'u37.faux', 'gender-agreement'),
        g('Voici le ___.', 'problème', ['risque', 'preuve'], 'Here is the problem.', 'u37.probleme', 'gender-agreement'),
        g('Il y a un ___.', 'risque', ['problème', 'preuve'], 'There is a risk.', 'u37.risque', 'gender-agreement'),
        g('Ce plan est ___.', 'douteux', ['douteuse', 'douteux e'], 'This plan is doubtful.', 'u37.douteux', 'gender-agreement')
      ],
      chooses: [
        ch('I do not agree.', 'Je ne suis pas d\'accord.', ['Je suis pas d\'accord.', 'Je ne suis d\'accord pas.'], 'u37.pasdaccord', 'neg-ne-pas'),
        ch('Me neither.', 'Moi non plus.', ['Moi aussi non.', 'Moi ne plus.'], 'u37.moinon', 'opinion-que')
      ],
      replies: [
        rp('Sara', 'Tu es pour cette idée ?', 'Non, je suis contre.', ['Oui, je suis contre le oui.', 'Je suis pour contre.'], 'u37.contre'),
        rp('Marc', 'Tu es d\'accord ?', 'Pas du tout.', ['Tout à fait non plus oui.', 'Moi aussi, pas.'], 'u37.pasdutout')
      ],
      sorts: [so('Contre ou nom ?', ['contre', 'nom'], [
        { t: 'je suis contre', b: 0 }, { t: 'pas d\'accord', b: 0 }, { t: 'moi non plus', b: 0 },
        { t: 'le problème', b: 1 }, { t: 'le risque', b: 1 }, { t: 'douteux', b: 0 }
      ], ['u37.contre', 'u37.pasdaccord', 'u37.moinon', 'u37.probleme', 'u37.risque', 'u37.douteux'], 'opinion-que')],
      speak: ['Je suis contre cette idée.', 'Je ne suis pas d\'accord.']
    },
    {
      id: 'u37.l5', kind: 'lesson', title: 'Accord', topic: 'adjective agreement',
      items: ['u37.filmbon', 'u37.ideebonne', 'u37.argsolide', 'u37.preuvesolide', 'u37.debatutile', 'u37.questionutile', 'u37.avisclair', 'u37.raisonclaire'],
      sentences: [
        s('Ce film est bon.', 'This film is good.', 'u37.filmbon', ['bonne', 'bons']),
        s('Cette idée est bonne.', 'This idea is good.', 'u37.ideebonne', ['bon', 'bons']),
        s('Un débat utile.', 'A useful debate.', 'u37.debatutile', ['utile e', 'utiles']),
        s('Une raison claire.', 'A clear reason.', 'u37.raisonclaire', ['clair', 'clairs'])
      ],
      gaps: [
        g('Ce film est ___.', 'bon', ['bonne', 'bons'], 'This film is good.', 'u37.filmbon', 'gender-agreement', 'film is masculine.'),
        g('Cette idée est ___.', 'bonne', ['bon', 'bons'], 'This idea is good.', 'u37.ideebonne', 'gender-agreement'),
        g('Cet argument est ___.', 'solide', ['solides', 'solid'], 'This point is solid.', 'u37.argsolide', 'gender-agreement'),
        g('Cette preuve est ___.', 'solide', ['solide e', 'solides'], 'This proof is solid.', 'u37.preuvesolide', 'gender-agreement'),
        g('Un débat ___.', 'utile', ['utiles', 'utile e'], 'A useful debate.', 'u37.debatutile', 'gender-agreement'),
        g('Une question ___.', 'utile', ['utiles', 'utile e'], 'A useful question.', 'u37.questionutile', 'gender-agreement'),
        g('Un avis ___.', 'clair', ['claire', 'clairs'], 'A clear view.', 'u37.avisclair', 'gender-agreement'),
        g('Une raison ___.', 'claire', ['clair', 'clairs'], 'A clear reason.', 'u37.raisonclaire', 'gender-agreement')
      ],
      chooses: [
        ch('This idea is good.', 'Cette idée est bonne.', ['Cette idée est bon.', 'Cet idée est bonne.'], 'u37.ideebonne', 'gender-agreement'),
        ch('A clear reason.', 'Une raison claire.', ['Une raison clair.', 'Un raison claire.'], 'u37.raisonclaire', 'gender-agreement')
      ],
      replies: [
        rp('Léa', 'Le film est bon ?', 'Oui, ce film est bon.', ['Oui, ce film est bonne.', 'Oui, cette film est bon.'], 'u37.filmbon'),
        rp('Sara', 'Et ton avis ?', 'J\'ai un avis clair.', ['J\'ai une avis claire.', 'J\'ai un avis claire.'], 'u37.avisclair')
      ],
      sorts: [so('Masculin ou féminin ?', ['masculin', 'féminin'], [
        { t: 'ce film est bon', b: 0 }, { t: 'cet argument est solide', b: 0 }, { t: 'un avis clair', b: 0 },
        { t: 'cette idée est bonne', b: 1 }, { t: 'une question utile', b: 1 }, { t: 'une raison claire', b: 1 }
      ], ['u37.filmbon', 'u37.argsolide', 'u37.avisclair', 'u37.ideebonne', 'u37.questionutile', 'u37.raisonclaire'], 'gender-agreement')],
      speak: ['Ce film est bon.', 'Cette idée est bonne.']
    },
    {
      id: 'u37.l6', kind: 'story', title: 'Classe', topic: 'Defend an opinion in class',
      items: ['u37.main', 'u37.parole', 'u37.conclure', 'u37.eleve', 'u37.prof', 'u37.cours37'],
      sentences: [
        s('Je lève la main.', 'I raise my hand.', 'u37.main', ['parole', 'conclure']),
        s('J\'ai la parole.', 'I have the floor.', 'u37.parole', ['main', 'cours']),
        s('Pour conclure, je suis pour.', 'To conclude, I am in favour.', 'u37.conclure', ['contre', 'donc']),
        s('Le cours parle du vélo.', 'The class is about the bike.', 'u37.cours37', ['bus', 'film'])
      ],
      gaps: [
        g('Je lève la ___.', 'main', ['parole', 'preuve'], 'I raise my hand.', 'u37.main', 'opinion-que'),
        g('J\'ai la ___.', 'parole', ['main', 'raison'], 'I have the floor.', 'u37.parole', 'opinion-que'),
        g('Pour ___, je suis pour.', 'conclure', ['contre', 'car'], 'To conclude, I am in favour.', 'u37.conclure', 'opinion-que'),
        g("L'___ lève la main.", 'élève', ['idée', 'avis'], 'The student raises a hand.', 'u37.eleve', 'gender-agreement'),
        g('La ___ écoute.', 'professeure', ['professeur e', 'élève'], 'The teacher listens.', 'u37.prof', 'gender-agreement'),
        g('Le ___ parle du vélo.', 'cours', ['bus', 'film'], 'The class is about the bike.', 'u37.cours37', 'opinion-que')
      ],
      replies: [
        rp('Prof', 'Ali, tu as la parole.', 'Je pense que le vélo est utile.', ['Je pense que le vélo soit utile.', 'Je suis le vélo.'], 'u37.parole'),
        rp('Léa', 'Alors, ta fin ?', 'Pour conclure, je suis pour.', ['Pour conclure, je suis soit.', 'Car conclure contre.'], 'u37.conclure')
      ],
      story: {
        title: 'En classe',
        lines: [
          { s: 'Prof', fr: 'Le cours parle du vélo. Qui veut parler ?', en: 'The class is about the bike. Who wants to speak?' },
          { s: 'Ali', fr: 'Je lève la main.', en: 'I raise my hand.' },
          { s: 'Prof', fr: 'Ali, tu as la parole.', en: 'Ali, you have the floor.' },
          { s: 'Ali', fr: 'Je pense que le vélo est utile, parce que c\'est pratique.', en: 'I think the bike is useful, because it is handy.' },
          { s: 'Léa', fr: 'Je suis d\'accord. Cet argument est solide.', en: 'I agree. This point is solid.' },
          { s: 'Ali', fr: 'Pour conclure, je suis pour.', en: 'To conclude, I am in favour.' }
        ],
        qs: [
          { q: 'De quoi parle le cours ?', ans: 'Du vélo.', opts: ['Du train.', 'D\'un film.'], lines: [0] },
          { q: 'Ali est pour ou contre ?', ans: 'Il est pour.', opts: ['Il est contre.', 'Il ne parle pas.'], lines: [3, 5] },
          { q: 'Léa est d\'accord ?', ans: 'Oui.', opts: ['Non.', 'Elle sort.'], lines: [4] }
        ]
      },
      speak: ['Je lève la main.', 'Pour conclure, je suis pour.']
    },
    { id: 'u37.d2', kind: 'drill', title: 'Sprint car', domain: 'b37car' },
    { id: 'u37.cp', kind: 'checkpoint', title: 'Boss avis' }
  ]
};

/* ============ UNIT 38 — Le subjonctif présent (1) ============ */
const U38 = 'u38';
const SRC38 = 'original B1; subjunctive forms after public conjugation tables, no text copied';

I(U38, 'u38.fautque', 'Il faut que tu parles.', 'You have to speak.', { tags: ['subjonctif'], why: 'il faut que takes the subjunctive. For parler, tu parles.', introducedIn: 'u38.l1', source: SRC38 });
I(U38, 'u38.fautil', 'Il faut qu\'il finisse.', 'He has to finish.', { tags: ['subjonctif'], introducedIn: 'u38.l1', source: SRC38 });
I(U38, 'u38.fautnous', 'Il faut que nous partions.', 'We have to leave.', { tags: ['subjonctif'], why: 'partir: nous partions, not partons, after il faut que.', introducedIn: 'u38.l1', source: SRC38 });
I(U38, 'u38.necessaire', 'Il est nécessaire que tu écoutes.', 'It is necessary that you listen.', { tags: ['subjonctif'], introducedIn: 'u38.l1', source: SRC38 });
I(U38, 'u38.besoin', 'le besoin', 'the need', N('m', { pic: '🆘', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l1', source: SRC38 }));
I(U38, 'u38.devoir38', 'le devoir', 'the duty', N('m', { pic: '📋', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l1', source: SRC38 }));
I(U38, 'u38.obligation', "l'obligation", 'the obligation', N('f', { pic: '⚖️', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l1', source: SRC38 }));
I(U38, 'u38.regle', 'la règle', 'the rule', N('f', { pic: '📏', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l1', source: SRC38 }));

I(U38, 'u38.veuxque', 'Je veux que tu restes.', 'I want you to stay.', { tags: ['subjonctif'], why: 'je veux que takes the subjunctive: tu restes.', introducedIn: 'u38.l2', source: SRC38 });
I(U38, 'u38.veutque', 'Elle veut que je vienne.', 'She wants me to come.', { tags: ['subjonctif'], introducedIn: 'u38.l2', source: SRC38 });
I(U38, 'u38.souhaite', 'Je souhaite que tu réussisses.', 'I hope you succeed.', { tags: ['subjonctif'], introducedIn: 'u38.l2', source: SRC38 });
I(U38, 'u38.souhait', 'le souhait', 'the wish', N('m', { pic: '🌟', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l2', source: SRC38 }));
I(U38, 'u38.desir', 'le désir', 'the desire', N('m', { pic: '💭', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l2', source: SRC38 }));
I(U38, 'u38.envies', 'J\'ai envie que tu viennes.', 'I want you to come.', { tags: ['subjonctif'], introducedIn: 'u38.l2', source: SRC38 });
I(U38, 'u38.prefere', 'Je préfère que tu choisisses.', 'I prefer you to choose.', { tags: ['subjonctif'], introducedIn: 'u38.l2', source: SRC38 });
I(U38, 'u38.demande38', 'Je demande que tu attendes.', 'I ask you to wait.', { tags: ['subjonctif'], introducedIn: 'u38.l2', source: SRC38 });

I(U38, 'u38.parle', 'Il faut que je parle.', 'I must speak.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.parlions', 'Il faut que nous parlions.', 'We must speak.', { tags: ['subjonctif'], why: 'nous parlions: the nous form adds -ions to the stem.', introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.finisse', 'Il faut que tu finisses.', 'You must finish.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.finissions', 'Il faut que nous finissions.', 'We must finish.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.attendes', 'Il faut que tu attendes.', 'You must wait.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.vende', 'Il faut que je vende le vélo.', 'I must sell the bike.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.choisisse', 'Il faut qu\'elle choisisse.', 'She must choose.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });
I(U38, 'u38.reponde', 'Il faut qu\'elle réponde.', 'She must answer.', { tags: ['subjonctif'], introducedIn: 'u38.l3', source: SRC38 });

I(U38, 'u38.sois', 'Il faut que tu sois là.', 'You must be there.', { tags: ['subjonctif'], why: 'être: tu sois, il soit, nous soyons.', introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.soit', 'Il faut qu\'il soit prêt.', 'He must be ready.', { tags: ['subjonctif'], introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.soyons', 'Il faut que nous soyons calmes.', 'We must stay calm.', { tags: ['subjonctif'], introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.aie', 'Il faut que j\'aie un billet.', 'I must have a ticket.', { tags: ['subjonctif'], why: 'avoir: j\'aie, tu aies, il ait.', introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.ait', 'Il faut qu\'elle ait le temps.', 'She must have the time.', { tags: ['subjonctif'], introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.aille', 'Il faut que j\'aille au cours.', 'I must go to class.', { tags: ['subjonctif'], why: 'aller: j\'aille, tu ailles, il aille.', introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.ailles', 'Il faut que tu ailles chez Léa.', 'You must go to Léa\'s.', { tags: ['subjonctif'], introducedIn: 'u38.l4', source: SRC38 });
I(U38, 'u38.fasse', 'Il faut que je fasse attention.', 'I must be careful.', { tags: ['subjonctif'], why: 'faire: je fasse, nous fassions.', introducedIn: 'u38.l4', source: SRC38 });

I(U38, 'u38.conseil', 'le conseil', 'the piece of advice', N('m', { pic: '💡', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l5', source: SRC38 }));
I(U38, 'u38.conseille', 'Je te conseille de dormir.', 'I advise you to sleep.', { tags: ['subjonctif', 'il-faut'], why: 'conseiller de takes the infinitive, not que.', introducedIn: 'u38.l5', source: SRC38 });
I(U38, 'u38.mieux38', 'Il vaut mieux que tu dormes.', 'You had better sleep.', { tags: ['subjonctif'], introducedIn: 'u38.l5', source: SRC38 });
I(U38, 'u38.importantque', 'Il est important que tu écoutes.', 'It is important that you listen.', { tags: ['subjonctif'], introducedIn: 'u38.l5', source: SRC38 });
I(U38, 'u38.patience', 'la patience', 'patience', N('f', { pic: '⏳', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l5', source: SRC38 }));
I(U38, 'u38.calme38', 'Il faut que tu sois calme.', 'You must be calm.', { tags: ['subjonctif'], introducedIn: 'u38.l5', source: SRC38 });
I(U38, 'u38.aide', "l'aide", 'the help', N('f', { pic: '🤝', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l5', source: SRC38 }));
I(U38, 'u38.ami38', "l'ami", 'the friend', N('m', { pic: '🧑', tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l5', source: SRC38 }));

I(U38, 'u38.fatigue', 'Tu as l\'air fatigué.', 'You look tired.', { tags: ['subjonctif', 'gender-agreement'], introducedIn: 'u38.l6', source: SRC38 });
I(U38, 'u38.repose', 'Il faut que tu te reposes.', 'You must rest.', { tags: ['subjonctif'], introducedIn: 'u38.l6', source: SRC38 });
I(U38, 'u38.manges', 'Il faut que tu manges.', 'You must eat.', { tags: ['subjonctif'], introducedIn: 'u38.l6', source: SRC38 });
I(U38, 'u38.dormes', 'Il vaut mieux que je dorme.', 'I had better sleep.', { tags: ['subjonctif'], introducedIn: 'u38.l6', source: SRC38 });
I(U38, 'u38.merci38', 'Merci pour le conseil.', 'Thanks for the advice.', { tags: ['subjonctif'], introducedIn: 'u38.l6', source: SRC38 });
I(U38, 'u38.promis', 'C\'est promis.', 'I promise.', { tags: ['subjonctif'], introducedIn: 'u38.l6', source: SRC38 });

const unit38 = {
  id: 'u38', title: 'Le subjonctif présent (1)', emoji: '✋', topic: 'Necessity and wishes with the present subjunctive',
  can: 'Je peux dire il faut que et je veux que avec le subjonctif, pour être, avoir, aller, faire et les verbes réguliers.',
  classRef: 'B1 · map U38',
  guide: {
    notes: [
      'il faut que, il est nécessaire que and il est important que take the subjunctive.',
      'je veux que, je souhaite que and j\'ai envie que also take the subjunctive. je conseille de takes the infinitive.',
      'Regular: je parle, nous parlions; tu finisses, nous finissions; tu attendes; je vende.',
      'être: sois, soit, soyons. avoir: aie, ait. aller: aille, ailles. faire: fasse.'
    ],
    edito: 'Édito B1 — nécessité (chapter reference only).'
  },
  nodes: [
    {
      id: 'u38.l1', kind: 'lesson', title: 'Il faut', topic: 'il faut que',
      items: ['u38.fautque', 'u38.fautil', 'u38.fautnous', 'u38.necessaire', 'u38.besoin', 'u38.devoir38', 'u38.obligation', 'u38.regle'],
      sentences: [
        s('Il faut que tu parles.', 'You have to speak.', 'u38.fautque', ['parler', 'parle']),
        s('Il faut qu\'il finisse.', 'He has to finish.', 'u38.fautil', ['finit', 'finir']),
        s('Il faut que nous partions.', 'We have to leave.', 'u38.fautnous', ['partons', 'partir']),
        s('Il est nécessaire que tu écoutes.', 'It is necessary that you listen.', 'u38.necessaire', ['écoutes pas', 'écouter'])
      ],
      gaps: [
        g('Il faut que tu ___.', 'parles', ['parler', 'parle pas'], 'You have to speak.', 'u38.fautque', 'subjonctif', 'After il faut que, use the subjunctive.'),
        g('Il faut qu\'il ___.', 'finisse', ['finit', 'finir'], 'He has to finish.', 'u38.fautil', 'subjonctif'),
        g('Il faut que nous ___.', 'partions', ['partons', 'partir'], 'We have to leave.', 'u38.fautnous', 'subjonctif'),
        g('Il est nécessaire que tu ___.', 'écoutes', ['écouter', 'écouté'], 'It is necessary that you listen.', 'u38.necessaire', 'subjonctif'),
        g('J\'ai un ___ de calme.', 'besoin', ['devoir', 'règle'], 'I need some quiet.', 'u38.besoin', 'gender-agreement'),
        g('C\'est mon ___.', 'devoir', ['besoin', 'règle'], 'It is my duty.', 'u38.devoir38', 'gender-agreement'),
        g("C'est une ___.", 'obligation', ['devoir', 'besoin'], 'It is an obligation.', 'u38.obligation', 'gender-agreement'),
        g('Voici la ___.', 'règle', ['devoir', 'besoin'], 'Here is the rule.', 'u38.regle', 'gender-agreement')
      ],
      chooses: [
        ch('You have to speak.', 'Il faut que tu parles.', ['Il faut que tu parler.', 'Il faut de tu parles.'], 'u38.fautque', 'subjonctif'),
        ch('We have to leave.', 'Il faut que nous partions.', ['Il faut que nous partons.', 'Il faut nous de partir.'], 'u38.fautnous', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Je fais quoi ?', 'Il faut que tu parles.', ['Il faut que tu parler.', 'Il faut de parler tu.'], 'u38.fautque'),
        rp('Marc', 'On part ?', 'Oui, il faut que nous partions.', ['Oui, il faut que nous partons.', 'Oui, il faut de nous partir.'], 'u38.fautnous')
      ],
      sorts: [so('Que ou nom ?', ['que', 'nom'], [
        { t: 'il faut que tu parles', b: 0 }, { t: 'il faut qu\'il finisse', b: 0 }, { t: 'il est nécessaire que', b: 0 },
        { t: 'le besoin', b: 1 }, { t: 'le devoir', b: 1 }, { t: 'la règle', b: 1 }
      ], ['u38.fautque', 'u38.fautil', 'u38.necessaire', 'u38.besoin', 'u38.devoir38', 'u38.regle'], 'subjonctif')],
      speak: ['Il faut que tu parles.', 'Il faut que nous partions.']
    },
    {
      id: 'u38.l2', kind: 'lesson', title: 'Je veux', topic: 'I want you to…',
      items: ['u38.veuxque', 'u38.veutque', 'u38.souhaite', 'u38.souhait', 'u38.desir', 'u38.envies', 'u38.prefere', 'u38.demande38'],
      sentences: [
        s('Je veux que tu restes.', 'I want you to stay.', 'u38.veuxque', ['rester', 'restes pas']),
        s('Elle veut que je vienne.', 'She wants me to come.', 'u38.veutque', ['viens', 'venir']),
        s('Je souhaite que tu réussisses.', 'I hope you succeed.', 'u38.souhaite', ['réussis', 'réussir']),
        s('J\'ai envie que tu viennes.', 'I want you to come.', 'u38.envies', ['viens', 'venir'])
      ],
      gaps: [
        g('Je veux que tu ___.', 'restes', ['rester', 'resté'], 'I want you to stay.', 'u38.veuxque', 'subjonctif', 'veux que, then the subjunctive.'),
        g('Elle veut que je ___.', 'vienne', ['viens', 'venir'], 'She wants me to come.', 'u38.veutque', 'subjonctif'),
        g('Je souhaite que tu ___.', 'réussisses', ['réussis', 'réussir'], 'I hope you succeed.', 'u38.souhaite', 'subjonctif'),
        g('C\'est mon ___.', 'souhait', ['désir', 'besoin'], 'It is my wish.', 'u38.souhait', 'gender-agreement'),
        g('C\'est un ___.', 'désir', ['souhait', 'devoir'], 'It is a desire.', 'u38.desir', 'gender-agreement'),
        g('J\'ai envie que tu ___.', 'viennes', ['viens', 'venir'], 'I want you to come.', 'u38.envies', 'subjonctif'),
        g('Je préfère que tu ___.', 'choisisses', ['choisis', 'choisir'], 'I prefer you to choose.', 'u38.prefere', 'subjonctif'),
        g('Je demande que tu ___.', 'attendes', ['attends', 'attendre'], 'I ask you to wait.', 'u38.demande38', 'subjonctif')
      ],
      chooses: [
        ch('I want you to stay.', 'Je veux que tu restes.', ['Je veux que tu rester.', 'Je veux tu restes.'], 'u38.veuxque', 'subjonctif'),
        ch('She wants me to come.', 'Elle veut que je vienne.', ['Elle veut que je viens.', 'Elle veut de je venir.'], 'u38.veutque', 'subjonctif')
      ],
      replies: [
        rp('Léa', 'Je pars ?', 'Non, je veux que tu restes.', ['Non, je veux que tu rester.', 'Non, je veux tu restes.'], 'u38.veuxque'),
        rp('Marc', 'Léa veut quoi ?', 'Elle veut que je vienne.', ['Elle veut que je viens.', 'Elle veut de venir je.'], 'u38.veutque')
      ],
      sorts: [so('Souhait ou nom ?', ['souhait', 'nom'], [
        { t: 'je veux que', b: 0 }, { t: 'je souhaite que', b: 0 }, { t: 'j\'ai envie que', b: 0 },
        { t: 'le souhait', b: 1 }, { t: 'le désir', b: 1 }, { t: 'tu choisisses', b: 0 }
      ], ['u38.veuxque', 'u38.souhaite', 'u38.envies', 'u38.souhait', 'u38.desir', 'u38.prefere'], 'subjonctif')],
      speak: ['Je veux que tu restes.', 'Je souhaite que tu réussisses.']
    },
    { id: 'u38.d1', kind: 'drill', title: 'Sprint forme', domain: 'b38forme' },
    {
      id: 'u38.l3', kind: 'lesson', title: 'Forme', topic: 'regular present subjunctive',
      conj: ['parler', 'finir'], conjTense: 'subj',
      items: ['u38.parle', 'u38.parlions', 'u38.finisse', 'u38.finissions', 'u38.attendes', 'u38.vende', 'u38.choisisse', 'u38.reponde'],
      sentences: [
        s('Il faut que je parle.', 'I must speak.', 'u38.parle', ['parler', 'parlons']),
        s('Il faut que nous parlions.', 'We must speak.', 'u38.parlions', ['parlons', 'parler']),
        s('Il faut que tu finisses.', 'You must finish.', 'u38.finisse', ['finis', 'finir']),
        s('Il faut que je vende le vélo.', 'I must sell the bike.', 'u38.vende', ['vends', 'vendre'])
      ],
      gaps: [
        g('Il faut que je ___.', 'parle', ['parler', 'parlons'], 'I must speak.', 'u38.parle', 'subjonctif'),
        g('Il faut que nous ___.', 'parlions', ['parlons', 'parler'], 'We must speak.', 'u38.parlions', 'subjonctif', 'nous takes -ions: parlions.'),
        g('Il faut que tu ___.', 'finisses', ['finis', 'finir'], 'You must finish.', 'u38.finisse', 'subjonctif'),
        g('Il faut que nous ___.', 'finissions', ['finissons', 'finir'], 'We must finish.', 'u38.finissions', 'subjonctif'),
        g('Il faut que tu ___.', 'attendes', ['attends', 'attendre'], 'You must wait.', 'u38.attendes', 'subjonctif'),
        g('Il faut que je ___ le vélo.', 'vende', ['vends', 'vendre'], 'I must sell the bike.', 'u38.vende', 'subjonctif'),
        g('Il faut qu\'elle ___.', 'choisisse', ['choisit', 'choisir'], 'She must choose.', 'u38.choisisse', 'subjonctif'),
        g('Il faut qu\'elle ___.', 'réponde', ['répond', 'répondre'], 'She must answer.', 'u38.reponde', 'subjonctif')
      ],
      chooses: [
        ch('We must speak.', 'Il faut que nous parlions.', ['Il faut que nous parlons.', 'Il faut que nous parler.'], 'u38.parlions', 'subjonctif'),
        ch('You must finish.', 'Il faut que tu finisses.', ['Il faut que tu finis.', 'Il faut que tu finir.'], 'u38.finisse', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'On parle ?', 'Oui, il faut que nous parlions.', ['Oui, il faut que nous parlons.', 'Oui, il faut de parler nous.'], 'u38.parlions'),
        rp('Marc', 'Je finis quand ?', 'Il faut que tu finisses aujourd\'hui.', ['Il faut que tu finis aujourd\'hui.', 'Il faut de finir tu.'], 'u38.finisse')
      ],
      sorts: [so('-er, -ir ou -re ?', ['-er', '-ir', '-re'], [
        { t: 'que je parle', b: 0 }, { t: 'que nous parlions', b: 0 }, { t: 'que tu finisses', b: 1 },
        { t: 'qu\'elle choisisse', b: 1 }, { t: 'que tu attendes', b: 2 }, { t: 'que je vende', b: 2 }
      ], ['u38.parle', 'u38.parlions', 'u38.finisse', 'u38.choisisse', 'u38.attendes', 'u38.vende'], 'subjonctif')],
      speak: ['Il faut que je parle.', 'Il faut que nous parlions.']
    },
    {
      id: 'u38.l4', kind: 'lesson', title: 'Soit', topic: 'être, avoir, aller, faire',
      conj: ['être', 'avoir', 'aller', 'faire'], conjTense: 'subj',
      items: ['u38.sois', 'u38.soit', 'u38.soyons', 'u38.aie', 'u38.ait', 'u38.aille', 'u38.ailles', 'u38.fasse'],
      sentences: [
        s('Il faut que tu sois là.', 'You must be there.', 'u38.sois', ['es', 'est']),
        s('Il faut qu\'il soit prêt.', 'He must be ready.', 'u38.soit', ['est', 'sois']),
        s('Il faut que j\'aie un billet.', 'I must have a ticket.', 'u38.aie', ['ai', 'ait']),
        s('Il faut que j\'aille au cours.', 'I must go to class.', 'u38.aille', ['vais', 'aller'])
      ],
      gaps: [
        g('Il faut que tu ___ là.', 'sois', ['es', 'est'], 'You must be there.', 'u38.sois', 'subjonctif', 'être: tu sois.'),
        g('Il faut qu\'il ___ prêt.', 'soit', ['est', 'es'], 'He must be ready.', 'u38.soit', 'subjonctif'),
        g('Il faut que nous ___ calmes.', 'soyons', ['sommes', 'sont'], 'We must stay calm.', 'u38.soyons', 'subjonctif'),
        g('Il faut que j\'___ un billet.', 'aie', ['ai', 'ait'], 'I must have a ticket.', 'u38.aie', 'subjonctif'),
        g('Il faut qu\'elle ___ le temps.', 'ait', ['a', 'aie'], 'She must have the time.', 'u38.ait', 'subjonctif'),
        g('Il faut que j\'___ au cours.', 'aille', ['vais', 'aller'], 'I must go to class.', 'u38.aille', 'subjonctif'),
        g('Il faut que tu ___ chez Léa.', 'ailles', ['vas', 'aller'], 'You must go to Léa\'s.', 'u38.ailles', 'subjonctif'),
        g('Il faut que je ___ attention.', 'fasse', ['fais', 'faire'], 'I must be careful.', 'u38.fasse', 'subjonctif')
      ],
      chooses: [
        ch('You must be there.', 'Il faut que tu sois là.', ['Il faut que tu es là.', 'Il faut que tu soit là.'], 'u38.sois', 'subjonctif'),
        ch('I must go to class.', 'Il faut que j\'aille au cours.', ['Il faut que je vais au cours.', 'Il faut que j\'aller au cours.'], 'u38.aille', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Tu viens ?', 'Il faut que je sois là, oui.', ['Il faut que je suis là.', 'Il faut que je soit là.'], 'u38.sois'),
        rp('Marc', 'Tu as un billet ?', 'Il faut que j\'aie un billet.', ['Il faut que j\'ai un billet.', 'Il faut que je ait un billet.'], 'u38.aie')
      ],
      sorts: [so('être, avoir ou aller ?', ['être', 'avoir', 'aller'], [
        { t: 'tu sois', b: 0 }, { t: 'il soit', b: 0 }, { t: 'j\'aie', b: 1 },
        { t: 'elle ait', b: 1 }, { t: 'j\'aille', b: 2 }, { t: 'tu ailles', b: 2 }
      ], ['u38.sois', 'u38.soit', 'u38.aie', 'u38.ait', 'u38.aille', 'u38.ailles'], 'subjonctif')],
      speak: ['Il faut que tu sois là.', 'Il faut que j\'aille au cours.']
    },
    {
      id: 'u38.l5', kind: 'lesson', title: 'Conseil', topic: 'advice',
      items: ['u38.conseil', 'u38.conseille', 'u38.mieux38', 'u38.importantque', 'u38.patience', 'u38.calme38', 'u38.aide', 'u38.ami38'],
      sentences: [
        s('Je te conseille de dormir.', 'I advise you to sleep.', 'u38.conseille', ['que tu dormes', 'dormir que']),
        s('Il vaut mieux que tu dormes.', 'You had better sleep.', 'u38.mieux38', ['dormir', 'dors']),
        s('Il est important que tu écoutes.', 'It is important that you listen.', 'u38.importantque', ['écouter', 'écoutes pas']),
        s('Il faut que tu sois calme.', 'You must be calm.', 'u38.calme38', ['es', 'est'])
      ],
      gaps: [
        g('Merci pour le ___.', 'conseil', ['aide', 'ami'], 'Thanks for the advice.', 'u38.conseil', 'gender-agreement'),
        g('Je te conseille ___ dormir.', 'de', ['que', 'à'], 'I advise you to sleep.', 'u38.conseille', 'il-faut', 'conseiller de + infinitive.'),
        g('Il vaut mieux que tu ___.', 'dormes', ['dors', 'dormir'], 'You had better sleep.', 'u38.mieux38', 'subjonctif'),
        g('Il est important que tu ___.', 'écoutes', ['écouter', 'écouté'], 'It is important that you listen.', 'u38.importantque', 'subjonctif'),
        g('Il faut de la ___.', 'patience', ['aide', 'conseil'], 'You need patience.', 'u38.patience', 'gender-agreement'),
        g('Il faut que tu sois ___.', 'calme', ['calmes', 'calme e'], 'You must be calm.', 'u38.calme38', 'subjonctif'),
        g('Merci pour ton ___.', 'aide', ['conseil', 'ami'], 'Thanks for your help.', 'u38.aide', 'gender-agreement'),
        g('Parle à ton ___.', 'ami', ['aide', 'conseil'], 'Talk to your friend.', 'u38.ami38', 'gender-agreement')
      ],
      chooses: [
        ch('I advise you to sleep.', 'Je te conseille de dormir.', ['Je te conseille que dormir.', 'Je te conseille de tu dormes.'], 'u38.conseille', 'il-faut'),
        ch('You had better sleep.', 'Il vaut mieux que tu dormes.', ['Il vaut mieux que tu dors.', 'Il vaut mieux de tu dormir.'], 'u38.mieux38', 'subjonctif')
      ],
      replies: [
        rp('Léa', 'Je suis fatigué.', 'Il vaut mieux que tu dormes.', ['Il vaut mieux que tu dors.', 'Je te conseille que dormir.'], 'u38.mieux38'),
        rp('Sara', 'Je crie trop.', 'Il faut que tu sois calme.', ['Il faut que tu es calme.', 'Il faut de tu calme.'], 'u38.calme38')
      ],
      sorts: [so('Infinitif ou subjonctif ?', ['infinitif', 'subjonctif'], [
        { t: 'conseille de dormir', b: 0 }, { t: 'de partir', b: 0 }, { t: 'que tu dormes', b: 1 },
        { t: 'que tu écoutes', b: 1 }, { t: 'que tu sois calme', b: 1 }, { t: 'le conseil', b: 0 }
      ], ['u38.conseille', 'u38.mieux38', 'u38.importantque', 'u38.calme38', 'u38.conseil', 'u38.aide'], 'subjonctif')],
      speak: ['Je te conseille de dormir.', 'Il faut que tu sois calme.']
    },
    {
      id: 'u38.l6', kind: 'story', title: 'Ami', topic: 'Advise a friend',
      items: ['u38.fatigue', 'u38.repose', 'u38.manges', 'u38.dormes', 'u38.merci38', 'u38.promis'],
      sentences: [
        s('Tu as l\'air fatigué.', 'You look tired.', 'u38.fatigue', ['fatigue e', 'repos']),
        s('Il faut que tu te reposes.', 'You must rest.', 'u38.repose', ['reposer', 'reposes pas']),
        s('Il faut que tu manges.', 'You must eat.', 'u38.manges', ['mange pas', 'manger']),
        s('C\'est promis.', 'I promise.', 'u38.promis', ['merci', 'conseil'])
      ],
      gaps: [
        g('Tu as l\'air ___.', 'fatigué', ['fatiguée', 'fatigués'], 'You look tired. (to Ali)', 'u38.fatigue', 'gender-agreement'),
        g('Il faut que tu te ___.', 'reposes', ['reposer', 'reposé'], 'You must rest.', 'u38.repose', 'subjonctif'),
        g('Il faut que tu ___.', 'manges', ['manger', 'mangé'], 'You must eat.', 'u38.manges', 'subjonctif'),
        g('Il vaut mieux que je ___.', 'dorme', ['dors', 'dormir'], 'I had better sleep.', 'u38.dormes', 'subjonctif'),
        g('Merci pour le ___.', 'conseil', ['promis', 'ami'], 'Thanks for the advice.', 'u38.merci38', 'subjonctif'),
        g('C\'est ___.', 'promis', ['promesse', 'promet'], 'I promise.', 'u38.promis', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Tu as l\'air fatigué.', 'Il faut que je me repose.', ['Il faut que je me reposer.', 'Il faut de me reposer que.'], 'u38.repose'),
        rp('Ali', 'Merci, Sara.', 'C\'est promis. Je mange, puis je dors.', ['Je promets que dormir.', 'Il faut de merci.'], 'u38.promis')
      ],
      story: {
        title: 'Un conseil',
        lines: [
          { s: 'Sara', fr: 'Tu as l\'air fatigué.', en: 'You look tired.' },
          { s: 'Ali', fr: 'Oui, je travaille trop.', en: 'Yes, I work too much.' },
          { s: 'Sara', fr: 'Il faut que tu manges.', en: 'You must eat.' },
          { s: 'Sara', fr: 'Et il faut que tu te reposes.', en: 'And you must rest.' },
          { s: 'Ali', fr: 'Il vaut mieux que je dorme, alors.', en: 'I had better sleep, then.' },
          { s: 'Ali', fr: 'Merci pour le conseil. C\'est promis.', en: 'Thanks for the advice. I promise.' }
        ],
        qs: [
          { q: 'Ali a l\'air comment ?', ans: 'Fatigué.', opts: ['En forme.', 'En colère.'], lines: [0] },
          { q: 'Sara lui dit de faire quoi ?', ans: 'De manger et de se reposer.', opts: ['De sortir.', 'De travailler encore.'], lines: [2, 3] },
          { q: 'Ali promet quoi ?', ans: 'De suivre le conseil.', opts: ['De ne pas dormir.', 'De partir tout de suite.'], lines: [5] }
        ]
      },
      speak: ['Il faut que tu te reposes.', 'Merci pour le conseil.']
    },
    { id: 'u38.d2', kind: 'drill', title: 'Sprint soit', domain: 'b38subj' },
    { id: 'u38.cp', kind: 'checkpoint', title: 'Boss soit' }
  ]
};

/* ============ UNIT 39 — Le subjonctif présent (2) ============ */
const U39 = 'u39';
const SRC39 = 'original B1; emotion and doubt after public grammar notes, no text copied';

I(U39, 'u39.contentque', 'Je suis content que tu sois là.', 'I am glad that you are here.', { tags: ['subjonctif-emo', 'subjonctif', 'gender-agreement'], why: 'After an emotion, use the subjunctive: tu sois.', introducedIn: 'u39.l1', source: SRC39 });
I(U39, 'u39.contenteque', 'Léa est contente que je vienne.', 'Léa is glad that I am coming.', { tags: ['subjonctif-emo', 'subjonctif', 'gender-agreement'], introducedIn: 'u39.l1', source: SRC39 });
I(U39, 'u39.heureux', 'Je suis heureux que tu aies le temps.', 'I am happy that you have time.', { tags: ['subjonctif-emo', 'subjonctif'], why: 'avoir after que: tu aies.', introducedIn: 'u39.l1', source: SRC39 });
I(U39, 'u39.heureuse', 'Elle est heureuse que nous soyons là.', 'She is happy that we are here.', { tags: ['subjonctif-emo', 'subjonctif', 'gender-agreement'], introducedIn: 'u39.l1', source: SRC39 });
I(U39, 'u39.joie', 'la joie', 'the joy', N('f', { pic: '😊', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l1', source: SRC39 }));
I(U39, 'u39.plaisir', 'le plaisir', 'the pleasure', N('m', { pic: '🎉', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l1', source: SRC39 }));
I(U39, 'u39.soulage', 'Je suis soulagé que tu ailles bien.', 'I am relieved that you are well.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l1', source: SRC39 });
I(U39, 'u39.soulagee', 'Elle est soulagée que nous arrivions.', 'She is relieved that we are arriving.', { tags: ['subjonctif-emo', 'subjonctif', 'gender-agreement'], introducedIn: 'u39.l1', source: SRC39 });

I(U39, 'u39.peurque', 'J\'ai peur qu\'il pleuve.', 'I am afraid that it will rain.', { tags: ['subjonctif-emo', 'subjonctif'], why: 'avoir peur que takes the subjunctive: il pleuve.', introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.crains', 'Je crains que tu sois en retard.', 'I fear that you are late.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.desole', 'Je suis désolé que tu partes.', 'I am sorry that you are leaving.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.desolee', 'Elle est désolée que je parte.', 'She is sorry that I am leaving.', { tags: ['subjonctif-emo', 'subjonctif', 'gender-agreement'], introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.triste', 'Je suis triste que le train parte.', 'I am sad that the train is leaving.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.inquiet', 'Il est inquiet pour Léa.', 'He is worried about Léa.', { tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.inquiete', 'Elle est inquiète pour Ali.', 'She is worried about Ali.', { tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l2', source: SRC39 });
I(U39, 'u39.peur', 'la peur', 'the fear', N('f', { pic: '😨', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l2', source: SRC39 }));

I(U39, 'u39.douteque', 'Je doute qu\'il vienne.', 'I doubt that he is coming.', { tags: ['subjonctif-emo', 'subjonctif'], why: 'douter que takes the subjunctive.', introducedIn: 'u39.l3', source: SRC39 });
I(U39, 'u39.passur', 'Je ne suis pas sûr qu\'elle sache.', 'I am not sure that she knows.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l3', source: SRC39 });
I(U39, 'u39.possible', 'Il est possible qu\'il soit en retard.', 'It is possible that he is late.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l3', source: SRC39 });
I(U39, 'u39.impossible', 'Il est impossible qu\'il soit déjà là.', 'It is impossible that he is already here.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l3', source: SRC39 });
I(U39, 'u39.sepeut', 'Il se peut que je sois en retard.', 'I might be late.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l3', source: SRC39 });
I(U39, 'u39.doute', 'le doute', 'the doubt', N('m', { pic: '🤔', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l3', source: SRC39 }));
I(U39, 'u39.certitude', 'la certitude', 'the certainty', N('f', { pic: '✅', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l3', source: SRC39 }));
I(U39, 'u39.peutetre', 'C\'est possible, je ne suis pas sûr.', 'It is possible; I am not sure.', { tags: ['subjonctif-emo'], introducedIn: 'u39.l3', source: SRC39 });

I(U39, 'u39.puisse', 'Je doute qu\'il puisse venir.', 'I doubt that he can come.', { tags: ['subjonctif-emo', 'subjonctif'], why: 'pouvoir: il puisse, nous puissions.', introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.puisses', 'Il faut que tu puisses partir.', 'You must be able to leave.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.puissions', 'Je veux que nous puissions parler.', 'I want us to be able to talk.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.sache', 'Je ne crois pas qu\'elle sache.', 'I do not think that she knows.', { tags: ['subjonctif-emo', 'subjonctif'], why: 'A negative belief takes the subjunctive: elle sache.', introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.saches', 'Il faut que tu saches la vérité.', 'You must know the truth.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.sachions', 'Il faut que nous sachions l\'heure.', 'We must know the time.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.veuilles', 'Il faut que tu veuilles bien écouter.', 'You must be willing to listen.', { tags: ['subjonctif-emo', 'subjonctif'], why: 'vouloir: tu veuilles, nous voulions.', introducedIn: 'u39.l4', source: SRC39 });
I(U39, 'u39.verite', 'la vérité', 'the truth', N('f', { pic: '🕯️', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l4', source: SRC39 }));

I(U39, 'u39.pensepeut', 'Je pense qu\'il peut venir.', 'I think that he can come.', { tags: ['subjonctif-emo', 'opinion-que'], why: 'je pense que takes the indicative: il peut.', introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.doutepuisse', 'Je doute qu\'elle puisse rester.', 'I doubt that she can stay.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.saisait', 'Je sais qu\'elle sait la nouvelle.', 'I know that she knows the news.', { tags: ['subjonctif-emo', 'opinion-que'], introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.espere', 'J\'espère qu\'il vient ce soir.', 'I hope that he is coming tonight.', { tags: ['subjonctif-emo', 'opinion-que'], why: 'espérer que takes the indicative.', introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.regrette', 'Je regrette que tu partes demain.', 'I regret that you are leaving tomorrow.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.certain', 'Je suis sûr qu\'il vient.', 'I am sure that he is coming.', { tags: ['subjonctif-emo', 'opinion-que'], introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.passure', 'Léa n\'est pas sûre qu\'il vienne.', 'Léa is not sure that he is coming.', { tags: ['subjonctif-emo', 'subjonctif', 'gender-agreement'], introducedIn: 'u39.l5', source: SRC39 });
I(U39, 'u39.certainque', 'Il est certain qu\'elle arrive.', 'It is certain that she is arriving.', { tags: ['subjonctif-emo', 'opinion-que'], introducedIn: 'u39.l5', source: SRC39 });

I(U39, 'u39.nouvelle', 'la nouvelle', 'the piece of news', N('f', { pic: '📰', tags: ['subjonctif-emo', 'gender-agreement'], introducedIn: 'u39.l6', source: SRC39 }));
I(U39, 'u39.annonce', 'Elle annonce une bonne nouvelle.', 'She announces good news.', { tags: ['subjonctif-emo'], introducedIn: 'u39.l6', source: SRC39 });
I(U39, 'u39.reussisses', 'Je suis content que tu réussisses.', 'I am glad that you are succeeding.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l6', source: SRC39 });
I(U39, 'u39.reussis', 'Tu réussis, bravo.', 'You are succeeding, well done.', { tags: ['subjonctif-emo'], introducedIn: 'u39.l6', source: SRC39 });
I(U39, 'u39.fete39', 'On fête cette nouvelle.', 'We are celebrating this news.', { tags: ['subjonctif-emo'], introducedIn: 'u39.l6', source: SRC39 });
I(U39, 'u39.trainretard', 'J\'ai peur que le train soit en retard.', 'I am afraid that the train is late.', { tags: ['subjonctif-emo', 'subjonctif'], introducedIn: 'u39.l6', source: SRC39 });

const unit39 = {
  id: 'u39', title: 'Le subjonctif présent (2)', emoji: '😟', topic: 'Feelings, doubt, and irregular subjunctives',
  can: 'Je peux réagir à une nouvelle avec le subjonctif, et choisir entre l\'indicatif et le subjonctif.',
  classRef: 'B1 · map U39',
  guide: {
    notes: [
      'Emotion takes the subjunctive: je suis content que tu sois là, j\'ai peur qu\'il pleuve.',
      'Doubt and possibility take it too: je doute que, il est possible que, je ne suis pas sûr que.',
      'A sure opinion stays in the indicative: je pense que, je sais que, j\'espère que, je suis sûr que.',
      'pouvoir: puisse. savoir: sache. vouloir: tu veuilles, nous voulions.'
    ],
    edito: 'Édito B1 — sentiments (chapter reference only).'
  },
  nodes: [
    {
      id: 'u39.l1', kind: 'lesson', title: 'Content', topic: 'glad that',
      items: ['u39.contentque', 'u39.contenteque', 'u39.heureux', 'u39.heureuse', 'u39.joie', 'u39.plaisir', 'u39.soulage', 'u39.soulagee'],
      sentences: [
        s('Je suis content que tu sois là.', 'I am glad that you are here.', 'u39.contentque', ['es', 'est']),
        s('Léa est contente que je vienne.', 'Léa is glad that I am coming.', 'u39.contenteque', ['viens', 'venir']),
        s('Je suis heureux que tu aies le temps.', 'I am happy that you have time.', 'u39.heureux', ['as', 'ai']),
        s('Elle est soulagée que nous arrivions.', 'She is relieved that we are arriving.', 'u39.soulagee', ['arrivons', 'arriver'])
      ],
      gaps: [
        g('Je suis content que tu ___ là.', 'sois', ['es', 'est'], 'I am glad that you are here.', 'u39.contentque', 'subjonctif-emo', 'Emotion + que takes the subjunctive.'),
        g('Léa est contente que je ___.', 'vienne', ['viens', 'venir'], 'Léa is glad that I am coming.', 'u39.contenteque', 'subjonctif'),
        g('Je suis heureux que tu ___ le temps.', 'aies', ['as', 'ai'], 'I am happy that you have time.', 'u39.heureux', 'subjonctif'),
        g('Elle est heureuse que nous ___ là.', 'soyons', ['sommes', 'sont'], 'She is happy that we are here.', 'u39.heureuse', 'subjonctif'),
        g('Quelle ___ !', 'joie', ['plaisir', 'peur'], 'What joy!', 'u39.joie', 'gender-agreement'),
        g('C\'est un ___.', 'plaisir', ['joie', 'peur'], 'It is a pleasure.', 'u39.plaisir', 'gender-agreement'),
        g('Je suis soulagé que tu ___ bien.', 'ailles', ['vas', 'aller'], 'I am relieved that you are well.', 'u39.soulage', 'subjonctif'),
        g('Elle est soulagée que nous ___.', 'arrivions', ['arrivons', 'arriver'], 'She is relieved that we are arriving.', 'u39.soulagee', 'subjonctif')
      ],
      chooses: [
        ch('I am glad that you are here.', 'Je suis content que tu sois là.', ['Je suis content que tu es là.', 'Je suis content que tu soit là.'], 'u39.contentque', 'subjonctif-emo'),
        ch('Léa is glad that I am coming.', 'Léa est contente que je vienne.', ['Léa est content que je vienne.', 'Léa est contente que je viens.'], 'u39.contenteque', 'gender-agreement')
      ],
      replies: [
        rp('Sara', 'Je suis là.', 'Je suis content que tu sois là.', ['Je suis content que tu es là.', 'Je suis contente que tu es là.'], 'u39.contentque'),
        rp('Marc', 'Léa a le temps ?', 'Je suis heureux que tu aies le temps.', ['Je suis heureux que tu as le temps.', 'Je suis heureuse que tu aies le temps.'], 'u39.heureux')
      ],
      sorts: [so('Masculin ou féminin ?', ['masculin', 'féminin'], [
        { t: 'je suis content', b: 0 }, { t: 'je suis heureux', b: 0 }, { t: 'je suis soulagé', b: 0 },
        { t: 'Léa est contente', b: 1 }, { t: 'elle est heureuse', b: 1 }, { t: 'elle est soulagée', b: 1 }
      ], ['u39.contentque', 'u39.heureux', 'u39.soulage', 'u39.contenteque', 'u39.heureuse', 'u39.soulagee'], 'gender-agreement')],
      speak: ['Je suis content que tu sois là.', 'Je suis heureux que tu aies le temps.']
    },
    {
      id: 'u39.l2', kind: 'lesson', title: 'Peur', topic: 'afraid that',
      items: ['u39.peurque', 'u39.crains', 'u39.desole', 'u39.desolee', 'u39.triste', 'u39.inquiet', 'u39.inquiete', 'u39.peur'],
      sentences: [
        s('J\'ai peur qu\'il pleuve.', 'I am afraid that it will rain.', 'u39.peurque', ['pleut', 'pleuvoir']),
        s('Je crains que tu sois en retard.', 'I fear that you are late.', 'u39.crains', ['es', 'est']),
        s('Je suis désolé que tu partes.', 'I am sorry that you are leaving.', 'u39.desole', ['pars', 'partir']),
        s('Elle est inquiète pour Ali.', 'She is worried about Ali.', 'u39.inquiete', ['inquiet', 'inquiets'])
      ],
      gaps: [
        g('J\'ai peur qu\'il ___.', 'pleuve', ['pleut', 'pleuvoir'], 'I am afraid that it will rain.', 'u39.peurque', 'subjonctif-emo', 'pleuvoir: il pleuve.'),
        g('Je crains que tu ___ en retard.', 'sois', ['es', 'est'], 'I fear that you are late.', 'u39.crains', 'subjonctif'),
        g('Je suis désolé que tu ___.', 'partes', ['pars', 'partir'], 'I am sorry that you are leaving.', 'u39.desole', 'subjonctif'),
        g('Elle est désolée que je ___.', 'parte', ['pars', 'partir'], 'She is sorry that I am leaving.', 'u39.desolee', 'subjonctif'),
        g('Je suis triste que le train ___.', 'parte', ['part', 'partir'], 'I am sad that the train is leaving.', 'u39.triste', 'subjonctif'),
        g('Il est ___ pour Léa.', 'inquiet', ['inquiète', 'inquiets'], 'He is worried about Léa.', 'u39.inquiet', 'gender-agreement'),
        g('Elle est ___ pour Ali.', 'inquiète', ['inquiet', 'inquiets'], 'She is worried about Ali.', 'u39.inquiete', 'gender-agreement'),
        g('J\'ai de la ___.', 'peur', ['joie', 'doute'], 'I am afraid.', 'u39.peur', 'gender-agreement')
      ],
      chooses: [
        ch('I am afraid that it will rain.', 'J\'ai peur qu\'il pleuve.', ['J\'ai peur qu\'il pleut.', 'J\'ai peur qu\'il pleuvoir.'], 'u39.peurque', 'subjonctif-emo'),
        ch('She is worried about Ali.', 'Elle est inquiète pour Ali.', ['Elle est inquiet pour Ali.', 'Elle est inquiètes pour Ali.'], 'u39.inquiete', 'gender-agreement')
      ],
      replies: [
        rp('Léa', 'Il va pleuvoir ?', 'J\'ai peur qu\'il pleuve.', ['J\'ai peur qu\'il pleut.', 'Je suis peur qu\'il pleuve.'], 'u39.peurque'),
        rp('Sara', 'Tu pars ?', 'Je suis désolé que tu partes.', ['Je suis désolé que tu pars.', 'Je suis désolée que tu partes.'], 'u39.desole')
      ],
      sorts: [so('Peur ou adjectif ?', ['peur', 'adjectif'], [
        { t: 'j\'ai peur que', b: 0 }, { t: 'je crains que', b: 0 }, { t: 'la peur', b: 0 },
        { t: 'désolé', b: 1 }, { t: 'inquiète', b: 1 }, { t: 'triste', b: 1 }
      ], ['u39.peurque', 'u39.crains', 'u39.peur', 'u39.desole', 'u39.inquiete', 'u39.triste'], 'subjonctif-emo')],
      speak: ['J\'ai peur qu\'il pleuve.', 'Je suis désolé que tu partes.']
    },
    { id: 'u39.d1', kind: 'drill', title: 'Sprint peur', domain: 'b39peur' },
    {
      id: 'u39.l3', kind: 'lesson', title: 'Doute', topic: 'doubt and possibility',
      items: ['u39.douteque', 'u39.passur', 'u39.possible', 'u39.impossible', 'u39.sepeut', 'u39.doute', 'u39.certitude', 'u39.peutetre'],
      sentences: [
        s('Je doute qu\'il vienne.', 'I doubt that he is coming.', 'u39.douteque', ['vient', 'venir']),
        s('Je ne suis pas sûr qu\'elle sache.', 'I am not sure that she knows.', 'u39.passur', ['sait', 'savoir']),
        s('Il est possible qu\'il soit en retard.', 'It is possible that he is late.', 'u39.possible', ['est', 'être']),
        s('Il se peut que je sois en retard.', 'I might be late.', 'u39.sepeut', ['suis', 'es'])
      ],
      gaps: [
        g('Je doute qu\'il ___.', 'vienne', ['vient', 'venir'], 'I doubt that he is coming.', 'u39.douteque', 'subjonctif', 'douter que + subjunctive.'),
        g('Je ne suis pas sûr qu\'elle ___.', 'sache', ['sait', 'savoir'], 'I am not sure that she knows.', 'u39.passur', 'subjonctif'),
        g('Il est possible qu\'il ___ en retard.', 'soit', ['est', 'es'], 'It is possible that he is late.', 'u39.possible', 'subjonctif'),
        g('Il est impossible qu\'il ___ déjà là.', 'soit', ['est', 'es'], 'It is impossible that he is already here.', 'u39.impossible', 'subjonctif'),
        g('Il se peut que je ___ en retard.', 'sois', ['suis', 'es'], 'I might be late.', 'u39.sepeut', 'subjonctif'),
        g('J\'ai un ___.', 'doute', ['certitude', 'peur'], 'I have a doubt.', 'u39.doute', 'gender-agreement'),
        g('J\'ai une ___.', 'certitude', ['doute', 'peur'], 'I have a certainty.', 'u39.certitude', 'gender-agreement'),
        g('C\'est ___, je ne suis pas sûr.', 'possible', ['sûr', 'certain'], 'It is possible; I am not sure.', 'u39.peutetre', 'subjonctif-emo')
      ],
      chooses: [
        ch('I doubt that he is coming.', 'Je doute qu\'il vienne.', ['Je doute qu\'il vient.', 'Je doute qu\'il venir.'], 'u39.douteque', 'subjonctif'),
        ch('I am not sure that she knows.', 'Je ne suis pas sûr qu\'elle sache.', ['Je ne suis pas sûr qu\'elle sait.', 'Je suis sûr qu\'elle sache.'], 'u39.passur', 'subjonctif')
      ],
      replies: [
        rp('Marc', 'Il vient ?', 'Je doute qu\'il vienne.', ['Je doute qu\'il vient.', 'Je pense qu\'il vienne.'], 'u39.douteque'),
        rp('Léa', 'Elle sait ?', 'Je ne suis pas sûr qu\'elle sache.', ['Je ne suis pas sûr qu\'elle sait.', 'Je sais qu\'elle sache.'], 'u39.passur')
      ],
      sorts: [so('Doute ou nom ?', ['doute', 'nom'], [
        { t: 'je doute que', b: 0 }, { t: 'il est possible que', b: 0 }, { t: 'il se peut que', b: 0 },
        { t: 'le doute', b: 1 }, { t: 'la certitude', b: 1 }, { t: 'pas sûr que', b: 0 }
      ], ['u39.douteque', 'u39.possible', 'u39.sepeut', 'u39.doute', 'u39.certitude', 'u39.passur'], 'subjonctif-emo')],
      speak: ['Je doute qu\'il vienne.', 'Il est possible qu\'il soit en retard.']
    },
    {
      id: 'u39.l4', kind: 'lesson', title: 'Puisse', topic: 'pouvoir, savoir, vouloir',
      conj: ['pouvoir', 'savoir', 'vouloir'], conjTense: 'subj',
      items: ['u39.puisse', 'u39.puisses', 'u39.puissions', 'u39.sache', 'u39.saches', 'u39.sachions', 'u39.veuilles', 'u39.verite'],
      sentences: [
        s('Je doute qu\'il puisse venir.', 'I doubt that he can come.', 'u39.puisse', ['peut', 'pouvoir']),
        s('Il faut que tu puisses partir.', 'You must be able to leave.', 'u39.puisses', ['peux', 'pouvoir']),
        s('Je ne crois pas qu\'elle sache.', 'I do not think that she knows.', 'u39.sache', ['sait', 'savoir']),
        s('Il faut que tu saches la vérité.', 'You must know the truth.', 'u39.saches', ['sais', 'savoir'])
      ],
      gaps: [
        g('Je doute qu\'il ___ venir.', 'puisse', ['peut', 'pouvoir'], 'I doubt that he can come.', 'u39.puisse', 'subjonctif', 'pouvoir: il puisse.'),
        g('Il faut que tu ___ partir.', 'puisses', ['peux', 'pouvoir'], 'You must be able to leave.', 'u39.puisses', 'subjonctif'),
        g('Je veux que nous ___ parler.', 'puissions', ['pouvons', 'pouvoir'], 'I want us to be able to talk.', 'u39.puissions', 'subjonctif'),
        g('Je ne crois pas qu\'elle ___.', 'sache', ['sait', 'savoir'], 'I do not think that she knows.', 'u39.sache', 'subjonctif'),
        g('Il faut que tu ___ la vérité.', 'saches', ['sais', 'savoir'], 'You must know the truth.', 'u39.saches', 'subjonctif'),
        g('Il faut que nous ___ l\'heure.', 'sachions', ['savons', 'savoir'], 'We must know the time.', 'u39.sachions', 'subjonctif'),
        g('Il faut que tu ___ bien écouter.', 'veuilles', ['veux', 'vouloir'], 'You must be willing to listen.', 'u39.veuilles', 'subjonctif'),
        g('Dis-moi la ___.', 'vérité', ['doute', 'nouvelle'], 'Tell me the truth.', 'u39.verite', 'gender-agreement')
      ],
      chooses: [
        ch('I doubt that he can come.', 'Je doute qu\'il puisse venir.', ['Je doute qu\'il peut venir.', 'Je doute qu\'il pouvoir venir.'], 'u39.puisse', 'subjonctif'),
        ch('You must know the truth.', 'Il faut que tu saches la vérité.', ['Il faut que tu sais la vérité.', 'Il faut que tu savoir la vérité.'], 'u39.saches', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Il peut venir ?', 'Je doute qu\'il puisse venir.', ['Je doute qu\'il peut venir.', 'Je pense qu\'il puisse venir.'], 'u39.puisse'),
        rp('Marc', 'Elle sait ?', 'Je ne crois pas qu\'elle sache.', ['Je ne crois pas qu\'elle sait.', 'Je crois pas qu\'elle sait.'], 'u39.sache')
      ],
      sorts: [so('pouvoir, savoir ou vouloir ?', ['pouvoir', 'savoir', 'vouloir'], [
        { t: 'il puisse', b: 0 }, { t: 'tu puisses', b: 0 }, { t: 'elle sache', b: 1 },
        { t: 'tu saches', b: 1 }, { t: 'tu veuilles', b: 2 }, { t: 'nous voulions', b: 2 }
      ], ['u39.puisse', 'u39.puisses', 'u39.sache', 'u39.saches', 'u39.veuilles', 'u39.puissions'], 'subjonctif')],
      speak: ['Je doute qu\'il puisse venir.', 'Il faut que tu saches la vérité.']
    },
    {
      id: 'u39.l5', kind: 'lesson', title: 'Tri', topic: 'indicative or subjunctive',
      items: ['u39.pensepeut', 'u39.doutepuisse', 'u39.saisait', 'u39.espere', 'u39.regrette', 'u39.certain', 'u39.passure', 'u39.certainque'],
      sentences: [
        s('Je pense qu\'il peut venir.', 'I think that he can come.', 'u39.pensepeut', ['puisse', 'pouvoir']),
        s('Je doute qu\'elle puisse rester.', 'I doubt that she can stay.', 'u39.doutepuisse', ['peut', 'pouvoir']),
        s('J\'espère qu\'il vient ce soir.', 'I hope that he is coming tonight.', 'u39.espere', ['vienne', 'venir']),
        s('Je regrette que tu partes demain.', 'I regret that you are leaving tomorrow.', 'u39.regrette', ['pars', 'partir'])
      ],
      gaps: [
        g('Je pense qu\'il ___ venir.', 'peut', ['puisse', 'pouvoir'], 'I think that he can come.', 'u39.pensepeut', 'opinion-que', 'penser que stays in the indicative.'),
        g('Je doute qu\'elle ___ rester.', 'puisse', ['peut', 'pouvoir'], 'I doubt that she can stay.', 'u39.doutepuisse', 'subjonctif'),
        g('Je sais qu\'elle ___ la nouvelle.', 'sait', ['sache', 'savoir'], 'I know that she knows the news.', 'u39.saisait', 'opinion-que'),
        g('J\'espère qu\'il ___ ce soir.', 'vient', ['vienne', 'venir'], 'I hope that he is coming tonight.', 'u39.espere', 'opinion-que'),
        g('Je regrette que tu ___ demain.', 'partes', ['pars', 'partir'], 'I regret that you are leaving tomorrow.', 'u39.regrette', 'subjonctif'),
        g('Je suis sûr qu\'il ___.', 'vient', ['vienne', 'venir'], 'I am sure that he is coming.', 'u39.certain', 'opinion-que'),
        g('Léa n\'est pas sûre qu\'il ___.', 'vienne', ['vient', 'venir'], 'Léa is not sure that he is coming.', 'u39.passure', 'subjonctif'),
        g('Il est certain qu\'elle ___.', 'arrive', ['arrive e', 'arriver'], 'It is certain that she is arriving.', 'u39.certainque', 'opinion-que')
      ],
      chooses: [
        ch('I think that he can come.', 'Je pense qu\'il peut venir.', ['Je pense qu\'il puisse venir.', 'Je pense qu\'il pouvoir venir.'], 'u39.pensepeut', 'opinion-que'),
        ch('I regret that you are leaving tomorrow.', 'Je regrette que tu partes demain.', ['Je regrette que tu pars demain.', 'Je regrette que tu partir demain.'], 'u39.regrette', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Il peut venir ?', 'Je pense qu\'il peut venir.', ['Je pense qu\'il puisse venir.', 'Je doute qu\'il peut venir.'], 'u39.pensepeut'),
        rp('Léa', 'Tu pars demain ?', 'Je regrette que tu partes demain.', ['Je regrette que tu pars demain.', 'J\'espère que tu partes demain.'], 'u39.regrette')
      ],
      sorts: [so('Indicatif ou subjonctif ?', ['indicatif', 'subjonctif'], [
        { t: 'je pense que + peut', b: 0 }, { t: 'je sais que + sait', b: 0 }, { t: 'j\'espère que + vient', b: 0 },
        { t: 'je doute que + puisse', b: 1 }, { t: 'je regrette que + partes', b: 1 }, { t: 'pas sûre que + vienne', b: 1 }
      ], ['u39.pensepeut', 'u39.saisait', 'u39.espere', 'u39.doutepuisse', 'u39.regrette', 'u39.passure'], 'subjonctif-emo')],
      speak: ['Je pense qu\'il peut venir.', 'Je doute qu\'elle puisse rester.']
    },
    {
      id: 'u39.l6', kind: 'story', title: 'Nouvelle', topic: 'React to news',
      items: ['u39.nouvelle', 'u39.annonce', 'u39.reussisses', 'u39.reussis', 'u39.fete39', 'u39.trainretard'],
      sentences: [
        s('Elle annonce une bonne nouvelle.', 'She announces good news.', 'u39.annonce', ['mauvaise', 'doute']),
        s('Je suis content que tu réussisses.', 'I am glad that you are succeeding.', 'u39.reussisses', ['réussis', 'réussir']),
        s('On fête cette nouvelle.', 'We are celebrating this news.', 'u39.fete39', ['regrette', 'doute']),
        s('J\'ai peur que le train soit en retard.', 'I am afraid that the train is late.', 'u39.trainretard', ['est', 'être'])
      ],
      gaps: [
        g('Voici une bonne ___.', 'nouvelle', ['joie', 'peur'], 'Here is a piece of good news.', 'u39.nouvelle', 'gender-agreement'),
        g('Elle ___ une bonne nouvelle.', 'annonce', ['doute', 'regrette'], 'She announces good news.', 'u39.annonce', 'subjonctif-emo'),
        g('Je suis content que tu ___.', 'réussisses', ['réussis', 'réussir'], 'I am glad that you are succeeding.', 'u39.reussisses', 'subjonctif'),
        g('Tu ___, bravo.', 'réussis', ['réussisses', 'réussir'], 'You are succeeding, well done.', 'u39.reussis', 'subjonctif-emo'),
        g('On ___ cette nouvelle.', 'fête', ['fêtes', 'fêter'], 'We are celebrating this news.', 'u39.fete39', 'subjonctif-emo'),
        g('J\'ai peur que le train ___ en retard.', 'soit', ['est', 'es'], 'I am afraid that the train is late.', 'u39.trainretard', 'subjonctif')
      ],
      replies: [
        rp('Léa', 'J\'ai le poste !', 'Je suis content que tu réussisses.', ['Je suis content que tu réussis.', 'Je pense que tu réussisses.'], 'u39.reussisses'),
        rp('Marc', 'Et le train ?', 'J\'ai peur que le train soit en retard.', ['J\'ai peur que le train est en retard.', 'Je sais que le train soit en retard.'], 'u39.trainretard')
      ],
      story: {
        title: 'Une bonne nouvelle',
        lines: [
          { s: 'Léa', fr: 'J\'annonce une bonne nouvelle.', en: 'I have a piece of good news.' },
          { s: 'Léa', fr: 'J\'ai le poste.', en: 'I have the job.' },
          { s: 'Ali', fr: 'Je suis content que tu réussisses.', en: 'I am glad that you are succeeding.' },
          { s: 'Sara', fr: 'On fête cette nouvelle !', en: 'We are celebrating this news!' },
          { s: 'Marc', fr: 'J\'ai peur que le train soit en retard.', en: 'I am afraid that the train is late.' },
          { s: 'Léa', fr: 'Je pense qu\'il arrive à l\'heure.', en: 'I think it arrives on time.' }
        ],
        qs: [
          { q: 'Quelle est la nouvelle ?', ans: 'Léa a le poste.', opts: ['Le train part.', 'Ali est malade.'], lines: [1] },
          { q: 'Ali est content ?', ans: 'Oui, que Léa réussisse.', opts: ['Non.', 'Il doute du poste.'], lines: [2] },
          { q: 'Marc a peur de quoi ?', ans: 'Que le train soit en retard.', opts: ['Que Léa parte.', 'Qu\'il pleuve.'], lines: [4] }
        ]
      },
      speak: ['Je suis content que tu réussisses.', 'J\'ai peur que le train soit en retard.']
    },
    { id: 'u39.d2', kind: 'drill', title: 'Sprint tri', domain: 'b39tri' },
    { id: 'u39.cp', kind: 'checkpoint', title: 'Boss doute' }
  ]
};

/* ============ UNIT 40 — Pronoms relatifs complexes ============ */
const U40 = 'u40';
const SRC40 = 'original B1; relative pronouns after public grammar notes, no text copied';

I(U40, 'u40.dontparle', 'C\'est le livre dont je parle.', 'It is the book I am talking about.', { tags: ['relatifs-complexes', 'relatifs'], why: 'dont replaces de: parler de ce livre.', introducedIn: 'u40.l1', source: SRC40 });
I(U40, 'u40.dontbesoin', 'C\'est l\'ami dont j\'ai besoin.', 'It is the friend I need.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l1', source: SRC40 });
I(U40, 'u40.dontvient', 'La ville dont il vient est Lyon.', 'The town he comes from is Lyon.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l1', source: SRC40 });
I(U40, 'u40.filmdont', 'Le film dont tu parles est long.', 'The film you are talking about is long.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l1', source: SRC40 });
I(U40, 'u40.ideedont', 'L\'idée dont elle parle est claire.', 'The idea she is talking about is clear.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l1', source: SRC40 });
I(U40, 'u40.sujet', 'le sujet', 'the topic', N('m', { pic: '💬', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l1', source: SRC40 }));
I(U40, 'u40.auteur', "l'auteur", 'the author', N('m', { pic: '✍️', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l1', source: SRC40 }));
I(U40, 'u40.roman', 'le roman', 'the novel', N('m', { pic: '📖', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l1', source: SRC40 }));

I(U40, 'u40.jourou', 'Le jour où il arrive est lundi.', 'The day he arrives is Monday.', { tags: ['relatifs-complexes', 'relatifs'], why: 'où also replaces a time.', introducedIn: 'u40.l2', source: SRC40 });
I(U40, 'u40.momentou', 'Le moment où elle part est tard.', 'The moment she leaves is late.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l2', source: SRC40 });
I(U40, 'u40.anneeou', 'L\'année où nous sommes partis était calme.', 'The year we left was quiet.', { tags: ['relatifs-complexes', 'relatifs', 'passe-etre'], introducedIn: 'u40.l2', source: SRC40 });
I(U40, 'u40.cafeou', 'Le café où on se retrouve est petit.', 'The café where we meet is small.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l2', source: SRC40 });
I(U40, 'u40.paysou', 'Le pays où elle habite est loin.', 'The country where she lives is far away.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l2', source: SRC40 });
I(U40, 'u40.moment', 'le moment', 'the moment', N('m', { pic: '⏱️', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l2', source: SRC40 }));
I(U40, 'u40.epoque', "l'époque", 'the era', N('f', { pic: '🕰️', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l2', source: SRC40 }));
I(U40, 'u40.endroit', "l'endroit", 'the place', N('m', { pic: '📍', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l2', source: SRC40 }));

I(U40, 'u40.surlequel', 'Le livre sur lequel je travaille est long.', 'The book I am working on is long.', { tags: ['relatifs-complexes'], why: 'lequel agrees: sur lequel for a masculine noun.', introducedIn: 'u40.l3', source: SRC40 });
I(U40, 'u40.surlaquelle', 'La table sur laquelle je pose le sac est ronde.', 'The table I put the bag on is round.', { tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l3', source: SRC40 });
I(U40, 'u40.aveclesquels', 'Les amis avec lesquels je sors habitent ici.', 'The friends I go out with live here.', { tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l3', source: SRC40 });
I(U40, 'u40.auxquelles', 'Les idées auxquelles je pense sont utiles.', 'The ideas I am thinking of are useful.', { tags: ['relatifs-complexes', 'gender-agreement'], why: 'à + lesquelles = auxquelles.', introducedIn: 'u40.l3', source: SRC40 });
I(U40, 'u40.stylo', 'le stylo', 'the pen', N('m', { pic: '🖊️', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l3', source: SRC40 }));
I(U40, 'u40.table', 'la table', 'the table', N('f', { pic: '🪵', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l3', source: SRC40 }));
I(U40, 'u40.question40', 'la question', 'the question', N('f', { pic: '❓', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l3', source: SRC40 }));
I(U40, 'u40.projet40', 'le projet', 'the project', N('m', { pic: '📐', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l3', source: SRC40 }));

I(U40, 'u40.auquel', 'Le projet auquel je pense est clair.', 'The project I am thinking of is clear.', { tags: ['relatifs-complexes'], why: 'à + lequel = auquel.', introducedIn: 'u40.l4', source: SRC40 });
I(U40, 'u40.laquelle', 'La question à laquelle je réponds est simple.', 'The question I am answering is simple.', { tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l4', source: SRC40 });
I(U40, 'u40.pourlaquelle', 'La raison pour laquelle je reste est simple.', 'The reason I am staying is simple.', { tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l4', source: SRC40 });
I(U40, 'u40.duquel', 'Le roman au sujet duquel j\'écris est court.', 'The novel I am writing about is short.', { tags: ['relatifs-complexes'], why: 'de + lequel = duquel.', introducedIn: 'u40.l4', source: SRC40 });
I(U40, 'u40.voisin', 'le voisin', 'the neighbour', N('m', { pic: '🧑', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l4', source: SRC40 }));
I(U40, 'u40.voisine', 'la voisine', 'the neighbour (woman)', N('f', { pic: '👩', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l4', source: SRC40 }));
I(U40, 'u40.raison40', 'la raison', 'the reason for staying', N('f', { pic: '❓', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l4', source: SRC40 }));
I(U40, 'u40.sac', 'le sac', 'the bag', N('m', { pic: '🎒', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l4', source: SRC40 }));

I(U40, 'u40.cequi', 'Ce qui me plaît, c\'est le calme.', 'What I like is the quiet.', { tags: ['relatifs-complexes'], why: 'ce qui is the subject: the quiet pleases me.', introducedIn: 'u40.l5', source: SRC40 });
I(U40, 'u40.ceque', 'Ce que je veux, c\'est du temps.', 'What I want is time.', { tags: ['relatifs-complexes'], why: 'ce que is the object: I want time.', introducedIn: 'u40.l5', source: SRC40 });
I(U40, 'u40.cedont', 'Voilà ce dont j\'ai besoin.', 'That is what I need.', { tags: ['relatifs-complexes'], why: 'ce dont replaces de + a thing: avoir besoin de.', introducedIn: 'u40.l5', source: SRC40 });
I(U40, 'u40.cequi2', 'Dis-moi ce qui se passe.', 'Tell me what is happening.', { tags: ['relatifs-complexes'], introducedIn: 'u40.l5', source: SRC40 });
I(U40, 'u40.ceque2', 'Je sais ce que tu penses.', 'I know what you think.', { tags: ['relatifs-complexes'], introducedIn: 'u40.l5', source: SRC40 });
I(U40, 'u40.cedont2', 'Je comprends ce dont tu parles.', 'I understand what you are talking about.', { tags: ['relatifs-complexes'], introducedIn: 'u40.l5', source: SRC40 });
I(U40, 'u40.calme40', 'le calme', 'the quiet', N('m', { pic: '🤫', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l5', source: SRC40 }));
I(U40, 'u40.temps40', 'le temps', 'the time one wants', N('m', { pic: '⏳', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l5', source: SRC40 }));

I(U40, 'u40.objet', "l'objet", 'the object', N('m', { pic: '📦', tags: ['relatifs-complexes', 'gender-agreement'], introducedIn: 'u40.l6', source: SRC40 }));
I(U40, 'u40.devine', 'Devine ce que c\'est.', 'Guess what it is.', { tags: ['relatifs-complexes'], introducedIn: 'u40.l6', source: SRC40 });
I(U40, 'u40.sert', 'C\'est un objet dont on se sert le matin.', 'It is an object you use in the morning.', { tags: ['relatifs-complexes'], introducedIn: 'u40.l6', source: SRC40 });
I(U40, 'u40.piece', 'C\'est la pièce où on dort.', 'It is the room where you sleep.', { tags: ['relatifs-complexes', 'relatifs'], introducedIn: 'u40.l6', source: SRC40 });
I(U40, 'u40.trouve40', 'Tu as trouvé.', 'You found it.', { tags: ['relatifs-complexes', 'passe-avoir'], introducedIn: 'u40.l6', source: SRC40 });
I(U40, 'u40.rate40', 'Je ne trouve pas encore.', 'I still cannot find it.', { tags: ['relatifs-complexes', 'neg-ne-pas'], introducedIn: 'u40.l6', source: SRC40 });

const unit40 = {
  id: 'u40', title: 'Pronoms relatifs complexes', emoji: '🔗', topic: 'dont, lequel, and ce qui',
  can: 'Je peux décrire une personne ou un objet avec dont, où, lequel et ce qui, ce que, ce dont.',
  classRef: 'B1 · map U40',
  guide: {
    notes: [
      'dont replaces de + a noun: le livre dont je parle, l\'ami dont j\'ai besoin.',
      'où replaces a place or a time: le café où on se retrouve, le jour où il arrive.',
      'lequel agrees: sur lequel, sur laquelle, avec lesquels, auxquelles. à + lequel = auquel. de + lequel = duquel.',
      'ce qui is the subject, ce que the object, ce dont replaces de + a thing.'
    ],
    edito: 'Édito B1 — pronoms (chapter reference only).'
  },
  nodes: [
    {
      id: 'u40.l1', kind: 'lesson', title: 'Dont', topic: 'dont',
      items: ['u40.dontparle', 'u40.dontbesoin', 'u40.dontvient', 'u40.filmdont', 'u40.ideedont', 'u40.sujet', 'u40.auteur', 'u40.roman'],
      sentences: [
        s('C\'est le livre dont je parle.', 'It is the book I am talking about.', 'u40.dontparle', ['que', 'qui']),
        s('C\'est l\'ami dont j\'ai besoin.', 'It is the friend I need.', 'u40.dontbesoin', ['que', 'qui']),
        s('La ville dont il vient est Lyon.', 'The town he comes from is Lyon.', 'u40.dontvient', ['où', 'que']),
        s('Le film dont tu parles est long.', 'The film you are talking about is long.', 'u40.filmdont', ['que', 'où'])
      ],
      gaps: [
        g('C\'est le livre ___ je parle.', 'dont', ['que', 'qui'], 'It is the book I am talking about.', 'u40.dontparle', 'relatifs-complexes', 'parler de → dont.'),
        g('C\'est l\'ami ___ j\'ai besoin.', 'dont', ['que', 'où'], 'It is the friend I need.', 'u40.dontbesoin', 'relatifs-complexes'),
        g('La ville ___ il vient est Lyon.', 'dont', ['où', 'que'], 'The town he comes from is Lyon.', 'u40.dontvient', 'relatifs-complexes'),
        g('Le film ___ tu parles est long.', 'dont', ['que', 'qui'], 'The film you are talking about is long.', 'u40.filmdont', 'relatifs-complexes'),
        g('L\'idée ___ elle parle est claire.', 'dont', ['que', 'où'], 'The idea she is talking about is clear.', 'u40.ideedont', 'relatifs-complexes'),
        g('Changeons de ___.', 'sujet', ['roman', 'auteur'], 'Let us change the topic.', 'u40.sujet', 'gender-agreement'),
        g('Voici l\'___ du roman.', 'auteur', ['idée', 'sujet'], 'Here is the author of the novel.', 'u40.auteur', 'gender-agreement'),
        g('Je lis un ___.', 'roman', ['film', 'sujet'], 'I am reading a novel.', 'u40.roman', 'gender-agreement')
      ],
      chooses: [
        ch('It is the book I am talking about.', 'C\'est le livre dont je parle.', ['C\'est le livre que je parle.', 'C\'est le livre qui je parle.'], 'u40.dontparle', 'relatifs-complexes'),
        ch('The town he comes from is Lyon.', 'La ville dont il vient est Lyon.', ['La ville où il vient est Lyon.', 'La ville que il vient est Lyon.'], 'u40.dontvient', 'relatifs-complexes')
      ],
      replies: [
        rp('Sara', 'Quel livre ?', 'C\'est le livre dont je parle.', ['C\'est le livre que je parle.', 'C\'est le livre où je parle.'], 'u40.dontparle'),
        rp('Marc', 'Quel film ?', 'Le film dont tu parles est long.', ['Le film que tu parles est long.', 'Le film qui tu parles est long.'], 'u40.filmdont')
      ],
      sorts: [so('dont ou nom ?', ['dont', 'nom'], [
        { t: 'le livre dont je parle', b: 0 }, { t: 'l\'ami dont j\'ai besoin', b: 0 }, { t: 'la ville dont il vient', b: 0 },
        { t: 'le sujet', b: 1 }, { t: 'l\'auteur', b: 1 }, { t: 'le roman', b: 1 }
      ], ['u40.dontparle', 'u40.dontbesoin', 'u40.dontvient', 'u40.sujet', 'u40.auteur', 'u40.roman'], 'relatifs-complexes')],
      speak: ['C\'est le livre dont je parle.', 'La ville dont il vient est Lyon.']
    },
    {
      id: 'u40.l2', kind: 'lesson', title: 'Jour', topic: 'où for time and place',
      items: ['u40.jourou', 'u40.momentou', 'u40.anneeou', 'u40.cafeou', 'u40.paysou', 'u40.moment', 'u40.epoque', 'u40.endroit'],
      sentences: [
        s('Le jour où il arrive est lundi.', 'The day he arrives is Monday.', 'u40.jourou', ['que', 'dont']),
        s('Le café où on se retrouve est petit.', 'The café where we meet is small.', 'u40.cafeou', ['que', 'dont']),
        s('Le pays où elle habite est loin.', 'The country where she lives is far away.', 'u40.paysou', ['que', 'dont']),
        s('L\'année où nous sommes partis était calme.', 'The year we left was quiet.', 'u40.anneeou', ['que', 'dont'])
      ],
      gaps: [
        g('Le jour ___ il arrive est lundi.', 'où', ['que', 'dont'], 'The day he arrives is Monday.', 'u40.jourou', 'relatifs', 'où for a time.'),
        g('Le moment ___ elle part est tard.', 'où', ['que', 'dont'], 'The moment she leaves is late.', 'u40.momentou', 'relatifs'),
        g('L\'année ___ nous sommes partis était calme.', 'où', ['que', 'dont'], 'The year we left was quiet.', 'u40.anneeou', 'relatifs'),
        g('Le café ___ on se retrouve est petit.', 'où', ['que', 'dont'], 'The café where we meet is small.', 'u40.cafeou', 'relatifs'),
        g('Le pays ___ elle habite est loin.', 'où', ['que', 'dont'], 'The country where she lives is far away.', 'u40.paysou', 'relatifs'),
        g('Attends un ___.', 'moment', ['endroit', 'époque'], 'Wait a moment.', 'u40.moment', 'gender-agreement'),
        g('C\'était une autre ___.', 'époque', ['moment', 'endroit'], 'It was another era.', 'u40.epoque', 'gender-agreement'),
        g('C\'est un bel ___.', 'endroit', ['moment', 'époque'], 'It is a nice place.', 'u40.endroit', 'gender-agreement')
      ],
      chooses: [
        ch('The day he arrives is Monday.', 'Le jour où il arrive est lundi.', ['Le jour que il arrive est lundi.', 'Le jour dont il arrive est lundi.'], 'u40.jourou', 'relatifs'),
        ch('The café where we meet is small.', 'Le café où on se retrouve est petit.', ['Le café que on se retrouve est petit.', 'Le café dont on se retrouve est petit.'], 'u40.cafeou', 'relatifs')
      ],
      replies: [
        rp('Léa', 'Quel jour ?', 'Le jour où il arrive est lundi.', ['Le jour que il arrive est lundi.', 'Le jour dont il arrive est lundi.'], 'u40.jourou'),
        rp('Sara', 'Quel café ?', 'Le café où on se retrouve.', ['Le café que on se retrouve.', 'Le café dont on se retrouve.'], 'u40.cafeou')
      ],
      sorts: [so('Temps, lieu ou nom ?', ['temps', 'lieu', 'nom'], [
        { t: 'le jour où', b: 0 }, { t: 'le moment où', b: 0 }, { t: 'le café où', b: 1 },
        { t: 'le pays où', b: 1 }, { t: 'le moment', b: 2 }, { t: 'l\'endroit', b: 2 }
      ], ['u40.jourou', 'u40.momentou', 'u40.cafeou', 'u40.paysou', 'u40.moment', 'u40.endroit'], 'relatifs')],
      speak: ['Le jour où il arrive est lundi.', 'Le café où on se retrouve est petit.']
    },
    { id: 'u40.d1', kind: 'drill', title: 'Sprint dont', domain: 'b40dont' },
    {
      id: 'u40.l3', kind: 'lesson', title: 'Lequel', topic: 'lequel agrees',
      items: ['u40.surlequel', 'u40.surlaquelle', 'u40.aveclesquels', 'u40.auxquelles', 'u40.stylo', 'u40.table', 'u40.question40', 'u40.projet40'],
      sentences: [
        s('Le livre sur lequel je travaille est long.', 'The book I am working on is long.', 'u40.surlequel', ['laquelle', 'lesquels']),
        s('La table sur laquelle je pose le sac est ronde.', 'The table I put the bag on is round.', 'u40.surlaquelle', ['lequel', 'lesquelles']),
        s('Les amis avec lesquels je sors habitent ici.', 'The friends I go out with live here.', 'u40.aveclesquels', ['lequel', 'laquelle']),
        s('Les idées auxquelles je pense sont utiles.', 'The ideas I am thinking of are useful.', 'u40.auxquelles', ['auquel', 'duquel'])
      ],
      gaps: [
        g('Le livre sur ___ je travaille est long.', 'lequel', ['laquelle', 'lesquels'], 'The book I am working on is long.', 'u40.surlequel', 'relatifs-complexes', 'livre is masculine: lequel.'),
        g('La table sur ___ je pose le sac est ronde.', 'laquelle', ['lequel', 'lesquels'], 'The table I put the bag on is round.', 'u40.surlaquelle', 'gender-agreement'),
        g('Les amis avec ___ je sors habitent ici.', 'lesquels', ['lequel', 'lesquelles'], 'The friends I go out with live here.', 'u40.aveclesquels', 'gender-agreement'),
        g('Les idées ___ je pense sont utiles.', 'auxquelles', ['auxquels', 'auquel'], 'The ideas I am thinking of are useful.', 'u40.auxquelles', 'gender-agreement'),
        g('Je prends un ___.', 'stylo', ['table', 'sac'], 'I take a pen.', 'u40.stylo', 'gender-agreement'),
        g('Je pose le sac sur la ___.', 'table', ['stylo', 'projet'], 'I put the bag on the table.', 'u40.table', 'gender-agreement'),
        g('J\'ai une ___.', 'question', ['projet', 'stylo'], 'I have a question.', 'u40.question40', 'gender-agreement'),
        g('Voici mon ___.', 'projet', ['question', 'table'], 'Here is my project.', 'u40.projet40', 'gender-agreement')
      ],
      chooses: [
        ch('The book I am working on is long.', 'Le livre sur lequel je travaille est long.', ['Le livre sur laquelle je travaille est long.', 'Le livre sur lesquels je travaille est long.'], 'u40.surlequel', 'relatifs-complexes'),
        ch('The ideas I am thinking of are useful.', 'Les idées auxquelles je pense sont utiles.', ['Les idées auxquels je pense sont utiles.', 'Les idées auquel je pense sont utiles.'], 'u40.auxquelles', 'gender-agreement')
      ],
      replies: [
        rp('Sara', 'Quel livre ?', 'Le livre sur lequel je travaille.', ['Le livre sur laquelle je travaille.', 'Le livre dont sur je travaille.'], 'u40.surlequel'),
        rp('Marc', 'Quelles idées ?', 'Les idées auxquelles je pense.', ['Les idées auxquels je pense.', 'Les idées dont lesquelles je pense.'], 'u40.auxquelles')
      ],
      sorts: [so('Masculin, féminin ou pluriel ?', ['masculin', 'féminin', 'pluriel'], [
        { t: 'sur lequel', b: 0 }, { t: 'le stylo', b: 0 }, { t: 'sur laquelle', b: 1 },
        { t: 'la table', b: 1 }, { t: 'avec lesquels', b: 2 }, { t: 'auxquelles', b: 2 }
      ], ['u40.surlequel', 'u40.stylo', 'u40.surlaquelle', 'u40.table', 'u40.aveclesquels', 'u40.auxquelles'], 'gender-agreement')],
      speak: ['Le livre sur lequel je travaille est long.', 'Les idées auxquelles je pense sont utiles.']
    },
    {
      id: 'u40.l4', kind: 'lesson', title: 'Auquel', topic: 'auquel and duquel',
      items: ['u40.auquel', 'u40.laquelle', 'u40.pourlaquelle', 'u40.duquel', 'u40.voisin', 'u40.voisine', 'u40.raison40', 'u40.sac'],
      sentences: [
        s('Le projet auquel je pense est clair.', 'The project I am thinking of is clear.', 'u40.auquel', ['duquel', 'laquelle']),
        s('La question à laquelle je réponds est simple.', 'The question I am answering is simple.', 'u40.laquelle', ['auquel', 'duquel']),
        s('La raison pour laquelle je reste est simple.', 'The reason I am staying is simple.', 'u40.pourlaquelle', ['lequel', 'duquel']),
        s('Le roman au sujet duquel j\'écris est court.', 'The novel I am writing about is short.', 'u40.duquel', ['auquel', 'laquelle'])
      ],
      gaps: [
        g('Le projet ___ je pense est clair.', 'auquel', ['duquel', 'laquelle'], 'The project I am thinking of is clear.', 'u40.auquel', 'relatifs-complexes', 'penser à → auquel.'),
        g('La question à ___ je réponds est simple.', 'laquelle', ['lequel', 'lesquels'], 'The question I am answering is simple.', 'u40.laquelle', 'gender-agreement'),
        g('La raison pour ___ je reste est simple.', 'laquelle', ['lequel', 'lesquelles'], 'The reason I am staying is simple.', 'u40.pourlaquelle', 'gender-agreement'),
        g('Le roman au sujet ___ j\'écris est court.', 'duquel', ['auquel', 'dont le'], 'The novel I am writing about is short.', 'u40.duquel', 'relatifs-complexes'),
        g('Bonjour au ___.', 'voisin', ['voisine', 'sac'], 'Hello to the neighbour.', 'u40.voisin', 'gender-agreement'),
        g('Bonjour à la ___.', 'voisine', ['voisin', 'raison'], 'Hello to the woman next door.', 'u40.voisine', 'gender-agreement'),
        g('Voici la ___ de mon choix.', 'raison', ['question', 'sac'], 'Here is the reason for my choice.', 'u40.raison40', 'gender-agreement'),
        g('Je pose le ___ sur la table.', 'sac', ['stylo', 'projet'], 'I put the bag on the table.', 'u40.sac', 'gender-agreement')
      ],
      chooses: [
        ch('The project I am thinking of is clear.', 'Le projet auquel je pense est clair.', ['Le projet duquel je pense est clair.', 'Le projet à lequel je pense est clair.'], 'u40.auquel', 'relatifs-complexes'),
        ch('The reason I am staying is simple.', 'La raison pour laquelle je reste est simple.', ['La raison pour lequel je reste est simple.', 'La raison pour dont je reste est simple.'], 'u40.pourlaquelle', 'gender-agreement')
      ],
      replies: [
        rp('Léa', 'Quel projet ?', 'Le projet auquel je pense.', ['Le projet duquel je pense.', 'Le projet que je pense à.'], 'u40.auquel'),
        rp('Sara', 'Pourquoi tu restes ?', 'La raison pour laquelle je reste est simple.', ['La raison pour lequel je reste est simple.', 'La raison dont laquelle je reste est simple.'], 'u40.pourlaquelle')
      ],
      sorts: [so('à, de ou pour ?', ['à', 'de', 'pour'], [
        { t: 'auquel je pense', b: 0 }, { t: 'à laquelle je réponds', b: 0 }, { t: 'duquel j\'écris', b: 1 },
        { t: 'au sujet duquel', b: 1 }, { t: 'pour laquelle je reste', b: 2 }, { t: 'la raison', b: 2 }
      ], ['u40.auquel', 'u40.laquelle', 'u40.duquel', 'u40.pourlaquelle', 'u40.raison40', 'u40.sac'], 'relatifs-complexes')],
      speak: ['Le projet auquel je pense est clair.', 'La raison pour laquelle je reste est simple.']
    },
    {
      id: 'u40.l5', kind: 'lesson', title: 'Ce qui', topic: 'ce qui, ce que, ce dont',
      items: ['u40.cequi', 'u40.ceque', 'u40.cedont', 'u40.cequi2', 'u40.ceque2', 'u40.cedont2', 'u40.calme40', 'u40.temps40'],
      sentences: [
        s('Ce qui me plaît, c\'est le calme.', 'What I like is the quiet.', 'u40.cequi', ['ce que', 'ce dont']),
        s('Ce que je veux, c\'est du temps.', 'What I want is time.', 'u40.ceque', ['ce qui', 'ce dont']),
        s('Voilà ce dont j\'ai besoin.', 'That is what I need.', 'u40.cedont', ['ce qui', 'ce que']),
        s('Je sais ce que tu penses.', 'I know what you think.', 'u40.ceque2', ['ce qui', 'ce dont'])
      ],
      gaps: [
        g('___ me plaît, c\'est le calme.', 'Ce qui', ['Ce que', 'Ce dont'], 'What I like is the quiet.', 'u40.cequi', 'relatifs-complexes', 'The thing is the subject of plaît, so ce qui.'),
        g('___ je veux, c\'est du temps.', 'Ce que', ['Ce qui', 'Ce dont'], 'What I want is time.', 'u40.ceque', 'relatifs-complexes'),
        g('Voilà ___ j\'ai besoin.', 'ce dont', ['ce qui', 'ce que'], 'That is what I need.', 'u40.cedont', 'relatifs-complexes'),
        g('Dis-moi ___ se passe.', 'ce qui', ['ce que', 'ce dont'], 'Tell me what is happening.', 'u40.cequi2', 'relatifs-complexes'),
        g('Je sais ___ tu penses.', 'ce que', ['ce qui', 'ce dont'], 'I know what you think.', 'u40.ceque2', 'relatifs-complexes'),
        g('Je comprends ___ tu parles.', 'ce dont', ['ce qui', 'ce que'], 'I understand what you are talking about.', 'u40.cedont2', 'relatifs-complexes'),
        g('J\'aime le ___.', 'calme', ['temps', 'bruit'], 'I like the quiet.', 'u40.calme40', 'gender-agreement'),
        g('Je veux du ___.', 'temps', ['calme', 'bruit'], 'I want some time.', 'u40.temps40', 'gender-agreement')
      ],
      chooses: [
        ch('What I like is the quiet.', 'Ce qui me plaît, c\'est le calme.', ['Ce que me plaît, c\'est le calme.', 'Ce dont me plaît, c\'est le calme.'], 'u40.cequi', 'relatifs-complexes'),
        ch('That is what I need.', 'Voilà ce dont j\'ai besoin.', ['Voilà ce que j\'ai besoin.', 'Voilà ce qui j\'ai besoin.'], 'u40.cedont', 'relatifs-complexes')
      ],
      replies: [
        rp('Léa', 'Qu\'est-ce qui te plaît ?', 'Ce qui me plaît, c\'est le calme.', ['Ce que me plaît, c\'est le calme.', 'Ce dont me plaît, c\'est le calme.'], 'u40.cequi'),
        rp('Marc', 'De quoi as-tu besoin ?', 'Voilà ce dont j\'ai besoin.', ['Voilà ce que j\'ai besoin.', 'Voilà ce qui j\'ai besoin.'], 'u40.cedont')
      ],
      sorts: [so('ce qui, ce que ou ce dont ?', ['ce qui', 'ce que', 'ce dont'], [
        { t: '… me plaît', b: 0 }, { t: '… se passe', b: 0 }, { t: '… je veux', b: 1 },
        { t: '… tu penses', b: 1 }, { t: '… j\'ai besoin', b: 2 }, { t: '… tu parles', b: 2 }
      ], ['u40.cequi', 'u40.cequi2', 'u40.ceque', 'u40.ceque2', 'u40.cedont', 'u40.cedont2'], 'relatifs-complexes')],
      speak: ['Ce qui me plaît, c\'est le calme.', 'Voilà ce dont j\'ai besoin.']
    },
    {
      id: 'u40.l6', kind: 'story', title: 'Objet', topic: 'Guess the object',
      items: ['u40.objet', 'u40.devine', 'u40.sert', 'u40.piece', 'u40.trouve40', 'u40.rate40'],
      sentences: [
        s('Devine ce que c\'est.', 'Guess what it is.', 'u40.devine', ['ce qui', 'ce dont']),
        s('C\'est un objet dont on se sert le matin.', 'It is an object you use in the morning.', 'u40.sert', ['que', 'où']),
        s('C\'est la pièce où on dort.', 'It is the room where you sleep.', 'u40.piece', ['dont', 'que']),
        s('Tu as trouvé.', 'You found it.', 'u40.trouve40', ['perdu', 'cherché'])
      ],
      gaps: [
        g('Devine cet ___.', 'objet', ['endroit', 'sujet'], 'Guess this object.', 'u40.objet', 'gender-agreement'),
        g('Devine ___ c\'est.', 'ce que', ['ce qui', 'ce dont'], 'Guess what it is.', 'u40.devine', 'relatifs-complexes'),
        g('C\'est un objet ___ on se sert le matin.', 'dont', ['que', 'où'], 'It is an object you use in the morning.', 'u40.sert', 'relatifs-complexes'),
        g('C\'est la pièce ___ on dort.', 'où', ['dont', 'que'], 'It is the room where you sleep.', 'u40.piece', 'relatifs'),
        g('Tu as ___.', 'trouvé', ['trouver', 'trouvée'], 'You found it.', 'u40.trouve40', 'passe-avoir'),
        g('Je ne trouve ___ encore.', 'pas', ['plus', 'rien pas'], 'I still cannot find it.', 'u40.rate40', 'neg-ne-pas')
      ],
      replies: [
        rp('Sara', 'C\'est quoi ?', 'Devine ce que c\'est.', ['Devine ce qui c\'est.', 'Devine ce dont c\'est.'], 'u40.devine'),
        rp('Ali', 'La chambre ?', 'Oui, c\'est la pièce où on dort.', ['Oui, c\'est la pièce dont on dort.', 'Oui, c\'est la pièce que on dort.'], 'u40.piece')
      ],
      story: {
        title: 'Devine',
        lines: [
          { s: 'Sara', fr: 'Devine ce que c\'est.', en: 'Guess what it is.' },
          { s: 'Sara', fr: 'C\'est un objet dont on se sert le matin.', en: 'It is an object you use in the morning.' },
          { s: 'Ali', fr: 'Le stylo ?', en: 'The pen?' },
          { s: 'Sara', fr: 'Non. C\'est la pièce où on dort.', en: 'No. It is the room where you sleep.' },
          { s: 'Ali', fr: 'Je ne trouve pas encore.', en: 'I still cannot find it.' },
          { s: 'Léa', fr: 'Le lit. Tu as trouvé ?', en: 'The bed. Did you find it?' }
        ],
        qs: [
          { q: 'On se sert de l\'objet quand ?', ans: 'Le matin.', opts: ['Le soir seulement.', 'Jamais.'], lines: [1] },
          { q: 'C\'est un stylo ?', ans: 'Non.', opts: ['Oui.', 'C\'est un train.'], lines: [2, 3] },
          { q: 'Quelle pièce ?', ans: 'La pièce où on dort.', opts: ['La cuisine.', 'Le café.'], lines: [3] }
        ]
      },
      speak: ['Devine ce que c\'est.', 'C\'est la pièce où on dort.']
    },
    { id: 'u40.d2', kind: 'drill', title: 'Sprint lequel', domain: 'b40lequel' },
    { id: 'u40.cp', kind: 'checkpoint', title: 'Boss dont' }
  ]
};

/* ============ UNIT 41 — Le discours rapporté au présent ============ */
const U41 = 'u41';
const SRC41 = 'original B1; reported speech after public grammar notes, no text copied';

I(U41, 'u41.ditque', 'Il dit qu\'il est fatigué.', 'He says that he is tired.', { tags: ['discours-present'], why: 'dire que keeps the present when the reporting verb is in the present.', introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.ditelle', 'Elle dit qu\'elle vient demain.', 'She says that she is coming tomorrow.', { tags: ['discours-present'], introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.disent', 'Ils disent que le cours est utile.', 'They say that the class is useful.', { tags: ['discours-present'], introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.affirme', 'Elle affirme que c\'est vrai.', 'She states that it is true.', { tags: ['discours-present'], introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.explique', 'Il explique que le bus est en retard.', 'He explains that the bus is late.', { tags: ['discours-present'], introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.precise', 'Elle précise que c\'est pour demain.', 'She adds that it is for tomorrow.', { tags: ['discours-present'], introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.vrai', 'C\'est vrai.', 'It is true.', { tags: ['discours-present'], introducedIn: 'u41.l1', source: SRC41 });
I(U41, 'u41.pasvrai', 'Ce n\'est pas vrai.', 'That is not true.', { tags: ['discours-present', 'neg-ne-pas'], introducedIn: 'u41.l1', source: SRC41 });

I(U41, 'u41.demandesi', 'Il demande si tu viens.', 'He asks whether you are coming.', { tags: ['discours-present'], why: 'A yes/no question becomes si.', introducedIn: 'u41.l2', source: SRC41 });
I(U41, 'u41.demandesi2', 'Elle demande si le train part.', 'She asks whether the train is leaving.', { tags: ['discours-present'], introducedIn: 'u41.l2', source: SRC41 });
I(U41, 'u41.demandeou', 'Il demande où tu habites.', 'He asks where you live.', { tags: ['discours-present'], introducedIn: 'u41.l2', source: SRC41 });
I(U41, 'u41.demandequand', 'Elle demande quand tu arrives.', 'She asks when you arrive.', { tags: ['discours-present'], introducedIn: 'u41.l2', source: SRC41 });
I(U41, 'u41.demandepq', 'Il demande pourquoi tu restes.', 'He asks why you are staying.', { tags: ['discours-present'], introducedIn: 'u41.l2', source: SRC41 });
I(U41, 'u41.question41', 'la question', 'the question he asks', N('f', { pic: '❓', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l2', source: SRC41 }));
I(U41, 'u41.reponse', 'la réponse', 'the answer', N('f', { pic: '💬', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l2', source: SRC41 }));
I(U41, 'u41.info', "l'information", 'the piece of information', N('f', { pic: 'ℹ️', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l2', source: SRC41 }));

I(U41, 'u41.ditde', 'Il me dit de venir.', 'He tells me to come.', { tags: ['discours-present'], why: 'An order becomes de + infinitive.', introducedIn: 'u41.l3', source: SRC41 });
I(U41, 'u41.demandedede', 'Elle me demande de l\'appeler.', 'She asks me to call her.', { tags: ['discours-present'], introducedIn: 'u41.l3', source: SRC41 });
I(U41, 'u41.ditdepas', 'Il me dit de ne pas attendre.', 'He tells me not to wait.', { tags: ['discours-present', 'neg-ne-pas'], why: 'A negative order: de ne pas + infinitive.', introducedIn: 'u41.l3', source: SRC41 });
I(U41, 'u41.conseillede', 'Elle me conseille de partir tôt.', 'She advises me to leave early.', { tags: ['discours-present'], introducedIn: 'u41.l3', source: SRC41 });
I(U41, 'u41.priede', 'Il me prie d\'écouter.', 'He asks me to listen.', { tags: ['discours-present', 'elision'], introducedIn: 'u41.l3', source: SRC41 });
I(U41, 'u41.ordre', "l'ordre", 'the order', N('m', { pic: '📣', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l3', source: SRC41 }));
I(U41, 'u41.demande41', 'la demande', 'the request', N('f', { pic: '🙏', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l3', source: SRC41 }));
I(U41, 'u41.message', 'le message', 'the message', N('m', { pic: '📨', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l3', source: SRC41 }));

I(U41, 'u41.rapporte', 'Marc dit qu\'il est fatigué.', 'Marc says that he is tired.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.directviens', 'Léa me dit de venir tout de suite.', 'Léa tells me to come right away.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.rapporteou', 'Sara demande où j\'habite.', 'Sara asks where I live.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.rapportesi', 'Il demande si je viens ce soir.', 'He asks whether I am coming tonight.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.rapportepas', 'Il me dit de ne pas partir.', 'He tells me not to leave.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.rapportequand', 'Elle demande quand j\'arrive.', 'She asks when I arrive.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.mots', 'Je répète ses mots.', 'I repeat his words.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });
I(U41, 'u41.changer', 'Je change la personne.', 'I change who the sentence is about.', { tags: ['discours-present'], introducedIn: 'u41.l4', source: SRC41 });

I(U41, 'u41.passer', 'Je te passe le message.', 'I pass the message on to you.', { tags: ['discours-present'], introducedIn: 'u41.l5', source: SRC41 });
I(U41, 'u41.rappeler', 'Je vais le rappeler ce soir.', 'I am going to call him back tonight.', { tags: ['discours-present', 'futur-proche'], introducedIn: 'u41.l5', source: SRC41 });
I(U41, 'u41.ecritque', 'Elle m\'écrit que tout va bien.', 'She writes to me that everything is fine.', { tags: ['discours-present'], introducedIn: 'u41.l5', source: SRC41 });
I(U41, 'u41.texto', 'le texto', 'the text message', N('m', { pic: '📱', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l5', source: SRC41 }));
I(U41, 'u41.appel', "l'appel", 'the phone call', N('m', { pic: '📞', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l5', source: SRC41 }));
I(U41, 'u41.note', 'la note', 'the note', N('f', { pic: '📝', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l5', source: SRC41 }));
I(U41, 'u41.confirmer', 'Je confirme que je viens.', 'I confirm that I am coming.', { tags: ['discours-present'], introducedIn: 'u41.l5', source: SRC41 });
I(U41, 'u41.boite', 'la boîte vocale', 'the voicemail', N('f', { pic: '📥', tags: ['discours-present', 'gender-agreement'], introducedIn: 'u41.l5', source: SRC41 }));

I(U41, 'u41.absent', 'Marc n\'est pas là.', 'Marc is not here.', { tags: ['discours-present', 'neg-ne-pas'], introducedIn: 'u41.l6', source: SRC41 });
I(U41, 'u41.transmettre', 'Je transmets le message.', 'I pass the message on.', { tags: ['discours-present'], introducedIn: 'u41.l6', source: SRC41 });
I(U41, 'u41.rappelles', 'Léa veut que tu la rappelles.', 'Léa wants you to call her back.', { tags: ['discours-present', 'subjonctif'], introducedIn: 'u41.l6', source: SRC41 });
I(U41, 'u41.demain41', 'C\'est pour demain matin.', 'It is for tomorrow morning.', { tags: ['discours-present'], introducedIn: 'u41.l6', source: SRC41 });
I(U41, 'u41.daccord41', 'D\'accord, je lui dis.', 'All right, I will tell him.', { tags: ['discours-present'], introducedIn: 'u41.l6', source: SRC41 });
I(U41, 'u41.merci41', 'Merci pour l\'appel.', 'Thanks for the call.', { tags: ['discours-present'], introducedIn: 'u41.l6', source: SRC41 });

const unit41 = {
  id: 'u41', title: 'Le discours rapporté au présent', emoji: '📨', topic: 'Report what someone says now',
  can: 'Je peux rapporter une phrase, une question ou un ordre au présent.',
  classRef: 'B1 · map U41',
  guide: {
    notes: [
      'A statement becomes que: il dit qu\'il est fatigué. The verb stays in the present.',
      'A yes/no question becomes si: il demande si tu viens. Other questions keep où, quand, pourquoi.',
      'An order becomes de + infinitive: il me dit de venir. Negative: de ne pas attendre.',
      'je becomes il, and tu becomes je, when you pass the message on.'
    ],
    edito: 'Édito B1 — messages (chapter reference only).'
  },
  nodes: [
    {
      id: 'u41.l1', kind: 'lesson', title: 'Il dit', topic: 'he says that',
      items: ['u41.ditque', 'u41.ditelle', 'u41.disent', 'u41.affirme', 'u41.explique', 'u41.precise', 'u41.vrai', 'u41.pasvrai'],
      sentences: [
        s('Il dit qu\'il est fatigué.', 'He says that he is tired.', 'u41.ditque', ['dit de', 'demande si']),
        s('Elle dit qu\'elle vient demain.', 'She says that she is coming tomorrow.', 'u41.ditelle', ['dit de', 'demande si']),
        s('Elle affirme que c\'est vrai.', 'She states that it is true.', 'u41.affirme', ['nie', 'doute']),
        s('Il explique que le bus est en retard.', 'He explains that the bus is late.', 'u41.explique', ['demande', 'ordonne'])
      ],
      gaps: [
        g('Il dit ___ il est fatigué.', 'qu\'', ['si', 'de'], 'He says that he is tired.', 'u41.ditque', 'discours-present', 'A statement takes que.'),
        g('Elle dit ___ elle vient demain.', 'qu\'', ['si', 'de'], 'She says that she is coming tomorrow.', 'u41.ditelle', 'discours-present'),
        g('Ils disent ___ le cours est utile.', 'que', ['si', 'de'], 'They say that the class is useful.', 'u41.disent', 'discours-present'),
        g('Elle affirme ___ c\'est vrai.', 'que', ['si', 'de'], 'She states that it is true.', 'u41.affirme', 'discours-present'),
        g('Il explique ___ le bus est en retard.', 'que', ['si', 'de'], 'He explains that the bus is late.', 'u41.explique', 'discours-present'),
        g('Elle précise ___ c\'est pour demain.', 'que', ['si', 'de'], 'She adds that it is for tomorrow.', 'u41.precise', 'discours-present'),
        g('C\'est ___.', 'vrai', ['vraie', 'vrais'], 'It is true.', 'u41.vrai', 'discours-present'),
        g('Ce n\'est ___ vrai.', 'pas', ['plus', 'que'], 'That is not true.', 'u41.pasvrai', 'neg-ne-pas')
      ],
      chooses: [
        ch('He says that he is tired.', 'Il dit qu\'il est fatigué.', ['Il dit si il est fatigué.', 'Il dit de il est fatigué.'], 'u41.ditque', 'discours-present'),
        ch('That is not true.', 'Ce n\'est pas vrai.', ['Ce n\'est vrai pas.', 'Ce ne est pas vrai.'], 'u41.pasvrai', 'neg-ne-pas')
      ],
      replies: [
        rp('Sara', 'Marc est là ?', 'Il dit qu\'il est fatigué.', ['Il dit si il est fatigué.', 'Il dit de être fatigué.'], 'u41.ditque'),
        rp('Léa', 'C\'est vrai ?', 'Elle affirme que c\'est vrai.', ['Elle affirme si c\'est vrai.', 'Elle affirme de vrai.'], 'u41.affirme')
      ],
      sorts: [so('que ou autre ?', ['que', 'autre'], [
        { t: 'il dit qu\'il', b: 0 }, { t: 'elle affirme que', b: 0 }, { t: 'il explique que', b: 0 },
        { t: 'c\'est vrai', b: 1 }, { t: 'ce n\'est pas vrai', b: 1 }, { t: 'elle précise que', b: 0 }
      ], ['u41.ditque', 'u41.affirme', 'u41.explique', 'u41.vrai', 'u41.pasvrai', 'u41.precise'], 'discours-present')],
      speak: ['Il dit qu\'il est fatigué.', 'Elle affirme que c\'est vrai.']
    },
    {
      id: 'u41.l2', kind: 'lesson', title: 'Si', topic: 'he asks whether',
      items: ['u41.demandesi', 'u41.demandesi2', 'u41.demandeou', 'u41.demandequand', 'u41.demandepq', 'u41.question41', 'u41.reponse', 'u41.info'],
      sentences: [
        s('Il demande si tu viens.', 'He asks whether you are coming.', 'u41.demandesi', ['que', 'de']),
        s('Il demande où tu habites.', 'He asks where you live.', 'u41.demandeou', ['si où', 'que']),
        s('Elle demande quand tu arrives.', 'She asks when you arrive.', 'u41.demandequand', ['si quand', 'que']),
        s('Il demande pourquoi tu restes.', 'He asks why you are staying.', 'u41.demandepq', ['si', 'que'])
      ],
      gaps: [
        g('Il demande ___ tu viens.', 'si', ['que', 'de'], 'He asks whether you are coming.', 'u41.demandesi', 'discours-present', 'A yes/no question takes si.'),
        g('Elle demande ___ le train part.', 'si', ['que', 'de'], 'She asks whether the train is leaving.', 'u41.demandesi2', 'discours-present'),
        g('Il demande ___ tu habites.', 'où', ['si', 'que'], 'He asks where you live.', 'u41.demandeou', 'discours-present'),
        g('Elle demande ___ tu arrives.', 'quand', ['si', 'que'], 'She asks when you arrive.', 'u41.demandequand', 'discours-present'),
        g('Il demande ___ tu restes.', 'pourquoi', ['si', 'que'], 'He asks why you are staying.', 'u41.demandepq', 'discours-present'),
        g('Pose une ___.', 'question', ['réponse', 'information'], 'Ask a question.', 'u41.question41', 'gender-agreement'),
        g('Voici la ___.', 'réponse', ['question', 'information'], 'Here is the answer.', 'u41.reponse', 'gender-agreement'),
        g('Voici l\'___.', 'information', ['question', 'réponse'], 'Here is the information.', 'u41.info', 'gender-agreement')
      ],
      chooses: [
        ch('He asks whether you are coming.', 'Il demande si tu viens.', ['Il demande que tu viens.', 'Il demande de tu viens.'], 'u41.demandesi', 'discours-present'),
        ch('He asks where you live.', 'Il demande où tu habites.', ['Il demande si où tu habites.', 'Il demande que tu habites où.'], 'u41.demandeou', 'discours-present')
      ],
      replies: [
        rp('Marc', 'Léa vient ?', 'Il demande si tu viens.', ['Il demande que tu viens.', 'Il demande de venir si.'], 'u41.demandesi'),
        rp('Sara', 'Et ta ville ?', 'Il demande où tu habites.', ['Il demande si tu habites où.', 'Il demande que où tu habites.'], 'u41.demandeou')
      ],
      sorts: [so('si, mot ou nom ?', ['si', 'mot', 'nom'], [
        { t: 'si tu viens', b: 0 }, { t: 'si le train part', b: 0 }, { t: 'où tu habites', b: 1 },
        { t: 'quand tu arrives', b: 1 }, { t: 'la question', b: 2 }, { t: 'la réponse', b: 2 }
      ], ['u41.demandesi', 'u41.demandesi2', 'u41.demandeou', 'u41.demandequand', 'u41.question41', 'u41.reponse'], 'discours-present')],
      speak: ['Il demande si tu viens.', 'Il demande où tu habites.']
    },
    { id: 'u41.d1', kind: 'drill', title: 'Sprint dit', domain: 'b41dit' },
    {
      id: 'u41.l3', kind: 'lesson', title: 'Ordre', topic: 'tell someone to',
      items: ['u41.ditde', 'u41.demandedede', 'u41.ditdepas', 'u41.conseillede', 'u41.priede', 'u41.ordre', 'u41.demande41', 'u41.message'],
      sentences: [
        s('Il me dit de venir.', 'He tells me to come.', 'u41.ditde', ['que venir', 'si venir']),
        s('Elle me demande de l\'appeler.', 'She asks me to call her.', 'u41.demandedede', ['que appeler', 'si']),
        s('Il me dit de ne pas attendre.', 'He tells me not to wait.', 'u41.ditdepas', ['de pas', 'ne de']),
        s('Il me prie d\'écouter.', 'He asks me to listen.', 'u41.priede', ['de écouter', 'que'])
      ],
      gaps: [
        g('Il me dit ___ venir.', 'de', ['que', 'si'], 'He tells me to come.', 'u41.ditde', 'discours-present', 'An order takes de + infinitive.'),
        g('Elle me demande ___ l\'appeler.', 'de', ['que', 'si'], 'She asks me to call her.', 'u41.demandedede', 'discours-present'),
        g('Il me dit de ___ attendre.', 'ne pas', ['pas ne', 'ne de'], 'He tells me not to wait.', 'u41.ditdepas', 'neg-ne-pas'),
        g('Elle me conseille ___ partir tôt.', 'de', ['que', 'si'], 'She advises me to leave early.', 'u41.conseillede', 'discours-present'),
        g('Il me prie ___ écouter.', 'd\'', ['de', 'que'], 'He asks me to listen.', 'u41.priede', 'elision'),
        g('C\'est un ___.', 'ordre', ['demande', 'message'], 'It is an order.', 'u41.ordre', 'gender-agreement'),
        g('C\'est une ___.', 'demande', ['ordre', 'message'], 'It is a request.', 'u41.demande41', 'gender-agreement'),
        g('Je lis le ___.', 'message', ['ordre', 'demande'], 'I read the message.', 'u41.message', 'gender-agreement')
      ],
      chooses: [
        ch('He tells me to come.', 'Il me dit de venir.', ['Il me dit que venir.', 'Il me dit de je viens.'], 'u41.ditde', 'discours-present'),
        ch('He tells me not to wait.', 'Il me dit de ne pas attendre.', ['Il me dit de pas attendre.', 'Il me dit ne pas d\'attendre.'], 'u41.ditdepas', 'neg-ne-pas')
      ],
      replies: [
        rp('Marc', 'Léa te dit quoi ?', 'Elle me dit de venir.', ['Elle me dit que venir.', 'Elle me dit si venir.'], 'u41.ditde'),
        rp('Sara', 'Et l\'attente ?', 'Il me dit de ne pas attendre.', ['Il me dit de pas ne attendre.', 'Il me dit que ne pas attendre.'], 'u41.ditdepas')
      ],
      sorts: [so('Ordre, négatif ou nom ?', ['ordre', 'négatif', 'nom'], [
        { t: 'dit de venir', b: 0 }, { t: 'demande de l\'appeler', b: 0 }, { t: 'de ne pas attendre', b: 1 },
        { t: 'prie d\'écouter', b: 0 }, { t: 'l\'ordre', b: 2 }, { t: 'le message', b: 2 }
      ], ['u41.ditde', 'u41.demandedede', 'u41.ditdepas', 'u41.priede', 'u41.ordre', 'u41.message'], 'discours-present')],
      speak: ['Il me dit de venir.', 'Il me dit de ne pas attendre.']
    },
    {
      id: 'u41.l4', kind: 'lesson', title: 'Mots', topic: 'pass the words on',
      items: ['u41.rapporte', 'u41.directviens', 'u41.rapporteou', 'u41.rapportesi', 'u41.rapportepas', 'u41.rapportequand', 'u41.mots', 'u41.changer'],
      sentences: [
        s('Marc dit qu\'il est fatigué.', 'Marc says that he is tired.', 'u41.rapporte', ['je suis', 'dit de']),
        s('Léa me dit de venir tout de suite.', 'Léa tells me to come right away.', 'u41.directviens', ['que je viens', 'si']),
        s('Sara demande où j\'habite.', 'Sara asks where I live.', 'u41.rapporteou', ['où tu', 'si j\'habite où']),
        s('Il demande si je viens ce soir.', 'He asks whether I am coming tonight.', 'u41.rapportesi', ['si tu', 'que je'])
      ],
      gaps: [
        g('Marc dit qu\'___ est fatigué.', 'il', ['je', 'tu'], 'Marc says that he is tired.', 'u41.rapporte', 'discours-present', 'His je becomes il.'),
        g('Léa me dit ___ venir tout de suite.', 'de', ['que', 'si'], 'Léa tells me to come right away.', 'u41.directviens', 'discours-present'),
        g('Sara demande où ___ habite.', 'j\'', ['tu', 'il'], 'Sara asks where I live.', 'u41.rapporteou', 'discours-present'),
        g('Il demande si ___ viens ce soir.', 'je', ['tu', 'il'], 'He asks whether I am coming tonight.', 'u41.rapportesi', 'discours-present'),
        g('Il me dit de ne pas ___.', 'partir', ['pars', 'parti'], 'He tells me not to leave.', 'u41.rapportepas', 'discours-present'),
        g('Elle demande ___ j\'arrive.', 'quand', ['si', 'que'], 'She asks when I arrive.', 'u41.rapportequand', 'discours-present'),
        g('Je répète ses ___.', 'mots', ['messages', 'ordres'], 'I repeat his words.', 'u41.mots', 'discours-present'),
        g('Je change la ___.', 'personne', ['ville', 'note'], 'I change who the sentence is about.', 'u41.changer', 'discours-present')
      ],
      chooses: [
        ch('Marc says that he is tired.', 'Marc dit qu\'il est fatigué.', ['Marc dit que je est fatigué.', 'Marc dit qu\'il était fatigué.'], 'u41.rapporte', 'discours-present'),
        ch('Sara asks where I live.', 'Sara demande où j\'habite.', ['Sara demande où tu habites, à moi.', 'Sara demande si j\'habite où.'], 'u41.rapporteou', 'discours-present')
      ],
      replies: [
        rp('Léa', 'Marc dit je suis fatigué.', 'Alors il dit qu\'il est fatigué.', ['Alors il dit que je suis fatigué.', 'Alors il dit d\'être fatigué.'], 'u41.rapporte'),
        rp('Marc', 'Léa dit viens.', 'Elle me dit de venir tout de suite.', ['Elle me dit que je viens tout de suite.', 'Elle me dit si venir.'], 'u41.directviens')
      ],
      sorts: [so('que, question ou de ?', ['que', 'question', 'de'], [
        { t: 'il est fatigué', b: 0 }, { t: 'où j\'habite', b: 1 }, { t: 'si je viens', b: 1 },
        { t: 'quand j\'arrive', b: 1 }, { t: 'de venir', b: 2 }, { t: 'de ne pas partir', b: 2 }
      ], ['u41.rapporte', 'u41.rapporteou', 'u41.rapportesi', 'u41.rapportequand', 'u41.directviens', 'u41.rapportepas'], 'discours-present')],
      speak: ['Marc dit qu\'il est fatigué.', 'Léa me dit de venir tout de suite.']
    },
    {
      id: 'u41.l5', kind: 'lesson', title: 'Message', topic: 'pass a message on',
      items: ['u41.passer', 'u41.rappeler', 'u41.ecritque', 'u41.texto', 'u41.appel', 'u41.note', 'u41.confirmer', 'u41.boite'],
      sentences: [
        s('Je te passe le message.', 'I pass the message on to you.', 'u41.passer', ['garde', 'oublie']),
        s('Je vais le rappeler ce soir.', 'I am going to call him back tonight.', 'u41.rappeler', ['rappelle', 'rappelé']),
        s('Elle m\'écrit que tout va bien.', 'She writes to me that everything is fine.', 'u41.ecritque', ['si', 'de']),
        s('Je confirme que je viens.', 'I confirm that I am coming.', 'u41.confirmer', ['si', 'de'])
      ],
      gaps: [
        g('Je te ___ le message.', 'passe', ['passer', 'passé'], 'I pass the message on to you.', 'u41.passer', 'discours-present'),
        g('Je vais le ___ ce soir.', 'rappeler', ['rappelle', 'rappelé'], 'I am going to call him back tonight.', 'u41.rappeler', 'futur-proche'),
        g('Elle m\'écrit ___ tout va bien.', 'que', ['si', 'de'], 'She writes to me that everything is fine.', 'u41.ecritque', 'discours-present'),
        g('J\'envoie un ___.', 'texto', ['appel', 'note'], 'I send a text message.', 'u41.texto', 'gender-agreement'),
        g('J\'attends un ___.', 'appel', ['texto', 'note'], 'I am waiting for a call.', 'u41.appel', 'gender-agreement'),
        g('Je laisse une ___.', 'note', ['texto', 'appel'], 'I leave a note.', 'u41.note', 'gender-agreement'),
        g('Je confirme ___ je viens.', 'que', ['si', 'de'], 'I confirm that I am coming.', 'u41.confirmer', 'discours-present'),
        g('Écoute la boîte ___.', 'vocale', ['vocal', 'vocales'], 'Listen to the voicemail.', 'u41.boite', 'gender-agreement')
      ],
      chooses: [
        ch('I am going to call him back tonight.', 'Je vais le rappeler ce soir.', ['Je vais le rappelle ce soir.', 'Je vais lui rappeler de ce soir.'], 'u41.rappeler', 'futur-proche'),
        ch('She writes to me that everything is fine.', 'Elle m\'écrit que tout va bien.', ['Elle m\'écrit si tout va bien.', 'Elle m\'écrit de tout va bien.'], 'u41.ecritque', 'discours-present')
      ],
      replies: [
        rp('Sara', 'Tu as le message ?', 'Oui, je te le passe.', ['Oui, je te le passe que.', 'Oui, je demande si le message.'], 'u41.passer'),
        rp('Marc', 'Léa va bien ?', 'Elle m\'écrit que tout va bien.', ['Elle m\'écrit si tout va bien.', 'Elle m\'écrit de va bien.'], 'u41.ecritque')
      ],
      sorts: [so('Message ou verbe ?', ['message', 'verbe'], [
        { t: 'le texto', b: 0 }, { t: 'l\'appel', b: 0 }, { t: 'la note', b: 0 },
        { t: 'je passe', b: 1 }, { t: 'je rappelle', b: 1 }, { t: 'je confirme', b: 1 }
      ], ['u41.texto', 'u41.appel', 'u41.note', 'u41.passer', 'u41.rappeler', 'u41.confirmer'], 'discours-present')],
      speak: ['Je te passe le message.', 'Je confirme que je viens.']
    },
    {
      id: 'u41.l6', kind: 'story', title: 'Appel', topic: 'Pass on a message',
      items: ['u41.absent', 'u41.transmettre', 'u41.rappelles', 'u41.demain41', 'u41.daccord41', 'u41.merci41'],
      sentences: [
        s('Marc n\'est pas là.', 'Marc is not here.', 'u41.absent', ['est là', 'vient']),
        s('Je transmets le message.', 'I pass the message on.', 'u41.transmettre', ['garde', 'oublie']),
        s('Léa veut que tu la rappelles.', 'Léa wants you to call her back.', 'u41.rappelles', ['rappelle', 'rappeler']),
        s('Merci pour l\'appel.', 'Thanks for the call.', 'u41.merci41', ['message', 'note'])
      ],
      gaps: [
        g('Marc n\'est ___ là.', 'pas', ['plus', 'que'], 'Marc is not here.', 'u41.absent', 'neg-ne-pas'),
        g('Je ___ le message.', 'transmets', ['transmettre', 'transmis'], 'I pass the message on.', 'u41.transmettre', 'discours-present'),
        g('Léa veut que tu la ___.', 'rappelles', ['rappeler', 'rappelé'], 'Léa wants you to call her back.', 'u41.rappelles', 'subjonctif'),
        g('C\'est pour ___ matin.', 'demain', ['hier', 'lundi'], 'It is for tomorrow morning.', 'u41.demain41', 'discours-present'),
        g('___, je lui dis.', 'D\'accord', ['Pas du tout', 'Si'], 'All right, I will tell him.', 'u41.daccord41', 'discours-present'),
        g('Merci pour l\'___.', 'appel', ['ordre', 'note'], 'Thanks for the call.', 'u41.merci41', 'gender-agreement')
      ],
      replies: [
        rp('Léa', 'Marc est là ?', 'Non, il n\'est pas là. Je transmets le message.', ['Oui, il dit de ne pas venir.', 'Il demande si le message dort.'], 'u41.absent'),
        rp('Ali', 'Elle veut quoi ?', 'Léa veut que tu la rappelles.', ['Léa veut que tu la rappeler.', 'Léa veut de tu la rappelles.'], 'u41.rappelles')
      ],
      story: {
        title: 'Le message de Léa',
        lines: [
          { s: 'Léa', fr: 'Marc n\'est pas là ?', en: 'Marc is not there?' },
          { s: 'Ali', fr: 'Non. Je transmets le message.', en: 'No. I will pass the message on.' },
          { s: 'Léa', fr: 'Dis-lui que je viens demain matin.', en: 'Tell him that I am coming tomorrow morning.' },
          { s: 'Léa', fr: 'Et je veux qu\'il me rappelle.', en: 'And I want him to call me back.' },
          { s: 'Ali', fr: 'D\'accord, je lui dis.', en: 'All right, I will tell him.' },
          { s: 'Léa', fr: 'Merci pour l\'appel.', en: 'Thanks for the call.' }
        ],
        qs: [
          { q: 'Marc est là ?', ans: 'Non.', opts: ['Oui.', 'Il dort au café.'], lines: [0, 1] },
          { q: 'Léa vient quand ?', ans: 'Demain matin.', opts: ['Ce soir.', 'Elle ne vient pas.'], lines: [2] },
          { q: 'Elle veut que Marc fasse quoi ?', ans: 'Qu\'il la rappelle.', opts: ['Qu\'il parte.', 'Qu\'il dorme.'], lines: [3] }
        ]
      },
      speak: ['Je transmets le message.', 'Léa veut que tu la rappelles.']
    },
    { id: 'u41.d2', kind: 'drill', title: 'Sprint ordre', domain: 'b41ordre' },
    { id: 'u41.cp', kind: 'checkpoint', title: 'Boss dit' }
  ]
};

/* ============ UNIT 42 — Le discours rapporté au passé ============ */
const U42 = 'u42';
const SRC42 = 'original B1; sequence of tenses after public grammar notes, no text copied';

I(U42, 'u42.adis', 'Il a dit qu\'il était fatigué.', 'He said that he was tired.', { tags: ['discours-passe', 'imparfait'], why: 'A present in the quote becomes the imparfait after a dit.', introducedIn: 'u42.l1', source: SRC42 });
I(U42, 'u42.aditvenue', 'Elle a dit qu\'elle venait.', 'She said that she was coming.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l1', source: SRC42 });
I(U42, 'u42.ontdit', 'Ils ont dit que le cours était utile.', 'They said that the class was useful.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l1', source: SRC42 });
I(U42, 'u42.explique2', 'Il a expliqué que le bus était en retard.', 'He explained that the bus was late.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l1', source: SRC42 });
I(U42, 'u42.affirme2', 'Elle a affirmé que c\'était vrai.', 'She stated that it was true.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l1', source: SRC42 });
I(U42, 'u42.hier42', 'Hier, Marc a parlé.', 'Yesterday, Marc spoke.', { tags: ['discours-passe', 'passe-avoir'], introducedIn: 'u42.l1', source: SRC42 });
I(U42, 'u42.journal', 'le journal', 'the newspaper', N('m', { pic: '📰', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l1', source: SRC42 }));
I(U42, 'u42.article', "l'article", 'the article', N('m', { pic: '📄', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l1', source: SRC42 }));

I(U42, 'u42.avaitmange', 'Il a dit qu\'il avait mangé.', 'He said that he had eaten.', { tags: ['discours-passe', 'pqp'], why: 'The passé composé in the quote becomes the plus-que-parfait.', introducedIn: 'u42.l2', source: SRC42 });
I(U42, 'u42.etaitpartie', 'Elle a dit qu\'elle était partie.', 'She said that she had left.', { tags: ['discours-passe', 'pqp', 'passe-etre'], why: 'partir takes être, and the participle agrees: partie.', introducedIn: 'u42.l2', source: SRC42 });
I(U42, 'u42.avaientfini', 'Ils ont dit qu\'ils avaient fini.', 'They said that they had finished.', { tags: ['discours-passe', 'pqp'], introducedIn: 'u42.l2', source: SRC42 });
I(U42, 'u42.avaitvu', 'Il a dit qu\'il avait vu Léa.', 'He said that he had seen Léa.', { tags: ['discours-passe', 'pqp'], introducedIn: 'u42.l2', source: SRC42 });
I(U42, 'u42.deja42', 'déjà', 'already', { kind: 'word', tags: ['discours-passe', 'pqp'], introducedIn: 'u42.l2', source: SRC42 });
I(U42, 'u42.avant42', 'avant hier soir', 'before last night', { tags: ['discours-passe'], introducedIn: 'u42.l2', source: SRC42 });
I(U42, 'u42.recit', 'le récit', 'the account', N('m', { pic: '🗣️', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l2', source: SRC42 }));
I(U42, 'u42.fait42', 'le fait', 'the fact', N('m', { pic: '📌', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l2', source: SRC42 }));

I(U42, 'u42.serait', 'Il a dit qu\'il serait en retard.', 'He said that he would be late.', { tags: ['discours-passe', 'conditionnel'], why: 'A future in the quote becomes the conditional.', introducedIn: 'u42.l3', source: SRC42 });
I(U42, 'u42.viendrait', 'Elle a dit qu\'elle viendrait.', 'She said that she would come.', { tags: ['discours-passe', 'conditionnel'], introducedIn: 'u42.l3', source: SRC42 });
I(U42, 'u42.pourrait2', 'Il a dit qu\'il pourrait aider.', 'He said that he could help.', { tags: ['discours-passe', 'conditionnel'], introducedIn: 'u42.l3', source: SRC42 });
I(U42, 'u42.irait', 'Elle a dit qu\'elle irait à Lyon.', 'She said that she would go to Lyon.', { tags: ['discours-passe', 'conditionnel'], introducedIn: 'u42.l3', source: SRC42 });
I(U42, 'u42.ferait', 'Il a dit qu\'il ferait le gâteau.', 'He said that he would make the cake.', { tags: ['discours-passe', 'conditionnel'], introducedIn: 'u42.l3', source: SRC42 });
I(U42, 'u42.lendemain', 'le lendemain', 'the next day', N('m', { pic: '📅', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l3', source: SRC42 }));
I(U42, 'u42.avenir', "l'avenir", 'the future', N('m', { pic: '🔮', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l3', source: SRC42 }));
I(U42, 'u42.promesse', 'la promesse', 'the promise', N('f', { pic: '🤝', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l3', source: SRC42 }));

I(U42, 'u42.ademandesi', 'Il a demandé si je venais.', 'He asked whether I was coming.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l4', source: SRC42 });
I(U42, 'u42.ademandeou', 'Elle a demandé où j\'habitais.', 'She asked where I lived.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l4', source: SRC42 });
I(U42, 'u42.aditde', 'Il m\'a dit de venir.', 'He told me to come.', { tags: ['discours-passe'], why: 'An order stays de + infinitive in the past.', introducedIn: 'u42.l4', source: SRC42 });
I(U42, 'u42.aditdepas', 'Elle m\'a dit de ne pas attendre.', 'She told me not to wait.', { tags: ['discours-passe', 'neg-ne-pas'], introducedIn: 'u42.l4', source: SRC42 });
I(U42, 'u42.ademandequand', 'Il a demandé quand j\'arrivais.', 'He asked when I was arriving.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l4', source: SRC42 });
I(U42, 'u42.journaliste', 'le journaliste', 'the journalist', N('m', { pic: '🎙️', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l4', source: SRC42 }));
I(U42, 'u42.journalistef', 'la journaliste', 'the journalist (woman)', N('f', { pic: '🎙️', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l4', source: SRC42 }));
I(U42, 'u42.source42', 'la source', 'the source', N('f', { pic: '🔗', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l4', source: SRC42 }));

I(U42, 'u42.fatigue', 'Il a dit qu\'il était fatigué.', 'He said that he was tired. (man)', { tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l5', source: SRC42 });
I(U42, 'u42.fatiguee', 'Elle a dit qu\'elle était fatiguée.', 'She said that she was tired.', { tags: ['discours-passe', 'gender-agreement'], why: 'fatiguée agrees with elle.', introducedIn: 'u42.l5', source: SRC42 });
I(U42, 'u42.partis', 'Ils ont dit qu\'ils étaient partis.', 'They said that they had left.', { tags: ['discours-passe', 'pqp', 'passe-etre'], introducedIn: 'u42.l5', source: SRC42 });
I(U42, 'u42.partie2', 'Elle a dit qu\'elle était déjà partie.', 'She said that she had already left.', { tags: ['discours-passe', 'pqp', 'passe-etre'], introducedIn: 'u42.l5', source: SRC42 });
I(U42, 'u42.contents42', 'Ils ont dit qu\'ils étaient contents.', 'They said that they were glad.', { tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l5', source: SRC42 });
I(U42, 'u42.contentes', 'Elles ont dit qu\'elles étaient contentes.', 'They said that they were glad. (women)', { tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l5', source: SRC42 });
I(U42, 'u42.accord42', "l'accord", 'the agreement of the adjective', N('m', { pic: '✅', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l5', source: SRC42 }));
I(U42, 'u42.detail', 'le détail', 'the detail', N('m', { pic: '🔎', tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l5', source: SRC42 }));

I(U42, 'u42.lu', 'J\'ai lu l\'article hier.', 'I read the article yesterday.', { tags: ['discours-passe', 'passe-avoir'], introducedIn: 'u42.l6', source: SRC42 });
I(U42, 'u42.selon42', 'Selon l\'article, le train était parti.', 'According to the article, the train had left.', { tags: ['discours-passe', 'pqp'], introducedIn: 'u42.l6', source: SRC42 });
I(U42, 'u42.promettait', 'Sara a dit qu\'elle viendrait le lendemain.', 'Sara said that she would come the next day.', { tags: ['discours-passe', 'conditionnel'], introducedIn: 'u42.l6', source: SRC42 });
I(U42, 'u42.croyais', 'Je croyais que tu savais.', 'I thought that you knew.', { tags: ['discours-passe', 'imparfait'], introducedIn: 'u42.l6', source: SRC42 });
I(U42, 'u42.nouvelle42', 'La nouvelle était bonne.', 'The news was good.', { tags: ['discours-passe', 'gender-agreement'], introducedIn: 'u42.l6', source: SRC42 });
I(U42, 'u42.suite42', 'La suite était dans le journal.', 'The rest was in the newspaper.', { tags: ['discours-passe'], introducedIn: 'u42.l6', source: SRC42 });

const unit42 = {
  id: 'u42', title: 'Le discours rapporté au passé', emoji: '📰', topic: 'Report what someone said yesterday',
  can: 'Je peux rapporter au passé: le présent devient l\'imparfait, le passé composé le plus-que-parfait, et le futur le conditionnel.',
  classRef: 'B1 · map U42',
  guide: {
    notes: [
      'After il a dit, a present becomes the imparfait: il est fatigué → il a dit qu\'il était fatigué.',
      'A passé composé becomes the plus-que-parfait: il a mangé → il a dit qu\'il avait mangé. être still agrees.',
      'A future becomes the conditional: je viendrai → elle a dit qu\'elle viendrait.',
      'Questions shift too: si je venais, où j\'habitais. Orders stay de + infinitive.'
    ],
    edito: 'Édito B1 — récit (chapter reference only).'
  },
  nodes: [
    {
      id: 'u42.l1', kind: 'lesson', title: 'Hier', topic: 'present becomes imparfait',
      items: ['u42.adis', 'u42.aditvenue', 'u42.ontdit', 'u42.explique2', 'u42.affirme2', 'u42.hier42', 'u42.journal', 'u42.article'],
      sentences: [
        s('Il a dit qu\'il était fatigué.', 'He said that he was tired.', 'u42.adis', ['est', 'a été']),
        s('Elle a dit qu\'elle venait.', 'She said that she was coming.', 'u42.aditvenue', ['vient', 'viendra']),
        s('Ils ont dit que le cours était utile.', 'They said that the class was useful.', 'u42.ontdit', ['est', 'sera']),
        s('Elle a affirmé que c\'était vrai.', 'She stated that it was true.', 'u42.affirme2', ['est', 'sera'])
      ],
      gaps: [
        g('Il a dit qu\'il ___ fatigué.', 'était', ['est', 'sera'], 'He said that he was tired.', 'u42.adis', 'imparfait', 'After a dit, the present becomes the imparfait.'),
        g('Elle a dit qu\'elle ___.', 'venait', ['vient', 'viendra'], 'She said that she was coming.', 'u42.aditvenue', 'imparfait'),
        g('Ils ont dit que le cours ___ utile.', 'était', ['est', 'sera'], 'They said that the class was useful.', 'u42.ontdit', 'imparfait'),
        g('Il a expliqué que le bus ___ en retard.', 'était', ['est', 'sera'], 'He explained that the bus was late.', 'u42.explique2', 'imparfait'),
        g('Elle a affirmé que c\'___ vrai.', 'était', ['est', 'sera'], 'She stated that it was true.', 'u42.affirme2', 'imparfait'),
        g('___, Marc a parlé.', 'Hier', ['Demain', 'Maintenant'], 'Yesterday, Marc spoke.', 'u42.hier42', 'discours-passe'),
        g('Je lis le ___.', 'journal', ['article', 'fait'], 'I am reading the newspaper.', 'u42.journal', 'gender-agreement'),
        g('Je lis l\'___.', 'article', ['journal', 'récit'], 'I am reading the article.', 'u42.article', 'gender-agreement')
      ],
      chooses: [
        ch('He said that he was tired.', 'Il a dit qu\'il était fatigué.', ['Il a dit qu\'il est fatigué.', 'Il a dit qu\'il sera fatigué.'], 'u42.adis', 'imparfait'),
        ch('She said that she was coming.', 'Elle a dit qu\'elle venait.', ['Elle a dit qu\'elle vient.', 'Elle a dit qu\'elle viendra.'], 'u42.aditvenue', 'imparfait')
      ],
      replies: [
        rp('Sara', 'Qu\'est-ce qu\'il a dit ?', 'Il a dit qu\'il était fatigué.', ['Il a dit qu\'il est fatigué.', 'Il a dit qu\'il serait mangé.'], 'u42.adis'),
        rp('Marc', 'Et Léa ?', 'Elle a dit qu\'elle venait.', ['Elle a dit qu\'elle vient.', 'Elle a dit de venait.'], 'u42.aditvenue')
      ],
      sorts: [so('Présent cité ou imparfait ?', ['cité', 'rapporté'], [
        { t: 'je suis fatigué', b: 0 }, { t: 'je viens', b: 0 }, { t: 'c\'est vrai', b: 0 },
        { t: 'il était fatigué', b: 1 }, { t: 'elle venait', b: 1 }, { t: 'c\'était vrai', b: 1 }
      ], ['u42.adis', 'u42.aditvenue', 'u42.affirme2', 'u42.hier42', 'u42.journal', 'u42.article'], 'discours-passe')],
      speak: ['Il a dit qu\'il était fatigué.', 'Elle a dit qu\'elle venait.']
    },
    {
      id: 'u42.l2', kind: 'lesson', title: 'Avait', topic: 'passé composé becomes plus-que-parfait',
      conj: ['parler', 'aller', 'finir'], conjTense: 'pqp',
      items: ['u42.avaitmange', 'u42.etaitpartie', 'u42.avaientfini', 'u42.avaitvu', 'u42.deja42', 'u42.avant42', 'u42.recit', 'u42.fait42'],
      sentences: [
        s('Il a dit qu\'il avait mangé.', 'He said that he had eaten.', 'u42.avaitmange', ['a mangé', 'mangeait']),
        s('Elle a dit qu\'elle était partie.', 'She said that she had left.', 'u42.etaitpartie', ['a parti', 'partait']),
        s('Ils ont dit qu\'ils avaient fini.', 'They said that they had finished.', 'u42.avaientfini', ['ont fini', 'finissaient']),
        s('Il a dit qu\'il avait vu Léa.', 'He said that he had seen Léa.', 'u42.avaitvu', ['a vu', 'voyait'])
      ],
      gaps: [
        g('Il a dit qu\'il ___ mangé.', 'avait', ['a', 'était'], 'He said that he had eaten.', 'u42.avaitmange', 'pqp', 'avoir in the imparfait + the participle.'),
        g('Elle a dit qu\'elle ___ partie.', 'était', ['avait', 'a'], 'She said that she had left.', 'u42.etaitpartie', 'passe-etre'),
        g('Ils ont dit qu\'ils ___ fini.', 'avaient', ['ont', 'étaient'], 'They said that they had finished.', 'u42.avaientfini', 'pqp'),
        g('Il a dit qu\'il ___ vu Léa.', 'avait', ['a', 'était'], 'He said that he had seen Léa.', 'u42.avaitvu', 'pqp'),
        g('Il avait ___ mangé.', 'déjà', ['avant', 'hier'], 'He had already eaten.', 'u42.deja42', 'pqp'),
        g('C\'était ___ hier soir.', 'avant', ['déjà', 'demain'], 'It was before last night.', 'u42.avant42', 'discours-passe'),
        g('Écoute son ___.', 'récit', ['fait', 'article'], 'Listen to his account.', 'u42.recit', 'gender-agreement'),
        g('C\'est un ___.', 'fait', ['récit', 'journal'], 'It is a fact.', 'u42.fait42', 'gender-agreement')
      ],
      chooses: [
        ch('He said that he had eaten.', 'Il a dit qu\'il avait mangé.', ['Il a dit qu\'il a mangé.', 'Il a dit qu\'il était mangé.'], 'u42.avaitmange', 'pqp'),
        ch('She said that she had left.', 'Elle a dit qu\'elle était partie.', ['Elle a dit qu\'elle avait partie.', 'Elle a dit qu\'elle était parti.'], 'u42.etaitpartie', 'passe-etre')
      ],
      replies: [
        rp('Sara', 'Il a mangé ?', 'Il a dit qu\'il avait mangé.', ['Il a dit qu\'il a mangé.', 'Il a dit qu\'il mangeait déjà fini.'], 'u42.avaitmange'),
        rp('Marc', 'Léa est partie ?', 'Elle a dit qu\'elle était partie.', ['Elle a dit qu\'elle a partie.', 'Elle a dit qu\'elle avait parti.'], 'u42.etaitpartie')
      ],
      sorts: [so('avoir ou être ?', ['avoir', 'être'], [
        { t: 'avait mangé', b: 0 }, { t: 'avait vu', b: 0 }, { t: 'avaient fini', b: 0 },
        { t: 'était partie', b: 1 }, { t: 'étaient partis', b: 1 }, { t: 'le fait', b: 0 }
      ], ['u42.avaitmange', 'u42.avaitvu', 'u42.avaientfini', 'u42.etaitpartie', 'u42.recit', 'u42.fait42'], 'pqp')],
      speak: ['Il a dit qu\'il avait mangé.', 'Elle a dit qu\'elle était partie.']
    },
    { id: 'u42.d1', kind: 'drill', title: 'Sprint avait', domain: 'b42pqp' },
    {
      id: 'u42.l3', kind: 'lesson', title: 'Serait', topic: 'future becomes conditional',
      conj: ['être', 'aller', 'venir', 'pouvoir'], conjTense: 'cond',
      items: ['u42.serait', 'u42.viendrait', 'u42.pourrait2', 'u42.irait', 'u42.ferait', 'u42.lendemain', 'u42.avenir', 'u42.promesse'],
      sentences: [
        s('Il a dit qu\'il serait en retard.', 'He said that he would be late.', 'u42.serait', ['sera', 'était']),
        s('Elle a dit qu\'elle viendrait.', 'She said that she would come.', 'u42.viendrait', ['viendra', 'venait']),
        s('Il a dit qu\'il pourrait aider.', 'He said that he could help.', 'u42.pourrait2', ['pourra', 'peut']),
        s('Elle a dit qu\'elle irait à Lyon.', 'She said that she would go to Lyon.', 'u42.irait', ['ira', 'allait'])
      ],
      gaps: [
        g('Il a dit qu\'il ___ en retard.', 'serait', ['sera', 'était'], 'He said that he would be late.', 'u42.serait', 'conditionnel', 'The future becomes the conditional.'),
        g('Elle a dit qu\'elle ___.', 'viendrait', ['viendra', 'venait'], 'She said that she would come.', 'u42.viendrait', 'conditionnel'),
        g('Il a dit qu\'il ___ aider.', 'pourrait', ['pourra', 'peut'], 'He said that he could help.', 'u42.pourrait2', 'conditionnel'),
        g('Elle a dit qu\'elle ___ à Lyon.', 'irait', ['ira', 'allait'], 'She said that she would go to Lyon.', 'u42.irait', 'conditionnel'),
        g('Il a dit qu\'il ___ le gâteau.', 'ferait', ['fera', 'faisait'], 'He said that he would make the cake.', 'u42.ferait', 'conditionnel'),
        g('Elle viendrait le ___.', 'lendemain', ['avenir', 'jour où'], 'She would come the next day.', 'u42.lendemain', 'discours-passe'),
        g('On parle de l\'___.', 'avenir', ['lendemain', 'passé'], 'We are talking about the future.', 'u42.avenir', 'gender-agreement'),
        g('C\'est une ___.', 'promesse', ['avenir', 'fait'], 'It is a promise.', 'u42.promesse', 'gender-agreement')
      ],
      chooses: [
        ch('He said that he would be late.', 'Il a dit qu\'il serait en retard.', ['Il a dit qu\'il sera en retard.', 'Il a dit qu\'il était en retard demain.'], 'u42.serait', 'conditionnel'),
        ch('She said that she would come.', 'Elle a dit qu\'elle viendrait.', ['Elle a dit qu\'elle viendra.', 'Elle a dit qu\'elle venait demain sûr.'], 'u42.viendrait', 'conditionnel')
      ],
      replies: [
        rp('Léa', 'Il sera en retard ?', 'Il a dit qu\'il serait en retard.', ['Il a dit qu\'il sera en retard.', 'Il a dit qu\'il était sera.'], 'u42.serait'),
        rp('Sara', 'Tu iras à Lyon ?', 'Elle a dit qu\'elle irait à Lyon.', ['Elle a dit qu\'elle ira à Lyon.', 'Elle a dit qu\'elle allait ira.'], 'u42.irait')
      ],
      sorts: [so('Futur cité ou conditionnel ?', ['futur', 'conditionnel'], [
        { t: 'je serai', b: 0 }, { t: 'je viendrai', b: 0 }, { t: 'je pourrai', b: 0 },
        { t: 'il serait', b: 1 }, { t: 'elle viendrait', b: 1 }, { t: 'il pourrait', b: 1 }
      ], ['u42.serait', 'u42.viendrait', 'u42.pourrait2', 'u42.irait', 'u42.lendemain', 'u42.promesse'], 'conditionnel')],
      speak: ['Il a dit qu\'il serait en retard.', 'Elle a dit qu\'elle viendrait.']
    },
    {
      id: 'u42.l4', kind: 'lesson', title: 'Demande', topic: 'questions in the past',
      items: ['u42.ademandesi', 'u42.ademandeou', 'u42.aditde', 'u42.aditdepas', 'u42.ademandequand', 'u42.journaliste', 'u42.journalistef', 'u42.source42'],
      sentences: [
        s('Il a demandé si je venais.', 'He asked whether I was coming.', 'u42.ademandesi', ['viens', 'viendrais']),
        s('Elle a demandé où j\'habitais.', 'She asked where I lived.', 'u42.ademandeou', ['habite', 'habiterai']),
        s('Il m\'a dit de venir.', 'He told me to come.', 'u42.aditde', ['que je venais', 'si venir']),
        s('Elle m\'a dit de ne pas attendre.', 'She told me not to wait.', 'u42.aditdepas', ['de pas', 'que j\'attendais pas'])
      ],
      gaps: [
        g('Il a demandé si je ___.', 'venais', ['viens', 'viendrai'], 'He asked whether I was coming.', 'u42.ademandesi', 'imparfait'),
        g('Elle a demandé où j\'___.', 'habitais', ['habite', 'habiterai'], 'She asked where I lived.', 'u42.ademandeou', 'imparfait'),
        g('Il m\'a dit ___ venir.', 'de', ['que', 'si'], 'He told me to come.', 'u42.aditde', 'discours-passe'),
        g('Elle m\'a dit de ___ attendre.', 'ne pas', ['pas ne', 'ne de'], 'She told me not to wait.', 'u42.aditdepas', 'neg-ne-pas'),
        g('Il a demandé quand j\'___.', 'arrivais', ['arrive', 'arriverai'], 'He asked when I was arriving.', 'u42.ademandequand', 'imparfait'),
        g('C\'est un ___.', 'journaliste', ['journaliste e', 'source'], 'He is a journalist.', 'u42.journaliste', 'gender-agreement'),
        g('C\'est une ___.', 'journaliste', ['journaliste s', 'source'], 'She is a journalist.', 'u42.journalistef', 'gender-agreement'),
        g('Vérifie la ___.', 'source', ['article', 'fait'], 'Check the source.', 'u42.source42', 'gender-agreement')
      ],
      chooses: [
        ch('He asked whether I was coming.', 'Il a demandé si je venais.', ['Il a demandé si je viens.', 'Il a demandé que je venais.'], 'u42.ademandesi', 'imparfait'),
        ch('He told me to come.', 'Il m\'a dit de venir.', ['Il m\'a dit que venir.', 'Il m\'a dit de je venais.'], 'u42.aditde', 'discours-passe')
      ],
      replies: [
        rp('Marc', 'Il a demandé quoi ?', 'Il a demandé si je venais.', ['Il a demandé si je viens.', 'Il a demandé de si je venais.'], 'u42.ademandesi'),
        rp('Léa', 'Et l\'ordre ?', 'Il m\'a dit de venir.', ['Il m\'a dit que je venais de venir.', 'Il m\'a dit si venir.'], 'u42.aditde')
      ],
      sorts: [so('Question ou ordre ?', ['question', 'ordre'], [
        { t: 'si je venais', b: 0 }, { t: 'où j\'habitais', b: 0 }, { t: 'quand j\'arrivais', b: 0 },
        { t: 'de venir', b: 1 }, { t: 'de ne pas attendre', b: 1 }, { t: 'la source', b: 0 }
      ], ['u42.ademandesi', 'u42.ademandeou', 'u42.ademandequand', 'u42.aditde', 'u42.aditdepas', 'u42.source42'], 'discours-passe')],
      speak: ['Il a demandé si je venais.', 'Il m\'a dit de venir.']
    },
    {
      id: 'u42.l5', kind: 'lesson', title: 'Accord', topic: 'agreement in the reported clause',
      items: ['u42.fatigue', 'u42.fatiguee', 'u42.partis', 'u42.partie2', 'u42.contents42', 'u42.contentes', 'u42.accord42', 'u42.detail'],
      sentences: [
        s('Il a dit qu\'il était fatigué.', 'He said that he was tired.', 'u42.fatigue', ['fatiguée', 'fatigués']),
        s('Elle a dit qu\'elle était fatiguée.', 'She said that she was tired.', 'u42.fatiguee', ['fatigué', 'fatigués']),
        s('Ils ont dit qu\'ils étaient partis.', 'They said that they had left.', 'u42.partis', ['parti', 'parties']),
        s('Elles ont dit qu\'elles étaient contentes.', 'They said that they were glad.', 'u42.contentes', ['contents', 'content'])
      ],
      gaps: [
        g('Il a dit qu\'il était ___.', 'fatigué', ['fatiguée', 'fatigués'], 'He said that he was tired.', 'u42.fatigue', 'gender-agreement'),
        g('Elle a dit qu\'elle était ___.', 'fatiguée', ['fatigué', 'fatigués'], 'She said that she was tired.', 'u42.fatiguee', 'gender-agreement', 'elle takes fatiguée.'),
        g('Ils ont dit qu\'ils étaient ___.', 'partis', ['parti', 'parties'], 'They said that they had left.', 'u42.partis', 'passe-etre'),
        g('Elle a dit qu\'elle était déjà ___.', 'partie', ['parti', 'partis'], 'She said that she had already left.', 'u42.partie2', 'passe-etre'),
        g('Ils ont dit qu\'ils étaient ___.', 'contents', ['content', 'contentes'], 'They said that they were glad.', 'u42.contents42', 'gender-agreement'),
        g('Elles ont dit qu\'elles étaient ___.', 'contentes', ['contents', 'contente'], 'They said that they were glad.', 'u42.contentes', 'gender-agreement'),
        g('Vérifie l\'___.', 'accord', ['détail', 'fait'], 'Check the agreement.', 'u42.accord42', 'gender-agreement'),
        g('Ajoute un ___.', 'détail', ['accord', 'fait'], 'Add a detail.', 'u42.detail', 'gender-agreement')
      ],
      chooses: [
        ch('She said that she was tired.', 'Elle a dit qu\'elle était fatiguée.', ['Elle a dit qu\'elle était fatigué.', 'Elle a dit qu\'elle était fatigués.'], 'u42.fatiguee', 'gender-agreement'),
        ch('They said that they had left.', 'Ils ont dit qu\'ils étaient partis.', ['Ils ont dit qu\'ils étaient parti.', 'Ils ont dit qu\'ils avaient partis.'], 'u42.partis', 'passe-etre')
      ],
      replies: [
        rp('Sara', 'Léa était fatiguée ?', 'Elle a dit qu\'elle était fatiguée.', ['Elle a dit qu\'elle était fatigué.', 'Il a dit qu\'elle était fatigué.'], 'u42.fatiguee'),
        rp('Marc', 'Ils sont partis ?', 'Ils ont dit qu\'ils étaient partis.', ['Ils ont dit qu\'ils étaient parti.', 'Ils ont dit qu\'ils avaient partis.'], 'u42.partis')
      ],
      sorts: [so('Masculin ou féminin ?', ['masculin', 'féminin'], [
        { t: 'il était fatigué', b: 0 }, { t: 'ils étaient partis', b: 0 }, { t: 'ils étaient contents', b: 0 },
        { t: 'elle était fatiguée', b: 1 }, { t: 'elle était partie', b: 1 }, { t: 'elles étaient contentes', b: 1 }
      ], ['u42.fatigue', 'u42.partis', 'u42.contents42', 'u42.fatiguee', 'u42.partie2', 'u42.contentes'], 'gender-agreement')],
      speak: ['Elle a dit qu\'elle était fatiguée.', 'Ils ont dit qu\'ils étaient partis.']
    },
    {
      id: 'u42.l6', kind: 'story', title: 'Journal', topic: 'Report yesterday\'s news',
      items: ['u42.lu', 'u42.selon42', 'u42.promettait', 'u42.croyais', 'u42.nouvelle42', 'u42.suite42'],
      sentences: [
        s('J\'ai lu l\'article hier.', 'I read the article yesterday.', 'u42.lu', ['lisais', 'lirai']),
        s('Selon l\'article, le train était parti.', 'According to the article, the train had left.', 'u42.selon42', ['est parti', 'partait']),
        s('Sara a dit qu\'elle viendrait le lendemain.', 'Sara said that she would come the next day.', 'u42.promettait', ['viendra', 'venait']),
        s('Je croyais que tu savais.', 'I thought that you knew.', 'u42.croyais', ['sais', 'sauras'])
      ],
      gaps: [
        g('J\'ai ___ l\'article hier.', 'lu', ['lire', 'lis'], 'I read the article yesterday.', 'u42.lu', 'passe-avoir'),
        g('Selon l\'article, le train ___ parti.', 'était', ['a', 'avait'], 'According to the article, the train had left.', 'u42.selon42', 'pqp'),
        g('Sara a dit qu\'elle ___ le lendemain.', 'viendrait', ['viendra', 'venait'], 'Sara said that she would come the next day.', 'u42.promettait', 'conditionnel'),
        g('Je croyais que tu ___.', 'savais', ['sais', 'sauras'], 'I thought that you knew.', 'u42.croyais', 'imparfait'),
        g('La nouvelle ___ bonne.', 'était', ['est', 'sera'], 'The news was good.', 'u42.nouvelle42', 'imparfait'),
        g('La ___ était dans le journal.', 'suite', ['source', 'promesse'], 'The rest was in the newspaper.', 'u42.suite42', 'discours-passe')
      ],
      replies: [
        rp('Léa', 'Tu as lu quoi ?', 'J\'ai lu l\'article hier.', ['Je lis l\'article demain.', 'J\'ai lu que l\'article viendra.'], 'u42.lu'),
        rp('Marc', 'Sara vient quand ?', 'Elle a dit qu\'elle viendrait le lendemain.', ['Elle a dit qu\'elle viendra le lendemain.', 'Elle a dit qu\'elle venait le futur.'], 'u42.promettait')
      ],
      story: {
        title: 'L\'article d\'hier',
        lines: [
          { s: 'Ali', fr: 'J\'ai lu l\'article hier.', en: 'I read the article yesterday.' },
          { s: 'Ali', fr: 'Selon l\'article, le train était parti.', en: 'According to the article, the train had left.' },
          { s: 'Sara', fr: 'J\'ai dit que je viendrais le lendemain.', en: 'I said that I would come the next day.' },
          { s: 'Marc', fr: 'Je croyais que tu savais.', en: 'I thought that you knew.' },
          { s: 'Léa', fr: 'La nouvelle était bonne.', en: 'The news was good.' },
          { s: 'Ali', fr: 'La suite était dans le journal.', en: 'The rest was in the newspaper.' }
        ],
        qs: [
          { q: 'Le train était encore là ?', ans: 'Non, il était parti.', opts: ['Oui.', 'Il arrive demain.'], lines: [1] },
          { q: 'Sara a promis de venir quand ?', ans: 'Le lendemain.', opts: ['Hier soir.', 'Elle ne vient pas.'], lines: [2] },
          { q: 'La nouvelle était comment ?', ans: 'Bonne.', opts: ['Mauvaise.', 'Fausse.'], lines: [4] }
        ]
      },
      speak: ['Selon l\'article, le train était parti.', 'Sara a dit qu\'elle viendrait le lendemain.']
    },
    { id: 'u42.d2', kind: 'drill', title: 'Sprint serait', domain: 'b42cond' },
    { id: 'u42.cp', kind: 'checkpoint', title: 'Boss hier' }
  ]
};

/* ============ UNIT 43 — Cause, conséquence, but ============ */
const U43 = 'u43';
const SRC43 = 'original B1; logical links after public grammar notes, no text copied';

I(U43, 'u43.parce', 'Je reste à la maison parce que je suis malade.', 'I stay home because I am ill.', { tags: ['liens-logiques', 'connecteurs'], why: 'parce que gives the cause, then the indicative.', introducedIn: 'u43.l1', source: SRC43 });
I(U43, 'u43.car', 'Je pars plus tôt, car il est tard.', 'I leave earlier, since it is late.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l1', source: SRC43 });
I(U43, 'u43.puisque', 'Puisque tu es là, on peut commencer.', 'Since you are here, we can start.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l1', source: SRC43 });
I(U43, 'u43.comme', 'Comme il pleut, je prends le bus.', 'As it is raining, I take the bus.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l1', source: SRC43 });
I(U43, 'u43.cause', 'la cause', 'the cause', N('f', { pic: '🔍', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l1', source: SRC43 }));
I(U43, 'u43.motif', 'le motif', 'the motive', N('m', { pic: '🎯', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l1', source: SRC43 }));
I(U43, 'u43.origine', "l'origine", 'the origin', N('f', { pic: '🌱', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l1', source: SRC43 }));
I(U43, 'u43.raison43', 'la raison du choix', 'the reason for the choice', N('f', { pic: '❓', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l1', source: SRC43 }));

I(U43, 'u43.grace', 'J\'ai réussi grâce à Léa.', 'I succeeded thanks to Léa.', { tags: ['liens-logiques'], why: 'grâce à names a positive cause.', introducedIn: 'u43.l2', source: SRC43 });
I(U43, 'u43.gracecours', 'Grâce à ce livre, je parle mieux.', 'Thanks to this book, I speak better.', { tags: ['liens-logiques'], introducedIn: 'u43.l2', source: SRC43 });
I(U43, 'u43.acause', 'Je suis en retard à cause du bus.', 'I am late because of the bus.', { tags: ['liens-logiques'], why: 'à cause de names a negative cause. de + le = du.', introducedIn: 'u43.l2', source: SRC43 });
I(U43, 'u43.acausepluie', 'À cause de la pluie, on reste ici.', 'Because of the rain, we stay here.', { tags: ['liens-logiques'], introducedIn: 'u43.l2', source: SRC43 });
I(U43, 'u43.pluie', 'la pluie', 'the rain', N('f', { pic: '🌧️', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l2', source: SRC43 }));
I(U43, 'u43.merite', 'le mérite', 'the credit', N('m', { pic: '🏅', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l2', source: SRC43 }));
I(U43, 'u43.faute', 'la faute', 'the fault', N('f', { pic: '⚠️', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l2', source: SRC43 }));
I(U43, 'u43.soutien', 'le soutien', 'the support', N('m', { pic: '🤝', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l2', source: SRC43 }));

I(U43, 'u43.donc', 'Le bus est en retard, donc je marche.', 'The bus is late, so I walk.', { tags: ['liens-logiques', 'connecteurs'], why: 'donc gives the result.', introducedIn: 'u43.l3', source: SRC43 });
I(U43, 'u43.alors', 'Je suis malade, alors je reste.', 'I am ill, so I stay.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l3', source: SRC43 });
I(U43, 'u43.pourquoi43', 'C\'est pourquoi je reste à la maison.', 'That is why I stay home.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l3', source: SRC43 });
I(U43, 'u43.consequent', 'Par conséquent, j\'arrive en retard.', 'As a result, I arrive late.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l3', source: SRC43 });
I(U43, 'u43.ainsi', 'Ainsi, on arrive à l\'heure.', 'So we arrive on time.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l3', source: SRC43 });
I(U43, 'u43.resultat', 'le résultat', 'the result', N('m', { pic: '📊', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l3', source: SRC43 }));
I(U43, 'u43.effet', "l'effet", 'the effect', N('m', { pic: '✨', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l3', source: SRC43 }));
I(U43, 'u43.consequence', 'la conséquence', 'the consequence', N('f', { pic: '➡️', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l3', source: SRC43 }));

I(U43, 'u43.pour', 'Je travaille pour réussir.', 'I work in order to succeed.', { tags: ['liens-logiques'], why: 'pour + infinitive gives the purpose.', introducedIn: 'u43.l4', source: SRC43 });
I(U43, 'u43.afin', 'J\'étudie afin de réussir.', 'I study in order to succeed.', { tags: ['liens-logiques'], introducedIn: 'u43.l4', source: SRC43 });
I(U43, 'u43.pournepas', 'Je pars tôt pour ne pas être en retard.', 'I leave early so as not to be late.', { tags: ['liens-logiques', 'neg-ne-pas'], introducedIn: 'u43.l4', source: SRC43 });
I(U43, 'u43.afinpas', 'Je note tout afin de ne pas oublier.', 'I write everything down so as not to forget.', { tags: ['liens-logiques', 'neg-ne-pas'], introducedIn: 'u43.l4', source: SRC43 });
I(U43, 'u43.but', 'le but', 'the goal', N('m', { pic: '🎯', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l4', source: SRC43 }));
I(U43, 'u43.objectif', "l'objectif", 'the objective', N('m', { pic: '🏁', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l4', source: SRC43 }));
I(U43, 'u43.projet43', 'le projet de voyage', 'the travel plan', N('m', { pic: '🗺️', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l4', source: SRC43 }));
I(U43, 'u43.reussite', 'la réussite', 'success', N('f', { pic: '🏆', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l4', source: SRC43 }));

I(U43, 'u43.pourque', 'Je parle lentement pour que tu comprennes.', 'I speak slowly so that you understand.', { tags: ['liens-logiques', 'subjonctif'], why: 'pour que takes the subjunctive: tu comprennes.', introducedIn: 'u43.l5', source: SRC43 });
I(U43, 'u43.afinque', 'J\'écris afin que tu saches.', 'I write so that you know.', { tags: ['liens-logiques', 'subjonctif'], introducedIn: 'u43.l5', source: SRC43 });
I(U43, 'u43.pourquil', 'Je répète pour qu\'il comprenne.', 'I repeat so that he understands.', { tags: ['liens-logiques', 'subjonctif'], introducedIn: 'u43.l5', source: SRC43 });
I(U43, 'u43.pournous', 'On attend pour que nous partions ensemble.', 'We wait so that we leave together.', { tags: ['liens-logiques', 'subjonctif'], introducedIn: 'u43.l5', source: SRC43 });
I(U43, 'u43.poursoit', 'Je prépare le sac pour que tu sois prêt.', 'I pack the bag so that you are ready.', { tags: ['liens-logiques', 'subjonctif'], introducedIn: 'u43.l5', source: SRC43 });
I(U43, 'u43.afinpuisse', 'J\'ouvre la porte afin qu\'elle puisse entrer.', 'I open the door so that she can come in.', { tags: ['liens-logiques', 'subjonctif'], introducedIn: 'u43.l5', source: SRC43 });
I(U43, 'u43.consigne', 'la consigne', 'the instruction', N('f', { pic: '📋', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l5', source: SRC43 }));
I(U43, 'u43.ensemble', 'ensemble', 'together', { kind: 'word', tags: ['liens-logiques'], introducedIn: 'u43.l5', source: SRC43 });

I(U43, 'u43.choisi', 'J\'ai choisi cette formation pour parler.', 'I chose this training in order to speak.', { tags: ['liens-logiques', 'passe-avoir'], introducedIn: 'u43.l6', source: SRC43 });
I(U43, 'u43.formation', 'la formation', 'the training', N('f', { pic: '🎓', tags: ['liens-logiques', 'gender-agreement'], introducedIn: 'u43.l6', source: SRC43 }));
I(U43, 'u43.inscrit', 'Je me suis inscrit pour progresser.', 'I signed up in order to improve.', { tags: ['liens-logiques', 'passe-etre'], introducedIn: 'u43.l6', source: SRC43 });
I(U43, 'u43.inscrite', 'Léa s\'est inscrite afin de voyager.', 'Léa signed up in order to travel.', { tags: ['liens-logiques', 'passe-etre', 'gender-agreement'], introducedIn: 'u43.l6', source: SRC43 });
I(U43, 'u43.butfinal', 'Mon but, c\'est de parler avec des amis.', 'My goal is to speak with friends.', { tags: ['liens-logiques'], introducedIn: 'u43.l6', source: SRC43 });
I(U43, 'u43.continue', 'C\'est pourquoi je continue.', 'That is why I carry on.', { tags: ['liens-logiques', 'connecteurs'], introducedIn: 'u43.l6', source: SRC43 });

const unit43 = {
  id: 'u43', title: 'Cause, conséquence, but', emoji: '🎯', topic: 'Cause, result, and purpose',
  can: 'Je peux expliquer une cause, un résultat et un but, avec pour que et le subjonctif.',
  classRef: 'B1 · map U43',
  guide: {
    notes: [
      'Cause: parce que, car, puisque, comme. grâce à is positive. à cause de is negative.',
      'Result: donc, alors, c\'est pourquoi, par conséquent, ainsi.',
      'Purpose with the same subject: pour or afin de + infinitive. Negative: pour ne pas.',
      'Purpose with a different subject: pour que or afin que + subjunctive.'
    ],
    edito: 'Édito B1 — liens (chapter reference only).'
  },
  nodes: [
    {
      id: 'u43.l1', kind: 'lesson', title: 'Cause', topic: 'because',
      items: ['u43.parce', 'u43.car', 'u43.puisque', 'u43.comme', 'u43.cause', 'u43.motif', 'u43.origine', 'u43.raison43'],
      sentences: [
        s('Je reste à la maison parce que je suis malade.', 'I stay home because I am ill.', 'u43.parce', ['donc', 'mais']),
        s('Je pars plus tôt, car il est tard.', 'I leave earlier, since it is late.', 'u43.car', ['donc', 'mais']),
        s('Puisque tu es là, on peut commencer.', 'Since you are here, we can start.', 'u43.puisque', ['donc', 'mais']),
        s('Comme il pleut, je prends le bus.', 'As it is raining, I take the bus.', 'u43.comme', ['donc', 'mais'])
      ],
      gaps: [
        g('Je reste à la maison ___ je suis malade.', 'parce que', ['donc', 'mais'], 'I stay home because I am ill.', 'u43.parce', 'liens-logiques', 'The cause comes after parce que.'),
        g('Je pars plus tôt, ___ il est tard.', 'car', ['donc', 'où'], 'I leave earlier, since it is late.', 'u43.car', 'connecteurs'),
        g('___ tu es là, on peut commencer.', 'Puisque', ['Donc', 'Mais'], 'Since you are here, we can start.', 'u43.puisque', 'connecteurs'),
        g('___ il pleut, je prends le bus.', 'Comme', ['Donc', 'Mais'], 'As it is raining, I take the bus.', 'u43.comme', 'connecteurs'),
        g('Cherche la ___.', 'cause', ['motif', 'but'], 'Look for the cause.', 'u43.cause', 'gender-agreement'),
        g('Quel est le ___ ?', 'motif', ['cause', 'but'], 'What is the motive?', 'u43.motif', 'gender-agreement'),
        g('On cherche l\'___.', 'origine', ['effet', 'but'], 'We are looking for the origin.', 'u43.origine', 'gender-agreement'),
        g('Voici la ___ du choix.', 'raison', ['motif', 'but'], 'Here is the reason for the choice.', 'u43.raison43', 'gender-agreement')
      ],
      chooses: [
        ch('I stay home because I am ill.', 'Je reste à la maison parce que je suis malade.', ['Je reste à la maison donc je suis malade.', 'Je reste à la maison, car que je suis malade.'], 'u43.parce', 'liens-logiques'),
        ch('As it is raining, I take the bus.', 'Comme il pleut, je prends le bus.', ['Donc il pleut, je prends le bus.', 'Mais il pleut, je prends le bus pour la cause.'], 'u43.comme', 'connecteurs')
      ],
      replies: [
        rp('Sara', 'Pourquoi tu restes ?', 'Parce que je suis malade.', ['Donc je suis malade, et c\'est la question.', 'Mais je suis malade, sans cause.'], 'u43.parce'),
        rp('Marc', 'Pourquoi le bus ?', 'Comme il pleut, je prends le bus.', ['Donc il pleut, je prends le bus.', 'Pour il pleut, je prends le bus.'], 'u43.comme')
      ],
      sorts: [so('Cause ou nom ?', ['cause', 'nom'], [
        { t: 'parce que', b: 0 }, { t: 'car', b: 0 }, { t: 'puisque', b: 0 },
        { t: 'la cause', b: 1 }, { t: 'le motif', b: 1 }, { t: 'l\'origine', b: 1 }
      ], ['u43.parce', 'u43.car', 'u43.puisque', 'u43.cause', 'u43.motif', 'u43.origine'], 'liens-logiques')],
      speak: ['Je reste à la maison parce que je suis malade.', 'Comme il pleut, je prends le bus.']
    },
    {
      id: 'u43.l2', kind: 'lesson', title: 'Grâce', topic: 'thanks to, because of',
      items: ['u43.grace', 'u43.gracecours', 'u43.acause', 'u43.acausepluie', 'u43.pluie', 'u43.merite', 'u43.faute', 'u43.soutien'],
      sentences: [
        s('J\'ai réussi grâce à Léa.', 'I succeeded thanks to Léa.', 'u43.grace', ['à cause', 'pour']),
        s('Grâce à ce livre, je parle mieux.', 'Thanks to this book, I speak better.', 'u43.gracecours', ['à cause', 'donc']),
        s('Je suis en retard à cause du bus.', 'I am late because of the bus.', 'u43.acause', ['grâce au', 'pour le']),
        s('À cause de la pluie, on reste ici.', 'Because of the rain, we stay here.', 'u43.acausepluie', ['grâce à', 'pour'])
      ],
      gaps: [
        g('J\'ai réussi ___ Léa.', 'grâce à', ['à cause de', 'pour'], 'I succeeded thanks to Léa.', 'u43.grace', 'liens-logiques', 'A happy cause takes grâce à.'),
        g('___ ce livre, je parle mieux.', 'Grâce à', ['À cause de', 'Pour'], 'Thanks to this book, I speak better.', 'u43.gracecours', 'liens-logiques'),
        g('Je suis en retard ___ bus.', 'à cause du', ['grâce au', 'pour le'], 'I am late because of the bus.', 'u43.acause', 'liens-logiques'),
        g('___ la pluie, on reste ici.', 'À cause de', ['Grâce à', 'Pour'], 'Because of the rain, we stay here.', 'u43.acausepluie', 'liens-logiques'),
        g('Il y a de la ___.', 'pluie', ['faute', 'mérite'], 'There is rain.', 'u43.pluie', 'gender-agreement'),
        g('Le ___ est à Léa.', 'mérite', ['faute', 'pluie'], 'The credit goes to Léa.', 'u43.merite', 'gender-agreement'),
        g('Ce n\'est pas ma ___.', 'faute', ['mérite', 'pluie'], 'It is not my fault.', 'u43.faute', 'gender-agreement'),
        g('Merci pour ton ___.', 'soutien', ['faute', 'pluie'], 'Thanks for your support.', 'u43.soutien', 'gender-agreement')
      ],
      chooses: [
        ch('I succeeded thanks to Léa.', 'J\'ai réussi grâce à Léa.', ['J\'ai réussi à cause de Léa.', 'J\'ai réussi pour Léa de la cause.'], 'u43.grace', 'liens-logiques'),
        ch('I am late because of the bus.', 'Je suis en retard à cause du bus.', ['Je suis en retard grâce au bus.', 'Je suis en retard à cause de le bus.'], 'u43.acause', 'liens-logiques')
      ],
      replies: [
        rp('Léa', 'Tu as réussi comment ?', 'Grâce à toi.', ['À cause de toi, et c\'était bien.', 'Pour toi de la réussite.'], 'u43.grace'),
        rp('Marc', 'Pourquoi tu es en retard ?', 'À cause du bus.', ['Grâce au bus.', 'À cause de le bus.'], 'u43.acause')
      ],
      sorts: [so('Positif ou négatif ?', ['positif', 'négatif'], [
        { t: 'grâce à Léa', b: 0 }, { t: 'grâce à ce livre', b: 0 }, { t: 'le mérite', b: 0 },
        { t: 'à cause du bus', b: 1 }, { t: 'à cause de la pluie', b: 1 }, { t: 'la faute', b: 1 }
      ], ['u43.grace', 'u43.gracecours', 'u43.merite', 'u43.acause', 'u43.acausepluie', 'u43.faute'], 'liens-logiques')],
      speak: ['J\'ai réussi grâce à Léa.', 'Je suis en retard à cause du bus.']
    },
    { id: 'u43.d1', kind: 'drill', title: 'Sprint cause', domain: 'b43cause' },
    {
      id: 'u43.l3', kind: 'lesson', title: 'Donc', topic: 'so, therefore',
      items: ['u43.donc', 'u43.alors', 'u43.pourquoi43', 'u43.consequent', 'u43.ainsi', 'u43.resultat', 'u43.effet', 'u43.consequence'],
      sentences: [
        s('Le bus est en retard, donc je marche.', 'The bus is late, so I walk.', 'u43.donc', ['parce que', 'mais']),
        s('Je suis malade, alors je reste.', 'I am ill, so I stay.', 'u43.alors', ['parce que', 'mais']),
        s('C\'est pourquoi je reste à la maison.', 'That is why I stay home.', 'u43.pourquoi43', ['parce que', 'mais']),
        s('Par conséquent, j\'arrive en retard.', 'As a result, I arrive late.', 'u43.consequent', ['parce que', 'malgré'])
      ],
      gaps: [
        g('Le bus est en retard, ___ je marche.', 'donc', ['parce que', 'mais'], 'The bus is late, so I walk.', 'u43.donc', 'liens-logiques', 'donc introduces the result.'),
        g('Je suis malade, ___ je reste.', 'alors', ['parce que', 'car'], 'I am ill, so I stay.', 'u43.alors', 'connecteurs'),
        g('___ je reste à la maison.', 'C\'est pourquoi', ['Parce que', 'Malgré'], 'That is why I stay home.', 'u43.pourquoi43', 'connecteurs'),
        g('___, j\'arrive en retard.', 'Par conséquent', ['Parce que', 'Malgré'], 'As a result, I arrive late.', 'u43.consequent', 'connecteurs'),
        g('___, on arrive à l\'heure.', 'Ainsi', ['Parce que', 'Malgré'], 'So we arrive on time.', 'u43.ainsi', 'connecteurs'),
        g('Voici le ___.', 'résultat', ['cause', 'but'], 'Here is the result.', 'u43.resultat', 'gender-agreement'),
        g('Quel est l\'___ ?', 'effet', ['cause', 'but'], 'What is the effect?', 'u43.effet', 'gender-agreement'),
        g('Voici la ___.', 'conséquence', ['cause', 'but'], 'Here is the consequence.', 'u43.consequence', 'gender-agreement')
      ],
      chooses: [
        ch('The bus is late, so I walk.', 'Le bus est en retard, donc je marche.', ['Le bus est en retard, parce que je marche.', 'Le bus est en retard, mais je marche pour la pluie.'], 'u43.donc', 'liens-logiques'),
        ch('That is why I stay home.', 'C\'est pourquoi je reste à la maison.', ['Parce que je reste à la maison, c\'est le résultat.', 'Malgré je reste à la maison.'], 'u43.pourquoi43', 'connecteurs')
      ],
      replies: [
        rp('Sara', 'Le bus est en retard. Tu fais quoi ?', 'Donc je marche.', ['Parce que je marche.', 'Malgré je marche.'], 'u43.donc'),
        rp('Marc', 'Tu es malade ?', 'Oui, alors je reste.', ['Oui, parce que je reste.', 'Oui, malgré je reste.'], 'u43.alors')
      ],
      sorts: [so('Résultat ou nom ?', ['résultat', 'nom'], [
        { t: 'donc', b: 0 }, { t: 'alors', b: 0 }, { t: 'c\'est pourquoi', b: 0 },
        { t: 'le résultat', b: 1 }, { t: 'l\'effet', b: 1 }, { t: 'la conséquence', b: 1 }
      ], ['u43.donc', 'u43.alors', 'u43.pourquoi43', 'u43.resultat', 'u43.effet', 'u43.consequence'], 'liens-logiques')],
      speak: ['Le bus est en retard, donc je marche.', 'C\'est pourquoi je reste à la maison.']
    },
    {
      id: 'u43.l4', kind: 'lesson', title: 'But', topic: 'in order to',
      items: ['u43.pour', 'u43.afin', 'u43.pournepas', 'u43.afinpas', 'u43.but', 'u43.objectif', 'u43.projet43', 'u43.reussite'],
      sentences: [
        s('Je travaille pour réussir.', 'I work in order to succeed.', 'u43.pour', ['parce que', 'donc']),
        s('J\'étudie afin de réussir.', 'I study in order to succeed.', 'u43.afin', ['parce que', 'donc']),
        s('Je pars tôt pour ne pas être en retard.', 'I leave early so as not to be late.', 'u43.pournepas', ['pour pas', 'parce que']),
        s('Je note tout afin de ne pas oublier.', 'I write everything down so as not to forget.', 'u43.afinpas', ['afin pas', 'donc'])
      ],
      gaps: [
        g('Je travaille ___ réussir.', 'pour', ['parce que', 'donc'], 'I work in order to succeed.', 'u43.pour', 'liens-logiques', 'Same subject: pour + infinitive.'),
        g('J\'étudie ___ réussir.', 'afin de', ['afin que', 'parce que'], 'I study in order to succeed.', 'u43.afin', 'liens-logiques'),
        g('Je pars tôt pour ___ être en retard.', 'ne pas', ['pas ne', 'ne de'], 'I leave early so as not to be late.', 'u43.pournepas', 'neg-ne-pas'),
        g('Je note tout afin de ___ oublier.', 'ne pas', ['pas', 'ne'], 'I write everything down so as not to forget.', 'u43.afinpas', 'neg-ne-pas'),
        g('Quel est ton ___ ?', 'but', ['cause', 'effet'], 'What is your goal?', 'u43.but', 'gender-agreement'),
        g('Voici mon ___.', 'objectif', ['but e', 'cause'], 'Here is my objective.', 'u43.objectif', 'gender-agreement'),
        g('J\'ai un ___ de voyage.', 'projet', ['but', 'cause'], 'I have a travel plan.', 'u43.projet43', 'gender-agreement'),
        g('Bravo pour ta ___.', 'réussite', ['but', 'cause'], 'Well done on your success.', 'u43.reussite', 'gender-agreement')
      ],
      chooses: [
        ch('I work in order to succeed.', 'Je travaille pour réussir.', ['Je travaille pour que réussir.', 'Je travaille parce que réussir.'], 'u43.pour', 'liens-logiques'),
        ch('I leave early so as not to be late.', 'Je pars tôt pour ne pas être en retard.', ['Je pars tôt pour pas être en retard.', 'Je pars tôt pour ne être pas en retard.'], 'u43.pournepas', 'neg-ne-pas')
      ],
      replies: [
        rp('Sara', 'Pourquoi tu travailles ?', 'Pour réussir.', ['Parce que réussir.', 'Donc réussir, sans but.'], 'u43.pour'),
        rp('Marc', 'Pourquoi tu pars tôt ?', 'Pour ne pas être en retard.', ['Pour pas être en retard.', 'Afin que ne pas être en retard.'], 'u43.pournepas')
      ],
      sorts: [so('But ou nom ?', ['but', 'nom'], [
        { t: 'pour réussir', b: 0 }, { t: 'afin de réussir', b: 0 }, { t: 'pour ne pas être en retard', b: 0 },
        { t: 'le but', b: 1 }, { t: 'l\'objectif', b: 1 }, { t: 'la réussite', b: 1 }
      ], ['u43.pour', 'u43.afin', 'u43.pournepas', 'u43.but', 'u43.objectif', 'u43.reussite'], 'liens-logiques')],
      speak: ['Je travaille pour réussir.', 'Je pars tôt pour ne pas être en retard.']
    },
    {
      id: 'u43.l5', kind: 'lesson', title: 'Pour que', topic: 'so that + subjunctive',
      items: ['u43.pourque', 'u43.afinque', 'u43.pourquil', 'u43.pournous', 'u43.poursoit', 'u43.afinpuisse', 'u43.consigne', 'u43.ensemble'],
      sentences: [
        s('Je parle lentement pour que tu comprennes.', 'I speak slowly so that you understand.', 'u43.pourque', ['comprends', 'comprendre']),
        s('J\'écris afin que tu saches.', 'I write so that you know.', 'u43.afinque', ['sais', 'savoir']),
        s('Je répète pour qu\'il comprenne.', 'I repeat so that he understands.', 'u43.pourquil', ['comprend', 'comprendre']),
        s('J\'ouvre la porte afin qu\'elle puisse entrer.', 'I open the door so that she can come in.', 'u43.afinpuisse', ['peut', 'pouvoir'])
      ],
      gaps: [
        g('Je parle lentement pour que tu ___.', 'comprennes', ['comprends', 'comprendre'], 'I speak slowly so that you understand.', 'u43.pourque', 'subjonctif', 'A different subject takes pour que + subjunctive.'),
        g('J\'écris afin que tu ___.', 'saches', ['sais', 'savoir'], 'I write so that you know.', 'u43.afinque', 'subjonctif'),
        g('Je répète pour qu\'il ___.', 'comprenne', ['comprend', 'comprendre'], 'I repeat so that he understands.', 'u43.pourquil', 'subjonctif'),
        g('On attend pour que nous ___ ensemble.', 'partions', ['partons', 'partir'], 'We wait so that we leave together.', 'u43.pournous', 'subjonctif'),
        g('Je prépare le sac pour que tu ___ prêt.', 'sois', ['es', 'seras'], 'I pack the bag so that you are ready.', 'u43.poursoit', 'subjonctif'),
        g('J\'ouvre la porte afin qu\'elle ___ entrer.', 'puisse', ['peut', 'pouvoir'], 'I open the door so that she can come in.', 'u43.afinpuisse', 'subjonctif'),
        g('Lis la ___.', 'consigne', ['cause', 'but'], 'Read the instruction.', 'u43.consigne', 'gender-agreement'),
        g('On part ___.', 'ensemble', ['seul', 'tard'], 'We leave together.', 'u43.ensemble', 'liens-logiques')
      ],
      chooses: [
        ch('I speak slowly so that you understand.', 'Je parle lentement pour que tu comprennes.', ['Je parle lentement pour que tu comprends.', 'Je parle lentement pour tu comprendre.'], 'u43.pourque', 'subjonctif'),
        ch('I write so that you know.', 'J\'écris afin que tu saches.', ['J\'écris afin de tu saches.', 'J\'écris afin que tu sais.'], 'u43.afinque', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Pourquoi tu parles lentement ?', 'Pour que tu comprennes.', ['Pour que tu comprends.', 'Pour tu comprendre.'], 'u43.pourque'),
        rp('Marc', 'Pourquoi tu ouvres la porte ?', 'Afin qu\'elle puisse entrer.', ['Afin qu\'elle peut entrer.', 'Afin de elle entrer.'], 'u43.afinpuisse')
      ],
      sorts: [so('Infinitif ou subjonctif ?', ['infinitif', 'subjonctif'], [
        { t: 'pour réussir', b: 0 }, { t: 'afin de réussir', b: 0 }, { t: 'pour que tu comprennes', b: 1 },
        { t: 'afin que tu saches', b: 1 }, { t: 'pour qu\'il comprenne', b: 1 }, { t: 'la consigne', b: 0 }
      ], ['u43.pour', 'u43.afin', 'u43.pourque', 'u43.afinque', 'u43.pourquil', 'u43.consigne'], 'subjonctif')],
      speak: ['Je parle lentement pour que tu comprennes.', 'J\'écris afin que tu saches.']
    },
    {
      id: 'u43.l6', kind: 'story', title: 'Choix', topic: 'Why I chose this training',
      items: ['u43.choisi', 'u43.formation', 'u43.inscrit', 'u43.inscrite', 'u43.butfinal', 'u43.continue'],
      sentences: [
        s('J\'ai choisi cette formation pour parler.', 'I chose this training in order to speak.', 'u43.choisi', ['parce que parler', 'donc parler']),
        s('Je me suis inscrit pour progresser.', 'I signed up in order to improve.', 'u43.inscrit', ['inscrite', 'inscrire']),
        s('Léa s\'est inscrite afin de voyager.', 'Léa signed up in order to travel.', 'u43.inscrite', ['inscrit', 'inscrire']),
        s('C\'est pourquoi je continue.', 'That is why I carry on.', 'u43.continue', ['parce que', 'malgré'])
      ],
      gaps: [
        g('J\'ai choisi cette ___ pour parler.', 'formation', ['cause', 'but'], 'I chose this training in order to speak.', 'u43.formation', 'gender-agreement'),
        g('J\'ai ___ cette formation pour parler.', 'choisi', ['choisir', 'choisie'], 'I chose this training in order to speak.', 'u43.choisi', 'passe-avoir'),
        g('Je me suis ___ pour progresser.', 'inscrit', ['inscrite', 'inscrire'], 'I signed up in order to improve.', 'u43.inscrit', 'passe-etre'),
        g('Léa s\'est ___ afin de voyager.', 'inscrite', ['inscrit', 'inscrire'], 'Léa signed up in order to travel.', 'u43.inscrite', 'gender-agreement'),
        g('Mon ___, c\'est de parler avec des amis.', 'but', ['cause', 'effet'], 'My goal is to speak with friends.', 'u43.butfinal', 'liens-logiques'),
        g('C\'est ___ je continue.', 'pourquoi', ['parce', 'malgré'], 'That is why I carry on.', 'u43.continue', 'connecteurs')
      ],
      replies: [
        rp('Sara', 'Pourquoi cette formation ?', 'Je l\'ai choisie pour parler.', ['Je l\'ai choisie parce que parler.', 'Je l\'ai choisie donc parler.'], 'u43.choisi'),
        rp('Marc', 'Et Léa ?', 'Elle s\'est inscrite afin de voyager.', ['Elle s\'est inscrit afin de voyager.', 'Elle a inscrit afin de voyager.'], 'u43.inscrite')
      ],
      story: {
        title: 'Pourquoi cette formation',
        lines: [
          { s: 'Sara', fr: 'Pourquoi cette formation ?', en: 'Why this training?' },
          { s: 'Ali', fr: 'Je l\'ai choisie pour parler.', en: 'I chose it in order to speak.' },
          { s: 'Ali', fr: 'Je me suis inscrit pour progresser.', en: 'I signed up in order to improve.' },
          { s: 'Léa', fr: 'Moi, je me suis inscrite afin de voyager.', en: 'I signed up in order to travel.' },
          { s: 'Ali', fr: 'Mon but, c\'est de parler avec des amis.', en: 'My goal is to speak with friends.' },
          { s: 'Sara', fr: 'C\'est pourquoi tu continues.', en: 'That is why you carry on.' }
        ],
        qs: [
          { q: 'Ali a choisi la formation pourquoi ?', ans: 'Pour parler.', opts: ['À cause de la pluie.', 'Pour ne pas parler.'], lines: [1] },
          { q: 'Léa veut quoi ?', ans: 'Voyager.', opts: ['Rester malade.', 'Rater le bus.'], lines: [3] },
          { q: 'Le but d\'Ali, c\'est quoi ?', ans: 'Parler avec des amis.', opts: ['Rester seul.', 'Oublier le français.'], lines: [4] }
        ]
      },
      speak: ['J\'ai choisi cette formation pour parler.', 'C\'est pourquoi je continue.']
    },
    { id: 'u43.d2', kind: 'drill', title: 'Sprint but', domain: 'b43but' },
    { id: 'u43.cp', kind: 'checkpoint', title: 'Boss cause' }
  ]
};

/* ============ UNIT 44 — Opposition et concession ============ */
const U44 = 'u44';
const SRC44 = 'original B1; contrast links after public grammar notes, no text copied';

I(U44, 'u44.mais', 'J\'aime le film, mais il est long.', 'I like the film, but it is long.', { tags: ['concession', 'connecteurs'], introducedIn: 'u44.l1', source: SRC44 });
I(U44, 'u44.cependant', 'Il pleut. Cependant, je sors.', 'It is raining. However, I go out.', { tags: ['concession', 'connecteurs'], introducedIn: 'u44.l1', source: SRC44 });
I(U44, 'u44.pourtant', 'Il est tard, pourtant je reste.', 'It is late, yet I stay.', { tags: ['concession', 'connecteurs'], introducedIn: 'u44.l1', source: SRC44 });
I(U44, 'u44.quandmeme', 'Il pleut, je sors quand même.', 'It is raining; I go out anyway.', { tags: ['concession', 'connecteurs'], introducedIn: 'u44.l1', source: SRC44 });
I(U44, 'u44.neanmoins', 'C\'est cher. Néanmoins, je l\'achète.', 'It is expensive. Nevertheless, I buy it.', { tags: ['concession', 'connecteurs'], introducedIn: 'u44.l1', source: SRC44 });
I(U44, 'u44.parcontre', 'J\'aime le thé. Par contre, je n\'aime pas le café.', 'I like tea. On the other hand, I do not like coffee.', { tags: ['concession', 'connecteurs'], introducedIn: 'u44.l1', source: SRC44 });
I(U44, 'u44.contraste', 'le contraste', 'the contrast', N('m', { pic: '⚖️', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l1', source: SRC44 }));
I(U44, 'u44.difference', 'la différence', 'the difference', N('f', { pic: '↔️', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l1', source: SRC44 }));

I(U44, 'u44.ecoute', 'Je ne suis pas d\'accord, mais je t\'écoute.', 'I do not agree, but I am listening to you.', { tags: ['concession', 'opinion-que'], introducedIn: 'u44.l2', source: SRC44 });
I(U44, 'u44.comprends', 'Je comprends. Cependant, je pense autrement.', 'I understand. However, I think otherwise.', { tags: ['concession'], introducedIn: 'u44.l2', source: SRC44 });
I(U44, 'u44.respecte', 'Je respecte ton avis.', 'I respect your view.', { tags: ['concession'], introducedIn: 'u44.l2', source: SRC44 });
I(U44, 'u44.avis44', "l'avis", 'the view in a discussion', N('m', { pic: '💬', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l2', source: SRC44 }));
I(U44, 'u44.desaccord', 'le désaccord', 'the disagreement', N('m', { pic: '🤝', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l2', source: SRC44 }));
I(U44, 'u44.echange', "l'échange", 'the exchange of views', N('m', { pic: '🔁', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l2', source: SRC44 }));
I(U44, 'u44.poliment', 'poliment', 'politely', { kind: 'word', tags: ['concession'], introducedIn: 'u44.l2', source: SRC44 });
I(U44, 'u44.ecoutef', "l'écoute", 'the act of listening', N('f', { pic: '👂', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l2', source: SRC44 }));

I(U44, 'u44.bienque', 'Bien qu\'il pleuve, je sors.', 'Although it is raining, I go out.', { tags: ['concession', 'subjonctif'], why: 'bien que takes the subjunctive: il pleuve.', introducedIn: 'u44.l3', source: SRC44 });
I(U44, 'u44.bienquetu', 'Bien que tu sois fatigué, tu restes.', 'Although you are tired, you stay.', { tags: ['concession', 'subjonctif'], introducedIn: 'u44.l3', source: SRC44 });
I(U44, 'u44.bienquelle', 'Bien qu\'elle soit en retard, elle sourit.', 'Although she is late, she smiles.', { tags: ['concession', 'subjonctif'], introducedIn: 'u44.l3', source: SRC44 });
I(U44, 'u44.quoique', 'Quoiqu\'il soit tard, on parle encore.', 'Although it is late, we are still talking.', { tags: ['concession', 'subjonctif'], introducedIn: 'u44.l3', source: SRC44 });
I(U44, 'u44.bienquenous', 'Bien que nous soyons pressés, on attend.', 'Although we are in a hurry, we wait.', { tags: ['concession', 'subjonctif'], introducedIn: 'u44.l3', source: SRC44 });
I(U44, 'u44.concession', 'la concession', 'the concession in a debate', N('f', { pic: '🏳️', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l3', source: SRC44 }));
I(U44, 'u44.sourire', 'le sourire', 'the smile', N('m', { pic: '😊', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l3', source: SRC44 }));
I(U44, 'u44.retard44', 'le retard', 'the lateness', N('m', { pic: '⏰', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l3', source: SRC44 }));

I(U44, 'u44.malgre', 'Malgré la pluie, je sors.', 'Despite the rain, I go out.', { tags: ['concession'], why: 'malgré is followed by a noun, not by que.', introducedIn: 'u44.l4', source: SRC44 });
I(U44, 'u44.malgrelui', 'Malgré lui, il rit.', 'In spite of himself, he laughs.', { tags: ['concession'], introducedIn: 'u44.l4', source: SRC44 });
I(U44, 'u44.malgreheure', 'Malgré l\'heure, on reste.', 'Despite the time, we stay.', { tags: ['concession'], introducedIn: 'u44.l4', source: SRC44 });
I(U44, 'u44.malgrefatigue', 'Malgré la fatigue, elle travaille.', 'Despite the tiredness, she works.', { tags: ['concession'], introducedIn: 'u44.l4', source: SRC44 });
I(U44, 'u44.fatigue44', 'la fatigue', 'the tiredness', N('f', { pic: '😴', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l4', source: SRC44 }));
I(U44, 'u44.obstacle', "l'obstacle", 'the obstacle', N('m', { pic: '🧱', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l4', source: SRC44 }));
I(U44, 'u44.difficulte', 'la difficulté', 'the difficulty', N('f', { pic: '🧩', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l4', source: SRC44 }));
I(U44, 'u44.effort', "l'effort", 'the effort', N('m', { pic: '💪', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l4', source: SRC44 }));

I(U44, 'u44.jevois', 'Je vois ce que tu veux dire.', 'I see what you mean.', { tags: ['concession', 'relatifs-complexes'], introducedIn: 'u44.l5', source: SRC44 });
I(U44, 'u44.maisje', 'Mais je ne suis pas d\'accord.', 'But I do not agree.', { tags: ['concession', 'opinion-que'], introducedIn: 'u44.l5', source: SRC44 });
I(U44, 'u44.duncote', 'D\'un côté, c\'est utile.', 'On one hand, it is useful.', { tags: ['concession'], introducedIn: 'u44.l5', source: SRC44 });
I(U44, 'u44.delautre', 'De l\'autre, c\'est cher.', 'On the other, it is expensive.', { tags: ['concession'], introducedIn: 'u44.l5', source: SRC44 });
I(U44, 'u44.toutefois', 'C\'est vrai. Toutefois, je doute.', 'It is true. However, I have doubts.', { tags: ['concession'], introducedIn: 'u44.l5', source: SRC44 });
I(U44, 'u44.revanche', 'En revanche, le bus est calme.', 'On the other hand, the bus is quiet.', { tags: ['concession'], introducedIn: 'u44.l5', source: SRC44 });
I(U44, 'u44.ton', 'le ton', 'the tone of voice', N('m', { pic: '🎵', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l5', source: SRC44 }));
I(U44, 'u44.respect', 'le respect', 'respect', N('m', { pic: '🙏', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l5', source: SRC44 }));

I(U44, 'u44.velo', 'Je suis pour le vélo en ville.', 'I am in favour of bikes in town.', { tags: ['concession', 'opinion-que'], introducedIn: 'u44.l6', source: SRC44 });
I(U44, 'u44.voiture', 'la voiture', 'the car', N('f', { pic: '🚗', tags: ['concession', 'gender-agreement'], introducedIn: 'u44.l6', source: SRC44 }));
I(U44, 'u44.pollue', 'La voiture est pratique, mais elle pollue.', 'The car is handy, but it pollutes.', { tags: ['concession'], introducedIn: 'u44.l6', source: SRC44 });
I(U44, 'u44.poli', 'Je ne suis pas d\'accord. Cependant, je t\'écoute.', 'I do not agree. However, I am listening.', { tags: ['concession'], introducedIn: 'u44.l6', source: SRC44 });
I(U44, 'u44.sourit', 'Elle sourit quand même.', 'She smiles anyway.', { tags: ['concession'], introducedIn: 'u44.l6', source: SRC44 });
I(U44, 'u44.amis44', 'Bien qu\'on ne soit pas d\'accord, on reste amis.', 'Although we disagree, we stay friends.', { tags: ['concession', 'subjonctif'], introducedIn: 'u44.l6', source: SRC44 });

const unit44 = {
  id: 'u44', title: 'Opposition et concession', emoji: '⚖️', topic: 'Contrast and polite disagreement',
  can: 'Je peux opposer deux idées avec mais, cependant, bien que et malgré, sans être dur.',
  classRef: 'B1 · map U44',
  guide: {
    notes: [
      'mais, cependant, pourtant, néanmoins, quand même and par contre contrast two facts. The verb stays normal.',
      'bien que and quoique take the subjunctive: bien qu\'il pleuve.',
      'malgré is followed by a noun: malgré la pluie. Not malgré que.',
      'To disagree politely: je comprends, cependant… / je respecte ton avis, mais…'
    ],
    edito: 'Édito B1 — contraste (chapter reference only).'
  },
  nodes: [
    {
      id: 'u44.l1', kind: 'lesson', title: 'Mais', topic: 'but, however',
      items: ['u44.mais', 'u44.cependant', 'u44.pourtant', 'u44.quandmeme', 'u44.neanmoins', 'u44.parcontre', 'u44.contraste', 'u44.difference'],
      sentences: [
        s('J\'aime le film, mais il est long.', 'I like the film, but it is long.', 'u44.mais', ['donc', 'parce que']),
        s('Il pleut. Cependant, je sors.', 'It is raining. However, I go out.', 'u44.cependant', ['donc', 'parce que']),
        s('Il est tard, pourtant je reste.', 'It is late, yet I stay.', 'u44.pourtant', ['donc', 'parce que']),
        s('C\'est cher. Néanmoins, je l\'achète.', 'It is expensive. Nevertheless, I buy it.', 'u44.neanmoins', ['donc', 'parce que'])
      ],
      gaps: [
        g('J\'aime le film, ___ il est long.', 'mais', ['donc', 'car'], 'I like the film, but it is long.', 'u44.mais', 'concession'),
        g('Il pleut. ___, je sors.', 'Cependant', ['Donc', 'Car'], 'It is raining. However, I go out.', 'u44.cependant', 'concession'),
        g('Il est tard, ___ je reste.', 'pourtant', ['donc', 'car'], 'It is late, yet I stay.', 'u44.pourtant', 'concession'),
        g('Il pleut, je sors ___.', 'quand même', ['parce que', 'donc'], 'It is raining; I go out anyway.', 'u44.quandmeme', 'concession'),
        g('C\'est cher. ___, je l\'achète.', 'Néanmoins', ['Donc', 'Car'], 'It is expensive. Nevertheless, I buy it.', 'u44.neanmoins', 'concession'),
        g('J\'aime le thé. ___, je n\'aime pas le café.', 'Par contre', ['Parce que', 'Donc'], 'I like tea. On the other hand, I do not like coffee.', 'u44.parcontre', 'concession'),
        g('Note le ___.', 'contraste', ['différence', 'avis'], 'Note the contrast.', 'u44.contraste', 'gender-agreement'),
        g('Voici la ___.', 'différence', ['contraste', 'avis'], 'Here is the difference.', 'u44.difference', 'gender-agreement')
      ],
      chooses: [
        ch('It is raining. However, I go out.', 'Il pleut. Cependant, je sors.', ['Il pleut. Donc, je sors parce que la pluie.', 'Il pleut. Parce que je sors.'], 'u44.cependant', 'concession'),
        ch('It is late, yet I stay.', 'Il est tard, pourtant je reste.', ['Il est tard, donc je reste sans raison.', 'Il est tard, parce que je reste.'], 'u44.pourtant', 'concession')
      ],
      replies: [
        rp('Sara', 'Tu sors ? Il pleut.', 'Cependant, je sors.', ['Parce que je sors.', 'Donc la pluie veut sortir.'], 'u44.cependant'),
        rp('Marc', 'Il est tard.', 'Pourtant je reste.', ['Parce que je reste, et il est tôt.', 'Donc il est tard, je pars déjà.'], 'u44.pourtant')
      ],
      sorts: [so('Contraste ou nom ?', ['contraste', 'nom'], [
        { t: 'mais', b: 0 }, { t: 'cependant', b: 0 }, { t: 'pourtant', b: 0 },
        { t: 'le contraste', b: 1 }, { t: 'la différence', b: 1 }, { t: 'quand même', b: 0 }
      ], ['u44.mais', 'u44.cependant', 'u44.pourtant', 'u44.contraste', 'u44.difference', 'u44.quandmeme'], 'concession')],
      speak: ['J\'aime le film, mais il est long.', 'Il pleut. Cependant, je sors.']
    },
    {
      id: 'u44.l2', kind: 'lesson', title: 'Pourtant', topic: 'disagree and still listen',
      items: ['u44.ecoute', 'u44.comprends', 'u44.respecte', 'u44.avis44', 'u44.desaccord', 'u44.echange', 'u44.poliment', 'u44.ecoutef'],
      sentences: [
        s('Je ne suis pas d\'accord, mais je t\'écoute.', 'I do not agree, but I am listening to you.', 'u44.ecoute', ['donc', 'car']),
        s('Je comprends. Cependant, je pense autrement.', 'I understand. However, I think otherwise.', 'u44.comprends', ['donc', 'car']),
        s('Je respecte ton avis.', 'I respect your view.', 'u44.respecte', ['nie', 'oublie']),
        s('Je parle poliment.', 'I speak politely.', ['u44.poliment'], ['fort', 'tard'])
      ],
      gaps: [
        g('Je ne suis pas d\'accord, ___ je t\'écoute.', 'mais', ['donc', 'car'], 'I do not agree, but I am listening to you.', 'u44.ecoute', 'concession'),
        g('Je comprends. ___, je pense autrement.', 'Cependant', ['Donc', 'Car'], 'I understand. However, I think otherwise.', 'u44.comprends', 'concession'),
        g('Je ___ ton avis.', 'respecte', ['nie', 'oublie'], 'I respect your view.', 'u44.respecte', 'concession'),
        g('Donne ton ___.', 'avis', ['désaccord', 'ton'], 'Give your view.', 'u44.avis44', 'gender-agreement'),
        g('Il y a un ___.', 'désaccord', ['avis', 'respect'], 'There is a disagreement.', 'u44.desaccord', 'gender-agreement'),
        g('J\'aime cet ___.', 'échange', ['avis', 'ton'], 'I like this exchange.', 'u44.echange', 'gender-agreement'),
        g('Parle ___.', 'poliment', ['poli', 'polie'], 'Speak politely.', 'u44.poliment', 'concession'),
        g('Merci pour ton ___.', 'écoute', ['avis', 'ton'], 'Thanks for listening.', 'u44.ecoutef', 'gender-agreement')
      ],
      chooses: [
        ch('I do not agree, but I am listening to you.', 'Je ne suis pas d\'accord, mais je t\'écoute.', ['Je ne suis pas d\'accord, donc je t\'écoute pas.', 'Je suis pas d\'accord, mais je t\'écoute.'], 'u44.ecoute', 'concession'),
        ch('I respect your view.', 'Je respecte ton avis.', ['Je respecte ta avis.', 'Je respecte ton avis pas du tout sans écouter.'], 'u44.respecte', 'concession')
      ],
      replies: [
        rp('Léa', 'Tu n\'es pas d\'accord ?', 'Non, mais je t\'écoute.', ['Non, donc je pars sans mot.', 'Non, et je ne respecte rien.'], 'u44.ecoute'),
        rp('Sara', 'Tu comprends ?', 'Oui. Cependant, je pense autrement.', ['Oui. Donc je pense comme toi sans mot.', 'Oui. Parce que je pense autrement, c\'est la même chose.'], 'u44.comprends')
      ],
      sorts: [so('Poli ou nom ?', ['poli', 'nom'], [
        { t: 'je t\'écoute', b: 0 }, { t: 'je respecte', b: 0 }, { t: 'poliment', b: 0 },
        { t: 'l\'avis', b: 1 }, { t: 'le désaccord', b: 1 }, { t: 'l\'échange', b: 1 }
      ], ['u44.ecoute', 'u44.respecte', 'u44.poliment', 'u44.avis44', 'u44.desaccord', 'u44.echange'], 'concession')],
      speak: ['Je ne suis pas d\'accord, mais je t\'écoute.', 'Je respecte ton avis.']
    },
    { id: 'u44.d1', kind: 'drill', title: 'Sprint mais', domain: 'b44mais' },
    {
      id: 'u44.l3', kind: 'lesson', title: 'Bien que', topic: 'although + subjunctive',
      items: ['u44.bienque', 'u44.bienquetu', 'u44.bienquelle', 'u44.quoique', 'u44.bienquenous', 'u44.concession', 'u44.sourire', 'u44.retard44'],
      sentences: [
        s('Bien qu\'il pleuve, je sors.', 'Although it is raining, I go out.', 'u44.bienque', ['pleut', 'pleuvoir']),
        s('Bien que tu sois fatigué, tu restes.', 'Although you are tired, you stay.', 'u44.bienquetu', ['es', 'seras']),
        s('Bien qu\'elle soit en retard, elle sourit.', 'Although she is late, she smiles.', 'u44.bienquelle', ['est', 'sera']),
        s('Quoiqu\'il soit tard, on parle encore.', 'Although it is late, we are still talking.', 'u44.quoique', ['est', 'sera'])
      ],
      gaps: [
        g('Bien qu\'il ___, je sors.', 'pleuve', ['pleut', 'pleuvoir'], 'Although it is raining, I go out.', 'u44.bienque', 'subjonctif', 'bien que + subjunctive.'),
        g('Bien que tu ___ fatigué, tu restes.', 'sois', ['es', 'seras'], 'Although you are tired, you stay.', 'u44.bienquetu', 'subjonctif'),
        g('Bien qu\'elle ___ en retard, elle sourit.', 'soit', ['est', 'sera'], 'Although she is late, she smiles.', 'u44.bienquelle', 'subjonctif'),
        g('Quoiqu\'il ___ tard, on parle encore.', 'soit', ['est', 'sera'], 'Although it is late, we are still talking.', 'u44.quoique', 'subjonctif'),
        g('Bien que nous ___ pressés, on attend.', 'soyons', ['sommes', 'serons'], 'Although we are in a hurry, we wait.', 'u44.bienquenous', 'subjonctif'),
        g('C\'est une ___.', 'concession', ['sourire', 'retard'], 'It is a concession.', 'u44.concession', 'gender-agreement'),
        g('Elle a un beau ___.', 'sourire', ['retard', 'pluie'], 'She has a nice smile.', 'u44.sourire', 'gender-agreement'),
        g('Excuse le ___.', 'retard', ['sourire', 'pluie'], 'Excuse the lateness.', 'u44.retard44', 'gender-agreement')
      ],
      chooses: [
        ch('Although it is raining, I go out.', 'Bien qu\'il pleuve, je sors.', ['Bien qu\'il pleut, je sors.', 'Malgré qu\'il pleuve, je sors.'], 'u44.bienque', 'subjonctif'),
        ch('Although you are tired, you stay.', 'Bien que tu sois fatigué, tu restes.', ['Bien que tu es fatigué, tu restes.', 'Bien que tu soit fatigué, tu restes.'], 'u44.bienquetu', 'subjonctif')
      ],
      replies: [
        rp('Sara', 'Tu sors sous la pluie ?', 'Oui, bien qu\'il pleuve.', ['Oui, bien qu\'il pleut.', 'Oui, malgré qu\'il pleuve.'], 'u44.bienque'),
        rp('Marc', 'Tu restes ?', 'Oui, bien que je sois fatigué.', ['Oui, bien que je suis fatigué.', 'Oui, malgré que je sois fatigué.'], 'u44.bienquetu')
      ],
      sorts: [so('bien que ou nom ?', ['bien que', 'nom'], [
        { t: 'bien qu\'il pleuve', b: 0 }, { t: 'bien que tu sois', b: 0 }, { t: 'quoiqu\'il soit', b: 0 },
        { t: 'la concession', b: 1 }, { t: 'le sourire', b: 1 }, { t: 'le retard', b: 1 }
      ], ['u44.bienque', 'u44.bienquetu', 'u44.quoique', 'u44.concession', 'u44.sourire', 'u44.retard44'], 'subjonctif')],
      speak: ['Bien qu\'il pleuve, je sors.', 'Bien que tu sois fatigué, tu restes.']
    },
    {
      id: 'u44.l4', kind: 'lesson', title: 'Malgré', topic: 'despite + noun',
      items: ['u44.malgre', 'u44.malgrelui', 'u44.malgreheure', 'u44.malgrefatigue', 'u44.fatigue44', 'u44.obstacle', 'u44.difficulte', 'u44.effort'],
      sentences: [
        s('Malgré la pluie, je sors.', 'Despite the rain, I go out.', 'u44.malgre', ['bien que', 'parce que']),
        s('Malgré lui, il rit.', 'In spite of himself, he laughs.', 'u44.malgrelui', ['bien qu\'il', 'parce que']),
        s('Malgré l\'heure, on reste.', 'Despite the time, we stay.', 'u44.malgreheure', ['bien que', 'donc']),
        s('Malgré la fatigue, elle travaille.', 'Despite the tiredness, she works.', 'u44.malgrefatigue', ['bien qu\'elle', 'parce que'])
      ],
      gaps: [
        g('___ la pluie, je sors.', 'Malgré', ['Bien que', 'Parce que'], 'Despite the rain, I go out.', 'u44.malgre', 'concession', 'malgré + noun.'),
        g('___ lui, il rit.', 'Malgré', ['Bien qu\'', 'Parce que'], 'In spite of himself, he laughs.', 'u44.malgrelui', 'concession'),
        g('___ l\'heure, on reste.', 'Malgré', ['Bien que', 'Donc'], 'Despite the time, we stay.', 'u44.malgreheure', 'concession'),
        g('___ la fatigue, elle travaille.', 'Malgré', ['Bien qu\'', 'Parce que'], 'Despite the tiredness, she works.', 'u44.malgrefatigue', 'concession'),
        g('Elle a de la ___.', 'fatigue', ['pluie', 'effort'], 'She is tired.', 'u44.fatigue44', 'gender-agreement'),
        g('Il y a un ___.', 'obstacle', ['fatigue', 'difficulté'], 'There is an obstacle.', 'u44.obstacle', 'gender-agreement'),
        g('C\'est une ___.', 'difficulté', ['obstacle', 'effort'], 'It is a difficulty.', 'u44.difficulte', 'gender-agreement'),
        g('Bravo pour l\'___.', 'effort', ['obstacle', 'fatigue'], 'Well done for the effort.', 'u44.effort', 'gender-agreement')
      ],
      chooses: [
        ch('Despite the rain, I go out.', 'Malgré la pluie, je sors.', ['Malgré qu\'il pleuve, je sors.', 'Bien que la pluie, je sors.'], 'u44.malgre', 'concession'),
        ch('Despite the tiredness, she works.', 'Malgré la fatigue, elle travaille.', ['Malgré qu\'elle est fatiguée, elle travaille.', 'Bien que la fatigue, elle travaille.'], 'u44.malgrefatigue', 'concession')
      ],
      replies: [
        rp('Léa', 'Tu sors ?', 'Oui, malgré la pluie.', ['Oui, malgré qu\'il pleut.', 'Oui, bien que la pluie.'], 'u44.malgre'),
        rp('Sara', 'Elle travaille encore ?', 'Oui, malgré la fatigue.', ['Oui, malgré qu\'elle fatigue.', 'Oui, bien que la fatigue.'], 'u44.malgrefatigue')
      ],
      sorts: [so('malgré ou bien que ?', ['malgré', 'bien que'], [
        { t: 'malgré la pluie', b: 0 }, { t: 'malgré la fatigue', b: 0 }, { t: 'malgré l\'heure', b: 0 },
        { t: 'bien qu\'il pleuve', b: 1 }, { t: 'bien que tu sois', b: 1 }, { t: 'quoiqu\'il soit', b: 1 }
      ], ['u44.malgre', 'u44.malgrefatigue', 'u44.malgreheure', 'u44.bienque', 'u44.bienquetu', 'u44.quoique'], 'concession')],
      speak: ['Malgré la pluie, je sors.', 'Malgré la fatigue, elle travaille.']
    },
    {
      id: 'u44.l5', kind: 'lesson', title: 'Poli', topic: 'disagree politely',
      items: ['u44.jevois', 'u44.maisje', 'u44.duncote', 'u44.delautre', 'u44.toutefois', 'u44.revanche', 'u44.ton', 'u44.respect'],
      sentences: [
        s('Je vois ce que tu veux dire.', 'I see what you mean.', 'u44.jevois', ['ce qui', 'ce dont']),
        s('Mais je ne suis pas d\'accord.', 'But I do not agree.', 'u44.maisje', ['donc', 'car']),
        s('D\'un côté, c\'est utile.', 'On one hand, it is useful.', 'u44.duncote', ['de l\'autre', 'donc']),
        s('En revanche, le bus est calme.', 'On the other hand, the bus is quiet.', 'u44.revanche', ['parce que', 'donc'])
      ],
      gaps: [
        g('Je vois ___ tu veux dire.', 'ce que', ['ce qui', 'ce dont'], 'I see what you mean.', 'u44.jevois', 'relatifs-complexes'),
        g('___ je ne suis pas d\'accord.', 'Mais', ['Donc', 'Car'], 'But I do not agree.', 'u44.maisje', 'concession'),
        g('___, c\'est utile.', 'D\'un côté', ['De l\'autre', 'Donc'], 'On one hand, it is useful.', 'u44.duncote', 'concession'),
        g('___, c\'est cher.', 'De l\'autre', ['D\'un côté', 'Donc'], 'On the other, it is expensive.', 'u44.delautre', 'concession'),
        g('C\'est vrai. ___, je doute.', 'Toutefois', ['Donc', 'Car'], 'It is true. However, I have doubts.', 'u44.toutefois', 'concession'),
        g('___, le bus est calme.', 'En revanche', ['Parce que', 'Donc'], 'On the other hand, the bus is quiet.', 'u44.revanche', 'concession'),
        g('Garde un ___ calme.', 'ton', ['respect', 'avis'], 'Keep a calm tone.', 'u44.ton', 'gender-agreement'),
        g('Merci pour le ___.', 'respect', ['ton', 'avis'], 'Thanks for the respect.', 'u44.respect', 'gender-agreement')
      ],
      chooses: [
        ch('I see what you mean.', 'Je vois ce que tu veux dire.', ['Je vois ce qui tu veux dire.', 'Je vois ce dont tu veux dire.'], 'u44.jevois', 'relatifs-complexes'),
        ch('On one hand, it is useful.', 'D\'un côté, c\'est utile.', ['D\'une côté, c\'est utile.', 'De un côté, c\'est utile.'], 'u44.duncote', 'concession')
      ],
      replies: [
        rp('Marc', 'Le vélo est utile, non ?', 'Je vois ce que tu veux dire. Mais je ne suis pas d\'accord.', ['Donc je suis d\'accord sans t\'écouter.', 'Je ne vois pas, et je crie.'], ['u44.jevois', 'u44.maisje']),
        rp('Léa', 'Et le prix ?', 'D\'un côté, c\'est utile. De l\'autre, c\'est cher.', ['Donc c\'est utile et cher de la même cause.', 'Parce que c\'est cher, c\'est utile.'], ['u44.duncote', 'u44.delautre'])
      ],
      sorts: [so('Un côté ou l\'autre ?', ['un côté', 'l\'autre'], [
        { t: 'd\'un côté, utile', b: 0 }, { t: 'je vois ce que tu veux dire', b: 0 }, { t: 'le respect', b: 0 },
        { t: 'de l\'autre, cher', b: 1 }, { t: 'en revanche', b: 1 }, { t: 'toutefois', b: 1 }
      ], ['u44.duncote', 'u44.jevois', 'u44.respect', 'u44.delautre', 'u44.revanche', 'u44.toutefois'], 'concession')],
      speak: ['Je vois ce que tu veux dire.', 'D\'un côté, c\'est utile.']
    },
    {
      id: 'u44.l6', kind: 'story', title: 'Salon', topic: 'Disagree politely',
      items: ['u44.velo', 'u44.voiture', 'u44.pollue', 'u44.poli', 'u44.sourit', 'u44.amis44'],
      sentences: [
        s('Je suis pour le vélo en ville.', 'I am in favour of bikes in town.', 'u44.velo', ['contre', 'voiture']),
        s('La voiture est pratique, mais elle pollue.', 'The car is handy, but it pollutes.', 'u44.pollue', ['donc', 'parce que']),
        s('Elle sourit quand même.', 'She smiles anyway.', 'u44.sourit', ['pleure', 'part']),
        s('Bien qu\'on ne soit pas d\'accord, on reste amis.', 'Although we disagree, we stay friends.', 'u44.amis44', ['sommes', 'serons'])
      ],
      gaps: [
        g('Je suis pour le ___ en ville.', 'vélo', ['voiture', 'bus'], 'I am in favour of bikes in town.', 'u44.velo', 'opinion-que'),
        g('La ___ est pratique, mais elle pollue.', 'voiture', ['vélo', 'pluie'], 'The car is handy, but it pollutes.', 'u44.voiture', 'gender-agreement'),
        g('La voiture est pratique, ___ elle pollue.', 'mais', ['donc', 'car'], 'The car is handy, but it pollutes.', 'u44.pollue', 'concession'),
        g('Je ne suis pas d\'accord. ___, je t\'écoute.', 'Cependant', ['Donc', 'Car'], 'I do not agree. However, I am listening.', 'u44.poli', 'concession'),
        g('Elle ___ quand même.', 'sourit', ['sourire', 'souri'], 'She smiles anyway.', 'u44.sourit', 'concession'),
        g('Bien qu\'on ne ___ pas d\'accord, on reste amis.', 'soit', ['est', 'sommes'], 'Although we disagree, we stay friends.', 'u44.amis44', 'subjonctif')
      ],
      replies: [
        rp('Marc', 'La voiture est mieux, non ?', 'Je ne suis pas d\'accord. Cependant, je t\'écoute.', ['Tu as tort, et je crie.', 'Donc la voiture est le vélo.'], 'u44.poli'),
        rp('Léa', 'On reste amis ?', 'Oui, bien qu\'on ne soit pas d\'accord.', ['Oui, bien qu\'on n\'est pas d\'accord.', 'Non, malgré les amis.'], 'u44.amis44')
      ],
      story: {
        title: 'Vélo ou voiture',
        lines: [
          { s: 'Ali', fr: 'Je suis pour le vélo en ville.', en: 'I am in favour of bikes in town.' },
          { s: 'Marc', fr: 'La voiture est pratique, mais elle pollue.', en: 'The car is handy, but it pollutes.' },
          { s: 'Léa', fr: 'Je ne suis pas d\'accord. Cependant, je t\'écoute.', en: 'I do not agree. However, I am listening.' },
          { s: 'Sara', fr: 'Malgré la pluie, je prends le vélo.', en: 'Despite the rain, I take the bike.' },
          { s: 'Léa', fr: 'Elle sourit quand même.', en: 'She smiles anyway.' },
          { s: 'Ali', fr: 'Bien qu\'on ne soit pas d\'accord, on reste amis.', en: 'Although we disagree, we stay friends.' }
        ],
        qs: [
          { q: 'Ali est pour quoi ?', ans: 'Le vélo.', opts: ['La voiture.', 'Rester à la maison.'], lines: [0] },
          { q: 'Léa est d\'accord avec Marc ?', ans: 'Non, mais elle écoute.', opts: ['Oui, sans réserve.', 'Elle part.'], lines: [2] },
          { q: 'Ils restent amis ?', ans: 'Oui.', opts: ['Non.', 'Ils ne se parlent plus.'], lines: [5] }
        ]
      },
      speak: ['La voiture est pratique, mais elle pollue.', 'Bien qu\'on ne soit pas d\'accord, on reste amis.']
    },
    { id: 'u44.d2', kind: 'drill', title: 'Sprint bien', domain: 'b44bien' },
    { id: 'u44.cp', kind: 'checkpoint', title: 'Boss mais' }
  ]
};

/* ============ UNIT 45 — Condition et hypothèse ============ */
const U45 = 'u45';
const SRC45 = 'original B1; si + imparfait after public grammar notes, no text copied';

I(U45, 'u45.siavais', 'Si j\'avais le temps, je lirais.', 'If I had time, I would read.', { tags: ['hypothese', 'conditionnel', 'imparfait'], why: 'si + imparfait, then the conditional. Not si + conditional.', introducedIn: 'u45.l1', source: SRC45 });
I(U45, 'u45.sietais', 'Si j\'étais à Paris, je marcherais.', 'If I were in Paris, I would walk.', { tags: ['hypothese', 'conditionnel', 'imparfait'], introducedIn: 'u45.l1', source: SRC45 });
I(U45, 'u45.sifaisait', 'S\'il faisait beau, nous sortirions.', 'If the weather were nice, we would go out.', { tags: ['hypothese', 'conditionnel', 'imparfait'], introducedIn: 'u45.l1', source: SRC45 });
I(U45, 'u45.sipouvais', 'Si tu pouvais venir, je serais content.', 'If you could come, I would be glad.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l1', source: SRC45 });
I(U45, 'u45.siavait', 'Si elle avait un vélo, elle irait au cours.', 'If she had a bike, she would go to class.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l1', source: SRC45 });
I(U45, 'u45.hypothese', "l'hypothèse", 'the hypothesis', N('f', { pic: '💭', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l1', source: SRC45 }));
I(U45, 'u45.condition45', 'la condition', 'the condition', N('f', { pic: '🔑', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l1', source: SRC45 }));
I(U45, 'u45.cas', 'le cas', 'the case', N('m', { pic: '📁', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l1', source: SRC45 }));

I(U45, 'u45.serais', 'Je serais content de venir.', 'I would be glad to come.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.aurais', 'J\'aurais plus de temps.', 'I would have more time.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.ferais', 'Je ferais un gâteau pour toi.', 'I would make a cake for you.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.irais', 'J\'irais à Lyon avec Léa.', 'I would go to Lyon with Léa.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.viendrais', 'Je viendrais avec toi.', 'I would come with you.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.pourrais', 'Je pourrais t\'aider demain.', 'I could help you tomorrow.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.voudrais', 'Je voudrais voyager loin.', 'I would like to travel far.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l2', source: SRC45 });
I(U45, 'u45.devrais', 'Tu devrais dormir ce soir.', 'You should sleep tonight.', { tags: ['hypothese', 'conditionnel'], why: 'tu devrais gives advice.', introducedIn: 'u45.l2', source: SRC45 });

I(U45, 'u45.saurais', 'Je saurais la réponse.', 'I would know the answer.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l3', source: SRC45 });
I(U45, 'u45.verrais', 'Je verrais la mer.', 'I would see the sea.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l3', source: SRC45 });
I(U45, 'u45.enverrais', 'J\'enverrais une carte.', 'I would send a card.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l3', source: SRC45 });
I(U45, 'u45.faudrait', 'Il faudrait partir tôt.', 'One would have to leave early.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l3', source: SRC45 });
I(U45, 'u45.pleuvrait', 'Il pleuvrait toute la journée.', 'It would rain all day.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l3', source: SRC45 });
I(U45, 'u45.tiendrais', 'Je tiendrais ma promesse.', 'I would keep my promise.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l3', source: SRC45 });
I(U45, 'u45.mer', 'la mer', 'the sea', N('f', { pic: '🌊', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l3', source: SRC45 }));
I(U45, 'u45.carte45', 'la carte', 'the postcard', N('f', { pic: '💌', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l3', source: SRC45 }));

I(U45, 'u45.reposer', 'Tu devrais te reposer.', 'You should rest.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l4', source: SRC45 });
I(U45, 'u45.devriez', 'Vous devriez demander de l\'aide.', 'You should ask for help.', { tags: ['hypothese', 'conditionnel', 'tu-vous'], introducedIn: 'u45.l4', source: SRC45 });
I(U45, 'u45.essayer', 'Tu pourrais essayer encore.', 'You could try again.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l4', source: SRC45 });
I(U45, 'u45.place', 'À ta place, j\'attendrais.', 'In your place, I would wait.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l4', source: SRC45 });
I(U45, 'u45.placeN', 'la place', 'the place of someone', N('f', { pic: '📍', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l4', source: SRC45 }));
I(U45, 'u45.conseil45', 'le conseil du jour', 'the advice of the day', N('m', { pic: '💡', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l4', source: SRC45 }));
I(U45, 'u45.vaudrait', 'Il vaudrait mieux partir.', 'It would be better to leave.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l4', source: SRC45 });
I(U45, 'u45.aide45', 'demander de l\'aide', 'to ask for help', { tags: ['hypothese'], introducedIn: 'u45.l4', source: SRC45 });

I(U45, 'u45.sigagnais', 'Si je gagnais, je voyagerais.', 'If I won, I would travel.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l5', source: SRC45 });
I(U45, 'u45.sijapon', 'Si je gagnais au jeu, j\'irais au Japon.', 'If I won the game, I would go to Japan.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l5', source: SRC45 });
I(U45, 'u45.silibre', 'Si j\'étais libre demain, je lirais un roman.', 'If I were free tomorrow, I would read a novel.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l5', source: SRC45 });
I(U45, 'u45.reve', 'le rêve', 'the dream', N('m', { pic: '🌙', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l5', source: SRC45 }));
I(U45, 'u45.chance', 'la chance', 'luck', N('f', { pic: '🍀', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l5', source: SRC45 }));
I(U45, 'u45.jeu', 'le jeu', 'the game', N('m', { pic: '🎲', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l5', source: SRC45 }));
I(U45, 'u45.voyage45', 'le voyage rêvé', 'the dream trip', N('m', { pic: '✈️', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l5', source: SRC45 }));
I(U45, 'u45.imagination', "l'imagination", 'the imagination', N('f', { pic: '🎨', tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l5', source: SRC45 }));

I(U45, 'u45.billet', 'Si j\'avais un billet, je partirais.', 'If I had a ticket, I would leave.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l6', source: SRC45 });
I(U45, 'u45.sara45', 'Si tu gagnais, tu ferais quoi ?', 'If you won, what would you do?', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l6', source: SRC45 });
I(U45, 'u45.ecrirais', 'Je voyagerais, et je t\'écrirais.', 'I would travel, and I would write to you.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l6', source: SRC45 });
I(U45, 'u45.beaureve', 'C\'est un beau rêve.', 'It is a beautiful dream.', { tags: ['hypothese', 'gender-agreement'], introducedIn: 'u45.l6', source: SRC45 });
I(U45, 'u45.resterais', 'Moi, je resterais ici.', 'I would stay here.', { tags: ['hypothese', 'conditionnel'], introducedIn: 'u45.l6', source: SRC45 });
I(U45, 'u45.rit45', 'On rit quand même.', 'We laugh anyway.', { tags: ['hypothese'], introducedIn: 'u45.l6', source: SRC45 });

const unit45 = {
  id: 'u45', title: 'Condition et hypothèse', emoji: '🌙', topic: 'If I had… I would…',
  can: 'Je peux imaginer une situation avec si et l\'imparfait, et donner un conseil au conditionnel.',
  classRef: 'B1 · map U45',
  guide: {
    notes: [
      'For an unreal present: si + imparfait, then the conditional. Si j\'avais le temps, je lirais.',
      'Never si + conditional: not si j\'aurais.',
      'Advice: tu devrais, vous devriez, tu pourrais, à ta place j\'attendrais.',
      'Irregular stems: je serais, j\'aurais, j\'irais, je ferais, je verrais, j\'enverrais, il faudrait.'
    ],
    edito: 'Édito B1 — hypothèses (chapter reference only).'
  },
  nodes: [
    {
      id: 'u45.l1', kind: 'lesson', title: 'Si', topic: 'if + imparfait',
      items: ['u45.siavais', 'u45.sietais', 'u45.sifaisait', 'u45.sipouvais', 'u45.siavait', 'u45.hypothese', 'u45.condition45', 'u45.cas'],
      sentences: [
        s('Si j\'avais le temps, je lirais.', 'If I had time, I would read.', 'u45.siavais', ['aurais', 'ai']),
        s('Si j\'étais à Paris, je marcherais.', 'If I were in Paris, I would walk.', 'u45.sietais', ['serais', 'suis']),
        s('S\'il faisait beau, nous sortirions.', 'If the weather were nice, we would go out.', 'u45.sifaisait', ['ferait', 'fait']),
        s('Si elle avait un vélo, elle irait au cours.', 'If she had a bike, she would go to class.', 'u45.siavait', ['aurait', 'a'])
      ],
      gaps: [
        g('Si j\'___ le temps, je lirais.', 'avais', ['aurais', 'ai'], 'If I had time, I would read.', 'u45.siavais', 'hypothese', 'After si, use the imparfait, not the conditional.'),
        g('Si j\'___ à Paris, je marcherais.', 'étais', ['serais', 'suis'], 'If I were in Paris, I would walk.', 'u45.sietais', 'imparfait'),
        g('S\'il ___ beau, nous sortirions.', 'faisait', ['ferait', 'fait'], 'If the weather were nice, we would go out.', 'u45.sifaisait', 'imparfait'),
        g('Si tu ___ venir, je serais content.', 'pouvais', ['pourrais', 'peux'], 'If you could come, I would be glad.', 'u45.sipouvais', 'hypothese'),
        g('Si elle ___ un vélo, elle irait au cours.', 'avait', ['aurait', 'a'], 'If she had a bike, she would go to class.', 'u45.siavait', 'hypothese'),
        g('C\'est une ___.', 'hypothèse', ['condition', 'cas'], 'It is a hypothesis.', 'u45.hypothese', 'gender-agreement'),
        g('À quelle ___ ?', 'condition', ['hypothèse', 'cas'], 'On what condition?', 'u45.condition45', 'gender-agreement'),
        g('Dans ce ___.', 'cas', ['condition', 'rêve'], 'In that case.', 'u45.cas', 'gender-agreement')
      ],
      chooses: [
        ch('If I had time, I would read.', 'Si j\'avais le temps, je lirais.', ['Si j\'aurais le temps, je lirais.', 'Si j\'avais le temps, je lisais.'], 'u45.siavais', 'hypothese'),
        ch('If the weather were nice, we would go out.', 'S\'il faisait beau, nous sortirions.', ['S\'il ferait beau, nous sortirions.', 'Si il faisait beau, nous sortions.'], 'u45.sifaisait', 'hypothese')
      ],
      replies: [
        rp('Sara', 'Tu lis ce soir ?', 'Si j\'avais le temps, je lirais.', ['Si j\'aurais le temps, je lirais.', 'Si j\'ai le temps, je lirais.'], 'u45.siavais'),
        rp('Marc', 'On sort ?', 'S\'il faisait beau, nous sortirions.', ['S\'il ferait beau, nous sortirions.', 'Si il fait beau, nous sortirions.'], 'u45.sifaisait')
      ],
      sorts: [so('si ou résultat ?', ['si', 'résultat'], [
        { t: 'si j\'avais', b: 0 }, { t: 'si j\'étais', b: 0 }, { t: 's\'il faisait', b: 0 },
        { t: 'je lirais', b: 1 }, { t: 'je marcherais', b: 1 }, { t: 'nous sortirions', b: 1 }
      ], ['u45.siavais', 'u45.sietais', 'u45.sifaisait', 'u45.hypothese', 'u45.condition45', 'u45.cas'], 'hypothese')],
      speak: ['Si j\'avais le temps, je lirais.', 'S\'il faisait beau, nous sortirions.']
    },
    {
      id: 'u45.l2', kind: 'lesson', title: 'Serais', topic: 'conditional forms',
      conj: ['être', 'avoir', 'aller', 'faire', 'vouloir', 'pouvoir'], conjTense: 'cond',
      items: ['u45.serais', 'u45.aurais', 'u45.ferais', 'u45.irais', 'u45.viendrais', 'u45.pourrais', 'u45.voudrais', 'u45.devrais'],
      sentences: [
        s('Je serais content de venir.', 'I would be glad to come.', 'u45.serais', ['serai', 'suis']),
        s('J\'aurais plus de temps.', 'I would have more time.', 'u45.aurais', ['aurai', 'ai']),
        s('J\'irais à Lyon avec Léa.', 'I would go to Lyon with Léa.', 'u45.irais', ['irai', 'vais']),
        s('Tu devrais dormir ce soir.', 'You should sleep tonight.', 'u45.devrais', ['dois', 'devras'])
      ],
      gaps: [
        g('Je ___ content de venir.', 'serais', ['serai', 'suis'], 'I would be glad to come.', 'u45.serais', 'conditionnel'),
        g('J\'___ plus de temps.', 'aurais', ['aurai', 'ai'], 'I would have more time.', 'u45.aurais', 'conditionnel'),
        g('Je ___ un gâteau pour toi.', 'ferais', ['ferai', 'fais'], 'I would make a cake for you.', 'u45.ferais', 'conditionnel'),
        g('J\'___ à Lyon avec Léa.', 'irais', ['irai', 'vais'], 'I would go to Lyon with Léa.', 'u45.irais', 'conditionnel'),
        g('Je ___ avec toi.', 'viendrais', ['viendrai', 'viens'], 'I would come with you.', 'u45.viendrais', 'conditionnel'),
        g('Je ___ t\'aider demain.', 'pourrais', ['pourrai', 'peux'], 'I could help you tomorrow.', 'u45.pourrais', 'conditionnel'),
        g('Je ___ voyager loin.', 'voudrais', ['voudrai', 'veux'], 'I would like to travel far.', 'u45.voudrais', 'conditionnel'),
        g('Tu ___ dormir ce soir.', 'devrais', ['dois', 'devras'], 'You should sleep tonight.', 'u45.devrais', 'conditionnel')
      ],
      chooses: [
        ch('I would be glad to come.', 'Je serais content de venir.', ['Je serai content de venir, dans un rêve.', 'Je suis content de venir, au conditionnel.'], 'u45.serais', 'conditionnel'),
        ch('You should sleep tonight.', 'Tu devrais dormir ce soir.', ['Tu dois dormir ce soir, comme un conseil imaginaire.', 'Tu devras dormir ce soir, si tu veux un conseil.'], 'u45.devrais', 'conditionnel')
      ],
      replies: [
        rp('Léa', 'Tu viens à Lyon ?', 'J\'irais avec toi.', ['J\'irai avec toi, dans ce rêve.', 'Je vais avec toi, si c\'était vrai.'], 'u45.irais'),
        rp('Sara', 'Je suis fatigué.', 'Tu devrais dormir.', ['Tu dois dormir, c\'est un rêve.', 'Tu devras dormir hier.'], 'u45.devrais')
      ],
      sorts: [so('Conditionnel ou futur ?', ['conditionnel', 'futur'], [
        { t: 'je serais', b: 0 }, { t: 'j\'aurais', b: 0 }, { t: 'j\'irais', b: 0 },
        { t: 'je serai', b: 1 }, { t: 'j\'aurai', b: 1 }, { t: 'j\'irai', b: 1 }
      ], ['u45.serais', 'u45.aurais', 'u45.irais', 'u45.ferais', 'u45.voudrais', 'u45.devrais'], 'conditionnel')],
      speak: ['Je serais content de venir.', 'Tu devrais dormir ce soir.']
    },
    { id: 'u45.d1', kind: 'drill', title: 'Sprint si', domain: 'b45si' },
    {
      id: 'u45.l3', kind: 'lesson', title: 'Verbe', topic: 'irregular conditional stems',
      conj: ['savoir', 'voir', 'envoyer', 'venir', 'devoir'], conjTense: 'cond',
      items: ['u45.saurais', 'u45.verrais', 'u45.enverrais', 'u45.faudrait', 'u45.pleuvrait', 'u45.tiendrais', 'u45.mer', 'u45.carte45'],
      sentences: [
        s('Je saurais la réponse.', 'I would know the answer.', 'u45.saurais', ['saurai', 'sais']),
        s('Je verrais la mer.', 'I would see the sea.', 'u45.verrais', ['verrai', 'vois']),
        s('J\'enverrais une carte.', 'I would send a card.', 'u45.enverrais', ['enverrai', 'envoie']),
        s('Il faudrait partir tôt.', 'One would have to leave early.', 'u45.faudrait', ['faudra', 'faut'])
      ],
      gaps: [
        g('Je ___ la réponse.', 'saurais', ['saurai', 'sais'], 'I would know the answer.', 'u45.saurais', 'conditionnel'),
        g('Je ___ la mer.', 'verrais', ['verrai', 'vois'], 'I would see the sea.', 'u45.verrais', 'conditionnel'),
        g('J\'___ une carte.', 'enverrais', ['enverrai', 'envoie'], 'I would send a card.', 'u45.enverrais', 'conditionnel'),
        g('Il ___ partir tôt.', 'faudrait', ['faudra', 'faut'], 'One would have to leave early.', 'u45.faudrait', 'conditionnel'),
        g('Il ___ toute la journée.', 'pleuvrait', ['pleuvra', 'pleut'], 'It would rain all day.', 'u45.pleuvrait', 'conditionnel'),
        g('Je ___ ma promesse.', 'tiendrais', ['tiendrai', 'tiens'], 'I would keep my promise.', 'u45.tiendrais', 'conditionnel'),
        g('Je verrais la ___.', 'mer', ['carte', 'ville'], 'I would see the sea.', 'u45.mer', 'gender-agreement'),
        g('J\'enverrais une ___.', 'carte', ['mer', 'lettre e'], 'I would send a card.', 'u45.carte45', 'gender-agreement')
      ],
      chooses: [
        ch('I would see the sea.', 'Je verrais la mer.', ['Je verrai la mer, dans ce rêve.', 'Je vois la mer, si c\'était vrai.'], 'u45.verrais', 'conditionnel'),
        ch('I would send a card.', 'J\'enverrais une carte.', ['J\'enverrai une carte, au conditionnel.', 'J\'envoie une carte, si j\'avais le temps.'], 'u45.enverrais', 'conditionnel')
      ],
      replies: [
        rp('Sara', 'Tu saurais la réponse ?', 'Dans ce cas, je saurais la réponse.', ['Dans ce cas, je saurai la réponse hier.', 'Dans ce cas, je sais la réponse au rêve.'], 'u45.saurais'),
        rp('Marc', 'Il pleut demain, tu crois ?', 'Il pleuvrait toute la journée.', ['Il pleuvra toute la journée, dans le rêve d\'hier.', 'Il pleut toute la journée, si c\'était vrai.'], 'u45.pleuvrait')
      ],
      sorts: [so('Tige irrégulière ?', ['voir / savoir', 'envoyer / falloir'], [
        { t: 'je saurais', b: 0 }, { t: 'je verrais', b: 0 }, { t: 'j\'enverrais', b: 1 },
        { t: 'il faudrait', b: 1 }, { t: 'il pleuvrait', b: 1 }, { t: 'je tiendrais', b: 0 }
      ], ['u45.saurais', 'u45.verrais', 'u45.enverrais', 'u45.faudrait', 'u45.pleuvrait', 'u45.tiendrais'], 'conditionnel')],
      speak: ['Je verrais la mer.', 'J\'enverrais une carte.']
    },
    {
      id: 'u45.l4', kind: 'lesson', title: 'Devrais', topic: 'advice in the conditional',
      items: ['u45.reposer', 'u45.devriez', 'u45.essayer', 'u45.place', 'u45.placeN', 'u45.conseil45', 'u45.vaudrait', 'u45.aide45'],
      sentences: [
        s('Tu devrais te reposer.', 'You should rest.', 'u45.reposer', ['dois', 'devras']),
        s('Vous devriez demander de l\'aide.', 'You should ask for help.', 'u45.devriez', ['devez', 'devrez']),
        s('À ta place, j\'attendrais.', 'In your place, I would wait.', 'u45.place', ['j\'attends', 'j\'attendrai']),
        s('Il vaudrait mieux partir.', 'It would be better to leave.', 'u45.vaudrait', ['vaut', 'vaudra'])
      ],
      gaps: [
        g('Tu ___ te reposer.', 'devrais', ['dois', 'devras'], 'You should rest.', 'u45.reposer', 'conditionnel'),
        g('Vous ___ demander de l\'aide.', 'devriez', ['devez', 'devrez'], 'You should ask for help.', 'u45.devriez', 'tu-vous'),
        g('Tu ___ essayer encore.', 'pourrais', ['peux', 'pourras'], 'You could try again.', 'u45.essayer', 'conditionnel'),
        g('À ta place, j\'___.', 'attendrais', ['attends', 'attendrai'], 'In your place, I would wait.', 'u45.place', 'conditionnel'),
        g('Prends ma ___.', 'place', ['conseil', 'aide'], 'Take my place.', 'u45.placeN', 'gender-agreement'),
        g('Voici le ___ du jour.', 'conseil', ['place', 'aide'], 'Here is the advice of the day.', 'u45.conseil45', 'gender-agreement'),
        g('Il ___ mieux partir.', 'vaudrait', ['vaut', 'vaudra'], 'It would be better to leave.', 'u45.vaudrait', 'conditionnel'),
        g('Tu devrais demander de l\'___.', 'aide', ['place', 'conseil'], 'You should ask for help.', 'u45.aide45', 'conditionnel')
      ],
      chooses: [
        ch('You should ask for help.', 'Vous devriez demander de l\'aide.', ['Vous devez demander de l\'aide, dans ce rêve.', 'Tu devriez demander de l\'aide, monsieur.'], 'u45.devriez', 'tu-vous'),
        ch('In your place, I would wait.', 'À ta place, j\'attendrais.', ['À ta place, j\'attendrai.', 'À ta place, j\'attendais.'], 'u45.place', 'conditionnel')
      ],
      replies: [
        rp('Léa', 'Je suis fatiguée.', 'Tu devrais te reposer.', ['Tu dois te reposer hier.', 'Tu devras te reposer, c\'est un ordre d\'hier.'], 'u45.reposer'),
        rp('Prof', 'Je ne comprends pas.', 'Vous devriez demander de l\'aide.', ['Tu devriez demander de l\'aide, madame.', 'Vous devez demander, au passé.'], 'u45.devriez')
      ],
      sorts: [so('tu ou vous ?', ['tu', 'vous'], [
        { t: 'tu devrais', b: 0 }, { t: 'tu pourrais', b: 0 }, { t: 'à ta place', b: 0 },
        { t: 'vous devriez', b: 1 }, { t: 'demander de l\'aide', b: 1 }, { t: 'le conseil', b: 0 }
      ], ['u45.reposer', 'u45.essayer', 'u45.place', 'u45.devriez', 'u45.aide45', 'u45.conseil45'], 'tu-vous')],
      speak: ['Tu devrais te reposer.', 'À ta place, j\'attendrais.']
    },
    {
      id: 'u45.l5', kind: 'lesson', title: 'Rêve', topic: 'if I won',
      items: ['u45.sigagnais', 'u45.sijapon', 'u45.silibre', 'u45.reve', 'u45.chance', 'u45.jeu', 'u45.voyage45', 'u45.imagination'],
      sentences: [
        s('Si je gagnais, je voyagerais.', 'If I won, I would travel.', 'u45.sigagnais', ['gagnerais', 'gagne']),
        s('Si je gagnais au jeu, j\'irais au Japon.', 'If I won the game, I would go to Japan.', 'u45.sijapon', ['gagnerais', 'vais']),
        s('Si j\'étais libre demain, je lirais un roman.', 'If I were free tomorrow, I would read a novel.', 'u45.silibre', ['serais', 'suis']),
        s('C\'est un beau rêve.', 'It is a beautiful dream.', 'u45.reve', ['voyage', 'jeu'])
      ],
      gaps: [
        g('Si je ___, je voyagerais.', 'gagnais', ['gagnerais', 'gagne'], 'If I won, I would travel.', 'u45.sigagnais', 'hypothese'),
        g('Si je gagnais au jeu, j\'___ au Japon.', 'irais', ['irai', 'vais'], 'If I won the game, I would go to Japan.', 'u45.sijapon', 'conditionnel'),
        g('Si j\'___ libre demain, je lirais un roman.', 'étais', ['serais', 'suis'], 'If I were free tomorrow, I would read a novel.', 'u45.silibre', 'imparfait'),
        g('C\'est un beau ___.', 'rêve', ['jeu', 'voyage'], 'It is a beautiful dream.', 'u45.reve', 'gender-agreement'),
        g('J\'ai de la ___.', 'chance', ['jeu', 'rêve'], 'I am lucky.', 'u45.chance', 'gender-agreement'),
        g('C\'est un ___.', 'jeu', ['rêve', 'voyage'], 'It is a game.', 'u45.jeu', 'gender-agreement'),
        g('Quel ___ !', 'voyage', ['rêve', 'jeu'], 'What a trip!', 'u45.voyage45', 'gender-agreement'),
        g('Quelle ___ !', 'imagination', ['chance', 'rêve'], 'What an imagination!', 'u45.imagination', 'gender-agreement')
      ],
      chooses: [
        ch('If I won, I would travel.', 'Si je gagnais, je voyagerais.', ['Si je gagnerais, je voyagerais.', 'Si je gagnais, je voyageais.'], 'u45.sigagnais', 'hypothese'),
        ch('If I were free tomorrow, I would read a novel.', 'Si j\'étais libre demain, je lirais un roman.', ['Si je serais libre demain, je lirais un roman.', 'Si j\'étais libre demain, je lisais un roman.'], 'u45.silibre', 'hypothese')
      ],
      replies: [
        rp('Sara', 'Si tu gagnais ?', 'Je voyagerais.', ['Je voyageais.', 'Je voyagerai hier.'], 'u45.sigagnais'),
        rp('Marc', 'Tu es libre demain ?', 'Si j\'étais libre, je lirais.', ['Si je serais libre, je lirais.', 'Si j\'étais libre, je lis.'], 'u45.silibre')
      ],
      sorts: [so('Rêve ou nom ?', ['rêve', 'nom'], [
        { t: 'si je gagnais', b: 0 }, { t: 'je voyagerais', b: 0 }, { t: 'j\'irais au Japon', b: 0 },
        { t: 'le rêve', b: 1 }, { t: 'la chance', b: 1 }, { t: 'le jeu', b: 1 }
      ], ['u45.sigagnais', 'u45.sijapon', 'u45.reve', 'u45.chance', 'u45.jeu', 'u45.voyage45'], 'hypothese')],
      speak: ['Si je gagnais, je voyagerais.', 'Si j\'étais libre demain, je lirais un roman.']
    },
    {
      id: 'u45.l6', kind: 'story', title: 'Gain', topic: 'If I had a ticket',
      items: ['u45.billet', 'u45.sara45', 'u45.ecrirais', 'u45.beaureve', 'u45.resterais', 'u45.rit45'],
      sentences: [
        s('Si j\'avais un billet, je partirais.', 'If I had a ticket, I would leave.', 'u45.billet', ['aurais', 'ai']),
        s('Si tu gagnais, tu ferais quoi ?', 'If you won, what would you do?', 'u45.sara45', ['gagnerais', 'fais']),
        s('Je voyagerais, et je t\'écrirais.', 'I would travel, and I would write to you.', 'u45.ecrirais', ['voyage', 'écris']),
        s('Moi, je resterais ici.', 'I would stay here.', 'u45.resterais', ['reste', 'resterai'])
      ],
      gaps: [
        g('Si j\'___ un billet, je partirais.', 'avais', ['aurais', 'ai'], 'If I had a ticket, I would leave.', 'u45.billet', 'hypothese'),
        g('Si tu ___, tu ferais quoi ?', 'gagnais', ['gagnerais', 'gagnes'], 'If you won, what would you do?', 'u45.sara45', 'hypothese'),
        g('Je voyagerais, et je t\'___.', 'écrirais', ['écrirai', 'écris'], 'I would travel, and I would write to you.', 'u45.ecrirais', 'conditionnel'),
        g('C\'est un beau ___.', 'rêve', ['jeu', 'billet'], 'It is a beautiful dream.', 'u45.beaureve', 'gender-agreement'),
        g('Moi, je ___ ici.', 'resterais', ['reste', 'resterai'], 'I would stay here.', 'u45.resterais', 'conditionnel'),
        g('On ___ quand même.', 'rit', ['rire', 'ri'], 'We laugh anyway.', 'u45.rit45', 'hypothese')
      ],
      replies: [
        rp('Sara', 'Si tu gagnais, tu ferais quoi ?', 'Je voyagerais, et je t\'écrirais.', ['Je voyage, et je t\'écris hier.', 'Si je gagnerais, je voyageais.'], 'u45.ecrirais'),
        rp('Marc', 'Et toi ?', 'Moi, je resterais ici.', ['Moi, je reste ici demain au passé.', 'Moi, je resterai hier.'], 'u45.resterais')
      ],
      story: {
        title: 'Si je gagnais',
        lines: [
          { s: 'Sara', fr: 'Si tu gagnais, tu ferais quoi ?', en: 'If you won, what would you do?' },
          { s: 'Ali', fr: 'Si j\'avais un billet, je partirais.', en: 'If I had a ticket, I would leave.' },
          { s: 'Ali', fr: 'Je voyagerais, et je t\'écrirais.', en: 'I would travel, and I would write to you.' },
          { s: 'Marc', fr: 'Moi, je resterais ici.', en: 'I would stay here.' },
          { s: 'Léa', fr: 'C\'est un beau rêve.', en: 'It is a beautiful dream.' },
          { s: 'Sara', fr: 'On rit quand même.', en: 'We laugh anyway.' }
        ],
        qs: [
          { q: 'Ali partirait à quelle condition ?', ans: 'S\'il avait un billet.', opts: ['S\'il pleut demain.', 'S\'il est déjà parti.'], lines: [1] },
          { q: 'Marc partirait aussi ?', ans: 'Non, il resterait ici.', opts: ['Oui, il irait au Japon.', 'Il est déjà parti.'], lines: [3] },
          { q: 'Léa trouve le rêve comment ?', ans: 'Beau.', opts: ['Triste.', 'Impossible à dire.'], lines: [4] }
        ]
      },
      speak: ['Si j\'avais un billet, je partirais.', 'Je voyagerais, et je t\'écrirais.']
    },
    { id: 'u45.d2', kind: 'drill', title: 'Sprint rêve', domain: 'b45cond' },
    { id: 'u45.cp', kind: 'checkpoint', title: 'Boss si' }
  ]
};

export const unitsB1a = [unit37, unit38, unit39, unit40, unit41, unit42, unit43, unit44, unit45];

export const drillsB1a = [
  { id: 'b37avis', title: 'Avis', kind: 'items', items: ['u37.pense', 'u37.crois', 'u37.trouve', 'u37.avis', 'u37.selon', 'u37.opinion', 'u37.idee', 'u37.point'], unlockAt: 'u37.l1' },
  { id: 'b37car', title: 'Car', kind: 'gaps', unlockAt: 'u37.l5', gaps: [
    { fr: 'Je reste ___ c\'est juste.', ans: 'parce que', opts: ['donc', 'mais'], en: 'I stay because it is fair.' },
    { fr: 'Je vote pour, ___ c\'est utile.', ans: 'car', opts: ['donc', 'où'], en: 'I vote in favour, since it is useful.' },
    { fr: '___ tu es libre, viens.', ans: 'Puisque', opts: ['Donc', 'Mais'], en: 'Since you are free, come.' },
    { fr: 'Ce film est ___.', ans: 'bon', opts: ['bonne', 'bons'], en: 'This film is good.' },
    { fr: 'Cette idée est ___.', ans: 'bonne', opts: ['bon', 'bons'], en: 'This idea is good.' },
    { fr: 'Une raison ___.', ans: 'claire', opts: ['clair', 'clairs'], en: 'A clear reason.' }
  ] },
  { id: 'b38forme', title: 'Forme', kind: 'gaps', unlockAt: 'u38.l2', gaps: [
    { fr: 'Il faut que tu ___.', ans: 'parles', opts: ['parler', 'parlons'], en: 'You have to speak.' },
    { fr: 'Il faut que nous ___.', ans: 'partions', opts: ['partons', 'partir'], en: 'We have to leave.' },
    { fr: 'Je veux que tu ___.', ans: 'restes', opts: ['rester', 'resté'], en: 'I want you to stay.' },
    { fr: 'Elle veut que je ___.', ans: 'vienne', opts: ['viens', 'venir'], en: 'She wants me to come.' },
    { fr: 'Je souhaite que tu ___.', ans: 'réussisses', opts: ['réussis', 'réussir'], en: 'I hope you succeed.' },
    { fr: 'Je te conseille ___ dormir.', ans: 'de', opts: ['que', 'à'], en: 'I advise you to sleep.' }
  ] },
  { id: 'b38subj', title: 'Soit', kind: 'conj', verbs: ['parler', 'finir', 'être', 'avoir', 'aller', 'faire'], tense: 'subj', unlockAt: 'u38.l4' },
  { id: 'b39peur', title: 'Peur', kind: 'items', items: ['u39.contentque', 'u39.contenteque', 'u39.heureux', 'u39.heureuse', 'u39.peurque', 'u39.crains', 'u39.desole', 'u39.peur'], unlockAt: 'u39.l2' },
  { id: 'b39tri', title: 'Tri', kind: 'gaps', unlockAt: 'u39.l5', gaps: [
    { fr: 'Je pense qu\'il ___ venir.', ans: 'peut', opts: ['puisse', 'pouvoir'], en: 'I think that he can come.' },
    { fr: 'Je doute qu\'il ___ venir.', ans: 'puisse', opts: ['peut', 'pouvoir'], en: 'I doubt that he can come.' },
    { fr: 'Je sais qu\'elle ___ la nouvelle.', ans: 'sait', opts: ['sache', 'savoir'], en: 'I know that she knows the news.' },
    { fr: 'J\'espère qu\'il ___ ce soir.', ans: 'vient', opts: ['vienne', 'venir'], en: 'I hope that he is coming tonight.' },
    { fr: 'Je ne crois pas qu\'elle ___.', ans: 'sache', opts: ['sait', 'savoir'], en: 'I do not think that she knows.' },
    { fr: 'Il faut que tu ___ la vérité.', ans: 'saches', opts: ['sais', 'savoir'], en: 'You must know the truth.' }
  ] },
  { id: 'b40dont', title: 'Dont', kind: 'gaps', unlockAt: 'u40.l2', gaps: [
    { fr: 'C\'est le livre ___ je parle.', ans: 'dont', opts: ['que', 'qui'], en: 'It is the book I am talking about.' },
    { fr: 'La ville ___ il vient est Lyon.', ans: 'dont', opts: ['où', 'que'], en: 'The town he comes from is Lyon.' },
    { fr: 'Le jour ___ il arrive est lundi.', ans: 'où', opts: ['que', 'dont'], en: 'The day he arrives is Monday.' },
    { fr: 'Le café ___ on se retrouve est petit.', ans: 'où', opts: ['que', 'dont'], en: 'The café where we meet is small.' },
    { fr: '___ me plaît, c\'est le calme.', ans: 'Ce qui', opts: ['Ce que', 'Ce dont'], en: 'What I like is the quiet.' },
    { fr: 'Voilà ___ j\'ai besoin.', ans: 'ce dont', opts: ['ce qui', 'ce que'], en: 'That is what I need.' }
  ] },
  { id: 'b40lequel', title: 'Lequel', kind: 'gaps', unlockAt: 'u40.l5', gaps: [
    { fr: 'Le livre sur ___ je travaille est long.', ans: 'lequel', opts: ['laquelle', 'lesquels'], en: 'The book I am working on is long.' },
    { fr: 'La table sur ___ je pose le sac est ronde.', ans: 'laquelle', opts: ['lequel', 'lesquels'], en: 'The table I put the bag on is round.' },
    { fr: 'Le projet ___ je pense est clair.', ans: 'auquel', opts: ['duquel', 'laquelle'], en: 'The project I am thinking of is clear.' },
    { fr: 'La raison pour ___ je reste est simple.', ans: 'laquelle', opts: ['lequel', 'lesquelles'], en: 'The reason I am staying is simple.' },
    { fr: '___ je veux, c\'est du temps.', ans: 'Ce que', opts: ['Ce qui', 'Ce dont'], en: 'What I want is time.' },
    { fr: 'Je comprends ___ tu parles.', ans: 'ce dont', opts: ['ce qui', 'ce que'], en: 'I understand what you are talking about.' }
  ] },
  { id: 'b41dit', title: 'Dit', kind: 'items', items: ['u41.ditque', 'u41.ditelle', 'u41.affirme', 'u41.explique', 'u41.demandesi', 'u41.demandeou', 'u41.demandequand', 'u41.demandepq'], unlockAt: 'u41.l2' },
  { id: 'b41ordre', title: 'Ordre', kind: 'gaps', unlockAt: 'u41.l3', gaps: [
    { fr: 'Il dit ___ il est fatigué.', ans: 'qu\'', opts: ['si', 'de'], en: 'He says that he is tired.' },
    { fr: 'Il demande ___ tu viens.', ans: 'si', opts: ['que', 'de'], en: 'He asks whether you are coming.' },
    { fr: 'Il me dit ___ venir.', ans: 'de', opts: ['que', 'si'], en: 'He tells me to come.' },
    { fr: 'Il me dit de ___ attendre.', ans: 'ne pas', opts: ['pas ne', 'ne de'], en: 'He tells me not to wait.' },
    { fr: 'Marc dit qu\'___ est fatigué.', ans: 'il', opts: ['je', 'tu'], en: 'Marc says that he is tired.' },
    { fr: 'Je confirme ___ je viens.', ans: 'que', opts: ['si', 'de'], en: 'I confirm that I am coming.' }
  ] },
  { id: 'b42pqp', title: 'Avait', kind: 'conj', verbs: ['parler', 'aller', 'finir'], tense: 'pqp', unlockAt: 'u42.l2' },
  { id: 'b42cond', title: 'Serait', kind: 'conj', verbs: ['être', 'aller', 'venir', 'pouvoir'], tense: 'cond', unlockAt: 'u42.l3' },
  { id: 'b43cause', title: 'Cause', kind: 'gaps', unlockAt: 'u43.l2', gaps: [
    { fr: 'Je reste ___ je suis malade.', ans: 'parce que', opts: ['donc', 'mais'], en: 'I stay because I am ill.' },
    { fr: 'J\'ai réussi ___ Léa.', ans: 'grâce à', opts: ['à cause de', 'pour'], en: 'I succeeded thanks to Léa.' },
    { fr: 'Je suis en retard ___ bus.', ans: 'à cause du', opts: ['grâce au', 'pour le'], en: 'I am late because of the bus.' },
    { fr: 'Le bus est en retard, ___ je marche.', ans: 'donc', opts: ['parce que', 'mais'], en: 'The bus is late, so I walk.' },
    { fr: 'Je travaille ___ réussir.', ans: 'pour', opts: ['parce que', 'donc'], en: 'I work in order to succeed.' },
    { fr: 'Je parle lentement pour que tu ___.', ans: 'comprennes', opts: ['comprends', 'comprendre'], en: 'I speak slowly so that you understand.' }
  ] },
  { id: 'b43but', title: 'But', kind: 'gaps', unlockAt: 'u43.l5', gaps: [
    { fr: 'J\'étudie ___ réussir.', ans: 'afin de', opts: ['afin que', 'parce que'], en: 'I study in order to succeed.' },
    { fr: 'Je pars tôt pour ___ être en retard.', ans: 'ne pas', opts: ['pas ne', 'ne de'], en: 'I leave early so as not to be late.' },
    { fr: 'J\'écris afin que tu ___.', ans: 'saches', opts: ['sais', 'savoir'], en: 'I write so that you know.' },
    { fr: 'Je répète pour qu\'il ___.', ans: 'comprenne', opts: ['comprend', 'comprendre'], en: 'I repeat so that he understands.' },
    { fr: 'Je me suis ___ pour progresser.', ans: 'inscrit', opts: ['inscrite', 'inscrire'], en: 'I signed up in order to improve.' },
    { fr: 'Léa s\'est ___ afin de voyager.', ans: 'inscrite', opts: ['inscrit', 'inscrire'], en: 'Léa signed up in order to travel.' }
  ] },
  { id: 'b44mais', title: 'Mais', kind: 'gaps', unlockAt: 'u44.l2', gaps: [
    { fr: 'J\'aime le film, ___ il est long.', ans: 'mais', opts: ['donc', 'car'], en: 'I like the film, but it is long.' },
    { fr: 'Il pleut. ___, je sors.', ans: 'Cependant', opts: ['Donc', 'Car'], en: 'It is raining. However, I go out.' },
    { fr: 'Il est tard, ___ je reste.', ans: 'pourtant', opts: ['donc', 'car'], en: 'It is late, yet I stay.' },
    { fr: 'Bien qu\'il ___, je sors.', ans: 'pleuve', opts: ['pleut', 'pleuvoir'], en: 'Although it is raining, I go out.' },
    { fr: '___ la pluie, je sors.', ans: 'Malgré', opts: ['Bien que', 'Parce que'], en: 'Despite the rain, I go out.' },
    { fr: 'Je vois ___ tu veux dire.', ans: 'ce que', opts: ['ce qui', 'ce dont'], en: 'I see what you mean.' }
  ] },
  { id: 'b44bien', title: 'Bien que', kind: 'gaps', unlockAt: 'u44.l4', gaps: [
    { fr: 'Bien que tu ___ fatigué, tu restes.', ans: 'sois', opts: ['es', 'seras'], en: 'Although you are tired, you stay.' },
    { fr: 'Quoiqu\'il ___ tard, on parle encore.', ans: 'soit', opts: ['est', 'sera'], en: 'Although it is late, we are still talking.' },
    { fr: '___ la fatigue, elle travaille.', ans: 'Malgré', opts: ['Bien qu\'', 'Parce que'], en: 'Despite the tiredness, she works.' },
    { fr: '___, c\'est utile.', ans: 'D\'un côté', opts: ['De l\'autre', 'Donc'], en: 'On one hand, it is useful.' },
    { fr: '___, c\'est cher.', ans: 'De l\'autre', opts: ['D\'un côté', 'Donc'], en: 'On the other, it is expensive.' },
    { fr: 'Bien qu\'on ne ___ pas d\'accord, on reste amis.', ans: 'soit', opts: ['est', 'sommes'], en: 'Although we disagree, we stay friends.' }
  ] },
  { id: 'b45si', title: 'Si', kind: 'gaps', unlockAt: 'u45.l1', gaps: [
    { fr: 'Si j\'___ le temps, je lirais.', ans: 'avais', opts: ['aurais', 'ai'], en: 'If I had time, I would read.' },
    { fr: 'Si j\'___ à Paris, je marcherais.', ans: 'étais', opts: ['serais', 'suis'], en: 'If I were in Paris, I would walk.' },
    { fr: 'S\'il ___ beau, nous sortirions.', ans: 'faisait', opts: ['ferait', 'fait'], en: 'If the weather were nice, we would go out.' },
    { fr: 'Je ___ content de venir.', ans: 'serais', opts: ['serai', 'suis'], en: 'I would be glad to come.' },
    { fr: 'Tu ___ dormir ce soir.', ans: 'devrais', opts: ['dois', 'devras'], en: 'You should sleep tonight.' },
    { fr: 'Si je ___, je voyagerais.', ans: 'gagnais', opts: ['gagnerais', 'gagne'], en: 'If I won, I would travel.' }
  ] },
  { id: 'b45cond', title: 'Rêve', kind: 'conj', verbs: ['être', 'avoir', 'aller', 'faire', 'savoir', 'voir', 'envoyer', 'devoir'], tense: 'cond', unlockAt: 'u45.l3' }
];
