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

/* ============ UNIT 23 — Je suis allé(e) ============ */
const U23 = 'u23';

I(U23, 'u23.suisalle', 'Je suis allé à Lyon.', 'I went to Lyon. (said by a man)', { tags: ['passe-etre'], why: 'aller takes être. A man says allé, a woman says allée.', introducedIn: 'u23.l1' });
I(U23, 'u23.elleallee', 'Elle est allée à Paris.', 'She went to Paris.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u23.l1' });
I(U23, 'u23.parti', 'Il est parti à huit heures.', 'He left at eight.', { tags: ['passe-etre', 'time-telling'], introducedIn: 'u23.l1' });
I(U23, 'u23.arrivee', 'Nous sommes arrivés hier.', 'We arrived yesterday.', { tags: ['passe-etre'], introducedIn: 'u23.l1' });
I(U23, 'u23.venue', 'Léa est venue avec moi.', 'Léa came with me.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u23.l1' });
I(U23, 'u23.sorti', 'Tu es sorti ?', 'Did you go out? (to a man)', { tags: ['passe-etre', 'question-forms'], introducedIn: 'u23.l1' });
I(U23, 'u23.restes', 'Ils sont restés à la maison.', 'They stayed home.', { tags: ['passe-etre'], introducedIn: 'u23.l1' });
I(U23, 'u23.tombe', 'Je suis tombé.', 'I fell. (said by a man)', { tags: ['passe-etre'], introducedIn: 'u23.l1' });

I(U23, 'u23.allee', 'Je suis allée à Lyon.', 'I went to Lyon. (said by a woman)', { tags: ['passe-etre', 'gender-agreement'], why: 'With être, the participle agrees with the subject.', introducedIn: 'u23.l2' });
I(U23, 'u23.alles', 'Ils sont allés au marché.', 'They went to the market.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u23.l2' });
I(U23, 'u23.allees', 'Elles sont allées à la poste.', 'They went to the post office. (women)', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u23.l2' });
I(U23, 'u23.partie', 'Elle est partie ce matin.', 'She left this morning.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u23.l2' });
I(U23, 'u23.partis', 'Ils sont partis en train.', 'They left by train.', { tags: ['passe-etre', 'prep-transport'], introducedIn: 'u23.l2' });
I(U23, 'u23.arriveef', 'Elle est arrivée à midi.', 'She arrived at noon.', { tags: ['passe-etre', 'time-telling'], introducedIn: 'u23.l2' });
I(U23, 'u23.venus', 'Ils sont venus hier soir.', 'They came yesterday evening.', { tags: ['passe-etre'], introducedIn: 'u23.l2' });
I(U23, 'u23.entree2', 'Nous sommes entrés.', 'We went in.', { tags: ['passe-etre'], introducedIn: 'u23.l2' });

I(U23, 'u23.meleve', 'Je me suis levé à sept heures.', 'I got up at seven. (man)', { tags: ['passe-etre', 'pronominal'], why: 'A pronominal verb takes être: je me suis levé.', introducedIn: 'u23.l3' });
I(U23, 'u23.melevee', 'Je me suis levée à sept heures.', 'I got up at seven. (woman)', { tags: ['passe-etre', 'pronominal', 'gender-agreement'], introducedIn: 'u23.l3' });
I(U23, 'u23.tuleve', "Tu t'es levé tôt ?", 'Did you get up early? (to a man)', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u23.l3' });
I(U23, 'u23.sest', "Elle s'est levée tard.", 'She got up late.', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u23.l3' });
I(U23, 'u23.nousleve', 'Nous nous sommes levés tôt.', 'We got up early.', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u23.l3' });
I(U23, 'u23.vousleve', 'Vous vous êtes levés à huit heures.', 'You got up at eight. (polite, plural)', { tags: ['passe-etre', 'pronominal', 'tu-vous'], introducedIn: 'u23.l3' });
I(U23, 'u23.selave', "Il s'est lavé.", 'He washed.', { tags: ['passe-etre', 'pronominal'], introducedIn: 'u23.l3' });
I(U23, 'u23.sesont', 'Elles se sont couchées tard.', 'They went to bed late. (women)', { tags: ['passe-etre', 'pronominal', 'gender-agreement'], introducedIn: 'u23.l3' });

I(U23, 'u23.auxavoir', "J'ai mangé, puis je suis sorti.", 'I ate, then I went out.', { tags: ['passe-etre', 'passe-avoir'], why: 'manger takes avoir. sortir takes être.', introducedIn: 'u23.l4' });
I(U23, 'u23.aipris2', "J'ai pris le train et je suis arrivé.", 'I took the train and I arrived. (man)', { tags: ['passe-etre', 'passe-avoir'], introducedIn: 'u23.l4' });
I(U23, 'u23.vueu', "Elle a vu Léa et elle est partie.", 'She saw Léa and she left.', { tags: ['passe-etre', 'passe-avoir'], introducedIn: 'u23.l4' });
I(U23, 'u23.suisreste', 'Je suis resté à la maison.', 'I stayed home. (man)', { tags: ['passe-etre'], introducedIn: 'u23.l4' });
I(U23, 'u23.aifait2', "J'ai fait la valise.", 'I packed the suitcase.', { tags: ['passe-avoir'], introducedIn: 'u23.l4' });
I(U23, 'u23.valise', 'la valise', 'the suitcase', N('f', { pic: '🧳', tags: ['gender-agreement'], introducedIn: 'u23.l4' }));
I(U23, 'u23.billet', 'le billet', 'the ticket', N('m', { pic: '🎫', tags: ['gender-agreement'], introducedIn: 'u23.l4' }));
I(U23, 'u23.quai2', 'le quai', 'the platform', N('m', { pic: '🚉', tags: ['gender-agreement'], introducedIn: 'u23.l4' }));

I(U23, 'u23.nesuis', 'Je suis né à Chiraz.', 'I was born in Shiraz. (man)', { tags: ['passe-etre'], why: 'naître takes être: je suis né / je suis née.', introducedIn: 'u23.l5' });
I(U23, 'u23.nee', 'Elle est née à Téhéran.', 'She was born in Tehran.', { tags: ['passe-etre', 'gender-agreement'], introducedIn: 'u23.l5' });
I(U23, 'u23.nes', 'Ils sont nés en Iran.', 'They were born in Iran.', { tags: ['passe-etre', 'prep-country'], introducedIn: 'u23.l5' });
I(U23, 'u23.nees', 'Elles sont nées en France.', 'They were born in France. (women)', { tags: ['passe-etre', 'prep-country'], introducedIn: 'u23.l5' });
I(U23, 'u23.annee2', 'en 1990', 'in 1990', { kind: 'word', tags: ['dates'], introducedIn: 'u23.l5' });
I(U23, 'u23.oune', 'Tu es né où ?', 'Where were you born? (to a man)', { tags: ['passe-etre', 'question-words'], introducedIn: 'u23.l5' });
I(U23, 'u23.quandne', 'Vous êtes née quand ?', 'When were you born? (to a woman)', { tags: ['passe-etre', 'tu-vous'], introducedIn: 'u23.l5' });
I(U23, 'u23.habite2', "J'ai habité à Lyon pendant un an.", 'I lived in Lyon for a year.', { tags: ['passe-avoir'], why: 'habiter takes avoir. pendant + a finished length of time.', introducedIn: 'u23.l5' });

I(U23, 'u23.voyage', 'le voyage', 'the trip', N('m', { pic: '🧳', tags: ['gender-agreement'], introducedIn: 'u23.l6' }));
I(U23, 'u23.leapart', 'Léa est partie lundi.', 'Léa left on Monday.', { tags: ['passe-etre'], introducedIn: 'u23.l6' });
I(U23, 'u23.leaarr', 'Elle est arrivée à Paris le soir.', 'She arrived in Paris in the evening.', { tags: ['passe-etre'], introducedIn: 'u23.l6' });
I(U23, 'u23.learet', 'Elle est rentrée dimanche.', 'She came back on Sunday.', { tags: ['passe-etre'], introducedIn: 'u23.l6' });
I(U23, 'u23.raconte', 'Elle a raconté son voyage.', 'She told the story of her trip.', { tags: ['passe-avoir'], introducedIn: 'u23.l6' });
I(U23, 'u23.super4', "C'était super.", 'It was great.', { tags: ['imparfait'], why: 'c’était is the imparfait. You only need to recognise it here.', introducedIn: 'u23.l6' });

const unit23 = {
  id: 'u23', title: 'Je suis allé(e)', emoji: '🚶', topic: 'Passé composé with être, agreement, pronominal verbs',
  can: 'Je peux raconter un déplacement au passé, avec être et l’accord.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'Most verbs take avoir. Movement and life verbs take être: aller, arriver, partir, sortir, venir, entrer, rester, tomber, naître, mourir, and the return verbs.',
      'The participle agrees with the subject: allé, allée, allés, allées. elle est allée, ils sont allés, elles sont allées.',
      'Pronominal verbs also take être: je me suis levé, elle s’est levée, nous nous sommes levés.',
      'naître: je suis né à Chiraz, elle est née à Téhéran.'
    ],
    edito: 'Édito A2 — passé avec être (chapter reference only).'
  },
  nodes: [
    {
      id: 'u23.l1', kind: 'lesson', title: 'Suis allé', topic: 'être in the past',
      items: ['u23.suisalle', 'u23.elleallee', 'u23.parti', 'u23.arrivee', 'u23.venue', 'u23.sorti', 'u23.restes', 'u23.tombe'],
      conj: ['aller', 'partir', 'venir'], conjTense: 'pc',
      sentences: [
        { fr: 'Je suis allé à Lyon.', en: 'I went to Lyon.', uses: ['u23.suisalle'], distract: ['ai', 'allé e'] },
        { fr: 'Elle est allée à Paris.', en: 'She went to Paris.', uses: ['u23.elleallee'], distract: ['allé', 'a'] },
        { fr: 'Il est parti à huit heures.', en: 'He left at eight.', uses: ['u23.parti'], distract: ['a', 'partie'] },
        { fr: 'Nous sommes arrivés hier.', en: 'We arrived yesterday.', uses: ['u23.arrivee'], distract: ['avons', 'arrivée'] }
      ],
      gaps: [
        { fr: 'Je ___ allé à Lyon.', ans: 'suis', opts: ['ai', 'es'], en: 'I went to Lyon.', uses: ['u23.suisalle'], tags: ['passe-etre'] },
        { fr: 'Elle est ___ à Paris.', ans: 'allée', opts: ['allé', 'allés'], en: 'She went to Paris.', uses: ['u23.elleallee'], tags: ['passe-etre', 'gender-agreement'] },
        { fr: 'Il est ___ à huit heures.', ans: 'parti', opts: ['partie', 'partis'], en: 'He left at eight.', uses: ['u23.parti'], tags: ['passe-etre'] },
        { fr: 'Nous sommes ___ hier.', ans: 'arrivés', opts: ['arrivé', 'arrivée'], en: 'We arrived yesterday.', uses: ['u23.arrivee'], tags: ['passe-etre'] },
        { fr: 'Léa est ___ avec moi.', ans: 'venue', opts: ['venu', 'venus'], en: 'Léa came with me.', uses: ['u23.venue'], tags: ['gender-agreement'] },
        { fr: 'Tu es ___ ?', ans: 'sorti', opts: ['sortie', 'sortis'], en: 'Did you go out? (to a man)', uses: ['u23.sorti'] },
        { fr: 'Ils sont ___ à la maison.', ans: 'restés', opts: ['resté', 'restées'], en: 'They stayed home.', uses: ['u23.restes'] },
        { fr: 'Je suis ___.', ans: 'tombé', opts: ['tombée', 'tombés'], en: 'I fell. (man)', uses: ['u23.tombe'], tags: ['passe-etre'] }
      ],
      chooses: [
        { en: 'She went to Paris.', ans: 'Elle est allée à Paris.', opts: ['Elle est allé à Paris.', 'Elle a allée à Paris.'], uses: ['u23.elleallee'], tags: ['passe-etre'] },
        { en: 'I went to Lyon. (man)', ans: 'Je suis allé à Lyon.', opts: ['Je ai allé à Lyon.', 'Je suis allée à Lyon, dit Marc.'], uses: ['u23.suisalle'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu es allé à Lyon ?' }], ans: 'Oui, je suis allé à Lyon.', opts: ['Oui, j’ai allé à Lyon.', 'Non, je suis mangé.'], uses: ['u23.suisalle'] },
        { ctx: [{ s: 'Marc', fr: 'Léa est venue ?' }], ans: 'Oui, Léa est venue avec moi.', opts: ['Oui, Léa a venue.', 'Non, elle a parti.'], uses: ['u23.venue'] }
      ],
      sorts: [{
        q: 'avoir ou être ?', buckets: ['avoir', 'être'], tags: ['passe-etre'],
        cards: [{ t: 'mangé', b: 0 }, { t: 'pris', b: 0 }, { t: 'vu', b: 0 }, { t: 'allé', b: 1 }, { t: 'parti', b: 1 }, { t: 'arrivé', b: 1 }],
        uses: ['u23.suisalle', 'u23.parti', 'u23.arrivee']
      }],
      speak: ['Je suis allé à Lyon.', 'Elle est allée à Paris.']
    },
    {
      id: 'u23.l2', kind: 'lesson', title: 'Accord', topic: 'Past participle agreement',
      items: ['u23.allee', 'u23.alles', 'u23.allees', 'u23.partie', 'u23.partis', 'u23.arriveef', 'u23.venus', 'u23.entree2'],
      sentences: [
        { fr: 'Je suis allée à Lyon.', en: 'I went to Lyon. (woman)', uses: ['u23.allee'], distract: ['allé', 'allés'] },
        { fr: 'Ils sont allés au marché.', en: 'They went to the market.', uses: ['u23.alles'], distract: ['allé', 'allées'] },
        { fr: 'Elles sont allées à la poste.', en: 'They went to the post office.', uses: ['u23.allees'], distract: ['allés', 'allé'] },
        { fr: 'Elle est partie ce matin.', en: 'She left this morning.', uses: ['u23.partie'], distract: ['parti', 'partis'] }
      ],
      gaps: [
        { fr: 'Je suis ___ à Lyon. (Léa)', ans: 'allée', opts: ['allé', 'allés'], en: 'I went to Lyon. (Léa)', uses: ['u23.allee'], tags: ['gender-agreement'] },
        { fr: 'Ils sont ___ au marché.', ans: 'allés', opts: ['allé', 'allées'], en: 'They went to the market.', uses: ['u23.alles'], tags: ['passe-etre'] },
        { fr: 'Elles sont ___ à la poste.', ans: 'allées', opts: ['allés', 'allée'], en: 'They went to the post office.', uses: ['u23.allees'], tags: ['gender-agreement'] },
        { fr: 'Elle est ___ ce matin.', ans: 'partie', opts: ['parti', 'partis'], en: 'She left this morning.', uses: ['u23.partie'] },
        { fr: 'Ils sont ___ en train.', ans: 'partis', opts: ['parti', 'parties'], en: 'They left by train.', uses: ['u23.partis'] },
        { fr: 'Elle est ___ à midi.', ans: 'arrivée', opts: ['arrivé', 'arrivés'], en: 'She arrived at noon.', uses: ['u23.arriveef'], tags: ['gender-agreement'] },
        { fr: 'Ils sont ___ hier soir.', ans: 'venus', opts: ['venu', 'venues'], en: 'They came yesterday evening.', uses: ['u23.venus'] },
        { fr: 'Nous sommes ___.', ans: 'entrés', opts: ['entré', 'entrées'], en: 'We went in.', uses: ['u23.entree2'] }
      ],
      chooses: [
        { en: 'They went to the post office. (women)', ans: 'Elles sont allées à la poste.', opts: ['Elles sont allés à la poste.', 'Elles ont allées à la poste.'], uses: ['u23.allees'], tags: ['passe-etre'] },
        { en: 'She left this morning.', ans: 'Elle est partie ce matin.', opts: ['Elle est parti ce matin.', 'Elle a partie ce matin.'], uses: ['u23.partie'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Vous êtes allés au marché ?' }], ans: 'Oui, ils sont allés au marché.', opts: ['Oui, ils sont allé au marché.', 'Oui, ils ont allés.'], uses: ['u23.alles'] },
        { ctx: [{ s: 'Sara', fr: 'Léa est partie ?' }], ans: 'Oui, elle est partie ce matin.', opts: ['Oui, elle a parti ce matin.', 'Non, elle est parti.'], uses: ['u23.partie'] }
      ],
      sorts: [{
        q: 'Quelle forme ?', buckets: ['masculin', 'féminin', 'pluriel'], tags: ['gender-agreement'],
        cards: [{ t: 'allé', b: 0 }, { t: 'parti', b: 0 }, { t: 'allée', b: 1 }, { t: 'partie', b: 1 }, { t: 'allés', b: 2 }, { t: 'allées', b: 2 }],
        uses: ['u23.allee', 'u23.alles', 'u23.allees', 'u23.partie']
      }],
      speak: ['Je suis allée à Lyon.', 'Elles sont allées à la poste.']
    },
    { id: 'u23.d1', kind: 'drill', title: 'Sprint être', domain: 'a2etre' },
    {
      id: 'u23.l3', kind: 'lesson', title: 'Levé', topic: 'Pronominal verbs in the past',
      items: ['u23.meleve', 'u23.melevee', 'u23.tuleve', 'u23.sest', 'u23.nousleve', 'u23.vousleve', 'u23.selave', 'u23.sesont'],
      conj: ['se lever'], conjTense: 'pc',
      sentences: [
        { fr: 'Je me suis levé à sept heures.', en: 'I got up at seven.', uses: ['u23.meleve'], distract: ['ai', 'levée'] },
        { fr: "Elle s'est levée tard.", en: 'She got up late.', uses: ['u23.sest'], distract: ['levé', 'a'] },
        { fr: 'Nous nous sommes levés tôt.', en: 'We got up early.', uses: ['u23.nousleve'], distract: ['avons', 'levé'] },
        { fr: 'Elles se sont couchées tard.', en: 'They went to bed late.', uses: ['u23.sesont'], distract: ['couchés', 'ont'] }
      ],
      gaps: [
        { fr: 'Je me suis ___ à sept heures. (Marc)', ans: 'levé', opts: ['levée', 'levés'], en: 'I got up at seven. (Marc)', uses: ['u23.meleve'], tags: ['pronominal'] },
        { fr: 'Je me suis ___ à sept heures. (Léa)', ans: 'levée', opts: ['levé', 'levés'], en: 'I got up at seven. (Léa)', uses: ['u23.melevee'], tags: ['gender-agreement'] },
        { fr: "Tu ___ levé tôt ?", ans: "t'es", opts: ['es', "t'as"], en: 'Did you get up early?', uses: ['u23.tuleve'], tags: ['pronominal'] },
        { fr: "Elle s'est ___ tard.", ans: 'levée', opts: ['levé', 'levés'], en: 'She got up late.', uses: ['u23.sest'] },
        { fr: 'Nous nous sommes ___ tôt.', ans: 'levés', opts: ['levé', 'levées'], en: 'We got up early.', uses: ['u23.nousleve'] },
        { fr: 'Vous vous êtes ___ à huit heures.', ans: 'levés', opts: ['levé', 'levées'], en: 'You got up at eight.', uses: ['u23.vousleve'], tags: ['tu-vous'] },
        { fr: "Il s'est ___.", ans: 'lavé', opts: ['lavée', 'lavés'], en: 'He washed.', uses: ['u23.selave'] },
        { fr: 'Elles se sont ___ tard.', ans: 'couchées', opts: ['couchés', 'couché'], en: 'They went to bed late.', uses: ['u23.sesont'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'She got up late.', ans: "Elle s'est levée tard.", opts: ["Elle s'est levé tard.", "Elle s'a levée tard."], uses: ['u23.sest'], tags: ['passe-etre'] },
        { en: 'I got up at seven. (woman)', ans: 'Je me suis levée à sept heures.', opts: ['Je me suis levé à sept heures, dit Léa.', "J'ai me levée à sept heures."], uses: ['u23.melevee'], tags: ['pronominal'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu t’es levé tôt ?' }], ans: 'Oui, je me suis levé à sept heures.', opts: ['Oui, j’ai me levé à sept heures.', 'Non, je suis levée.'], uses: ['u23.tuleve', 'u23.meleve'] },
        { ctx: [{ s: 'Marc', fr: 'Elles sont couchées ?' }], ans: 'Oui, elles se sont couchées tard.', opts: ['Oui, elles ont couchées tard.', 'Non, elle s’est levé.'], uses: ['u23.sesont'] }
      ],
      sorts: [{
        q: 'Le petit pronom', buckets: ['me / te / se', 'nous / vous'], tags: ['pronominal'],
        cards: [{ t: 'je me suis', b: 0 }, { t: "tu t'es", b: 0 }, { t: "elle s'est", b: 0 }, { t: 'nous nous sommes', b: 1 }, { t: 'vous vous êtes', b: 1 }, { t: 'ils se sont', b: 0 }],
        uses: ['u23.meleve', 'u23.tuleve', 'u23.sest', 'u23.nousleve', 'u23.vousleve', 'u23.sesont']
      }],
      speak: ['Je me suis levé à sept heures.', "Elle s'est levée tard."]
    },
    {
      id: 'u23.l4', kind: 'lesson', title: 'Avoir être', topic: 'Which auxiliary',
      items: ['u23.auxavoir', 'u23.aipris2', 'u23.vueu', 'u23.suisreste', 'u23.aifait2', 'u23.valise', 'u23.billet', 'u23.quai2'],
      sentences: [
        { fr: "J'ai mangé, puis je suis sorti.", en: 'I ate, then I went out.', uses: ['u23.auxavoir'], distract: ['suis mangé', 'ai sorti'] },
        { fr: "J'ai pris le train et je suis arrivé.", en: 'I took the train and I arrived.', uses: ['u23.aipris2'], distract: ['suis pris', 'ai arrivé'] },
        { fr: 'Elle a vu Léa et elle est partie.', en: 'She saw Léa and she left.', uses: ['u23.vueu'], distract: ['est vu', 'a partie'] },
        { fr: "J'ai fait la valise.", en: 'I packed the suitcase.', uses: ['u23.aifait2', 'u23.valise'], distract: ['suis', 'billet'] }
      ],
      gaps: [
        { fr: "J'___ mangé, puis je suis sorti.", ans: 'ai', opts: ['suis', 'es'], en: 'I ate, then I went out.', uses: ['u23.auxavoir'], tags: ['passe-avoir'] },
        { fr: "J'ai mangé, puis je ___ sorti.", ans: 'suis', opts: ['ai', 'es'], en: 'I ate, then I went out.', uses: ['u23.auxavoir'], tags: ['passe-etre'] },
        { fr: "J'ai ___ le train.", ans: 'pris', opts: ['prendre', 'partie'], en: 'I took the train.', uses: ['u23.aipris2'], tags: ['passe-avoir'] },
        { fr: 'Je suis ___ à la maison.', ans: 'resté', opts: ['restée', 'restés'], en: 'I stayed home. (man)', uses: ['u23.suisreste'], tags: ['passe-etre'] },
        { fr: "J'ai fait la ___.", ans: 'valise', opts: ['billet', 'quai'], en: 'I packed the suitcase.', uses: ['u23.valise'] },
        { fr: 'Le ___ est sur le quai.', ans: 'billet', opts: ['valise', 'train'], en: 'The ticket is on the platform.', uses: ['u23.billet', 'u23.quai2'] },
        { fr: 'Elle ___ vu Léa.', ans: 'a', opts: ['est', 'as'], en: 'She saw Léa.', uses: ['u23.vueu'], tags: ['passe-avoir'] },
        { fr: 'Elle ___ partie.', ans: 'est', opts: ['a', 'es'], en: 'She left.', uses: ['u23.vueu'], tags: ['passe-etre'] }
      ],
      chooses: [
        { en: 'I ate, then I went out.', ans: "J'ai mangé, puis je suis sorti.", opts: ["Je suis mangé, puis j'ai sorti.", "J'ai mangé, puis j'ai sorti."], uses: ['u23.auxavoir'], tags: ['passe-etre'] },
        { en: 'She saw Léa and she left.', ans: 'Elle a vu Léa et elle est partie.', opts: ['Elle est vu Léa et elle a partie.', 'Elle a vu Léa et elle a partie.'], uses: ['u23.vueu'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as pris le train ?' }], ans: "Oui, j'ai pris le train et je suis arrivé.", opts: ['Oui, je suis pris le train.', 'Non, j’ai arrivé.'], uses: ['u23.aipris2'] },
        { ctx: [{ s: 'Marc', fr: 'La valise ?' }], ans: "J'ai fait la valise. Le billet est sur le quai.", opts: ['Je suis fait la valise.', 'Le quai est une valise.'], uses: ['u23.aifait2', 'u23.billet', 'u23.quai2'] }
      ],
      sorts: [{
        q: 'avoir ou être ?', buckets: ['avoir', 'être'], tags: ['passe-etre'],
        cards: [{ t: 'manger', b: 0 }, { t: 'prendre', b: 0 }, { t: 'voir', b: 0 }, { t: 'aller', b: 1 }, { t: 'partir', b: 1 }, { t: 'rester', b: 1 }],
        uses: ['u23.auxavoir', 'u23.aipris2', 'u23.vueu', 'u23.suisreste']
      }],
      speak: ["J'ai mangé, puis je suis sorti.", "J'ai fait la valise."]
    },
    {
      id: 'u23.l5', kind: 'lesson', title: 'Né', topic: 'Where you were born',
      items: ['u23.nesuis', 'u23.nee', 'u23.nes', 'u23.nees', 'u23.annee2', 'u23.oune', 'u23.quandne', 'u23.habite2'],
      sentences: [
        { fr: 'Je suis né à Chiraz.', en: 'I was born in Shiraz.', uses: ['u23.nesuis'], distract: ['née', 'ai'] },
        { fr: 'Elle est née à Téhéran.', en: 'She was born in Tehran.', uses: ['u23.nee'], distract: ['né', 'a'] },
        { fr: 'Ils sont nés en Iran.', en: 'They were born in Iran.', uses: ['u23.nes'], distract: ['nées', 'au'] },
        { fr: "J'ai habité à Lyon pendant un an.", en: 'I lived in Lyon for a year.', uses: ['u23.habite2'], distract: ['suis', 'depuis'] }
      ],
      gaps: [
        { fr: 'Je suis ___ à Chiraz.', ans: 'né', opts: ['née', 'nés'], en: 'I was born in Shiraz. (man)', uses: ['u23.nesuis'], tags: ['passe-etre'] },
        { fr: 'Elle est ___ à Téhéran.', ans: 'née', opts: ['né', 'nés'], en: 'She was born in Tehran.', uses: ['u23.nee'], tags: ['gender-agreement'] },
        { fr: 'Ils sont ___ en Iran.', ans: 'nés', opts: ['né', 'nées'], en: 'They were born in Iran.', uses: ['u23.nes'] },
        { fr: 'Elles sont ___ en France.', ans: 'nées', opts: ['nés', 'née'], en: 'They were born in France.', uses: ['u23.nees'], tags: ['gender-agreement'] },
        { fr: '___ 1990.', ans: 'en', opts: ['à', 'au'], en: 'In 1990.', uses: ['u23.annee2'], tags: ['dates'] },
        { fr: 'Tu es né ___ ?', ans: 'où', opts: ['quand', 'qui'], en: 'Where were you born?', uses: ['u23.oune'], tags: ['question-words'] },
        { fr: 'Vous êtes née ___ ?', ans: 'quand', opts: ['où', 'qui'], en: 'When were you born?', uses: ['u23.quandne'], tags: ['tu-vous'] },
        { fr: "J'ai habité à Lyon ___ un an.", ans: 'pendant', opts: ['depuis', 'il y a'], en: 'I lived in Lyon for a year.', uses: ['u23.habite2'], tags: ['passe-avoir'] }
      ],
      chooses: [
        { en: 'She was born in Tehran.', ans: 'Elle est née à Téhéran.', opts: ['Elle est né à Téhéran.', 'Elle a née à Téhéran.'], uses: ['u23.nee'], tags: ['passe-etre'] },
        { en: 'I was born in Shiraz. (man)', ans: 'Je suis né à Chiraz.', opts: ['Je ai né à Chiraz.', 'Je suis née à Chiraz, dit Ali.'], uses: ['u23.nesuis'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu es né où ?' }], ans: 'Je suis né à Chiraz.', opts: ['Je suis née à Chiraz.', 'J’ai né à Chiraz.'], uses: ['u23.oune', 'u23.nesuis'] },
        { ctx: [{ s: 'Marc', fr: 'Et Léa ?' }], ans: 'Elle est née à Téhéran.', opts: ['Elle est né à Téhéran.', 'Elle a née à Paris.'], uses: ['u23.nee'] }
      ],
      sorts: [{
        q: 'né, née, nés ou nées ?', buckets: ['un homme', 'une femme', 'plusieurs'], tags: ['gender-agreement'],
        cards: [{ t: 'je suis né', b: 0 }, { t: 'il est né', b: 0 }, { t: 'elle est née', b: 1 }, { t: 'je suis née', b: 1 }, { t: 'ils sont nés', b: 2 }, { t: 'elles sont nées', b: 2 }],
        uses: ['u23.nesuis', 'u23.nee', 'u23.nes', 'u23.nees']
      }],
      speak: ['Je suis né à Chiraz.', 'Elle est née à Téhéran.']
    },
    {
      id: 'u23.l6', kind: 'story', title: 'Léa part', topic: "Léa's trip",
      items: ['u23.voyage', 'u23.leapart', 'u23.leaarr', 'u23.learet', 'u23.raconte', 'u23.super4'],
      sentences: [
        { fr: 'Léa est partie lundi.', en: 'Léa left on Monday.', uses: ['u23.leapart'], distract: ['parti', 'a'] },
        { fr: 'Elle est arrivée à Paris le soir.', en: 'She arrived in Paris in the evening.', uses: ['u23.leaarr'], distract: ['arrivé', 'a'] },
        { fr: 'Elle est rentrée dimanche.', en: 'She came back on Sunday.', uses: ['u23.learet'], distract: ['rentré', 'a'] },
        { fr: 'Elle a raconté son voyage.', en: 'She told the story of her trip.', uses: ['u23.raconte', 'u23.voyage'], distract: ['est', 'billet'] }
      ],
      gaps: [
        { fr: 'Léa est ___ lundi.', ans: 'partie', opts: ['parti', 'parties'], en: 'Léa left on Monday.', uses: ['u23.leapart'], tags: ['passe-etre'] },
        { fr: 'Elle est ___ à Paris le soir.', ans: 'arrivée', opts: ['arrivé', 'arrivés'], en: 'She arrived in Paris in the evening.', uses: ['u23.leaarr'] },
        { fr: 'Elle est ___ dimanche.', ans: 'rentrée', opts: ['rentré', 'rentrés'], en: 'She came back on Sunday.', uses: ['u23.learet'], tags: ['gender-agreement'] },
        { fr: 'Elle a ___ son voyage.', ans: 'raconté', opts: ['raconter', 'racontée'], en: 'She told the story of her trip.', uses: ['u23.raconte'], tags: ['passe-avoir'] },
        { fr: 'Le ___ était long.', ans: 'voyage', opts: ['valise', 'billet'], en: 'The trip was long.', uses: ['u23.voyage'] },
        { fr: "C'était ___.", ans: 'super', opts: ['grave', 'cher'], en: 'It was great.', uses: ['u23.super4'] }
      ],
      replies: [
        { ctx: [{ s: 'Ali', fr: 'Léa est partie quand ?' }], ans: 'Elle est partie lundi.', opts: ['Elle a parti lundi.', 'Elle est parti lundi.'], uses: ['u23.leapart'] },
        { ctx: [{ s: 'Sara', fr: 'Et dimanche ?' }], ans: 'Elle est rentrée dimanche.', opts: ['Elle a rentré dimanche.', 'Elle est rentré dimanche.'], uses: ['u23.learet'] }
      ],
      story: {
        title: 'Le voyage de Léa',
        lines: [
          { s: 'Ali', fr: 'Léa est partie lundi.', en: 'Léa left on Monday.' },
          { s: 'Sara', fr: 'Elle est allée où ?', en: 'Where did she go?' },
          { s: 'Ali', fr: 'À Paris. Elle est arrivée le soir.', en: 'To Paris. She arrived in the evening.' },
          { s: 'Sara', fr: 'Elle a pris le train ?', en: 'Did she take the train?' },
          { s: 'Ali', fr: 'Oui. Elle a raconté son voyage. C’était super.', en: 'Yes. She told the story of her trip. It was great.' },
          { s: 'Sara', fr: 'Elle est rentrée ?', en: 'Did she come back?' },
          { s: 'Ali', fr: 'Oui, elle est rentrée dimanche.', en: 'Yes, she came back on Sunday.' }
        ],
        qs: [
          { q: 'Léa est partie quand ?', ans: 'Lundi.', opts: ['Dimanche.', 'Samedi.'], lines: [0] },
          { q: 'Où est-elle allée ?', ans: 'À Paris.', opts: ['À Lyon.', 'À Chiraz.'], lines: [2] },
          { q: 'Elle est rentrée quand ?', ans: 'Dimanche.', opts: ['Lundi.', 'Elle est restée à Paris.'], lines: [6] }
        ]
      },
      speak: ['Léa est partie lundi.', 'Elle est rentrée dimanche.']
    },
    { id: 'u23.d2', kind: 'drill', title: 'Sprint né', domain: 'a2ne' },
    { id: 'u23.cp', kind: 'checkpoint', title: 'Boss aller' }
  ]
};

/* ============ UNIT 24 — Souvenirs ============ */
const U24 = 'u24';

I(U24, 'u24.etais', "Quand j'étais petit, j'habitais à Chiraz.", 'When I was little, I lived in Shiraz.', { tags: ['imparfait'], why: 'The imparfait is for a description or a habit in the past. être → étais.', introducedIn: 'u24.l1' });
I(U24, 'u24.etait', 'Il était gentil.', 'He was kind.', { tags: ['imparfait'], introducedIn: 'u24.l1' });
I(U24, 'u24.etions', 'Nous étions jeunes.', 'We were young.', { tags: ['imparfait'], introducedIn: 'u24.l1' });
I(U24, 'u24.petite', "Quand j'étais petite, je jouais dehors.", 'When I was little, I played outside. (woman)', { tags: ['imparfait', 'gender-agreement'], introducedIn: 'u24.l1' });
I(U24, 'u24.avais', "J'avais un chat.", 'I had a cat.', { tags: ['imparfait'], introducedIn: 'u24.l1' });
I(U24, 'u24.habitait', 'Ma grand-mère habitait près de nous.', 'My grandmother lived near us.', { tags: ['imparfait'], introducedIn: 'u24.l1' });
I(U24, 'u24.grandmere', 'la grand-mère', 'the grandmother', N('f', { pic: '👵', tags: ['gender-agreement'], introducedIn: 'u24.l1' }));
I(U24, 'u24.dehors', 'dehors', 'outside', { kind: 'word', tags: ['imparfait'], introducedIn: 'u24.l1' });

I(U24, 'u24.cetait', "C'était une grande maison.", 'It was a big house.', { tags: ['imparfait'], introducedIn: 'u24.l2' });
I(U24, 'u24.yavait', 'Il y avait un jardin.', 'There was a garden.', { tags: ['imparfait', 'il-y-a'], introducedIn: 'u24.l2' });
I(U24, 'u24.faisait', 'Il faisait chaud.', 'It was hot.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l2' });
I(U24, 'u24.froid2', 'Il faisait froid en hiver.', 'It was cold in winter.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l2' });
I(U24, 'u24.soleil2', 'Il y avait du soleil.', 'It was sunny.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l2' });
I(U24, 'u24.calme', "C'était calme.", 'It was quiet.', { tags: ['imparfait'], introducedIn: 'u24.l2' });
I(U24, 'u24.jardin2', 'un jardin', 'a garden', N('m', { pic: '🌳', tags: ['gender-agreement'], introducedIn: 'u24.l2' }));
I(U24, 'u24.maison2', 'une grande maison', 'a big house', N('f', { tags: ['gender-agreement'], introducedIn: 'u24.l2' }));

I(U24, 'u24.avant', 'Avant, je jouais tous les jours.', 'Before, I used to play every day.', { tags: ['imparfait'], introducedIn: 'u24.l3' });
I(U24, 'u24.maintenant', 'Maintenant, je travaille.', 'Now I work.', { tags: ['imparfait'], introducedIn: 'u24.l3' });
I(U24, 'u24.souvent2', 'Nous allions souvent au parc.', 'We often went to the park.', { tags: ['imparfait'], introducedIn: 'u24.l3' });
I(U24, 'u24.tousles', 'tous les jours', 'every day', { kind: 'word', tags: ['imparfait'], introducedIn: 'u24.l3' });
I(U24, 'u24.enfant2', "J'étais un enfant calme.", 'I was a quiet child.', { tags: ['imparfait'], introducedIn: 'u24.l3' });
I(U24, 'u24.ecole2', "J'allais à l'école à pied.", 'I used to walk to school.', { tags: ['imparfait', 'prep-transport'], introducedIn: 'u24.l3' });
I(U24, 'u24.amis2', 'Mes amis habitaient près.', 'My friends lived nearby.', { tags: ['imparfait', 'poss-gender'], introducedIn: 'u24.l3' });
I(U24, 'u24.plus2', 'Je ne joue plus dehors.', "I don't play outside anymore.", { tags: ['neg-ne-pas'], introducedIn: 'u24.l3' });

I(U24, 'u24.jour', 'Un jour, je suis tombé.', 'One day, I fell.', { tags: ['imparfait-pc', 'passe-etre'], why: 'The imparfait is the background. The passé composé is the event.', introducedIn: 'u24.l4' });
I(U24, 'u24.pendant2', 'Il faisait beau quand je suis sorti.', 'The weather was nice when I went out.', { tags: ['imparfait-pc', 'meteo'], introducedIn: 'u24.l4' });
I(U24, 'u24.lisait', 'Je lisais quand le téléphone a sonné.', 'I was reading when the phone rang.', { tags: ['imparfait-pc'], introducedIn: 'u24.l4' });
I(U24, 'u24.sonne', 'Le téléphone a sonné.', 'The phone rang.', { tags: ['passe-avoir'], introducedIn: 'u24.l4' });
I(U24, 'u24.telephone2', 'le téléphone', 'the phone', N('m', { pic: '☎️', tags: ['gender-agreement'], introducedIn: 'u24.l4' }));
I(U24, 'u24.soudain', 'soudain', 'suddenly', { kind: 'word', tags: ['imparfait-pc'], introducedIn: 'u24.l4' });
I(U24, 'u24.habit', "D'habitude, je restais à la maison.", 'Usually I stayed home.', { tags: ['imparfait'], introducedIn: 'u24.l4' });
I(U24, 'u24.unefois', 'Une fois, nous sommes allés à Ispahan.', 'Once, we went to Isfahan.', { tags: ['passe-etre'], introducedIn: 'u24.l4' });

I(U24, 'u24.hiver2', 'En hiver, il neigeait.', 'In winter, it used to snow.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l5' });
I(U24, 'u24.neigeait', 'Il neigeait souvent.', 'It often snowed.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l5' });
I(U24, 'u24.pleuvait', 'Il pleuvait le matin.', 'It was raining in the morning.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l5' });
I(U24, 'u24.aimait', "J'aimais l'hiver.", 'I liked winter.', { tags: ['imparfait'], introducedIn: 'u24.l5' });
I(U24, 'u24.chaud3', 'En été, il faisait très chaud.', 'In summer it was very hot.', { tags: ['imparfait', 'meteo', 'seasons'], introducedIn: 'u24.l5' });
I(U24, 'u24.nuages', 'Il y avait des nuages.', 'There were clouds.', { tags: ['imparfait', 'meteo'], introducedIn: 'u24.l5' });
I(U24, 'u24.parapluie2', 'Je prenais un parapluie.', 'I used to take an umbrella.', { tags: ['imparfait'], introducedIn: 'u24.l5' });
I(U24, 'u24.saison2', "C'était ma saison préférée.", 'It was my favourite season.', { tags: ['imparfait'], introducedIn: 'u24.l5' });

I(U24, 'u24.enfance', "mon enfance", 'my childhood', { tags: ['imparfait', 'poss-gender'], introducedIn: 'u24.l6' });
I(U24, 'u24.souvenir', 'un souvenir', 'a memory', N('m', { pic: '💭', tags: ['gender-agreement'], introducedIn: 'u24.l6' }));
I(U24, 'u24.photo2', 'une vieille photo', 'an old photo', N('f', { pic: '🖼️', tags: ['gender-agreement'], introducedIn: 'u24.l6' }));
I(U24, 'u24.raconte2', 'Ali raconte son enfance.', 'Ali tells about his childhood.', { tags: ['imparfait'], introducedIn: 'u24.l6' });
I(U24, 'u24.jouait', 'Il jouait dans le jardin.', 'He used to play in the garden.', { tags: ['imparfait'], introducedIn: 'u24.l6' });
I(U24, 'u24.sourit', 'Sara sourit.', 'Sara smiles.', { tags: ['er-endings'], introducedIn: 'u24.l6' });

const unit24 = {
  id: 'u24', title: 'Souvenirs', emoji: '📸', topic: 'Imparfait for memories, versus the passé composé',
  can: 'Je peux décrire mon enfance et opposer une habitude à un événement.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'Imparfait: description and habit. être → étais, était, étions. avoir → avais. -er verbs: je parlais, nous parlions.',
      'c’était, il y avait, il faisait chaud / froid, il pleuvait, il neigeait.',
      'The passé composé is one finished event: un jour, je suis tombé. The imparfait is the background: il faisait beau.',
      'Avant, je jouais. Maintenant, je travaille.'
    ],
    edito: 'Édito A2 — imparfait (chapter reference only).'
  },
  nodes: [
    {
      id: 'u24.l1', kind: 'lesson', title: "J'étais", topic: 'être and avoir in the imparfait',
      items: ['u24.etais', 'u24.etait', 'u24.etions', 'u24.petite', 'u24.avais', 'u24.habitait', 'u24.grandmere', 'u24.dehors'],
      conj: ['être', 'avoir'], conjTense: 'imparfait',
      sentences: [
        { fr: "Quand j'étais petit, j'habitais à Chiraz.", en: 'When I was little, I lived in Shiraz.', uses: ['u24.etais'], distract: ['suis', 'été'] },
        { fr: 'Il était gentil.', en: 'He was kind.', uses: ['u24.etait'], distract: ['est', 'étais'] },
        { fr: "J'avais un chat.", en: 'I had a cat.', uses: ['u24.avais'], distract: ['ai', 'avais eu'] },
        { fr: 'Ma grand-mère habitait près de nous.', en: 'My grandmother lived near us.', uses: ['u24.habitait', 'u24.grandmere'], distract: ['habite', 'père'] }
      ],
      gaps: [
        { fr: "Quand j'___ petit…", ans: 'étais', opts: ['était', 'suis'], en: 'When I was little…', uses: ['u24.etais'], tags: ['imparfait'] },
        { fr: 'Il ___ gentil.', ans: 'était', opts: ['étais', 'est'], en: 'He was kind.', uses: ['u24.etait'], tags: ['imparfait'] },
        { fr: 'Nous ___ jeunes.', ans: 'étions', opts: ['étaient', 'sommes'], en: 'We were young.', uses: ['u24.etions'], tags: ['imparfait'] },
        { fr: "Quand j'étais ___, je jouais dehors.", ans: 'petite', opts: ['petit', 'petits'], en: 'When I was little, I played outside. (woman)', uses: ['u24.petite'], tags: ['gender-agreement'] },
        { fr: "J'___ un chat.", ans: 'avais', opts: ['avait', 'ai'], en: 'I had a cat.', uses: ['u24.avais'], tags: ['imparfait'] },
        { fr: 'Ma ___ habitait près de nous.', ans: 'grand-mère', opts: ['mère', 'sœur'], en: 'My grandmother lived near us.', uses: ['u24.grandmere'] },
        { fr: 'Je jouais ___.', ans: 'dehors', opts: ['dedans', 'hier'], en: 'I played outside.', uses: ['u24.dehors'] },
        { fr: 'Elle ___ près de nous.', ans: 'habitait', opts: ['habite', 'habité'], en: 'She lived near us.', uses: ['u24.habitait'], tags: ['imparfait'] }
      ],
      chooses: [
        { en: 'When I was little, I lived in Shiraz.', ans: "Quand j'étais petit, j'habitais à Chiraz.", opts: ["Quand j'ai été petit, j'ai habité à Chiraz.", "Quand je suis petit, j'habitais à Chiraz."], uses: ['u24.etais'], tags: ['imparfait'] },
        { en: 'I had a cat.', ans: "J'avais un chat.", opts: ["J'ai eu un chat tous les jours.", "Je suis avais un chat."], uses: ['u24.avais'], tags: ['imparfait'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu habitais où ?' }], ans: "Quand j'étais petit, j'habitais à Chiraz.", opts: ["J'ai habité hier.", 'Je suis né à Paris.'], uses: ['u24.etais'] },
        { ctx: [{ s: 'Marc', fr: 'Ta grand-mère ?' }], ans: 'Elle habitait près de nous. Elle était gentille.', opts: ['Elle a habité un jour.', 'Elle est partie lundi.'], uses: ['u24.habitait', 'u24.etait'] }
      ],
      sorts: [{
        q: 'Quelle forme d’être ?', buckets: ['je / tu', 'il / elle', 'nous'], tags: ['imparfait'],
        cards: [{ t: 'étais', b: 0 }, { t: 'j’étais', b: 0 }, { t: 'était', b: 1 }, { t: 'il était', b: 1 }, { t: 'étions', b: 2 }, { t: 'nous étions', b: 2 }],
        uses: ['u24.etais', 'u24.etait', 'u24.etions']
      }],
      speak: ["Quand j'étais petit, j'habitais à Chiraz.", "J'avais un chat."]
    },
    {
      id: 'u24.l2', kind: 'lesson', title: "C'était", topic: 'c’était, il y avait, il faisait',
      items: ['u24.cetait', 'u24.yavait', 'u24.faisait', 'u24.froid2', 'u24.soleil2', 'u24.calme', 'u24.jardin2', 'u24.maison2'],
      conj: ['faire'], conjTense: 'imparfait',
      sentences: [
        { fr: "C'était une grande maison.", en: 'It was a big house.', uses: ['u24.cetait', 'u24.maison2'], distract: ['est', 'été'] },
        { fr: 'Il y avait un jardin.', en: 'There was a garden.', uses: ['u24.yavait', 'u24.jardin2'], distract: ['a', 'est'] },
        { fr: 'Il faisait chaud.', en: 'It was hot.', uses: ['u24.faisait'], distract: ['fait', 'a fait'] },
        { fr: 'Il faisait froid en hiver.', en: 'It was cold in winter.', uses: ['u24.froid2'], distract: ['fait', 'chaud'] }
      ],
      gaps: [
        { fr: "___ une grande maison.", ans: "C'était", opts: ["C'est", "Il était"], en: 'It was a big house.', uses: ['u24.cetait'], tags: ['imparfait'] },
        { fr: 'Il y ___ un jardin.', ans: 'avait', opts: ['a', 'était'], en: 'There was a garden.', uses: ['u24.yavait'], tags: ['il-y-a'] },
        { fr: 'Il ___ chaud.', ans: 'faisait', opts: ['fait', 'a fait'], en: 'It was hot.', uses: ['u24.faisait'], tags: ['meteo'] },
        { fr: 'Il faisait ___ en hiver.', ans: 'froid', opts: ['froide', 'chaud'], en: 'It was cold in winter.', uses: ['u24.froid2'], tags: ['meteo'] },
        { fr: 'Il y avait du ___.', ans: 'soleil', opts: ['soleil e', 'pluie'], en: 'It was sunny.', uses: ['u24.soleil2'], tags: ['partitive'] },
        { fr: "C'était ___.", ans: 'calme', opts: ['calmes', 'grave'], en: 'It was quiet.', uses: ['u24.calme'] },
        { fr: 'Il y avait un ___.', ans: 'jardin', opts: ['maison', 'chat'], en: 'There was a garden.', uses: ['u24.jardin2'] },
        { fr: 'Une ___ maison.', ans: 'grande', opts: ['grand', 'grands'], en: 'A big house.', uses: ['u24.maison2'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'There was a garden.', ans: 'Il y avait un jardin.', opts: ['Il y a eu un jardin un jour.', 'Il était un jardin.'], uses: ['u24.yavait'], tags: ['imparfait'] },
        { en: 'It was hot.', ans: 'Il faisait chaud.', opts: ['Il a fait chaud une fois.', 'Il est chaud.'], uses: ['u24.faisait'], tags: ['meteo'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'La maison ?' }], ans: "C'était une grande maison. Il y avait un jardin.", opts: ['Il a eu un jardin hier.', "C'est une valise."], uses: ['u24.cetait', 'u24.yavait'] },
        { ctx: [{ s: 'Marc', fr: 'Il faisait froid ?' }], ans: 'Oui, il faisait froid en hiver.', opts: ['Oui, il a fait froid un jour seulement.', 'Non, il neige un ticket.'], uses: ['u24.froid2'] }
      ],
      sorts: [{
        q: 'Quel verbe ?', buckets: ["c'était", 'il y avait', 'il faisait'], tags: ['imparfait'],
        cards: [{ t: 'une grande maison', b: 0 }, { t: 'calme', b: 0 }, { t: 'un jardin', b: 1 }, { t: 'du soleil', b: 1 }, { t: 'chaud', b: 2 }, { t: 'froid', b: 2 }],
        uses: ['u24.cetait', 'u24.calme', 'u24.yavait', 'u24.soleil2', 'u24.faisait', 'u24.froid2']
      }],
      speak: ["C'était une grande maison.", 'Il faisait froid en hiver.']
    },
    { id: 'u24.d1', kind: 'drill', title: 'Sprint était', domain: 'a2imp' },
    {
      id: 'u24.l3', kind: 'lesson', title: 'Avant', topic: 'Before and now',
      items: ['u24.avant', 'u24.maintenant', 'u24.souvent2', 'u24.tousles', 'u24.enfant2', 'u24.ecole2', 'u24.amis2', 'u24.plus2'],
      conj: ['parler'], conjTense: 'imparfait',
      sentences: [
        { fr: 'Avant, je jouais tous les jours.', en: 'Before, I used to play every day.', uses: ['u24.avant', 'u24.tousles'], distract: ['maintenant', 'joué'] },
        { fr: 'Maintenant, je travaille.', 'en': 'Now I work.', uses: ['u24.maintenant'], distract: ['avant', 'travaillais'] },
        { fr: 'Nous allions souvent au parc.', en: 'We often went to the park.', uses: ['u24.souvent2'], distract: ['allés', 'sommes'] },
        { fr: "J'allais à l'école à pied.", en: 'I used to walk to school.', uses: ['u24.ecole2'], distract: ['suis allé', 'en'] }
      ],
      gaps: [
        { fr: '___, je jouais tous les jours.', ans: 'Avant', opts: ['Maintenant', 'Hier'], en: 'Before, I used to play every day.', uses: ['u24.avant'], tags: ['imparfait'] },
        { fr: '___, je travaille.', ans: 'Maintenant', opts: ['Avant', 'Souvent'], en: 'Now I work.', uses: ['u24.maintenant'] },
        { fr: 'Nous ___ souvent au parc.', ans: 'allions', opts: ['allons', 'sommes allés'], en: 'We often went to the park.', uses: ['u24.souvent2'], tags: ['imparfait'] },
        { fr: 'Je jouais ___ les jours.', ans: 'tous', opts: ['toutes', 'tout'], en: 'I played every day.', uses: ['u24.tousles'] },
        { fr: "J'étais un ___ calme.", ans: 'enfant', opts: ['fille', 'mère'], en: 'I was a quiet child.', uses: ['u24.enfant2'] },
        { fr: "J'allais à l'école ___ pied.", ans: 'à', opts: ['en', 'au'], en: 'I used to walk to school.', uses: ['u24.ecole2'], tags: ['prep-transport'] },
        { fr: 'Mes ___ habitaient près.', ans: 'amis', opts: ['ami', 'amie'], en: 'My friends lived nearby.', uses: ['u24.amis2'], tags: ['poss-gender'] },
        { fr: 'Je ne joue ___ dehors.', ans: 'plus', opts: ['pas', 'jamais'], en: "I don't play outside anymore.", uses: ['u24.plus2'], tags: ['neg-ne-pas'] }
      ],
      chooses: [
        { en: 'Before, I used to play every day.', ans: 'Avant, je jouais tous les jours.', opts: ['Avant, j’ai joué tous les jours.', 'Maintenant, je jouais.'], uses: ['u24.avant'], tags: ['imparfait'] },
        { en: 'I used to walk to school.', ans: "J'allais à l'école à pied.", opts: ["J'allais à l'école en pied.", "Je suis allé à l'école à pied chaque jour."], uses: ['u24.ecole2'], tags: ['prep-transport'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu jouais dehors ?' }], ans: 'Avant, oui, tous les jours. Maintenant, je travaille.', opts: ['Un jour, je suis tombé.', 'Je neigeais.'], uses: ['u24.avant', 'u24.maintenant'] },
        { ctx: [{ s: 'Marc', fr: 'Et l’école ?' }], ans: "J'allais à l'école à pied.", opts: ['Je suis allé à l’école hier seulement.', 'Nous sommes arrivés.'], uses: ['u24.ecole2'] }
      ],
      sorts: [{
        q: 'Avant ou maintenant ?', buckets: ['avant', 'maintenant'], tags: ['imparfait'],
        cards: [{ t: 'je jouais', b: 0 }, { t: 'nous allions', b: 0 }, { t: "j'allais à l'école", b: 0 }, { t: 'je travaille', b: 1 }, { t: 'je ne joue plus', b: 1 }, { t: 'tous les jours', b: 0 }],
        uses: ['u24.avant', 'u24.souvent2', 'u24.ecole2', 'u24.maintenant', 'u24.plus2', 'u24.tousles']
      }],
      speak: ['Avant, je jouais tous les jours.', 'Maintenant, je travaille.']
    },
    {
      id: 'u24.l4', kind: 'lesson', title: 'Un jour', topic: 'Imparfait or passé composé',
      items: ['u24.jour', 'u24.pendant2', 'u24.lisait', 'u24.sonne', 'u24.telephone2', 'u24.soudain', 'u24.habit', 'u24.unefois'],
      sentences: [
        { fr: 'Un jour, je suis tombé.', en: 'One day, I fell.', uses: ['u24.jour'], distract: ['tombais', 'ai'] },
        { fr: 'Il faisait beau quand je suis sorti.', en: 'The weather was nice when I went out.', uses: ['u24.pendant2'], distract: ['a fait', 'sortais'] },
        { fr: 'Je lisais quand le téléphone a sonné.', en: 'I was reading when the phone rang.', uses: ['u24.lisait', 'u24.sonne'], distract: ['ai lu', 'sonnait'] },
        { fr: "D'habitude, je restais à la maison.", en: 'Usually I stayed home.', uses: ['u24.habit'], distract: ['suis resté', 'reste'] }
      ],
      gaps: [
        { fr: 'Un jour, je suis ___.', ans: 'tombé', opts: ['tombais', 'tombée'], en: 'One day, I fell.', uses: ['u24.jour'], tags: ['passe-etre'] },
        { fr: 'Il ___ beau quand je suis sorti.', ans: 'faisait', opts: ['a fait', 'fait'], en: 'The weather was nice when I went out.', uses: ['u24.pendant2'], tags: ['imparfait-pc'] },
        { fr: 'Je ___ quand le téléphone a sonné.', ans: 'lisais', opts: ['ai lu', 'lis'], en: 'I was reading when the phone rang.', uses: ['u24.lisait'], tags: ['imparfait'] },
        { fr: 'Le téléphone a ___.', ans: 'sonné', opts: ['sonner', 'sonnait'], en: 'The phone rang.', uses: ['u24.sonne'], tags: ['passe-avoir'] },
        { fr: 'Le ___ a sonné.', ans: 'téléphone', opts: ['jardin', 'chat'], en: 'The phone rang.', uses: ['u24.telephone2'] },
        { fr: '___, je suis tombé.', ans: 'Soudain', opts: ["D'habitude", 'Avant'], en: 'Suddenly, I fell.', uses: ['u24.soudain'], tags: ['imparfait-pc'] },
        { fr: "D'habitude, je ___ à la maison.", ans: 'restais', opts: ['suis resté', 'reste'], en: 'Usually I stayed home.', uses: ['u24.habit'], tags: ['imparfait'] },
        { fr: 'Une fois, nous sommes ___ à Ispahan.', ans: 'allés', opts: ['allions', 'allé'], en: 'Once, we went to Isfahan.', uses: ['u24.unefois'], tags: ['passe-etre'] }
      ],
      chooses: [
        { en: 'I was reading when the phone rang.', ans: 'Je lisais quand le téléphone a sonné.', opts: ['J’ai lu quand le téléphone sonnait.', 'Je lisais quand le téléphone sonnait toujours.'], uses: ['u24.lisait', 'u24.sonne'], tags: ['imparfait-pc'] },
        { en: 'One day, I fell.', ans: 'Un jour, je suis tombé.', opts: ['Un jour, je tombais.', 'D’habitude, je suis tombé.'], uses: ['u24.jour'], tags: ['passe-etre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu es tombé ?' }], ans: 'Oui. Un jour, je suis tombé. Il faisait beau.', opts: ['Oui, je tombais tous les jours.', 'Non, le téléphone était un jardin.'], uses: ['u24.jour', 'u24.pendant2'] },
        { ctx: [{ s: 'Marc', fr: 'Tu lisais ?' }], ans: 'Oui, je lisais quand le téléphone a sonné.', opts: ['Oui, j’ai lu et le téléphone sonnait toujours.', 'Non, d’habitude le téléphone est tombé.'], uses: ['u24.lisait', 'u24.sonne'] }
      ],
      sorts: [{
        q: 'Habitude ou événement ?', buckets: ['imparfait', 'passé composé'], tags: ['imparfait-pc'],
        cards: [{ t: 'je lisais', b: 0 }, { t: 'il faisait beau', b: 0 }, { t: "d'habitude je restais", b: 0 }, { t: 'je suis tombé', b: 1 }, { t: 'le téléphone a sonné', b: 1 }, { t: 'nous sommes allés', b: 1 }],
        uses: ['u24.lisait', 'u24.pendant2', 'u24.habit', 'u24.jour', 'u24.sonne', 'u24.unefois']
      }],
      speak: ['Un jour, je suis tombé.', 'Je lisais quand le téléphone a sonné.']
    },
    {
      id: 'u24.l5', kind: 'lesson', title: 'Il neigeait', topic: 'Weather in the past',
      items: ['u24.hiver2', 'u24.neigeait', 'u24.pleuvait', 'u24.aimait', 'u24.chaud3', 'u24.nuages', 'u24.parapluie2', 'u24.saison2'],
      sentences: [
        { fr: 'En hiver, il neigeait.', en: 'In winter, it used to snow.', uses: ['u24.hiver2'], distract: ['a neigé', 'neige'] },
        { fr: 'Il pleuvait le matin.', en: 'It was raining in the morning.', uses: ['u24.pleuvait'], distract: ['a plu', 'pleut'] },
        { fr: "J'aimais l'hiver.", en: 'I liked winter.', uses: ['u24.aimait'], distract: ['ai aimé', 'aime'] },
        { fr: 'En été, il faisait très chaud.', en: 'In summer it was very hot.', uses: ['u24.chaud3'], distract: ['a fait', 'est'] }
      ],
      gaps: [
        { fr: 'En hiver, il ___.', ans: 'neigeait', opts: ['a neigé', 'neige'], en: 'In winter, it used to snow.', uses: ['u24.hiver2', 'u24.neigeait'], tags: ['imparfait'] },
        { fr: 'Il neigeait ___.', ans: 'souvent', opts: ['soudain', 'un jour'], en: 'It often snowed.', uses: ['u24.neigeait'] },
        { fr: 'Il ___ le matin.', ans: 'pleuvait', opts: ['a plu', 'pleut'], en: 'It was raining in the morning.', uses: ['u24.pleuvait'], tags: ['meteo'] },
        { fr: "J'___ l'hiver.", ans: 'aimais', opts: ['ai aimé', 'aime'], en: 'I liked winter.', uses: ['u24.aimait'], tags: ['imparfait'] },
        { fr: 'En été, il faisait très ___.', ans: 'chaud', opts: ['chaude', 'froid'], en: 'In summer it was very hot.', uses: ['u24.chaud3'], tags: ['meteo'] },
        { fr: 'Il y avait des ___.', ans: 'nuages', opts: ['soleil', 'neige'], en: 'There were clouds.', uses: ['u24.nuages'] },
        { fr: 'Je ___ un parapluie.', ans: 'prenais', opts: ['ai pris', 'prends'], en: 'I used to take an umbrella.', uses: ['u24.parapluie2'], tags: ['imparfait'] },
        { fr: "C'était ma saison ___.", ans: 'préférée', opts: ['préféré', 'préférés'], en: 'It was my favourite season.', uses: ['u24.saison2'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'In winter, it used to snow.', ans: 'En hiver, il neigeait.', opts: ['En hiver, il a neigé.', 'En hiver, il neige.'], uses: ['u24.hiver2'], tags: ['imparfait', 'meteo'] },
        { en: 'I liked winter.', ans: "J'aimais l'hiver.", opts: ["J'ai aimé l'hiver une fois.", "Je suis aimé l'hiver."], uses: ['u24.aimait'], tags: ['imparfait'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Il neigeait à Chiraz ?' }], ans: 'Oui, en hiver, il neigeait souvent.', opts: ['Oui, il a neigé un jour.', 'Non, il faisait un billet.'], uses: ['u24.hiver2', 'u24.neigeait'] },
        { ctx: [{ s: 'Marc', fr: 'Et la pluie ?' }], ans: 'Il pleuvait le matin. Je prenais un parapluie.', opts: ['Il a plu et j’ai pris un parapluie une fois.', 'Il neige un jardin.'], uses: ['u24.pleuvait', 'u24.parapluie2'] }
      ],
      sorts: [{
        q: 'Quel temps dans le souvenir ?', buckets: ['froid', 'chaud'], tags: ['meteo'],
        cards: [{ t: 'il neigeait', b: 0 }, { t: 'il pleuvait', b: 0 }, { t: 'il faisait froid', b: 0 }, { t: 'il faisait chaud', b: 1 }, { t: 'du soleil', b: 1 }, { t: "j'aimais l'hiver", b: 0 }],
        uses: ['u24.neigeait', 'u24.pleuvait', 'u24.froid2', 'u24.chaud3', 'u24.soleil2', 'u24.aimait']
      }],
      speak: ['En hiver, il neigeait.', "J'aimais l'hiver."]
    },
    {
      id: 'u24.l6', kind: 'story', title: 'Enfance', topic: 'Ali’s childhood in Shiraz',
      items: ['u24.enfance', 'u24.souvenir', 'u24.photo2', 'u24.raconte2', 'u24.jouait', 'u24.sourit'],
      sentences: [
        { fr: 'Ali raconte son enfance.', en: 'Ali tells about his childhood.', uses: ['u24.raconte2', 'u24.enfance'], distract: ['raconté', 'voyage'] },
        { fr: 'Il jouait dans le jardin.', en: 'He used to play in the garden.', uses: ['u24.jouait'], distract: ['a joué', 'joue'] },
        { fr: 'Sara sourit.', en: 'Sara smiles.', uses: ['u24.sourit'], distract: ['souriait', 'sourit e'] },
        { fr: "C'est une vieille photo.", en: 'It is an old photo.', uses: ['u24.photo2'], distract: ['jeune', 'souvenir'] }
      ],
      gaps: [
        { fr: 'Ali raconte son ___.', ans: 'enfance', opts: ['voyage', 'souvenir'], en: 'Ali tells about his childhood.', uses: ['u24.enfance'] },
        { fr: 'Un ___ de Chiraz.', ans: 'souvenir', opts: ['photo', 'jardin'], en: 'A memory of Shiraz.', uses: ['u24.souvenir'] },
        { fr: 'Une vieille ___.', ans: 'photo', opts: ['maison', 'valise'], en: 'An old photo.', uses: ['u24.photo2'] },
        { fr: 'Il ___ dans le jardin.', ans: 'jouait', opts: ['a joué', 'joue'], en: 'He used to play in the garden.', uses: ['u24.jouait'], tags: ['imparfait'] },
        { fr: 'Sara ___.', ans: 'sourit', opts: ['souriait', 'sourire'], en: 'Sara smiles.', uses: ['u24.sourit'] },
        { fr: "C'était un bel ___.", ans: 'souvenir', opts: ['photo', 'chat'], en: 'It was a lovely memory.', uses: ['u24.souvenir'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'C’est une vieille photo ?' }], ans: 'Oui. Ali raconte son enfance.', opts: ['Non, c’est un billet.', 'Il est parti lundi.'], uses: ['u24.photo2', 'u24.raconte2'] },
        { ctx: [{ s: 'Marc', fr: 'Il jouait où ?' }], ans: 'Il jouait dans le jardin.', opts: ['Il a joué un jour au quai.', 'Il joue maintenant au travail.'], uses: ['u24.jouait'] }
      ],
      story: {
        title: 'Une photo à Chiraz',
        lines: [
          { s: 'Sara', fr: "C'est une vieille photo.", en: 'It is an old photo.' },
          { s: 'Ali', fr: "Oui. Quand j'étais petit, j'habitais à Chiraz.", en: 'Yes. When I was little, I lived in Shiraz.' },
          { s: 'Sara', fr: 'La maison ?', en: 'The house?' },
          { s: 'Ali', fr: "C'était une grande maison. Il y avait un jardin.", en: 'It was a big house. There was a garden.' },
          { s: 'Sara', fr: 'Tu jouais dehors ?', en: 'Did you use to play outside?' },
          { s: 'Ali', fr: 'Oui, je jouais dans le jardin. Ma grand-mère habitait près.', en: 'Yes, I used to play in the garden. My grandmother lived nearby.' },
          { s: 'Sara', fr: "C'est un beau souvenir.", en: 'It is a lovely memory.' }
        ],
        qs: [
          { q: 'Où habitait Ali ?', ans: 'À Chiraz.', opts: ['À Paris.', 'À Lyon.'], lines: [1] },
          { q: 'Il y avait un jardin ?', ans: 'Oui.', opts: ['Non.', 'Il y avait seulement un quai.'], lines: [3] },
          { q: 'Qui habitait près ?', ans: 'Sa grand-mère.', opts: ['Sara.', 'Léa.'], lines: [5] }
        ]
      },
      speak: ['Ali raconte son enfance.', 'Il jouait dans le jardin.']
    },
    { id: 'u24.d2', kind: 'drill', title: 'Sprint avant', domain: 'a2avant' },
    { id: 'u24.cp', kind: 'checkpoint', title: 'Boss avant' }
  ]
};

/* ============ UNIT 25 — Projets et conseils ============ */
const U25 = 'u25';

I(U25, 'u25.parlerai', 'Je parlerai français.', 'I will speak French.', { tags: ['futur-simple'], why: 'Futur simple: infinitive + ai, as, a, ons, ez, ont. parler → je parlerai.', introducedIn: 'u25.l1' });
I(U25, 'u25.tuas2', 'Tu parleras avec Léa.', 'You will speak with Léa.', { tags: ['futur-simple'], introducedIn: 'u25.l1' });
I(U25, 'u25.ilparlera', 'Il parlera demain.', 'He will speak tomorrow.', { tags: ['futur-simple'], introducedIn: 'u25.l1' });
I(U25, 'u25.nousparlerons', 'Nous parlerons au professeur.', 'We will speak to the teacher.', { tags: ['futur-simple'], introducedIn: 'u25.l1' });
I(U25, 'u25.vousparlerez', 'Vous parlerez lentement.', 'You will speak slowly. (polite)', { tags: ['futur-simple', 'tu-vous'], introducedIn: 'u25.l1' });
I(U25, 'u25.ilsparleront', 'Ils parleront ensemble.', 'They will speak together.', { tags: ['futur-simple'], introducedIn: 'u25.l1' });
I(U25, 'u25.finirai', 'Je finirai ce soir.', 'I will finish this evening.', { tags: ['futur-simple'], introducedIn: 'u25.l1' });
I(U25, 'u25.prof', 'le professeur', 'the teacher', N('m', { pic: '👩‍🏫', tags: ['gender-agreement', 'job-no-article'], introducedIn: 'u25.l1' }));

I(U25, 'u25.serai', "L'année prochaine, je serai à Lyon.", 'Next year I will be in Lyon.', { tags: ['futur-simple'], why: 'être → serai. avoir → aurai. aller → irai. faire → ferai.', introducedIn: 'u25.l2' });
I(U25, 'u25.aurai', "J'aurai plus de temps.", 'I will have more time.', { tags: ['futur-simple'], introducedIn: 'u25.l2' });
I(U25, 'u25.irai', "J'irai à Paris.", 'I will go to Paris.', { tags: ['futur-simple'], introducedIn: 'u25.l2' });
I(U25, 'u25.ferai', 'Je ferai un gâteau.', 'I will make a cake.', { tags: ['futur-simple'], introducedIn: 'u25.l2' });
I(U25, 'u25.seras', 'Tu seras content.', 'You will be glad. (man)', { tags: ['futur-simple', 'gender-agreement'], introducedIn: 'u25.l2' });
I(U25, 'u25.ira', 'Elle ira en train.', 'She will go by train.', { tags: ['futur-simple', 'prep-transport'], introducedIn: 'u25.l2' });
I(U25, 'u25.ferons', 'Nous ferons les courses.', 'We will do the shopping.', { tags: ['futur-simple'], introducedIn: 'u25.l2' });
I(U25, 'u25.anneepro', "l'année prochaine", 'next year', N('f', { tags: ['futur-simple'], introducedIn: 'u25.l2' }));

I(U25, 'u25.si', "Si j'ai le temps, je viendrai.", 'If I have time, I will come.', { tags: ['futur-simple', 'si-present'], why: 'After si, use the present. The result is in the futur simple.', introducedIn: 'u25.l3' });
I(U25, 'u25.sifait', "S'il fait beau, nous sortirons.", "If the weather is nice, we'll go out.", { tags: ['si-present', 'meteo'], introducedIn: 'u25.l3' });
I(U25, 'u25.sipeux', 'Si tu peux, tu viendras.', 'If you can, you will come.', { tags: ['si-present'], introducedIn: 'u25.l3' });
I(U25, 'u25.sivoul', "Si vous voulez, j'irai.", "If you want, I'll go.", { tags: ['si-present', 'tu-vous'], introducedIn: 'u25.l3' });
I(U25, 'u25.pasfutur', "Si j'aurai le temps…", 'A mistaken future after si.', { tags: ['si-present'], why: 'Do not put the futur simple after si. Say si j’ai.', introducedIn: 'u25.l3' });
I(U25, 'u25.viendrai', 'Je viendrai demain.', 'I will come tomorrow.', { tags: ['futur-simple'], introducedIn: 'u25.l3' });
I(U25, 'u25.pourrai', 'Je pourrai vous aider.', 'I will be able to help you.', { tags: ['futur-simple', 'tu-vous'], introducedIn: 'u25.l3' });
I(U25, 'u25.temps2', 'le temps', 'the time / the weather', N('m', { tags: ['gender-agreement'], introducedIn: 'u25.l3' }));

I(U25, 'u25.vais2', 'Je vais partir demain.', "I'm going to leave tomorrow.", { tags: ['futur-proche'], why: 'A near plan: aller + infinitive. A later or written plan: futur simple.', introducedIn: 'u25.l4' });
I(U25, 'u25.partirai', 'Je partirai en juin.', 'I will leave in June.', { tags: ['futur-simple'], introducedIn: 'u25.l4' });
I(U25, 'u25.proche2', 'Ce soir, je vais rester.', "This evening I'm going to stay.", { tags: ['futur-proche'], introducedIn: 'u25.l4' });
I(U25, 'u25.loin2', "Dans dix ans, j'habiterai à Lyon.", "In ten years I'll live in Lyon.", { tags: ['futur-simple'], introducedIn: 'u25.l4' });
I(U25, 'u25.bientot2', 'Je vais t’appeler bientôt.', "I'm going to call you soon.", { tags: ['futur-proche'], introducedIn: 'u25.l4' });
I(U25, 'u25.ecrirai', 'Je t’écrirai.', 'I will write to you.', { tags: ['futur-simple'], introducedIn: 'u25.l4' });
I(U25, 'u25.juin', 'en juin', 'in June', { kind: 'word', tags: ['seasons'], introducedIn: 'u25.l4' });
I(U25, 'u25.ans2', 'dans dix ans', 'in ten years', { kind: 'word', tags: ['futur-simple'], introducedIn: 'u25.l4' });

I(U25, 'u25.faisatt', 'Fais attention.', 'Be careful. (friend)', { tags: ['imperatif'], introducedIn: 'u25.l5' });
I(U25, 'u25.faitesatt', 'Faites attention.', 'Be careful. (polite)', { tags: ['imperatif', 'tu-vous'], introducedIn: 'u25.l5' });
I(U25, 'u25.nefais', 'Ne fais pas ça.', "Don't do that. (friend)", { tags: ['imperatif', 'neg-ne-pas'], introducedIn: 'u25.l5' });
I(U25, 'u25.nefaites', 'Ne faites pas ça.', "Don't do that. (polite)", { tags: ['imperatif', 'neg-ne-pas'], introducedIn: 'u25.l5' });
I(U25, 'u25.prendsle', 'Prends ton manteau.', 'Take your coat.', { tags: ['imperatif', 'poss-gender'], introducedIn: 'u25.l5' });
I(U25, 'u25.reposetoi', 'Repose-toi.', 'Rest. (friend)', { tags: ['imperatif', 'pronominal'], introducedIn: 'u25.l5' });
I(U25, 'u25.conseil', 'un conseil', 'a piece of advice', N('m', { pic: '💡', tags: ['gender-agreement'], introducedIn: 'u25.l5' }));
I(U25, 'u25.merci6', 'Merci du conseil.', 'Thanks for the advice.', { tags: ['tu-vous'], introducedIn: 'u25.l5' });

I(U25, 'u25.projet', 'un projet', 'a plan', N('m', { pic: '📋', tags: ['gender-agreement'], introducedIn: 'u25.l6' }));
I(U25, 'u25.reve', 'un rêve', 'a dream', N('m', { pic: '✨', tags: ['gender-agreement'], introducedIn: 'u25.l6' }));
I(U25, 'u25.etudie', "J'étudierai le français.", 'I will study French.', { tags: ['futur-simple'], introducedIn: 'u25.l6' });
I(U25, 'u25.voyagerons', 'Nous voyagerons.', 'We will travel.', { tags: ['futur-simple'], introducedIn: 'u25.l6' });
I(U25, 'u25.ensemble2', 'On sera ensemble.', 'We will be together.', { tags: ['futur-simple'], introducedIn: 'u25.l6' });
I(U25, 'u25.promis', "C'est promis.", "It's a promise.", { tags: ['futur-simple'], introducedIn: 'u25.l6' });

const unit25 = {
  id: 'u25', title: 'Projets et conseils', emoji: '🔭', topic: 'Futur simple, si + present, a piece of advice',
  can: 'Je peux parler de l’année prochaine et donner un conseil.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'Futur simple: parlerai, parleras, parlera, parlerons, parlerez, parleront.',
      'Irregular stems: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, pouvoir → pourr-.',
      'After si (if), use the present: si j’ai le temps, je viendrai. Never si j’aurai.',
      'A plan for this evening is often the near future (je vais). A plan for next year is the futur simple.'
    ],
    edito: 'Édito A2 — futur (chapter reference only).'
  },
  nodes: [
    {
      id: 'u25.l1', kind: 'lesson', title: 'Parlerai', topic: 'Regular futur simple',
      items: ['u25.parlerai', 'u25.tuas2', 'u25.ilparlera', 'u25.nousparlerons', 'u25.vousparlerez', 'u25.ilsparleront', 'u25.finirai', 'u25.prof'],
      conj: ['parler', 'finir'], conjTense: 'futur',
      sentences: [
        { fr: 'Je parlerai français.', en: 'I will speak French.', uses: ['u25.parlerai'], distract: ['parle', 'vais'] },
        { fr: 'Tu parleras avec Léa.', en: 'You will speak with Léa.', uses: ['u25.tuas2'], distract: ['parles', 'parlerai'] },
        { fr: 'Nous parlerons au professeur.', en: 'We will speak to the teacher.', uses: ['u25.nousparlerons', 'u25.prof'], distract: ['parlons', 'parlez'] },
        { fr: 'Je finirai ce soir.', en: 'I will finish this evening.', uses: ['u25.finirai'], distract: ['finis', 'fini'] }
      ],
      gaps: [
        { fr: 'Je ___ français.', ans: 'parlerai', opts: ['parleras', 'parle'], en: 'I will speak French.', uses: ['u25.parlerai'], tags: ['futur-simple'] },
        { fr: 'Tu ___ avec Léa.', ans: 'parleras', opts: ['parlerai', 'parles'], en: 'You will speak with Léa.', uses: ['u25.tuas2'], tags: ['futur-simple'] },
        { fr: 'Il ___ demain.', ans: 'parlera', opts: ['parlerai', 'parle'], en: 'He will speak tomorrow.', uses: ['u25.ilparlera'] },
        { fr: 'Nous ___ au professeur.', ans: 'parlerons', opts: ['parlerez', 'parlons'], en: 'We will speak to the teacher.', uses: ['u25.nousparlerons'] },
        { fr: 'Vous ___ lentement.', ans: 'parlerez', opts: ['parlerons', 'parlez'], en: 'You will speak slowly.', uses: ['u25.vousparlerez'], tags: ['tu-vous'] },
        { fr: 'Ils ___ ensemble.', ans: 'parleront', opts: ['parlera', 'parlent'], en: 'They will speak together.', uses: ['u25.ilsparleront'] },
        { fr: 'Je ___ ce soir.', ans: 'finirai', opts: ['finiras', 'finis'], en: 'I will finish this evening.', uses: ['u25.finirai'], tags: ['futur-simple'] },
        { fr: 'Nous parlerons au ___.', ans: 'professeur', opts: ['professeure', 'élève'], en: 'We will speak to the teacher.', uses: ['u25.prof'] }
      ],
      chooses: [
        { en: 'I will speak French.', ans: 'Je parlerai français.', opts: ['Je vais parlerai français.', 'Je parlerais français.'], uses: ['u25.parlerai'], tags: ['futur-simple'] },
        { en: 'I will finish this evening.', ans: 'Je finirai ce soir.', opts: ['Je finirais ce soir.', 'Je vais finirai ce soir.'], uses: ['u25.finirai'], tags: ['futur-simple'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu parleras avec Léa ?' }], ans: 'Oui, je parlerai avec Léa demain.', opts: ['Oui, je parle hier.', 'Non, je suis parlé.'], uses: ['u25.tuas2', 'u25.parlerai'] },
        { ctx: [{ s: 'Professeur', fr: 'Vous finirez ce soir ?' }], ans: 'Oui, je finirai ce soir.', opts: ['Oui, j’ai fini hier.', 'Non, je finissais.'], uses: ['u25.finirai'] }
      ],
      sorts: [{
        q: 'Quelle personne ?', buckets: ['je', 'nous / vous', 'ils'], tags: ['futur-simple'],
        cards: [{ t: 'parlerai', b: 0 }, { t: 'finirai', b: 0 }, { t: 'parlerons', b: 1 }, { t: 'parlerez', b: 1 }, { t: 'parleront', b: 2 }, { t: 'finiront', b: 2 }],
        uses: ['u25.parlerai', 'u25.finirai', 'u25.nousparlerons', 'u25.vousparlerez', 'u25.ilsparleront']
      }],
      speak: ['Je parlerai français.', 'Je finirai ce soir.']
    },
    {
      id: 'u25.l2', kind: 'lesson', title: 'Serai', topic: 'serai, aurai, irai, ferai',
      items: ['u25.serai', 'u25.aurai', 'u25.irai', 'u25.ferai', 'u25.seras', 'u25.ira', 'u25.ferons', 'u25.anneepro'],
      conj: ['être', 'avoir', 'aller', 'faire'], conjTense: 'futur',
      sentences: [
        { fr: "L'année prochaine, je serai à Lyon.", en: 'Next year I will be in Lyon.', uses: ['u25.serai', 'u25.anneepro'], distract: ['suis', 'serais'] },
        { fr: "J'aurai plus de temps.", en: 'I will have more time.', uses: ['u25.aurai'], distract: ['ai', 'avais'] },
        { fr: "J'irai à Paris.", en: 'I will go to Paris.', uses: ['u25.irai'], distract: ['vais', 'allé'] },
        { fr: 'Je ferai un gâteau.', en: 'I will make a cake.', uses: ['u25.ferai'], distract: ['fais', 'fait'] }
      ],
      gaps: [
        { fr: "L'année prochaine, je ___ à Lyon.", ans: 'serai', opts: ['seras', 'suis'], en: 'Next year I will be in Lyon.', uses: ['u25.serai'], tags: ['futur-simple'] },
        { fr: "J'___ plus de temps.", ans: 'aurai', opts: ['auras', 'ai'], en: 'I will have more time.', uses: ['u25.aurai'], tags: ['futur-simple'] },
        { fr: "J'___ à Paris.", ans: 'irai', opts: ['iras', 'vais'], en: 'I will go to Paris.', uses: ['u25.irai'], tags: ['futur-simple'] },
        { fr: 'Je ___ un gâteau.', ans: 'ferai', opts: ['feras', 'fais'], en: 'I will make a cake.', uses: ['u25.ferai'], tags: ['futur-simple'] },
        { fr: 'Tu ___ content.', ans: 'seras', opts: ['serai', 'es'], en: 'You will be glad.', uses: ['u25.seras'], tags: ['gender-agreement'] },
        { fr: 'Elle ___ en train.', ans: 'ira', opts: ['irai', 'va'], en: 'She will go by train.', uses: ['u25.ira'], tags: ['prep-transport'] },
        { fr: 'Nous ___ les courses.', ans: 'ferons', opts: ['ferez', 'faisons'], en: 'We will do the shopping.', uses: ['u25.ferons'] },
        { fr: "L'année ___.", ans: 'prochaine', opts: ['prochain', 'dernière'], en: 'Next year.', uses: ['u25.anneepro'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'I will go to Paris.', ans: "J'irai à Paris.", opts: ['Je vais irai à Paris.', "J'allerai à Paris."], uses: ['u25.irai'], tags: ['futur-simple'] },
        { en: 'I will have more time.', ans: "J'aurai plus de temps.", opts: ["J'avoirai plus de temps.", 'Je aurai plus de temps.'], uses: ['u25.aurai'], tags: ['futur-simple'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu seras où ?' }], ans: "L'année prochaine, je serai à Lyon.", opts: ['Hier, j’étais à Lyon.', 'Je suis allé à Lyon.'], uses: ['u25.serai'] },
        { ctx: [{ s: 'Marc', fr: 'Tu iras à Paris ?' }], ans: "Oui, j'irai à Paris. Je ferai un gâteau là-bas.", opts: ['Oui, je suis allé à Paris.', 'Non, j’avais un chat.'], uses: ['u25.irai', 'u25.ferai'] }
      ],
      sorts: [{
        q: 'Quel radical ?', buckets: ['ser-', 'aur- / ir- / fer-'], tags: ['futur-simple'],
        cards: [{ t: 'je serai', b: 0 }, { t: 'tu seras', b: 0 }, { t: "j'aurai", b: 1 }, { t: "j'irai", b: 1 }, { t: 'je ferai', b: 1 }, { t: 'elle ira', b: 1 }],
        uses: ['u25.serai', 'u25.seras', 'u25.aurai', 'u25.irai', 'u25.ferai', 'u25.ira']
      }],
      speak: ["L'année prochaine, je serai à Lyon.", "J'irai à Paris."]
    },
    { id: 'u25.d1', kind: 'drill', title: 'Sprint futur', domain: 'a2futur' },
    {
      id: 'u25.l3', kind: 'lesson', title: 'Si j’ai', topic: 'si + present, then future',
      items: ['u25.si', 'u25.sifait', 'u25.sipeux', 'u25.sivoul', 'u25.pasfutur', 'u25.viendrai', 'u25.pourrai', 'u25.temps2'],
      sentences: [
        { fr: "Si j'ai le temps, je viendrai.", en: 'If I have time, I will come.', uses: ['u25.si', 'u25.viendrai'], distract: ['aurai', 'avais'] },
        { fr: "S'il fait beau, nous sortirons.", en: "If the weather is nice, we'll go out.", uses: ['u25.sifait'], distract: ['fera', 'faisait'] },
        { fr: 'Si tu peux, tu viendras.', en: 'If you can, you will come.', uses: ['u25.sipeux'], distract: ['pourras', 'peux pas'] },
        { fr: "Si vous voulez, j'irai.", en: "If you want, I'll go.", uses: ['u25.sivoul'], distract: ['voudrez', 'vais'] }
      ],
      gaps: [
        { fr: "Si j'___ le temps, je viendrai.", ans: 'ai', opts: ['aurai', 'avais'], en: 'If I have time, I will come.', uses: ['u25.si'], tags: ['si-present'], why: 'After si, the present. The result is future.' },
        { fr: "S'il ___ beau, nous sortirons.", ans: 'fait', opts: ['fera', 'faisait'], en: "If the weather is nice, we'll go out.", uses: ['u25.sifait'], tags: ['si-present'] },
        { fr: 'Si tu ___, tu viendras.', ans: 'peux', opts: ['pourras', 'pouvais'], en: 'If you can, you will come.', uses: ['u25.sipeux'] },
        { fr: "Si vous ___, j'irai.", ans: 'voulez', opts: ['voudrez', 'voulez futur'], en: "If you want, I'll go.", uses: ['u25.sivoul'], tags: ['tu-vous'] },
        { fr: 'Je ___ demain.', ans: 'viendrai', opts: ['viens', 'venirai'], en: 'I will come tomorrow.', uses: ['u25.viendrai'], tags: ['futur-simple'] },
        { fr: 'Je ___ vous aider.', ans: 'pourrai', opts: ['peux', 'pourrais'], en: 'I will be able to help you.', uses: ['u25.pourrai', 'u25.pasfutur'], tags: ['futur-simple'] },
        { fr: "Si j'ai le ___.", ans: 'temps', opts: ['heure', 'jour'], en: 'If I have the time.', uses: ['u25.temps2'] }
      ],
      chooses: [
        { en: 'If I have time, I will come.', ans: "Si j'ai le temps, je viendrai.", opts: ["Si j'aurai le temps, je viendrai.", "Si j'avais le temps, je viendrai."], uses: ['u25.si', 'u25.pasfutur'], tags: ['si-present'] },
        { en: "If the weather is nice, we'll go out.", ans: "S'il fait beau, nous sortirons.", opts: ["S'il fera beau, nous sortirons.", "S'il faisait beau, nous sortons."], uses: ['u25.sifait'], tags: ['si-present'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu viendras ?' }], ans: "Si j'ai le temps, je viendrai.", opts: ["Si j'aurai le temps, je viens.", 'Je suis venu hier.'], uses: ['u25.si', 'u25.viendrai'] },
        { ctx: [{ s: 'Marc', fr: 'On sort ?' }], ans: "S'il fait beau, nous sortirons.", opts: ["S'il fera beau, nous sommes sortis.", 'Il neigeait.'], uses: ['u25.sifait'] }
      ],
      sorts: [{
        q: 'Après si, quel temps ?', buckets: ['présent', 'futur (résultat)'], tags: ['si-present'],
        cards: [{ t: "si j'ai", b: 0 }, { t: "s'il fait", b: 0 }, { t: 'si tu peux', b: 0 }, { t: 'je viendrai', b: 1 }, { t: 'nous sortirons', b: 1 }, { t: "j'irai", b: 1 }],
        uses: ['u25.si', 'u25.sifait', 'u25.sipeux', 'u25.viendrai', 'u25.sivoul']
      }],
      speak: ["Si j'ai le temps, je viendrai.", "S'il fait beau, nous sortirons."]
    },
    {
      id: 'u25.l4', kind: 'lesson', title: 'Deux plans', topic: 'Near future or futur simple',
      items: ['u25.vais2', 'u25.partirai', 'u25.proche2', 'u25.loin2', 'u25.bientot2', 'u25.ecrirai', 'u25.juin', 'u25.ans2'],
      sentences: [
        { fr: 'Je vais partir demain.', en: "I'm going to leave tomorrow.", uses: ['u25.vais2'], distract: ['partirai', 'parti'] },
        { fr: 'Je partirai en juin.', en: 'I will leave in June.', uses: ['u25.partirai', 'u25.juin'], distract: ['vais', 'parti'] },
        { fr: 'Ce soir, je vais rester.', en: "This evening I'm going to stay.", uses: ['u25.proche2'], distract: ['resterai', 'resté'] },
        { fr: "Dans dix ans, j'habiterai à Lyon.", en: "In ten years I'll live in Lyon.", uses: ['u25.loin2', 'u25.ans2'], distract: ['vais', 'habitais'] }
      ],
      gaps: [
        { fr: 'Je ___ partir demain.', ans: 'vais', opts: ['partirai', 'suis'], en: "I'm going to leave tomorrow.", uses: ['u25.vais2'], tags: ['futur-proche'] },
        { fr: 'Je ___ en juin.', ans: 'partirai', opts: ['vais partir', 'parti'], en: 'I will leave in June.', uses: ['u25.partirai'], tags: ['futur-simple'] },
        { fr: 'Ce soir, je vais ___.', ans: 'rester', opts: ['resterai', 'resté'], en: "This evening I'm going to stay.", uses: ['u25.proche2'], tags: ['futur-proche'] },
        { fr: "Dans dix ans, j'___ à Lyon.", ans: 'habiterai', opts: ['habite', 'habitais'], en: "In ten years I'll live in Lyon.", uses: ['u25.loin2'], tags: ['futur-simple'] },
        { fr: 'Je vais t’appeler ___.', ans: 'bientôt', opts: ['hier', 'l’an dernier'], en: "I'm going to call you soon.", uses: ['u25.bientot2'] },
        { fr: 'Je t’___.', ans: 'écrirai', opts: ['écris', 'écrivais'], en: 'I will write to you.', uses: ['u25.ecrirai'], tags: ['futur-simple'] },
        { fr: '___ juin.', ans: 'en', opts: ['à', 'au'], en: 'In June.', uses: ['u25.juin'], tags: ['seasons'] },
        { fr: 'Dans dix ___.', ans: 'ans', opts: ['années', 'an'], en: 'In ten years.', uses: ['u25.ans2'] }
      ],
      chooses: [
        { en: "I'm going to leave tomorrow.", ans: 'Je vais partir demain.', opts: ['Je partirai demain soir tout de suite.', 'Je suis parti demain.'], uses: ['u25.vais2'], tags: ['futur-proche'] },
        { en: "In ten years I'll live in Lyon.", ans: "Dans dix ans, j'habiterai à Lyon.", opts: ["Dans dix ans, je vais habiter à Lyon ce soir.", "Dans dix ans, j'habitais à Lyon."], uses: ['u25.loin2'], tags: ['futur-simple'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu pars quand ?' }], ans: 'Demain, je vais partir. En juin, je partirai pour longtemps.', opts: ['Hier, je partirai.', 'Je suis parti demain.'], uses: ['u25.vais2', 'u25.partirai'] },
        { ctx: [{ s: 'Marc', fr: 'Tu m’écriras ?' }], ans: 'Oui, je t’écrirai.', opts: ['Oui, je t’écrivais.', 'Non, je t’ai écrit demain.'], uses: ['u25.ecrirai'] }
      ],
      sorts: [{
        q: 'Bientôt ou plus tard ?', buckets: ['futur proche', 'futur simple'], tags: ['futur-simple'],
        cards: [{ t: 'je vais partir', b: 0 }, { t: 'ce soir je vais rester', b: 0 }, { t: 'bientôt', b: 0 }, { t: 'je partirai en juin', b: 1 }, { t: "j'habiterai", b: 1 }, { t: "je t'écrirai", b: 1 }],
        uses: ['u25.vais2', 'u25.proche2', 'u25.bientot2', 'u25.partirai', 'u25.loin2', 'u25.ecrirai']
      }],
      speak: ['Je vais partir demain.', 'Je partirai en juin.']
    },
    {
      id: 'u25.l5', kind: 'lesson', title: 'Conseil', topic: 'A piece of advice',
      items: ['u25.faisatt', 'u25.faitesatt', 'u25.nefais', 'u25.nefaites', 'u25.prendsle', 'u25.reposetoi', 'u25.conseil', 'u25.merci6'],
      sentences: [
        { fr: 'Fais attention.', en: 'Be careful.', uses: ['u25.faisatt'], distract: ['faisons', 'faites'] },
        { fr: 'Faites attention.', en: 'Be careful. (polite)', uses: ['u25.faitesatt'], distract: ['fais', 'fait'] },
        { fr: 'Ne fais pas ça.', en: "Don't do that.", uses: ['u25.nefais'], distract: ['ne faites', 'fais'] },
        { fr: 'Repose-toi.', en: 'Rest.', uses: ['u25.reposetoi'], distract: ['reposez', 'reposes'] }
      ],
      gaps: [
        { fr: '___ attention. (tu)', ans: 'Fais', opts: ['Faites', 'Faisons'], en: 'Be careful. (friend)', uses: ['u25.faisatt'], tags: ['imperatif'] },
        { fr: '___ attention. (vous)', ans: 'Faites', opts: ['Fais', 'Faisons'], en: 'Be careful. (polite)', uses: ['u25.faitesatt'], tags: ['tu-vous'] },
        { fr: 'Ne ___ pas ça.', ans: 'fais', opts: ['faites', 'faisons'], en: "Don't do that. (friend)", uses: ['u25.nefais'], tags: ['neg-ne-pas'] },
        { fr: 'Ne ___ pas ça. (vous)', ans: 'faites', opts: ['fais', 'fait'], en: "Don't do that. (polite)", uses: ['u25.nefaites'], tags: ['imperatif'] },
        { fr: '___ ton manteau.', ans: 'Prends', opts: ['Prenez', 'Prendre'], en: 'Take your coat.', uses: ['u25.prendsle'], tags: ['imperatif'] },
        { fr: 'Repose-___.', ans: 'toi', opts: ['vous', 'te'], en: 'Rest. (friend)', uses: ['u25.reposetoi'], tags: ['pronominal'] },
        { fr: 'Un ___ : repose-toi.', ans: 'conseil', opts: ['projet', 'rêve'], en: 'A piece of advice: rest.', uses: ['u25.conseil'] },
        { fr: 'Merci du ___.', ans: 'conseil', opts: ['conseils', 'temps'], en: 'Thanks for the advice.', uses: ['u25.merci6'] }
      ],
      chooses: [
        { en: "Don't do that. (friend)", ans: 'Ne fais pas ça.', opts: ['Ne fais ça pas.', 'Ne faites pas ça, toi.'], uses: ['u25.nefais'], tags: ['imperatif'] },
        { en: 'Be careful. (polite)', ans: 'Faites attention.', opts: ['Fais attention, madame.', 'Vous faites attention.'], uses: ['u25.faitesatt'], tags: ['tu-vous'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Je vais sortir.' }], ans: 'Fais attention. Prends ton manteau.', opts: ['Faites attention, toi.', 'Ne fais pas le futur.'], uses: ['u25.faisatt', 'u25.prendsle'] },
        { ctx: [{ s: 'Médecin', fr: 'Reposez-vous.' }], ans: 'Merci du conseil.', opts: ['Fais attention.', 'Je parlerai hier.'], uses: ['u25.merci6'] }
      ],
      sorts: [{
        q: 'tu ou vous ?', buckets: ['tu', 'vous'], tags: ['imperatif'],
        cards: [{ t: 'fais attention', b: 0 }, { t: 'ne fais pas', b: 0 }, { t: 'repose-toi', b: 0 }, { t: 'faites attention', b: 1 }, { t: 'ne faites pas', b: 1 }, { t: 'prenez', b: 1 }],
        uses: ['u25.faisatt', 'u25.nefais', 'u25.reposetoi', 'u25.faitesatt', 'u25.nefaites']
      }],
      speak: ['Fais attention.', 'Ne fais pas ça.']
    },
    {
      id: 'u25.l6', kind: 'story', title: 'L’an prochain', topic: 'Plans for next year',
      items: ['u25.projet', 'u25.reve', 'u25.etudie', 'u25.voyagerons', 'u25.ensemble2', 'u25.promis'],
      sentences: [
        { fr: "J'étudierai le français.", en: 'I will study French.', uses: ['u25.etudie'], distract: ['étudie', 'étudiais'] },
        { fr: 'Nous voyagerons.', en: 'We will travel.', uses: ['u25.voyagerons'], distract: ['voyageons', 'allons'] },
        { fr: 'On sera ensemble.', en: 'We will be together.', uses: ['u25.ensemble2'], distract: ['sommes', 'étions'] },
        { fr: "C'est promis.", en: "It's a promise.", uses: ['u25.promis'], distract: ['projet', 'rêve'] }
      ],
      gaps: [
        { fr: "J'ai un ___.", ans: 'projet', opts: ['rêve', 'conseil'], en: 'I have a plan.', uses: ['u25.projet'] },
        { fr: "C'est mon ___.", ans: 'rêve', opts: ['projet', 'temps'], en: "It's my dream.", uses: ['u25.reve'] },
        { fr: "J'___ le français.", ans: 'étudierai', opts: ['étudie', 'étudiais'], en: 'I will study French.', uses: ['u25.etudie'], tags: ['futur-simple'] },
        { fr: 'Nous ___.', ans: 'voyagerons', opts: ['voyageons', 'voyagerai'], en: 'We will travel.', uses: ['u25.voyagerons'], tags: ['futur-simple'] },
        { fr: 'On ___ ensemble.', ans: 'sera', opts: ['serai', 'sommes'], en: 'We will be together.', uses: ['u25.ensemble2'] },
        { fr: "C'est ___.", ans: 'promis', opts: ['promet', 'projet'], en: "It's a promise.", uses: ['u25.promis'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Ton projet ?' }], ans: "J'étudierai le français. Nous voyagerons.", opts: ['J’étudiais hier.', 'Je suis allé.'], uses: ['u25.etudie', 'u25.voyagerons', 'u25.projet'] },
        { ctx: [{ s: 'Marc', fr: 'On sera ensemble ?' }], ans: "Oui. C'est promis.", opts: ['Non, c’était super.', 'Si j’aurai le temps.'], uses: ['u25.ensemble2', 'u25.promis'] }
      ],
      story: {
        title: 'Le projet d’Ali',
        lines: [
          { s: 'Sara', fr: "L'année prochaine, tu seras où ?", en: 'Next year, where will you be?' },
          { s: 'Ali', fr: "J'étudierai le français. J'irai à Lyon.", en: "I'll study French. I'll go to Lyon." },
          { s: 'Sara', fr: 'Et nous ?', en: 'And us?' },
          { s: 'Ali', fr: 'Nous voyagerons. On sera ensemble.', en: "We'll travel. We'll be together." },
          { s: 'Sara', fr: "Si j'ai le temps, je viendrai.", en: "If I have time, I'll come." },
          { s: 'Ali', fr: "C'est promis.", en: "It's a promise." }
        ],
        qs: [
          { q: 'Ali étudiera quoi ?', ans: 'Le français.', opts: ['Le persan seulement.', 'Rien.'], lines: [1] },
          { q: 'Ils voyageront ?', ans: 'Oui.', opts: ['Non.', 'Ils sont déjà partis.'], lines: [3] },
          { q: 'Sara viendra si…', ans: 'Elle a le temps.', opts: ['Elle aura le temps, avec si.', 'Il neige.'], lines: [4] }
        ]
      },
      speak: ["J'étudierai le français.", "C'est promis."]
    },
    { id: 'u25.d2', kind: 'drill', title: 'Sprint si', domain: 'a2si' },
    { id: 'u25.cp', kind: 'checkpoint', title: 'Boss futur' }
  ]
};

/* ============ UNIT 26 — Les petits mots ============ */
const U26 = 'u26';

I(U26, 'u26.leprends', 'Je le prends.', 'I take it. (masculine)', { tags: ['pron-cod'], why: 'le replaces a masculine thing. It goes before the verb.', introducedIn: 'u26.l1' });
I(U26, 'u26.laprends', 'Je la prends.', 'I take it. (feminine)', { tags: ['pron-cod'], introducedIn: 'u26.l1' });
I(U26, 'u26.lesprends', 'Je les prends.', 'I take them.', { tags: ['pron-cod'], introducedIn: 'u26.l1' });
I(U26, 'u26.levoir', 'Tu le vois ?', 'Do you see it? (masculine)', { tags: ['pron-cod', 'question-forms'], introducedIn: 'u26.l1' });
I(U26, 'u26.laim', "Je l'aime.", 'I like it / I love him or her.', { tags: ['pron-cod', 'elision'], why: "le and la become l' before a vowel.", introducedIn: 'u26.l1' });
I(U26, 'u26.neles', 'Je ne les prends pas.', "I don't take them.", { tags: ['pron-cod', 'neg-ne-pas'], introducedIn: 'u26.l1' });
I(U26, 'u26.cadeau', 'le cadeau', 'the present', N('m', { pic: '🎁', tags: ['gender-agreement', 'pron-cod'], introducedIn: 'u26.l1' }));
I(U26, 'u26.fleur', 'la fleur', 'the flower', N('f', { pic: '🌸', tags: ['gender-agreement'], introducedIn: 'u26.l1' }));

I(U26, 'u26.luiparle', 'Je lui parle.', 'I speak to him or to her.', { tags: ['pron-coi'], why: 'lui replaces à + one person, man or woman.', introducedIn: 'u26.l2' });
I(U26, 'u26.leurparle', 'Je leur parle.', 'I speak to them.', { tags: ['pron-coi'], why: 'leur replaces à + more than one person. It does not change for gender.', introducedIn: 'u26.l2' });
I(U26, 'u26.luitel', 'Je lui téléphone.', 'I phone him or her.', { tags: ['pron-coi'], introducedIn: 'u26.l2' });
I(U26, 'u26.leurecris', 'Je leur écris.', 'I write to them.', { tags: ['pron-coi'], introducedIn: 'u26.l2' });
I(U26, 'u26.nelui', 'Je ne lui parle pas.', "I don't speak to him or her.", { tags: ['pron-coi', 'neg-ne-pas'], introducedIn: 'u26.l2' });
I(U26, 'u26.donne', 'Je lui donne le cadeau.', 'I give him or her the present.', { tags: ['pron-coi'], introducedIn: 'u26.l2' });
I(U26, 'u26.montre2', 'Elle leur montre la photo.', 'She shows them the photo.', { tags: ['pron-coi'], introducedIn: 'u26.l2' });
I(U26, 'u26.ami2', 'un ami', 'a friend (man)', N('m', { pic: '🧑', tags: ['gender-agreement'], introducedIn: 'u26.l2' }));

I(U26, 'u26.yvais', "J'y vais.", "I'm going there.", { tags: ['pron-yen'], why: 'y replaces à + a place.', introducedIn: 'u26.l3' });
I(U26, 'u26.ypense', "J'y pense.", "I'm thinking about it.", { tags: ['pron-yen'], introducedIn: 'u26.l3' });
I(U26, 'u26.nyvais', "Je n'y vais pas.", "I'm not going there.", { tags: ['pron-yen', 'neg-ne-pas'], introducedIn: 'u26.l3' });
I(U26, 'u26.yhabite', "Il y habite.", 'He lives there.', { tags: ['pron-yen'], introducedIn: 'u26.l3' });
I(U26, 'u26.paris2', 'à Paris', 'in / to Paris', { kind: 'word', tags: ['pron-yen'], introducedIn: 'u26.l3' });
I(U26, 'u26.reste2', 'Tu y restes ?', 'Are you staying there?', { tags: ['pron-yen', 'question-forms'], introducedIn: 'u26.l3' });
I(U26, 'u26.retour', "On y retourne demain.", "We'll go back there tomorrow.", { tags: ['pron-yen', 'futur-proche'], introducedIn: 'u26.l3' });
I(U26, 'u26.pense', 'penser à', 'to think about', { kind: 'word', tags: ['pron-yen'], introducedIn: 'u26.l3' });

I(U26, 'u26.enveux', "J'en veux.", 'I want some.', { tags: ['pron-yen'], why: 'en replaces de + a thing, or a quantity.', introducedIn: 'u26.l4' });
I(U26, 'u26.enprends', "J'en prends deux.", 'I take two of them.', { tags: ['pron-yen'], introducedIn: 'u26.l4' });
I(U26, 'u26.nenveux', "Je n'en veux pas.", "I don't want any.", { tags: ['pron-yen', 'neg-ne-pas'], introducedIn: 'u26.l4' });
I(U26, 'u26.enas', 'Tu en as ?', 'Do you have any?', { tags: ['pron-yen', 'question-forms'], introducedIn: 'u26.l4' });
I(U26, 'u26.yen', 'Il y en a trois.', 'There are three of them.', { tags: ['pron-yen', 'il-y-a'], introducedIn: 'u26.l4' });
I(U26, 'u26.enparle', "On en parle.", "We're talking about it.", { tags: ['pron-yen'], introducedIn: 'u26.l4' });
I(U26, 'u26.pain2', 'du pain', 'some bread', { kind: 'word', tags: ['partitive', 'pron-yen'], introducedIn: 'u26.l4' });
I(U26, 'u26.deux2', 'deux', 'two', { kind: 'word', tags: ['pron-yen'], introducedIn: 'u26.l4' });

I(U26, 'u26.lai', "Je l'ai pris.", 'I took it. (masculine)', { tags: ['pron-place', 'passe-avoir'], why: 'In the passé composé the pronoun goes before avoir: je l’ai pris.', introducedIn: 'u26.l5' });
I(U26, 'u26.luiAi', 'Je lui ai parlé.', 'I spoke to him or her.', { tags: ['pron-place', 'passe-avoir'], introducedIn: 'u26.l5' });
I(U26, 'u26.yetes', "J'y suis allé.", 'I went there. (man)', { tags: ['pron-place', 'passe-etre'], introducedIn: 'u26.l5' });
I(U26, 'u26.enai', "J'en ai pris.", 'I took some.', { tags: ['pron-place', 'passe-avoir'], introducedIn: 'u26.l5' });
I(U26, 'u26.prendsle2', 'Prends-le.', 'Take it. (friend, masculine)', { tags: ['pron-place', 'imperatif'], why: 'Positive order: the pronoun follows the verb. prends-le, parlez-lui.', introducedIn: 'u26.l5' });
I(U26, 'u26.neleprends', 'Ne le prends pas.', "Don't take it.", { tags: ['pron-place', 'imperatif', 'neg-ne-pas'], why: 'Negative order: the pronoun goes back before the verb.', introducedIn: 'u26.l5' });
I(U26, 'u26.donnezlui', 'Donnez-lui le cadeau.', 'Give him or her the present.', { tags: ['pron-place', 'imperatif'], introducedIn: 'u26.l5' });
I(U26, 'u26.nelui2', 'Ne lui parle pas.', "Don't speak to him or her.", { tags: ['pron-place', 'imperatif'], introducedIn: 'u26.l5' });

I(U26, 'u26.pourlea', 'Le cadeau est pour Léa.', 'The present is for Léa.', { tags: ['pron-cod'], introducedIn: 'u26.l6' });
I(U26, 'u26.jelui', 'Je le lui donne.', 'I give it to her.', { tags: ['pron-cod', 'pron-coi'], why: 'Two pronouns: le (the thing) then lui (the person).', introducedIn: 'u26.l6' });
I(U26, 'u26.merci7', 'Elle le remercie.', 'She thanks him.', { tags: ['pron-cod'], introducedIn: 'u26.l6' });
I(U26, 'u26.ouvert2', 'Elle l’a ouvert.', 'She opened it.', { tags: ['pron-place', 'passe-avoir'], introducedIn: 'u26.l6' });
I(U26, 'u26.content', 'Léa est contente.', 'Léa is glad.', { tags: ['gender-agreement'], introducedIn: 'u26.l6' });
I(U26, 'u26.beau2', "C'est un beau cadeau.", "It's a lovely present.", { tags: ['gender-agreement'], introducedIn: 'u26.l6' });

const unit26 = {
  id: 'u26', title: 'Les petits mots', emoji: '🔤', topic: 'le, la, les, lui, leur, y, en, and where they go',
  can: 'Je peux remplacer un nom par le, lui, y ou en, et placer le pronom.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'le / la / les replace the thing. lui replaces à + one person. leur replaces à + several people.',
      'y replaces à + a place. en replaces de + a thing or a quantity.',
      'Before the verb: je le prends, je lui parle, je n’y vais pas. Before avoir in the past: je l’ai pris.',
      'Positive order: prends-le. Negative order: ne le prends pas.'
    ],
    edito: 'Édito A2 — pronoms (chapter reference only).'
  },
  nodes: [
    {
      id: 'u26.l1', kind: 'lesson', title: 'Le la', topic: 'Direct object pronouns',
      items: ['u26.leprends', 'u26.laprends', 'u26.lesprends', 'u26.levoir', 'u26.laim', 'u26.neles', 'u26.cadeau', 'u26.fleur'],
      sentences: [
        { fr: 'Je le prends.', en: 'I take it. (the present)', uses: ['u26.leprends', 'u26.cadeau'], distract: ['la', 'lui'] },
        { fr: 'Je la prends.', en: 'I take it. (the flower)', uses: ['u26.laprends', 'u26.fleur'], distract: ['le', 'les'] },
        { fr: 'Je les prends.', en: 'I take them.', uses: ['u26.lesprends'], distract: ['le', 'leur'] },
        { fr: "Je l'aime.", en: 'I like it.', uses: ['u26.laim'], distract: ['le aime', 'lui'] }
      ],
      gaps: [
        { fr: 'Je ___ prends. (le cadeau)', ans: 'le', opts: ['la', 'les'], en: 'I take it. (the present)', uses: ['u26.leprends'], tags: ['pron-cod'] },
        { fr: 'Je ___ prends. (la fleur)', ans: 'la', opts: ['le', 'les'], en: 'I take it. (the flower)', uses: ['u26.laprends'], tags: ['pron-cod'] },
        { fr: 'Je ___ prends. (les fleurs)', ans: 'les', opts: ['le', 'la'], en: 'I take them.', uses: ['u26.lesprends'], tags: ['pron-cod'] },
        { fr: 'Tu ___ vois ?', ans: 'le', opts: ['lui', 'y'], en: 'Do you see it?', uses: ['u26.levoir'] },
        { fr: "Je ___ aime.", ans: "l'", opts: ['le', 'la'], en: 'I like it.', uses: ['u26.laim'], tags: ['elision'] },
        { fr: 'Je ne ___ prends pas.', ans: 'les', opts: ['le', 'leur'], en: "I don't take them.", uses: ['u26.neles'], tags: ['neg-ne-pas'] },
        { fr: 'Le ___ est pour Léa.', ans: 'cadeau', opts: ['fleur', 'billet'], en: 'The present is for Léa.', uses: ['u26.cadeau'] },
        { fr: 'La ___ est rouge.', ans: 'fleur', opts: ['cadeau', 'robe'], en: 'The flower is red.', uses: ['u26.fleur'], tags: ['adj-colour-agreement'] }
      ],
      chooses: [
        { en: 'I take it. (the flower)', ans: 'Je la prends.', opts: ['Je le prends, la fleur.', 'Je lui prends.'], uses: ['u26.laprends'], tags: ['pron-cod'] },
        { en: 'I like it.', ans: "Je l'aime.", opts: ['Je le aime.', 'Je aime le.'], uses: ['u26.laim'], tags: ['elision'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu prends le cadeau ?' }], ans: 'Oui, je le prends.', opts: ['Oui, je la prends.', 'Oui, je lui prends.'], uses: ['u26.leprends', 'u26.cadeau'] },
        { ctx: [{ s: 'Marc', fr: 'Et la fleur ?' }], ans: 'Je la prends aussi.', opts: ['Je le prends aussi.', 'Je leur prends.'], uses: ['u26.laprends', 'u26.fleur'] }
      ],
      sorts: [{
        q: 'le, la ou les ?', buckets: ['le', 'la', 'les'], tags: ['pron-cod'],
        cards: [{ t: 'le cadeau', b: 0 }, { t: 'le manteau', b: 0 }, { t: 'la fleur', b: 1 }, { t: 'la robe', b: 1 }, { t: 'les fleurs', b: 2 }, { t: 'les chaussures', b: 2 }],
        uses: ['u26.leprends', 'u26.laprends', 'u26.lesprends', 'u26.cadeau', 'u26.fleur']
      }],
      speak: ['Je le prends.', 'Je la prends.']
    },
    {
      id: 'u26.l2', kind: 'lesson', title: 'Lui', topic: 'lui and leur',
      items: ['u26.luiparle', 'u26.leurparle', 'u26.luitel', 'u26.leurecris', 'u26.nelui', 'u26.donne', 'u26.montre2', 'u26.ami2'],
      sentences: [
        { fr: 'Je lui parle.', en: 'I speak to her.', uses: ['u26.luiparle'], distract: ['leur', 'la'] },
        { fr: 'Je leur parle.', en: 'I speak to them.', uses: ['u26.leurparle'], distract: ['lui', 'les'] },
        { fr: 'Je lui donne le cadeau.', en: 'I give her the present.', uses: ['u26.donne'], distract: ['leur', 'le'] },
        { fr: 'Elle leur montre la photo.', en: 'She shows them the photo.', uses: ['u26.montre2'], distract: ['lui', 'la'] }
      ],
      gaps: [
        { fr: 'Je ___ parle. (à Léa)', ans: 'lui', opts: ['leur', 'la'], en: 'I speak to Léa.', uses: ['u26.luiparle'], tags: ['pron-coi'] },
        { fr: 'Je ___ parle. (à mes amis)', ans: 'leur', opts: ['lui', 'les'], en: 'I speak to my friends.', uses: ['u26.leurparle'], tags: ['pron-coi'] },
        { fr: 'Je ___ téléphone.', ans: 'lui', opts: ['leur', 'le'], en: 'I phone him.', uses: ['u26.luitel'] },
        { fr: 'Je ___ écris.', ans: 'leur', opts: ['lui', 'les'], en: 'I write to them.', uses: ['u26.leurecris'] },
        { fr: 'Je ne ___ parle pas.', ans: 'lui', opts: ['leur', 'le'], en: "I don't speak to her.", uses: ['u26.nelui'], tags: ['neg-ne-pas'] },
        { fr: 'Je lui ___ le cadeau.', ans: 'donne', opts: ['donne pas', 'donner'], en: 'I give her the present.', uses: ['u26.donne'] },
        { fr: 'Elle ___ montre la photo.', ans: 'leur', opts: ['lui', 'les'], en: 'She shows them the photo.', uses: ['u26.montre2'] },
        { fr: 'Un ___ de Léa.', ans: 'ami', opts: ['amie', 'cadeau'], en: "One of Léa's friends (a man).", uses: ['u26.ami2'] }
      ],
      chooses: [
        { en: 'I speak to them.', ans: 'Je leur parle.', opts: ['Je lui parle, à mes amis.', 'Je les parle.'], uses: ['u26.leurparle'], tags: ['pron-coi'] },
        { en: 'I give her the present.', ans: 'Je lui donne le cadeau.', opts: ['Je la donne le cadeau.', 'Je donne lui le cadeau.'], uses: ['u26.donne'], tags: ['pron-coi'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu parles à Léa ?' }], ans: 'Oui, je lui parle.', opts: ['Oui, je la parle.', 'Oui, je leur parle, à Léa seule.'], uses: ['u26.luiparle'] },
        { ctx: [{ s: 'Marc', fr: 'Et à tes parents ?' }], ans: 'Je leur écris.', opts: ['Je lui écris, à eux.', 'Je les écris.'], uses: ['u26.leurecris'] }
      ],
      sorts: [{
        q: 'lui ou leur ?', buckets: ['une personne', 'plusieurs'], tags: ['pron-coi'],
        cards: [{ t: 'à Léa', b: 0 }, { t: 'à Marc', b: 0 }, { t: 'à un ami', b: 0 }, { t: 'à mes parents', b: 1 }, { t: 'à mes amis', b: 1 }, { t: 'à eux', b: 1 }],
        uses: ['u26.luiparle', 'u26.leurparle', 'u26.ami2']
      }],
      speak: ['Je lui parle.', 'Je leur parle.']
    },
    { id: 'u26.d1', kind: 'drill', title: 'Sprint le', domain: 'a2le' },
    {
      id: 'u26.l3', kind: 'lesson', title: 'J’y vais', topic: 'y for a place',
      items: ['u26.yvais', 'u26.ypense', 'u26.nyvais', 'u26.yhabite', 'u26.paris2', 'u26.reste2', 'u26.retour', 'u26.pense'],
      sentences: [
        { fr: "J'y vais.", en: "I'm going there.", uses: ['u26.yvais'], distract: ['en', 'lui'] },
        { fr: "J'y pense.", en: "I'm thinking about it.", uses: ['u26.ypense'], distract: ['en', 'le'] },
        { fr: "Je n'y vais pas.", en: "I'm not going there.", uses: ['u26.nyvais'], distract: ['n’en', 'pas y'] },
        { fr: 'Il y habite.', en: 'He lives there.', uses: ['u26.yhabite'], distract: ['en', 'lui'] }
      ],
      gaps: [
        { fr: "J'___ vais. (à Paris)", ans: 'y', opts: ['en', 'lui'], en: "I'm going there.", uses: ['u26.yvais'], tags: ['pron-yen'] },
        { fr: "J'___ pense.", ans: 'y', opts: ['en', 'le'], en: "I'm thinking about it.", uses: ['u26.ypense'], tags: ['pron-yen'] },
        { fr: "Je n'___ vais pas.", ans: 'y', opts: ['en', 'le'], en: "I'm not going there.", uses: ['u26.nyvais'], tags: ['neg-ne-pas'] },
        { fr: 'Il ___ habite.', ans: 'y', opts: ['en', 'lui'], en: 'He lives there.', uses: ['u26.yhabite'] },
        { fr: 'Tu ___ restes ?', ans: 'y', opts: ['en', 'la'], en: 'Are you staying there?', uses: ['u26.reste2'] },
        { fr: 'On ___ retourne demain.', ans: 'y', opts: ['en', 'leur'], en: "We'll go back there tomorrow.", uses: ['u26.retour'] },
        { fr: 'Je pense ___ Paris.', ans: 'à', opts: ['de', 'en'], en: 'I think about Paris.', uses: ['u26.pense', 'u26.paris2'] },
        { fr: 'Il habite ___ Paris.', ans: 'à', opts: ['en', 'dans'], en: 'He lives in Paris.', uses: ['u26.paris2'] }
      ],
      chooses: [
        { en: "I'm going there.", ans: "J'y vais.", opts: ["J'en vais.", 'Je vais y.'], uses: ['u26.yvais'], tags: ['pron-yen'] },
        { en: "I'm not going there.", ans: "Je n'y vais pas.", opts: ["Je n'en vais pas.", 'Je ne vais y pas.'], uses: ['u26.nyvais'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu vas à Paris ?' }], ans: "Oui, j'y vais.", opts: ['Oui, j’en vais.', 'Oui, je lui vais.'], uses: ['u26.yvais', 'u26.paris2'] },
        { ctx: [{ s: 'Marc', fr: 'Tu restes là-bas ?' }], ans: 'Oui, j’y reste. J’y pense souvent.', opts: ['Oui, j’en reste.', 'Non, je la reste.'], uses: ['u26.reste2', 'u26.ypense'] }
      ],
      sorts: [{
        q: 'y ou en ?', buckets: ['y (à + lieu)', 'en (de + chose)'], tags: ['pron-yen'],
        cards: [{ t: 'à Paris', b: 0 }, { t: 'au parc', b: 0 }, { t: 'à Lyon', b: 0 }, { t: 'du pain', b: 1 }, { t: 'de l’eau', b: 1 }, { t: 'des fleurs', b: 1 }],
        uses: ['u26.yvais', 'u26.paris2', 'u26.pense']
      }],
      speak: ["J'y vais.", "J'y pense."]
    },
    {
      id: 'u26.l4', kind: 'lesson', title: 'J’en veux', topic: 'en for some or a number',
      items: ['u26.enveux', 'u26.enprends', 'u26.nenveux', 'u26.enas', 'u26.yen', 'u26.enparle', 'u26.pain2', 'u26.deux2'],
      sentences: [
        { fr: "J'en veux.", en: 'I want some.', uses: ['u26.enveux'], distract: ['y', 'le'] },
        { fr: "J'en prends deux.", en: 'I take two of them.', uses: ['u26.enprends', 'u26.deux2'], distract: ['y', 'les'] },
        { fr: "Je n'en veux pas.", en: "I don't want any.", uses: ['u26.nenveux'], distract: ['n’y', 'pas en'] },
        { fr: 'Il y en a trois.', en: 'There are three of them.', uses: ['u26.yen'], distract: ['y a', 'en y'] }
      ],
      gaps: [
        { fr: "J'___ veux. (du pain)", ans: 'en', opts: ['y', 'le'], en: 'I want some.', uses: ['u26.enveux'], tags: ['pron-yen'] },
        { fr: "J'___ prends deux.", ans: 'en', opts: ['y', 'les'], en: 'I take two of them.', uses: ['u26.enprends'], tags: ['pron-yen'] },
        { fr: "Je n'___ veux pas.", ans: 'en', opts: ['y', 'le'], en: "I don't want any.", uses: ['u26.nenveux'], tags: ['neg-ne-pas'] },
        { fr: 'Tu ___ as ?', ans: 'en', opts: ['y', 'le'], en: 'Do you have any?', uses: ['u26.enas'] },
        { fr: 'Il y ___ a trois.', ans: 'en', opts: ['y', 'les'], en: 'There are three of them.', uses: ['u26.yen'], tags: ['il-y-a'] },
        { fr: 'On ___ parle.', ans: 'en', opts: ['y', 'lui'], en: "We're talking about it.", uses: ['u26.enparle'] },
        { fr: 'Je veux ___ pain.', ans: 'du', opts: ['de la', 'le'], en: 'I want some bread.', uses: ['u26.pain2'], tags: ['partitive'] },
        { fr: "J'en prends ___.", ans: 'deux', opts: ['deux s', 'trois'], en: 'I take two of them.', uses: ['u26.deux2'] }
      ],
      chooses: [
        { en: 'I want some.', ans: "J'en veux.", opts: ["J'y veux.", 'Je veux en.'], uses: ['u26.enveux'], tags: ['pron-yen'] },
        { en: "I don't want any.", ans: "Je n'en veux pas.", opts: ["Je n'y veux pas.", 'Je ne veux en pas.'], uses: ['u26.nenveux'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu veux du pain ?' }], ans: "Oui, j'en veux.", opts: ['Oui, j’y veux.', 'Oui, je le veux, du pain.'], uses: ['u26.enveux', 'u26.pain2'] },
        { ctx: [{ s: 'Marc', fr: 'Combien ?' }], ans: "J'en prends deux.", opts: ['J’y prends deux.', 'Je les prends deux.'], uses: ['u26.enprends'] }
      ],
      sorts: [{
        q: 'y ou en ?', buckets: ['en', 'y'], tags: ['pron-yen'],
        cards: [{ t: 'du pain', b: 0 }, { t: 'de l’eau', b: 0 }, { t: 'deux fleurs', b: 0 }, { t: 'à Paris', b: 1 }, { t: 'au marché', b: 1 }, { t: 'penser à', b: 1 }],
        uses: ['u26.enveux', 'u26.pain2', 'u26.deux2', 'u26.yvais', 'u26.pense']
      }],
      speak: ["J'en veux.", "J'en prends deux."]
    },
    {
      id: 'u26.l5', kind: 'lesson', title: 'Où', topic: 'Where the pronoun goes',
      items: ['u26.lai', 'u26.luiAi', 'u26.yetes', 'u26.enai', 'u26.prendsle2', 'u26.neleprends', 'u26.donnezlui', 'u26.nelui2'],
      sentences: [
        { fr: "Je l'ai pris.", en: 'I took it.', uses: ['u26.lai'], distract: ['ai le pris', 'lui'] },
        { fr: 'Je lui ai parlé.', en: 'I spoke to her.', uses: ['u26.luiAi'], distract: ['ai lui', 'le'] },
        { fr: 'Prends-le.', en: 'Take it.', uses: ['u26.prendsle2'], distract: ['le prends', 'prends la'] },
        { fr: 'Ne le prends pas.', en: "Don't take it.", uses: ['u26.neleprends'], distract: ['prends-le pas', 'ne prends le'] }
      ],
      gaps: [
        { fr: "Je ___ ai pris.", ans: "l'", opts: ['lui', 'y'], en: 'I took it.', uses: ['u26.lai'], tags: ['pron-place'] },
        { fr: 'Je ___ ai parlé.', ans: 'lui', opts: ['le', 'y'], en: 'I spoke to her.', uses: ['u26.luiAi'], tags: ['pron-place'] },
        { fr: "J'___ suis allé.", ans: 'y', opts: ['en', 'le'], en: 'I went there.', uses: ['u26.yetes'], tags: ['passe-etre'] },
        { fr: "J'___ ai pris.", ans: 'en', opts: ['y', 'le'], en: 'I took some.', uses: ['u26.enai'], tags: ['pron-yen'] },
        { fr: 'Prends-___.', ans: 'le', opts: ['la', 'lui'], en: 'Take it. (masculine)', uses: ['u26.prendsle2'], tags: ['imperatif'] },
        { fr: 'Ne ___ prends pas.', ans: 'le', opts: ['lui', 'en'], en: "Don't take it.", uses: ['u26.neleprends'], tags: ['neg-ne-pas'] },
        { fr: 'Donnez-___ le cadeau.', ans: 'lui', opts: ['le', 'leur'], en: 'Give her the present.', uses: ['u26.donnezlui'], tags: ['imperatif'] },
        { fr: 'Ne ___ parle pas.', ans: 'lui', opts: ['le', 'y'], en: "Don't speak to her.", uses: ['u26.nelui2'], tags: ['imperatif'] }
      ],
      chooses: [
        { en: 'I took it.', ans: "Je l'ai pris.", opts: ["J'ai le pris.", 'Je lui ai pris le cadeau, sans lui.'], uses: ['u26.lai'], tags: ['pron-place'] },
        { en: "Don't take it.", ans: 'Ne le prends pas.', opts: ['Ne prends-le pas.', 'Prends-le pas.'], uses: ['u26.neleprends'], tags: ['imperatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as pris le cadeau ?' }], ans: "Oui, je l'ai pris.", opts: ['Oui, j’ai le pris.', 'Oui, je lui ai pris.'], uses: ['u26.lai'] },
        { ctx: [{ s: 'Marc', fr: 'Prends-le !' }], ans: 'Non, ne le prends pas.', opts: ['Non, ne prends-le pas.', 'Oui, je le prends hier.'], uses: ['u26.prendsle2', 'u26.neleprends'] }
      ],
      sorts: [{
        q: 'Avant ou après le verbe ?', buckets: ['avant', 'après (ordre +)'], tags: ['pron-place'],
        cards: [{ t: "je l'ai pris", b: 0 }, { t: 'je lui ai parlé', b: 0 }, { t: "je n'y vais pas", b: 0 }, { t: 'prends-le', b: 1 }, { t: 'donnez-lui', b: 1 }, { t: 'ne le prends pas', b: 0 }],
        uses: ['u26.lai', 'u26.luiAi', 'u26.nyvais', 'u26.prendsle2', 'u26.donnezlui', 'u26.neleprends']
      }],
      speak: ["Je l'ai pris.", 'Prends-le.']
    },
    {
      id: 'u26.l6', kind: 'story', title: 'Cadeau', topic: 'A present for Léa',
      items: ['u26.pourlea', 'u26.jelui', 'u26.merci7', 'u26.ouvert2', 'u26.content', 'u26.beau2'],
      sentences: [
        { fr: 'Le cadeau est pour Léa.', en: 'The present is for Léa.', uses: ['u26.pourlea'], distract: ['fleur', 'lui'] },
        { fr: 'Je le lui donne.', en: 'I give it to her.', uses: ['u26.jelui'], distract: ['lui le', 'la lui'] },
        { fr: "Elle l'a ouvert.", en: 'She opened it.', uses: ['u26.ouvert2'], distract: ['a le', 'lui'] },
        { fr: 'Léa est contente.', en: 'Léa is glad.', uses: ['u26.content'], distract: ['content', 'contents'] }
      ],
      gaps: [
        { fr: 'Le cadeau est ___ Léa.', ans: 'pour', opts: ['à', 'de'], en: 'The present is for Léa.', uses: ['u26.pourlea'] },
        { fr: 'Je ___ lui donne.', ans: 'le', opts: ['la', 'leur'], en: 'I give it to her.', uses: ['u26.jelui'], tags: ['pron-cod'] },
        { fr: 'Elle le ___.', ans: 'remercie', opts: ['remercies', 'remercier'], en: 'She thanks him.', uses: ['u26.merci7'] },
        { fr: "Elle ___ a ouvert.", ans: "l'", opts: ['lui', 'y'], en: 'She opened it.', uses: ['u26.ouvert2'], tags: ['pron-place'] },
        { fr: 'Léa est ___.', ans: 'contente', opts: ['content', 'contents'], en: 'Léa is glad.', uses: ['u26.content'], tags: ['gender-agreement'] },
        { fr: "C'est un ___ cadeau.", ans: 'beau', opts: ['belle', 'beaux'], en: "It's a lovely present.", uses: ['u26.beau2'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Le cadeau ?' }], ans: 'Je le lui donne.', opts: ['Je lui le donne.', 'Je donne le lui.'], uses: ['u26.jelui'] },
        { ctx: [{ s: 'Léa', fr: 'Merci !' }], ans: 'Elle est contente. Elle l’a ouvert.', opts: ['Elle est content.', 'Elle a lui ouvert.'], uses: ['u26.content', 'u26.ouvert2'] }
      ],
      story: {
        title: 'Le cadeau de Léa',
        lines: [
          { s: 'Ali', fr: 'Le cadeau est pour Léa.', en: 'The present is for Léa.' },
          { s: 'Sara', fr: 'Tu le lui donnes ?', en: 'Are you giving it to her?' },
          { s: 'Ali', fr: 'Oui, je le lui donne.', en: 'Yes, I give it to her.' },
          { s: 'Léa', fr: "Merci ! Je l'ouvre.", en: 'Thank you! I open it.' },
          { s: 'Sara', fr: "Elle l'a ouvert. Elle est contente.", en: 'She opened it. She is glad.' },
          { s: 'Ali', fr: "C'est un beau cadeau.", en: "It's a lovely present." }
        ],
        qs: [
          { q: 'Le cadeau est pour qui ?', ans: 'Pour Léa.', opts: ['Pour Sara.', 'Pour Ali.'], lines: [0] },
          { q: 'Ali le lui donne ?', ans: 'Oui.', opts: ['Non.', 'Il le leur donne.'], lines: [2] },
          { q: 'Léa est contente ?', ans: 'Oui.', opts: ['Non.', 'Elle est malade.'], lines: [4] }
        ]
      },
      speak: ['Je le lui donne.', "C'est un beau cadeau."]
    },
    { id: 'u26.d2', kind: 'drill', title: 'Sprint y', domain: 'a2y' },
    { id: 'u26.cp', kind: 'checkpoint', title: 'Boss mots' }
  ]
};

/* ============ UNIT 27 — Logement et travail ============ */
const U27 = 'u27';

I(U27, 'u27.annonce', "l'annonce", 'the advertisement', N('f', { pic: '📰', tags: ['gender-agreement', 'elision'], introducedIn: 'u27.l1' }));
I(U27, 'u27.loyer', 'le loyer', 'the rent', N('m', { pic: '💶', tags: ['gender-agreement', 'num-phone-price'], introducedIn: 'u27.l1' }));
I(U27, 'u27.charges', 'les charges', 'the utility bills', N('f', { pl: true, tags: ['gender-agreement'], introducedIn: 'u27.l1' }));
I(U27, 'u27.meuble', 'meublé', 'furnished', { kind: 'word', tags: ['gender-agreement'], why: 'meublé / meublée agrees with the flat.', introducedIn: 'u27.l1' });
I(U27, 'u27.coloc', 'la colocation', 'the shared flat', N('f', { pic: '🏠', tags: ['gender-agreement'], introducedIn: 'u27.l1' }));
I(U27, 'u27.studio', 'le studio', 'the studio flat', N('m', { pic: '🛋️', tags: ['gender-agreement'], introducedIn: 'u27.l1' }));
I(U27, 'u27.balcon2', 'le balcon', 'the balcony', N('m', { pic: '🪴', tags: ['gender-agreement'], introducedIn: 'u27.l1' }));
I(U27, 'u27.quartier2', 'un quartier calme', 'a quiet neighbourhood', N('m', { tags: ['gender-agreement'], introducedIn: 'u27.l1' }));

I(U27, 'u27.plusgrand', "C'est le plus grand.", "It's the biggest.", { tags: ['superlatif'], why: 'le plus / le moins + adjective. The article and the adjective agree.', introducedIn: 'u27.l2' });
I(U27, 'u27.plusgrande', "C'est la plus grande.", "It's the biggest. (feminine)", { tags: ['superlatif', 'gender-agreement'], introducedIn: 'u27.l2' });
I(U27, 'u27.moinscher', "C'est le moins cher.", "It's the least expensive.", { tags: ['superlatif'], introducedIn: 'u27.l2' });
I(U27, 'u27.moinschere', "C'est la moins chère.", "It's the least expensive. (feminine)", { tags: ['superlatif', 'gender-agreement'], introducedIn: 'u27.l2' });
I(U27, 'u27.mieux2', "C'est le mieux.", "It's the best. (adverb)", { tags: ['superlatif'], why: 'mieux is the adverb. meilleur is the adjective: le meilleur café.', introducedIn: 'u27.l2' });
I(U27, 'u27.meilleur2', "C'est le meilleur studio.", "It's the best studio.", { tags: ['superlatif'], introducedIn: 'u27.l2' });
I(U27, 'u27.pire2', "C'est le pire loyer.", "It's the worst rent.", { tags: ['superlatif'], introducedIn: 'u27.l2' });
I(U27, 'u27.quartiercalme', 'le quartier le plus calme', 'the quietest neighbourhood', { tags: ['superlatif'], introducedIn: 'u27.l2' });

I(U27, 'u27.depuis3', 'Je travaille ici depuis deux ans.', "I've been working here for two years.", { tags: ['depuis'], why: 'depuis + a length, with the present, means it is still true.', introducedIn: 'u27.l3' });
I(U27, 'u27.pendant3', "J'ai travaillé ici pendant deux ans.", 'I worked here for two years. (finished)', { tags: ['depuis', 'passe-avoir'], why: 'pendant + passé composé: the period is finished.', introducedIn: 'u27.l3' });
I(U27, 'u27.ilya', "J'ai commencé il y a deux ans.", 'I started two years ago.', { tags: ['depuis', 'passe-avoir'], why: 'il y a + a length: a point in the past, ago.', introducedIn: 'u27.l3' });
I(U27, 'u27.depuisquand', 'Depuis quand travaillez-vous ici ?', 'How long have you been working here?', { tags: ['depuis', 'tu-vous'], introducedIn: 'u27.l3' });
I(U27, 'u27.deuxans', 'deux ans', 'two years', { kind: 'word', tags: ['depuis'], introducedIn: 'u27.l3' });
I(U27, 'u27.mois2', 'depuis six mois', 'for six months', { kind: 'word', tags: ['depuis'], introducedIn: 'u27.l3' });
I(U27, 'u27.habite3', "J'habite ici depuis septembre.", "I've lived here since September.", { tags: ['depuis'], introducedIn: 'u27.l3' });
I(U27, 'u27.fini2', "J'ai fini pendant l'été.", 'I finished during the summer.', { tags: ['depuis', 'passe-avoir'], introducedIn: 'u27.l3' });

I(U27, 'u27.cherche', 'Je cherche un travail.', "I'm looking for a job.", { tags: ['work-prep'], introducedIn: 'u27.l4' });
I(U27, 'u27.cv', 'le CV', 'the CV', N('m', { pic: '📄', tags: ['gender-agreement'], introducedIn: 'u27.l4' }));
I(U27, 'u27.experience', "l'expérience", 'the experience', N('f', { tags: ['gender-agreement', 'elision'], introducedIn: 'u27.l4' }));
I(U27, 'u27.salaire', 'le salaire', 'the salary', N('m', { pic: '💶', tags: ['gender-agreement', 'num-phone-price'], introducedIn: 'u27.l4' }));
I(U27, 'u27.poste2', 'le poste', 'the position', N('m', { tags: ['gender-agreement'], introducedIn: 'u27.l4' }));
I(U27, 'u27.candidat', 'Je suis candidat.', "I'm applying. (man)", { tags: ['gender-agreement'], why: 'candidate: candidat / candidate.', introducedIn: 'u27.l4' });
I(U27, 'u27.candidate', 'Elle est candidate.', "She's applying.", { tags: ['gender-agreement'], introducedIn: 'u27.l4' });
I(U27, 'u27.envoyer', "J'envoie mon CV.", 'I send my CV.', { tags: ['poss-gender'], introducedIn: 'u27.l4' });

I(U27, 'u27.entretien', "l'entretien", 'the interview', N('m', { pic: '🗣️', tags: ['gender-agreement', 'elision'], introducedIn: 'u27.l5' }));
I(U27, 'u27.disponible', 'Je suis disponible.', "I'm available.", { tags: ['gender-agreement'], introducedIn: 'u27.l5' });
I(U27, 'u27.qualites', 'mes qualités', 'my strengths', { tags: ['poss-gender'], introducedIn: 'u27.l5' });
I(U27, 'u27.equipe', "l'équipe", 'the team', N('f', { pic: '👥', tags: ['gender-agreement', 'elision'], introducedIn: 'u27.l5' }));
I(U27, 'u27.horaire', "l'horaire", 'the schedule', N('m', { tags: ['gender-agreement', 'time-telling'], introducedIn: 'u27.l5' }));
I(U27, 'u27.question2', 'Vous avez des questions ?', 'Do you have any questions?', { tags: ['tu-vous', 'question-forms'], introducedIn: 'u27.l5' });
I(U27, 'u27.reponse2', 'Je peux commencer lundi.', 'I can start on Monday.', { tags: ['verb-forms'], introducedIn: 'u27.l5' });
I(U27, 'u27.merci8', "Merci de m'avoir reçu.", 'Thank you for seeing me.', { tags: ['passe-avoir', 'tu-vous'], introducedIn: 'u27.l5' });

I(U27, 'u27.appart', "l'appartement", 'the flat', N('m', { pic: '🏢', tags: ['gender-agreement', 'elision'], introducedIn: 'u27.l6' }));
I(U27, 'u27.nouveau', 'un nouvel appartement', 'a new flat', N('m', { tags: ['gender-agreement'], why: 'nouveau becomes nouvel before a vowel.', introducedIn: 'u27.l6' }));
I(U27, 'u27.lumineux', "C'est lumineux.", "It's bright.", { tags: ['gender-agreement'], introducedIn: 'u27.l6' });
I(U27, 'u27.visite', 'On visite demain.', "We're viewing it tomorrow.", { tags: ['futur-proche'], introducedIn: 'u27.l6' });
I(U27, 'u27.signe', 'Je signe le bail.', 'I sign the lease.', { tags: ['gender-agreement'], introducedIn: 'u27.l6' });
I(U27, 'u27.bail', 'le bail', 'the lease', N('m', { pic: '📝', tags: ['gender-agreement'], introducedIn: 'u27.l6' }));

const unit27 = {
  id: 'u27', title: 'Logement et travail', emoji: '🏢', topic: 'Ads, the superlative, depuis, a job interview',
  can: 'Je peux décrire un logement, dire depuis quand, et passer un entretien.',
  classRef: 'A2 · plan §15',
  guide: {
    notes: [
      'An ad: le loyer, les charges, meublé, la colocation, le studio, le balcon.',
      'Superlative: le plus grand, la plus grande, le moins cher, la moins chère. Adverb: le mieux. Adjective: le meilleur.',
      'depuis + present = still true. pendant + passé composé = a finished period. il y a = ago.',
      'A job: le CV, l’expérience, le salaire, l’entretien. Je suis disponible. Je peux commencer lundi.'
    ],
    edito: 'Édito A2 — logement et travail (chapter reference only).'
  },
  nodes: [
    {
      id: 'u27.l1', kind: 'lesson', title: 'Annonce', topic: 'A housing ad',
      items: ['u27.annonce', 'u27.loyer', 'u27.charges', 'u27.meuble', 'u27.coloc', 'u27.studio', 'u27.balcon2', 'u27.quartier2'],
      sentences: [
        { fr: "Je lis l'annonce.", en: 'I read the ad.', uses: ['u27.annonce'], distract: ['loyer', 'studio'] },
        { fr: 'Le loyer est de 800 euros.', en: 'The rent is 800 euros.', uses: ['u27.loyer'], distract: ['charges', 'salaire'] },
        { fr: 'Le studio est meublé.', en: 'The studio is furnished.', uses: ['u27.studio', 'u27.meuble'], distract: ['meublée', 'vide'] },
        { fr: 'Il y a un balcon.', en: 'There is a balcony.', uses: ['u27.balcon2'], distract: ['jardin', 'quai'] }
      ],
      gaps: [
        { fr: "Je lis l'___.", ans: 'annonce', opts: ['loyer', 'studio'], en: 'I read the ad.', uses: ['u27.annonce'], tags: ['elision'] },
        { fr: 'Le ___ est de 800 euros.', ans: 'loyer', opts: ['charges', 'salaire'], en: 'The rent is 800 euros.', uses: ['u27.loyer'], tags: ['num-phone-price'] },
        { fr: 'Les ___ sont en plus.', ans: 'charges', opts: ['loyers', 'balcons'], en: 'The bills are extra.', uses: ['u27.charges'] },
        { fr: 'Le studio est ___.', ans: 'meublé', opts: ['meublée', 'vide'], en: 'The studio is furnished.', uses: ['u27.meuble'], tags: ['gender-agreement'] },
        { fr: 'Une ___ avec deux amis.', ans: 'colocation', opts: ['annonce', 'équipe'], en: 'A shared flat with two friends.', uses: ['u27.coloc'] },
        { fr: 'Le ___ est petit.', ans: 'studio', opts: ['loyer', 'bail'], en: 'The studio is small.', uses: ['u27.studio'] },
        { fr: 'Il y a un ___.', ans: 'balcon', opts: ['loyer', 'CV'], en: 'There is a balcony.', uses: ['u27.balcon2'], tags: ['il-y-a'] },
        { fr: 'Un quartier ___.', ans: 'calme', opts: ['calmes', 'cher'], en: 'A quiet neighbourhood.', uses: ['u27.quartier2'] }
      ],
      chooses: [
        { en: 'The studio is furnished.', ans: 'Le studio est meublé.', opts: ['Le studio est meublée.', 'La studio est meublé.'], uses: ['u27.studio', 'u27.meuble'], tags: ['gender-agreement'] },
        { en: 'The rent is 800 euros.', ans: 'Le loyer est de 800 euros.', opts: ['La loyer est de 800 euros.', 'Le loyer est 800 heures.'], uses: ['u27.loyer'], tags: ['num-phone-price'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu as lu l’annonce ?' }], ans: 'Oui. Le studio est meublé. Il y a un balcon.', opts: ['Oui, le loyer est une fleur.', 'Non, je suis le bail.'], uses: ['u27.annonce', 'u27.studio', 'u27.balcon2'] },
        { ctx: [{ s: 'Marc', fr: 'C’est cher ?' }], ans: 'Le loyer est de 800 euros. Les charges sont en plus.', opts: ['Le salaire est le balcon.', 'C’est la moins chère école.'], uses: ['u27.loyer', 'u27.charges'] }
      ],
      sorts: [{
        q: 'Argent ou lieu ?', buckets: ['argent', 'lieu'], tags: ['gender-agreement'],
        cards: [{ t: 'le loyer', b: 0 }, { t: 'les charges', b: 0 }, { t: 'le studio', b: 1 }, { t: 'le balcon', b: 1 }, { t: 'la colocation', b: 1 }, { t: "l'annonce", b: 0 }],
        uses: ['u27.loyer', 'u27.charges', 'u27.studio', 'u27.balcon2', 'u27.coloc', 'u27.annonce']
      }],
      speak: ["Je lis l'annonce.", 'Le studio est meublé.']
    },
    {
      id: 'u27.l2', kind: 'lesson', title: 'Le plus', topic: 'The superlative',
      items: ['u27.plusgrand', 'u27.plusgrande', 'u27.moinscher', 'u27.moinschere', 'u27.mieux2', 'u27.meilleur2', 'u27.pire2', 'u27.quartiercalme'],
      sentences: [
        { fr: "C'est le plus grand.", en: "It's the biggest.", uses: ['u27.plusgrand'], distract: ['plus grand que', 'la'] },
        { fr: "C'est la plus grande.", en: "It's the biggest. (feminine)", uses: ['u27.plusgrande'], distract: ['le', 'grand'] },
        { fr: "C'est le moins cher.", en: "It's the least expensive.", uses: ['u27.moinscher'], distract: ['la', 'chère'] },
        { fr: "C'est le meilleur studio.", en: "It's the best studio.", uses: ['u27.meilleur2'], distract: ['mieux', 'pire'] }
      ],
      gaps: [
        { fr: "C'est ___ plus grand.", ans: 'le', opts: ['la', 'les'], en: "It's the biggest. (masculine)", uses: ['u27.plusgrand'], tags: ['superlatif'] },
        { fr: "C'est la plus ___.", ans: 'grande', opts: ['grand', 'grands'], en: "It's the biggest. (feminine)", uses: ['u27.plusgrande'], tags: ['gender-agreement'] },
        { fr: "C'est le ___ cher.", ans: 'moins', opts: ['plus', 'mieux'], en: "It's the least expensive.", uses: ['u27.moinscher'], tags: ['superlatif'] },
        { fr: "C'est la moins ___.", ans: 'chère', opts: ['cher', 'chers'], en: "It's the least expensive. (feminine)", uses: ['u27.moinschere'], tags: ['gender-agreement'] },
        { fr: "C'est le ___.", ans: 'mieux', opts: ['meilleur', 'pire'], en: "It's the best. (how, not a noun)", uses: ['u27.mieux2'], tags: ['superlatif'] },
        { fr: "C'est le ___ studio.", ans: 'meilleur', opts: ['mieux', 'pire'], en: "It's the best studio.", uses: ['u27.meilleur2'], tags: ['superlatif'] },
        { fr: "C'est le ___ loyer.", ans: 'pire', opts: ['mieux', 'meilleur'], en: "It's the worst rent.", uses: ['u27.pire2'] },
        { fr: 'Le quartier le plus ___.', ans: 'calme', opts: ['calmes', 'cher'], en: 'The quietest neighbourhood.', uses: ['u27.quartiercalme'] }
      ],
      chooses: [
        { en: "It's the least expensive. (feminine)", ans: "C'est la moins chère.", opts: ["C'est la moins cher.", "C'est le moins chère."], uses: ['u27.moinschere'], tags: ['superlatif', 'gender-agreement'] },
        { en: "It's the best studio.", ans: "C'est le meilleur studio.", opts: ["C'est le mieux studio.", "C'est le plus meilleur studio."], uses: ['u27.meilleur2'], tags: ['superlatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Quel studio ?' }], ans: "Le moins cher. C'est le meilleur.", opts: ['Le plus meilleur.', 'La moins cher.'], uses: ['u27.moinscher', 'u27.meilleur2'] },
        { ctx: [{ s: 'Marc', fr: 'La colocation ?' }], ans: "C'est la plus grande.", opts: ["C'est le plus grande.", "C'est la plus grand."], uses: ['u27.plusgrande'] }
      ],
      sorts: [{
        q: 'Adjectif ou adverbe ?', buckets: ['meilleur (nom)', 'mieux (verbe)'], tags: ['superlatif'],
        cards: [{ t: 'le meilleur studio', b: 0 }, { t: 'le meilleur café', b: 0 }, { t: 'le pire loyer', b: 0 }, { t: 'le mieux', b: 1 }, { t: 'il parle le mieux', b: 1 }, { t: 'c’est le mieux', b: 1 }],
        uses: ['u27.meilleur2', 'u27.pire2', 'u27.mieux2']
      }],
      speak: ["C'est le plus grand.", "C'est la moins chère."]
    },
    { id: 'u27.d1', kind: 'drill', title: 'Sprint plus', domain: 'a2plus' },
    {
      id: 'u27.l3', kind: 'lesson', title: 'Depuis', topic: 'depuis, pendant, il y a',
      items: ['u27.depuis3', 'u27.pendant3', 'u27.ilya', 'u27.depuisquand', 'u27.deuxans', 'u27.mois2', 'u27.habite3', 'u27.fini2'],
      sentences: [
        { fr: 'Je travaille ici depuis deux ans.', en: "I've been working here for two years.", uses: ['u27.depuis3', 'u27.deuxans'], distract: ['pendant', 'il y a'] },
        { fr: "J'ai travaillé ici pendant deux ans.", en: 'I worked here for two years.', uses: ['u27.pendant3'], distract: ['depuis', 'il y a'] },
        { fr: "J'ai commencé il y a deux ans.", en: 'I started two years ago.', uses: ['u27.ilya'], distract: ['depuis', 'pendant'] },
        { fr: "J'habite ici depuis septembre.", en: "I've lived here since September.", uses: ['u27.habite3'], distract: ['pendant', 'il y a'] }
      ],
      gaps: [
        { fr: 'Je travaille ici ___ deux ans.', ans: 'depuis', opts: ['pendant', 'il y a'], en: "I've been working here for two years.", uses: ['u27.depuis3'], tags: ['depuis'], why: 'Still true: present + depuis.' },
        { fr: "J'ai travaillé ici ___ deux ans.", ans: 'pendant', opts: ['depuis', 'il y a'], en: 'I worked here for two years.', uses: ['u27.pendant3'], tags: ['passe-avoir'] },
        { fr: "J'ai commencé ___ deux ans.", ans: 'il y a', opts: ['depuis', 'pendant'], en: 'I started two years ago.', uses: ['u27.ilya'], tags: ['depuis'] },
        { fr: 'Depuis ___ travaillez-vous ici ?', ans: 'quand', opts: ['où', 'qui'], en: 'How long have you been working here?', uses: ['u27.depuisquand'], tags: ['tu-vous'] },
        { fr: 'Depuis deux ___.', ans: 'ans', opts: ['années', 'an'], en: 'For two years.', uses: ['u27.deuxans'] },
        { fr: 'Depuis six ___.', ans: 'mois', opts: ['mois s', 'ans'], en: 'For six months.', uses: ['u27.mois2'] },
        { fr: "J'habite ici ___ septembre.", ans: 'depuis', opts: ['pendant', 'il y a'], en: "I've lived here since September.", uses: ['u27.habite3'], tags: ['depuis'] },
        { fr: "J'ai fini ___ l'été.", ans: 'pendant', opts: ['depuis', 'il y a'], en: 'I finished during the summer.', uses: ['u27.fini2'], tags: ['passe-avoir'] }
      ],
      chooses: [
        { en: "I've been working here for two years.", ans: 'Je travaille ici depuis deux ans.', opts: ["J'ai travaillé ici depuis deux ans, et c'est fini.", 'Je travaille ici il y a deux ans.'], uses: ['u27.depuis3'], tags: ['depuis'] },
        { en: 'I started two years ago.', ans: "J'ai commencé il y a deux ans.", opts: ["J'ai commencé depuis deux ans.", 'Je commence il y a deux ans.'], uses: ['u27.ilya'], tags: ['depuis'] }
      ],
      replies: [
        { ctx: [{ s: 'Directeur', fr: 'Depuis quand travaillez-vous ici ?' }], ans: 'Depuis deux ans.', opts: ['Pendant deux ans, je travaille encore.', 'Il y a deux ans, et je travaille encore, sans depuis.'], uses: ['u27.depuisquand', 'u27.depuis3'] },
        { ctx: [{ s: 'Sara', fr: 'Tu habites ici depuis longtemps ?' }], ans: "J'habite ici depuis septembre.", opts: ["J'ai habité ici pendant septembre, c'est fini.", 'Il y a septembre.'], uses: ['u27.habite3'] }
      ],
      sorts: [{
        q: 'Encore vrai, fini, ou il y a ?', buckets: ['depuis', 'pendant', 'il y a'], tags: ['depuis'],
        cards: [{ t: 'je travaille… deux ans', b: 0 }, { t: 'j’habite… septembre', b: 0 }, { t: 'j’ai travaillé… deux ans', b: 1 }, { t: 'j’ai fini… l’été', b: 1 }, { t: 'j’ai commencé… deux ans', b: 2 }, { t: 'il y a six mois', b: 2 }],
        uses: ['u27.depuis3', 'u27.habite3', 'u27.pendant3', 'u27.fini2', 'u27.ilya', 'u27.mois2']
      }],
      speak: ['Je travaille ici depuis deux ans.', "J'ai commencé il y a deux ans."]
    },
    {
      id: 'u27.l4', kind: 'lesson', title: 'Emploi', topic: 'Looking for work',
      items: ['u27.cherche', 'u27.cv', 'u27.experience', 'u27.salaire', 'u27.poste2', 'u27.candidat', 'u27.candidate', 'u27.envoyer'],
      sentences: [
        { fr: 'Je cherche un travail.', en: "I'm looking for a job.", uses: ['u27.cherche'], distract: ['poste', 'loyer'] },
        { fr: "J'envoie mon CV.", en: 'I send my CV.', uses: ['u27.envoyer', 'u27.cv'], distract: ['expérience', 'salaire'] },
        { fr: "J'ai de l'expérience.", en: 'I have some experience.', uses: ['u27.experience'], distract: ['un', 'du'] },
        { fr: 'Elle est candidate.', en: "She's applying.", uses: ['u27.candidate'], distract: ['candidat', 'poste'] }
      ],
      gaps: [
        { fr: 'Je ___ un travail.', ans: 'cherche', opts: ['cherches', 'chercher'], en: "I'm looking for a job.", uses: ['u27.cherche'] },
        { fr: "J'envoie mon ___.", ans: 'CV', opts: ['loyer', 'bail'], en: 'I send my CV.', uses: ['u27.cv', 'u27.envoyer'] },
        { fr: "J'ai de l'___.", ans: 'expérience', opts: ['entretien', 'équipe'], en: 'I have some experience.', uses: ['u27.experience'], tags: ['elision'] },
        { fr: 'Le ___ est de 2000 euros.', ans: 'salaire', opts: ['loyer', 'poste'], en: 'The salary is 2000 euros.', uses: ['u27.salaire'], tags: ['num-phone-price'] },
        { fr: 'Le ___ est intéressant.', ans: 'poste', opts: ['CV', 'bail'], en: 'The position is interesting.', uses: ['u27.poste2'] },
        { fr: 'Je suis ___. (Marc)', ans: 'candidat', opts: ['candidate', 'candidats'], en: "I'm applying. (Marc)", uses: ['u27.candidat'], tags: ['gender-agreement'] },
        { fr: 'Elle est ___.', ans: 'candidate', opts: ['candidat', 'candidates'], en: "She's applying.", uses: ['u27.candidate'], tags: ['gender-agreement'] },
        { fr: "J'___ mon CV.", ans: 'envoie', opts: ['envoies', 'envoyé'], en: 'I send my CV.', uses: ['u27.envoyer'] }
      ],
      chooses: [
        { en: "She's applying.", ans: 'Elle est candidate.', opts: ['Elle est candidat.', 'Elle a candidate.'], uses: ['u27.candidate'], tags: ['gender-agreement'] },
        { en: "I'm looking for a job.", ans: 'Je cherche un travail.', opts: ['Je cherche un poste de loyer.', 'Je suis cherche un travail.'], uses: ['u27.cherche'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu cherches un travail ?' }], ans: "Oui. J'envoie mon CV.", opts: ['Oui, je signe le bail.', 'Non, le loyer est le salaire.'], uses: ['u27.cherche', 'u27.envoyer'] },
        { ctx: [{ s: 'Marc', fr: 'Léa aussi ?' }], ans: 'Oui, elle est candidate.', opts: ['Oui, elle est candidat.', 'Non, elle est le poste.'], uses: ['u27.candidate'] }
      ],
      sorts: [{
        q: 'Le dossier', buckets: ['le dossier', 'l’argent'], tags: ['gender-agreement'],
        cards: [{ t: 'le CV', b: 0 }, { t: "l'expérience", b: 0 }, { t: 'le poste', b: 0 }, { t: 'le salaire', b: 1 }, { t: 'le loyer', b: 1 }, { t: 'les charges', b: 1 }],
        uses: ['u27.cv', 'u27.experience', 'u27.poste2', 'u27.salaire', 'u27.loyer', 'u27.charges']
      }],
      speak: ['Je cherche un travail.', "J'envoie mon CV."]
    },
    {
      id: 'u27.l5', kind: 'lesson', title: 'Entretien', topic: 'The interview',
      items: ['u27.entretien', 'u27.disponible', 'u27.qualites', 'u27.equipe', 'u27.horaire', 'u27.question2', 'u27.reponse2', 'u27.merci8'],
      sentences: [
        { fr: "J'ai un entretien lundi.", en: 'I have an interview on Monday.', uses: ['u27.entretien'], distract: ['poste', 'bail'] },
        { fr: 'Je suis disponible.', en: "I'm available.", uses: ['u27.disponible'], distract: ['disponibles', 'candidate'] },
        { fr: 'Je peux commencer lundi.', en: 'I can start on Monday.', uses: ['u27.reponse2'], distract: ['commence', 'commencé'] },
        { fr: "Merci de m'avoir reçu.", en: 'Thank you for seeing me.', uses: ['u27.merci8'], distract: ['recevoir', 'reçu pas'] }
      ],
      gaps: [
        { fr: "J'ai un ___ lundi.", ans: 'entretien', opts: ['annonce', 'loyer'], en: 'I have an interview on Monday.', uses: ['u27.entretien'] },
        { fr: 'Je suis ___.', ans: 'disponible', opts: ['disponibles', 'candidate'], en: "I'm available.", uses: ['u27.disponible'] },
        { fr: 'Voilà mes ___.', ans: 'qualités', opts: ['qualité', 'défauts'], en: 'Here are my strengths.', uses: ['u27.qualites'], tags: ['poss-gender'] },
        { fr: "L'___ est petite.", ans: 'équipe', opts: ['horaire', 'entretien'], en: 'The team is small.', uses: ['u27.equipe'], tags: ['elision'] },
        { fr: "L'___ est de 9 h à 17 h.", ans: 'horaire', opts: ['équipe', 'expérience'], en: 'The schedule is 9 to 5.', uses: ['u27.horaire'], tags: ['time-telling'] },
        { fr: 'Vous avez des ___ ?', ans: 'questions', opts: ['question', 'réponses'], en: 'Do you have any questions?', uses: ['u27.question2'], tags: ['tu-vous'] },
        { fr: 'Je peux ___ lundi.', ans: 'commencer', opts: ['commence', 'commencé'], en: 'I can start on Monday.', uses: ['u27.reponse2'] },
        { fr: "Merci de m'avoir ___.", ans: 'reçu', opts: ['recevoir', 'reçu e'], en: 'Thank you for seeing me.', uses: ['u27.merci8'], tags: ['passe-avoir'] }
      ],
      chooses: [
        { en: 'I can start on Monday.', ans: 'Je peux commencer lundi.', opts: ['Je peux commence lundi.', 'Je peux commencé lundi.'], uses: ['u27.reponse2'], tags: ['verb-forms'] },
        { en: 'Thank you for seeing me.', ans: "Merci de m'avoir reçu.", opts: ["Merci de m'avoir recevoir.", "Merci de me reçu."], uses: ['u27.merci8'], tags: ['passe-avoir'] }
      ],
      replies: [
        { ctx: [{ s: 'Directrice', fr: 'Vous êtes disponible ?' }], ans: 'Oui, je suis disponible. Je peux commencer lundi.', opts: ['Oui, je suis candidate le loyer.', 'Non, depuis deux ans c’est fini.'], uses: ['u27.disponible', 'u27.reponse2'] },
        { ctx: [{ s: 'Directrice', fr: 'Vous avez des questions ?' }], ans: "Non, merci. Merci de m'avoir reçu.", opts: ['Quel est le loyer ?', 'Le studio est meublé ?'], uses: ['u27.question2', 'u27.merci8'] }
      ],
      sorts: [{
        q: 'Avant ou pendant l’entretien ?', buckets: ['le dossier', 'le jour J'], tags: ['tu-vous'],
        cards: [{ t: 'le CV', b: 0 }, { t: "l'expérience", b: 0 }, { t: 'le poste', b: 0 }, { t: "l'entretien", b: 1 }, { t: 'je suis disponible', b: 1 }, { t: 'je peux commencer', b: 1 }],
        uses: ['u27.cv', 'u27.experience', 'u27.poste2', 'u27.entretien', 'u27.disponible', 'u27.reponse2']
      }],
      speak: ['Je suis disponible.', 'Je peux commencer lundi.']
    },
    {
      id: 'u27.l6', kind: 'story', title: 'Appart', topic: 'A new flat',
      items: ['u27.appart', 'u27.nouveau', 'u27.lumineux', 'u27.visite', 'u27.signe', 'u27.bail'],
      sentences: [
        { fr: "C'est un nouvel appartement.", en: "It's a new flat.", uses: ['u27.nouveau', 'u27.appart'], distract: ['nouveau', 'nouvelle'] },
        { fr: "C'est lumineux.", en: "It's bright.", uses: ['u27.lumineux'], distract: ['lumineuse', 'sombre'] },
        { fr: 'On visite demain.', en: "We're viewing it tomorrow.", uses: ['u27.visite'], distract: ['visité', 'visitons'] },
        { fr: 'Je signe le bail.', en: 'I sign the lease.', uses: ['u27.signe', 'u27.bail'], distract: ['loyer', 'CV'] }
      ],
      gaps: [
        { fr: "L'___ est lumineux.", ans: 'appartement', opts: ['annonce', 'équipe'], en: 'The flat is bright.', uses: ['u27.appart', 'u27.lumineux'] },
        { fr: 'Un ___ appartement.', ans: 'nouvel', opts: ['nouveau', 'nouvelle'], en: 'A new flat.', uses: ['u27.nouveau'], tags: ['gender-agreement'], why: 'Before a vowel, nouveau becomes nouvel.' },
        { fr: "C'est ___.", ans: 'lumineux', opts: ['lumineuse', 'calme'], en: "It's bright.", uses: ['u27.lumineux'] },
        { fr: 'On ___ demain.', ans: 'visite', opts: ['visites', 'visiter'], en: "We're viewing it tomorrow.", uses: ['u27.visite'] },
        { fr: 'Je ___ le bail.', ans: 'signe', opts: ['signes', 'signer'], en: 'I sign the lease.', uses: ['u27.signe'] },
        { fr: 'Le ___ est long.', ans: 'bail', opts: ['loyer', 'CV'], en: 'The lease is long.', uses: ['u27.bail'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'L’appartement ?' }], ans: "C'est un nouvel appartement. C'est lumineux.", opts: ['C’est une nouvelle appartement.', 'Le loyer est une fleur.'], uses: ['u27.nouveau', 'u27.lumineux'] },
        { ctx: [{ s: 'Marc', fr: 'Tu le prends ?' }], ans: 'On visite demain. Puis je signe le bail.', opts: ['Je signe le CV.', 'Depuis deux ans, le bail neige.'], uses: ['u27.visite', 'u27.signe', 'u27.bail'] }
      ],
      story: {
        title: 'Le nouvel appartement',
        lines: [
          { s: 'Sara', fr: "Tu as lu l'annonce ?", en: 'Did you read the ad?' },
          { s: 'Ali', fr: "Oui. C'est un nouvel appartement. Il est lumineux.", en: "Yes. It's a new flat. It is bright." },
          { s: 'Sara', fr: 'Le loyer ?', en: 'The rent?' },
          { s: 'Ali', fr: "C'est le moins cher du quartier.", en: "It's the cheapest in the neighbourhood." },
          { s: 'Sara', fr: 'On visite demain ?', en: 'Shall we view it tomorrow?' },
          { s: 'Ali', fr: 'Oui. Si ça me va, je signe le bail.', en: "Yes. If it suits me, I'll sign the lease." }
        ],
        qs: [
          { q: "L'appartement est sombre ?", ans: 'Non, il est lumineux.', opts: ['Oui.', 'Il est meublé seulement.'], lines: [1] },
          { q: 'Le loyer ?', ans: "C'est le moins cher du quartier.", opts: ["C'est le plus cher.", "C'est le pire café."], lines: [3] },
          { q: 'Ali signe quand ?', ans: 'Si ça lui va, après la visite.', opts: ['Il a déjà signé.', 'Il ne visite pas.'], lines: [5] }
        ]
      },
      speak: ["C'est un nouvel appartement.", 'Je signe le bail.']
    },
    { id: 'u27.d2', kind: 'drill', title: 'Sprint depuis', domain: 'a2dep' },
    { id: 'u27.cp', kind: 'checkpoint', title: 'Boss job' }
  ]
};

export const unitsA2 = [unit18, unit19, unit20, unit21, unit22, unit23, unit24, unit25, unit26, unit27];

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
  { id: 'a2quand', title: 'Hier', kind: 'items', items: ['u22.hier2', 'u22.avanthier', 'u22.semder', 'u22.wedernier', 'u22.cematin2', 'u22.soirhier', 'u22.annee', 'u22.toutheure', 'u22.faitquoi', 'u22.paschose'], unlockAt: 'u22.l5' },
  { id: 'a2etre', title: 'Passé avec être', kind: 'conj', verbs: ['aller', 'partir', 'venir', 'se lever'], tense: 'pc', unlockAt: 'u23.l3' },
  { id: 'a2ne', title: 'Né', kind: 'items', items: ['u23.nesuis', 'u23.nee', 'u23.nes', 'u23.nees', 'u23.suisalle', 'u23.elleallee', 'u23.parti', 'u23.meleve'], unlockAt: 'u23.l5' },
  { id: 'a2imp', title: 'Imparfait', kind: 'conj', verbs: ['être', 'avoir', 'faire', 'parler'], tense: 'imparfait', unlockAt: 'u24.l3' },
  { id: 'a2avant', title: 'Avant', kind: 'items', items: ['u24.etais', 'u24.avais', 'u24.cetait', 'u24.yavait', 'u24.faisait', 'u24.avant', 'u24.maintenant', 'u24.jour'], unlockAt: 'u24.l4' },
  { id: 'a2futur', title: 'Futur simple', kind: 'conj', verbs: ['parler', 'finir', 'être', 'avoir', 'aller', 'faire'], tense: 'futur', unlockAt: 'u25.l2' },
  { id: 'a2si', title: 'Si', kind: 'items', items: ['u25.si', 'u25.sifait', 'u25.viendrai', 'u25.serai', 'u25.irai', 'u25.vais2', 'u25.partirai', 'u25.faisatt'], unlockAt: 'u25.l5' },
  { id: 'a2le', title: 'Le, la, les', kind: 'items', items: ['u26.leprends', 'u26.laprends', 'u26.lesprends', 'u26.luiparle', 'u26.leurparle', 'u26.cadeau', 'u26.fleur', 'u26.laim'], unlockAt: 'u26.l2' },
  { id: 'a2y', title: 'Y et en', kind: 'gaps', unlockAt: 'u26.l4', gaps: [
    { fr: "J'___ vais.", ans: 'y', opts: ['en', 'lui'], en: "I'm going there." },
    { fr: "J'___ veux.", ans: 'en', opts: ['y', 'le'], en: 'I want some.' },
    { fr: "Je n'___ vais pas.", ans: 'y', opts: ['en', 'le'], en: "I'm not going there." },
    { fr: "Je n'___ veux pas.", ans: 'en', opts: ['y', 'le'], en: "I don't want any." },
    { fr: 'Je ___ parle. (à Léa)', ans: 'lui', opts: ['leur', 'la'], en: 'I speak to Léa.' },
    { fr: 'Je ___ parle. (à mes amis)', ans: 'leur', opts: ['lui', 'les'], en: 'I speak to my friends.' }
  ] },
  { id: 'a2plus', title: 'Le plus', kind: 'items', items: ['u27.plusgrand', 'u27.plusgrande', 'u27.moinscher', 'u27.moinschere', 'u27.mieux2', 'u27.meilleur2', 'u27.annonce', 'u27.loyer'], unlockAt: 'u27.l2' },
  { id: 'a2dep', title: 'Depuis', kind: 'items', items: ['u27.depuis3', 'u27.pendant3', 'u27.ilya', 'u27.cherche', 'u27.cv', 'u27.entretien', 'u27.disponible', 'u27.nouveau'], unlockAt: 'u27.l6' }
];
