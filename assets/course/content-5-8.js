/**
 * Le Petit Français — parcours v5, Units 5–8 (guide v3 units 7–10: work, time, calendar, appointments).
 * Original sentences written for this app. Dialogues come from Ali's own study guide (original text, his class notes).
 * No textbook (Édito) text is copied: Édito appears only as chapter references.
 */

export const items58 = [];
function I(unit, id, fr, en, extra = {}) {
  items58.push({ unit, id, fr, en, kind: extra.kind || 'phrase', ...extra });
  return id;
}
const N = (g, extra = {}) => ({ kind: 'noun', g, ...extra });

/* ============ UNIT 5 — Le travail (guide §7) ============ */
const U5 = 'u5';
I(U5, 'u5.infirmier', 'un infirmier', 'a nurse (man)', N('m', { fem: 'une infirmière', pic: '🧑‍⚕️', tags: ['gender-agreement'] }));
I(U5, 'u5.enseignant', 'un enseignant', 'a teacher (man)', N('m', { fem: 'une enseignante', pic: '🧑‍🏫', tags: ['gender-agreement'] }));
I(U5, 'u5.serveur', 'un serveur', 'a waiter', N('m', { fem: 'une serveuse', pic: '🍽️', tags: ['gender-agreement'] }));
I(U5, 'u5.cuisinier', 'un cuisinier', 'a cook (man)', N('m', { fem: 'une cuisinière', pic: '🧑‍🍳', tags: ['gender-agreement'] }));
I(U5, 'u5.boulanger', 'un boulanger', 'a baker (man)', N('m', { fem: 'une boulangère', pic: '🥖', tags: ['gender-agreement'] }));
I(U5, 'u5.policier', 'un policier', 'a police officer (man)', N('m', { fem: 'une policière', pic: '👮', tags: ['gender-agreement'] }));
I(U5, 'u5.acteur', 'un acteur', 'an actor', N('m', { fem: 'une actrice', pic: '🎭', tags: ['gender-agreement'] }));
I(U5, 'u5.chanteur', 'un chanteur', 'a singer (man)', N('m', { fem: 'une chanteuse', pic: '🎤', tags: ['gender-agreement'] }));
I(U5, 'u5.vendeur', 'un vendeur', 'a sales assistant (man)', N('m', { fem: 'une vendeuse', pic: '🛍️', tags: ['gender-agreement'] }));

I(U5, 'u5.medecin', 'un médecin', 'a doctor', N('m', { pic: '🩺' }));
I(U5, 'u5.ingenieur', 'un ingénieur', 'an engineer', N('m', { pic: '👷' }));
I(U5, 'u5.employe', 'un employé', 'an employee (man)', N('m', { pic: '💼' }));
I(U5, 'u5.ouvrier', 'un ouvrier', 'a factory worker (man)', N('m', { pic: '🔧' }));
I(U5, 'u5.etudiant', 'un étudiant', 'a student (man)', N('m', { pic: '🎓' }));
I(U5, 'u5.quelmetier', 'Quel est votre métier ?', "What's your job? (polite)", { grp: 'askjob' });
I(U5, 'u5.tufaisquoi', 'Tu fais quoi dans la vie ?', 'What do you do for a living? (casual)', { grp: 'askjob' });
I(U5, 'u5.jesuismedecin', 'Je suis médecin.', "I'm a doctor.", { tags: ['job-no-article'] });
I(U5, 'u5.cestun', "C'est un ingénieur.", "He's an engineer. (pointing him out)", { tags: ['job-no-article'] });

I(U5, 'u5.bureau', 'le bureau', 'the office', N('m', { pic: '🏢' }));
I(U5, 'u5.hopital', "l'hôpital", 'the hospital', N('m', { pic: '🏥' }));
I(U5, 'u5.usine', "l'usine", 'the factory', N('f', { pic: '🏭' }));
I(U5, 'u5.magasin', 'le magasin', 'the shop', N('m', { pic: '🏬' }));
I(U5, 'u5.restaurant', 'le restaurant', 'the restaurant', N('m', { pic: '🍝' }));
I(U5, 'u5.banque', 'la banque', 'the bank', N('f', { pic: '🏦' }));
I(U5, 'u5.bibliotheque', 'la bibliothèque', 'the library', N('f', { pic: '📚' }));
I(U5, 'u5.aeroport', "l'aéroport", 'the airport', N('m', { pic: '✈️' }));
I(U5, 'u5.laboratoire', 'le laboratoire', 'the laboratory', N('m', { pic: '🔬' }));
I(U5, 'u5.ferme', 'la ferme', 'the farm', N('f', { pic: '🚜' }));

I(U5, 'u5.ouvous', 'Où travaillez-vous ?', 'Where do you work? (polite)', { grp: 'wherework', tags: ['question-forms'] });
I(U5, 'u5.outu', 'Tu travailles où ?', 'Where do you work? (casual)', { grp: 'wherework', tags: ['question-forms'] });
I(U5, 'u5.estceque', 'Est-ce que tu travailles ?', 'Do you work?', { tags: ['question-forms'] });
I(U5, 'u5.travaillezvous', 'Travaillez-vous ici ?', 'Do you work here? (polite)', { tags: ['question-forms'] });
I(U5, 'u5.quelleentreprise', 'Dans quelle entreprise ?', 'In which company?');
I(U5, 'u5.cestou', "C'est où ?", 'Where is it?');
I(U5, 'u5.loin', "C'est loin ?", 'Is it far?');
I(U5, 'u5.pres', "C'est près d'ici.", "It's near here.");

I(U5, 'u5.netravaillepas', 'Je ne travaille pas.', "I don't work.", { tags: ['neg-ne-pas'] });
I(U5, 'u5.pasici', 'Je ne travaille pas ici.', "I don't work here.", { tags: ['neg-ne-pas'] });
I(U5, 'u5.cherche', 'Je cherche du travail.', "I'm looking for work.");
I(U5, 'u5.collegue', 'un collègue', 'a colleague', N('m'));
I(U5, 'u5.patron', 'le patron', 'the boss', N('m', { pic: '🧑‍💼' }));
I(U5, 'u5.entreprise', "l'entreprise", 'the company', N('f'));
I(U5, 'u5.partiel', 'à temps partiel', 'part-time');
I(U5, 'u5.pleintemps', 'à plein temps', 'full-time');
I(U5, 'u5.pasdetravail', "Il n'y a pas de travail.", "There's no work.", { tags: ['neg-pas-de'] });

I(U5, 'u5.unjour', 'un jour', 'one day');
I(U5, 'u5.viensmanger', 'Je viens manger !', "I'll come and eat!");
I(U5, 'u5.etta', 'Et ta sœur ?', 'And your sister?');
I(U5, 'u5.chezpaul', 'chez Paul', "at Paul's (place)");

const unit5 = {
  id: 'u5', title: 'Le travail', emoji: '💼', topic: 'Jobs, workplaces, questions, saying no',
  can: 'Je peux dire mon métier, où je travaille, et poser des questions sur le travail.',
  classRef: 'Classe : unité 7 (27–29 sept.)',
  guide: {
    notes: [
      'Feminine jobs (§7.1): -ier → -ière (infirmière), -eur → -euse (serveuse), -teur → -trice (actrice), -ant → -ante (enseignante). médecin stays médecin.',
      'No article after être + job (§7.4): Il est enseignant. With c’est: C’est un enseignant.',
      'Where you work (§7.3): travailler à + place (à l’hôpital), dans + un/une (dans une usine), chez + company (chez Picret).',
      'Questions (§7.3): Tu travailles où ? · Est-ce que tu travailles ? · Où travaillez-vous ? (inversion, with a hyphen).',
      'Picture vocabulary (§7.5): each job and workplace has an icon, so the lesson can ask picture → word.',
      'ne … pas goes around the verb (§7.3): je ne travaille pas. After a negative, un/une → de: il n’y a pas de travail.'
    ],
    edito: 'Édito A1 — unités 1, 2 et 10 (chapter references only).'
  },
  nodes: [
    {
      id: 'u5.l1', kind: 'lesson', title: 'Les métiers', topic: 'Jobs, masculine and feminine', matchSide: 'fem',
      items: ['u5.infirmier', 'u5.enseignant', 'u5.serveur', 'u5.cuisinier', 'u5.boulanger', 'u5.policier', 'u5.acteur', 'u5.chanteur', 'u5.vendeur'],
      sentences: [
        { fr: 'Sophie est infirmière.', en: 'Sophie is a nurse.', uses: ['u5.infirmier'], distract: ['infirmier', 'une'] },
        { fr: 'Marc est boulanger.', en: 'Marc is a baker.', uses: ['u5.boulanger'], distract: ['boulangère', 'un'] },
        { fr: 'Léa est serveuse.', en: 'Léa is a waitress.', uses: ['u5.serveur'], distract: ['serveur', 'une'] },
        { fr: 'Elle est actrice et chanteuse.', en: 'She is an actress and a singer.', uses: ['u5.acteur', 'u5.chanteur'], distract: ['acteur', 'chanteur'] }
      ],
      gaps: [
        { fr: 'Paul est ___.', ans: 'cuisinier', opts: ['cuisinière', 'cuisiniers'], en: 'Paul is a cook.', uses: ['u5.cuisinier'], tags: ['gender-agreement'] },
        { fr: 'Julie est ___.', ans: 'vendeuse', opts: ['vendeur', 'vendeuses'], en: 'Julie is a sales assistant.', uses: ['u5.vendeur'], tags: ['gender-agreement'] },
        { fr: 'Emma est ___.', ans: 'actrice', opts: ['acteur', 'acteuse'], en: 'Emma is an actress.', uses: ['u5.acteur'], tags: ['gender-agreement'], why: '-teur → -trice.' },
        { fr: 'Nina est ___.', ans: 'policière', opts: ['policier', 'police'], en: 'Nina is a police officer.', uses: ['u5.policier'], tags: ['gender-agreement'] },
        { fr: 'Claire est ___.', ans: 'enseignante', opts: ['enseignant', 'enseigne'], en: 'Claire is a teacher.', uses: ['u5.enseignant'], tags: ['gender-agreement'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'serveuse', b: 1 }, { t: 'acteur', b: 0 }, { t: 'boulangère', b: 1 }, { t: 'chanteur', b: 0 }, { t: 'infirmière', b: 1 }, { t: 'vendeur', b: 0 }, { t: 'actrice', b: 1 }, { t: 'cuisinier', b: 0 }],
        uses: ['u5.serveur', 'u5.acteur', 'u5.boulanger']
      }],
      minimal: [{ a: 'serveur', b: 'serveuse', enA: 'waiter', enB: 'waitress', uses: ['u5.serveur'] }],
      speak: ['Sophie est infirmière.', 'Elle est actrice et chanteuse.']
    },
    {
      id: 'u5.l2', kind: 'lesson', title: 'Dire sa profession', topic: 'Saying your job (no article after être)',
      items: ['u5.medecin', 'u5.ingenieur', 'u5.employe', 'u5.ouvrier', 'u5.etudiant', 'u5.quelmetier', 'u5.tufaisquoi', 'u5.jesuismedecin', 'u5.cestun'],
      sentences: [
        { fr: 'Je suis ingénieur.', en: "I'm an engineer. (Ali)", uses: ['u5.ingenieur'], distract: ['un', 'une'] },
        { fr: 'Elle est étudiante.', en: 'She is a student.', uses: ['u5.etudiant'], distract: ['étudiant', 'une'] },
        { fr: "C'est un ouvrier.", en: "He's a factory worker. (pointing him out)", uses: ['u5.ouvrier', 'u5.cestun'], distract: ['une', 'il'] },
        { fr: 'Quel est votre métier ?', en: "What's your job? (polite)", uses: ['u5.quelmetier'], distract: ['quelle', 'ton'] }
      ],
      chooses: [
        { en: "I'm a doctor.", ans: 'Je suis médecin.', opts: ['Je suis un médecin.', "J'ai médecin."], uses: ['u5.jesuismedecin', 'u5.medecin'], tags: ['job-no-article'] },
        { en: 'He is an employee.', ans: 'Il est employé.', opts: ['Il est un employé.', 'Il a employé.'], uses: ['u5.employe'], tags: ['job-no-article'] },
        { en: "He's an engineer. (pointing him out)", ans: "C'est un ingénieur.", opts: ["C'est ingénieur.", 'Il est un ingénieur.'], uses: ['u5.cestun'], tags: ['job-no-article'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Tu fais quoi dans la vie ?' }], ans: 'Je suis ingénieur.', opts: ["J'ai ingénieur.", 'Je travaille ingénieur.'], uses: ['u5.tufaisquoi', 'u5.ingenieur'] },
        { ctx: [{ s: 'Secrétaire', fr: 'Quel est votre métier, madame ?' }], sit: 'Julie is a doctor.', ans: 'Je suis médecin.', opts: ['Je suis médecine.', "C'est médecin."], uses: ['u5.quelmetier', 'u5.medecin'] }
      ],
      gaps: [
        { fr: 'Il ___ médecin.', ans: 'est', opts: ['a', 'es'], en: 'He is a doctor.', uses: ['u5.medecin'] },
        { fr: "C'est ___ étudiant.", ans: 'un', opts: ['une', 'le'], en: "He's a student.", uses: ['u5.etudiant'], tags: ['job-no-article'] }
      ],
      speak: ['Je suis ingénieur.', 'Quel est votre métier ?']
    },
    { id: 'u5.d1', kind: 'drill', title: 'Sprint : les métiers', domain: 'jobs' },
    {
      id: 'u5.l3', kind: 'lesson', title: 'Les lieux de travail', topic: 'Workplaces: à, dans, chez',
      items: ['u5.bureau', 'u5.hopital', 'u5.usine', 'u5.magasin', 'u5.restaurant', 'u5.banque', 'u5.bibliotheque', 'u5.aeroport', 'u5.laboratoire', 'u5.ferme'],
      sentences: [
        { fr: 'Je travaille dans un bureau.', en: 'I work in an office.', uses: ['u5.bureau'], distract: ['chez', 'une'] },
        { fr: "Elle travaille à l'hôpital.", en: 'She works at the hospital.', uses: ['u5.hopital'], distract: ['dans', 'au'] },
        { fr: 'Il travaille dans une usine.', en: 'He works in a factory.', uses: ['u5.usine'], distract: ['un', 'chez'] },
        { fr: 'Nous travaillons dans une banque.', en: 'We work in a bank.', uses: ['u5.banque'], distract: ['travaillez', 'un'] }
      ],
      gaps: [
        { fr: 'Une infirmière travaille à ___.', ans: "l'hôpital", opts: ['la ferme', "l'aéroport"], en: 'A nurse works at the hospital.', uses: ['u5.hopital'] },
        { fr: 'Un vendeur travaille dans un ___.', ans: 'magasin', opts: ['hôpital', 'laboratoire'], en: 'A sales assistant works in a shop.', uses: ['u5.magasin'] },
        { fr: 'Elle travaille ___ banque.', ans: 'à la', opts: ['au', 'à le'], en: 'She works at the bank.', uses: ['u5.banque'], tags: ['contraction-a'] },
        { fr: 'Je travaille ___ Picret.', ans: 'chez', opts: ['dans', 'à'], en: 'I work at Picret (a company).', tags: ['work-prep'] },
        { fr: 'Il travaille ___ un laboratoire.', ans: 'dans', opts: ['chez', 'à'], en: 'He works in a laboratory.', uses: ['u5.laboratoire'], tags: ['work-prep'] },
        { fr: 'On mange ___ restaurant ?', ans: 'au', opts: ['à le', 'à la'], en: 'Shall we eat at the restaurant?', uses: ['u5.restaurant'], tags: ['contraction-a'] }
      ],
      sorts: [{
        q: 'le, la ou l’ ?', buckets: ['le', 'la', "l'"],
        cards: [{ t: '… bureau', b: 0 }, { t: '… banque', b: 1 }, { t: '… hôpital', b: 2 }, { t: '… magasin', b: 0 }, { t: '… ferme', b: 1 }, { t: '… usine', b: 2 }, { t: '… bibliothèque', b: 1 }, { t: '… aéroport', b: 2 }],
        uses: ['u5.bureau', 'u5.banque', 'u5.hopital', 'u5.ferme', 'u5.bibliotheque', 'u5.aeroport']
      }],
      speak: ["Elle travaille à l'hôpital.", 'Je travaille dans un bureau.']
    },
    {
      id: 'u5.l4', kind: 'lesson', title: 'Questions sur le travail', topic: 'Asking about work: où, est-ce que, inversion',
      items: ['u5.ouvous', 'u5.outu', 'u5.estceque', 'u5.travaillezvous', 'u5.quelleentreprise', 'u5.cestou', 'u5.loin', 'u5.pres'],
      conj: ['travailler'],
      sentences: [
        { fr: 'Est-ce que tu travailles ici ?', en: 'Do you work here?', uses: ['u5.estceque'], distract: ['travaillez', 'où'] },
        { fr: 'Où travaillez-vous ?', en: 'Where do you work? (polite)', uses: ['u5.ouvous'], distract: ['travailles', 'quand'] },
        { fr: "C'est près d'ici.", en: "It's near here.", uses: ['u5.pres'], distract: ['loin', 'où'] }
      ],
      chooses: [
        { en: 'Do you work in a bank? (polite)', ans: 'Travaillez-vous dans une banque ?', opts: ['Travaillez vous dans une banque ?', 'Vous travaillez-vous dans une banque ?'], uses: ['u5.travaillezvous'], tags: ['question-forms'] },
        { en: 'Are you a nurse? (to a woman, a friend)', ans: 'Est-ce que tu es infirmière ?', opts: ['Est-ce que es-tu infirmière ?', 'Est-ce tu es infirmière ?'], uses: ['u5.estceque'], tags: ['question-forms'] }
      ],
      gaps: [
        { fr: '___ travaillez-vous ?', ans: 'Où', opts: ['Quand', 'Combien'], en: 'Where do you work?', uses: ['u5.ouvous'], tags: ['question-words'] },
        { fr: '___ que tu travailles ici ?', ans: 'Est-ce', opts: ["Qu'est-ce", 'Où est-ce'], en: 'Do you work here?', uses: ['u5.estceque'], tags: ['question-forms'] },
        { fr: 'Vous travaillez ___ quelle entreprise ?', ans: 'dans', opts: ['chez', 'à'], en: 'Which company do you work in?', uses: ['u5.quelleentreprise'], tags: ['work-prep'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu travailles où ?' }], ans: 'Dans un bureau, à Téhéran.', opts: ['À huit heures.', 'Oui, merci.'], uses: ['u5.outu'] },
        { ctx: [{ s: 'Monsieur Royer', fr: "C'est loin ?" }], ans: "Non, c'est près d'ici.", opts: ["Oui, c'est près d'ici.", 'Non, je suis ingénieur.'], uses: ['u5.loin', 'u5.pres'] },
        { ctx: [{ s: 'Ali', fr: 'Je travaille dans une entreprise.' }], sit: 'Ask Ali which one.', ans: 'Dans quelle entreprise ?', opts: ["C'est près d'ici.", 'Tu fais quoi dans la vie ?'], uses: ['u5.quelleentreprise'] }
      ],
      speak: ['Où travaillez-vous ?', 'Tu travailles où ?']
    },
    {
      id: 'u5.l5', kind: 'lesson', title: 'Dire non au travail', topic: 'Negation at work: ne … pas, pas de',
      items: ['u5.netravaillepas', 'u5.pasici', 'u5.cherche', 'u5.collegue', 'u5.patron', 'u5.entreprise', 'u5.partiel', 'u5.pleintemps', 'u5.pasdetravail'],
      sentences: [
        { fr: 'Je travaille à temps partiel.', en: 'I work part-time. (Ali)', uses: ['u5.partiel'], distract: ['plein', 'ne'] },
        { fr: 'Je ne travaille pas dans une usine.', en: "I don't work in a factory.", uses: ['u5.netravaillepas'], distract: ['chez', 'un'] },
        { fr: 'Le patron est en retard.', en: 'The boss is late.', uses: ['u5.patron'], distract: ['avance', 'es'] },
        { fr: 'Je cherche du travail.', en: "I'm looking for work.", uses: ['u5.cherche'], distract: ['cherches', 'de'] }
      ],
      chooses: [
        { en: "I don't work here.", ans: 'Je ne travaille pas ici.', opts: ['Je travaille pas ici.', 'Je ne travaille ici pas.'], uses: ['u5.pasici'], tags: ['neg-ne-pas'] },
        { en: "She isn't a nurse.", ans: "Elle n'est pas infirmière.", opts: ['Elle ne est pas infirmière.', 'Elle est ne pas infirmière.'], tags: ['neg-ne-pas'] },
        { en: "There's no work.", ans: "Il n'y a pas de travail.", opts: ["Il n'y a pas du travail.", 'Il y a pas de travail.'], uses: ['u5.pasdetravail'], tags: ['neg-pas-de'] }
      ],
      gaps: [
        { fr: "Je n'ai pas ___ collègue ici.", ans: 'de', opts: ['un', 'une'], en: "I don't have a colleague here.", uses: ['u5.collegue'], tags: ['neg-pas-de'] },
        { fr: 'Il ___ travaille pas ici.', ans: 'ne', opts: ["n'", 'pas'], en: "He doesn't work here.", uses: ['u5.pasici'], tags: ['neg-ne-pas'] },
        { fr: "Elle n'est ___ médecin.", ans: 'pas', opts: ['ne', 'de'], en: "She isn't a doctor.", tags: ['neg-ne-pas'] },
        { fr: 'Je travaille à ___ temps.', ans: 'plein', opts: ['pleine', 'plains'], en: 'I work full-time.', uses: ['u5.pleintemps'] },
        { fr: "L'___ est près d'ici.", ans: 'entreprise', opts: ['patron', 'collègue'], en: 'The company is near here.', uses: ['u5.entreprise'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Tu es enseignant ?' }], ans: 'Non, je ne suis pas enseignant.', opts: ['Non, je suis pas enseignant.', 'Non, je ne suis enseignant pas.'], tags: ['neg-ne-pas'] },
        { ctx: [{ s: 'Léa', fr: 'Tu travailles à plein temps ?' }], ans: 'Non, à temps partiel.', opts: ['Oui, à temps partiel.', 'Non, au bureau.'], uses: ['u5.partiel', 'u5.pleintemps'] }
      ],
      speak: ['Je ne travaille pas ici.', 'Je cherche du travail.']
    },
    {
      id: 'u5.l6', kind: 'story', title: 'Histoire : au travail', topic: 'Story: small talk about work (guide §7.6)',
      items: ['u5.unjour', 'u5.viensmanger', 'u5.etta', 'u5.chezpaul'],
      sentences: [
        { fr: 'Et ta sœur ?', en: 'And your sister?', uses: ['u5.etta'], distract: ['ton', 'frère'] },
        { fr: 'Je viens manger un jour !', en: "I'll come and eat one day!", uses: ['u5.viensmanger', 'u5.unjour'], distract: ['vient', 'une'] }
      ],
      replies: [
        { ctx: [{ s: 'Marc', fr: 'Je travaille dans un restaurant, chez Paul.' }], ans: 'Super ! Je viens manger un jour !', opts: ['Désolé, je ne suis pas cuisinier.', 'Bonne nuit !'], uses: ['u5.viensmanger', 'u5.chezpaul'] }
      ],
      story: {
        title: 'Tu travailles où, Ali ?',
        lines: [
          { s: 'Marc', fr: 'Ali, tu es enseignant ?', en: 'Ali, are you a teacher?' },
          { s: 'Ali', fr: 'Non, je ne suis pas enseignant. Je suis ingénieur.', en: "No, I'm not a teacher. I'm an engineer." },
          { s: 'Marc', fr: 'Ah ! Tu travailles dans une usine ?', en: 'Oh! Do you work in a factory?' },
          { s: 'Ali', fr: 'Non, je ne travaille pas dans une usine. Je travaille dans un bureau.', en: "No, I don't work in a factory. I work in an office." },
          { s: 'Marc', fr: 'Et ta sœur ?', en: 'And your sister?' },
          { s: 'Ali', fr: "Elle est infirmière. Elle travaille à l'hôpital.", en: 'She is a nurse. She works at the hospital.' },
          { s: 'Marc', fr: 'Moi, je suis cuisinier. Je travaille dans un restaurant, chez Paul.', en: "Me, I'm a cook. I work in a restaurant, at Paul's." },
          { s: 'Ali', fr: 'Super ! Je viens manger un jour !', en: "Great! I'll come and eat one day!" }
        ],
        qs: [
          { q: 'Ali est enseignant ?', ans: 'Non, il est ingénieur.', opts: ['Oui, il est enseignant.', 'Non, il est cuisinier.'], lines: [1] },
          { q: "Où travaille la sœur d'Ali ?", ans: "À l'hôpital.", opts: ['Dans un bureau.', 'Dans un restaurant.'], lines: [5] },
          { q: 'Quel est le métier de Marc ?', ans: 'Il est cuisinier.', opts: ['Il est ingénieur.', 'Il est infirmier.'], lines: [6] }
        ]
      },
      speak: ['Je viens manger un jour !']
    },
    { id: 'u5.d2', kind: 'drill', title: 'Sprint : à, dans, chez', domain: 'workprep' },
    { id: 'u5.cp', kind: 'checkpoint', title: 'Boss : le monde du travail' }
  ]
};

/* ============ UNIT 6 — L'heure (guide §8) ============ */
const U6 = 'u6';
I(U6, 'u6.quelleheure', 'Quelle heure est-il ?', 'What time is it?', { grp: 'whattime' });
I(U6, 'u6.ilestquelle', 'Il est quelle heure ?', 'What time is it? (casual)', { grp: 'whattime' });
I(U6, 'u6.uneheure', 'Il est une heure.', "It's one o'clock.", { pic: '🕐', tags: ['time-telling'] });
I(U6, 'u6.quatreheures', 'Il est quatre heures.', "It's four o'clock.", { pic: '🕓', tags: ['time-telling'] });
I(U6, 'u6.septheures', 'Il est sept heures.', "It's seven o'clock.", { pic: '🕖', tags: ['time-telling'] });
I(U6, 'u6.pile', 'Il est huit heures pile.', "It's eight o'clock sharp.", { pic: '🕗' });
I(U6, 'u6.lheure', "Vous avez l'heure ?", 'Do you have the time? (polite)');
I(U6, 'u6.minute', 'une minute', 'a minute', N('f'));
I(U6, 'u6.reveil', 'le réveil', 'the alarm clock', N('m', { pic: '⏰' }));
I(U6, 'u6.montre', 'la montre', 'the watch', N('f', { pic: '⌚' }));

I(U6, 'u6.etquart', 'et quart', 'quarter past', { tags: ['time-telling'] });
I(U6, 'u6.etdemie', 'et demie', 'half past', { tags: ['time-telling'] });
I(U6, 'u6.huitetquart', 'Il est huit heures et quart.', "It's a quarter past eight.", { pic: '🕗', tags: ['time-telling'] });
I(U6, 'u6.septetdemie', 'Il est sept heures et demie.', "It's half past seven.", { pic: '🕢', tags: ['time-telling'] });
I(U6, 'u6.dixvingt', 'Il est dix heures vingt.', "It's twenty past ten.", { tags: ['time-telling'] });
I(U6, 'u6.cinqcinq', 'Il est cinq heures cinq.', "It's five past five.", { tags: ['time-telling'] });
I(U6, 'u6.trente', 'sept heures trente', 'seven thirty', { tags: ['time-telling'] });

I(U6, 'u6.moinslequart', 'moins le quart', 'quarter to', { tags: ['time-telling'] });
I(U6, 'u6.huitmoinsquart', 'Il est huit heures moins le quart.', "It's a quarter to eight.", { tags: ['time-telling'] });
I(U6, 'u6.huitmoinsdix', 'Il est huit heures moins dix.', "It's ten to eight.", { tags: ['time-telling'] });
I(U6, 'u6.midi', 'Il est midi.', "It's noon.", { pic: '🕛', tags: ['time-telling'] });
I(U6, 'u6.minuit', 'Il est minuit.', "It's midnight.", { pic: '🌃', tags: ['time-telling'] });
I(U6, 'u6.midietdemi', 'Il est midi et demi.', "It's half past twelve (noon).", { tags: ['time-telling'], why: 'midi is masculine: midi et demi.' });
I(U6, 'u6.presque', 'presque', 'almost');

I(U6, 'u6.vingtheures', 'vingt heures', '8 pm (20:00)', { tags: ['time-telling'] });
I(U6, 'u6.douzequarantecinq', 'douze heures quarante-cinq', '12:45', { tags: ['time-telling'] });
I(U6, 'u6.seizevingt', 'seize heures vingt', '4:20 pm (16:20)', { tags: ['time-telling'] });
I(U6, 'u6.train', 'le train', 'the train', N('m', { pic: '🚆' }));
I(U6, 'u6.film', 'le film', 'the film', N('m', { pic: '🎬' }));
I(U6, 'u6.arrive', 'Le train arrive à quatorze heures quinze.', 'The train arrives at 2:15 pm.');
I(U6, 'u6.part', 'Le train part à neuf heures.', 'The train leaves at nine.');
I(U6, 'u6.horaire', "l'horaire", 'the timetable', N('m'));

I(U6, 'u6.matin', 'le matin', 'the morning', N('m', { pic: '🌅' }));
I(U6, 'u6.apresmidi', "l'après-midi", 'the afternoon', N('m'));
I(U6, 'u6.soir', 'le soir', 'the evening', N('m', { pic: '🌆' }));
I(U6, 'u6.nuit', 'la nuit', 'the night', N('f', { pic: '🌙' }));
I(U6, 'u6.amidi', 'à midi', 'at noon');
I(U6, 'u6.aquelleheure', 'À quelle heure ?', 'At what time?', { tags: ['question-words'] });
I(U6, 'u6.commence', 'Le cours commence à neuf heures.', 'The class starts at nine.');
I(U6, 'u6.jedine', 'Je dîne à vingt et une heures.', 'I have dinner at 9 pm.');
I(U6, 'u6.ouvre', 'Le restaurant ouvre à midi.', 'The restaurant opens at noon.');

I(U6, 'u6.parfait', 'Parfait.', 'Perfect.');
I(U6, 'u6.jevousenprie', 'Je vous en prie.', "You're welcome. (polite)");
I(U6, 'u6.boncours', 'Bon cours !', 'Have a good class!');
I(U6, 'u6.bus', 'le bus', 'the bus', N('m', { pic: '🚌' }));
I(U6, 'u6.presqueenretard', 'Vous êtes presque en retard !', "You're almost late!");

const unit6 = {
  id: 'u6', title: "L'heure", emoji: '🕗', topic: 'Asking and telling the time, everyday and official',
  can: 'Je peux demander et dire l’heure, et dire à quelle heure on fait quelque chose.',
  classRef: 'Classe : unité 8 (4–11 oct.)',
  guide: {
    notes: [
      'Quelle heure est-il ? · Il est quelle heure ? → Il est sept heures. One o’clock: Il est une heure (heure is feminine).',
      'et quart (:15) · et demie (:30, demie agrees with heure) · midi et demi (midi is masculine).',
      'moins = minutes taken off the NEXT hour (§8.2): 7:45 = huit heures moins le quart, 7:50 = huit heures moins dix.',
      'Official 24-hour time (§8.2): 20:45 = vingt heures quarante-cinq. No et quart, no moins.',
      'à + time (§8.3): Le cours commence à neuf heures. Question with inversion (§8.5): À quelle heure commence le cours ?'
    ],
    edito: 'Édito A1 — unité 6 (chapter reference only).'
  },
  nodes: [
    {
      id: 'u6.l1', kind: 'lesson', title: "Demander l'heure", topic: 'Asking the time; o’clock', unlocks: ['time'],
      items: ['u6.quelleheure', 'u6.ilestquelle', 'u6.uneheure', 'u6.quatreheures', 'u6.septheures', 'u6.pile', 'u6.lheure', 'u6.minute', 'u6.reveil', 'u6.montre'],
      clocks: [{ h: 1, m: 0 }, { h: 4, m: 0 }, { h: 7, m: 0 }, { h: 10, m: 0 }, { h: 9, m: 5 }, { h: 4, m: 10 }],
      sentences: [
        { fr: 'Quelle heure est-il ?', en: 'What time is it?', uses: ['u6.quelleheure'], distract: ['quel', 'a'] },
        { fr: 'Il est sept heures.', en: "It's seven o'clock.", uses: ['u6.septheures'], distract: ['six', 'heure'] },
        { fr: "Pardon, vous avez l'heure ?", en: 'Excuse me, do you have the time?', uses: ['u6.lheure'], distract: ['as', 'tu'] }
      ],
      gaps: [
        { fr: 'Il est une ___.', ans: 'heure', opts: ['heures', 'minute'], en: "It's one o'clock.", uses: ['u6.uneheure'], tags: ['time-telling'] },
        { fr: 'Il est quatre ___.', ans: 'heures', opts: ['heure', 'quarts'], en: "It's four o'clock.", uses: ['u6.quatreheures'], tags: ['time-telling'] },
        { fr: '___ heure est-il ?', ans: 'Quelle', opts: ['Quel', 'Quand'], en: 'What time is it?', uses: ['u6.quelleheure'], tags: ['question-words'] }
      ],
      replies: [
        { ctx: [{ s: 'Une dame', fr: 'Pardon, quelle heure est-il ?' }], ans: 'Il est quatre heures.', opts: ['Il a quatre heures.', 'Il est quatre ans.'], uses: ['u6.quelleheure', 'u6.quatreheures'] }
      ],
      speak: ['Quelle heure est-il ?', 'Il est sept heures.']
    },
    {
      id: 'u6.l2', kind: 'lesson', title: 'Et quart, et demie', topic: 'Minutes past: et quart, et demie',
      items: ['u6.etquart', 'u6.etdemie', 'u6.huitetquart', 'u6.septetdemie', 'u6.dixvingt', 'u6.cinqcinq', 'u6.trente'],
      clocks: [{ h: 8, m: 15 }, { h: 7, m: 30 }, { h: 10, m: 20 }, { h: 5, m: 5 }, { h: 2, m: 30 }, { h: 11, m: 15 }, { h: 3, m: 25 }],
      sentences: [
        { fr: 'Il est huit heures et quart.', en: "It's a quarter past eight.", uses: ['u6.huitetquart', 'u6.etquart'], distract: ['moins', 'demie'] },
        { fr: 'Il est sept heures et demie.', en: "It's half past seven.", uses: ['u6.septetdemie', 'u6.etdemie'], distract: ['demi', 'quart'] },
        { fr: 'Il est dix heures vingt.', en: "It's twenty past ten.", uses: ['u6.dixvingt'], distract: ['douze', 'et'] }
      ],
      gaps: [
        { fr: 'Il est sept heures et ___.', ans: 'demie', opts: ['demi', 'demis'], en: "It's half past seven.", uses: ['u6.etdemie'], tags: ['time-telling'], why: 'heure is feminine: et demie.' },
        { fr: 'Il est huit heures et ___.', ans: 'quart', opts: ['demi', 'quarts'], en: "It's a quarter past eight.", uses: ['u6.etquart'], tags: ['time-telling'] },
        { fr: 'Il est cinq heures ___.', ans: 'cinq', opts: ['et cinq', 'cinquante'], en: "It's five past five.", uses: ['u6.cinqcinq'], tags: ['time-telling'] }
      ],
      minimal: [{ a: 'deux heures', b: 'douze heures', enA: "two o'clock", enB: "twelve o'clock", uses: ['u6.trente'] }],
      speak: ['Il est sept heures et demie.', 'Il est huit heures et quart.']
    },
    {
      id: 'u6.l3', kind: 'lesson', title: 'Moins le quart, midi, minuit', topic: 'Minutes to: moins; midi and minuit',
      items: ['u6.moinslequart', 'u6.huitmoinsquart', 'u6.huitmoinsdix', 'u6.midi', 'u6.minuit', 'u6.midietdemi', 'u6.presque'],
      clocks: [{ h: 7, m: 45 }, { h: 7, m: 50 }, { h: 12, m: 0 }, { h: 0, m: 0 }, { h: 12, m: 30 }, { h: 10, m: 45 }, { h: 2, m: 55 }, { h: 5, m: 40 }],
      sentences: [
        { fr: 'Il est huit heures moins le quart.', en: "It's a quarter to eight.", uses: ['u6.huitmoinsquart', 'u6.moinslequart'], distract: ['sept', 'et'] },
        { fr: 'Il est presque midi.', en: "It's almost noon.", uses: ['u6.presque', 'u6.midi'], distract: ['minuit', 'demi'] },
        { fr: 'Il est huit heures moins dix.', en: "It's ten to eight.", uses: ['u6.huitmoinsdix'], distract: ['sept', 'et'] }
      ],
      gaps: [
        { fr: 'Il est huit heures ___ le quart.', ans: 'moins', opts: ['et', 'plus'], en: "It's a quarter to eight.", uses: ['u6.moinslequart'], tags: ['time-telling'] },
        { fr: 'Il est midi et ___.', ans: 'demi', opts: ['demie', 'demis'], en: "It's half past twelve (noon).", uses: ['u6.midietdemi'], tags: ['time-telling'], why: 'midi is masculine: midi et demi.' }
      ],
      chooses: [
        { en: "It's 7:45.", ans: 'Il est huit heures moins le quart.', opts: ['Il est sept heures moins le quart.', 'Il est huit heures et quart.'], uses: ['u6.huitmoinsquart'], tags: ['time-telling'], why: 'moins takes minutes off the next hour.' },
        { en: "It's midnight.", ans: 'Il est minuit.', opts: ['Il est midi.', 'Il est minuit heures.'], uses: ['u6.minuit'], tags: ['time-telling'] }
      ],
      sorts: [{
        q: '7:45 ou 8:15 ?', buckets: ['7:45', '8:15'], tags: ['time-telling'],
        cards: [{ t: 'huit heures moins le quart', b: 0 }, { t: 'huit heures et quart', b: 1 }, { t: 'sept heures quarante-cinq', b: 0 }, { t: 'huit heures quinze', b: 1 }],
        uses: ['u6.moinslequart']
      }],
      speak: ['Il est midi.', 'Il est huit heures moins le quart.']
    },
    { id: 'u6.d1', kind: 'drill', title: 'Sprint : l’horloge', domain: 'clock' },
    {
      id: 'u6.l4', kind: 'lesson', title: "L'heure officielle", topic: '24-hour time: timetables, cinema',
      items: ['u6.vingtheures', 'u6.douzequarantecinq', 'u6.seizevingt', 'u6.train', 'u6.film', 'u6.arrive', 'u6.part', 'u6.horaire'],
      times24: [{ h: 20, m: 45 }, { h: 16, m: 20 }, { h: 21, m: 50 }, { h: 12, m: 45 }, { h: 14, m: 15 }, { h: 9, m: 30 }, { h: 18, m: 30 }],
      sentences: [
        { fr: "L'horaire dit que le train arrive à quatorze heures quinze.", en: 'The timetable says the train arrives at 2:15 pm.', uses: ['u6.arrive', 'u6.horaire'], distract: ['part', 'quatre'] },
        { fr: 'Le film commence à vingt heures trente.', en: 'The film starts at 8:30 pm.', uses: ['u6.film', 'u6.vingtheures'], distract: ['quinze', 'au'] },
        { fr: 'Le train part à neuf heures.', en: 'The train leaves at nine.', uses: ['u6.part', 'u6.train'], distract: ['arrive', 'au'] }
      ],
      gaps: [
        { fr: '20:45, c’est vingt heures ___.', ans: 'quarante-cinq', opts: ['moins le quart', 'et quart'], en: '20:45 in official time.', uses: ['u6.vingtheures'], tags: ['time-telling'] },
        { fr: '16:20, c’est ___ heures vingt.', ans: 'seize', opts: ['six', 'dix-six'], en: '16:20 in official time.', uses: ['u6.seizevingt'], tags: ['time-telling'] },
        { fr: '12:45, c’est douze heures ___.', ans: 'quarante-cinq', opts: ['moins le quart', 'et demie'], en: '12:45 in official time.', uses: ['u6.douzequarantecinq'], tags: ['time-telling'] }
      ],
      chooses: [
        { en: '21:50 (official time)', ans: 'vingt et une heures cinquante', opts: ['vingt et un heures cinquante', 'vingt heures cinquante'], tags: ['time-telling'], why: 'heure is feminine: vingt et une heures.' }
      ],
      replies: [
        { ctx: [{ s: 'Employé', fr: 'Le train part à dix-huit heures trente.' }], sit: 'Check the time back.', ans: 'Dix-huit heures trente ? Merci !', opts: ['Huit heures trente ? Merci !', 'Dix-huit ans ? Merci !'], uses: ['u6.part'] }
      ],
      speak: ['Le film commence à vingt heures trente.']
    },
    {
      id: 'u6.l5', kind: 'lesson', title: 'Les moments de la journée', topic: 'à + time; morning, evening; À quelle heure… ?',
      items: ['u6.matin', 'u6.apresmidi', 'u6.soir', 'u6.nuit', 'u6.amidi', 'u6.aquelleheure', 'u6.commence', 'u6.jedine', 'u6.ouvre'],
      conj: ['commencer'],
      clocks: [{ h: 9, m: 0 }, { h: 21, m: 0 }, { h: 6, m: 30 }],
      sentences: [
        { fr: 'À quelle heure commence le cours ?', en: 'What time does the class start?', uses: ['u6.aquelleheure', 'u6.commence'], distract: ['quel', 'commencez'] },
        { fr: 'Je dîne à vingt et une heures.', en: 'I have dinner at 9 pm.', uses: ['u6.jedine'], distract: ['dînes', 'au'] },
        { fr: 'Le restaurant ouvre à midi.', en: 'The restaurant opens at noon.', uses: ['u6.ouvre', 'u6.amidi'], distract: ['minuit', 'au'] }
      ],
      gaps: [
        { fr: 'Le cours commence ___ neuf heures.', ans: 'à', opts: ['en', 'au'], en: 'The class starts at nine.', uses: ['u6.commence'], tags: ['time-telling'] },
        { fr: 'Je dîne à 21 h. C’est le ___.', ans: 'soir', opts: ['matin', 'midi'], en: 'I have dinner at 9 pm. It’s the evening.', uses: ['u6.soir'] },
        { fr: 'Le café ouvre à 7 h. C’est le ___.', ans: 'matin', opts: ['soir', 'nuit'], en: 'The café opens at 7. It’s the morning.', uses: ['u6.matin'] },
        { fr: 'À quelle heure ___ le film ?', ans: 'commence', opts: ['commences', 'commencez'], en: 'What time does the film start?', uses: ['u6.aquelleheure'], tags: ['question-forms'] },
        { fr: 'À trois heures de l’___, je travaille.', ans: 'après-midi', opts: ['matin', 'nuit'], en: 'At three in the afternoon, I work.', uses: ['u6.apresmidi'] }
      ],
      chooses: [
        { en: 'Ask what time the train arrives.', ans: 'À quelle heure arrive le train ?', opts: ['Le train arrive à quelle arrive ?', 'Est-ce que heure le train ?'], uses: ['u6.aquelleheure'], tags: ['question-forms'] },
        { en: 'Ask what time dinner is.', ans: 'À quelle heure est le dîner ?', opts: ['À quelle heure dîne le film ?', 'Quelle est-il le dîner ?'], uses: ['u6.aquelleheure', 'u6.jedine'], tags: ['question-forms'] },
        { en: 'Ask what time the class starts.', ans: 'À quelle heure commence le cours ?', opts: ['Le cours commence à quelle commence ?', 'Quelle heure est le cours commence ?'], uses: ['u6.commence', 'u6.aquelleheure'], tags: ['question-forms'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'À quelle heure commence le film ?' }], ans: 'À vingt heures trente.', opts: ['Au cinéma.', 'Le soir, merci.'], uses: ['u6.aquelleheure'] },
        { ctx: [{ s: 'Sara', fr: 'On mange ensemble à midi ?' }], ans: 'Oui, à midi, parfait !', opts: ['Oui, à minuit, parfait !', 'Non, il est midi.'], uses: ['u6.amidi'] }
      ],
      speak: ['À quelle heure commence le cours ?', 'Le restaurant ouvre à midi.']
    },
    {
      id: 'u6.l6', kind: 'story', title: 'Histoire : le bus de sept heures', topic: 'Story: asking a stranger the time (guide §8.7)',
      items: ['u6.parfait', 'u6.jevousenprie', 'u6.boncours', 'u6.bus', 'u6.presqueenretard'],
      sentences: [
        { fr: 'Je vous en prie.', en: "You're welcome. (polite)", uses: ['u6.jevousenprie'], distract: ['te', 'prends'] },
        { fr: 'Le bus arrive à sept heures moins dix.', en: 'The bus arrives at ten to seven.', uses: ['u6.bus'], distract: ['et', 'six'] }
      ],
      replies: [
        { ctx: [{ s: 'Ali', fr: 'Merci beaucoup, madame !' }], sit: 'You are the lady.', ans: 'Je vous en prie. Bon cours !', opts: ['Pardon ?', 'Il est midi.'], uses: ['u6.jevousenprie', 'u6.boncours'] },
        { ctx: [{ s: 'Une dame', fr: 'Il est sept heures moins le quart.' }], sit: 'Your class starts at seven.', ans: 'Oh ! Je suis presque en retard !', opts: ['Parfait, je suis en avance !', 'Bonne nuit, madame !'], uses: ['u6.presqueenretard'] }
      ],
      story: {
        title: 'Pardon, madame…',
        lines: [
          { s: 'Ali', fr: 'Pardon, madame, quelle heure est-il ?', en: 'Excuse me, madam, what time is it?' },
          { s: 'Une dame', fr: 'Il est sept heures moins le quart.', en: "It's a quarter to seven." },
          { s: 'Ali', fr: 'Merci ! Mon cours commence à sept heures.', en: 'Thanks! My class starts at seven.' },
          { s: 'Une dame', fr: 'Ah, vous êtes presque en retard !', en: "Oh, you're almost late!" },
          { s: 'Ali', fr: 'Oui ! Et le bus arrive à quelle heure ?', en: 'Yes! And what time does the bus arrive?' },
          { s: 'Une dame', fr: 'Le bus arrive à sept heures moins dix.', en: 'The bus arrives at ten to seven.' },
          { s: 'Ali', fr: 'Parfait. Merci beaucoup, madame !', en: 'Perfect. Thank you very much, madam!' },
          { s: 'Une dame', fr: 'Je vous en prie. Bon cours !', en: "You're welcome. Have a good class!" }
        ],
        qs: [
          { q: 'Quelle heure est-il ?', ans: 'Sept heures moins le quart.', opts: ['Sept heures et quart.', 'Huit heures moins le quart.'], lines: [1] },
          { q: 'À quelle heure commence le cours ?', ans: 'À sept heures.', opts: ['À six heures.', 'À huit heures.'], lines: [2] },
          { q: 'À quelle heure arrive le bus ?', ans: 'À sept heures moins dix.', opts: ['À sept heures dix.', 'À six heures dix.'], lines: [5] }
        ]
      },
      speak: ['Je vous en prie. Bon cours !']
    },
    { id: 'u6.d2', kind: 'drill', title: 'Sprint : heure officielle', domain: 'time24' },
    { id: 'u6.cp', kind: 'checkpoint', title: 'Boss : dire l’heure' }
  ]
};

/* ============ UNIT 7 — Jours, mois et dates (guide §9) ============ */
const U7 = 'u7';
const DAYS = [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday']];
DAYS.forEach(([fr, en]) => I(U7, 'u7.' + fr, fr, en, N('m', { tags: ['dates'] })));
I(U7, 'u7.semaine', 'la semaine', 'the week', N('f'));
I(U7, 'u7.hier', 'hier', 'yesterday');
I(U7, 'u7.aujourdhui', "aujourd'hui", 'today');
const MONTHS1 = [['janvier', 'January'], ['fevrier', 'February', 'février'], ['mars', 'March'], ['avril', 'April'], ['mai', 'May'], ['juin', 'June']];
const MONTHS2 = [['juillet', 'July'], ['aout', 'August', 'août'], ['septembre', 'September'], ['octobre', 'October'], ['novembre', 'November'], ['decembre', 'December', 'décembre']];
[...MONTHS1, ...MONTHS2].forEach(([id, en, fr]) => I(U7, 'u7.' + id, fr || id, en, N('m', { tags: ['dates'] })));
I(U7, 'u7.mois', 'le mois', 'the month', N('m'));
I(U7, 'u7.annee', "l'année", 'the year', N('f'));
I(U7, 'u7.enmai', 'en mai', 'in May', { tags: ['dates'] });
I(U7, 'u7.printemps', 'le printemps', 'spring', N('m', { pic: '🌸', tags: ['seasons'] }));
I(U7, 'u7.ete', "l'été", 'summer', N('m', { pic: '🏖️', tags: ['seasons'] }));
I(U7, 'u7.automne', "l'automne", 'autumn', N('m', { pic: '🍂', tags: ['seasons'] }));
I(U7, 'u7.hiver', "l'hiver", 'winter', N('m', { pic: '⛄', tags: ['seasons'] }));

I(U7, 'u7.premierjanvier', 'le premier janvier', '1 January', { tags: ['dates'] });
I(U7, 'u7.quatorzefevrier', 'le quatorze février', '14 February', { tags: ['dates'] });
I(U7, 'u7.vingtcinqdec', 'le vingt-cinq décembre', '25 December', { tags: ['dates'] });
I(U7, 'u7.quelledate', "Quelle est la date aujourd'hui ?", "What's the date today?");
I(U7, 'u7.cestle', "Aujourd'hui, c'est le quinze avril.", 'Today is 15 April.', { tags: ['dates'] });
I(U7, 'u7.queljour', 'Quel jour sommes-nous ?', 'What day is it today?');
I(U7, 'u7.sommeslundi', 'Nous sommes lundi.', "It's Monday.");
I(U7, 'u7.date', 'la date', 'the date', N('f', { pic: '📅' }));

I(U7, 'u7.anniversaire', "l'anniversaire", 'the birthday', N('m', { pic: '🎂' }));
I(U7, 'u7.quand', 'Quand est ton anniversaire ?', 'When is your birthday?', { tags: ['question-words'] });
I(U7, 'u7.monanniv', 'Mon anniversaire est le vingt et un mars.', 'My birthday is on 21 March.', { tags: ['dates'] });
I(U7, 'u7.noel', 'Noël', 'Christmas', N('m', { pic: '🎄' }));
I(U7, 'u7.norouz', 'Norouz', 'Nowruz (Iranian New Year)', N('m', { pic: '🌱' }));
I(U7, 'u7.nouvelan', 'le Nouvel An', 'New Year', N('m', { pic: '🎆' }));
I(U7, 'u7.saisonpref', 'Quelle est ta saison préférée ?', "What's your favourite season?");
I(U7, 'u7.parceque', 'parce que', 'because');
I(U7, 'u7.douzemois', 'Il y a douze mois.', 'There are twelve months.');

I(U7, 'u7.genial', 'Génial !', 'Great! / Brilliant!');
I(U7, 'u7.joli', "C'est joli.", "It's pretty.");
I(U7, 'u7.feuilles', 'Les feuilles tombent.', 'The leaves fall.');
I(U7, 'u7.jepreferes', 'Je préfère le printemps.', 'I prefer spring.');

const unit7 = {
  id: 'u7', title: 'Jours, mois et dates', emoji: '📅', topic: 'Days, months, seasons, dates and birthdays',
  can: 'Je peux dire le jour, le mois, la saison et la date, et parler d’un anniversaire.',
  classRef: 'Classe : unité 9 (8 oct.) · devoir Blank 12',
  guide: {
    notes: [
      'Days and months take no capital letter in French: lundi, mars. hier, aujourd’hui, demain.',
      'Seasons (§9.1): au printemps, but en été, en automne, en hiver.',
      'Dates (§9.3): le premier janvier, then the normal number: le quatorze février, le vingt-cinq décembre. (The class slide also shows ordinals — guide marks this « à vérifier »; the app uses the workbook form.)',
      'July to December are in Les saisons, with the four seasons. This lesson stops at June on purpose.',
      'Questions (§9.4): Quelle est la date aujourd’hui ? · Quel jour sommes-nous ? — Nous sommes lundi. · Quand est ton anniversaire ?',
      'Oral prompts (§9.5) are speak-it lines. Date ordinals (le deuxième…) stay out of the questions: guide §23.2 marks them « à vérifier ».'
    ],
    edito: 'Édito A1 — unité 5 (chapter reference only).'
  },
  nodes: [
    {
      id: 'u7.l1', kind: 'lesson', title: 'Les jours', topic: 'Days of the week, today, yesterday',
      items: ['u7.lundi', 'u7.mardi', 'u7.mercredi', 'u7.jeudi', 'u7.vendredi', 'u7.samedi', 'u7.dimanche', 'u7.semaine', 'u7.hier', 'u7.aujourdhui'],
      sentences: [
        { fr: "Aujourd'hui, c'est lundi.", en: "Today is Monday.", uses: ['u7.aujourdhui', 'u7.lundi'], distract: ['mardi', 'hier'] },
        { fr: "Demain, c'est samedi !", en: "Tomorrow is Saturday!", uses: ['u7.samedi'], distract: ['dimanche', 'hier'] },
        { fr: 'Le cours est le mardi et le jeudi.', en: 'The class is on Tuesdays and Thursdays.', uses: ['u7.mardi', 'u7.jeudi'], distract: ['lundi', 'les'] }
      ],
      gaps: [
        { fr: "Aujourd'hui, c'est lundi. Demain, c'est ___.", ans: 'mardi', opts: ['dimanche', 'mercredi'], en: "Today is Monday. Tomorrow is Tuesday.", uses: ['u7.mardi'] },
        { fr: "Aujourd'hui, c'est vendredi. Demain, c'est ___.", ans: 'samedi', opts: ['jeudi', 'dimanche'], en: "Today is Friday. Tomorrow is Saturday.", uses: ['u7.vendredi', 'u7.samedi'] },
        { fr: 'Après mercredi, c’est ___.', ans: 'jeudi', opts: ['mardi', 'vendredi'], en: 'After Wednesday comes Thursday.', uses: ['u7.mercredi', 'u7.jeudi'] },
        { fr: 'Il y a sept jours dans une ___.', ans: 'semaine', opts: ['année', 'heure'], en: 'There are seven days in a week.', uses: ['u7.semaine'] }
      ],
      speak: ["Aujourd'hui, c'est lundi.", "Demain, c'est samedi !"]
    },
    {
      id: 'u7.l2', kind: 'lesson', title: 'Janvier à juin', topic: 'Months 1–6; le mois, l’année; en + month',
      items: ['u7.janvier', 'u7.fevrier', 'u7.mars', 'u7.avril', 'u7.mai', 'u7.juin', 'u7.mois', 'u7.annee', 'u7.enmai'],
      sentences: [
        { fr: 'Le cours commence en janvier.', en: 'The class starts in January.', uses: ['u7.janvier'], distract: ['au', 'février'] },
        { fr: 'Nous sommes en février.', en: "It's February.", uses: ['u7.fevrier'], distract: ['au', 'mars'] },
        { fr: 'Il y a douze mois dans une année.', en: 'There are twelve months in a year.', uses: ['u7.mois', 'u7.annee'], distract: ['onze', 'ans'] }
      ],
      gaps: [
        { fr: 'Le premier mois de l’année, c’est ___.', ans: 'janvier', opts: ['juin', 'mai'], en: 'The first month of the year is January.', uses: ['u7.janvier'] },
        { fr: 'Après mars, c’est ___.', ans: 'avril', opts: ['février', 'mai'], en: 'After March comes April.', uses: ['u7.avril'] },
        { fr: 'Le cours finit ___ juin.', ans: 'en', opts: ['au', 'à la'], en: 'The class ends in June.', uses: ['u7.juin'], tags: ['dates'] },
        { fr: 'Mai est le ___ mois de l’année.', ans: 'cinquième', opts: ['quatrième', 'sixième'], en: 'May is the fifth month of the year.', uses: ['u7.mai'] }
      ],
      speak: ['Le cours commence en janvier.']
    },
    {
      id: 'u7.l3', kind: 'lesson', title: 'Les saisons', topic: 'Months 7–12 and the four seasons',
      items: ['u7.juillet', 'u7.aout', 'u7.septembre', 'u7.octobre', 'u7.novembre', 'u7.decembre', 'u7.printemps', 'u7.ete', 'u7.automne', 'u7.hiver'],
      sentences: [
        { fr: 'Il fait froid en hiver.', en: "It's cold in winter.", uses: ['u7.hiver'], distract: ['au', 'chaud'] },
        { fr: 'En été, il fait chaud.', en: "In summer, it's hot.", uses: ['u7.ete'], distract: ['au', 'froid'] },
        { fr: "L'automne, c'est septembre, octobre et novembre.", en: 'Autumn is September, October and November.', uses: ['u7.automne', 'u7.septembre', 'u7.octobre', 'u7.novembre'], distract: ['décembre', 'en'] },
        { fr: 'Les fleurs poussent au printemps.', en: 'Flowers grow in spring.', uses: ['u7.printemps'], distract: ['en', 'été'] }
      ],
      gaps: [
        { fr: 'Mon anniversaire est ___ printemps.', ans: 'au', opts: ['en', 'à la'], en: 'My birthday is in spring.', uses: ['u7.printemps'], tags: ['seasons'] },
        { fr: 'Les vacances sont ___ été.', ans: 'en', opts: ['au', 'à'], en: 'The holidays are in summer.', uses: ['u7.ete'], tags: ['seasons'] },
        { fr: 'Noël est en ___.', ans: 'décembre', opts: ['juillet', 'août'], en: 'Christmas is in December.', uses: ['u7.decembre'] },
        { fr: 'Les feuilles tombent en ___.', ans: 'automne', opts: ['été', 'printemps'], en: 'Leaves fall in autumn.', uses: ['u7.automne'] },
        { fr: 'Juillet et ___ sont en été.', ans: 'août', opts: ['octobre', 'janvier'], en: 'July and August are in summer.', uses: ['u7.juillet', 'u7.aout'] }
      ],
      sorts: [{
        q: 'au ou en ?', buckets: ['au', 'en'], tags: ['seasons'],
        cards: [{ t: '… printemps', b: 0 }, { t: '… été', b: 1 }, { t: '… hiver', b: 1 }, { t: '… automne', b: 1 }, { t: '… juillet', b: 1 }, { t: '… novembre', b: 1 }],
        uses: ['u7.printemps', 'u7.ete', 'u7.hiver', 'u7.automne']
      }],
      speak: ['Il fait froid en hiver.', 'En été, il fait chaud.']
    },
    { id: 'u7.d1', kind: 'drill', title: 'Sprint : jours et mois', domain: 'calwords' },
    {
      id: 'u7.l4', kind: 'lesson', title: 'Les dates', topic: 'le premier, le quatorze…; asking the date', unlocks: ['dates'],
      items: ['u7.premierjanvier', 'u7.quatorzefevrier', 'u7.vingtcinqdec', 'u7.quelledate', 'u7.cestle', 'u7.queljour', 'u7.sommeslundi', 'u7.date'],
      dates: [{ d: 1, m: 0 }, { d: 14, m: 1 }, { d: 25, m: 11 }, { d: 15, m: 3 }, { d: 21, m: 2 }, { d: 8, m: 4, wd: true }, { d: 31, m: 9 }],
      sentences: [
        { fr: "Quelle est la date aujourd'hui ?", en: "What's the date today?", uses: ['u7.quelledate'], distract: ['quel', 'jour'] },
        { fr: 'Nous sommes jeudi.', en: "It's Thursday.", uses: ['u7.sommeslundi'], distract: ['sont', 'mardi'] },
        { fr: "Aujourd'hui, c'est le premier janvier.", en: 'Today is 1 January.', uses: ['u7.premierjanvier'], distract: ['un', 'en'] }
      ],
      gaps: [
        { fr: 'Aujourd’hui, c’est le ___ mars.', ans: 'premier', opts: ['un', 'une'], en: 'Today is 1 March.', uses: ['u7.premierjanvier'], tags: ['dates'], why: 'Only the 1st is different: le premier.' },
        { fr: 'Quel jour ___-nous ?', ans: 'sommes', opts: ['est', 'avons'], en: 'What day is it today?', uses: ['u7.queljour'] },
        { fr: 'Noël, c’est le ___ décembre.', ans: 'vingt-cinq', opts: ['vingt-cinquième', 'vingt et cinq'], en: 'Christmas is on 25 December.', uses: ['u7.vingtcinqdec'], tags: ['dates'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Quel jour sommes-nous ?' }], ans: 'Nous sommes jeudi.', opts: ['Nous sommes en mai.', 'Il est jeudi heures.'], uses: ['u7.queljour', 'u7.sommeslundi'] },
        { ctx: [{ s: 'Prof', fr: "Quelle est la date aujourd'hui ?" }], ans: "C'est le quinze avril.", opts: ['Il est quinze heures.', "C'est le quinze heures."], uses: ['u7.quelledate', 'u7.cestle'] }
      ],
      speak: ["Quelle est la date aujourd'hui ?"]
    },
    {
      id: 'u7.l5', kind: 'lesson', title: 'Fêtes et anniversaires', topic: 'Birthdays, Nowruz, Christmas; quand, parce que',
      items: ['u7.anniversaire', 'u7.quand', 'u7.monanniv', 'u7.noel', 'u7.norouz', 'u7.nouvelan', 'u7.saisonpref', 'u7.parceque', 'u7.douzemois'],
      dates: [{ d: 21, m: 2 }, { d: 22, m: 7 }, { d: 14, m: 7 }],
      sentences: [
        { fr: 'Mon anniversaire est le vingt et un mars.', en: 'My birthday is on 21 March. (Ali)', uses: ['u7.monanniv'], distract: ['premier', 'en'] },
        { fr: "Noël, c'est le vingt-cinq décembre.", en: 'Christmas is on 25 December.', uses: ['u7.noel'], distract: ['premier', 'en'] },
        { fr: "Ma saison préférée, c'est le printemps.", en: 'My favourite season is spring.', uses: ['u7.saisonpref'], distract: ['été', 'mon'] }
      ],
      gaps: [
        { fr: '___ est ton anniversaire ?', ans: 'Quand', opts: ['Où', 'Combien'], en: 'When is your birthday?', uses: ['u7.quand'], tags: ['question-words'] },
        { fr: 'Norouz, c’est le premier jour du ___.', ans: 'printemps', opts: ['hiver', 'automne'], en: 'Nowruz is the first day of spring.', uses: ['u7.norouz'] },
        { fr: 'Il y a ___ mois dans une année.', ans: 'douze', opts: ['deux', 'treize'], en: 'There are twelve months in a year.', uses: ['u7.douzemois'] },
        { fr: "J'aime l'automne ___ les feuilles tombent.", ans: 'parce que', opts: ['quand', 'où'], en: 'I like autumn because the leaves fall.', uses: ['u7.parceque'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Quand est ton anniversaire ?' }], ans: 'Le vingt et un mars.', opts: ['À huit heures.', 'Au printemps, merci.'], uses: ['u7.quand'] },
        { ctx: [{ s: 'Marc', fr: 'Quelle est ta saison préférée ?' }], ans: "Le printemps, parce que c'est Norouz.", opts: ['Le lundi, parce que je travaille.', "À midi, parce que j'ai faim."], uses: ['u7.saisonpref', 'u7.parceque', 'u7.norouz'] }
      ],
      speak: ['Mon anniversaire est le vingt et un mars.', "Ma saison préférée, c'est l'automne.", 'En hiver, il fait froid.']
    },
    {
      id: 'u7.l6', kind: 'story', title: 'Histoire : un anniversaire au printemps', topic: 'Story: birthdays and seasons (guide §9.7)',
      items: ['u7.genial', 'u7.joli', 'u7.feuilles', 'u7.jepreferes'],
      sentences: [
        { fr: 'Je préfère le printemps.', en: 'I prefer spring.', uses: ['u7.jepreferes'], distract: ['préfères', 'été'] },
        { fr: 'Les feuilles tombent.', en: 'The leaves fall.', uses: ['u7.feuilles'], distract: ['tombe', 'la'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Moi, mon anniversaire est le quatorze août.' }], ans: 'En été ! Génial !', opts: ['En hiver ! Génial !', 'Au printemps ! Génial !'], uses: ['u7.genial'] }
      ],
      story: {
        title: 'Ton anniversaire, Ali ?',
        lines: [
          { s: 'Léa', fr: 'Ali, quand est ton anniversaire ?', en: 'Ali, when is your birthday?' },
          { s: 'Ali', fr: 'Mon anniversaire est le vingt et un mars.', en: 'My birthday is on 21 March.' },
          { s: 'Léa', fr: 'Le premier jour du printemps !', en: 'The first day of spring!' },
          { s: 'Ali', fr: "Oui, et c'est aussi Norouz, le Nouvel An iranien.", en: "Yes, and it's also Nowruz, the Iranian New Year." },
          { s: 'Léa', fr: 'Génial ! Moi, mon anniversaire est le quatorze août.', en: 'Great! My birthday is on 14 August.' },
          { s: 'Ali', fr: 'En été ! Quelle est ta saison préférée ?', en: "In summer! What's your favourite season?" },
          { s: 'Léa', fr: "L'automne, parce que les feuilles tombent. C'est joli.", en: "Autumn, because the leaves fall. It's pretty." },
          { s: 'Ali', fr: 'Moi, je préfère le printemps.', en: 'I prefer spring.' }
        ],
        qs: [
          { q: "Quand est l'anniversaire d'Ali ?", ans: 'Le vingt et un mars.', opts: ['Le quatorze août.', 'Le premier mars.'], lines: [1] },
          { q: 'Quelle est la saison préférée de Léa ?', ans: "L'automne.", opts: ['Le printemps.', "L'été."], lines: [6] },
          { q: "Qu'est-ce que Norouz ?", ans: 'Le Nouvel An iranien.', opts: ['Un anniversaire français.', 'Un jour de cours.'], lines: [3] }
        ]
      },
      speak: ['Je préfère le printemps.']
    },
    { id: 'u7.d2', kind: 'drill', title: 'Sprint : les dates', domain: 'dates' },
    { id: 'u7.cp', kind: 'checkpoint', title: 'Boss : jours et dates' }
  ]
};

/* ============ UNIT 8 — Rendez-vous et sorties (guide §10) ============ */
const U8 = 'u8';
I(U8, 'u8.rdv', 'le rendez-vous', 'the appointment', N('m', { pic: '📆' }));
I(U8, 'u8.jevoudrais', 'Je voudrais…', "I'd like… (polite)");
I(U8, 'u8.prendrerdv', 'Je voudrais prendre un rendez-vous.', "I'd like to make an appointment.");
I(U8, 'u8.pourmardi', 'pour mardi', 'for Tuesday', { tags: ['rdv-pour'] });
I(U8, 'u8.possible', 'Est-ce possible ?', 'Is it possible?');
I(U8, 'u8.cestpossible', "Oui, c'est possible.", "Yes, that's possible.");
I(U8, 'u8.paspossible', "Non, désolé, ce n'est pas possible.", "No, sorry, that's not possible.", { tags: ['neg-ne-pas'] });
I(U8, 'u8.votrenom', "Votre nom, s'il vous plaît ?", 'Your name, please?');
I(U8, 'u8.cestnote', "C'est noté.", "It's noted. / Done.");
I(U8, 'u8.cabinet', 'le cabinet', "the doctor's practice", N('m'));

I(U8, 'u8.disponible', 'disponible', 'available');
I(U8, 'u8.etesvous', 'Êtes-vous disponible ?', 'Are you available? (polite)', { grp: 'dispo' });
I(U8, 'u8.tuesdispo', 'Tu es dispo ?', 'Are you free? (casual)', { grp: 'dispo' });
I(U8, 'u8.suisdispo', 'Oui, je suis disponible.', "Yes, I'm available.");
I(U8, 'u8.passdispo', 'Non, je ne suis pas dispo.', "No, I'm not free. (casual)", { tags: ['neg-ne-pas'] });
I(U8, 'u8.malheureusement', 'malheureusement', 'unfortunately');
I(U8, 'u8.apartirde', 'à partir de dix-huit heures', 'from 6 pm onwards');
I(U8, 'u8.jetermine', 'Je termine le travail à dix-huit heures.', 'I finish work at 6 pm.');
I(U8, 'u8.desole', 'Désolé.', 'Sorry.');
I(U8, 'u8.jesuispasdispo', 'Je ne suis pas disponible.', "I'm not available.", { tags: ['neg-ne-pas'], say: 'Je ne suis pas disponible' });

I(U8, 'u8.dentiste', 'le dentiste', 'the dentist', N('m', { pic: '🦷' }));
I(U8, 'u8.secretaire', 'la secrétaire', 'the receptionist (woman)', N('f'));
I(U8, 'u8.repousser', 'repousser mon rendez-vous', 'to postpone my appointment');
I(U8, 'u8.avancer', 'avancer mon rendez-vous', 'to bring my appointment forward');
I(U8, 'u8.annuler', 'annuler mon rendez-vous', 'to cancel my appointment');
I(U8, 'u8.probleme', "J'ai un problème avec mon rendez-vous.", 'I have a problem with my appointment.');
I(U8, 'u8.uninstant', 'Un instant, je regarde.', "One moment, I'll check.");
I(U8, 'u8.dure', 'Combien de temps dure le rendez-vous ?', 'How long does the appointment last?');
I(U8, 'u8.demiheure', 'une demi-heure', 'half an hour', N('f'));

I(U8, 'u8.telephone', 'le téléphone', 'the telephone', N('m', { pic: '☎️' }));
I(U8, 'u8.allo', 'Allô ?', 'Hello? (on the phone)', { pic: '📞' });
I(U8, 'u8.appareil', "Madame Léon à l'appareil.", 'Madame Léon speaking.');
I(U8, 'u8.parlera', 'Est-il possible de parler à monsieur Pirard ?', 'May I speak to Mr Pirard?');
I(U8, 'u8.nequittezpas', 'Ne quittez pas.', 'Hold the line.');
I(U8, 'u8.absent', 'Il est absent pour le moment.', "He's not in at the moment.");
I(U8, 'u8.rappeler', 'Je peux rappeler plus tard ?', 'Can I call back later?');
I(U8, 'u8.message', 'laisser un message', 'to leave a message');
I(U8, 'u8.entendu', 'Entendu.', 'Understood. / All right.');
I(U8, 'u8.passe', 'Je vous le passe.', "I'll put you through.");

I(U8, 'u8.musee', 'le musée', 'the museum', N('m', { pic: '🏛️' }));
I(U8, 'u8.resto', 'le resto', 'the restaurant (casual)', N('m', { pic: '🍽️' }));
I(U8, 'u8.balade', 'On fait une balade ?', 'Shall we go for a walk?', { pic: '🚶' });
I(U8, 'u8.avecplaisir', 'Avec plaisir !', 'With pleasure!', { grp: 'accept' });
I(U8, 'u8.biensur', 'Bien sûr !', 'Of course!', { grp: 'accept' });
I(U8, 'u8.daccord', "Elle est d'accord.", 'She agrees.');
I(U8, 'u8.onsevoit', 'On se voit mercredi ?', 'Shall we meet on Wednesday?');
I(U8, 'u8.vers', 'vers vingt heures', 'around 8 pm');
I(U8, 'u8.devant', 'devant le cinéma', 'in front of the cinema', { pic: '🎬' });
I(U8, 'u8.pasdeprobleme', 'Pas de problème !', 'No problem!');

I(U8, 'u8.cabinetdu', 'Cabinet du docteur Martin, bonjour !', "Dr Martin's practice, hello!");
I(U8, 'u8.cestparfait', "Oui, c'est parfait.", "Yes, that's perfect.");
I(U8, 'u8.rdvmercredi', 'Rendez-vous pour mercredi à dix-huit heures trente.', 'Appointment for Wednesday at 6:30 pm.', { tags: ['rdv-pour'] });

const unit8 = {
  id: 'u8', title: 'Rendez-vous et sorties', emoji: '📞', topic: 'Booking, moving and cancelling appointments; the phone; going out',
  can: 'Je peux prendre, changer et annuler un rendez-vous, téléphoner, et organiser une sortie.',
  classRef: 'Classe : unité 10 (11–14 oct.) · devoir Blank 14',
  guide: {
    notes: [
      'Polite request (§10.1): Je voudrais prendre un rendez-vous, s’il vous plaît. A day: un rendez-vous pour mardi (not de mardi).',
      'Est-ce possible ? → Oui, c’est possible. / Non, désolé, ce n’est pas possible. · Êtes-vous disponible ? (casual: Tu es dispo ?)',
      'Negation (§10.1): je ne suis pas dispo — pas comes right after the verb, never « je ne suis dispo pas ».',
      'Change it (§10.2): repousser (later), avancer (earlier), annuler (cancel) mon rendez-vous.',
      'Phone (§10.3): Allô ? · … à l’appareil · Ne quittez pas · Il est absent · laisser un message.',
      'Going out (§10.4): On va au cinéma / au musée / au resto ? (à + le = au) · Avec plaisir ! · Désolé, je ne suis pas dispo.'
    ],
    edito: 'Édito A1 — unités 6 et 8 (chapter references only).'
  },
  nodes: [
    {
      id: 'u8.l1', kind: 'lesson', title: 'Au secrétariat', topic: 'Booking politely: je voudrais, pour + day',
      items: ['u8.rdv', 'u8.jevoudrais', 'u8.prendrerdv', 'u8.pourmardi', 'u8.possible', 'u8.cestpossible', 'u8.paspossible', 'u8.votrenom', 'u8.cestnote', 'u8.cabinet'],
      conj: ['vouloir'],
      sentences: [
        { fr: 'Je voudrais un rendez-vous pour mardi.', en: "I'd like an appointment for Tuesday.", uses: ['u8.jevoudrais', 'u8.pourmardi', 'u8.rdv'], distract: ['de', 'veux'] },
        { fr: "Oui, c'est possible.", en: "Yes, that's possible.", uses: ['u8.cestpossible'], distract: ['ne', 'pas'] },
        { fr: 'Mardi à dix heures, est-ce possible ?', en: 'Tuesday at ten, is that possible?', uses: ['u8.possible'], distract: ['heure', 'au'] }
      ],
      gaps: [
        { fr: 'Je voudrais un rendez-vous ___ lundi.', ans: 'pour', opts: ['de', 'en'], en: "I'd like an appointment for Monday.", uses: ['u8.pourmardi'], tags: ['rdv-pour'] },
        { fr: 'Je ___ prendre un rendez-vous.', ans: 'voudrais', opts: ['voudrait', 'voudrez'], en: "I'd like to make an appointment.", uses: ['u8.jevoudrais'] },
        { fr: "Non, désolé, ce n'est ___ possible.", ans: 'pas', opts: ['ne', 'de'], en: "No, sorry, it's not possible.", uses: ['u8.paspossible'], tags: ['neg-ne-pas'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Cabinet du docteur Martin, bonjour !' }], ans: 'Bonjour, madame. Je voudrais prendre un rendez-vous.', opts: ['Salut ! Ça va ?', 'Au revoir, madame.'], uses: ['u8.prendrerdv'] },
        { ctx: [{ s: 'Secrétaire', fr: "Votre nom, s'il vous plaît ?" }], ans: 'Ali Nikkhah.', opts: ['Mardi à dix heures.', "C'est noté."], uses: ['u8.votrenom'] },
        { ctx: [{ s: 'Ali', fr: 'Mardi à dix heures, est-ce possible ?' }], sit: 'You are the receptionist; Tuesday is free.', ans: "Oui, c'est possible. C'est noté.", opts: ["Non, c'est possible.", 'Oui, je voudrais.'], uses: ['u8.cestnote', 'u8.cestpossible'] }
      ],
      speak: ["Je voudrais prendre un rendez-vous, s'il vous plaît."]
    },
    {
      id: 'u8.l2', kind: 'lesson', title: 'Disponible ?', topic: 'Availability; je ne suis pas dispo',
      items: ['u8.disponible', 'u8.etesvous', 'u8.tuesdispo', 'u8.suisdispo', 'u8.passdispo', 'u8.jesuispasdispo', 'u8.malheureusement', 'u8.apartirde', 'u8.jetermine', 'u8.desole'],
      times24: [{ h: 18, m: 30 }, { h: 18, m: 0 }],
      sentences: [
        { fr: 'Je ne suis pas disponible mardi.', en: "I'm not available on Tuesday.", uses: ['u8.jesuispasdispo', 'u8.disponible'], distract: ['es', 'lundi'] },
        { fr: 'Êtes-vous disponible à dix-huit heures ?', en: 'Are you available at 6 pm?', uses: ['u8.etesvous'], distract: ['es', 'au'] },
        { fr: 'Malheureusement, je travaille.', en: "Unfortunately, I'm working.", uses: ['u8.malheureusement'], distract: ['travailles', 'ne'] }
      ],
      chooses: [
        { en: "No, I'm not available.", ans: 'Non, je ne suis pas disponible.', opts: ['Non, je ne suis disponible pas.', 'Non, je suis pas disponible.'], uses: ['u8.jesuispasdispo'], tags: ['neg-ne-pas'] },
        { en: "No, I'm not free. (casual)", ans: 'Non, je ne suis pas dispo.', opts: ['Non, je ne suis dispo pas.', 'Non, je pas suis dispo.'], uses: ['u8.passdispo'], tags: ['neg-ne-pas'] }
      ],
      gaps: [
        { fr: 'Je ne suis ___ dispo.', ans: 'pas', opts: ['de', 'ne'], en: "I'm not free.", uses: ['u8.passdispo'], tags: ['neg-ne-pas'] },
        { fr: '___ partir de dix-huit heures.', ans: 'À', opts: ['Au', 'De'], en: 'From 6 pm onwards.', uses: ['u8.apartirde'] },
        { fr: 'Je ___ le travail à dix-huit heures.', ans: 'termine', opts: ['termines', 'terminez'], en: 'I finish work at 6 pm.', uses: ['u8.jetermine'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Êtes-vous disponible à dix-huit heures ?' }], ans: 'Non, malheureusement, je termine le travail à dix-huit heures.', opts: ['Oui, je suis désolé.', 'Non, je suis disponible.'], uses: ['u8.etesvous', 'u8.malheureusement', 'u8.jetermine'] },
        { ctx: [{ s: 'Annie', fr: 'Tu es dispo mercredi ?' }], ans: 'Oui, je suis dispo !', opts: ['Oui, je ne suis pas dispo.', 'Non, je suis dispo.'], uses: ['u8.tuesdispo'] },
        { ctx: [{ s: 'Léa', fr: 'On va au café à midi ?' }], sit: "You can't.", ans: 'Désolé, je ne suis pas dispo.', opts: ['Avec plaisir, je ne suis pas dispo.', 'Oui, désolé.'], uses: ['u8.desole', 'u8.passdispo'] }
      ],
      speak: ['Je ne suis pas disponible.', 'Non, je ne suis pas dispo.']
    },
    {
      id: 'u8.l3', kind: 'lesson', title: 'Changer un rendez-vous', topic: 'Postpone, bring forward, cancel',
      items: ['u8.dentiste', 'u8.secretaire', 'u8.repousser', 'u8.avancer', 'u8.annuler', 'u8.probleme', 'u8.uninstant', 'u8.dure', 'u8.demiheure'],
      sentences: [
        { fr: "J'aimerais repousser mon rendez-vous.", en: "I'd like to postpone my appointment.", uses: ['u8.repousser'], distract: ['avancer', 'ma'] },
        { fr: 'Je voudrais annuler mon rendez-vous.', en: "I'd like to cancel my appointment.", uses: ['u8.annuler'], distract: ['repousser', 'ma'] },
        { fr: 'Un instant, je regarde.', en: "One moment, I'll check.", uses: ['u8.uninstant'], distract: ['regardes', 'une'] }
      ],
      gaps: [
        { fr: 'Je voudrais ___ mon rendez-vous.', ans: 'annuler', opts: ['avancer', 'repousser'], en: "I'd like to cancel my appointment.", uses: ['u8.annuler'] },
        { fr: 'Je voudrais ___ mon rendez-vous à neuf heures.', ans: 'avancer', opts: ['annuler', 'repousser'], en: "I'd like to bring my appointment forward to nine.", uses: ['u8.avancer'] },
        { fr: 'Le rendez-vous dure une ___-heure.', ans: 'demi', opts: ['demie', 'demis'], en: 'The appointment lasts half an hour.', uses: ['u8.demiheure'], tags: ['time-telling'], why: 'Before the noun, demi never changes: une demi-heure.' },
        { fr: 'Je vais chez le ___ : j’ai mal aux dents.', ans: 'dentiste', opts: ['secrétaire', 'cabinet'], en: "I'm going to the dentist's: my teeth hurt.", uses: ['u8.dentiste'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Un instant, je regarde. Jeudi à quinze heures ?' }], ans: 'Oui, parfait. Merci !', opts: ["Oui, désolé, ce n'est pas possible.", 'Non, parfait, merci !'], uses: ['u8.uninstant'] },
        { ctx: [{ s: 'Patient', fr: "J'ai un problème avec mon rendez-vous." }], sit: 'You are the receptionist.', ans: 'Un instant, je regarde.', opts: ['Ne quittez pas mon rendez-vous.', 'Bon appétit !'], uses: ['u8.probleme', 'u8.uninstant'] },
        { ctx: [{ s: 'Ali', fr: 'Combien de temps dure le rendez-vous ?' }], ans: 'Une demi-heure.', opts: ['À dix heures.', 'Mardi.'], uses: ['u8.dure', 'u8.demiheure'] }
      ],
      speak: ["J'ai un problème avec mon rendez-vous."]
    },
    { id: 'u8.d1', kind: 'drill', title: 'Sprint : répondre poliment', domain: 'rdv' },
    {
      id: 'u8.l4', kind: 'lesson', title: 'Allô ?', topic: 'Phone formulas',
      items: ['u8.telephone', 'u8.allo', 'u8.appareil', 'u8.parlera', 'u8.nequittezpas', 'u8.absent', 'u8.rappeler', 'u8.message', 'u8.entendu', 'u8.passe'],
      conj: ['pouvoir'],
      sentences: [
        { fr: 'Ne quittez pas, je vous le passe.', en: "Hold the line, I'll put you through.", uses: ['u8.nequittezpas', 'u8.passe'], distract: ['quitte', 'la'] },
        { fr: 'Il est absent pour le moment.', en: "He's not in at the moment.", uses: ['u8.absent'], distract: ['a', 'par'] },
        { fr: 'Je peux laisser un message ?', en: 'Can I leave a message?', uses: ['u8.message'], distract: ['peut', 'une'] },
        { fr: 'Allô ? Je suis au téléphone.', en: "Hello? I'm on the phone.", uses: ['u8.telephone', 'u8.allo'], distract: ['message', 'absent'] }
      ],
      gaps: [
        { fr: "Madame Léon à l'___.", ans: 'appareil', opts: ['allô', 'absent'], en: 'Madame Léon speaking.', uses: ['u8.appareil'] },
        { fr: 'Je ___ rappeler plus tard ?', ans: 'peux', opts: ['peut', 'pouvez'], en: 'Can I call back later?', uses: ['u8.rappeler'] },
        { fr: 'Ne ___ pas.', ans: 'quittez', opts: ['quitte', 'quittons'], en: 'Hold the line.', uses: ['u8.nequittezpas'] }
      ],
      replies: [
        { ctx: [{ s: 'Standard', fr: 'Monsieur Pirard est absent pour le moment.' }], ans: 'Je peux laisser un message ?', opts: ['Ne quittez pas.', 'Je vous le passe.'], uses: ['u8.absent', 'u8.message'] },
        { ctx: [{ s: 'Ali', fr: 'Je rappelle demain à dix heures.' }], sit: 'You are the receptionist.', ans: 'Entendu. Bonne journée !', opts: ['Allô ?', 'Ne quittez pas.'], uses: ['u8.entendu'] },
        { ctx: [{ s: 'Standard', fr: 'Allô ?' }], ans: 'Est-il possible de parler à monsieur Pirard ?', opts: ['Il est absent pour le moment.', 'Entendu.'], uses: ['u8.allo', 'u8.parlera'] }
      ],
      speak: ["Allô ? Madame Léon à l'appareil."]
    },
    {
      id: 'u8.l5', kind: 'lesson', title: 'On sort ?', topic: 'Suggesting, accepting and refusing an outing',
      items: ['u8.musee', 'u8.resto', 'u8.balade', 'u8.avecplaisir', 'u8.biensur', 'u8.daccord', 'u8.onsevoit', 'u8.vers', 'u8.devant', 'u8.pasdeprobleme'],
      sentences: [
        { fr: 'On va au musée samedi ?', en: 'Shall we go to the museum on Saturday?', uses: ['u8.musee'], distract: ['à', 'le'] },
        { fr: 'Rendez-vous vers vingt heures devant le cinéma.', en: "Let's meet around 8 pm in front of the cinema.", uses: ['u8.vers', 'u8.devant'], distract: ['au', 'heure'] },
        { fr: "Oui, elle est d'accord.", en: 'Yes, she agrees.', uses: ['u8.daccord'], distract: ['a', 'es'] }
      ],
      gaps: [
        { fr: 'On va ___ resto ce soir ?', ans: 'au', opts: ['à le', 'à la'], en: 'Shall we go to the restaurant tonight?', uses: ['u8.resto'], tags: ['contraction-a'] },
        { fr: 'On va ___ musée ?', ans: 'au', opts: ['à le', 'à la'], en: 'Shall we go to the museum?', uses: ['u8.musee'], tags: ['contraction-a'] },
        { fr: 'Rendez-vous ___ le cinéma.', ans: 'devant', opts: ['vers', 'pour'], en: 'Meet in front of the cinema.', uses: ['u8.devant'] },
        { fr: 'On se ___ mercredi ?', ans: 'voit', opts: ['voir', 'vois'], en: 'Shall we meet on Wednesday?', uses: ['u8.onsevoit'] }
      ],
      replies: [
        { ctx: [{ s: 'Annie', fr: 'Es-tu disponible mercredi pour une sortie resto ?' }], ans: 'Oui, avec plaisir !', opts: ['Non, avec plaisir !', 'Oui, je ne suis pas dispo.'], uses: ['u8.avecplaisir'] },
        { ctx: [{ s: 'Ludo', fr: 'Mais à quelle heure ?' }], ans: 'Vers vingt heures, devant le resto.', opts: ['Mercredi prochain.', 'Avec Marc et moi.'], uses: ['u8.vers', 'u8.devant'] },
        { ctx: [{ s: 'Sara', fr: 'On fait une balade samedi ?' }], sit: "You can't on Saturday.", ans: 'Désolé, je ne suis pas dispo samedi.', opts: ['Bien sûr, avec plaisir !', 'Pas de problème, à samedi !'], uses: ['u8.balade'] },
        { ctx: [{ s: 'Marc', fr: 'Je suis un peu en retard, désolé !' }], ans: 'Pas de problème !', opts: ['Avec plaisir !', 'Bien sûr, je suis en retard.'], uses: ['u8.pasdeprobleme'] }
      ],
      sorts: [{
        q: 'Accepter ou refuser ?', buckets: ['oui', 'non'],
        cards: [{ t: 'Avec plaisir !', b: 0 }, { t: 'Désolé, je ne suis pas dispo.', b: 1 }, { t: 'Bien sûr !', b: 0 }, { t: "Ce n'est pas possible.", b: 1 }, { t: 'Bonne idée !', b: 0 }, { t: 'Malheureusement, je travaille.', b: 1 }],
        uses: ['u8.avecplaisir', 'u8.biensur']
      }],
      speak: ['On va au musée samedi ?', 'Avec plaisir !']
    },
    {
      id: 'u8.l6', kind: 'story', title: 'Histoire : chez le dentiste', topic: 'Story: booking with the dentist (guide §10.7)',
      items: ['u8.cabinetdu', 'u8.cestparfait', 'u8.rdvmercredi'],
      sentences: [
        { fr: "Oui, c'est parfait.", en: "Yes, that's perfect.", uses: ['u8.cestparfait'], distract: ['est', 'pas'] },
        { fr: 'Rendez-vous pour mercredi à dix-huit heures trente.', en: 'Appointment for Wednesday at 6:30 pm.', uses: ['u8.rdvmercredi'], distract: ['de', 'mardi'] }
      ],
      replies: [
        { ctx: [{ s: 'Secrétaire', fr: 'Mercredi à dix-huit heures trente ?' }], ans: "Oui, c'est parfait.", opts: ['Non, désolé, je suis disponible.', 'Allô ?'], uses: ['u8.cestparfait'] },
        { ctx: [{ s: 'Ali', fr: 'Bonjour, madame.' }], sit: 'You are the receptionist answering the phone.', ans: 'Cabinet du docteur Martin, bonjour !', opts: ['Ne quittez pas mon cabinet.', 'Bonne nuit, docteur !'], uses: ['u8.cabinetdu'] }
      ],
      story: {
        title: 'Un rendez-vous chez le dentiste',
        lines: [
          { s: 'Secrétaire', fr: 'Cabinet du docteur Martin, bonjour !', en: "Dr Martin's practice, hello!" },
          { s: 'Ali', fr: "Bonjour, madame. Je voudrais prendre un rendez-vous, s'il vous plaît.", en: "Hello, madam. I'd like to make an appointment, please." },
          { s: 'Secrétaire', fr: "Oui. Mardi à dix heures, c'est possible ?", en: 'Yes. Tuesday at ten, is that possible?' },
          { s: 'Ali', fr: 'Non, désolé, je ne suis pas disponible mardi. Je travaille.', en: "No, sorry, I'm not available on Tuesday. I'm working." },
          { s: 'Secrétaire', fr: 'Mercredi à dix-huit heures trente ?', en: 'Wednesday at 6:30 pm?' },
          { s: 'Ali', fr: "Oui, c'est parfait.", en: "Yes, that's perfect." },
          { s: 'Secrétaire', fr: "Votre nom, s'il vous plaît ?", en: 'Your name, please?' },
          { s: 'Ali', fr: 'Ali Nikkhah.', en: 'Ali Nikkhah.' },
          { s: 'Secrétaire', fr: "C'est noté. Rendez-vous pour mercredi à dix-huit heures trente. Bonne journée !", en: "Noted. Appointment for Wednesday at 6:30 pm. Have a nice day!" }
        ],
        qs: [
          { q: "Pourquoi Ali n'est pas disponible mardi ?", ans: 'Il travaille.', opts: ['Il est au café.', 'Il a un cours de yoga.'], lines: [3] },
          { q: 'Quel jour est le rendez-vous ?', ans: 'Mercredi.', opts: ['Mardi.', 'Jeudi.'], lines: [8] },
          { q: 'À quelle heure est le rendez-vous ?', ans: 'À dix-huit heures trente.', opts: ['À dix heures.', 'À huit heures trente.'], lines: [8] }
        ]
      },
      speak: ["Oui, c'est parfait."]
    },
    { id: 'u8.d2', kind: 'drill', title: 'Sprint : dates et heures', domain: 'datetime' },
    { id: 'u8.cp', kind: 'checkpoint', title: 'Boss : rendez-vous' }
  ]
};

export const units58 = [unit5, unit6, unit7, unit8];

export const drills58 = [
  { id: 'jobs', title: 'Les métiers m/f', kind: 'items', matchSide: 'fem', items: ['u5.infirmier', 'u5.enseignant', 'u5.serveur', 'u5.cuisinier', 'u5.boulanger', 'u5.policier', 'u5.acteur', 'u5.chanteur', 'u5.vendeur'], unlockAt: 'u5.l1' },
  { id: 'workprep', title: 'à, dans, chez', kind: 'gaps', unlockAt: 'u5.l3', gaps: [
    { fr: 'Je travaille ___ une usine.', ans: 'dans', opts: ['chez', 'à'] }, { fr: 'Il travaille ___ Picret.', ans: 'chez', opts: ['dans', 'à la'] },
    { fr: "Elle travaille ___ l'hôpital.", ans: 'à', opts: ['chez', 'dans'] }, { fr: 'Tu travailles ___ un restaurant ?', ans: 'dans', opts: ['chez', 'à'] },
    { fr: 'Nous travaillons ___ une banque.', ans: 'dans', opts: ['chez', 'au'] }, { fr: 'Elle travaille ___ banque.', ans: 'à la', opts: ['au', 'à le'] },
    { fr: 'Je travaille ___ bureau.', ans: 'au', opts: ['à le', 'à la'] }, { fr: 'Il travaille ___ aéroport.', ans: "à l'", opts: ['au', 'à le'] },
    { fr: 'Elle travaille ___ Renault.', ans: 'chez', opts: ['dans', 'au'] }, { fr: 'Il travaille ___ un magasin.', ans: 'dans', opts: ['chez', 'à'] },
    { fr: 'Je travaille ___ ferme.', ans: 'à la', opts: ['au', 'à le'] }, { fr: 'Vous travaillez ___ un laboratoire ?', ans: 'dans', opts: ['chez', 'à'] }
  ] },
  { id: 'clock', title: 'L’horloge', kind: 'clock', unlockAt: 'u6.l3' },
  { id: 'time24', title: 'Heure officielle', kind: 'clock', official: true, unlockAt: 'u6.l4' },
  { id: 'calwords', title: 'Jours et mois', kind: 'items', items: ['u7.lundi', 'u7.mardi', 'u7.mercredi', 'u7.jeudi', 'u7.vendredi', 'u7.samedi', 'u7.dimanche', 'u7.janvier', 'u7.fevrier', 'u7.mars', 'u7.avril', 'u7.mai', 'u7.juin', 'u7.juillet', 'u7.aout', 'u7.septembre', 'u7.octobre', 'u7.novembre', 'u7.decembre'], unlockAt: 'u7.l3' },
  { id: 'dates', title: 'Les dates', kind: 'dates', unlockAt: 'u7.l4' },
  { id: 'rdv', title: 'Rendez-vous', kind: 'items', items: ['u8.prendrerdv', 'u8.possible', 'u8.cestpossible', 'u8.paspossible', 'u8.votrenom', 'u8.cestnote', 'u8.etesvous', 'u8.suisdispo', 'u8.passdispo', 'u8.malheureusement', 'u8.desole', 'u8.uninstant', 'u8.avecplaisir', 'u8.pasdeprobleme'], unlockAt: 'u8.l2' },
  { id: 'datetime', title: 'Dates et heures', kind: 'datetime', unlockAt: 'u8.l3' }
];
