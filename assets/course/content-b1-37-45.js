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
