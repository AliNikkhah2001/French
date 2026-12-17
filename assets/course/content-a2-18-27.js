/**
 * Le Petit Français — Units 18–27, A2 part 1.
 * Original sentences written for this app. No textbook (Édito) text is copied:
 * Édito appears only as a chapter reference.
 */

export const itemsA2 = [];
function I(unit, id, fr, en, extra = {}) {
  const say = extra.say || String(fr).replace(/[«»“”"!?]/g, '').trim();
  const source = extra.source || 'original A2 (plan §15)';
  itemsA2.push({ unit, id, fr, en, kind: 'phrase', ...extra, say, source });
  return id;
}
const N = (g, extra = {}) => ({ kind: 'noun', g, ...extra });

/* ============ UNIT 18 — Au restaurant ============ */
const U18 = 'u18';

I(U18, 'u18.carte', 'la carte', 'the menu', N('f', { pic: '📋', tags: ['gender-agreement', 'vais-prendre'], introducedIn: 'u18.l1' }));
I(U18, 'u18.entree', "l'entrée", 'the starter', N('f', { pic: '🥗', tags: ['gender-agreement', 'elision'], introducedIn: 'u18.l1' }));
I(U18, 'u18.plat', 'le plat', 'the main course', N('m', { pic: '🍽️', tags: ['gender-agreement'], introducedIn: 'u18.l1' }));
I(U18, 'u18.dessert', 'le dessert', 'the dessert', N('m', { pic: '🍰', tags: ['gender-agreement'], introducedIn: 'u18.l1' }));
I(U18, 'u18.soupe', 'la soupe', 'the soup', N('f', { pic: '🥣', tags: ['gender-agreement', 'partitive'], introducedIn: 'u18.l1' }));
I(U18, 'u18.frites', 'les frites', 'the fries', N('f', { pl: true, pic: '🍟', tags: ['gender-agreement'], introducedIn: 'u18.l1' }));
I(U18, 'u18.sauce', 'la sauce', 'the sauce', N('f', { pic: '🥫', tags: ['gender-agreement'], introducedIn: 'u18.l1' }));
I(U18, 'u18.boisson', 'la boisson', 'the drink', N('f', { pic: '🥤', tags: ['gender-agreement', 'partitive'], introducedIn: 'u18.l1' }));

I(U18, 'u18.vaisprendre', 'Je vais prendre le plat.', "I'm going to have the main course.", { tags: ['vais-prendre', 'futur-proche'], why: 'To order, use aller in the present + prendre. prendre stays in the infinitive.', introducedIn: 'u18.l2' });
I(U18, 'u18.voudrais', 'Je voudrais la soupe.', "I'd like the soup.", { tags: ['vais-prendre', 'tu-vous'], why: 'Je voudrais is the polite way to order.', introducedIn: 'u18.l2' });
I(U18, 'u18.pourmoi', 'Pour moi, les frites.', 'For me, the fries.', { tags: ['vais-prendre'], introducedIn: 'u18.l2' });
I(U18, 'u18.etpour', 'Et pour vous ?', 'And for you? (polite)', { tags: ['vais-prendre', 'tu-vous', 'question-forms'], introducedIn: 'u18.l2' });
I(U18, 'u18.commeent', "Comme entrée, la soupe.", 'As a starter, the soup.', { tags: ['vais-prendre'], introducedIn: 'u18.l2' });
I(U18, 'u18.commep', 'Comme plat, le poisson.', 'As a main course, the fish.', { tags: ['vais-prendre'], introducedIn: 'u18.l2' });
I(U18, 'u18.deleau', "Je vais prendre de l'eau.", "I'm going to have some water.", { tags: ['vais-prendre', 'partitive'], why: "de l' before a vowel: de l'eau.", introducedIn: 'u18.l2' });
I(U18, 'u18.bonapp', 'Bon appétit !', 'Enjoy your meal!', { tags: ['tu-vous'], introducedIn: 'u18.l2' });

I(U18, 'u18.addition', "l'addition", 'the bill', N('f', { pic: '🧾', tags: ['gender-agreement', 'elision'], introducedIn: 'u18.l3' }));
I(U18, 'u18.addsvp', "L'addition, s'il vous plaît.", 'The bill, please.', { tags: ['tu-vous', 'elision'], introducedIn: 'u18.l3' });
I(U18, 'u18.carteb', 'la carte bancaire', 'the bank card', N('f', { pic: '💳', tags: ['gender-agreement'], introducedIn: 'u18.l3' }));
I(U18, 'u18.especes', 'en espèces', 'in cash', { kind: 'word', tags: ['num-phone-price'], introducedIn: 'u18.l3' });
I(U18, 'u18.pourboire', 'le pourboire', 'the tip', N('m', { pic: '🪙', tags: ['gender-agreement'], introducedIn: 'u18.l3' }));
I(U18, 'u18.compris', 'service compris', 'service included', { kind: 'word', tags: ['num-phone-price'], introducedIn: 'u18.l3' });
I(U18, 'u18.cafait', "Ça fait vingt euros.", "That's twenty euros.", { tags: ['num-phone-price'], introducedIn: 'u18.l3' });
I(U18, 'u18.parcarte', 'Je paie par carte.', 'I pay by card.', { tags: ['num-phone-price'], introducedIn: 'u18.l3' });

I(U18, 'u18.reserver', 'réserver', 'to book', { kind: 'verb', pic: '📞', tags: ['vais-prendre'], introducedIn: 'u18.l4' });
I(U18, 'u18.table', 'une table', 'a table for a meal', N('f', { pic: '🪑', tags: ['gender-agreement'], introducedIn: 'u18.l4' }));
I(U18, 'u18.pourdeux', 'une table pour deux', 'a table for two', { tags: ['vais-prendre', 'gender-agreement'], introducedIn: 'u18.l4' });
I(U18, 'u18.vingth', 'à vingt heures', 'at 8 p.m.', { kind: 'word', tags: ['time-telling'], introducedIn: 'u18.l4' });
I(U18, 'u18.nomali', "au nom d'Ali", "in Ali's name", { tags: ['elision', 'contraction-a'], introducedIn: 'u18.l4' });
I(U18, 'u18.cesoirh', 'ce soir à huit heures', 'this evening at eight', { kind: 'word', tags: ['time-telling', 'futur-proche'], introducedIn: 'u18.l4' });
I(U18, 'u18.note', "C'est noté.", "Noted. You're booked.", { tags: ['vais-prendre'], introducedIn: 'u18.l4' });
I(U18, 'u18.complet', "C'est complet.", "It's fully booked.", { tags: ['vais-prendre'], introducedIn: 'u18.l4' });

I(U18, 'u18.adore', "J'adore le dessert.", 'I love the dessert.', { tags: ['er-endings'], introducedIn: 'u18.l5' });
I(U18, 'u18.deteste', 'Je déteste la sauce.', 'I really dislike the sauce.', { tags: ['er-endings'], introducedIn: 'u18.l5' });
I(U18, 'u18.delicieux', "C'est délicieux.", "It's delicious.", { tags: ['gender-agreement'], why: 'délicieux agrees: délicieux / délicieuse.', introducedIn: 'u18.l5' });
I(U18, 'u18.tresbon', "C'est très bon.", "It's very good.", { tags: ['gender-agreement'], introducedIn: 'u18.l5' });
I(U18, 'u18.sale', "C'est très salé.", "It's very salty.", { tags: ['gender-agreement'], introducedIn: 'u18.l5' });
I(U18, 'u18.autre', 'un autre dessert', 'another dessert', N('m', { tags: ['gender-agreement'], introducedIn: 'u18.l5' }));
I(U18, 'u18.encore', 'Je vais prendre un autre dessert.', "I'm going to have another dessert.", { tags: ['vais-prendre', 'futur-proche'], introducedIn: 'u18.l5' });
I(U18, 'u18.merci2', "Merci, c'est très bon.", "Thanks, it's very good.", { tags: ['tu-vous'], introducedIn: 'u18.l5' });

I(U18, 'u18.bonsoir2', 'Bonsoir, une table pour deux.', 'Good evening, a table for two.', { tags: ['tu-vous', 'vais-prendre'], introducedIn: 'u18.l6' });
I(U18, 'u18.voila2', 'Voilà la carte.', 'Here is the menu.', { tags: ['accents-cedilla'], introducedIn: 'u18.l6' });
I(U18, 'u18.etdel', "Et de l'eau, s'il vous plaît.", 'And some water, please.', { tags: ['partitive', 'tu-vous'], introducedIn: 'u18.l6' });
I(U18, 'u18.aussid', 'Le dessert aussi.', 'The dessert as well.', { tags: ['vais-prendre'], introducedIn: 'u18.l6' });
I(U18, 'u18.parfait', 'Parfait, merci.', 'Perfect, thank you.', { tags: ['tu-vous'], introducedIn: 'u18.l6' });
I(U18, 'u18.voilaserv', 'Voilà. Service compris.', 'Here you are. Service included.', { tags: ['num-phone-price', 'accents-cedilla'], introducedIn: 'u18.l6' });

const unit18 = {
  id: 'u18', title: 'Restaurant', emoji: '🍽️', topic: 'At a restaurant: menu, ordering, the bill, booking a table',
  can: 'Je peux commander un plat, demander l’addition et réserver une table.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'To order: je vais prendre + the dish, or je voudrais + the dish. prendre stays in the infinitive.',
      'Some, not the whole dish: de la soupe, de l’eau. After a negative: pas de viande.',
      'L’addition, s’il vous plaît. Je paie par carte, or en espèces. Service compris means the tip is already in the price.',
      'Booking: je voudrais réserver une table pour deux, ce soir à huit heures, au nom d’Ali.'
    ],
    edito: 'Édito A2 — restaurant (chapter reference only).'
  },
  nodes: [
    {
      id: 'u18.l1', kind: 'lesson', title: 'La carte', topic: 'Dishes and their gender',
      items: ['u18.carte', 'u18.entree', 'u18.plat', 'u18.dessert', 'u18.soupe', 'u18.frites', 'u18.sauce', 'u18.boisson'],
      sentences: [
        { fr: 'Voici la carte.', en: 'Here is the menu.', uses: ['u18.carte'], distract: ['voilà', 'plat'] },
        { fr: "Je prends une entrée et un plat.", en: 'I have a starter and a main course.', uses: ['u18.entree', 'u18.plat'], distract: ['dessert', 'soupe'] },
        { fr: 'La soupe et les frites, s’il vous plaît.', en: 'The soup and the fries, please.', uses: ['u18.soupe', 'u18.frites'], distract: ['sauce', 'boisson'] },
        { fr: 'Je prends le dessert et une boisson.', en: 'I have the dessert and a drink.', uses: ['u18.dessert', 'u18.boisson'], distract: ['sauce', 'carte'] }
      ],
      gaps: [
        { fr: 'Voici la ___.', ans: 'carte', opts: ['plat', 'soupe'], en: 'Here is the menu.', uses: ['u18.carte'], tags: ['gender-agreement'] },
        { fr: 'Je prends une ___.', ans: 'entrée', opts: ['plat', 'dessert'], en: 'I have a starter.', uses: ['u18.entree'], tags: ['gender-agreement'] },
        { fr: 'Je prends le ___.', ans: 'plat', opts: ['soupe', 'sauce'], en: 'I have the main course.', uses: ['u18.plat'], tags: ['gender-agreement'] },
        { fr: 'Je prends le ___.', ans: 'dessert', opts: ['soupe', 'carte'], en: 'I have the dessert.', uses: ['u18.dessert'] },
        { fr: 'Je prends la ___.', ans: 'soupe', opts: ['plat', 'dessert'], en: 'I have the soup.', uses: ['u18.soupe'], tags: ['partitive'] },
        { fr: 'Je prends les ___.', ans: 'frites', opts: ['sauce', 'boisson'], en: 'I have the fries.', uses: ['u18.frites'] },
        { fr: 'Je prends la ___.', ans: 'sauce', opts: ['plat', 'dessert'], en: 'I have the sauce.', uses: ['u18.sauce'], tags: ['gender-agreement'] },
        { fr: 'Je prends une ___.', ans: 'boisson', opts: ['plat', 'dessert'], en: 'I have a drink.', uses: ['u18.boisson'] }
      ],
      chooses: [
        { en: 'Here is the menu.', ans: 'Voici la carte.', opts: ['Voici le carte.', 'Voici la plat.'], uses: ['u18.carte'], tags: ['gender-agreement'] },
        { en: 'I have a starter and a main course.', ans: 'Je prends une entrée et un plat.', opts: ['Je prends un entrée et une plat.', 'Je prends la entrée.'], uses: ['u18.entree', 'u18.plat'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Vous prenez une entrée ?' }], ans: 'Oui, la soupe.', opts: ['Oui, le plat est une boisson.', 'Non, voici la carte.'], uses: ['u18.soupe', 'u18.entree'] },
        { ctx: [{ s: 'Sara', fr: 'Et comme dessert ?' }], ans: 'Je prends le dessert.', opts: ['Je prends la carte.', 'Je prends les frites.'], uses: ['u18.dessert'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'le plat', b: 0 }, { t: 'le dessert', b: 0 }, { t: 'la carte', b: 1 }, { t: 'la soupe', b: 1 }, { t: 'la sauce', b: 1 }, { t: 'la boisson', b: 1 }],
        uses: ['u18.plat', 'u18.dessert', 'u18.carte', 'u18.soupe', 'u18.sauce', 'u18.boisson']
      }],
      speak: ['Voici la carte.', 'Je prends une entrée et un plat.']
    },
    {
      id: 'u18.l2', kind: 'lesson', title: 'Commander', topic: 'je vais prendre, je voudrais',
      items: ['u18.vaisprendre', 'u18.voudrais', 'u18.pourmoi', 'u18.etpour', 'u18.commeent', 'u18.commep', 'u18.deleau', 'u18.bonapp'],
      sentences: [
        { fr: 'Je vais prendre le plat.', en: "I'm going to have the main course.", uses: ['u18.vaisprendre'], distract: ['prends', 'suis'] },
        { fr: 'Je voudrais la soupe.', en: "I'd like the soup.", uses: ['u18.voudrais'], distract: ['veux', 'soupes'] },
        { fr: 'Pour moi, les frites.', en: 'For me, the fries.', uses: ['u18.pourmoi'], distract: ['toi', 'plat'] },
        { fr: "Je vais prendre de l'eau.", en: "I'm going to have some water.", uses: ['u18.deleau'], distract: ['du', 'de la'] }
      ],
      gaps: [
        { fr: 'Je vais ___ le plat.', ans: 'prendre', opts: ['prends', 'pris'], en: "I'm going to have the main course.", uses: ['u18.vaisprendre'], tags: ['vais-prendre'], why: 'After vais, the verb stays in the infinitive.' },
        { fr: 'Je ___ la soupe.', ans: 'voudrais', opts: ['voudrait', 'veux pas'], en: "I'd like the soup.", uses: ['u18.voudrais'], tags: ['vais-prendre'] },
        { fr: 'Pour ___, les frites.', ans: 'moi', opts: ['toi', 'vous'], en: 'For me, the fries.', uses: ['u18.pourmoi'] },
        { fr: 'Et pour ___ ?', ans: 'vous', opts: ['tu', 'moi'], en: 'And for you? (polite)', uses: ['u18.etpour'], tags: ['tu-vous'] },
        { fr: 'Comme ___, la soupe.', ans: 'entrée', opts: ['plat', 'dessert'], en: 'As a starter, the soup.', uses: ['u18.commeent'] },
        { fr: 'Comme plat, le ___.', ans: 'poisson', opts: ['soupe', 'carte'], en: 'As a main course, the fish.', uses: ['u18.commep'] },
        { fr: "Je vais prendre ___ eau.", ans: "de l'", opts: ['du', 'de la'], en: "I'm going to have some water.", uses: ['u18.deleau'], tags: ['partitive'] },
        { fr: 'Bon ___ !', ans: 'appétit', opts: ['soir', 'jour'], en: 'Enjoy your meal!', uses: ['u18.bonapp'] }
      ],
      chooses: [
        { en: "I'm going to have the main course.", ans: 'Je vais prendre le plat.', opts: ['Je vais prends le plat.', 'Je suis prendre le plat.'], uses: ['u18.vaisprendre'], tags: ['vais-prendre'] },
        { en: "I'd like the soup.", ans: 'Je voudrais la soupe.', opts: ['Je voudrais le soupe.', 'Je vais voudrais la soupe.'], uses: ['u18.voudrais'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Et pour vous ?' }], ans: 'Pour moi, les frites.', opts: ['Bon appétit !', 'Voici la carte.'], uses: ['u18.etpour', 'u18.pourmoi'] },
        { ctx: [{ s: 'Sara', fr: 'Tu prends une entrée ?' }], ans: 'Comme entrée, la soupe.', opts: ['Comme plat, le poisson.', 'Bon appétit !'], uses: ['u18.commeent'] }
      ],
      sorts: [{
        q: 'Qui parle ?', buckets: ['le client', 'une formule'], tags: ['vais-prendre'],
        cards: [{ t: 'je vais prendre', b: 0 }, { t: 'je voudrais', b: 0 }, { t: 'pour moi', b: 0 }, { t: 'et pour vous', b: 1 }, { t: 'bon appétit', b: 1 }, { t: "de l'eau", b: 0 }],
        uses: ['u18.vaisprendre', 'u18.voudrais', 'u18.pourmoi', 'u18.etpour', 'u18.bonapp', 'u18.deleau']
      }],
      speak: ['Je vais prendre le plat.', 'Je voudrais la soupe.']
    },
    { id: 'u18.d1', kind: 'drill', title: 'Sprint menu', domain: 'a2menu' },
    {
      id: 'u18.l3', kind: 'lesson', title: 'Addition', topic: 'The bill, card or cash',
      items: ['u18.addition', 'u18.addsvp', 'u18.carteb', 'u18.especes', 'u18.pourboire', 'u18.compris', 'u18.cafait', 'u18.parcarte'],
      sentences: [
        { fr: "L'addition, s'il vous plaît.", en: 'The bill, please.', uses: ['u18.addsvp', 'u18.addition'], distract: ['carte', 'pourboire'] },
        { fr: 'Je paie par carte.', en: 'I pay by card.', uses: ['u18.parcarte', 'u18.carteb'], distract: ['espèces', 'pourboire'] },
        { fr: 'Je paie en espèces.', en: 'I pay in cash.', uses: ['u18.especes'], distract: ['carte', 'service'] },
        { fr: 'Service compris.', en: 'Service included.', uses: ['u18.compris'], distract: ['pourboire', 'addition'] }
      ],
      gaps: [
        { fr: "L'___, s'il vous plaît.", ans: 'addition', opts: ['entrée', 'carte'], en: 'The bill, please.', uses: ['u18.addsvp'], tags: ['tu-vous'] },
        { fr: 'Je paie par ___ bancaire.', ans: 'carte', opts: ['addition', 'pourboire'], en: 'I pay by bank card.', uses: ['u18.carteb', 'u18.parcarte'] },
        { fr: 'Je paie en ___.', ans: 'espèces', opts: ['carte', 'service'], en: 'I pay in cash.', uses: ['u18.especes'], tags: ['num-phone-price'] },
        { fr: 'Le ___ est pour le serveur.', ans: 'pourboire', opts: ['addition', 'plat'], en: 'The tip is for the waiter.', uses: ['u18.pourboire'] },
        { fr: 'Service ___.', ans: 'compris', opts: ['cher', 'complet'], en: 'Service included.', uses: ['u18.compris'] },
        { fr: 'Ça fait vingt ___.', ans: 'euros', opts: ['heures', 'cartes'], en: "That's twenty euros.", uses: ['u18.cafait'], tags: ['num-phone-price'] },
        { fr: 'Je ___ par carte.', ans: 'paie', opts: ['paye pas', 'paies'], en: 'I pay by card.', uses: ['u18.parcarte'] },
        { fr: "L'addition, s'il ___ plaît.", ans: 'vous', opts: ['tu', 'nous'], en: 'The bill, please. (polite)', uses: ['u18.addsvp'], tags: ['tu-vous'] }
      ],
      chooses: [
        { en: 'The bill, please.', ans: "L'addition, s'il vous plaît.", opts: ["La addition, s'il te plaît.", "L'addition, s'il vous plait pas."], uses: ['u18.addsvp'], tags: ['elision', 'tu-vous'] },
        { en: 'I pay in cash.', ans: 'Je paie en espèces.', opts: ['Je paie en carte.', 'Je paie à espèces.'], uses: ['u18.especes'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Vous payez comment ?' }], ans: 'Je paie par carte.', opts: ['Je paie par soupe.', "L'entrée, s'il vous plaît."], uses: ['u18.parcarte'] },
        { ctx: [{ s: 'Serveur', fr: 'Ça fait vingt euros.' }], ans: 'Service compris ?', opts: ['Bon appétit !', 'Une table pour deux.'], uses: ['u18.cafait', 'u18.compris'] }
      ],
      sorts: [{
        q: 'Comment on paie ?', buckets: ['carte', 'espèces'], tags: ['num-phone-price'],
        cards: [{ t: 'par carte', b: 0 }, { t: 'la carte bancaire', b: 0 }, { t: 'en espèces', b: 1 }, { t: 'le pourboire', b: 1 }, { t: "l'addition", b: 0 }, { t: 'service compris', b: 0 }],
        uses: ['u18.parcarte', 'u18.carteb', 'u18.especes', 'u18.pourboire', 'u18.addition', 'u18.compris']
      }],
      speak: ["L'addition, s'il vous plaît.", 'Je paie par carte.']
    },
    {
      id: 'u18.l4', kind: 'lesson', title: 'Réserver', topic: 'Book a table',
      items: ['u18.reserver', 'u18.table', 'u18.pourdeux', 'u18.vingth', 'u18.nomali', 'u18.cesoirh', 'u18.note', 'u18.complet'],
      sentences: [
        { fr: 'Je voudrais réserver une table.', en: "I'd like to book a table.", uses: ['u18.reserver', 'u18.table'], distract: ['note', 'complet'] },
        { fr: 'Une table pour deux, ce soir à huit heures.', en: 'A table for two, this evening at eight.', uses: ['u18.pourdeux', 'u18.cesoirh'], distract: ['vingt', 'nom'] },
        { fr: "Au nom d'Ali.", en: "In Ali's name.", uses: ['u18.nomali'], distract: ['de Ali', 'à le'] },
        { fr: "C'est noté.", en: "Noted. You're booked.", uses: ['u18.note'], distract: ['complet', 'carte'] }
      ],
      gaps: [
        { fr: 'Je voudrais ___ une table.', ans: 'réserver', opts: ['réservé', 'réserverai'], en: "I'd like to book a table.", uses: ['u18.reserver'], tags: ['vais-prendre'] },
        { fr: 'Une ___ pour deux.', ans: 'table', opts: ['carte', 'soupe'], en: 'A table for two.', uses: ['u18.pourdeux', 'u18.table'] },
        { fr: 'Ce soir à ___ heures.', ans: 'huit', opts: ['vingt', 'deux'], en: 'This evening at eight.', uses: ['u18.cesoirh'], tags: ['time-telling'] },
        { fr: 'À ___ heures.', ans: 'vingt', opts: ['huit', 'deux'], en: 'At 8 p.m. (official time).', uses: ['u18.vingth'], tags: ['time-telling'], why: '20:00 is vingt heures. Huit heures is 8 a.m. or the 12-hour evening.' },
        { fr: "Au nom ___ Ali.", ans: "d'", opts: ['de', 'du'], en: "In Ali's name.", uses: ['u18.nomali'], tags: ['elision'] },
        { fr: "C'est ___.", ans: 'noté', opts: ['noter', 'notez'], en: "Noted. You're booked.", uses: ['u18.note'] },
        { fr: "C'est ___.", ans: 'complet', opts: ['noté', 'cher'], en: "It's fully booked.", uses: ['u18.complet'] },
        { fr: 'Je voudrais réserver ___ table pour deux.', ans: 'une', opts: ['un', 'la'], en: "I'd like to book a table for two.", uses: ['u18.table'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: "I'd like to book a table for two.", ans: 'Je voudrais réserver une table pour deux.', opts: ['Je voudrais réserver un table pour deux.', 'Je vais réserverai une table.'], uses: ['u18.reserver', 'u18.pourdeux'], tags: ['vais-prendre'] },
        { en: "In Ali's name.", ans: "Au nom d'Ali.", opts: ["Au nom de Ali.", "À le nom d'Ali."], uses: ['u18.nomali'], tags: ['elision', 'contraction-a'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Pour combien de personnes ?' }], ans: 'Une table pour deux.', opts: ["C'est complet.", 'Je paie par carte.'], uses: ['u18.pourdeux'] },
        { ctx: [{ s: 'Serveur', fr: 'Ce soir à huit heures, au nom d’Ali. C’est noté.' }], ans: 'Merci beaucoup.', opts: ["C'est complet.", 'Bon appétit !'], uses: ['u18.note', 'u18.nomali'] }
      ],
      sorts: [{
        q: 'Réservé ou pas ?', buckets: ['oui', 'non'], tags: ['vais-prendre'],
        cards: [{ t: "c'est noté", b: 0 }, { t: 'une table pour deux', b: 0 }, { t: 'à vingt heures', b: 0 }, { t: "c'est complet", b: 1 }, { t: 'ce soir', b: 0 }, { t: 'pas de table', b: 1 }],
        uses: ['u18.note', 'u18.pourdeux', 'u18.vingth', 'u18.complet', 'u18.cesoirh']
      }],
      speak: ['Je voudrais réserver une table.', "Au nom d'Ali."]
    },
    {
      id: 'u18.l5', kind: 'lesson', title: 'Les goûts', topic: 'Love it or not',
      items: ['u18.adore', 'u18.deteste', 'u18.delicieux', 'u18.tresbon', 'u18.sale', 'u18.autre', 'u18.encore', 'u18.merci2'],
      sentences: [
        { fr: "J'adore le dessert.", en: 'I love the dessert.', uses: ['u18.adore'], distract: ['déteste', 'bon'] },
        { fr: 'Je déteste la sauce.', en: 'I really dislike the sauce.', uses: ['u18.deteste'], distract: ['adore', 'soupe'] },
        { fr: "C'est délicieux.", en: "It's delicious.", uses: ['u18.delicieux'], distract: ['salé', 'bon'] },
        { fr: 'Je vais prendre un autre dessert.', en: "I'm going to have another dessert.", uses: ['u18.encore', 'u18.autre'], distract: ['même', 'plat'] }
      ],
      gaps: [
        { fr: "J'___ le dessert.", ans: 'adore', opts: ['adorez', 'adiré'], en: 'I love the dessert.', uses: ['u18.adore'], tags: ['er-endings'] },
        { fr: 'Je ___ la sauce.', ans: 'déteste', opts: ['détestes', 'adore'], en: 'I really dislike the sauce.', uses: ['u18.deteste'] },
        { fr: "C'est ___.", ans: 'délicieux', opts: ['délicieuse', 'salé'], en: "It's delicious. (said of le dessert)", uses: ['u18.delicieux'], tags: ['gender-agreement'], why: 'dessert is masculine, so délicieux.' },
        { fr: "C'est très ___.", ans: 'bon', opts: ['bonne', 'bons'], en: "It's very good.", uses: ['u18.tresbon'], tags: ['gender-agreement'] },
        { fr: "C'est très ___.", ans: 'salé', opts: ['salée', 'sucré'], en: "It's very salty.", uses: ['u18.sale'] },
        { fr: 'Je vais prendre un ___ dessert.', ans: 'autre', opts: ['autres', 'même'], en: "I'm going to have another dessert.", uses: ['u18.autre', 'u18.encore'] },
        { fr: 'Merci, c’est très ___.', ans: 'bon', opts: ['bonne', 'bien'], en: "Thanks, it's very good.", uses: ['u18.merci2'] },
        { fr: "J'adore ___ dessert.", ans: 'le', opts: ['la', 'les'], en: 'I love the dessert.', uses: ['u18.adore'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'I love the dessert.', ans: "J'adore le dessert.", opts: ["J'adore la dessert.", "J'adore le soupe."], uses: ['u18.adore'], tags: ['gender-agreement'] },
        { en: "It's delicious.", ans: "C'est délicieux.", opts: ["C'est délicieuse.", "Il est délicieux le sauce."], uses: ['u18.delicieux'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu aimes le dessert ?' }], ans: "Oui, j'adore le dessert.", opts: ['Je déteste la sauce.', "C'est très salé."], uses: ['u18.adore'] },
        { ctx: [{ s: 'Serveur', fr: 'Ça vous plaît ?' }], ans: "Merci, c'est très bon.", opts: ['Je déteste la sauce.', "L'addition, s'il vous plaît."], uses: ['u18.merci2', 'u18.tresbon'] }
      ],
      sorts: [{
        q: 'Positif ou négatif ?', buckets: ['positif', 'négatif'], tags: ['er-endings'],
        cards: [{ t: "j'adore", b: 0 }, { t: "c'est délicieux", b: 0 }, { t: "c'est très bon", b: 0 }, { t: 'je déteste', b: 1 }, { t: "c'est très salé", b: 1 }, { t: 'un autre', b: 0 }],
        uses: ['u18.adore', 'u18.delicieux', 'u18.tresbon', 'u18.deteste', 'u18.sale', 'u18.autre']
      }],
      speak: ["J'adore le dessert.", "C'est délicieux."]
    },
    {
      id: 'u18.l6', kind: 'story', title: 'Le dîner', topic: 'Sara and Ali order a meal',
      items: ['u18.bonsoir2', 'u18.voila2', 'u18.etdel', 'u18.aussid', 'u18.parfait', 'u18.voilaserv'],
      sentences: [
        { fr: 'Bonsoir, une table pour deux.', en: 'Good evening, a table for two.', uses: ['u18.bonsoir2'], distract: ['bonjour', 'trois'] },
        { fr: 'Voilà la carte.', en: 'Here is the menu.', uses: ['u18.voila2'], distract: ['voici', 'addition'] },
        { fr: "Et de l'eau, s'il vous plaît.", en: 'And some water, please.', uses: ['u18.etdel'], distract: ['du', 'vin'] },
        { fr: 'Voilà. Service compris.', en: 'Here you are. Service included.', uses: ['u18.voilaserv'], distract: ['pourboire', 'noté'] }
      ],
      gaps: [
        { fr: 'Bonsoir, une table pour ___.', ans: 'deux', opts: ['trois', 'vous'], en: 'Good evening, a table for two.', uses: ['u18.bonsoir2'] },
        { fr: '___ la carte.', ans: 'Voilà', opts: ['Voici', 'Bonjour'], en: 'Here is the menu.', uses: ['u18.voila2'], tags: ['accents-cedilla'] },
        { fr: "Et ___ eau, s'il vous plaît.", ans: "de l'", opts: ['du', 'de la'], en: 'And some water, please.', uses: ['u18.etdel'], tags: ['partitive'] },
        { fr: 'Le dessert ___.', ans: 'aussi', opts: ['non', 'pas'], en: 'The dessert as well.', uses: ['u18.aussid'] },
        { fr: '___, merci.', ans: 'Parfait', opts: ['Complet', 'Salé'], en: 'Perfect, thank you.', uses: ['u18.parfait'] },
        { fr: 'Service ___.', ans: 'compris', opts: ['cher', 'noté'], en: 'Service included.', uses: ['u18.voilaserv'] }
      ],
      replies: [
        { ctx: [{ s: 'Serveur', fr: 'Bonsoir. Une table pour deux ?' }], ans: 'Oui, s’il vous plaît.', opts: ["C'est complet.", 'Je paie en espèces.'], uses: ['u18.bonsoir2'] },
        { ctx: [{ s: 'Serveur', fr: 'Voilà. Service compris.' }], ans: 'Parfait, merci.', opts: ["C'est très salé.", 'Je déteste la sauce.'], uses: ['u18.voilaserv', 'u18.parfait'] }
      ],
      story: {
        title: 'Le dîner de Sara et Ali',
        lines: [
          { s: 'Serveur', fr: 'Bonsoir. Une table pour deux ?', en: 'Good evening. A table for two?' },
          { s: 'Ali', fr: 'Oui, s’il vous plaît.', en: 'Yes, please.' },
          { s: 'Serveur', fr: 'Voilà la carte.', en: 'Here is the menu.' },
          { s: 'Sara', fr: 'Je vais prendre la soupe.', en: "I'm going to have the soup." },
          { s: 'Ali', fr: "Pour moi, le plat. Et de l'eau, s'il vous plaît.", en: 'For me, the main course. And some water, please.' },
          { s: 'Sara', fr: 'Le dessert aussi.', en: 'The dessert as well.' },
          { s: 'Ali', fr: "L'addition, s'il vous plaît.", en: 'The bill, please.' },
          { s: 'Serveur', fr: 'Voilà. Service compris.', en: 'Here you are. Service included.' }
        ],
        qs: [
          { q: 'Que prend Sara en premier ?', ans: 'La soupe.', opts: ['Le plat.', 'Les frites.'], lines: [3] },
          { q: 'Que prend Ali avec le plat ?', ans: "De l'eau.", opts: ['Du vin.', 'La soupe.'], lines: [4] },
          { q: 'Le service est compris ?', ans: 'Oui.', opts: ['Non.', 'Ali paie le pourboire en plus.'], lines: [7] }
        ]
      },
      speak: ['Bonsoir, une table pour deux.', 'Voilà la carte.']
    },
    { id: 'u18.d2', kind: 'drill', title: 'Sprint note', domain: 'a2note' },
    { id: 'u18.cp', kind: 'checkpoint', title: 'Boss table' }
  ]
};

/* ============ UNIT 19 — Vêtements et courses ============ */
const U19 = 'u19';

I(U19, 'u19.pantalon', 'le pantalon', 'the trousers', N('m', { pic: '👖', tags: ['gender-agreement', 'demonstratif'], introducedIn: 'u19.l1' }));
I(U19, 'u19.chemise', 'la chemise', 'the shirt', N('f', { pic: '👔', tags: ['gender-agreement'], introducedIn: 'u19.l1' }));
I(U19, 'u19.robe', 'la robe', 'the dress', N('f', { pic: '👗', tags: ['gender-agreement', 'adj-colour-agreement'], introducedIn: 'u19.l1' }));
I(U19, 'u19.jupe', 'la jupe', 'the skirt', N('f', { pic: '🩳', tags: ['gender-agreement'], introducedIn: 'u19.l1' }));
I(U19, 'u19.manteau', 'le manteau', 'the coat', N('m', { pic: '🧥', tags: ['gender-agreement'], introducedIn: 'u19.l1' }));
I(U19, 'u19.chaussures', 'les chaussures', 'the shoes', N('f', { pl: true, pic: '👟', tags: ['gender-agreement'], introducedIn: 'u19.l1' }));
I(U19, 'u19.pull', 'le pull', 'the sweater', N('m', { pic: '🧶', tags: ['gender-agreement'], introducedIn: 'u19.l1' }));
I(U19, 'u19.veste', 'la veste', 'the jacket', N('f', { pic: '🧥', tags: ['gender-agreement'], introducedIn: 'u19.l1' }));

I(U19, 'u19.taille', 'la taille', 'the clothing size', N('f', { tags: ['gender-agreement', 'trop-assez'], introducedIn: 'u19.l2' }));
I(U19, 'u19.pointure', 'la pointure', 'the shoe size', N('f', { tags: ['gender-agreement'], introducedIn: 'u19.l2' }));
I(U19, 'u19.tropgrand', "C'est trop grand.", "It's too big.", { tags: ['trop-assez', 'gender-agreement'], why: 'trop + adjective. The adjective still agrees: trop grande for a dress.', introducedIn: 'u19.l2' });
I(U19, 'u19.troppetit', "C'est trop petit.", "It's too small.", { tags: ['trop-assez', 'gender-agreement'], introducedIn: 'u19.l2' });
I(U19, 'u19.assez', "C'est assez grand.", "It's big enough.", { tags: ['trop-assez'], introducedIn: 'u19.l2' });
I(U19, 'u19.moyenne', 'une taille moyenne', 'a medium size', { tags: ['gender-agreement', 'trop-assez'], introducedIn: 'u19.l2' });
I(U19, 'u19.du40', 'Je fais du 40.', 'I take a size 40.', { tags: ['num-phone-price', 'partitive'], why: 'Clothes and shoes: je fais du + the number.', introducedIn: 'u19.l2' });
I(U19, 'u19.entro', 'En trop grand.', 'In a size that’s too big.', { tags: ['trop-assez'], introducedIn: 'u19.l2' });

I(U19, 'u19.ce', 'ce', 'this (masculine, before a consonant)', { kind: 'word', tags: ['demonstratif'], why: 'ce + masculine noun starting with a consonant: ce pantalon.', introducedIn: 'u19.l3' });
I(U19, 'u19.cet', 'cet', 'this (masculine, before a vowel)', { kind: 'word', tags: ['demonstratif'], why: 'cet before a masculine noun starting with a vowel or a silent h: cet imperméable.', introducedIn: 'u19.l3' });
I(U19, 'u19.cette', 'cette', 'this (feminine)', { kind: 'word', tags: ['demonstratif'], introducedIn: 'u19.l3' });
I(U19, 'u19.ces', 'ces', 'these', { kind: 'word', tags: ['demonstratif'], introducedIn: 'u19.l3' });
I(U19, 'u19.cepant', 'ce pantalon', 'these trousers / this pair', { tags: ['demonstratif'], introducedIn: 'u19.l3' });
I(U19, 'u19.cetimp', 'cet imperméable', 'this raincoat', N('m', { pic: '☔', tags: ['demonstratif', 'gender-agreement'], introducedIn: 'u19.l3' }));
I(U19, 'u19.cetter', 'cette robe', 'this dress', { tags: ['demonstratif', 'gender-agreement'], introducedIn: 'u19.l3' });
I(U19, 'u19.cesch', 'ces chaussures', 'these shoes', { tags: ['demonstratif'], introducedIn: 'u19.l3' });

I(U19, 'u19.essayer', 'essayer', 'to try on', { kind: 'verb', pic: '🪞', tags: ['demonstratif'], introducedIn: 'u19.l4' });
I(U19, 'u19.peuxess', "Je peux l'essayer ?", 'Can I try it on?', { tags: ['verb-forms', 'pron-cod'], why: "peux + infinitive. l' replaces the thing you try on.", introducedIn: 'u19.l4' });
I(U19, 'u19.cabine', 'la cabine', 'the fitting room', N('f', { pic: '🚪', tags: ['gender-agreement'], introducedIn: 'u19.l4' }));
I(U19, 'u19.cava2', 'Ça me va.', 'It fits me.', { tags: ['pron-cod'], introducedIn: 'u19.l4' });
I(U19, 'u19.cavapas', 'Ça ne me va pas.', "It doesn't fit me.", { tags: ['pron-cod', 'neg-ne-pas'], introducedIn: 'u19.l4' });
I(U19, 'u19.autret', 'une autre taille', 'another size', { tags: ['trop-assez', 'gender-agreement'], introducedIn: 'u19.l4' });
I(U19, 'u19.enbleu', 'en bleu', 'in blue', { kind: 'word', tags: ['adj-colour-agreement'], introducedIn: 'u19.l4' });
I(U19, 'u19.prendsv', 'Je prends cette veste.', "I'll take this jacket.", { tags: ['demonstratif'], introducedIn: 'u19.l4' });

I(U19, 'u19.soldes', 'les soldes', 'the sales', N('m', { pl: true, pic: '🏷️', tags: ['gender-agreement'], why: 'soldes is masculine plural.', introducedIn: 'u19.l5' }));
I(U19, 'u19.ensolde', 'en solde', 'on sale', { kind: 'word', tags: ['trop-assez'], introducedIn: 'u19.l5' });
I(U19, 'u19.tropcher', "C'est trop cher.", "It's too expensive.", { tags: ['trop-assez', 'gender-agreement'], why: 'cher agrees: trop chère for a feminine noun.', introducedIn: 'u19.l5' });
I(U19, 'u19.reduc', 'une réduction', 'a discount', N('f', { pic: '💸', tags: ['gender-agreement'], introducedIn: 'u19.l5' }));
I(U19, 'u19.pascher', "Ce n'est pas cher.", "It's not expensive.", { tags: ['trop-assez', 'neg-ne-pas'], introducedIn: 'u19.l5' });
I(U19, 'u19.prendsm', 'Je prends le manteau.', "I'll take the coat.", { tags: ['gender-agreement'], introducedIn: 'u19.l5' });
I(U19, 'u19.moins20', 'moins vingt pour cent', '20 percent off', { tags: ['num-phone-price', 'comparatif'], introducedIn: 'u19.l5' });
I(U19, 'u19.regarde', 'Je regarde, merci.', "I'm just looking, thanks.", { tags: ['tu-vous'], introducedIn: 'u19.l5' });

I(U19, 'u19.vendeuse', 'la vendeuse', 'the saleswoman', N('f', { pic: '🛍️', tags: ['gender-agreement'], introducedIn: 'u19.l6' }));
I(U19, 'u19.regarder2', 'Je peux regarder ?', 'May I have a look?', { tags: ['verb-forms', 'tu-vous'], introducedIn: 'u19.l6' });
I(U19, 'u19.oucab', 'Où est la cabine ?', 'Where is the fitting room?', { tags: ['question-words', 'prep-place'], introducedIn: 'u19.l6' });
I(U19, 'u19.plusgrand', 'Vous l’avez en plus grand ?', 'Do you have it in a bigger size?', { tags: ['comparatif', 'tu-vous'], introducedIn: 'u19.l6' });
I(U19, 'u19.leprends', 'D’accord, je le prends.', "All right, I'll take it.", { tags: ['pron-cod'], why: 'le replaces a masculine thing: le manteau → je le prends.', introducedIn: 'u19.l6' });
I(U19, 'u19.ensch', 'Je cherche des chaussures.', "I'm looking for shoes.", { tags: ['gender-agreement'], introducedIn: 'u19.l6' });

const unit19 = {
  id: 'u19', title: 'Vêtements et courses', emoji: '👗', topic: 'Clothes, sizes, ce/cet/cette/ces, the sales',
  can: 'Je peux demander une taille, essayer un vêtement et parler des soldes.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'ce + masculine consonant (ce pantalon), cet + masculine vowel (cet imperméable), cette + feminine (cette robe), ces + plural (ces chaussures).',
      'trop + adjective = too. assez + adjective = enough. The adjective still agrees: une robe trop grande, un manteau trop cher.',
      'Je peux l’essayer ? Ça me va. Ça ne me va pas. La cabine is the fitting room.',
      'les soldes is masculine plural. en solde, une réduction, moins vingt pour cent.'
    ],
    edito: 'Édito A2 — vêtements (chapter reference only).'
  },
  nodes: [
    {
      id: 'u19.l1', kind: 'lesson', title: 'Vêtements', topic: 'Clothes and gender',
      items: ['u19.pantalon', 'u19.chemise', 'u19.robe', 'u19.jupe', 'u19.manteau', 'u19.chaussures', 'u19.pull', 'u19.veste'],
      sentences: [
        { fr: 'Je porte un pantalon et une chemise.', en: 'I wear trousers and a shirt.', uses: ['u19.pantalon', 'u19.chemise'], distract: ['robe', 'jupe'] },
        { fr: 'La robe et la jupe sont noires.', en: 'The dress and the skirt are black.', uses: ['u19.robe', 'u19.jupe'], distract: ['manteau', 'pull'] },
        { fr: 'Je prends le manteau et le pull.', en: 'I take the coat and the sweater.', uses: ['u19.manteau', 'u19.pull'], distract: ['veste', 'chemise'] },
        { fr: 'Les chaussures et la veste sont ici.', en: 'The shoes and the jacket are here.', uses: ['u19.chaussures', 'u19.veste'], distract: ['robe', 'jupe'] }
      ],
      gaps: [
        { fr: 'Je porte un ___.', ans: 'pantalon', opts: ['chemise', 'robe'], en: 'I wear trousers.', uses: ['u19.pantalon'], tags: ['gender-agreement'] },
        { fr: 'Je porte une ___.', ans: 'chemise', opts: ['pantalon', 'manteau'], en: 'I wear a shirt.', uses: ['u19.chemise'], tags: ['gender-agreement'] },
        { fr: 'Elle porte une ___.', ans: 'robe', opts: ['pantalon', 'pull'], en: 'She wears a dress.', uses: ['u19.robe'] },
        { fr: 'Elle porte une ___.', ans: 'jupe', opts: ['manteau', 'pull'], en: 'She wears a skirt.', uses: ['u19.jupe'] },
        { fr: 'Je prends le ___.', ans: 'manteau', opts: ['robe', 'jupe'], en: 'I take the coat.', uses: ['u19.manteau'] },
        { fr: 'Je prends les ___.', ans: 'chaussures', opts: ['robe', 'veste'], en: 'I take the shoes.', uses: ['u19.chaussures'] },
        { fr: 'Je prends le ___.', ans: 'pull', opts: ['robe', 'jupe'], en: 'I take the sweater.', uses: ['u19.pull'] },
        { fr: 'Je prends la ___.', ans: 'veste', opts: ['pantalon', 'pull'], en: 'I take the jacket.', uses: ['u19.veste'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'I wear trousers and a shirt.', ans: 'Je porte un pantalon et une chemise.', opts: ['Je porte une pantalon et un chemise.', 'Je porte le robe.'], uses: ['u19.pantalon', 'u19.chemise'], tags: ['gender-agreement'] },
        { en: 'The dress and the skirt are black.', ans: 'La robe et la jupe sont noires.', opts: ['La robe et la jupe sont noirs.', 'Le robe est noire.'], uses: ['u19.robe', 'u19.jupe'], tags: ['adj-colour-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu portes quoi ?' }], ans: 'Un pantalon et une chemise.', opts: ['Une robe noire, non.', 'Les frites.'], uses: ['u19.pantalon', 'u19.chemise'] },
        { ctx: [{ s: 'Sara', fr: 'Et le manteau ?' }], ans: 'Je prends le manteau et le pull.', opts: ['Je prends la jupe.', 'La sauce est ici.'], uses: ['u19.manteau', 'u19.pull'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'le pantalon', b: 0 }, { t: 'le manteau', b: 0 }, { t: 'le pull', b: 0 }, { t: 'la robe', b: 1 }, { t: 'la jupe', b: 1 }, { t: 'la veste', b: 1 }],
        uses: ['u19.pantalon', 'u19.manteau', 'u19.pull', 'u19.robe', 'u19.jupe', 'u19.veste']
      }],
      speak: ['Je porte un pantalon et une chemise.', 'La robe et la jupe sont noires.']
    },
    {
      id: 'u19.l2', kind: 'lesson', title: 'Tailles', topic: 'trop, assez, sizes',
      items: ['u19.taille', 'u19.pointure', 'u19.tropgrand', 'u19.troppetit', 'u19.assez', 'u19.moyenne', 'u19.du40', 'u19.entro'],
      sentences: [
        { fr: "C'est trop grand.", en: "It's too big.", uses: ['u19.tropgrand'], distract: ['petit', 'assez'] },
        { fr: "C'est trop petit.", en: "It's too small.", uses: ['u19.troppetit'], distract: ['grand', 'cher'] },
        { fr: "C'est assez grand.", en: "It's big enough.", uses: ['u19.assez'], distract: ['trop', 'petit'] },
        { fr: 'Je fais du 40.', en: 'I take a size 40.', uses: ['u19.du40', 'u19.taille'], distract: ['pointure', '38'] }
      ],
      gaps: [
        { fr: "C'est ___ grand.", ans: 'trop', opts: ['assez', 'très pas'], en: "It's too big.", uses: ['u19.tropgrand'], tags: ['trop-assez'] },
        { fr: "C'est trop ___.", ans: 'petit', opts: ['petite', 'grand'], en: "It's too small. (masculine)", uses: ['u19.troppetit'], tags: ['gender-agreement'] },
        { fr: "C'est ___ grand.", ans: 'assez', opts: ['trop', 'moins'], en: "It's big enough.", uses: ['u19.assez'], tags: ['trop-assez'] },
        { fr: 'Quelle ___ ?', ans: 'taille', opts: ['pointure', 'robe'], en: 'What size? (clothes)', uses: ['u19.taille'] },
        { fr: 'Quelle ___ ?', ans: 'pointure', opts: ['taille', 'veste'], en: 'What size? (shoes)', uses: ['u19.pointure'] },
        { fr: 'Une taille ___.', ans: 'moyenne', opts: ['moyen', 'grande'], en: 'A medium size.', uses: ['u19.moyenne'], tags: ['gender-agreement'], why: 'taille is feminine: moyenne.' },
        { fr: 'Je fais ___ 40.', ans: 'du', opts: ['de la', 'de le'], en: 'I take a size 40.', uses: ['u19.du40'], tags: ['partitive'] },
        { fr: 'La robe est trop ___.', ans: 'grande', opts: ['grand', 'grands'], en: 'The dress is too big.', uses: ['u19.tropgrand'], tags: ['trop-assez', 'gender-agreement'] }
      ],
      chooses: [
        { en: 'The dress is too big.', ans: 'La robe est trop grande.', opts: ['La robe est trop grand.', 'La robe est assez petite trop.'], uses: ['u19.tropgrand'], tags: ['trop-assez', 'gender-agreement'] },
        { en: "It's big enough.", ans: "C'est assez grand.", opts: ["C'est trop assez grand.", "C'est assez grande."], uses: ['u19.assez'], tags: ['trop-assez'] }
      ],
      replies: [
        { ctx: [{ s: 'Vendeuse', fr: 'Ça va, cette taille ?' }], ans: "Non, c'est trop grand.", opts: ["Oui, c'est trop petit.", 'Je fais du 40, non.'], uses: ['u19.tropgrand'] },
        { ctx: [{ s: 'Vendeuse', fr: 'Quelle pointure ?' }], ans: 'Je fais du 40.', opts: ['Une taille moyenne.', "C'est assez grand."], uses: ['u19.pointure', 'u19.du40'] }
      ],
      sorts: [{
        q: 'Trop ou assez ?', buckets: ['trop', 'assez'], tags: ['trop-assez'],
        cards: [{ t: 'trop grand', b: 0 }, { t: 'trop petit', b: 0 }, { t: 'trop cher', b: 0 }, { t: 'assez grand', b: 1 }, { t: 'assez petit', b: 1 }, { t: 'taille moyenne', b: 1 }],
        uses: ['u19.tropgrand', 'u19.troppetit', 'u19.assez', 'u19.moyenne']
      }],
      speak: ["C'est trop grand.", 'Je fais du 40.']
    },
    { id: 'u19.d1', kind: 'drill', title: 'Sprint taille', domain: 'a2taille' },
    {
      id: 'u19.l3', kind: 'lesson', title: 'Ce, cette', topic: 'ce, cet, cette, ces',
      items: ['u19.ce', 'u19.cet', 'u19.cette', 'u19.ces', 'u19.cepant', 'u19.cetimp', 'u19.cetter', 'u19.cesch'],
      sentences: [
        { fr: 'Je prends ce pantalon.', en: 'I take this pair of trousers.', uses: ['u19.cepant', 'u19.ce'], distract: ['cette', 'ces'] },
        { fr: 'Je prends cet imperméable.', en: 'I take this raincoat.', uses: ['u19.cetimp', 'u19.cet'], distract: ['ce', 'cette'] },
        { fr: 'Je prends cette robe.', en: 'I take this dress.', uses: ['u19.cetter', 'u19.cette'], distract: ['ce', 'cet'] },
        { fr: 'Je prends ces chaussures.', en: 'I take these shoes.', uses: ['u19.cesch', 'u19.ces'], distract: ['ce', 'cette'] }
      ],
      gaps: [
        { fr: 'Je prends ___ pantalon.', ans: 'ce', opts: ['cet', 'cette'], en: 'I take this pair of trousers.', uses: ['u19.cepant'], tags: ['demonstratif'] },
        { fr: 'Je prends ___ imperméable.', ans: 'cet', opts: ['ce', 'cette'], en: 'I take this raincoat.', uses: ['u19.cetimp'], tags: ['demonstratif'], why: 'imperméable starts with a vowel, so cet.' },
        { fr: 'Je prends ___ robe.', ans: 'cette', opts: ['ce', 'cet'], en: 'I take this dress.', uses: ['u19.cetter'], tags: ['demonstratif'] },
        { fr: 'Je prends ___ chaussures.', ans: 'ces', opts: ['ce', 'cette'], en: 'I take these shoes.', uses: ['u19.cesch'], tags: ['demonstratif'] },
        { fr: '___ chemise est bleue.', ans: 'Cette', opts: ['Ce', 'Cet'], en: 'This shirt is blue.', uses: ['u19.cette'], tags: ['demonstratif', 'adj-colour-agreement'] },
        { fr: '___ pull est noir.', ans: 'Ce', opts: ['Cette', 'Cet'], en: 'This sweater is black.', uses: ['u19.ce'], tags: ['demonstratif'] },
        { fr: '___ homme a un manteau.', ans: 'Cet', opts: ['Ce', 'Cette'], en: 'This man has a coat.', uses: ['u19.cet'], tags: ['demonstratif'], why: 'homme starts with a silent h, so cet.' },
        { fr: '___ vestes sont noires.', ans: 'Ces', opts: ['Ce', 'Cette'], en: 'These jackets are black.', uses: ['u19.ces'], tags: ['demonstratif'] }
      ],
      chooses: [
        { en: 'I take this raincoat.', ans: 'Je prends cet imperméable.', opts: ['Je prends ce imperméable.', 'Je prends cette imperméable.'], uses: ['u19.cetimp'], tags: ['demonstratif'] },
        { en: 'I take this dress.', ans: 'Je prends cette robe.', opts: ['Je prends ce robe.', 'Je prends cet robe.'], uses: ['u19.cetter'], tags: ['demonstratif'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu prends quelle robe ?' }], ans: 'Je prends cette robe.', opts: ['Je prends ce robe.', 'Je prends ces robe.'], uses: ['u19.cetter'] },
        { ctx: [{ s: 'Marc', fr: 'Et les chaussures ?' }], ans: 'Je prends ces chaussures.', opts: ['Je prends cette chaussures.', 'Je prends ce chaussures.'], uses: ['u19.cesch'] }
      ],
      sorts: [{
        q: 'ce, cette ou ces ?', buckets: ['ce / cet', 'cette', 'ces'], tags: ['demonstratif'],
        cards: [{ t: '… pantalon', b: 0 }, { t: '… imperméable', b: 0 }, { t: '… robe', b: 1 }, { t: '… jupe', b: 1 }, { t: '… chaussures', b: 2 }, { t: '… vestes', b: 2 }],
        uses: ['u19.ce', 'u19.cet', 'u19.cette', 'u19.ces']
      }],
      speak: ['Je prends ce pantalon.', 'Je prends cette robe.']
    },
    {
      id: 'u19.l4', kind: 'lesson', title: 'La cabine', topic: 'Try it on',
      items: ['u19.essayer', 'u19.peuxess', 'u19.cabine', 'u19.cava2', 'u19.cavapas', 'u19.autret', 'u19.enbleu', 'u19.prendsv'],
      conj: ['pouvoir'],
      sentences: [
        { fr: "Je peux l'essayer ?", en: 'Can I try it on?', uses: ['u19.peuxess', 'u19.essayer'], distract: ['essaie', 'peut'] },
        { fr: 'Où est la cabine ?', en: 'Where is the fitting room?', uses: ['u19.cabine'], distract: ['taille', 'veste'] },
        { fr: 'Ça me va.', en: 'It fits me.', uses: ['u19.cava2'], distract: ['pas', 'te'] },
        { fr: 'Je prends cette veste.', en: "I'll take this jacket.", uses: ['u19.prendsv'], distract: ['ce', 'pull'] }
      ],
      gaps: [
        { fr: 'Je peux l’___ ?', ans: 'essayer', opts: ['essaie', 'essayé'], en: 'Can I try it on?', uses: ['u19.peuxess'], tags: ['verb-forms'], why: 'After peux, use the infinitive.' },
        { fr: 'Je ___ l’essayer ?', ans: 'peux', opts: ['peut', 'pouvez'], en: 'Can I try it on?', uses: ['u19.peuxess'], tags: ['verb-forms'] },
        { fr: 'Où est la ___ ?', ans: 'cabine', opts: ['taille', 'carte'], en: 'Where is the fitting room?', uses: ['u19.cabine'] },
        { fr: 'Ça ___ va.', ans: 'me', opts: ['te', 'se'], en: 'It fits me.', uses: ['u19.cava2'] },
        { fr: 'Ça ne me va ___.', ans: 'pas', opts: ['plus', 'rien'], en: "It doesn't fit me.", uses: ['u19.cavapas'], tags: ['neg-ne-pas'] },
        { fr: 'Vous avez une autre ___ ?', ans: 'taille', opts: ['pointure', 'cabine'], en: 'Do you have another size?', uses: ['u19.autret'], tags: ['trop-assez'] },
        { fr: 'Je le veux en ___.', ans: 'bleu', opts: ['bleue', 'bleus'], en: 'I want it in blue.', uses: ['u19.enbleu'], tags: ['adj-colour-agreement'], why: 'After en, the colour stays masculine singular: en bleu.' },
        { fr: 'Je prends ___ veste.', ans: 'cette', opts: ['ce', 'cet'], en: "I'll take this jacket.", uses: ['u19.prendsv'], tags: ['demonstratif'] }
      ],
      chooses: [
        { en: 'Can I try it on?', ans: "Je peux l'essayer ?", opts: ["Je peux l'essaie ?", "Je peux l'essayé ?"], uses: ['u19.peuxess'], tags: ['verb-forms'] },
        { en: "It doesn't fit me.", ans: 'Ça ne me va pas.', opts: ['Ça me va pas.', 'Ça ne va me pas.'], uses: ['u19.cavapas'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Vendeuse', fr: 'Vous voulez l’essayer ?' }], ans: 'Oui, où est la cabine ?', opts: ['Non, ça me va pas la cabine.', 'Je fais du 40 la carte.'], uses: ['u19.cabine', 'u19.essayer'] },
        { ctx: [{ s: 'Léa', fr: 'Alors, la veste ?' }], ans: 'Ça me va. Je prends cette veste.', opts: ['Ça ne me va pas, je la prends.', 'En bleu, non merci la soupe.'], uses: ['u19.cava2', 'u19.prendsv'] }
      ],
      sorts: [{
        q: 'Ça va ou pas ?', buckets: ['oui', 'non'], tags: ['pron-cod'],
        cards: [{ t: 'ça me va', b: 0 }, { t: 'je prends cette veste', b: 0 }, { t: 'en bleu', b: 0 }, { t: 'ça ne me va pas', b: 1 }, { t: 'trop petit', b: 1 }, { t: 'une autre taille', b: 1 }],
        uses: ['u19.cava2', 'u19.prendsv', 'u19.enbleu', 'u19.cavapas', 'u19.autret']
      }],
      speak: ["Je peux l'essayer ?", 'Ça me va.']
    },
    {
      id: 'u19.l5', kind: 'lesson', title: 'Soldes', topic: 'Sales and prices',
      items: ['u19.soldes', 'u19.ensolde', 'u19.tropcher', 'u19.reduc', 'u19.pascher', 'u19.prendsm', 'u19.moins20', 'u19.regarde'],
      sentences: [
        { fr: 'Le manteau est en solde.', en: 'The coat is on sale.', uses: ['u19.ensolde', 'u19.soldes'], distract: ['cher', 'réduction'] },
        { fr: "C'est trop cher.", en: "It's too expensive.", uses: ['u19.tropcher'], distract: ['pas', 'grand'] },
        { fr: "Ce n'est pas cher.", en: "It's not expensive.", uses: ['u19.pascher'], distract: ['trop', 'solde'] },
        { fr: 'Moins vingt pour cent.', en: '20 percent off.', uses: ['u19.moins20', 'u19.reduc'], distract: ['trente', 'euros'] }
      ],
      gaps: [
        { fr: 'Pendant les ___.', ans: 'soldes', opts: ['solde', 'réductions'], en: 'During the sales.', uses: ['u19.soldes'], tags: ['gender-agreement'] },
        { fr: 'Le pull est en ___.', ans: 'solde', opts: ['soldes', 'cher'], en: 'The sweater is on sale.', uses: ['u19.ensolde'] },
        { fr: "C'est trop ___.", ans: 'cher', opts: ['chère', 'chers'], en: "It's too expensive. (masculine)", uses: ['u19.tropcher'], tags: ['trop-assez'] },
        { fr: 'La robe est trop ___.', ans: 'chère', opts: ['cher', 'chères'], en: 'The dress is too expensive.', uses: ['u19.tropcher'], tags: ['gender-agreement', 'trop-assez'] },
        { fr: 'Il y a une ___.', ans: 'réduction', opts: ['réduit', 'cher'], en: 'There is a discount.', uses: ['u19.reduc'] },
        { fr: "Ce n'est ___ cher.", ans: 'pas', opts: ['plus', 'trop'], en: "It's not expensive.", uses: ['u19.pascher'], tags: ['neg-ne-pas'] },
        { fr: 'Je prends le ___.', ans: 'manteau', opts: ['robe', 'jupe'], en: "I'll take the coat.", uses: ['u19.prendsm'] },
        { fr: 'Moins vingt pour ___.', ans: 'cent', opts: ['cents', 'euros'], en: '20 percent off.', uses: ['u19.moins20'], tags: ['num-phone-price'] }
      ],
      chooses: [
        { en: 'The dress is too expensive.', ans: 'La robe est trop chère.', opts: ['La robe est trop cher.', 'La robe est trop chers.'], uses: ['u19.tropcher'], tags: ['trop-assez', 'gender-agreement'] },
        { en: "It's not expensive.", ans: "Ce n'est pas cher.", opts: ["Ce n'est pas chère.", "C'est ne pas cher."], uses: ['u19.pascher'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Vendeuse', fr: 'Il est en solde, moins vingt pour cent.' }], ans: 'Je prends le manteau.', opts: ['Je regarde, merci.', "C'est trop cher, je le prends."], uses: ['u19.prendsm', 'u19.moins20'] },
        { ctx: [{ s: 'Léa', fr: 'Tu l’achètes ?' }], ans: 'Non, je regarde, merci.', opts: ['Oui, c’est trop cher.', 'Moins vingt pour cent, non merci la soupe.'], uses: ['u19.regarde'] }
      ],
      sorts: [{
        q: 'Bon prix ou trop cher ?', buckets: ['bon prix', 'trop cher'], tags: ['trop-assez'],
        cards: [{ t: 'en solde', b: 0 }, { t: 'une réduction', b: 0 }, { t: 'pas cher', b: 0 }, { t: 'trop cher', b: 1 }, { t: 'trop chère', b: 1 }, { t: 'moins vingt pour cent', b: 0 }],
        uses: ['u19.ensolde', 'u19.reduc', 'u19.pascher', 'u19.tropcher', 'u19.moins20']
      }],
      speak: ["C'est trop cher.", 'Le manteau est en solde.']
    },
    {
      id: 'u19.l6', kind: 'story', title: 'Les soldes', topic: 'Léa tries a coat in the sales',
      items: ['u19.vendeuse', 'u19.regarder2', 'u19.oucab', 'u19.plusgrand', 'u19.leprends', 'u19.ensch'],
      sentences: [
        { fr: 'Je peux regarder ?', en: 'May I have a look?', uses: ['u19.regarder2'], distract: ['regardez', 'voir'] },
        { fr: 'Où est la cabine ?', en: 'Where is the fitting room?', uses: ['u19.oucab'], distract: ['taille', 'carte'] },
        { fr: 'Vous l’avez en plus grand ?', en: 'Do you have it in a bigger size?', uses: ['u19.plusgrand'], distract: ['petit', 'moins'] },
        { fr: 'D’accord, je le prends.', en: "All right, I'll take it.", uses: ['u19.leprends'], distract: ['la', 'les'] }
      ],
      gaps: [
        { fr: 'La ___ m’aide.', ans: 'vendeuse', opts: ['vendeur', 'cabine'], en: 'The saleswoman helps me.', uses: ['u19.vendeuse'], tags: ['gender-agreement'] },
        { fr: 'Je peux ___ ?', ans: 'regarder', opts: ['regarde', 'regardé'], en: 'May I have a look?', uses: ['u19.regarder2'] },
        { fr: 'Où est la ___ ?', ans: 'cabine', opts: ['taille', 'veste'], en: 'Where is the fitting room?', uses: ['u19.oucab'] },
        { fr: 'Vous l’avez en plus ___ ?', ans: 'grand', opts: ['grande', 'petit'], en: 'Do you have it in a bigger size?', uses: ['u19.plusgrand'], tags: ['comparatif'] },
        { fr: 'D’accord, je ___ prends.', ans: 'le', opts: ['la', 'les'], en: "All right, I'll take it. (the coat)", uses: ['u19.leprends'], tags: ['pron-cod'] },
        { fr: 'Je cherche des ___.', ans: 'chaussures', opts: ['robe', 'manteau'], en: "I'm looking for shoes.", uses: ['u19.ensch'] }
      ],
      replies: [
        { ctx: [{ s: 'Vendeuse', fr: 'Je peux vous aider ?' }], ans: 'Je peux regarder ?', opts: ['D’accord, je le prends.', 'Où est la soupe ?'], uses: ['u19.regarder2', 'u19.vendeuse'] },
        { ctx: [{ s: 'Vendeuse', fr: 'Oui, en plus grand. La cabine est ici.' }], ans: 'D’accord, je le prends.', opts: ['Je cherche des chaussures, non.', 'Vous l’avez en plus grand ?'], uses: ['u19.leprends', 'u19.plusgrand'] }
      ],
      story: {
        title: 'Léa et le manteau',
        lines: [
          { s: 'Léa', fr: 'Bonjour. Je cherche des chaussures.', en: "Hello. I'm looking for shoes." },
          { s: 'Vendeuse', fr: 'Bien sûr. Je peux vous aider ?', en: 'Of course. Can I help you?' },
          { s: 'Léa', fr: 'Je peux regarder ? Et ce manteau est en solde ?', en: 'May I have a look? And is this coat on sale?' },
          { s: 'Vendeuse', fr: 'Oui. Moins vingt pour cent.', en: 'Yes. 20 percent off.' },
          { s: 'Léa', fr: 'Vous l’avez en plus grand ?', en: 'Do you have it in a bigger size?' },
          { s: 'Vendeuse', fr: 'Oui. La cabine est à droite.', en: 'Yes. The fitting room is on the right.' },
          { s: 'Léa', fr: 'Ça me va. D’accord, je le prends.', en: "It fits. All right, I'll take it." }
        ],
        qs: [
          { q: 'Le manteau est en solde ?', ans: 'Oui, moins vingt pour cent.', opts: ['Non.', 'Il est trop cher.'], lines: [3] },
          { q: 'Léa veut quelle taille ?', ans: 'Plus grand.', opts: ['Plus petit.', 'Une pointure 40.'], lines: [4] },
          { q: 'Elle prend le manteau ?', ans: 'Oui.', opts: ['Non.', 'Elle prend les chaussures seulement.'], lines: [6] }
        ]
      },
      speak: ['Je peux regarder ?', 'D’accord, je le prends.']
    },
    { id: 'u19.d2', kind: 'drill', title: 'Sprint ce', domain: 'a2ce' },
    { id: 'u19.cp', kind: 'checkpoint', title: 'Boss soldes' }
  ]
};

/* ============ UNIT 20 — Corps et santé ============ */
const U20 = 'u20';

I(U20, 'u20.tete', 'la tête', 'the head', N('f', { pic: '🗣️', tags: ['gender-agreement', 'mal-a'], introducedIn: 'u20.l1' }));
I(U20, 'u20.bras', 'le bras', 'the arm', N('m', { pic: '💪', tags: ['gender-agreement', 'mal-a'], introducedIn: 'u20.l1' }));
I(U20, 'u20.jambe', 'la jambe', 'the leg', N('f', { pic: '🦵', tags: ['gender-agreement', 'mal-a'], introducedIn: 'u20.l1' }));
I(U20, 'u20.dos', 'le dos', 'the back', N('m', { pic: '🔙', tags: ['gender-agreement', 'mal-a'], introducedIn: 'u20.l1' }));
I(U20, 'u20.ventre', 'le ventre', 'the stomach', N('m', { pic: '🫃', tags: ['gender-agreement', 'mal-a'], introducedIn: 'u20.l1' }));
I(U20, 'u20.gorge', 'la gorge', 'the throat', N('f', { pic: '🗣️', tags: ['gender-agreement', 'mal-a'], introducedIn: 'u20.l1' }));
I(U20, 'u20.main', 'la main', 'the hand', N('f', { pic: '✋', tags: ['gender-agreement'], introducedIn: 'u20.l1' }));
I(U20, 'u20.pied', 'le pied', 'the foot', N('m', { pic: '🦶', tags: ['gender-agreement'], introducedIn: 'u20.l1' }));

I(U20, 'u20.maltete', "J'ai mal à la tête.", 'My head hurts.', { tags: ['mal-a'], why: 'avoir mal à + the body part. à + la stays à la.', introducedIn: 'u20.l2' });
I(U20, 'u20.maldos', "J'ai mal au dos.", 'My back hurts.', { tags: ['mal-a', 'contraction-a'], why: 'à + le = au: au dos, au ventre.', introducedIn: 'u20.l2' });
I(U20, 'u20.maljambes', "J'ai mal aux jambes.", 'My legs hurt.', { tags: ['mal-a', 'contraction-a'], why: 'à + les = aux.', introducedIn: 'u20.l2' });
I(U20, 'u20.malgorge', "J'ai mal à la gorge.", 'My throat hurts.', { tags: ['mal-a'], introducedIn: 'u20.l2' });
I(U20, 'u20.malventre', "J'ai mal au ventre.", 'My stomach hurts.', { tags: ['mal-a', 'contraction-a'], introducedIn: 'u20.l2' });
I(U20, 'u20.maldents', "J'ai mal aux dents.", 'My teeth hurt.', { tags: ['mal-a', 'contraction-a'], introducedIn: 'u20.l2' });
I(U20, 'u20.depuisq', 'Depuis quand ?', 'Since when?', { tags: ['mal-a', 'question-words'], introducedIn: 'u20.l2' });
I(U20, 'u20.unpeu', 'un peu', 'a little', { kind: 'word', tags: ['mal-a'], introducedIn: 'u20.l2' });

I(U20, 'u20.chezmed', 'Je vais chez le médecin.', "I'm going to the doctor's.", { tags: ['work-prep', 'futur-proche'], introducedIn: 'u20.l3' });
I(U20, 'u20.cabinet', 'le cabinet', "the doctor's office", N('m', { pic: '🏥', tags: ['gender-agreement'], introducedIn: 'u20.l3' }));
I(U20, 'u20.fievre', 'la fièvre', 'a fever', N('f', { pic: '🌡️', tags: ['gender-agreement'], introducedIn: 'u20.l3' }));
I(U20, 'u20.toux', 'la toux', 'a cough', N('f', { pic: '🤧', tags: ['gender-agreement'], introducedIn: 'u20.l3' }));
I(U20, 'u20.malade', 'malade', 'ill', { kind: 'word', tags: ['gender-agreement'], why: 'malade is the same for a man or a woman.', introducedIn: 'u20.l3' });
I(U20, 'u20.grave', "C'est grave ?", 'Is it serious?', { tags: ['question-forms'], introducedIn: 'u20.l3' });
I(U20, 'u20.repos', 'Vous avez besoin de repos.', 'You need rest. (polite)', { tags: ['tu-vous'], introducedIn: 'u20.l3' });
I(U20, 'u20.bouche', 'Ouvrez la bouche.', 'Open your mouth. (polite)', { tags: ['imperatif', 'tu-vous'], introducedIn: 'u20.l3' });

I(U20, 'u20.pharmacie', 'la pharmacie', 'the pharmacy', N('f', { pic: '💊', tags: ['gender-agreement'], introducedIn: 'u20.l4' }));
I(U20, 'u20.medicament', 'le médicament', 'the medicine', N('m', { pic: '💊', tags: ['gender-agreement'], introducedIn: 'u20.l4' }));
I(U20, 'u20.ordonnance', "l'ordonnance", 'the prescription', N('f', { pic: '📄', tags: ['gender-agreement', 'elision'], introducedIn: 'u20.l4' }));
I(U20, 'u20.sirop', 'le sirop', 'the syrup', N('m', { pic: '🍼', tags: ['gender-agreement'], introducedIn: 'u20.l4' }));
I(U20, 'u20.comprime', 'le comprimé', 'the tablet', N('m', { pic: '⚪', tags: ['gender-agreement'], introducedIn: 'u20.l4' }));
I(U20, 'u20.boite', 'une boîte', 'a box', N('f', { pic: '📦', tags: ['gender-agreement'], introducedIn: 'u20.l4' }));
I(U20, 'u20.toutesles', 'toutes les huit heures', 'every eight hours', { kind: 'word', tags: ['time-telling'], introducedIn: 'u20.l4' });
I(U20, 'u20.pharmacien', 'le pharmacien', 'the pharmacist (man)', N('m', { pic: '👨‍⚕️', tags: ['gender-agreement', 'job-no-article'], introducedIn: 'u20.l4' }));

I(U20, 'u20.ilfaut', 'Il faut rester au lit.', 'You have to stay in bed.', { tags: ['il-faut'], why: 'il faut + infinitive, with no de.', introducedIn: 'u20.l5' });
I(U20, 'u20.ilfautp', 'Il faut prendre le sirop.', 'You need to take the syrup.', { tags: ['il-faut'], introducedIn: 'u20.l5' });
I(U20, 'u20.ilfautb', "Il faut boire de l'eau.", 'You need to drink some water.', { tags: ['il-faut', 'partitive'], introducedIn: 'u20.l5' });
I(U20, 'u20.tudois', 'Tu dois te reposer.', 'You must rest. (friend)', { tags: ['il-faut', 'pronominal'], why: 'devoir + infinitive. tu dois, vous devez, je dois.', introducedIn: 'u20.l5' });
I(U20, 'u20.vousdevez', 'Vous devez rester au lit.', 'You must stay in bed. (polite)', { tags: ['il-faut', 'tu-vous'], introducedIn: 'u20.l5' });
I(U20, 'u20.jedois', 'Je dois voir le médecin.', 'I must see the doctor.', { tags: ['il-faut'], introducedIn: 'u20.l5' });
I(U20, 'u20.nefaut', 'Il ne faut pas sortir.', 'You must not go out.', { tags: ['il-faut', 'neg-ne-pas'], why: 'The negative wraps faut: il ne faut pas + infinitive.', introducedIn: 'u20.l5' });
I(U20, 'u20.pasdevoir', 'Tu ne dois pas travailler.', 'You must not work.', { tags: ['il-faut', 'neg-ne-pas'], introducedIn: 'u20.l5' });

I(U20, 'u20.bonjourdr', 'Bonjour, docteur.', 'Hello, doctor.', { tags: ['tu-vous'], introducedIn: 'u20.l6' });
I(U20, 'u20.questce', "Qu'est-ce qui ne va pas ?", "What's wrong?", { tags: ['question-forms'], introducedIn: 'u20.l6' });
I(U20, 'u20.depuis2', 'Depuis hier soir.', 'Since yesterday evening.', { tags: ['mal-a'], introducedIn: 'u20.l6' });
I(U20, 'u20.daccord2', "D'accord, docteur.", 'All right, doctor.', { tags: ['tu-vous'], introducedIn: 'u20.l6' });
I(U20, 'u20.merci4', 'Merci, docteur.', 'Thank you, doctor.', { tags: ['tu-vous'], introducedIn: 'u20.l6' });
I(U20, 'u20.reposez', 'Reposez-vous.', 'Rest. (polite)', { tags: ['imperatif', 'pronominal'], introducedIn: 'u20.l6' });

const unit20 = {
  id: 'u20', title: 'Corps et santé', emoji: '🩺', topic: 'Body, pain, the doctor, the pharmacy, il faut',
  can: 'Je peux dire où j’ai mal, aller chez le médecin et comprendre il faut.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'avoir mal à + the part: à la tête, au dos (à + le), aux jambes (à + les).',
      'Chez le médecin: la fièvre, la toux, depuis quand. Ouvrez la bouche is a polite order.',
      'À la pharmacie: une ordonnance, un médicament, un sirop, un comprimé.',
      'il faut + infinitive (no de). devoir agrees: je dois, tu dois, vous devez. Negative: il ne faut pas sortir.'
    ],
    edito: 'Édito A2 — santé (chapter reference only).'
  },
  nodes: [
    {
      id: 'u20.l1', kind: 'lesson', title: 'Le corps', topic: 'Body parts and gender',
      items: ['u20.tete', 'u20.bras', 'u20.jambe', 'u20.dos', 'u20.ventre', 'u20.gorge', 'u20.main', 'u20.pied'],
      sentences: [
        { fr: "J'ai mal à la tête et à la gorge.", en: 'My head and my throat hurt.', uses: ['u20.tete', 'u20.gorge'], distract: ['dos', 'bras'] },
        { fr: 'Le bras et la main sont ici.', en: 'The arm and the hand are here.', uses: ['u20.bras', 'u20.main'], distract: ['jambe', 'pied'] },
        { fr: "J'ai mal à la jambe.", en: 'My leg hurts.', uses: ['u20.jambe'], distract: ['bras', 'dos'] },
        { fr: "J'ai mal au dos et au ventre.", en: 'My back and my stomach hurt.', uses: ['u20.dos', 'u20.ventre'], distract: ['tête', 'pied'] }
      ],
      gaps: [
        { fr: 'La ___ fait mal.', ans: 'tête', opts: ['bras', 'dos'], en: 'The head hurts.', uses: ['u20.tete'], tags: ['gender-agreement'] },
        { fr: 'Le ___ est long.', ans: 'bras', opts: ['jambe', 'main'], en: 'The arm is long.', uses: ['u20.bras'] },
        { fr: 'La ___ est longue.', ans: 'jambe', opts: ['bras', 'pied'], en: 'The leg is long.', uses: ['u20.jambe'], tags: ['gender-agreement'] },
        { fr: 'Le ___ fait mal.', ans: 'dos', opts: ['tête', 'gorge'], en: 'The back hurts.', uses: ['u20.dos'] },
        { fr: 'Le ___ fait mal.', ans: 'ventre', opts: ['gorge', 'main'], en: 'The stomach hurts.', uses: ['u20.ventre'] },
        { fr: 'La ___ fait mal.', ans: 'gorge', opts: ['dos', 'bras'], en: 'The throat hurts.', uses: ['u20.gorge'] },
        { fr: 'La ___ est petite.', ans: 'main', opts: ['bras', 'pied'], en: 'The hand is small.', uses: ['u20.main'], tags: ['gender-agreement'] },
        { fr: 'Le ___ est grand.', ans: 'pied', opts: ['main', 'tête'], en: 'The foot is big.', uses: ['u20.pied'] }
      ],
      chooses: [
        { en: 'My head and my throat hurt.', ans: "J'ai mal à la tête et à la gorge.", opts: ["J'ai mal au tête et au gorge.", "J'ai mal à le tête."], uses: ['u20.tete', 'u20.gorge'], tags: ['mal-a'] },
        { en: 'The arm and the hand are here.', ans: 'Le bras et la main sont ici.', opts: ['La bras et le main sont ici.', 'Le jambe est ici.'], uses: ['u20.bras', 'u20.main'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu as mal où ?' }], ans: "J'ai mal à la tête.", opts: ["J'ai mal au tête.", 'Le pied est une main.'], uses: ['u20.tete'] },
        { ctx: [{ s: 'Marc', fr: 'Et le dos ?' }], ans: "Oui, j'ai mal au dos.", opts: ["Oui, j'ai mal à le dos.", "Non, j'ai mal à la main seulement."], uses: ['u20.dos'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'le bras', b: 0 }, { t: 'le dos', b: 0 }, { t: 'le pied', b: 0 }, { t: 'la tête', b: 1 }, { t: 'la jambe', b: 1 }, { t: 'la main', b: 1 }],
        uses: ['u20.bras', 'u20.dos', 'u20.pied', 'u20.tete', 'u20.jambe', 'u20.main']
      }],
      speak: ["J'ai mal à la tête et à la gorge.", 'Le bras et la main sont ici.']
    },
    {
      id: 'u20.l2', kind: 'lesson', title: "J'ai mal", topic: 'avoir mal à',
      items: ['u20.maltete', 'u20.maldos', 'u20.maljambes', 'u20.malgorge', 'u20.malventre', 'u20.maldents', 'u20.depuisq', 'u20.unpeu'],
      sentences: [
        { fr: "J'ai mal à la tête.", en: 'My head hurts.', uses: ['u20.maltete'], distract: ['au', 'aux'] },
        { fr: "J'ai mal au dos.", en: 'My back hurts.', uses: ['u20.maldos'], distract: ['à la', 'aux'] },
        { fr: "J'ai mal aux jambes.", en: 'My legs hurt.', uses: ['u20.maljambes'], distract: ['à la', 'au'] },
        { fr: 'Depuis quand ?', en: 'Since when?', uses: ['u20.depuisq'], distract: ['où', 'qui'] }
      ],
      gaps: [
        { fr: "J'ai mal ___ la tête.", ans: 'à', opts: ['au', 'aux'], en: 'My head hurts.', uses: ['u20.maltete'], tags: ['mal-a'] },
        { fr: "J'ai mal ___ dos.", ans: 'au', opts: ['à la', 'aux'], en: 'My back hurts.', uses: ['u20.maldos'], tags: ['mal-a', 'contraction-a'] },
        { fr: "J'ai mal ___ jambes.", ans: 'aux', opts: ['au', 'à la'], en: 'My legs hurt.', uses: ['u20.maljambes'], tags: ['mal-a'] },
        { fr: "J'ai mal à la ___.", ans: 'gorge', opts: ['dos', 'ventre'], en: 'My throat hurts.', uses: ['u20.malgorge'] },
        { fr: "J'ai mal au ___.", ans: 'ventre', opts: ['tête', 'gorge'], en: 'My stomach hurts.', uses: ['u20.malventre'] },
        { fr: "J'ai mal aux ___.", ans: 'dents', opts: ['tête', 'dos'], en: 'My teeth hurt.', uses: ['u20.maldents'] },
        { fr: 'Depuis ___ ?', ans: 'quand', opts: ['où', 'qui'], en: 'Since when?', uses: ['u20.depuisq'], tags: ['question-words'] },
        { fr: "J'ai mal, un ___.", ans: 'peu', opts: ['trop', 'très'], en: 'It hurts a little.', uses: ['u20.unpeu'] }
      ],
      chooses: [
        { en: 'My back hurts.', ans: "J'ai mal au dos.", opts: ["J'ai mal à le dos.", "J'ai mal à la dos."], uses: ['u20.maldos'], tags: ['mal-a', 'contraction-a'] },
        { en: 'My legs hurt.', ans: "J'ai mal aux jambes.", opts: ["J'ai mal à les jambes.", "J'ai mal au jambes."], uses: ['u20.maljambes'], tags: ['mal-a'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu as mal où ?' }], ans: "J'ai mal à la tête.", opts: ["J'ai mal au tête.", 'Depuis quand ?'], uses: ['u20.maltete'] },
        { ctx: [{ s: 'Marc', fr: 'Depuis quand ?' }], ans: 'Depuis hier, un peu.', opts: ["J'ai mal à le dos.", 'Ouvrez la bouche.'], uses: ['u20.depuisq', 'u20.unpeu'] }
      ],
      sorts: [{
        q: 'à la, au ou aux ?', buckets: ['à la', 'au', 'aux'], tags: ['mal-a'],
        cards: [{ t: '… la tête', b: 0 }, { t: '… la gorge', b: 0 }, { t: '… le dos', b: 1 }, { t: '… le ventre', b: 1 }, { t: '… les jambes', b: 2 }, { t: '… les dents', b: 2 }],
        uses: ['u20.maltete', 'u20.malgorge', 'u20.maldos', 'u20.malventre', 'u20.maljambes', 'u20.maldents']
      }],
      speak: ["J'ai mal à la tête.", "J'ai mal au dos."]
    },
    { id: 'u20.d1', kind: 'drill', title: 'Sprint mal', domain: 'a2mal' },
    {
      id: 'u20.l3', kind: 'lesson', title: 'Docteur', topic: 'At the doctor',
      items: ['u20.chezmed', 'u20.cabinet', 'u20.fievre', 'u20.toux', 'u20.malade', 'u20.grave', 'u20.repos', 'u20.bouche'],
      sentences: [
        { fr: 'Je vais chez le médecin.', en: "I'm going to the doctor's.", uses: ['u20.chezmed'], distract: ['à le', 'dans'] },
        { fr: "J'ai de la fièvre et de la toux.", en: 'I have a fever and a cough.', uses: ['u20.fievre', 'u20.toux'], distract: ['malade', 'repos'] },
        { fr: 'Je suis malade.', en: 'I am ill.', uses: ['u20.malade'], distract: ['ai', 'grave'] },
        { fr: 'Ouvrez la bouche.', en: 'Open your mouth.', uses: ['u20.bouche'], distract: ['ouvre', 'ferme'] }
      ],
      gaps: [
        { fr: 'Je vais ___ le médecin.', ans: 'chez', opts: ['à', 'dans'], en: "I'm going to the doctor's.", uses: ['u20.chezmed'], tags: ['work-prep'] },
        { fr: 'Le ___ est ouvert.', ans: 'cabinet', opts: ['fièvre', 'toux'], en: "The doctor's office is open.", uses: ['u20.cabinet'] },
        { fr: "J'ai de la ___.", ans: 'fièvre', opts: ['toux', 'malade'], en: 'I have a fever.', uses: ['u20.fievre'], tags: ['partitive'] },
        { fr: "J'ai de la ___.", ans: 'toux', opts: ['fièvre', 'repos'], en: 'I have a cough.', uses: ['u20.toux'] },
        { fr: 'Je suis ___.', ans: 'malade', opts: ['malades', 'fièvre'], en: 'I am ill.', uses: ['u20.malade'] },
        { fr: "C'est ___ ?", ans: 'grave', opts: ['malade', 'ouvert'], en: 'Is it serious?', uses: ['u20.grave'] },
        { fr: 'Vous avez besoin de ___.', ans: 'repos', opts: ['fièvre', 'toux'], en: 'You need rest.', uses: ['u20.repos'] },
        { fr: '___ la bouche.', ans: 'Ouvrez', opts: ['Ouvre', 'Ouvrons'], en: 'Open your mouth. (polite)', uses: ['u20.bouche'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: "I'm going to the doctor's.", ans: 'Je vais chez le médecin.', opts: ['Je vais à le médecin.', 'Je vais dans le médecin.'], uses: ['u20.chezmed'], tags: ['work-prep'] },
        { en: 'I have a fever and a cough.', ans: "J'ai de la fièvre et de la toux.", opts: ["J'ai du fièvre et du toux.", "J'ai la fièvre de."], uses: ['u20.fievre', 'u20.toux'], tags: ['partitive'] }
      ],
      replies: [
        { ctx: [{ s: 'Médecin', fr: "Qu'est-ce qui ne va pas ?" }], ans: "J'ai de la fièvre. Je suis malade.", opts: ['Ouvrez la bouche.', 'Le cabinet est un sirop.'], uses: ['u20.fievre', 'u20.malade'] },
        { ctx: [{ s: 'Médecin', fr: "Ce n'est pas grave." }], ans: 'Vous avez besoin de repos.', opts: ["C'est grave ?", 'Je vais chez le médecin.'], uses: ['u20.repos', 'u20.grave'] }
      ],
      sorts: [{
        q: 'Le patient ou le médecin ?', buckets: ['patient', 'médecin'], tags: ['tu-vous'],
        cards: [{ t: 'je suis malade', b: 0 }, { t: "j'ai de la fièvre", b: 0 }, { t: "c'est grave ?", b: 0 }, { t: 'ouvrez la bouche', b: 1 }, { t: 'besoin de repos', b: 1 }, { t: 'le cabinet', b: 1 }],
        uses: ['u20.malade', 'u20.fievre', 'u20.grave', 'u20.bouche', 'u20.repos', 'u20.cabinet']
      }],
      speak: ['Je vais chez le médecin.', 'Je suis malade.']
    },
    {
      id: 'u20.l4', kind: 'lesson', title: 'Pharmacie', topic: 'Medicine and the prescription',
      items: ['u20.pharmacie', 'u20.medicament', 'u20.ordonnance', 'u20.sirop', 'u20.comprime', 'u20.boite', 'u20.toutesles', 'u20.pharmacien'],
      sentences: [
        { fr: 'Je vais à la pharmacie.', en: "I'm going to the pharmacy.", uses: ['u20.pharmacie'], distract: ['chez', 'au'] },
        { fr: "Voici l'ordonnance.", en: 'Here is the prescription.', uses: ['u20.ordonnance'], distract: ['sirop', 'boîte'] },
        { fr: 'Je prends le sirop et un comprimé.', en: 'I take the syrup and a tablet.', uses: ['u20.sirop', 'u20.comprime'], distract: ['boîte', 'pharmacien'] },
        { fr: 'Toutes les huit heures.', en: 'Every eight hours.', uses: ['u20.toutesles'], distract: ['six', 'jours'] }
      ],
      gaps: [
        { fr: 'Je vais à la ___.', ans: 'pharmacie', opts: ['ordonnance', 'fièvre'], en: "I'm going to the pharmacy.", uses: ['u20.pharmacie'] },
        { fr: 'Le ___ est ici.', ans: 'médicament', opts: ['pharmacie', 'toux'], en: 'The medicine is here.', uses: ['u20.medicament'] },
        { fr: "Voici l'___.", ans: 'ordonnance', opts: ['sirop', 'boîte'], en: 'Here is the prescription.', uses: ['u20.ordonnance'], tags: ['elision'] },
        { fr: 'Je prends le ___.', ans: 'sirop', opts: ['comprimé', 'boîte'], en: 'I take the syrup.', uses: ['u20.sirop'] },
        { fr: 'Je prends un ___.', ans: 'comprimé', opts: ['sirop', 'ordonnance'], en: 'I take a tablet.', uses: ['u20.comprime'] },
        { fr: 'Une ___ de comprimés.', ans: 'boîte', opts: ['sirop', 'pharmacie'], en: 'A box of tablets.', uses: ['u20.boite'] },
        { fr: 'Toutes les ___ heures.', ans: 'huit', opts: ['deux', 'boîte'], en: 'Every eight hours.', uses: ['u20.toutesles'], tags: ['time-telling'] },
        { fr: 'Le ___ prépare le sirop.', ans: 'pharmacien', opts: ['médecin', 'malade'], en: 'The pharmacist prepares the syrup.', uses: ['u20.pharmacien'] }
      ],
      chooses: [
        { en: 'Here is the prescription.', ans: "Voici l'ordonnance.", opts: ["Voici la ordonnance.", "Voici le ordonnance."], uses: ['u20.ordonnance'], tags: ['elision', 'gender-agreement'] },
        { en: "I'm going to the pharmacy.", ans: 'Je vais à la pharmacie.', opts: ['Je vais au pharmacie.', 'Je vais chez la pharmacie.'], uses: ['u20.pharmacie'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Pharmacien', fr: 'Vous avez une ordonnance ?' }], ans: "Oui, voici l'ordonnance.", opts: ['Non, je suis la pharmacie.', 'Toutes les huit têtes.'], uses: ['u20.ordonnance'] },
        { ctx: [{ s: 'Pharmacien', fr: 'Un comprimé toutes les huit heures.' }], ans: 'D’accord. Et le sirop ?', opts: ['Je vais chez le médecin.', "J'ai mal au dos."], uses: ['u20.comprime', 'u20.toutesles', 'u20.sirop'] }
      ],
      sorts: [{
        q: 'Où est-ce ?', buckets: ['pharmacie', 'médecin'], tags: ['gender-agreement'],
        cards: [{ t: 'le médicament', b: 0 }, { t: "l'ordonnance", b: 0 }, { t: 'le sirop', b: 0 }, { t: 'la fièvre', b: 1 }, { t: 'la toux', b: 1 }, { t: 'le cabinet', b: 1 }],
        uses: ['u20.medicament', 'u20.ordonnance', 'u20.sirop', 'u20.fievre', 'u20.toux', 'u20.cabinet']
      }],
      speak: ['Je vais à la pharmacie.', "Voici l'ordonnance."]
    },
    {
      id: 'u20.l5', kind: 'lesson', title: 'Il faut', topic: 'il faut and devoir',
      items: ['u20.ilfaut', 'u20.ilfautp', 'u20.ilfautb', 'u20.tudois', 'u20.vousdevez', 'u20.jedois', 'u20.nefaut', 'u20.pasdevoir'],
      conj: ['devoir'],
      sentences: [
        { fr: 'Il faut rester au lit.', en: 'You have to stay in bed.', uses: ['u20.ilfaut'], distract: ['de', 'dois'] },
        { fr: 'Il faut prendre le sirop.', en: 'You need to take the syrup.', uses: ['u20.ilfautp'], distract: ['prends', 'pris'] },
        { fr: 'Tu dois te reposer.', en: 'You must rest.', uses: ['u20.tudois'], distract: ['doit', 'devez'] },
        { fr: 'Il ne faut pas sortir.', en: 'You must not go out.', uses: ['u20.nefaut'], distract: ['ne pas faut', 'dois'] }
      ],
      gaps: [
        { fr: 'Il faut ___ au lit.', ans: 'rester', opts: ['de rester', 'resté'], en: 'You have to stay in bed.', uses: ['u20.ilfaut'], tags: ['il-faut'], why: 'No de between faut and the infinitive.' },
        { fr: 'Il faut ___ le sirop.', ans: 'prendre', opts: ['prends', 'de prendre'], en: 'You need to take the syrup.', uses: ['u20.ilfautp'], tags: ['il-faut'] },
        { fr: "Il faut ___ de l'eau.", ans: 'boire', opts: ['bois', 'bu'], en: 'You need to drink some water.', uses: ['u20.ilfautb'], tags: ['il-faut'] },
        { fr: 'Tu ___ te reposer.', ans: 'dois', opts: ['doit', 'devez'], en: 'You must rest.', uses: ['u20.tudois'], tags: ['il-faut'] },
        { fr: 'Vous ___ rester au lit.', ans: 'devez', opts: ['dois', 'doit'], en: 'You must stay in bed.', uses: ['u20.vousdevez'], tags: ['tu-vous'] },
        { fr: 'Je ___ voir le médecin.', ans: 'dois', opts: ['doit', 'devez'], en: 'I must see the doctor.', uses: ['u20.jedois'] },
        { fr: 'Il ne ___ pas sortir.', ans: 'faut', opts: ['dois', 'falloir'], en: 'You must not go out.', uses: ['u20.nefaut'], tags: ['neg-ne-pas'] },
        { fr: 'Tu ne dois pas ___.', ans: 'travailler', opts: ['travailles', 'travaillé'], en: 'You must not work.', uses: ['u20.pasdevoir'], tags: ['il-faut'] }
      ],
      chooses: [
        { en: 'You have to stay in bed.', ans: 'Il faut rester au lit.', opts: ['Il faut de rester au lit.', 'Il faut resté au lit.'], uses: ['u20.ilfaut'], tags: ['il-faut'] },
        { en: 'You must not go out.', ans: 'Il ne faut pas sortir.', opts: ['Il faut ne pas sortir.', 'Il ne pas faut sortir.'], uses: ['u20.nefaut'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Médecin', fr: 'Vous êtes malade.' }], ans: 'Il faut rester au lit.', opts: ['Il faut de sortir.', 'Tu dois la pharmacie.'], uses: ['u20.ilfaut'] },
        { ctx: [{ s: 'Léa', fr: 'Je dois travailler.' }], ans: 'Non, tu ne dois pas travailler.', opts: ['Oui, il ne faut pas le sirop.', 'Vous devez la tête.'], uses: ['u20.pasdevoir', 'u20.jedois'] }
      ],
      sorts: [{
        q: 'il faut ou devoir ?', buckets: ['il faut', 'devoir'], tags: ['il-faut'],
        cards: [{ t: 'il faut rester', b: 0 }, { t: 'il faut boire', b: 0 }, { t: 'il ne faut pas', b: 0 }, { t: 'tu dois', b: 1 }, { t: 'vous devez', b: 1 }, { t: 'je dois', b: 1 }],
        uses: ['u20.ilfaut', 'u20.ilfautb', 'u20.nefaut', 'u20.tudois', 'u20.vousdevez', 'u20.jedois']
      }],
      speak: ['Il faut rester au lit.', 'Tu dois te reposer.']
    },
    {
      id: 'u20.l6', kind: 'story', title: 'Malade', topic: 'Ali sees the doctor',
      items: ['u20.bonjourdr', 'u20.questce', 'u20.depuis2', 'u20.daccord2', 'u20.merci4', 'u20.reposez'],
      sentences: [
        { fr: 'Bonjour, docteur.', en: 'Hello, doctor.', uses: ['u20.bonjourdr'], distract: ['bonsoir', 'merci'] },
        { fr: "Qu'est-ce qui ne va pas ?", en: "What's wrong?", uses: ['u20.questce'], distract: ['qui', 'où'] },
        { fr: 'Depuis hier soir.', en: 'Since yesterday evening.', uses: ['u20.depuis2'], distract: ['demain', 'quand'] },
        { fr: 'Reposez-vous.', en: 'Rest.', uses: ['u20.reposez'], distract: ['repose', 'travaillez'] }
      ],
      gaps: [
        { fr: 'Bonjour, ___.', ans: 'docteur', opts: ['madame', 'pharmacie'], en: 'Hello, doctor.', uses: ['u20.bonjourdr'] },
        { fr: "Qu'est-ce qui ne ___ pas ?", ans: 'va', opts: ['vas', 'allez'], en: "What's wrong?", uses: ['u20.questce'] },
        { fr: 'Depuis ___ soir.', ans: 'hier', opts: ['demain', 'quand'], en: 'Since yesterday evening.', uses: ['u20.depuis2'] },
        { fr: "___, docteur.", ans: "D'accord", opts: ['Grave', 'Malade'], en: 'All right, doctor.', uses: ['u20.daccord2'] },
        { fr: '___, docteur.', ans: 'Merci', opts: ['Bonjour', 'Pardon'], en: 'Thank you, doctor.', uses: ['u20.merci4'] },
        { fr: '___-vous.', ans: 'Reposez', opts: ['Repose', 'Repos'], en: 'Rest. (polite)', uses: ['u20.reposez'], tags: ['imperatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Médecin', fr: "Qu'est-ce qui ne va pas ?" }], ans: "J'ai mal à la tête, depuis hier soir.", opts: ['Bonjour, docteur.', 'Reposez-vous.'], uses: ['u20.questce', 'u20.depuis2'] },
        { ctx: [{ s: 'Médecin', fr: 'Reposez-vous.' }], ans: "D'accord, docteur. Merci.", opts: ['Depuis hier soir.', "Qu'est-ce qui ne va pas ?"], uses: ['u20.reposez', 'u20.daccord2', 'u20.merci4'] }
      ],
      story: {
        title: 'Ali chez le médecin',
        lines: [
          { s: 'Ali', fr: 'Bonjour, docteur.', en: 'Hello, doctor.' },
          { s: 'Médecin', fr: "Qu'est-ce qui ne va pas ?", en: "What's wrong?" },
          { s: 'Ali', fr: "J'ai mal à la tête et à la gorge.", en: 'My head and my throat hurt.' },
          { s: 'Médecin', fr: 'Depuis quand ?', en: 'Since when?' },
          { s: 'Ali', fr: 'Depuis hier soir. Je suis malade.', en: "Since yesterday evening. I'm ill." },
          { s: 'Médecin', fr: "Ce n'est pas grave. Il faut rester au lit. Reposez-vous.", en: "It isn't serious. You have to stay in bed. Rest." },
          { s: 'Ali', fr: "D'accord, docteur. Merci.", en: 'All right, doctor. Thank you.' }
        ],
        qs: [
          { q: 'Ali a mal où ?', ans: 'À la tête et à la gorge.', opts: ['Au pied.', 'Au bras.'], lines: [2] },
          { q: 'Depuis quand ?', ans: 'Depuis hier soir.', opts: ['Depuis demain.', 'Depuis un an.'], lines: [4] },
          { q: "C'est grave ?", ans: 'Non.', opts: ['Oui.', 'Il faut sortir.'], lines: [5] }
        ]
      },
      speak: ['Bonjour, docteur.', 'Depuis hier soir.']
    },
    { id: 'u20.d2', kind: 'drill', title: 'Sprint faut', domain: 'a2faut' },
    { id: 'u20.cp', kind: 'checkpoint', title: 'Boss santé' }
  ]
};

/* ============ UNIT 21 — En ville et à l'hôtel ============ */
const U21 = 'u21';

I(U21, 'u21.mairie', 'la mairie', 'the town hall', N('f', { pic: '🏛️', tags: ['gender-agreement', 'prep-place'], introducedIn: 'u21.l1' }));
I(U21, 'u21.place', 'la place', 'the square', N('f', { pic: '⛲', tags: ['gender-agreement', 'prep-place'], introducedIn: 'u21.l1' }));
I(U21, 'u21.pont', 'le pont', 'the bridge', N('m', { pic: '🌉', tags: ['gender-agreement'], introducedIn: 'u21.l1' }));
I(U21, 'u21.rue', 'la rue', 'the street', N('f', { pic: '🛣️', tags: ['gender-agreement'], introducedIn: 'u21.l1' }));
I(U21, 'u21.eglise', "l'église", 'the church', N('f', { pic: '⛪', tags: ['gender-agreement', 'elision'], introducedIn: 'u21.l1' }));
I(U21, 'u21.hotel', "l'hôtel", 'the hotel', N('m', { pic: '🏨', tags: ['gender-agreement', 'elision'], introducedIn: 'u21.l1' }));
I(U21, 'u21.quartier', 'le quartier', 'the neighbourhood', N('m', { pic: '🏘️', tags: ['gender-agreement'], introducedIn: 'u21.l1' }));
I(U21, 'u21.marche', 'le marché', 'the market', N('m', { pic: '🛒', tags: ['gender-agreement'], introducedIn: 'u21.l1' }));

I(U21, 'u21.pouraller', 'Pour aller à la poste ?', 'How do I get to the post office?', { tags: ['question-forms', 'prep-place'], introducedIn: 'u21.l2' });
I(U21, 'u21.tournez', 'Tournez à gauche.', 'Turn left. (polite)', { tags: ['imperatif'], introducedIn: 'u21.l2' });
I(U21, 'u21.continuez', 'Continuez tout droit.', 'Keep going straight. (polite)', { tags: ['imperatif', 'prep-place'], introducedIn: 'u21.l2' });
I(U21, 'u21.prenezr', 'Prenez la première rue.', 'Take the first street. (polite)', { tags: ['imperatif'], introducedIn: 'u21.l2' });
I(U21, 'u21.premiere', 'la première rue', 'the first street', N('f', { tags: ['gender-agreement'], introducedIn: 'u21.l2' }));
I(U21, 'u21.deuxieme', 'la deuxième rue', 'the second street', N('f', { tags: ['gender-agreement'], introducedIn: 'u21.l2' }));
I(U21, 'u21.loin', "C'est loin ?", 'Is it far?', { tags: ['question-forms'], introducedIn: 'u21.l2' });
I(U21, 'u21.pres', "C'est tout près.", "It's very near.", { tags: ['prep-place'], introducedIn: 'u21.l2' });

I(U21, 'u21.tourne', 'Tourne à droite.', 'Turn right. (friend)', { tags: ['imperatif', 'tu-vous'], why: 'tu imperative of an -er verb drops the s: tourne, not tournes.', introducedIn: 'u21.l3' });
I(U21, 'u21.tournons', 'Tournons à gauche.', "Let's turn left.", { tags: ['imperatif'], introducedIn: 'u21.l3' });
I(U21, 'u21.netournez', 'Ne tournez pas à droite.', "Don't turn right.", { tags: ['imperatif', 'neg-ne-pas'], why: 'Negative order: ne + verb + pas. The pronoun order comes later.', introducedIn: 'u21.l3' });
I(U21, 'u21.continue', 'Continue tout droit.', 'Keep straight. (friend)', { tags: ['imperatif'], introducedIn: 'u21.l3' });
I(U21, 'u21.prendsr', 'Prends le pont.', 'Take the bridge. (friend)', { tags: ['imperatif'], introducedIn: 'u21.l3' });
I(U21, 'u21.allons', 'Allons à la place.', "Let's go to the square.", { tags: ['imperatif'], introducedIn: 'u21.l3' });
I(U21, 'u21.pardon', 'Pardon, monsieur.', 'Excuse me, sir.', { tags: ['tu-vous'], introducedIn: 'u21.l3' });
I(U21, 'u21.arretez', 'Arrêtez-vous ici.', 'Stop here. (polite)', { tags: ['imperatif', 'pronominal'], introducedIn: 'u21.l3' });

I(U21, 'u21.chdouble', 'une chambre double', 'a double room', N('f', { pic: '🛏️', tags: ['gender-agreement'], introducedIn: 'u21.l4' }));
I(U21, 'u21.chsimple', 'une chambre simple', 'a single room', N('f', { tags: ['gender-agreement'], introducedIn: 'u21.l4' }));
I(U21, 'u21.nuit', 'une nuit', 'one night', N('f', { pic: '🌙', tags: ['gender-agreement'], introducedIn: 'u21.l4' }));
I(U21, 'u21.petitdej', 'le petit-déjeuner', 'breakfast', N('m', { pic: '🥐', tags: ['gender-agreement'], introducedIn: 'u21.l4' }));
I(U21, 'u21.clech', 'la clé de la chambre', 'the room key', N('f', { pic: '🔑', tags: ['gender-agreement'], introducedIn: 'u21.l4' }));
I(U21, 'u21.etage', 'le deuxième étage', 'the second floor', N('m', { tags: ['gender-agreement'], introducedIn: 'u21.l4' }));
I(U21, 'u21.reserve2', 'Je voudrais réserver une chambre.', "I'd like to book a room.", { tags: ['vais-prendre', 'tu-vous'], introducedIn: 'u21.l4' });
I(U21, 'u21.wifi', 'Il y a le wifi.', 'There is wifi.', { tags: ['il-y-a'], introducedIn: 'u21.l4' });

I(U21, 'u21.probleme2', 'Il y a un problème.', 'There is a problem.', { tags: ['il-y-a'], introducedIn: 'u21.l5' });
I(U21, 'u21.douche', 'la douche', 'the shower', N('f', { pic: '🚿', tags: ['gender-agreement'], introducedIn: 'u21.l5' }));
I(U21, 'u21.marchepas', 'La douche ne marche pas.', "The shower doesn't work.", { tags: ['neg-ne-pas'], introducedIn: 'u21.l5' });
I(U21, 'u21.bruit', 'Il y a du bruit.', 'There is noise.', { tags: ['il-y-a', 'partitive'], introducedIn: 'u21.l5' });
I(U21, 'u21.chaud2', "Il n'y a pas d'eau chaude.", 'There is no hot water.', { tags: ['il-y-a', 'neg-pas-de'], why: "eau is feminine, so chaude. Negative: pas d'eau.", introducedIn: 'u21.l5' });
I(U21, 'u21.clepas', 'La clé ne marche pas.', "The key doesn't work.", { tags: ['neg-ne-pas'], introducedIn: 'u21.l5' });
I(U21, 'u21.excuses', 'Toutes mes excuses.', 'I am very sorry.', { tags: ['tu-vous'], introducedIn: 'u21.l5' });
I(U21, 'u21.toutsuite', "Je m'en occupe tout de suite.", "I'll see to it right away.", { tags: ['pron-y-en'], introducedIn: 'u21.l5' });

I(U21, 'u21.bonsoir3', "Bonsoir, j'ai une réservation.", 'Good evening, I have a booking.', { tags: ['tu-vous'], introducedIn: 'u21.l6' });
I(U21, 'u21.reservation', 'la réservation', 'the booking', N('f', { pic: '🗒️', tags: ['gender-agreement'], introducedIn: 'u21.l6' }));
I(U21, 'u21.voila3', 'Voilà votre clé.', 'Here is your key.', { tags: ['poss-gender', 'accents-cedilla'], introducedIn: 'u21.l6' });
I(U21, 'u21.merci5', 'Merci beaucoup.', 'Thank you very much.', { tags: ['tu-vous'], introducedIn: 'u21.l6' });
I(U21, 'u21.etage2', "C'est au deuxième étage.", "It's on the second floor.", { tags: ['contraction-a'], introducedIn: 'u21.l6' });
I(U21, 'u21.bonne', 'Bonne nuit.', 'Good night.', { tags: ['tu-vous'], introducedIn: 'u21.l6' });

const unit21 = {
  id: 'u21', title: "En ville et à l'hôtel", emoji: '🏨', topic: 'Town, directions, orders, a hotel room, a problem',
  can: 'Je peux demander mon chemin, réserver une chambre et signaler un problème.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'Directions use the imperative. vous: tournez, continuez, prenez. tu drops -s on -er verbs: tourne, continue. nous: tournons, allons.',
      'Negative order: ne tournez pas. Arrêtez-vous keeps the reflexive pronoun after the verb in a positive order.',
      'A room: une chambre simple, une chambre double, le petit-déjeuner, la clé, le deuxième étage.',
      "A problem: la douche ne marche pas, il n'y a pas d'eau chaude, il y a du bruit."
    ],
    edito: 'Édito A2 — ville et hôtel (chapter reference only).'
  },
  nodes: [
    {
      id: 'u21.l1', kind: 'lesson', title: 'La ville', topic: 'Places in town',
      items: ['u21.mairie', 'u21.place', 'u21.pont', 'u21.rue', 'u21.eglise', 'u21.hotel', 'u21.quartier', 'u21.marche'],
      sentences: [
        { fr: 'La mairie est sur la place.', en: 'The town hall is on the square.', uses: ['u21.mairie', 'u21.place'], distract: ['pont', 'rue'] },
        { fr: 'Le pont est après la rue.', en: 'The bridge is after the street.', uses: ['u21.pont', 'u21.rue'], distract: ['place', 'marché'] },
        { fr: "L'église est dans le quartier.", en: 'The church is in the neighbourhood.', uses: ['u21.eglise', 'u21.quartier'], distract: ['hôtel', 'mairie'] },
        { fr: "L'hôtel est près du marché.", en: 'The hotel is near the market.', uses: ['u21.hotel', 'u21.marche'], distract: ['pont', 'rue'] }
      ],
      gaps: [
        { fr: 'La ___ est sur la place.', ans: 'mairie', opts: ['pont', 'rue'], en: 'The town hall is on the square.', uses: ['u21.mairie'], tags: ['gender-agreement'] },
        { fr: 'La ___ est grande.', ans: 'place', opts: ['pont', 'marché'], en: 'The square is big.', uses: ['u21.place'] },
        { fr: 'Le ___ est long.', ans: 'pont', opts: ['rue', 'place'], en: 'The bridge is long.', uses: ['u21.pont'] },
        { fr: 'La ___ est calme.', ans: 'rue', opts: ['pont', 'marché'], en: 'The street is quiet.', uses: ['u21.rue'] },
        { fr: "L'___ est ancienne.", ans: 'église', opts: ['hôtel', 'pont'], en: 'The church is old.', uses: ['u21.eglise'], tags: ['elision', 'gender-agreement'] },
        { fr: "L'___ est ouvert.", ans: 'hôtel', opts: ['église', 'mairie'], en: 'The hotel is open.', uses: ['u21.hotel'], tags: ['elision'] },
        { fr: 'Le ___ est calme.', ans: 'quartier', opts: ['place', 'rue'], en: 'The neighbourhood is quiet.', uses: ['u21.quartier'] },
        { fr: 'Le ___ est ouvert.', ans: 'marché', opts: ['mairie', 'église'], en: 'The market is open.', uses: ['u21.marche'] }
      ],
      chooses: [
        { en: 'The town hall is on the square.', ans: 'La mairie est sur la place.', opts: ['Le mairie est sur le place.', 'La place est une mairie pont.'], uses: ['u21.mairie', 'u21.place'], tags: ['gender-agreement'] },
        { en: 'The hotel is near the market.', ans: "L'hôtel est près du marché.", opts: ["La hôtel est près de le marché.", "L'hôtel est près à le marché."], uses: ['u21.hotel', 'u21.marche'], tags: ['contraction-a'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Où est la mairie ?' }], ans: 'Elle est sur la place.', opts: ['Il est sur la place.', 'Le pont est une rue.'], uses: ['u21.mairie', 'u21.place'] },
        { ctx: [{ s: 'Marc', fr: 'Et le marché ?' }], ans: "L'hôtel est près du marché.", opts: ["L'église est le pont.", 'La rue est un hôtel.'], uses: ['u21.hotel', 'u21.marche'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'le pont', b: 0 }, { t: "l'hôtel", b: 0 }, { t: 'le marché', b: 0 }, { t: 'la mairie', b: 1 }, { t: 'la place', b: 1 }, { t: 'la rue', b: 1 }],
        uses: ['u21.pont', 'u21.hotel', 'u21.marche', 'u21.mairie', 'u21.place', 'u21.rue']
      }],
      speak: ['La mairie est sur la place.', "L'hôtel est près du marché."]
    },
    {
      id: 'u21.l2', kind: 'lesson', title: 'Itinéraire', topic: 'Asking the way',
      items: ['u21.pouraller', 'u21.tournez', 'u21.continuez', 'u21.prenezr', 'u21.premiere', 'u21.deuxieme', 'u21.loin', 'u21.pres'],
      sentences: [
        { fr: 'Pour aller à la poste ?', en: 'How do I get to the post office?', uses: ['u21.pouraller'], distract: ['pour', 'chez'] },
        { fr: 'Tournez à gauche.', en: 'Turn left.', uses: ['u21.tournez'], distract: ['tourne', 'droite'] },
        { fr: 'Continuez tout droit.', en: 'Keep going straight.', uses: ['u21.continuez'], distract: ['gauche', 'rue'] },
        { fr: "C'est tout près.", en: "It's very near.", uses: ['u21.pres'], distract: ['loin', 'droit'] }
      ],
      gaps: [
        { fr: 'Pour ___ à la poste ?', ans: 'aller', opts: ['allez', 'va'], en: 'How do I get to the post office?', uses: ['u21.pouraller'] },
        { fr: '___ à gauche.', ans: 'Tournez', opts: ['Tourne', 'Tournons'], en: 'Turn left. (polite)', uses: ['u21.tournez'], tags: ['imperatif'] },
        { fr: '___ tout droit.', ans: 'Continuez', opts: ['Continue', 'Continuons'], en: 'Keep going straight.', uses: ['u21.continuez'], tags: ['imperatif'] },
        { fr: 'Prenez la ___ rue.', ans: 'première', opts: ['premier', 'deuxième'], en: 'Take the first street.', uses: ['u21.prenezr', 'u21.premiere'], tags: ['gender-agreement'] },
        { fr: 'La ___ rue est à droite.', ans: 'deuxième', opts: ['première', 'troisième'], en: 'The second street is on the right.', uses: ['u21.deuxieme'] },
        { fr: "C'est ___ ?", ans: 'loin', opts: ['près', 'droit'], en: 'Is it far?', uses: ['u21.loin'] },
        { fr: "C'est tout ___.", ans: 'près', opts: ['loin', 'droit'], en: "It's very near.", uses: ['u21.pres'] },
        { fr: 'Prenez la première ___.', ans: 'rue', opts: ['pont', 'place'], en: 'Take the first street.', uses: ['u21.premiere'] }
      ],
      chooses: [
        { en: 'Turn left. (polite)', ans: 'Tournez à gauche.', opts: ['Tournes à gauche.', 'Tu tournez à gauche.'], uses: ['u21.tournez'], tags: ['imperatif'] },
        { en: 'Keep going straight.', ans: 'Continuez tout droit.', opts: ['Continuez à droit.', 'Continues tout droit.'], uses: ['u21.continuez'], tags: ['imperatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Pour aller à la poste ?' }], ans: 'Tournez à gauche. Continuez tout droit.', opts: ["C'est loin, prenez la soupe.", 'La mairie est un pont.'], uses: ['u21.pouraller', 'u21.tournez', 'u21.continuez'] },
        { ctx: [{ s: 'Marc', fr: "C'est loin ?" }], ans: "Non, c'est tout près.", opts: ['Oui, prenez la première tête.', 'Tournez la pharmacie.'], uses: ['u21.loin', 'u21.pres'] }
      ],
      sorts: [{
        q: 'Ordre poli (vous)', buckets: ['direction', 'distance'], tags: ['imperatif'],
        cards: [{ t: 'tournez à gauche', b: 0 }, { t: 'continuez tout droit', b: 0 }, { t: 'prenez la première rue', b: 0 }, { t: "c'est loin", b: 1 }, { t: "c'est tout près", b: 1 }, { t: 'la deuxième rue', b: 0 }],
        uses: ['u21.tournez', 'u21.continuez', 'u21.prenezr', 'u21.loin', 'u21.pres', 'u21.deuxieme']
      }],
      speak: ['Pour aller à la poste ?', 'Tournez à gauche.']
    },
    { id: 'u21.d1', kind: 'drill', title: 'Sprint ville', domain: 'a2ville' },
    {
      id: 'u21.l3', kind: 'lesson', title: 'Impératif', topic: 'tu, nous and the negative order',
      items: ['u21.tourne', 'u21.tournons', 'u21.netournez', 'u21.continue', 'u21.prendsr', 'u21.allons', 'u21.pardon', 'u21.arretez'],
      sentences: [
        { fr: 'Tourne à droite.', en: 'Turn right.', uses: ['u21.tourne'], distract: ['tournes', 'tournez'] },
        { fr: 'Tournons à gauche.', en: "Let's turn left.", uses: ['u21.tournons'], distract: ['tourne', 'tournez'] },
        { fr: 'Ne tournez pas à droite.', en: "Don't turn right.", uses: ['u21.netournez'], distract: ['ne pas', 'tourne'] },
        { fr: 'Prends le pont.', en: 'Take the bridge.', uses: ['u21.prendsr'], distract: ['prenez', 'prennez'] }
      ],
      gaps: [
        { fr: '___ à droite.', ans: 'Tourne', opts: ['Tournes', 'Tournez'], en: 'Turn right. (friend)', uses: ['u21.tourne'], tags: ['imperatif'], why: 'tu form of tourner: tourne, with no s.' },
        { fr: '___ à gauche.', ans: 'Tournons', opts: ['Tourne', 'Tournez'], en: "Let's turn left.", uses: ['u21.tournons'], tags: ['imperatif'] },
        { fr: 'Ne ___ pas à droite.', ans: 'tournez', opts: ['tourne', 'tournons'], en: "Don't turn right.", uses: ['u21.netournez'], tags: ['neg-ne-pas'] },
        { fr: '___ tout droit.', ans: 'Continue', opts: ['Continues', 'Continuez'], en: 'Keep straight. (friend)', uses: ['u21.continue'], tags: ['imperatif'] },
        { fr: '___ le pont.', ans: 'Prends', opts: ['Prend', 'Prenez'], en: 'Take the bridge.', uses: ['u21.prendsr'], tags: ['imperatif'] },
        { fr: '___ à la place.', ans: 'Allons', opts: ['Va', 'Allez'], en: "Let's go to the square.", uses: ['u21.allons'], tags: ['imperatif'] },
        { fr: '___, monsieur.', ans: 'Pardon', opts: ['Excuse', 'Tourne'], en: 'Excuse me, sir.', uses: ['u21.pardon'] },
        { fr: '___-vous ici.', ans: 'Arrêtez', opts: ['Arrête', 'Arrêtons'], en: 'Stop here. (polite)', uses: ['u21.arretez'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'Turn right. (friend)', ans: 'Tourne à droite.', opts: ['Tournes à droite.', 'Tu tourne à droite.'], uses: ['u21.tourne'], tags: ['imperatif', 'tu-vous'] },
        { en: "Don't turn right.", ans: 'Ne tournez pas à droite.', opts: ['Ne pas tournez à droite.', 'Tournez ne pas à droite.'], uses: ['u21.netournez'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'On va à la place ?' }], ans: 'Oui. Tournons à gauche.', opts: ['Ne tournez pas à droite.', 'Pardon, monsieur.'], uses: ['u21.tournons', 'u21.allons'] },
        { ctx: [{ s: 'Sara', fr: 'Par ici ?' }], ans: 'Non. Tourne à droite. Prends le pont.', opts: ['Arrêtez-vous la soupe.', 'Continuez la pharmacie.'], uses: ['u21.tourne', 'u21.prendsr'] }
      ],
      sorts: [{
        q: 'tu, nous ou vous ?', buckets: ['tu', 'nous', 'vous'], tags: ['imperatif'],
        cards: [{ t: 'tourne', b: 0 }, { t: 'continue', b: 0 }, { t: 'prends', b: 0 }, { t: 'tournons', b: 1 }, { t: 'allons', b: 1 }, { t: 'tournez', b: 2 }],
        uses: ['u21.tourne', 'u21.continue', 'u21.prendsr', 'u21.tournons', 'u21.allons', 'u21.tournez']
      }],
      speak: ['Tourne à droite.', 'Ne tournez pas à droite.']
    },
    {
      id: 'u21.l4', kind: 'lesson', title: 'Chambre', topic: 'Book a room',
      items: ['u21.chdouble', 'u21.chsimple', 'u21.nuit', 'u21.petitdej', 'u21.clech', 'u21.etage', 'u21.reserve2', 'u21.wifi'],
      sentences: [
        { fr: 'Je voudrais réserver une chambre.', en: "I'd like to book a room.", uses: ['u21.reserve2'], distract: ['réservé', 'table'] },
        { fr: 'Une chambre double, pour une nuit.', en: 'A double room, for one night.', uses: ['u21.chdouble', 'u21.nuit'], distract: ['simple', 'deux'] },
        { fr: 'Le petit-déjeuner est inclus.', en: 'Breakfast is included.', uses: ['u21.petitdej'], distract: ['clé', 'étage'] },
        { fr: "C'est au deuxième étage.", en: "It's on the second floor.", uses: ['u21.etage'], distract: ['à le', 'premier'] }
      ],
      gaps: [
        { fr: 'Une chambre ___.', ans: 'double', opts: ['doubles', 'simple'], en: 'A double room.', uses: ['u21.chdouble'] },
        { fr: 'Une chambre ___.', ans: 'simple', opts: ['simples', 'double'], en: 'A single room.', uses: ['u21.chsimple'] },
        { fr: 'Pour une ___.', ans: 'nuit', opts: ['nuits', 'jour'], en: 'For one night.', uses: ['u21.nuit'] },
        { fr: 'Le ___ est à huit heures.', ans: 'petit-déjeuner', opts: ['dîner', 'clé'], en: 'Breakfast is at eight.', uses: ['u21.petitdej'], tags: ['time-telling'] },
        { fr: 'Voici la ___ de la chambre.', ans: 'clé', opts: ['nuit', 'étage'], en: 'Here is the room key.', uses: ['u21.clech'] },
        { fr: 'Le deuxième ___.', ans: 'étage', opts: ['rue', 'pont'], en: 'The second floor.', uses: ['u21.etage'] },
        { fr: 'Je voudrais ___ une chambre.', ans: 'réserver', opts: ['réservé', 'réserverai'], en: "I'd like to book a room.", uses: ['u21.reserve2'], tags: ['vais-prendre'] },
        { fr: 'Il y a le ___.', ans: 'wifi', opts: ['bruit', 'douche'], en: 'There is wifi.', uses: ['u21.wifi'], tags: ['il-y-a'] }
      ],
      chooses: [
        { en: "I'd like to book a room.", ans: 'Je voudrais réserver une chambre.', opts: ['Je voudrais réserver un chambre.', 'Je vais réserverai une chambre.'], uses: ['u21.reserve2'], tags: ['gender-agreement'] },
        { en: "It's on the second floor.", ans: "C'est au deuxième étage.", opts: ["C'est à le deuxième étage.", "C'est à la deuxième étage."], uses: ['u21.etage'], tags: ['contraction-a'] }
      ],
      replies: [
        { ctx: [{ s: 'Réception', fr: 'Simple ou double ?' }], ans: 'Une chambre double, pour une nuit.', opts: ['Une chambre simple est un pont.', 'Le wifi est la clé.'], uses: ['u21.chdouble', 'u21.nuit'] },
        { ctx: [{ s: 'Réception', fr: 'Voici la clé. Deuxième étage.' }], ans: 'Merci. Il y a le wifi ?', opts: ['Je voudrais la place.', 'Tournez à gauche le sirop.'], uses: ['u21.clech', 'u21.wifi'] }
      ],
      sorts: [{
        q: 'La chambre', buckets: ['la chambre', 'le repas'], tags: ['gender-agreement'],
        cards: [{ t: 'chambre double', b: 0 }, { t: 'chambre simple', b: 0 }, { t: 'la clé', b: 0 }, { t: 'le petit-déjeuner', b: 1 }, { t: 'une nuit', b: 0 }, { t: "l'étage", b: 0 }],
        uses: ['u21.chdouble', 'u21.chsimple', 'u21.clech', 'u21.petitdej', 'u21.nuit', 'u21.etage']
      }],
      speak: ['Je voudrais réserver une chambre.', "C'est au deuxième étage."]
    },
    {
      id: 'u21.l5', kind: 'lesson', title: 'Souci', topic: 'Report a problem',
      items: ['u21.probleme2', 'u21.douche', 'u21.marchepas', 'u21.bruit', 'u21.chaud2', 'u21.clepas', 'u21.excuses', 'u21.toutsuite'],
      sentences: [
        { fr: 'Il y a un problème.', en: 'There is a problem.', uses: ['u21.probleme2'], distract: ['pas', 'deux'] },
        { fr: 'La douche ne marche pas.', en: "The shower doesn't work.", uses: ['u21.marchepas', 'u21.douche'], distract: ['marche', 'chaud'] },
        { fr: 'Il y a du bruit.', en: 'There is noise.', uses: ['u21.bruit'], distract: ['de la', 'pas'] },
        { fr: "Il n'y a pas d'eau chaude.", en: 'There is no hot water.', uses: ['u21.chaud2'], distract: ['de la', 'froide'] }
      ],
      gaps: [
        { fr: 'Il y a un ___.', ans: 'problème', opts: ['bruit', 'clé'], en: 'There is a problem.', uses: ['u21.probleme2'], tags: ['il-y-a'] },
        { fr: 'La ___ ne marche pas.', ans: 'douche', opts: ['clé', 'rue'], en: "The shower doesn't work.", uses: ['u21.douche', 'u21.marchepas'] },
        { fr: 'La douche ne ___ pas.', ans: 'marche', opts: ['marches', 'marcher'], en: "The shower doesn't work.", uses: ['u21.marchepas'], tags: ['neg-ne-pas'] },
        { fr: 'Il y a ___ bruit.', ans: 'du', opts: ['de la', 'de le'], en: 'There is noise.', uses: ['u21.bruit'], tags: ['partitive'] },
        { fr: "Il n'y a pas ___ eau chaude.", ans: "d'", opts: ['de la', 'du'], en: 'There is no hot water.', uses: ['u21.chaud2'], tags: ['neg-pas-de'] },
        { fr: 'La ___ ne marche pas.', ans: 'clé', opts: ['douche', 'nuit'], en: "The key doesn't work.", uses: ['u21.clepas'] },
        { fr: 'Toutes mes ___.', ans: 'excuses', opts: ['excuse', 'pardon'], en: 'I am very sorry.', uses: ['u21.excuses'] },
        { fr: "Je m'en occupe tout de ___.", ans: 'suite', opts: ['heure', 'nuit'], en: "I'll see to it right away.", uses: ['u21.toutsuite'] }
      ],
      chooses: [
        { en: "The shower doesn't work.", ans: 'La douche ne marche pas.', opts: ['La douche ne marche pas de.', 'La douche marche ne pas.'], uses: ['u21.marchepas'], tags: ['neg-ne-pas'] },
        { en: 'There is no hot water.', ans: "Il n'y a pas d'eau chaude.", opts: ["Il n'y a pas de l'eau chaude.", "Il n'y a pas d'eau chaud."], uses: ['u21.chaud2'], tags: ['neg-pas-de', 'gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Client', fr: 'La douche ne marche pas.' }], ans: "Toutes mes excuses. Je m'en occupe tout de suite.", opts: ['Bonne nuit.', 'Tournez à gauche.'], uses: ['u21.excuses', 'u21.toutsuite', 'u21.marchepas'] },
        { ctx: [{ s: 'Client', fr: "Il n'y a pas d'eau chaude." }], ans: 'Il y a un problème. Je suis désolé… toutes mes excuses.', opts: ['Il y a du bruit seulement.', 'Voici le petit-déjeuner.'], uses: ['u21.chaud2', 'u21.probleme2', 'u21.excuses'] }
      ],
      sorts: [{
        q: 'Quel problème ?', buckets: ['ça ne marche pas', 'il y a / il n’y a pas'], tags: ['il-y-a'],
        cards: [{ t: 'la douche', b: 0 }, { t: 'la clé', b: 0 }, { t: 'du bruit', b: 1 }, { t: "pas d'eau chaude", b: 1 }, { t: 'un problème', b: 1 }, { t: 'tout de suite', b: 0 }],
        uses: ['u21.douche', 'u21.clepas', 'u21.bruit', 'u21.chaud2', 'u21.probleme2', 'u21.toutsuite']
      }],
      speak: ['Il y a un problème.', 'La douche ne marche pas.']
    },
    {
      id: 'u21.l6', kind: 'story', title: 'La nuit', topic: 'Ali checks into a hotel',
      items: ['u21.bonsoir3', 'u21.reservation', 'u21.voila3', 'u21.merci5', 'u21.etage2', 'u21.bonne'],
      sentences: [
        { fr: "Bonsoir, j'ai une réservation.", en: 'Good evening, I have a booking.', uses: ['u21.bonsoir3', 'u21.reservation'], distract: ['chambre', 'clé'] },
        { fr: 'Voilà votre clé.', en: 'Here is your key.', uses: ['u21.voila3'], distract: ['voici', 'carte'] },
        { fr: "C'est au deuxième étage.", en: "It's on the second floor.", uses: ['u21.etage2'], distract: ['à le', 'premier'] },
        { fr: 'Bonne nuit.', en: 'Good night.', uses: ['u21.bonne'], distract: ['jour', 'soir'] }
      ],
      gaps: [
        { fr: "Bonsoir, j'ai une ___.", ans: 'réservation', opts: ['chambre', 'clé'], en: 'Good evening, I have a booking.', uses: ['u21.bonsoir3', 'u21.reservation'] },
        { fr: 'Voilà votre ___.', ans: 'clé', opts: ['carte', 'nuit'], en: 'Here is your key.', uses: ['u21.voila3'] },
        { fr: '___ beaucoup.', ans: 'Merci', opts: ['Pardon', 'Bonsoir'], en: 'Thank you very much.', uses: ['u21.merci5'] },
        { fr: "C'est ___ deuxième étage.", ans: 'au', opts: ['à le', 'à la'], en: "It's on the second floor.", uses: ['u21.etage2'], tags: ['contraction-a'] },
        { fr: 'Bonne ___.', ans: 'nuit', opts: ['jour', 'soir'], en: 'Good night.', uses: ['u21.bonne'] },
        { fr: 'La ___ est au nom d’Ali.', ans: 'réservation', opts: ['clé', 'douche'], en: 'The booking is in Ali’s name.', uses: ['u21.reservation'] }
      ],
      replies: [
        { ctx: [{ s: 'Réception', fr: 'Bonsoir. Vous avez une réservation ?' }], ans: "Oui, au nom d'Ali.", opts: ['Non, la douche ne marche pas.', 'Tournez à gauche.'], uses: ['u21.bonsoir3', 'u21.reservation'] },
        { ctx: [{ s: 'Réception', fr: 'Voilà votre clé. Deuxième étage. Bonne nuit.' }], ans: 'Merci beaucoup.', opts: ['Il y a un problème.', 'Prends le pont.'], uses: ['u21.voila3', 'u21.merci5', 'u21.bonne'] }
      ],
      story: {
        title: 'La clé d’Ali',
        lines: [
          { s: 'Ali', fr: "Bonsoir, j'ai une réservation.", en: 'Good evening, I have a booking.' },
          { s: 'Réception', fr: 'Au nom d’Ali ? Oui. Une chambre double.', en: "In Ali's name? Yes. A double room." },
          { s: 'Ali', fr: 'Parfait. Il y a le wifi ?', en: 'Perfect. Is there wifi?' },
          { s: 'Réception', fr: 'Oui. Voilà votre clé.', en: 'Yes. Here is your key.' },
          { s: 'Ali', fr: "C'est à quel étage ?", en: 'Which floor is it on?' },
          { s: 'Réception', fr: "C'est au deuxième étage. Bonne nuit.", en: "It's on the second floor. Good night." },
          { s: 'Ali', fr: 'Merci beaucoup.', en: 'Thank you very much.' }
        ],
        qs: [
          { q: 'Ali a une réservation ?', ans: 'Oui, une chambre double.', opts: ['Non.', 'Une chambre simple.'], lines: [1] },
          { q: 'Il y a le wifi ?', ans: 'Oui.', opts: ['Non.', 'Seulement le petit-déjeuner.'], lines: [3] },
          { q: "L'étage ?", ans: 'Le deuxième.', opts: ['Le premier.', 'Le pont.'], lines: [5] }
        ]
      },
      speak: ["Bonsoir, j'ai une réservation.", 'Merci beaucoup.']
    },
    { id: 'u21.d2', kind: 'drill', title: 'Sprint ordre', domain: 'a2ordre' },
    { id: 'u21.cp', kind: 'checkpoint', title: 'Boss hôtel' }
  ]
};

/* ============ UNIT 22 — Hier ============ */
const U22 = 'u22';

I(U22, 'u22.aiparle', "J'ai parlé avec Sara.", 'I spoke with Sara.', { tags: ['passe-avoir'], why: 'Passé composé with avoir: avoir in the present + past participle. parler → parlé.', introducedIn: 'u22.l1' });
I(U22, 'u22.aimange', "J'ai mangé une soupe.", 'I ate a soup.', { tags: ['passe-avoir'], introducedIn: 'u22.l1' });
I(U22, 'u22.aifini', "J'ai fini le dessert.", 'I finished the dessert.', { tags: ['passe-avoir'], why: 'finir → fini. The participle does not agree with avoir here.', introducedIn: 'u22.l1' });
I(U22, 'u22.aitrav', "J'ai travaillé samedi.", 'I worked on Saturday.', { tags: ['passe-avoir'], introducedIn: 'u22.l1' });
I(U22, 'u22.tuasparle', 'Tu as parlé avec Léa ?', 'Did you speak with Léa?', { tags: ['passe-avoir', 'question-forms'], introducedIn: 'u22.l1' });
I(U22, 'u22.nousavons', 'Nous avons mangé ensemble.', 'We ate together.', { tags: ['passe-avoir'], introducedIn: 'u22.l1' });
I(U22, 'u22.ila', 'Il a fini à huit heures.', 'He finished at eight.', { tags: ['passe-avoir', 'time-telling'], introducedIn: 'u22.l1' });
I(U22, 'u22.onaparle', 'On a parlé hier.', 'We spoke yesterday.', { tags: ['passe-avoir'], introducedIn: 'u22.l1' });

I(U22, 'u22.aifait', "J'ai fait un gâteau.", 'I made a cake.', { tags: ['passe-avoir'], why: 'faire → fait. An irregular participle.', introducedIn: 'u22.l2' });
I(U22, 'u22.aipris', "J'ai pris le bus.", 'I took the bus.', { tags: ['passe-avoir', 'prep-transport'], why: 'prendre → pris.', introducedIn: 'u22.l2' });
I(U22, 'u22.aieu', "J'ai eu un rendez-vous.", 'I had an appointment.', { tags: ['passe-avoir'], why: 'avoir → eu.', introducedIn: 'u22.l2' });
I(U22, 'u22.aivu', "J'ai vu un film.", 'I saw a film.', { tags: ['passe-avoir'], why: 'voir → vu. With avoir, the participle stays vu for elle too.', introducedIn: 'u22.l2' });
I(U22, 'u22.asfait', 'Tu as fait un gâteau ?', 'Did you make a cake?', { tags: ['passe-avoir', 'question-forms'], introducedIn: 'u22.l2' });
I(U22, 'u22.ellepris', 'Elle a pris le train.', 'She took the train.', { tags: ['passe-avoir'], why: 'With avoir, no agreement: elle a pris, not prise.', introducedIn: 'u22.l2' });
I(U22, 'u22.nousfait', 'Nous avons fait les courses.', 'We did the shopping.', { tags: ['passe-avoir'], introducedIn: 'u22.l2' });
I(U22, 'u22.onteu', 'Ils ont eu de la chance.', 'They were lucky.', { tags: ['passe-avoir'], introducedIn: 'u22.l2' });

I(U22, 'u22.naipas', "Je n'ai pas parlé.", "I didn't speak.", { tags: ['passe-avoir', 'neg-ne-pas'], why: 'ne… pas wraps the form of avoir: je n’ai pas parlé. The participle stays after pas.', introducedIn: 'u22.l3' });
I(U22, 'u22.napasman', "Nous n'avons pas mangé.", "We didn't eat.", { tags: ['passe-avoir', 'neg-ne-pas'], introducedIn: 'u22.l3' });
I(U22, 'u22.napaspris', "Il n'a pas pris le bus.", "He didn't take the bus.", { tags: ['passe-avoir', 'neg-ne-pas'], introducedIn: 'u22.l3' });
I(U22, 'u22.napasfait', "Je n'ai pas fait de gâteau.", "I didn't make a cake.", { tags: ['passe-avoir', 'neg-pas-de'], introducedIn: 'u22.l3' });
I(U22, 'u22.napasvu', "Elle n'a pas vu le film.", "She didn't see the film.", { tags: ['passe-avoir', 'neg-ne-pas'], introducedIn: 'u22.l3' });
I(U22, 'u22.tuapas', "Tu n'as pas fini ?", "Didn't you finish?", { tags: ['passe-avoir', 'question-forms'], introducedIn: 'u22.l3' });
I(U22, 'u22.vouspas', "Vous n'avez pas mangé ?", "Didn't you eat? (polite)", { tags: ['passe-avoir', 'tu-vous'], introducedIn: 'u22.l3' });
I(U22, 'u22.ilspas', "Ils n'ont pas fini.", "They didn't finish.", { tags: ['passe-avoir', 'neg-ne-pas'], introducedIn: 'u22.l3' });

I(U22, 'u22.hier2', "Hier, j'ai parlé avec Sara.", 'Yesterday I spoke with Sara.', { tags: ['passe-avoir'], introducedIn: 'u22.l4' });
I(U22, 'u22.avanthier', 'avant-hier', 'the day before yesterday', { kind: 'word', tags: ['passe-avoir'], introducedIn: 'u22.l4' });
I(U22, 'u22.semder', 'la semaine dernière', 'last week', N('f', { tags: ['passe-avoir'], introducedIn: 'u22.l4' }));
I(U22, 'u22.wedernier', 'le week-end dernier', 'last weekend', N('m', { tags: ['passe-avoir', 'gender-agreement'], introducedIn: 'u22.l4' }));
I(U22, 'u22.cematin2', "Ce matin, j'ai pris le bus.", 'This morning I took the bus.', { tags: ['passe-avoir', 'prep-transport'], introducedIn: 'u22.l4' });
I(U22, 'u22.soirhier', 'hier soir', 'yesterday evening', { kind: 'word', tags: ['passe-avoir'], introducedIn: 'u22.l4' });
I(U22, 'u22.annee', "l'année dernière", 'last year', N('f', { tags: ['passe-avoir', 'elision'], introducedIn: 'u22.l4' }));
I(U22, 'u22.toutheure', "tout à l'heure", 'a little while ago', { kind: 'word', tags: ['passe-avoir', 'elision'], why: 'Here it means earlier today. It can also mean a bit later; the tense shows which.', introducedIn: 'u22.l4' });

I(U22, 'u22.faitquoi', 'Tu as fait quoi ?', 'What did you do? (casual)', { tags: ['passe-avoir', 'question-words'], introducedIn: 'u22.l5' });
I(U22, 'u22.questce2', "Qu'est-ce que tu as fait ?", 'What did you do? (est-ce que)', { tags: ['passe-avoir', 'question-forms'], introducedIn: 'u22.l5' });
I(U22, 'u22.vousfait', "Qu'est-ce que vous avez fait ?", 'What did you do? (polite)', { tags: ['passe-avoir', 'tu-vous'], introducedIn: 'u22.l5' });
I(U22, 'u22.mangeou', 'Tu as mangé où ?', 'Where did you eat?', { tags: ['passe-avoir', 'question-words'], introducedIn: 'u22.l5' });
I(U22, 'u22.avecqui2', 'Tu as parlé avec qui ?', 'Who did you speak with?', { tags: ['passe-avoir', 'question-words'], introducedIn: 'u22.l5' });
I(U22, 'u22.quand2', 'Tu as fini quand ?', 'When did you finish?', { tags: ['passe-avoir', 'question-words'], introducedIn: 'u22.l5' });
I(U22, 'u22.ouihier', 'Oui, hier soir.', 'Yes, yesterday evening.', { tags: ['passe-avoir'], introducedIn: 'u22.l5' });
I(U22, 'u22.paschose', 'Pas grand-chose.', 'Not much.', { tags: ['passe-avoir'], introducedIn: 'u22.l5' });

I(U22, 'u22.salut2', 'Salut ! Tu as passé un bon week-end ?', 'Hi! Did you have a good weekend?', { tags: ['passe-avoir', 'tu-vous'], why: 'passer un week-end takes avoir: tu as passé.', introducedIn: 'u22.l6' });
I(U22, 'u22.super3', 'Oui, super.', 'Yes, great.', { tags: ['passe-avoir'], introducedIn: 'u22.l6' });
I(U22, 'u22.samedi2', "Samedi, j'ai vu un film.", 'On Saturday I saw a film.', { tags: ['passe-avoir'], introducedIn: 'u22.l6' });
I(U22, 'u22.dimanche2', "Dimanche, j'ai mangé avec mes parents.", 'On Sunday I ate with my parents.', { tags: ['passe-avoir', 'poss-gender'], introducedIn: 'u22.l6' });
I(U22, 'u22.ettoi3', 'Et toi, tu as fait quoi ?', 'And you, what did you do?', { tags: ['passe-avoir', 'question-words'], introducedIn: 'u22.l6' });
I(U22, 'u22.bof', 'Bof, pas grand-chose.', 'Oh, not much.', { tags: ['passe-avoir'], introducedIn: 'u22.l6' });

const unit22 = {
  id: 'u22', title: 'Hier', emoji: '📅', topic: 'Passé composé with avoir, negation, yesterday',
  can: 'Je peux raconter ce que j’ai fait hier, avec avoir et la négation.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'Passé composé with avoir: j’ai parlé, tu as mangé, il a fini, nous avons travaillé, vous avez pris, ils ont eu.',
      'Participles: -er → é (parlé), -ir → i (fini). Irregular: fait, pris, eu, vu.',
      'With avoir, the participle does not agree in this unit: elle a pris le train.',
      'Negation wraps avoir: je n’ai pas parlé. The participle stays after pas.'
    ],
    edito: 'Édito A2 — passé composé (chapter reference only).'
  },
  nodes: [
    {
      id: 'u22.l1', kind: 'lesson', title: "J'ai parlé", topic: 'Regular past with avoir',
      items: ['u22.aiparle', 'u22.aimange', 'u22.aifini', 'u22.aitrav', 'u22.tuasparle', 'u22.nousavons', 'u22.ila', 'u22.onaparle'],
      conj: ['parler', 'manger', 'finir'], conjTense: 'pc',
      sentences: [
        { fr: "J'ai parlé avec Sara.", en: 'I spoke with Sara.', uses: ['u22.aiparle'], distract: ['parler', 'parle'] },
        { fr: "J'ai mangé une soupe.", en: 'I ate a soup.', uses: ['u22.aimange'], distract: ['manger', 'mange'] },
        { fr: "J'ai fini le dessert.", en: 'I finished the dessert.', uses: ['u22.aifini'], distract: ['finir', 'fini s'] },
        { fr: 'Nous avons mangé ensemble.', en: 'We ate together.', uses: ['u22.nousavons'], distract: ['avons pas', 'sommes'] }
      ],
      gaps: [
        { fr: "J'ai ___ avec Sara.", ans: 'parlé', opts: ['parler', 'parlai'], en: 'I spoke with Sara.', uses: ['u22.aiparle'], tags: ['passe-avoir'] },
        { fr: "J'ai ___ une soupe.", ans: 'mangé', opts: ['manger', 'mangea'], en: 'I ate a soup.', uses: ['u22.aimange'], tags: ['passe-avoir'] },
        { fr: "J'ai ___ le dessert.", ans: 'fini', opts: ['finir', 'finissé'], en: 'I finished the dessert.', uses: ['u22.aifini'], tags: ['passe-avoir'] },
        { fr: "J'ai ___ samedi.", ans: 'travaillé', opts: ['travailler', 'travail'], en: 'I worked on Saturday.', uses: ['u22.aitrav'], tags: ['passe-avoir'] },
        { fr: 'Tu ___ parlé avec Léa ?', ans: 'as', opts: ['a', 'ai'], en: 'Did you speak with Léa?', uses: ['u22.tuasparle'], tags: ['passe-avoir'] },
        { fr: 'Nous ___ mangé ensemble.', ans: 'avons', opts: ['avez', 'sont'], en: 'We ate together.', uses: ['u22.nousavons'], tags: ['passe-avoir'] },
        { fr: 'Il ___ fini à huit heures.', ans: 'a', opts: ['as', 'est'], en: 'He finished at eight.', uses: ['u22.ila'], tags: ['passe-avoir'] },
        { fr: 'On a ___ hier.', ans: 'parlé', opts: ['parler', 'parlai'], en: 'We spoke yesterday.', uses: ['u22.onaparle'], tags: ['passe-avoir'] }
      ],
      chooses: [
        { en: 'I spoke with Sara.', ans: "J'ai parlé avec Sara.", opts: ["J'ai parler avec Sara.", 'Je suis parlé avec Sara.'], uses: ['u22.aiparle'], tags: ['passe-avoir'] },
        { en: 'I finished the dessert.', ans: "J'ai fini le dessert.", opts: ["J'ai finir le dessert.", 'Je suis fini le dessert.'], uses: ['u22.aifini'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as parlé avec Léa ?' }], ans: 'Oui, on a parlé hier.', opts: ["Oui, j'ai parler hier.", 'Non, je suis mangé.'], uses: ['u22.tuasparle', 'u22.onaparle'] },
        { ctx: [{ s: 'Marc', fr: 'Vous avez mangé ?' }], ans: 'Oui, nous avons mangé ensemble.', opts: ['Oui, nous sommes mangé.', "Non, j'ai fini le bus."], uses: ['u22.nousavons'] }
      ],
      sorts: [{
        q: 'Participe', buckets: ['-é', '-i'], tags: ['passe-avoir'],
        cards: [{ t: 'parlé', b: 0 }, { t: 'mangé', b: 0 }, { t: 'travaillé', b: 0 }, { t: 'fini', b: 1 }, { t: "j'ai fini", b: 1 }, { t: 'nous avons parlé', b: 0 }],
        uses: ['u22.aiparle', 'u22.aimange', 'u22.aitrav', 'u22.aifini']
      }],
      speak: ["J'ai parlé avec Sara.", "J'ai fini le dessert."]
    },
    {
      id: 'u22.l2', kind: 'lesson', title: 'Participe', topic: 'fait, pris, eu, vu',
      items: ['u22.aifait', 'u22.aipris', 'u22.aieu', 'u22.aivu', 'u22.asfait', 'u22.ellepris', 'u22.nousfait', 'u22.onteu'],
      conj: ['faire', 'prendre', 'avoir', 'voir'], conjTense: 'pc',
      sentences: [
        { fr: "J'ai fait un gâteau.", en: 'I made a cake.', uses: ['u22.aifait'], distract: ['faire', 'fais'] },
        { fr: "J'ai pris le bus.", en: 'I took the bus.', uses: ['u22.aipris'], distract: ['prendre', 'pris e'] },
        { fr: "J'ai vu un film.", en: 'I saw a film.', uses: ['u22.aivu'], distract: ['voir', 'vue'] },
        { fr: 'Elle a pris le train.', en: 'She took the train.', uses: ['u22.ellepris'], distract: ['prise', 'est'] }
      ],
      gaps: [
        { fr: "J'ai ___ un gâteau.", ans: 'fait', opts: ['faire', 'fais'], en: 'I made a cake.', uses: ['u22.aifait'], tags: ['passe-avoir'] },
        { fr: "J'ai ___ le bus.", ans: 'pris', opts: ['prendre', 'prendu'], en: 'I took the bus.', uses: ['u22.aipris'], tags: ['passe-avoir'] },
        { fr: "J'ai ___ un rendez-vous.", ans: 'eu', opts: ['avoir', 'eus'], en: 'I had an appointment.', uses: ['u22.aieu'], tags: ['passe-avoir'] },
        { fr: "J'ai ___ un film.", ans: 'vu', opts: ['voir', 'vue'], en: 'I saw a film.', uses: ['u22.aivu'], tags: ['passe-avoir'], why: 'With avoir, vu does not become vue.' },
        { fr: 'Tu as ___ un gâteau ?', ans: 'fait', opts: ['faire', 'faites'], en: 'Did you make a cake?', uses: ['u22.asfait'] },
        { fr: 'Elle a ___ le train.', ans: 'pris', opts: ['prise', 'pris e'], en: 'She took the train.', uses: ['u22.ellepris'], tags: ['passe-avoir'] },
        { fr: 'Nous avons ___ les courses.', ans: 'fait', opts: ['faire', 'faits'], en: 'We did the shopping.', uses: ['u22.nousfait'] },
        { fr: 'Ils ont ___ de la chance.', ans: 'eu', opts: ['eus', 'avoir'], en: 'They were lucky.', uses: ['u22.onteu'] }
      ],
      chooses: [
        { en: 'I took the bus.', ans: "J'ai pris le bus.", opts: ["J'ai prendre le bus.", "J'ai prendu le bus."], uses: ['u22.aipris'], tags: ['passe-avoir'] },
        { en: 'She took the train.', ans: 'Elle a pris le train.', opts: ['Elle a prise le train.', 'Elle est pris le train.'], uses: ['u22.ellepris'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as fait un gâteau ?' }], ans: "Oui, j'ai fait un gâteau.", opts: ["Oui, j'ai faire un gâteau.", 'Non, je suis fait.'], uses: ['u22.asfait', 'u22.aifait'] },
        { ctx: [{ s: 'Marc', fr: 'Tu as vu le film ?' }], ans: "Oui, j'ai vu un film.", opts: ["Oui, j'ai vue un film.", 'Non, elle a prise le train.'], uses: ['u22.aivu'] }
      ],
      sorts: [{
        q: 'Quel participe ?', buckets: ['fait / pris', 'eu / vu'], tags: ['passe-avoir'],
        cards: [{ t: "j'ai fait", b: 0 }, { t: "j'ai pris", b: 0 }, { t: 'elle a pris', b: 0 }, { t: "j'ai eu", b: 1 }, { t: "j'ai vu", b: 1 }, { t: 'ils ont eu', b: 1 }],
        uses: ['u22.aifait', 'u22.aipris', 'u22.ellepris', 'u22.aieu', 'u22.aivu', 'u22.onteu']
      }],
      speak: ["J'ai pris le bus.", "J'ai vu un film."]
    },
    { id: 'u22.d1', kind: 'drill', title: 'Sprint hier', domain: 'a2pc' },
    {
      id: 'u22.l3', kind: 'lesson', title: 'Pas parlé', topic: 'Negation in the past',
      items: ['u22.naipas', 'u22.napasman', 'u22.napaspris', 'u22.napasfait', 'u22.napasvu', 'u22.tuapas', 'u22.vouspas', 'u22.ilspas'],
      sentences: [
        { fr: "Je n'ai pas parlé.", en: "I didn't speak.", uses: ['u22.naipas'], distract: ['ai pas', 'ne parlé'] },
        { fr: "Nous n'avons pas mangé.", en: "We didn't eat.", uses: ['u22.napasman'], distract: ['avons pas', 'sommes'] },
        { fr: "Il n'a pas pris le bus.", en: "He didn't take the bus.", uses: ['u22.napaspris'], distract: ['a pas', 'est'] },
        { fr: "Je n'ai pas fait de gâteau.", en: "I didn't make a cake.", uses: ['u22.napasfait'], distract: ['un', 'du'] }
      ],
      gaps: [
        { fr: "Je n'___ pas parlé.", ans: 'ai', opts: ['as', 'a'], en: "I didn't speak.", uses: ['u22.naipas'], tags: ['neg-ne-pas', 'passe-avoir'] },
        { fr: "Nous n'___ pas mangé.", ans: 'avons', opts: ['avez', 'ont'], en: "We didn't eat.", uses: ['u22.napasman'], tags: ['passe-avoir'] },
        { fr: "Il n'a pas ___ le bus.", ans: 'pris', opts: ['prendre', 'prise'], en: "He didn't take the bus.", uses: ['u22.napaspris'], tags: ['passe-avoir'] },
        { fr: "Je n'ai pas fait ___ gâteau.", ans: 'de', opts: ['un', 'du'], en: "I didn't make a cake.", uses: ['u22.napasfait'], tags: ['neg-pas-de'] },
        { fr: "Elle n'a pas ___ le film.", ans: 'vu', opts: ['vue', 'voir'], en: "She didn't see the film.", uses: ['u22.napasvu'], tags: ['passe-avoir'] },
        { fr: "Tu n'as pas ___ ?", ans: 'fini', opts: ['finir', 'finie'], en: "Didn't you finish?", uses: ['u22.tuapas'] },
        { fr: "Vous n'avez pas ___ ?", ans: 'mangé', opts: ['manger', 'mangée'], en: "Didn't you eat?", uses: ['u22.vouspas'], tags: ['tu-vous'] },
        { fr: "Ils n'ont pas ___.", ans: 'fini', opts: ['finir', 'finis'], en: "They didn't finish.", uses: ['u22.ilspas'] }
      ],
      chooses: [
        { en: "I didn't speak.", ans: "Je n'ai pas parlé.", opts: ["J'ai pas parlé.", 'Je ne ai pas parlé.'], uses: ['u22.naipas'], tags: ['neg-ne-pas', 'passe-avoir'] },
        { en: "I didn't make a cake.", ans: "Je n'ai pas fait de gâteau.", opts: ["Je n'ai pas fait un gâteau.", "Je n'ai pas fait du gâteau."], uses: ['u22.napasfait'], tags: ['neg-pas-de'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as parlé avec Léa ?' }], ans: "Non, je n'ai pas parlé.", opts: ["Non, j'ai pas parlé.", 'Oui, je ne ai parlé pas.'], uses: ['u22.naipas'] },
        { ctx: [{ s: 'Marc', fr: 'Vous avez mangé ?' }], ans: "Non, nous n'avons pas mangé.", opts: ['Non, nous avons pas mangé.', "Oui, ils n'ont pas fini."], uses: ['u22.napasman'] }
      ],
      sorts: [{
        q: 'Où est pas ?', buckets: ['après avoir', 'pas de + nom'], tags: ['passe-avoir'],
        cards: [{ t: "n'ai pas parlé", b: 0 }, { t: "n'avons pas mangé", b: 0 }, { t: "n'a pas pris", b: 0 }, { t: 'pas de gâteau', b: 1 }, { t: "n'a pas vu", b: 0 }, { t: "n'ont pas fini", b: 0 }],
        uses: ['u22.naipas', 'u22.napasman', 'u22.napaspris', 'u22.napasfait', 'u22.napasvu', 'u22.ilspas']
      }],
      speak: ["Je n'ai pas parlé.", "Il n'a pas pris le bus."]
    },
    {
      id: 'u22.l4', kind: 'lesson', title: 'Hier soir', topic: 'When it happened',
      items: ['u22.hier2', 'u22.avanthier', 'u22.semder', 'u22.wedernier', 'u22.cematin2', 'u22.soirhier', 'u22.annee', 'u22.toutheure'],
      sentences: [
        { fr: "Hier, j'ai parlé avec Sara.", en: 'Yesterday I spoke with Sara.', uses: ['u22.hier2'], distract: ['demain', 'avant'] },
        { fr: 'La semaine dernière, nous avons mangé ensemble.', en: 'Last week we ate together.', uses: ['u22.semder'], distract: ['prochaine', 'dernière s'] },
        { fr: "Ce matin, j'ai pris le bus.", en: 'This morning I took the bus.', uses: ['u22.cematin2'], distract: ['soir', 'hier'] },
        { fr: "Tout à l'heure, j'ai vu Léa.", en: 'A little while ago I saw Léa.', uses: ['u22.toutheure'], distract: ['heure', 'demain'] }
      ],
      gaps: [
        { fr: "___, j'ai parlé avec Sara.", ans: 'Hier', opts: ['Demain', 'Avant'], en: 'Yesterday I spoke with Sara.', uses: ['u22.hier2'] },
        { fr: '___-hier, il a fini.', ans: 'Avant', opts: ['Après', 'Demain'], en: 'The day before yesterday, he finished.', uses: ['u22.avanthier'] },
        { fr: 'La semaine ___.', ans: 'dernière', opts: ['dernier', 'prochaine'], en: 'Last week.', uses: ['u22.semder'], tags: ['gender-agreement'], why: 'semaine is feminine: dernière.' },
        { fr: 'Le week-end ___.', ans: 'dernier', opts: ['dernière', 'prochain'], en: 'Last weekend.', uses: ['u22.wedernier'], tags: ['gender-agreement'] },
        { fr: "Ce ___, j'ai pris le bus.", ans: 'matin', opts: ['soir', 'hier'], en: 'This morning I took the bus.', uses: ['u22.cematin2'] },
        { fr: 'Hier ___.', ans: 'soir', opts: ['matin', 'demain'], en: 'Yesterday evening.', uses: ['u22.soirhier'] },
        { fr: "L'année ___.", ans: 'dernière', opts: ['dernier', 'prochaine'], en: 'Last year.', uses: ['u22.annee'], tags: ['gender-agreement'] },
        { fr: "Tout à l'___.", ans: 'heure', opts: ['heures', 'heur'], en: 'A little while ago.', uses: ['u22.toutheure'] }
      ],
      chooses: [
        { en: 'Last week.', ans: 'La semaine dernière.', opts: ['La semaine dernier.', 'Le semaine dernière.'], uses: ['u22.semder'], tags: ['gender-agreement'] },
        { en: 'Last weekend.', ans: 'Le week-end dernier.', opts: ['Le week-end dernière.', 'La week-end dernier.'], uses: ['u22.wedernier'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as parlé avec Léa quand ?' }], ans: 'Hier soir.', opts: ['Demain soir.', 'La semaine prochaine.'], uses: ['u22.soirhier'] },
        { ctx: [{ s: 'Marc', fr: 'Ce matin ?' }], ans: "Oui, ce matin, j'ai pris le bus.", opts: ["Non, l'année dernière seulement le bus.", 'Avant-hier le film.'], uses: ['u22.cematin2'] }
      ],
      sorts: [{
        q: 'dernière ou dernier ?', buckets: ['dernière', 'dernier'], tags: ['gender-agreement'],
        cards: [{ t: 'la semaine …', b: 0 }, { t: "l'année …", b: 0 }, { t: 'la nuit …', b: 0 }, { t: 'le week-end …', b: 1 }, { t: 'le jour …', b: 1 }, { t: 'le mois …', b: 1 }],
        uses: ['u22.semder', 'u22.annee', 'u22.wedernier']
      }],
      speak: ["Hier, j'ai parlé avec Sara.", "Ce matin, j'ai pris le bus."]
    },
    {
      id: 'u22.l5', kind: 'lesson', title: 'Tu as fait', topic: 'Questions about the past',
      items: ['u22.faitquoi', 'u22.questce2', 'u22.vousfait', 'u22.mangeou', 'u22.avecqui2', 'u22.quand2', 'u22.ouihier', 'u22.paschose'],
      sentences: [
        { fr: 'Tu as fait quoi ?', en: 'What did you do?', uses: ['u22.faitquoi'], distract: ['qui', 'où'] },
        { fr: "Qu'est-ce que tu as fait ?", en: 'What did you do?', uses: ['u22.questce2'], distract: ['qui', 'où'] },
        { fr: 'Tu as mangé où ?', en: 'Where did you eat?', uses: ['u22.mangeou'], distract: ['quoi', 'quand'] },
        { fr: 'Pas grand-chose.', en: 'Not much.', uses: ['u22.paschose'], distract: ['beaucoup', 'rien'] }
      ],
      gaps: [
        { fr: 'Tu as fait ___ ?', ans: 'quoi', opts: ['qui', 'où'], en: 'What did you do?', uses: ['u22.faitquoi'], tags: ['question-words'] },
        { fr: "Qu'est-ce que tu as ___ ?", ans: 'fait', opts: ['faire', 'fais'], en: 'What did you do?', uses: ['u22.questce2'], tags: ['passe-avoir'] },
        { fr: "Qu'est-ce que vous avez ___ ?", ans: 'fait', opts: ['faire', 'faites'], en: 'What did you do? (polite)', uses: ['u22.vousfait'], tags: ['tu-vous'] },
        { fr: 'Tu as mangé ___ ?', ans: 'où', opts: ['quoi', 'qui'], en: 'Where did you eat?', uses: ['u22.mangeou'], tags: ['question-words'] },
        { fr: 'Tu as parlé avec ___ ?', ans: 'qui', opts: ['quoi', 'où'], en: 'Who did you speak with?', uses: ['u22.avecqui2'], tags: ['question-words'] },
        { fr: 'Tu as fini ___ ?', ans: 'quand', opts: ['où', 'qui'], en: 'When did you finish?', uses: ['u22.quand2'], tags: ['question-words'] },
        { fr: 'Oui, hier ___.', ans: 'soir', opts: ['matin', 'demain'], en: 'Yes, yesterday evening.', uses: ['u22.ouihier'] },
        { fr: 'Pas ___-chose.', ans: 'grand', opts: ['grande', 'gros'], en: 'Not much.', uses: ['u22.paschose'] }
      ],
      chooses: [
        { en: 'What did you do? (polite)', ans: "Qu'est-ce que vous avez fait ?", opts: ["Qu'est-ce que vous avez faire ?", "Qu'est-ce que tu avez fait, madame ?"], uses: ['u22.vousfait'], tags: ['tu-vous'] },
        { en: 'Where did you eat?', ans: 'Tu as mangé où ?', opts: ['Tu as mangé quoi où ?', 'Tu es mangé où ?'], uses: ['u22.mangeou'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as fait quoi ?' }], ans: 'Pas grand-chose. Hier soir, j’ai vu un film.', opts: ['Demain, je vais voir un film.', "Qu'est-ce que tu as fait ?"], uses: ['u22.faitquoi', 'u22.paschose', 'u22.ouihier'] },
        { ctx: [{ s: 'Marc', fr: 'Tu as mangé où ?' }], ans: 'À la maison, avec Sara.', opts: ['Pas grand-chose le bus.', 'Tu as parlé avec qui ?'], uses: ['u22.mangeou'] }
      ],
      sorts: [{
        q: 'Le mot de la question', buckets: ['quoi', 'où / quand / qui'], tags: ['question-words'],
        cards: [{ t: 'tu as fait …', b: 0 }, { t: "qu'est-ce que", b: 0 }, { t: 'tu as mangé …', b: 1 }, { t: 'avec …', b: 1 }, { t: 'tu as fini …', b: 1 }, { t: 'hier soir', b: 1 }],
        uses: ['u22.faitquoi', 'u22.questce2', 'u22.mangeou', 'u22.avecqui2', 'u22.quand2', 'u22.ouihier']
      }],
      speak: ['Tu as fait quoi ?', 'Pas grand-chose.']
    },
    {
      id: 'u22.l6', kind: 'story', title: 'Week-end', topic: 'Sara asks about the weekend',
      items: ['u22.salut2', 'u22.super3', 'u22.samedi2', 'u22.dimanche2', 'u22.ettoi3', 'u22.bof'],
      sentences: [
        { fr: 'Salut ! Tu as passé un bon week-end ?', en: 'Hi! Did you have a good weekend?', uses: ['u22.salut2'], distract: ['es passé', 'passer'] },
        { fr: "Samedi, j'ai vu un film.", en: 'On Saturday I saw a film.', uses: ['u22.samedi2'], distract: ['voir', 'vue'] },
        { fr: "Dimanche, j'ai mangé avec mes parents.", en: 'On Sunday I ate with my parents.', uses: ['u22.dimanche2'], distract: ['mon', 'ma'] },
        { fr: 'Bof, pas grand-chose.', en: 'Oh, not much.', uses: ['u22.bof'], distract: ['super', 'beaucoup'] }
      ],
      gaps: [
        { fr: 'Tu as ___ un bon week-end ?', ans: 'passé', opts: ['passer', 'passée'], en: 'Did you have a good weekend?', uses: ['u22.salut2'], tags: ['passe-avoir'], why: 'passer + a period of time takes avoir.' },
        { fr: 'Oui, ___.', ans: 'super', opts: ['bof', 'rien'], en: 'Yes, great.', uses: ['u22.super3'] },
        { fr: "Samedi, j'ai ___ un film.", ans: 'vu', opts: ['voir', 'vue'], en: 'On Saturday I saw a film.', uses: ['u22.samedi2'] },
        { fr: "Dimanche, j'ai mangé avec ___ parents.", ans: 'mes', opts: ['mon', 'ma'], en: 'On Sunday I ate with my parents.', uses: ['u22.dimanche2'], tags: ['poss-gender'] },
        { fr: 'Et toi, tu as fait ___ ?', ans: 'quoi', opts: ['qui', 'où'], en: 'And you, what did you do?', uses: ['u22.ettoi3'] },
        { fr: '___, pas grand-chose.', ans: 'Bof', opts: ['Super', 'Oui'], en: 'Oh, not much.', uses: ['u22.bof'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Salut ! Tu as passé un bon week-end ?' }], ans: "Oui, super. Samedi, j'ai vu un film.", opts: ['Bof, demain.', "Non, je vais passer."], uses: ['u22.salut2', 'u22.super3', 'u22.samedi2'] },
        { ctx: [{ s: 'Sara', fr: 'Et toi, tu as fait quoi ?' }], ans: 'Bof, pas grand-chose.', opts: ['Oui, super, le train est pris.', 'Dimanche, je vais manger.'], uses: ['u22.ettoi3', 'u22.bof'] }
      ],
      story: {
        title: 'Le week-end de Sara',
        lines: [
          { s: 'Sara', fr: 'Salut ! Tu as passé un bon week-end ?', en: 'Hi! Did you have a good weekend?' },
          { s: 'Ali', fr: 'Oui, super.', en: 'Yes, great.' },
          { s: 'Sara', fr: 'Tu as fait quoi ?', en: 'What did you do?' },
          { s: 'Ali', fr: "Samedi, j'ai vu un film. Dimanche, j'ai mangé avec mes parents.", en: 'On Saturday I saw a film. On Sunday I ate with my parents.' },
          { s: 'Sara', fr: 'Et le bus ?', en: 'And the bus?' },
          { s: 'Ali', fr: "Ce matin, j'ai pris le bus. Et toi, tu as fait quoi ?", en: 'This morning I took the bus. And you, what did you do?' },
          { s: 'Sara', fr: 'Bof, pas grand-chose.', en: 'Oh, not much.' }
        ],
        qs: [
          { q: 'Ali a passé un bon week-end ?', ans: 'Oui.', opts: ['Non.', 'Il ne sait pas.'], lines: [1] },
          { q: 'Ali a fait quoi samedi ?', ans: 'Il a vu un film.', opts: ['Il a pris le bus.', 'Il a mangé avec ses parents.'], lines: [3] },
          { q: 'Sara a fait beaucoup de choses ?', ans: 'Non, pas grand-chose.', opts: ['Oui, super.', 'Elle a vu un film.'], lines: [6] }
        ]
      },
      speak: ['Salut ! Tu as passé un bon week-end ?', 'Bof, pas grand-chose.']
    },
    { id: 'u22.d2', kind: 'drill', title: 'Sprint quand', domain: 'a2quand' },
    { id: 'u22.cp', kind: 'checkpoint', title: 'Boss hier' }
  ]
};

export const unitsA2 = [unit18, unit19, unit20, unit21, unit22];

export const drillsA2 = [
  { id: 'a2menu', title: 'La carte', kind: 'items', items: ['u18.carte', 'u18.entree', 'u18.plat', 'u18.dessert', 'u18.soupe', 'u18.frites', 'u18.sauce', 'u18.boisson', 'u18.vaisprendre', 'u18.voudrais'], unlockAt: 'u18.l2' },
  { id: 'a2note', title: 'Réserver', kind: 'items', items: ['u18.addition', 'u18.addsvp', 'u18.carteb', 'u18.especes', 'u18.pourboire', 'u18.reserver', 'u18.pourdeux', 'u18.note', 'u18.complet', 'u18.adore'], unlockAt: 'u18.l6' },
  { id: 'a2taille', title: 'Tailles', kind: 'items', items: ['u19.pantalon', 'u19.chemise', 'u19.robe', 'u19.jupe', 'u19.manteau', 'u19.chaussures', 'u19.pull', 'u19.veste', 'u19.tropgrand', 'u19.assez'], unlockAt: 'u19.l2' },
  { id: 'a2ce', title: 'Ce, cette', kind: 'gaps', unlockAt: 'u19.l3', gaps: [
    { fr: 'Je prends ___ pantalon.', ans: 'ce', opts: ['cet', 'cette'], en: 'I take this pair of trousers.' },
    { fr: 'Je prends ___ imperméable.', ans: 'cet', opts: ['ce', 'cette'], en: 'I take this raincoat.' },
    { fr: 'Je prends ___ robe.', ans: 'cette', opts: ['ce', 'cet'], en: 'I take this dress.' },
    { fr: 'Je prends ___ chaussures.', ans: 'ces', opts: ['ce', 'cette'], en: 'I take these shoes.' },
    { fr: 'La robe est trop ___.', ans: 'grande', opts: ['grand', 'grands'], en: 'The dress is too big.' },
    { fr: "C'est ___ cher.", ans: 'trop', opts: ['assez', 'pas'], en: "It's too expensive." }
  ] },
  { id: 'a2mal', title: 'Le corps', kind: 'items', items: ['u20.tete', 'u20.bras', 'u20.jambe', 'u20.dos', 'u20.ventre', 'u20.gorge', 'u20.main', 'u20.pied', 'u20.maltete', 'u20.maldos'], unlockAt: 'u20.l2' },
  { id: 'a2faut', title: 'Il faut', kind: 'items', items: ['u20.ilfaut', 'u20.ilfautp', 'u20.ilfautb', 'u20.tudois', 'u20.vousdevez', 'u20.jedois', 'u20.nefaut', 'u20.pasdevoir', 'u20.pharmacie', 'u20.sirop'], unlockAt: 'u20.l5' },
  { id: 'a2ville', title: 'La ville', kind: 'items', items: ['u21.mairie', 'u21.place', 'u21.pont', 'u21.rue', 'u21.eglise', 'u21.hotel', 'u21.quartier', 'u21.marche', 'u21.tournez', 'u21.continuez'], unlockAt: 'u21.l2' },
  { id: 'a2ordre', title: 'Impératif', kind: 'items', items: ['u21.tourne', 'u21.tournons', 'u21.netournez', 'u21.continue', 'u21.prendsr', 'u21.allons', 'u21.pardon', 'u21.arretez'], unlockAt: 'u21.l3' },
  { id: 'a2pc', title: 'Passé avec avoir', kind: 'conj', verbs: ['parler', 'manger', 'finir', 'faire', 'prendre', 'avoir', 'voir'], tense: 'pc', unlockAt: 'u22.l2' },
  { id: 'a2quand', title: 'Hier', kind: 'items', items: ['u22.hier2', 'u22.avanthier', 'u22.semder', 'u22.wedernier', 'u22.cematin2', 'u22.soirhier', 'u22.annee', 'u22.toutheure', 'u22.faitquoi', 'u22.paschose'], unlockAt: 'u22.l5' }
];
