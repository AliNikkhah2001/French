/**
 * Le Petit Français — Units 10–17, the rest of A1 (guide v3 §§12–21).
 * Original sentences written for this app. Stories follow Ali's class topics.
 * No textbook (Édito) text is copied: Édito appears only as a chapter reference.
 */

export const itemsA1 = [];
function I(unit, id, fr, en, extra = {}) {
  const say = extra.say || String(fr).replace(/[«»“”"!?]/g, '').trim();
  const source = extra.source || 'guide-v3';
  itemsA1.push({ unit, id, fr, en, kind: 'phrase', ...extra, say, source });
  return id;
}
const N = (g, extra = {}) => ({ kind: 'noun', g, ...extra });

/* ============ UNIT 10 — Famille et objets (guide §12) ============ */
const U10 = 'u10';
const S10 = 'guide-v3 §12';

I(U10, 'u10.livre', 'le livre', 'book', N('m', { pic: '📖', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.stylo', 'le stylo', 'pen', N('m', { pic: '🖊️', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.sac', 'le sac', 'bag', N('m', { pic: '👜', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.cle', 'la clé', 'key', N('f', { pic: '🔑', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.montre', 'la montre', 'wristwatch', N('f', { pic: '⌚', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.telephone', 'le téléphone', 'telephone (the object)', N('m', { pic: '📱', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.ordinateur', "l'ordinateur", 'computer', N('m', { pic: '💻', tags: ['gender-agreement', 'elision'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.velo', 'le vélo', 'bicycle', N('m', { pic: '🚲', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.voiture', 'la voiture', 'car', N('f', { pic: '🚗', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));
I(U10, 'u10.chat', 'le chat', 'cat', N('m', { pic: '🐈', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l1' }));

I(U10, 'u10.aqui', "C'est à qui ?", 'Whose is it?', { tags: ['question-forms'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.acmoi', "C'est à moi.", "It's mine.", { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.actoi', "C'est à toi.", "It's yours. (to a friend)", { tags: ['poss-gender', 'tu-vous'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.aclui', "C'est à lui.", "It's his.", { tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.acelle', "C'est à elle.", "It's hers.", { tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.acnous', "C'est à nous.", "It's ours.", { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.acvous', "C'est à vous.", "It's yours. (polite)", { tags: ['poss-gender', 'tu-vous'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.aceux', "C'est à eux.", "It's theirs.", { tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.voila', 'Voilà mon sac.', 'Here is my bag.', { tags: ['poss-gender', 'accents-cedilla'], source: S10, introducedIn: 'u10.l2' });
I(U10, 'u10.aphoto', 'La photo est à moi.', 'The photo is mine.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l2' });

I(U10, 'u10.mon', 'mon', 'my (masculine singular)', { kind: 'word', tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.ma', 'ma', 'my (feminine singular)', { kind: 'word', tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.mes', 'mes', 'my (plural)', { kind: 'word', tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.monpere', 'Mon père est médecin.', 'My father is a doctor.', { tags: ['poss-gender', 'job-no-article'], why: 'mon + masculine noun. No article after être for a job.', source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.masoeur', 'Ma sœur habite à Paris.', 'My sister lives in Paris.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.mesparents', 'Mes parents sont iraniens.', 'My parents are Iranian.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.monami', "Mon ami s'appelle Marc.", 'My male friend is called Marc.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.monamie', "Mon amie s'appelle Léa.", 'My female friend is called Léa.', { tags: ['poss-gender', 'elision'], why: 'amie is feminine, but ma becomes mon before a vowel: mon amie.', source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.meslivres', 'Mes livres sont ici.', 'My books are here.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });
I(U10, 'u10.mavoiture', 'Ma voiture est ici.', 'My car is here.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l3' });

I(U10, 'u10.son', 'son', 'his or her (masculine thing)', { kind: 'word', tags: ['poss-son-sa'], why: 'son / sa / ses follow the thing, not the person who has it.', source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.sa', 'sa', 'his or her (feminine thing)', { kind: 'word', tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.ses', 'ses', 'his or her (plural things)', { kind: 'word', tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.saseour', 'Il aime sa sœur.', 'He loves his sister.', { tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.sonfrere', 'Elle aime son frère.', 'She loves her brother.', { tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.notre', 'notre', 'our (one thing)', { kind: 'word', tags: ['poss-gender'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.votre', 'votre', 'your (polite, one thing)', { kind: 'word', tags: ['poss-gender', 'tu-vous'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.leur', 'leur', 'their (one thing)', { kind: 'word', tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.notremaison', 'Notre maison est à Téhéran.', 'Our house is in Tehran.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l4' });
I(U10, 'u10.leurchat', 'Leur chat est ici.', 'Their cat is here.', { tags: ['poss-son-sa'], source: S10, introducedIn: 'u10.l4' });

I(U10, 'u10.pere', 'le père', 'father', N('m', { pic: '👨', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.mere', 'la mère', 'mother', N('f', { pic: '👩', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.frere', 'le frère', 'brother', N('m', { pic: '👦', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.soeur', 'la sœur', 'sister', N('f', { pic: '👧', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.fils', 'le fils', 'son (a child)', N('m', { pic: '🧒', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.fille', 'la fille', 'daughter', N('f', { pic: '👧', tags: ['gender-agreement'], why: 'fille is also “girl”. Here it means daughter.', source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.parents', 'les parents', 'parents', N('m', { pl: true, pic: '👨‍👩‍👧', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.mari', 'le mari', 'husband', N('m', { pic: '🤵', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.femme', 'la femme', 'wife', N('f', { pic: '👰', tags: ['gender-agreement'], why: 'femme also means woman. Here it means wife.', source: S10, introducedIn: 'u10.l5' }));
I(U10, 'u10.enfant', 'un enfant', 'a child', N('m', { pic: '👶', tags: ['gender-agreement'], why: 'enfant is grammatically masculine, for a boy or a girl.', source: S10, introducedIn: 'u10.l5' }));

I(U10, 'u10.photo', 'la photo', 'photo', N('f', { pic: '🖼️', tags: ['gender-agreement'], source: S10, introducedIn: 'u10.l6' }));
I(U10, 'u10.voici', 'Voici la photo.', 'Here is the photo.', { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l6' });
I(U10, 'u10.cestqui', "C'est qui ?", 'Who is that?', { tags: ['question-forms'], source: S10, introducedIn: 'u10.l6' });
I(U10, 'u10.cestfrere', "C'est mon frère.", "That's my brother.", { tags: ['poss-gender'], source: S10, introducedIn: 'u10.l6' });
I(U10, 'u10.nombreux', 'Vous êtes nombreux !', 'There are a lot of you!', { tags: ['tu-vous'], source: S10, introducedIn: 'u10.l6' });
I(U10, 'u10.ensemble', 'On est ensemble.', 'We are together.', { tags: ['etre-avoir'], source: S10, introducedIn: 'u10.l6' });

const unit10 = {
  id: 'u10', title: 'Famille et objets', emoji: '👪', topic: 'Objects, whose, possessives, family',
  can: 'Je peux nommer des objets, dire à qui ils sont, et présenter ma famille sur une photo.',
  classRef: 'Classe : unité 12',
  guide: {
    notes: [
      'C’est à qui ? — C’est à moi, à toi, à lui, à elle, à nous, à vous, à eux.',
      'mon / ma / mes agree with the thing: mon père, ma sœur, mes parents. Before a vowel, ma becomes mon: mon amie.',
      'son / sa / ses mean his AND her. They agree with the thing, not with the owner: il aime sa sœur, elle aime son frère.',
      'notre, votre, leur are for one thing. votre is the polite “your”.'
    ],
    edito: 'Édito A1 — objets, possession, famille (chapter reference only).'
  },
  nodes: [
    {
      id: 'u10.l1', kind: 'lesson', title: 'Les objets', topic: 'Everyday objects and their gender',
      items: ['u10.livre', 'u10.stylo', 'u10.sac', 'u10.cle', 'u10.montre', 'u10.telephone', 'u10.ordinateur', 'u10.velo', 'u10.voiture', 'u10.chat'],
      sentences: [
        { fr: "J'ai un livre et un stylo.", en: 'I have a book and a pen.', uses: ['u10.livre', 'u10.stylo'], distract: ['sac', 'chat'] },
        { fr: "J'ai la clé et la montre.", en: 'I have the key and the watch.', uses: ['u10.cle', 'u10.montre'], distract: ['livre', 'vélo'] },
        { fr: "J'ai un ordinateur et un téléphone.", en: 'I have a computer and a telephone.', uses: ['u10.ordinateur', 'u10.telephone'], distract: ['voiture', 'sac'] },
        { fr: 'La voiture et le vélo sont ici.', en: 'The car and the bicycle are here.', uses: ['u10.voiture', 'u10.velo'], distract: ['chat', 'clé'] },
        { fr: 'Le chat est dans le sac.', en: 'The cat is in the bag.', uses: ['u10.chat', 'u10.sac'], distract: ['stylo', 'livre'] }
      ],
      gaps: [
        { fr: "J'ai un ___.", ans: 'livre', opts: ['stylo', 'sac'], en: 'I have a book.', uses: ['u10.livre'], tags: ['gender-agreement'] },
        { fr: "J'ai la ___.", ans: 'clé', opts: ['montre', 'voiture'], en: 'I have the key.', uses: ['u10.cle'], tags: ['gender-agreement'] },
        { fr: 'Le ___ est dans le sac.', ans: 'chat', opts: ['stylo', 'livre'], en: 'The cat is in the bag.', uses: ['u10.chat', 'u10.sac'] },
        { fr: 'Voici un ___.', ans: 'vélo', opts: ['voiture', 'sac'], en: 'Here is a bicycle.', uses: ['u10.velo'] }
      ],
      sorts: [{
        q: 'Petit ou grand ?', buckets: ['petit', 'grand'], tags: ['gender-agreement'],
        cards: [{ t: 'le stylo', b: 0 }, { t: 'la clé', b: 0 }, { t: 'la montre', b: 0 }, { t: 'le vélo', b: 1 }, { t: 'la voiture', b: 1 }, { t: "l'ordinateur", b: 1 }],
        uses: ['u10.stylo', 'u10.cle', 'u10.montre', 'u10.velo', 'u10.voiture', 'u10.ordinateur']
      }],
      speak: ["J'ai un livre et un stylo.", 'Le chat est dans le sac.']
    },
    {
      id: 'u10.l2', kind: 'lesson', title: 'À qui ?', topic: "C'est à moi, à toi, à lui…",
      items: ['u10.aqui', 'u10.acmoi', 'u10.actoi', 'u10.aclui', 'u10.acelle', 'u10.acnous', 'u10.acvous', 'u10.aceux', 'u10.voila', 'u10.aphoto'],
      sentences: [
        { fr: "C'est à moi.", en: "It's mine.", uses: ['u10.acmoi'], distract: ['toi', 'lui'] },
        { fr: "C'est à elle.", en: "It's hers.", uses: ['u10.acelle'], distract: ['lui', 'eux'] },
        { fr: "C'est à nous.", en: "It's ours.", uses: ['u10.acnous'], distract: ['vous', 'moi'] },
        { fr: 'Voilà mon sac.', en: 'Here is my bag.', uses: ['u10.voila'], distract: ['photo', 'livre'] }
      ],
      gaps: [
        { fr: "C'est à ___.", ans: 'moi', opts: ['toi', 'lui'], en: "It's mine.", uses: ['u10.acmoi'], tags: ['poss-gender'] },
        { fr: "C'est à ___.", ans: 'elle', opts: ['lui', 'eux'], en: "It's hers.", uses: ['u10.acelle'], tags: ['poss-son-sa'] },
        { fr: "C'est ___ qui ?", ans: 'à', opts: ['de', 'pour'], en: 'Whose is it?', uses: ['u10.aqui'], tags: ['question-forms'] },
        { fr: 'Voilà ___ sac.', ans: 'mon', opts: ['ma', 'mes'], en: 'Here is my bag.', uses: ['u10.voila'], tags: ['poss-gender'] },
        { fr: 'La photo est à ___.', ans: 'moi', opts: ['elle', 'eux'], en: 'The photo is mine.', uses: ['u10.aphoto'] }
      ],
      chooses: [
        { en: "It's yours. (polite)", ans: "C'est à vous.", opts: ["C'est à toi.", "C'est de vous."], uses: ['u10.acvous'], tags: ['tu-vous'] },
        { en: "It's theirs.", ans: "C'est à eux.", opts: ["C'est à lui.", "C'est à elles eux."], uses: ['u10.aceux'], tags: ['poss-son-sa'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: "C'est à qui ?" }], ans: "C'est à moi.", opts: ["C'est à qui ?", 'Voilà le chat.'], uses: ['u10.aqui', 'u10.acmoi'] },
        { ctx: [{ s: 'Marc', fr: "C'est à toi ?" }], ans: 'Oui, c’est à moi.', opts: ['Oui, c’est à elle.', 'Non, voilà.'], uses: ['u10.actoi', 'u10.acmoi'] }
      ],
      sorts: [{
        q: 'Qui a la chose ?', buckets: ['nous', 'une autre personne'], tags: ['poss-gender'],
        cards: [{ t: 'à moi', b: 0 }, { t: 'à toi', b: 0 }, { t: 'à nous', b: 0 }, { t: 'à vous', b: 0 }, { t: 'à lui', b: 1 }, { t: 'à elle', b: 1 }],
        uses: ['u10.acmoi', 'u10.actoi', 'u10.acnous', 'u10.acvous', 'u10.aclui', 'u10.acelle']
      }],
      speak: ["C'est à moi.", 'Voilà mon sac.']
    },
    { id: 'u10.d1', kind: 'drill', title: 'Sprint : à qui', domain: 'aqui' },
    {
      id: 'u10.l3', kind: 'lesson', title: 'Mon, ma, mes', topic: 'my — agreement with the thing',
      items: ['u10.mon', 'u10.ma', 'u10.mes', 'u10.monpere', 'u10.masoeur', 'u10.mesparents', 'u10.monami', 'u10.monamie', 'u10.meslivres', 'u10.mavoiture'],
      sentences: [
        { fr: 'Mon père est médecin.', en: 'My father is a doctor.', uses: ['u10.monpere', 'u10.mon'], distract: ['Ma', 'Mes'] },
        { fr: 'Ma sœur habite à Paris.', en: 'My sister lives in Paris.', uses: ['u10.masoeur', 'u10.ma'], distract: ['Mon', 'Mes'] },
        { fr: 'Mes parents sont iraniens.', en: 'My parents are Iranian.', uses: ['u10.mesparents', 'u10.mes'], distract: ['Mon', 'Ma'] },
        { fr: "Mon amie s'appelle Léa.", en: 'My female friend is called Léa.', uses: ['u10.monamie'], distract: ['Ma', 'Mes'] }
      ],
      gaps: [
        { fr: '___ père est médecin.', ans: 'Mon', opts: ['Ma', 'Mes'], en: 'My father is a doctor.', uses: ['u10.monpere'], tags: ['poss-gender'] },
        { fr: '___ sœur habite à Paris.', ans: 'Ma', opts: ['Mon', 'Mes'], en: 'My sister lives in Paris.', uses: ['u10.masoeur'], tags: ['poss-gender'] },
        { fr: "___ amie s'appelle Léa.", ans: 'Mon', opts: ['Ma', 'Mes'], en: 'My female friend is called Léa.', uses: ['u10.monamie'], tags: ['poss-gender', 'elision'], why: 'Before a vowel, ma becomes mon.' },
        { fr: '___ livres sont ici.', ans: 'Mes', opts: ['Mon', 'Ma'], en: 'My books are here.', uses: ['u10.meslivres'], tags: ['poss-gender'] },
        { fr: '___ voiture est ici.', ans: 'Ma', opts: ['Mon', 'Mes'], en: 'My car is here.', uses: ['u10.mavoiture'], tags: ['poss-gender'] },
        { fr: "___ ami s'appelle Marc.", ans: 'Mon', opts: ['Ma', 'Mes'], en: 'My male friend is called Marc.', uses: ['u10.monami'], tags: ['poss-gender'] }
      ],
      chooses: [
        { en: 'My father is a doctor.', ans: 'Mon père est médecin.', opts: ['Ma père est médecin.', 'Mes père est médecin.'], uses: ['u10.monpere'], tags: ['poss-gender', 'job-no-article'] },
        { en: 'My female friend is called Léa.', ans: "Mon amie s'appelle Léa.", opts: ["Ma amie s'appelle Léa.", "Mes amie s'appelle Léa."], uses: ['u10.monamie'], tags: ['elision'] }
      ],
      replies: [
        { ctx: [{ s: 'Léa', fr: 'Tu as une sœur ?' }], ans: 'Oui, ma sœur habite à Paris.', opts: ['Oui, mon sœur habite à Paris.', 'Oui, mes sœur habite à Paris.'], uses: ['u10.masoeur'] },
        { ctx: [{ s: 'Marc', fr: 'Tes parents habitent où ?' }], ans: 'Mes parents sont iraniens. Ils habitent à Téhéran.', opts: ['Mon parents sont iraniens.', 'Ma parents habitent à Paris.'], uses: ['u10.mesparents'] }
      ],
      sorts: [{
        q: 'mon, ma ou mes ?', buckets: ['mon', 'ma', 'mes'], tags: ['poss-gender'],
        cards: [{ t: '… père', b: 0 }, { t: '… ami', b: 0 }, { t: '… amie', b: 0 }, { t: '… sœur', b: 1 }, { t: '… voiture', b: 1 }, { t: '… parents', b: 2 }],
        uses: ['u10.mon', 'u10.ma', 'u10.mes', 'u10.monpere', 'u10.monamie', 'u10.masoeur']
      }],
      speak: ['Mon père est médecin.', "Mon amie s'appelle Léa."]
    },
    {
      id: 'u10.l4', kind: 'lesson', title: 'Son, sa, ses', topic: 'his or her, and notre, votre, leur',
      items: ['u10.son', 'u10.sa', 'u10.ses', 'u10.saseour', 'u10.sonfrere', 'u10.notre', 'u10.votre', 'u10.leur', 'u10.notremaison', 'u10.leurchat'],
      sentences: [
        { fr: 'Il aime sa sœur.', en: 'He loves his sister.', uses: ['u10.saseour', 'u10.sa'], distract: ['son', 'ses'] },
        { fr: 'Elle aime son frère.', en: 'She loves her brother.', uses: ['u10.sonfrere', 'u10.son'], distract: ['sa', 'ses'] },
        { fr: 'Notre maison est à Téhéran.', en: 'Our house is in Tehran.', uses: ['u10.notremaison', 'u10.notre'], distract: ['Votre', 'Leur'] },
        { fr: 'Leur chat est ici.', en: 'Their cat is here.', uses: ['u10.leurchat', 'u10.leur'], distract: ['Notre', 'Son'] }
      ],
      gaps: [
        { fr: 'Il aime ___ sœur.', ans: 'sa', opts: ['son', 'ses'], en: 'He loves his sister.', uses: ['u10.saseour'], tags: ['poss-son-sa'], why: 'sœur is feminine, so sa — even though the owner is “he”.' },
        { fr: 'Elle aime ___ frère.', ans: 'son', opts: ['sa', 'ses'], en: 'She loves her brother.', uses: ['u10.sonfrere'], tags: ['poss-son-sa'] },
        { fr: '___ maison est à Téhéran.', ans: 'Notre', opts: ['Votre', 'Leur'], en: 'Our house is in Tehran.', uses: ['u10.notremaison'], tags: ['poss-gender'] },
        { fr: '___ chat est ici.', ans: 'Leur', opts: ['Notre', 'Son'], en: 'Their cat is here.', uses: ['u10.leurchat'], tags: ['poss-son-sa'] },
        { fr: '___ nom, s’il vous plaît ?', ans: 'Votre', opts: ['Notre', 'Leur'], en: 'Your name, please? (polite)', uses: ['u10.votre'], tags: ['tu-vous'] }
      ],
      chooses: [
        { en: 'He loves his sister.', ans: 'Il aime sa sœur.', opts: ['Il aime son sœur.', 'Il aime ses sœur.'], uses: ['u10.saseour'], tags: ['poss-son-sa'] },
        { en: 'She loves her brother.', ans: 'Elle aime son frère.', opts: ['Elle aime sa frère.', 'Elle aime ses frère.'], uses: ['u10.sonfrere'], tags: ['poss-son-sa'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Il a une sœur ?' }], ans: 'Oui, il aime sa sœur.', opts: ['Oui, il aime son sœur.', 'Oui, elle aime sa frère.'], uses: ['u10.saseour'] },
        { ctx: [{ s: 'Léa', fr: 'Vous habitez où ?' }], ans: 'Notre maison est à Téhéran.', opts: ['Leur maison est à Téhéran.', 'Ma maison est médecin.'], uses: ['u10.notremaison'] }
      ],
      sorts: [{
        q: 'son, sa ou ses ?', buckets: ['son', 'sa', 'ses'], tags: ['poss-son-sa'],
        cards: [{ t: '… frère', b: 0 }, { t: '… sac', b: 0 }, { t: '… sœur', b: 1 }, { t: '… voiture', b: 1 }, { t: '… parents', b: 2 }, { t: '… livres', b: 2 }],
        uses: ['u10.son', 'u10.sa', 'u10.ses']
      }],
      speak: ['Il aime sa sœur.', 'Notre maison est à Téhéran.']
    },
    {
      id: 'u10.l5', kind: 'lesson', title: 'La famille', topic: 'Family words, with gender',
      items: ['u10.pere', 'u10.mere', 'u10.frere', 'u10.soeur', 'u10.fils', 'u10.fille', 'u10.parents', 'u10.mari', 'u10.femme', 'u10.enfant'],
      sentences: [
        { fr: 'Mon père et ma mère habitent à Téhéran.', en: 'My father and my mother live in Tehran.', uses: ['u10.pere', 'u10.mere'], distract: ['frère', 'sœur'] },
        { fr: "J'ai un frère et une sœur.", en: 'I have a brother and a sister.', uses: ['u10.frere', 'u10.soeur'], distract: ['fils', 'fille'] },
        { fr: "J'ai un fils et une fille.", en: 'I have a son and a daughter.', uses: ['u10.fils', 'u10.fille'], distract: ['père', 'mère'] },
        { fr: 'Les parents ont un enfant.', en: 'The parents have a child.', uses: ['u10.parents', 'u10.enfant'], distract: ['mari', 'femme'] }
      ],
      gaps: [
        { fr: 'Mon ___ est médecin.', ans: 'père', opts: ['mère', 'sœur'], en: 'My father is a doctor.', uses: ['u10.pere'], tags: ['poss-gender'] },
        { fr: 'Ma ___ habite à Paris.', ans: 'mère', opts: ['père', 'frère'], en: 'My mother lives in Paris.', uses: ['u10.mere'], tags: ['gender-agreement'] },
        { fr: "J'ai un ___.", ans: 'frère', opts: ['sœur', 'fille'], en: 'I have a brother.', uses: ['u10.frere'] },
        { fr: 'Son ___ est ici.', ans: 'mari', opts: ['femme', 'fille'], en: 'Her husband is here.', uses: ['u10.mari'], tags: ['poss-son-sa'] },
        { fr: 'Sa ___ est ici.', ans: 'femme', opts: ['mari', 'fils'], en: 'His wife is here.', uses: ['u10.femme'], tags: ['poss-son-sa'] }
      ],
      chooses: [
        { en: 'I have a son and a daughter.', ans: "J'ai un fils et une fille.", opts: ["J'ai une fils et un fille.", "J'ai un père et une mère."], uses: ['u10.fils', 'u10.fille'], tags: ['gender-agreement'] },
        { en: 'The parents have a child.', ans: 'Les parents ont un enfant.', opts: ['Les parents sont un enfant.', 'Le parents ont une enfant.'], uses: ['u10.parents', 'u10.enfant'] }
      ],
      sorts: [{
        q: 'Masculin ou féminin ?', buckets: ['masculin', 'féminin'], tags: ['gender-agreement'],
        cards: [{ t: 'le père', b: 0 }, { t: 'le frère', b: 0 }, { t: 'le fils', b: 0 }, { t: 'la mère', b: 1 }, { t: 'la sœur', b: 1 }, { t: 'la fille', b: 1 }],
        uses: ['u10.pere', 'u10.frere', 'u10.fils', 'u10.mere', 'u10.soeur', 'u10.fille']
      }],
      speak: ["J'ai un frère et une sœur.", 'Les parents ont un enfant.']
    },
    {
      id: 'u10.l6', kind: 'story', title: 'La photo', topic: 'Story: Ali shows Sara a family photo (guide §12)',
      items: ['u10.photo', 'u10.voici', 'u10.cestqui', 'u10.cestfrere', 'u10.nombreux', 'u10.ensemble'],
      sentences: [
        { fr: 'Voici la photo.', en: 'Here is the photo.', uses: ['u10.voici', 'u10.photo'], distract: ['voilà', 'sac'] },
        { fr: "C'est qui ?", en: 'Who is that?', uses: ['u10.cestqui'], distract: ['quoi', 'où'] },
        { fr: "C'est mon frère.", en: "That's my brother.", uses: ['u10.cestfrere'], distract: ['sœur', 'père'] },
        { fr: 'On est ensemble.', en: 'We are together.', uses: ['u10.ensemble'], distract: ['nombreux', 'ici'] }
      ],
      gaps: [
        { fr: 'Voici la ___.', ans: 'photo', opts: ['famille', 'voiture'], en: 'Here is the photo.', uses: ['u10.photo'] },
        { fr: "C'est ___ ?", ans: 'qui', opts: ['quoi', 'où'], en: 'Who is that?', uses: ['u10.cestqui'], tags: ['question-forms'] },
        { fr: 'Vous êtes ___ !', ans: 'nombreux', opts: ['ensemble', 'ici'], en: 'There are a lot of you!', uses: ['u10.nombreux'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: "C'est qui ?" }], ans: "C'est mon frère.", opts: ["C'est ma voiture.", "C'est à qui ?"], uses: ['u10.cestqui', 'u10.cestfrere'] },
        { ctx: [{ s: 'Sara', fr: 'Vous êtes nombreux !' }], ans: 'Oui, on est ensemble.', opts: ['Non, c’est mon sac.', 'Oui, voici la clé.'], uses: ['u10.nombreux', 'u10.ensemble'] }
      ],
      story: {
        title: 'La photo d’Ali',
        lines: [
          { s: 'Ali', fr: 'Voici la photo. C’est à moi.', en: 'Here is the photo. It’s mine.' },
          { s: 'Sara', fr: "C'est qui ?", en: 'Who is that?' },
          { s: 'Ali', fr: "C'est mon père. Il est médecin.", en: 'That’s my father. He is a doctor.' },
          { s: 'Sara', fr: 'Et elle ?', en: 'And her?' },
          { s: 'Ali', fr: "C'est ma sœur. Elle habite à Paris.", en: 'That’s my sister. She lives in Paris.' },
          { s: 'Sara', fr: 'Et lui, à droite ?', en: 'And him, on the right?' },
          { s: 'Ali', fr: "C'est mon frère. On est ensemble.", en: 'That’s my brother. We are together.' },
          { s: 'Sara', fr: 'Vous êtes nombreux !', en: 'There are a lot of you!' }
        ],
        qs: [
          { q: 'À qui est la photo ?', ans: 'Elle est à Ali.', opts: ['Elle est à Sara.', 'Elle est au médecin.'], lines: [0] },
          { q: 'Où habite la sœur ?', ans: 'À Paris.', opts: ['À Téhéran.', 'Au Canada.'], lines: [4] },
          { q: 'Qui est à droite ?', ans: 'Le frère.', opts: ['Le père.', 'La sœur.'], lines: [6] }
        ]
      },
      speak: ['Voici la photo.', "C'est mon frère."]
    },
    { id: 'u10.d2', kind: 'drill', title: 'Sprint : famille', domain: 'famille' },
    { id: 'u10.cp', kind: 'checkpoint', title: 'Boss : la famille' }
  ]
};

/* ============ UNIT 11 — Projets (guide §13) ============ */
const U11 = 'u11';
const S11 = 'guide-v3 §13';

I(U11, 'u11.voyager', 'voyager', 'to travel', { kind: 'verb', pic: '✈️', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.visiter', 'visiter', 'to visit', { kind: 'verb', pic: '🗺️', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.rester', 'rester', 'to stay', { kind: 'verb', pic: '🏠', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.vaisvoy', 'Je vais voyager.', "I'm going to travel.", { tags: ['futur-proche'], why: 'Near future: aller in the present + infinitive. The infinitive does not change.', source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.vaisvis', 'Je vais visiter Paris.', "I'm going to visit Paris.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.vaisrest', 'Je vais rester à la maison.', "I'm going to stay home.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.tuvas', 'Tu vas venir ?', 'Are you going to come?', { tags: ['futur-proche', 'question-forms'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.nousallons', 'Nous allons manger ensemble.', "We're going to eat together.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.vousallez', 'Vous allez sortir ?', 'Are you going to go out? (polite)', { tags: ['futur-proche', 'tu-vous'], source: S11, introducedIn: 'u11.l1' });
I(U11, 'u11.ilsvont', 'Ils vont arriver à huit heures.', "They're going to arrive at eight.", { tags: ['futur-proche', 'time-telling'], source: S11, introducedIn: 'u11.l1' });

I(U11, 'u11.nevais', 'Je ne vais pas voyager.', "I'm not going to travel.", { tags: ['futur-proche', 'neg-ne-pas'], why: 'ne… pas wraps vais, and the infinitive stays after pas.', source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.netu', 'Tu ne vas pas rester.', "You're not going to stay.", { tags: ['futur-proche', 'neg-ne-pas'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.neil', 'Il ne va pas travailler.', "He's not going to work.", { tags: ['futur-proche', 'neg-ne-pas'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.nenous', "Nous n'allons pas sortir.", "We're not going to go out.", { tags: ['futur-proche', 'neg-ne-pas', 'elision'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.nevous', "Vous n'allez pas venir.", "You're not going to come. (polite)", { tags: ['futur-proche', 'neg-ne-pas'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.neils', 'Ils ne vont pas manger ici.', "They're not going to eat here.", { tags: ['futur-proche', 'neg-ne-pas'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.seul', 'seul', 'alone (said by a man)', { kind: 'word', fem: 'seule', tags: ['gender-agreement'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.seule', 'seule', 'alone (said by a woman)', { kind: 'word', tags: ['gender-agreement'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.passeul', 'Je ne vais pas rester seul.', "I'm not going to stay on my own.", { tags: ['futur-proche', 'neg-ne-pas'], source: S11, introducedIn: 'u11.l2' });
I(U11, 'u11.ellenepas', 'Elle ne va pas voyager seule.', "She isn't going to travel alone.", { tags: ['futur-proche', 'neg-ne-pas', 'gender-agreement'], source: S11, introducedIn: 'u11.l2' });

I(U11, 'u11.fairequoi', 'Tu vas faire quoi ?', 'What are you going to do?', { tags: ['futur-proche', 'question-words'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.vousquoi', 'Vous allez faire quoi ?', 'What are you going to do? (polite)', { tags: ['futur-proche', 'tu-vous'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.quand', 'Tu vas partir quand ?', 'When are you going to leave?', { tags: ['futur-proche', 'question-words'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.ouvas', 'Tu vas aller où ?', 'Where are you going to go?', { tags: ['futur-proche', 'question-words'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.avecqui', 'Tu vas venir avec qui ?', 'Who are you going to come with?', { tags: ['futur-proche', 'question-words'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.estce', 'Est-ce que tu vas venir ?', 'Are you going to come?', { tags: ['futur-proche', 'question-forms'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.musee', 'le musée', 'museum', N('m', { pic: '🏛️', tags: ['gender-agreement'], source: S11, introducedIn: 'u11.l3' }));
I(U11, 'u11.vismusee', 'Je vais visiter le musée.', "I'm going to visit the museum.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.aucinema', 'Je vais aller au cinéma.', "I'm going to the cinema.", { tags: ['futur-proche', 'contraction-a'], source: S11, introducedIn: 'u11.l3' });
I(U11, 'u11.reponse', 'On va visiter le musée.', "We're going to visit the museum.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l3' });

I(U11, 'u11.cesoir', 'ce soir', 'this evening', { kind: 'word', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.demain', 'demain', 'tomorrow', { kind: 'word', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.weekend', 'ce week-end', 'this weekend', { kind: 'word', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.semaine', 'la semaine prochaine', 'next week', N('f', { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' }));
I(U11, 'u11.bientot', 'bientôt', 'soon', { kind: 'word', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.apresdem', 'après-demain', 'the day after tomorrow', { kind: 'word', tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.sortirsoir', 'Je vais sortir ce soir.', "I'm going to go out this evening.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.demainvis', 'Demain, je vais visiter Paris.', "Tomorrow I'm going to visit Paris.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.weekrest', 'Ce week-end, nous allons rester.', "This weekend we're going to stay.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });
I(U11, 'u11.bientotvoy', 'Je vais voyager bientôt.', "I'm going to travel soon.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l4' });

I(U11, 'u11.samedi', 'Je vais voyager samedi.', "I'm going to travel on Saturday.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l5' });
I(U11, 'u11.simple', 'Je voyagerai samedi.', 'I will travel on Saturday. (recognise)', { tags: ['futur-proche'], why: 'voyagerai is the simple future. You only need to recognise it. To speak about a plan, use je vais + infinitive.', source: S11, introducedIn: 'u11.l5' });
I(U11, 'u11.gateau', 'Tu vas faire un gâteau.', "You're going to make a cake.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l5' });
I(U11, 'u11.feras', 'Tu feras un gâteau.', 'You will make a cake. (recognise)', { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l5' });
I(U11, 'u11.gateauN', 'un gâteau', 'a cake', N('m', { pic: '🎂', tags: ['gender-agreement'], source: S11, introducedIn: 'u11.l5' }));
I(U11, 'u11.lire', 'Je vais lire un livre.', "I'm going to read a book.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l5' });
I(U11, 'u11.lirai', 'Je lirai un livre.', 'I will read a book. (recognise)', { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l5' });

I(U11, 'u11.ettoi', 'Et toi, tu vas faire quoi ?', 'And you, what are you going to do?', { tags: ['futur-proche', 'question-words'], source: S11, introducedIn: 'u11.l6' });
I(U11, 'u11.moiaussi', 'Moi aussi, je vais sortir.', "Me too, I'm going to go out.", { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l6' });
I(U11, 'u11.super2', 'Super, à samedi !', 'Great, see you on Saturday!', { tags: ['futur-proche'], source: S11, introducedIn: 'u11.l6' });
I(U11, 'u11.pasceweek', 'Je ne vais pas travailler ce week-end.', "I'm not going to work this weekend.", { tags: ['futur-proche', 'neg-ne-pas'], source: S11, introducedIn: 'u11.l6' });

const unit11 = {
  id: 'u11', title: 'Projets', emoji: '🔮', topic: 'Near future with aller, time markers, recognising the simple future',
  can: 'Je peux dire ce que je vais faire ce soir, demain et ce week-end, et reconnaître un futur simple à l’écrit.',
  classRef: 'Classe : unité 13',
  guide: {
    notes: [
      'Near future: present of aller + infinitive. Je vais voyager. Tu vas faire quoi ?',
      'Negative: je ne vais pas voyager. The infinitive stays after pas.',
      'Time words: ce soir, demain, après-demain, ce week-end, la semaine prochaine, bientôt.',
      'Simple future (je voyagerai, tu feras) is for reading only. To talk about a plan, use aller.'
    ],
    edito: 'Édito A1 — le futur proche (chapter reference only).'
  },
  nodes: [
    {
      id: 'u11.l1', kind: 'lesson', title: 'Je vais…', topic: 'aller + infinitive',
      items: ['u11.voyager', 'u11.visiter', 'u11.rester', 'u11.vaisvoy', 'u11.vaisvis', 'u11.vaisrest', 'u11.tuvas', 'u11.nousallons', 'u11.vousallez', 'u11.ilsvont'],
      conj: ['aller', 'voyager', 'visiter', 'rester'],
      sentences: [
        { fr: 'Je vais voyager.', en: "I'm going to travel.", uses: ['u11.vaisvoy', 'u11.voyager'], distract: ['vas', 'voyagerai'] },
        { fr: 'Je vais visiter Paris.', en: "I'm going to visit Paris.", uses: ['u11.vaisvis', 'u11.visiter'], distract: ['visites', 'aller'] },
        { fr: 'Nous allons manger ensemble.', en: "We're going to eat together.", uses: ['u11.nousallons'], distract: ['allez', 'vont'] },
        { fr: 'Ils vont arriver à huit heures.', en: "They're going to arrive at eight.", uses: ['u11.ilsvont'], distract: ['allons', 'va'] }
      ],
      gaps: [
        { fr: 'Je ___ voyager.', ans: 'vais', opts: ['vas', 'allons'], en: "I'm going to travel.", uses: ['u11.vaisvoy'], tags: ['futur-proche'] },
        { fr: 'Tu ___ venir ?', ans: 'vas', opts: ['vais', 'vont'], en: 'Are you going to come?', uses: ['u11.tuvas'], tags: ['futur-proche'] },
        { fr: 'Nous ___ manger ensemble.', ans: 'allons', opts: ['allez', 'vont'], en: "We're going to eat together.", uses: ['u11.nousallons'], tags: ['futur-proche'] },
        { fr: 'Je vais ___ à la maison.', ans: 'rester', opts: ['reste', 'restes'], en: "I'm going to stay home.", uses: ['u11.vaisrest', 'u11.rester'], tags: ['futur-proche'], why: 'After vais, the verb stays in the infinitive.' },
        { fr: 'Vous ___ sortir ?', ans: 'allez', opts: ['allons', 'vas'], en: 'Are you going to go out?', uses: ['u11.vousallez'], tags: ['tu-vous'] }
      ],
      chooses: [
        { en: "I'm going to visit Paris.", ans: 'Je vais visiter Paris.', opts: ['Je vais visite Paris.', 'Je visiter vais Paris.'], uses: ['u11.vaisvis'], tags: ['futur-proche'] },
        { en: "They're going to arrive at eight.", ans: 'Ils vont arriver à huit heures.', opts: ['Ils allez arriver à huit heures.', 'Ils vont arrivent à huit heures.'], uses: ['u11.ilsvont'], tags: ['futur-proche'] }
      ],
      speak: ['Je vais voyager.', 'Nous allons manger ensemble.']
    },
    {
      id: 'u11.l2', kind: 'lesson', title: 'Pas de plan', topic: 'Negative near future',
      items: ['u11.nevais', 'u11.netu', 'u11.neil', 'u11.nenous', 'u11.nevous', 'u11.neils', 'u11.seul', 'u11.seule', 'u11.passeul', 'u11.ellenepas'],
      sentences: [
        { fr: 'Je ne vais pas voyager.', en: "I'm not going to travel.", uses: ['u11.nevais'], distract: ['pas vais', 'ne'] },
        { fr: 'Il ne va pas travailler.', en: "He's not going to work.", uses: ['u11.neil'], distract: ['pas va', 'ne travaille'] },
        { fr: "Nous n'allons pas sortir.", en: "We're not going to go out.", uses: ['u11.nenous'], distract: ['ne allons', 'pas allons'] },
        { fr: 'Elle ne va pas voyager seule.', en: "She isn't going to travel alone.", uses: ['u11.ellenepas', 'u11.seule'], distract: ['seul', 'pas va'] }
      ],
      gaps: [
        { fr: 'Je ne ___ pas voyager.', ans: 'vais', opts: ['vas', 'aller'], en: "I'm not going to travel.", uses: ['u11.nevais'], tags: ['futur-proche', 'neg-ne-pas'] },
        { fr: 'Tu ___ vas pas rester.', ans: 'ne', opts: ['pas', 'ne pas'], en: "You're not going to stay.", uses: ['u11.netu'], tags: ['neg-ne-pas'] },
        { fr: "Nous ___ pas sortir.", ans: "n'allons", opts: ['ne allons', 'allons'], en: "We're not going to go out.", uses: ['u11.nenous'], tags: ['elision'] },
        { fr: 'Elle ne va pas voyager ___.', ans: 'seule', opts: ['seul', 'seuls'], en: "She isn't going to travel alone.", uses: ['u11.seule'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: "I'm not going to travel.", ans: 'Je ne vais pas voyager.', opts: ['Je vais pas voyager.', 'Je ne vais voyager pas.'], uses: ['u11.nevais'], tags: ['neg-ne-pas'] },
        { en: "You're not going to come. (polite)", ans: "Vous n'allez pas venir.", opts: ['Vous ne allez pas venir.', 'Vous allez pas venir.'], uses: ['u11.nevous'], tags: ['elision'] },
        { en: "I'm not going to stay on my own.", ans: 'Je ne vais pas rester seul.', opts: ['Je ne vais pas rester seule.', 'Je vais ne pas rester seul.'], uses: ['u11.passeul', 'u11.seul'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu vas voyager ?' }], sit: 'You are staying.', ans: 'Non, je ne vais pas voyager.', opts: ['Oui, je ne vais pas voyager.', 'Non, je vais voyager.'], uses: ['u11.nevais'] },
        { ctx: [{ s: 'Marc', fr: 'Elle va partir seule ?' }], ans: 'Non, elle ne va pas voyager seule.', opts: ['Oui, elle va voyager seul.', 'Non, elle va rester seule, oui elle voyage.'], uses: ['u11.ellenepas'] }
      ],
      speak: ['Je ne vais pas voyager.', "Nous n'allons pas sortir."]
    },
    { id: 'u11.d1', kind: 'drill', title: 'Sprint : aller', domain: 'allerproch' },
    {
      id: 'u11.l3', kind: 'lesson', title: 'Tu vas quoi ?', topic: 'Questions in the near future',
      items: ['u11.fairequoi', 'u11.vousquoi', 'u11.quand', 'u11.ouvas', 'u11.avecqui', 'u11.estce', 'u11.musee', 'u11.vismusee', 'u11.aucinema', 'u11.reponse'],
      sentences: [
        { fr: 'Tu vas faire quoi ?', en: 'What are you going to do?', uses: ['u11.fairequoi'], distract: ['qui', 'où'] },
        { fr: 'Tu vas aller où ?', en: 'Where are you going to go?', uses: ['u11.ouvas'], distract: ['quoi', 'quand'] },
        { fr: 'Je vais visiter le musée.', en: "I'm going to visit the museum.", uses: ['u11.vismusee', 'u11.musee'], distract: ['cinéma', 'maison'] },
        { fr: 'Je vais aller au cinéma.', en: "I'm going to the cinema.", uses: ['u11.aucinema'], distract: ['à le', 'à la'] }
      ],
      gaps: [
        { fr: 'Tu vas faire ___ ?', ans: 'quoi', opts: ['qui', 'où'], en: 'What are you going to do?', uses: ['u11.fairequoi'], tags: ['question-words'] },
        { fr: 'Tu vas partir ___ ?', ans: 'quand', opts: ['quoi', 'qui'], en: 'When are you going to leave?', uses: ['u11.quand'], tags: ['question-words'] },
        { fr: 'Tu vas venir avec ___ ?', ans: 'qui', opts: ['quoi', 'où'], en: 'Who are you going to come with?', uses: ['u11.avecqui'], tags: ['question-words'] },
        { fr: 'Je vais aller ___ cinéma.', ans: 'au', opts: ['à le', 'à la'], en: "I'm going to the cinema.", uses: ['u11.aucinema'], tags: ['contraction-a'] },
        { fr: 'Est-ce que tu vas ___ ?', ans: 'venir', opts: ['viens', 'vient'], en: 'Are you going to come?', uses: ['u11.estce'], tags: ['futur-proche'] }
      ],
      chooses: [
        { en: 'What are you going to do? (polite)', ans: 'Vous allez faire quoi ?', opts: ['Vous allez faire qui ?', 'Vous faites aller quoi ?'], uses: ['u11.vousquoi'], tags: ['tu-vous'] },
        { en: "We're going to visit the museum.", ans: 'On va visiter le musée.', opts: ['On visiter va le musée.', 'On va visite le musée.'], uses: ['u11.reponse'], tags: ['futur-proche'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu vas faire quoi ?' }], ans: 'Je vais visiter le musée.', opts: ['Je visite vais le musée.', 'Tu vas faire quoi ?'], uses: ['u11.fairequoi', 'u11.vismusee'] },
        { ctx: [{ s: 'Marc', fr: 'Tu vas aller où ?' }], ans: 'Je vais aller au cinéma.', opts: ['Je vais aller à le cinéma.', 'Je vais où aller.'], uses: ['u11.ouvas', 'u11.aucinema'] }
      ],
      speak: ['Tu vas faire quoi ?', 'Je vais visiter le musée.']
    },
    {
      id: 'u11.l4', kind: 'lesson', title: 'Ce soir', topic: 'ce soir, demain, ce week-end, bientôt',
      items: ['u11.cesoir', 'u11.demain', 'u11.weekend', 'u11.semaine', 'u11.bientot', 'u11.apresdem', 'u11.sortirsoir', 'u11.demainvis', 'u11.weekrest', 'u11.bientotvoy'],
      sentences: [
        { fr: 'Je vais sortir ce soir.', en: "I'm going to go out this evening.", uses: ['u11.sortirsoir', 'u11.cesoir'], distract: ['demain', 'bientôt'] },
        { fr: 'Demain, je vais visiter Paris.', en: "Tomorrow I'm going to visit Paris.", uses: ['u11.demainvis', 'u11.demain'], distract: ['hier', 'soir'] },
        { fr: 'Ce week-end, nous allons rester.', en: "This weekend we're going to stay.", uses: ['u11.weekrest', 'u11.weekend'], distract: ['soir', 'bientôt'] },
        { fr: 'Je vais voyager bientôt.', en: "I'm going to travel soon.", uses: ['u11.bientotvoy', 'u11.bientot'], distract: ['demain', 'hier'] }
      ],
      gaps: [
        { fr: 'Je vais sortir ___ .', ans: 'ce soir', opts: ['demain matin hier', 'la semaine hier'], en: "I'm going to go out this evening.", uses: ['u11.cesoir'], tags: ['futur-proche'] },
        { fr: '___, je vais visiter Paris.', ans: 'Demain', opts: ['Hier', 'Bientôt hier'], en: "Tomorrow I'm going to visit Paris.", uses: ['u11.demain'] },
        { fr: '___ , nous allons rester.', ans: 'Ce week-end', opts: ['Ce soir hier', 'La hier'], en: "This weekend we're going to stay.", uses: ['u11.weekend'] },
        { fr: 'Je vais voyager ___.', ans: 'bientôt', opts: ['hier', 'jamais hier'], en: "I'm going to travel soon.", uses: ['u11.bientot'] },
        { fr: 'Je vais partir ___.', ans: 'après-demain', opts: ['hier', 'ce hier'], en: "I'm going to leave the day after tomorrow.", uses: ['u11.apresdem'] },
        { fr: '___ prochaine, je vais voyager.', ans: 'La semaine', opts: ['Le soir', 'Le demain'], en: "Next week I'm going to travel.", uses: ['u11.semaine'] }
      ],
      chooses: [
        { en: "This weekend we're going to stay.", ans: 'Ce week-end, nous allons rester.', opts: ['Ce week-end, nous restons aller.', 'Ce week-end, nous allons restons.'], uses: ['u11.weekrest'], tags: ['futur-proche'] },
        { en: "I'm going to travel soon.", ans: 'Je vais voyager bientôt.', opts: ['Je voyager bientôt.', 'Je vais bientôt voyagerai.'], uses: ['u11.bientotvoy'], tags: ['futur-proche'] }
      ],
      sorts: [{
        q: 'Aujourd’hui ou plus tard ?', buckets: ['aujourd’hui', 'plus tard'], tags: ['futur-proche'],
        cards: [{ t: 'ce soir', b: 0 }, { t: 'demain', b: 1 }, { t: 'après-demain', b: 1 }, { t: 'ce week-end', b: 1 }, { t: 'bientôt', b: 1 }, { t: 'la semaine prochaine', b: 1 }],
        uses: ['u11.cesoir', 'u11.demain', 'u11.apresdem', 'u11.weekend', 'u11.bientot', 'u11.semaine']
      }],
      speak: ['Je vais sortir ce soir.', 'Demain, je vais visiter Paris.']
    },
    {
      id: 'u11.l5', kind: 'lesson', title: 'Pour lire', topic: 'Recognise the simple future; speak with aller',
      items: ['u11.samedi', 'u11.simple', 'u11.gateau', 'u11.feras', 'u11.gateauN', 'u11.lire', 'u11.lirai'],
      sentences: [
        { fr: 'Je vais voyager samedi.', en: "I'm going to travel on Saturday.", uses: ['u11.samedi'], distract: ['voyagerai', 'voyage'] },
        { fr: 'Je voyagerai samedi.', en: 'I will travel on Saturday.', uses: ['u11.simple'], distract: ['vais', 'voyages'] },
        { fr: 'Tu vas faire un gâteau.', en: "You're going to make a cake.", uses: ['u11.gateau', 'u11.gateauN'], distract: ['feras', 'fait'] },
        { fr: 'Je vais lire un livre.', en: "I'm going to read a book.", uses: ['u11.lire'], distract: ['lirai', 'lis'] }
      ],
      gaps: [
        { fr: 'Je ___ voyager samedi. (plan)', ans: 'vais', opts: ['voyagerai', 'voyage'], en: "I'm going to travel on Saturday.", uses: ['u11.samedi'], tags: ['futur-proche'] },
        { fr: 'Tu ___ un gâteau. (written future)', ans: 'feras', opts: ['vas faire', 'fais'], en: 'You will make a cake.', uses: ['u11.feras'], tags: ['futur-proche'] },
        { fr: 'Je ___ un livre. (written future)', ans: 'lirai', opts: ['vais lire', 'lis'], en: 'I will read a book.', uses: ['u11.lirai'], tags: ['futur-proche'] }
      ],
      chooses: [
        { en: 'A plan: I am going to travel on Saturday.', ans: 'Je vais voyager samedi.', opts: ['Je voyagerai samedi.', 'Je suis voyager samedi.'], uses: ['u11.samedi'], tags: ['futur-proche'] },
        { en: 'For reading only: I will travel on Saturday.', ans: 'Je voyagerai samedi.', opts: ['Je vais voyager samedi.', 'Je vais voyagerai samedi.'], uses: ['u11.simple'], tags: ['futur-proche'] },
        { en: 'A plan: you are going to make a cake.', ans: 'Tu vas faire un gâteau.', opts: ['Tu feras un gâteau.', 'Tu vas fais un gâteau.'], uses: ['u11.gateau'], tags: ['futur-proche'] },
        { en: "I'm not going to travel.", ans: 'Je ne vais pas voyager.', opts: ['Je vais pas voyager.', 'Je ne pas vais voyager.'], uses: ['u11.nevais'], tags: ['neg-ne-pas'] }
      ],
      speak: ['Je vais voyager samedi.', 'Je vais lire un livre.']
    },
    {
      id: 'u11.l6', kind: 'story', title: 'Ce week-end', topic: 'Story: Ali and Sara talk about the weekend (guide §13)',
      items: ['u11.ettoi', 'u11.moiaussi', 'u11.super2', 'u11.pasceweek'],
      sentences: [
        { fr: 'Et toi, tu vas faire quoi ?', en: 'And you, what are you going to do?', uses: ['u11.ettoi'], distract: ['qui', 'où'] },
        { fr: 'Moi aussi, je vais sortir.', en: "Me too, I'm going to go out.", uses: ['u11.moiaussi'], distract: ['non plus', 'rester'] },
        { fr: 'Je ne vais pas travailler ce week-end.', en: "I'm not going to work this weekend.", uses: ['u11.pasceweek'], distract: ['vais', 'hier'] },
        { fr: 'Super, à samedi !', en: 'Great, see you on Saturday!', uses: ['u11.super2'], distract: ['dimanche', 'hier'] }
      ],
      gaps: [
        { fr: 'Et toi, tu vas faire ___ ?', ans: 'quoi', opts: ['qui', 'où'], en: 'And you, what are you going to do?', uses: ['u11.ettoi'], tags: ['question-words'] },
        { fr: 'Moi ___, je vais sortir.', ans: 'aussi', opts: ['non plus', 'jamais'], en: "Me too, I'm going to go out.", uses: ['u11.moiaussi'] },
        { fr: 'Super, à ___ !', ans: 'samedi', opts: ['hier', 'lundi matin'], en: 'Great, see you on Saturday!', uses: ['u11.super2'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Ce week-end, je vais sortir. Et toi ?' }], ans: 'Moi aussi, je vais sortir.', opts: ['Moi non plus, je vais rester.', 'Je ne vais pas, moi aussi sortir.'], uses: ['u11.moiaussi'] },
        { ctx: [{ s: 'Sara', fr: 'Tu vas travailler samedi ?' }], ans: 'Non, je ne vais pas travailler ce week-end.', opts: ['Oui, je ne vais pas travailler.', 'Non, je vais travailler ce week-end.'], uses: ['u11.pasceweek'] }
      ],
      story: {
        title: 'Le week-end d’Ali',
        lines: [
          { s: 'Sara', fr: 'Ce week-end, tu vas faire quoi ?', en: 'This weekend, what are you going to do?' },
          { s: 'Ali', fr: 'Je ne vais pas travailler. Je vais visiter un musée.', en: "I'm not going to work. I'm going to visit a museum." },
          { s: 'Sara', fr: 'Et toi, samedi soir ?', en: 'And you, Saturday evening?' },
          { s: 'Ali', fr: 'Je vais sortir. Et toi, tu vas faire quoi ?', en: "I'm going to go out. And you, what are you going to do?" },
          { s: 'Sara', fr: 'Moi aussi, je vais sortir.', en: "Me too, I'm going to go out." },
          { s: 'Ali', fr: 'Super, à samedi !', en: 'Great, see you on Saturday!' }
        ],
        qs: [
          { q: 'Ali va travailler ce week-end ?', ans: 'Non.', opts: ['Oui.', 'Il va travailler samedi matin.'], lines: [1] },
          { q: 'Qu’est-ce qu’Ali va visiter ?', ans: 'Un musée.', opts: ['Un cinéma.', 'Paris, demain.'], lines: [1] },
          { q: 'Sara va sortir ?', ans: 'Oui, elle aussi.', opts: ['Non, elle va rester.', 'Elle va travailler.'], lines: [4] }
        ]
      },
      speak: ['Moi aussi, je vais sortir.', 'Super, à samedi !']
    },
    { id: 'u11.d2', kind: 'drill', title: 'Sprint : projets', domain: 'projets' },
    { id: 'u11.cp', kind: 'checkpoint', title: 'Boss : projets' }
  ]
};

/* ============ UNIT 12 — La météo (guide §14) ============ */
const U12 = 'u12';
const S12 = 'guide-v3 §14';

I(U12, 'u12.queltemps', 'Quel temps fait-il ?', "What's the weather like?", { tags: ['meteo', 'question-forms'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.aparis', 'Quel temps fait-il à Paris ?', "What's the weather like in Paris?", { tags: ['meteo', 'question-forms'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.aujourdhui', "aujourd'hui", 'today', { kind: 'word', tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.beau', 'Il fait beau.', "It's nice weather.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.mauvais', 'Il fait mauvais.', "It's bad weather.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.chaud', 'Il fait chaud.', "It's hot.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.froid', 'Il fait froid.', "It's cold.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.doux', 'Il fait doux.', "It's mild.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.aujbeau', "Aujourd'hui, il fait beau.", "It's nice weather today.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });
I(U12, 'u12.parisbeau', 'À Paris, il fait froid.', "It's cold in Paris.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l1' });

I(U12, 'u12.soleil', 'le soleil', 'the sun', N('m', { pic: '☀️', tags: ['meteo', 'partitive'], source: S12, introducedIn: 'u12.l2' }));
I(U12, 'u12.vent', 'le vent', 'the wind', N('m', { pic: '💨', tags: ['meteo', 'partitive'], source: S12, introducedIn: 'u12.l2' }));
I(U12, 'u12.nuage', 'un nuage', 'a cloud', N('m', { pic: '☁️', tags: ['meteo'], source: S12, introducedIn: 'u12.l2' }));
I(U12, 'u12.nuages', 'des nuages', 'clouds', N('m', { pl: true, pic: '☁️', tags: ['meteo', 'partitive'], source: S12, introducedIn: 'u12.l2' }));
I(U12, 'u12.ysoleil', 'Il y a du soleil.', "It's sunny.", { tags: ['meteo', 'partitive'], why: 'A weather noun uses il y a, not il fait.', source: S12, introducedIn: 'u12.l2' });
I(U12, 'u12.yvent', 'Il y a du vent.', "It's windy.", { tags: ['meteo', 'partitive'], source: S12, introducedIn: 'u12.l2' });
I(U12, 'u12.ynuages', 'Il y a des nuages.', "It's cloudy.", { tags: ['meteo', 'partitive'], source: S12, introducedIn: 'u12.l2' });
I(U12, 'u12.pasnuages', "Il n'y a pas de nuages.", 'There are no clouds.', { tags: ['meteo', 'neg-pas-de'], source: S12, introducedIn: 'u12.l2' });
I(U12, 'u12.ciel', 'le ciel', 'the sky', N('m', { pic: '🌌', tags: ['meteo'], source: S12, introducedIn: 'u12.l2' }));
I(U12, 'u12.cielbleu', 'Le ciel est bleu.', 'The sky is blue.', { tags: ['meteo', 'adj-colour-agreement'], source: S12, introducedIn: 'u12.l2' });

I(U12, 'u12.pleuvoir', 'pleuvoir', 'to rain', { kind: 'verb', pic: '🌧️', tags: ['meteo'], source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.neiger', 'neiger', 'to snow', { kind: 'verb', pic: '❄️', tags: ['meteo'], source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.pleut', 'Il pleut.', "It's raining.", { tags: ['meteo'], why: 'Rain and snow are verbs with impersonal il: il pleut, il neige.', source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.neige', 'Il neige.', "It's snowing.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.paspleut', 'Il ne pleut pas.', "It isn't raining.", { tags: ['meteo', 'neg-ne-pas'], source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.pasneige', 'Il ne neige pas.', "It isn't snowing.", { tags: ['meteo', 'neg-ne-pas'], source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.pluie', 'la pluie', 'the rain', N('f', { pic: '🌧️', tags: ['meteo'], source: S12, introducedIn: 'u12.l3' }));
I(U12, 'u12.neigeN', 'la neige', 'the snow', N('f', { pic: '❄️', tags: ['meteo'], source: S12, introducedIn: 'u12.l3' }));
I(U12, 'u12.beaucoup', 'Il pleut beaucoup.', "It's raining a lot.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l3' });
I(U12, 'u12.unpeu', 'Il neige un peu.', "It's snowing a little.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l3' });

I(U12, 'u12.aimehiver', "J'aime l'hiver.", 'I like winter.', { tags: ['meteo', 'seasons'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.aimeete', "J'aime l'été.", 'I like summer.', { tags: ['meteo', 'seasons'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.enhiver', 'En hiver, il neige.', 'In winter, it snows.', { tags: ['meteo', 'seasons'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.enete', 'En été, il fait chaud.', 'In summer, it is hot.', { tags: ['meteo', 'seasons'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.auprintemps', 'Au printemps, il fait doux.', 'In spring, it is mild.', { tags: ['meteo', 'seasons'], why: 'printemps takes au. été, automne and hiver take en.', source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.enautomne', "En automne, il y a du vent.", "In autumn, it's windy.", { tags: ['meteo', 'seasons', 'partitive'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.prefere', "Je préfère l'été.", 'I prefer summer.', { tags: ['meteo', 'seasons'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.deteste', 'Je déteste la pluie.', 'I hate the rain.', { tags: ['meteo'], source: S12, introducedIn: 'u12.l4' });
I(U12, 'u12.parapluie', 'le parapluie', 'umbrella', N('m', { pic: '☂️', tags: ['meteo'], source: S12, introducedIn: 'u12.l4' }));
I(U12, 'u12.prendspara', 'Je prends un parapluie.', 'I take an umbrella.', { tags: ['meteo'], source: S12, introducedIn: 'u12.l4' });

I(U12, 'u12.cheztoi', 'Et chez toi ?', 'And where you are?', { tags: ['meteo', 'question-forms'], source: S12, introducedIn: 'u12.l5' });
I(U12, 'u12.iciaussi', 'Ici aussi, il fait beau.', "Here too, it's nice weather.", { tags: ['meteo'], source: S12, introducedIn: 'u12.l5' });
I(U12, 'u12.dommage', 'Dommage !', 'What a shame!', { tags: ['meteo'], source: S12, introducedIn: 'u12.l5' });
I(U12, 'u12.tantmieux', 'Tant mieux !', 'So much the better!', { tags: ['meteo'], source: S12, introducedIn: 'u12.l5' });

const unit12 = {
  id: 'u12', title: 'La météo', emoji: '🌦️', topic: 'Weather: il fait, il y a, il pleut, seasons',
  can: 'Je peux dire le temps qu’il fait, parler du soleil, de la pluie et de la neige, et dire la saison que j’aime.',
  classRef: 'Classe : unité 14',
  guide: {
    notes: [
      'Adjective: il fait beau, mauvais, chaud, froid, doux. Not « il est beau » for the weather.',
      'Noun: il y a du soleil, du vent, des nuages. After a negative: il n’y a pas de nuages.',
      'Verbs: il pleut, il neige, il ne pleut pas.',
      'Seasons: en été, en automne, en hiver, but au printemps.'
    ],
    edito: 'Édito A1 — la météo (chapter reference only).'
  },
  nodes: [
    {
      id: 'u12.l1', kind: 'lesson', title: 'Quel temps', topic: 'il fait + adjective',
      items: ['u12.queltemps', 'u12.aparis', 'u12.aujourdhui', 'u12.beau', 'u12.mauvais', 'u12.chaud', 'u12.froid', 'u12.doux', 'u12.aujbeau', 'u12.parisbeau'],
      sentences: [
        { fr: 'Quel temps fait-il ?', en: "What's the weather like?", uses: ['u12.queltemps'], distract: ['est', 'a'] },
        { fr: 'Il fait beau.', en: "It's nice weather.", uses: ['u12.beau'], distract: ['est', 'y a'] },
        { fr: 'Il fait froid.', en: "It's cold.", uses: ['u12.froid'], distract: ['chaud', 'doux'] },
        { fr: "Aujourd'hui, il fait beau.", en: "It's nice weather today.", uses: ['u12.aujbeau', 'u12.aujourdhui'], distract: ['hier', 'mauvais'] }
      ],
      gaps: [
        { fr: 'Il ___ beau.', ans: 'fait', opts: ['est', 'a'], en: "It's nice weather.", uses: ['u12.beau'], tags: ['meteo'], why: 'Weather with an adjective uses il fait.' },
        { fr: 'Il fait ___.', ans: 'chaud', opts: ['froid', 'doux'], en: "It's hot.", uses: ['u12.chaud'], tags: ['meteo'] },
        { fr: 'Il fait ___.', ans: 'mauvais', opts: ['beau', 'doux'], en: "It's bad weather.", uses: ['u12.mauvais'], tags: ['meteo'] },
        { fr: 'À Paris, il fait ___.', ans: 'froid', opts: ['chaud', 'beau'], en: "It's cold in Paris.", uses: ['u12.parisbeau'], tags: ['meteo'] },
        { fr: 'Quel temps ___-il à Paris ?', ans: 'fait', opts: ['est', 'a'], en: "What's the weather like in Paris?", uses: ['u12.aparis'], tags: ['meteo'] }
      ],
      chooses: [
        { en: "It's mild.", ans: 'Il fait doux.', opts: ['Il est doux.', 'Il y a doux.'], uses: ['u12.doux'], tags: ['meteo'] },
        { en: "It's nice weather today.", ans: "Aujourd'hui, il fait beau.", opts: ["Aujourd'hui, il est beau.", "Aujourd'hui, il fait du beau."], uses: ['u12.aujbeau'], tags: ['meteo'] }
      ],
      sorts: [{
        q: 'Agréable ou pas ?', buckets: ['agréable', 'pas agréable'], tags: ['meteo'],
        cards: [{ t: 'il fait beau', b: 0 }, { t: 'il fait doux', b: 0 }, { t: 'il fait chaud', b: 0 }, { t: 'il fait froid', b: 1 }, { t: 'il fait mauvais', b: 1 }, { t: 'il fait très froid', b: 1 }],
        uses: ['u12.beau', 'u12.doux', 'u12.chaud', 'u12.froid', 'u12.mauvais']
      }],
      speak: ['Quel temps fait-il ?', 'Il fait beau.']
    },
    {
      id: 'u12.l2', kind: 'lesson', title: 'Du soleil', topic: 'il y a + weather noun',
      items: ['u12.soleil', 'u12.vent', 'u12.nuage', 'u12.nuages', 'u12.ysoleil', 'u12.yvent', 'u12.ynuages', 'u12.pasnuages', 'u12.ciel', 'u12.cielbleu'],
      sentences: [
        { fr: 'Il y a du soleil.', en: "It's sunny.", uses: ['u12.ysoleil', 'u12.soleil'], distract: ['fait', 'de la'] },
        { fr: 'Il y a du vent.', en: "It's windy.", uses: ['u12.yvent', 'u12.vent'], distract: ['fait', 'de la'] },
        { fr: 'Il y a des nuages.', en: "It's cloudy.", uses: ['u12.ynuages', 'u12.nuages'], distract: ['du', 'de la'] },
        { fr: 'Le ciel est bleu.', en: 'The sky is blue.', uses: ['u12.cielbleu', 'u12.ciel'], distract: ['gris', 'noir'] }
      ],
      gaps: [
        { fr: 'Il y a ___ soleil.', ans: 'du', opts: ['de la', 'de le'], en: "It's sunny.", uses: ['u12.ysoleil'], tags: ['partitive', 'meteo'] },
        { fr: 'Il y a ___ vent.', ans: 'du', opts: ['de la', 'des'], en: "It's windy.", uses: ['u12.yvent'], tags: ['partitive'] },
        { fr: 'Il y a ___ nuages.', ans: 'des', opts: ['du', 'de la'], en: "It's cloudy.", uses: ['u12.ynuages'], tags: ['partitive'] },
        { fr: "Il n'y a pas ___ nuages.", ans: 'de', opts: ['des', 'du'], en: 'There are no clouds.', uses: ['u12.pasnuages'], tags: ['neg-pas-de'] },
        { fr: 'Il ___ du soleil.', ans: 'y a', opts: ['fait', 'est'], en: "It's sunny.", uses: ['u12.ysoleil'], tags: ['meteo'], why: 'soleil is a noun, so il y a.' }
      ],
      chooses: [
        { en: "It's sunny.", ans: 'Il y a du soleil.', opts: ['Il fait du soleil.', 'Il est du soleil.'], uses: ['u12.ysoleil'], tags: ['meteo'] },
        { en: 'There are no clouds.', ans: "Il n'y a pas de nuages.", opts: ["Il n'y a pas des nuages.", "Il ne fait pas de nuages."], uses: ['u12.pasnuages'], tags: ['neg-pas-de'] }
      ],
      sorts: [{
        q: 'il fait ou il y a ?', buckets: ['il fait', 'il y a'], tags: ['meteo'],
        cards: [{ t: '… beau', b: 0 }, { t: '… froid', b: 0 }, { t: '… chaud', b: 0 }, { t: '… du soleil', b: 1 }, { t: '… du vent', b: 1 }, { t: '… des nuages', b: 1 }],
        uses: ['u12.beau', 'u12.froid', 'u12.chaud', 'u12.ysoleil', 'u12.yvent', 'u12.ynuages']
      }],
      speak: ['Il y a du soleil.', 'Le ciel est bleu.']
    },
    { id: 'u12.d1', kind: 'drill', title: 'Sprint : il fait', domain: 'metafait' },
    {
      id: 'u12.l3', kind: 'lesson', title: 'Il pleut', topic: 'il pleut, il neige',
      items: ['u12.pleuvoir', 'u12.neiger', 'u12.pleut', 'u12.neige', 'u12.paspleut', 'u12.pasneige', 'u12.pluie', 'u12.neigeN', 'u12.beaucoup', 'u12.unpeu'],
      sentences: [
        { fr: 'Il pleut.', en: "It's raining.", uses: ['u12.pleut', 'u12.pleuvoir'], distract: ['fait', 'neige'] },
        { fr: 'Il neige.', en: "It's snowing.", uses: ['u12.neige', 'u12.neiger'], distract: ['pleut', 'fait'] },
        { fr: 'Il ne pleut pas.', en: "It isn't raining.", uses: ['u12.paspleut'], distract: ['pas pleut', 'neige'] },
        { fr: 'Il pleut beaucoup.', en: "It's raining a lot.", uses: ['u12.beaucoup'], distract: ['peu', 'neige'] }
      ],
      gaps: [
        { fr: 'Il ___.', ans: 'pleut', opts: ['pleuvoir', 'fait pluie'], en: "It's raining.", uses: ['u12.pleut'], tags: ['meteo'] },
        { fr: 'Il ___.', ans: 'neige', opts: ['neiger', 'fait neige'], en: "It's snowing.", uses: ['u12.neige'], tags: ['meteo'] },
        { fr: 'Il ne ___ pas.', ans: 'pleut', opts: ['pleuvoir', 'pleuve'], en: "It isn't raining.", uses: ['u12.paspleut'], tags: ['neg-ne-pas'] },
        { fr: 'Il neige un ___.', ans: 'peu', opts: ['beaucoup', 'pas'], en: "It's snowing a little.", uses: ['u12.unpeu'] },
        { fr: 'La ___ tombe.', ans: 'pluie', opts: ['neige', 'vent'], en: 'The rain is falling.', uses: ['u12.pluie'] }
      ],
      chooses: [
        { en: "It isn't snowing.", ans: 'Il ne neige pas.', opts: ['Il neige pas ne.', 'Il ne neiger pas.'], uses: ['u12.pasneige'], tags: ['neg-ne-pas'] },
        { en: 'The snow.', ans: 'la neige', opts: ['le neige', 'la neiger'], uses: ['u12.neigeN'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Tu sors ?' }], sit: 'It is raining hard.', ans: 'Non, il pleut beaucoup.', opts: ['Oui, il neige un peu.', 'Non, il fait beau.'], uses: ['u12.beaucoup'] },
        { ctx: [{ s: 'Marc', fr: 'Il neige ?' }], ans: 'Non, il ne neige pas.', opts: ['Oui, il ne neige pas.', 'Non, il pleut, il neige oui.'], uses: ['u12.pasneige'] }
      ],
      speak: ['Il pleut.', 'Il neige.']
    },
    {
      id: 'u12.l4', kind: 'lesson', title: 'Saisons', topic: 'Seasons with the weather',
      items: ['u12.aimehiver', 'u12.aimeete', 'u12.enhiver', 'u12.enete', 'u12.auprintemps', 'u12.enautomne', 'u12.prefere', 'u12.deteste', 'u12.parapluie', 'u12.prendspara'],
      sentences: [
        { fr: "J'aime l'hiver.", en: 'I like winter.', uses: ['u12.aimehiver'], distract: ['été', 'printemps'] },
        { fr: 'En hiver, il neige.', en: 'In winter, it snows.', uses: ['u12.enhiver'], distract: ['au', 'été'] },
        { fr: 'Au printemps, il fait doux.', en: 'In spring, it is mild.', uses: ['u12.auprintemps'], distract: ['en', 'hiver'] },
        { fr: 'Je prends un parapluie.', en: 'I take an umbrella.', uses: ['u12.prendspara', 'u12.parapluie'], distract: ['soleil', 'neige'] }
      ],
      gaps: [
        { fr: 'En ___, il neige.', ans: 'hiver', opts: ['été', 'printemps'], en: 'In winter, it snows.', uses: ['u12.enhiver'], tags: ['seasons'] },
        { fr: '___ printemps, il fait doux.', ans: 'Au', opts: ['En', 'À la'], en: 'In spring, it is mild.', uses: ['u12.auprintemps'], tags: ['seasons'], why: 'printemps is masculine: au printemps.' },
        { fr: 'En ___, il fait chaud.', ans: 'été', opts: ['hiver', 'printemps'], en: 'In summer, it is hot.', uses: ['u12.enete'], tags: ['seasons'] },
        { fr: "En automne, il y a du ___.", ans: 'vent', opts: ['soleil', 'pluie'], en: "In autumn, it's windy.", uses: ['u12.enautomne'], tags: ['partitive'] },
        { fr: "Je ___ l'été.", ans: 'préfère', opts: ['préfères', 'aimer'], en: 'I prefer summer.', uses: ['u12.prefere'] },
        { fr: 'Je déteste la ___.', ans: 'pluie', opts: ['neige', 'soleil'], en: 'I hate the rain.', uses: ['u12.deteste'] }
      ],
      chooses: [
        { en: 'I like summer.', ans: "J'aime l'été.", opts: ["J'aime le été.", "J'aime au été."], uses: ['u12.aimeete'], tags: ['seasons'] },
        { en: 'I take an umbrella.', ans: 'Je prends un parapluie.', opts: ['Je prends une parapluie.', 'Je fais un parapluie.'], uses: ['u12.prendspara'], tags: ['gender-agreement'] }
      ],
      sorts: [{
        q: 'en ou au ?', buckets: ['en', 'au'], tags: ['seasons'],
        cards: [{ t: '… été', b: 0 }, { t: '… automne', b: 0 }, { t: '… hiver', b: 0 }, { t: '… printemps', b: 1 }],
        uses: ['u12.enete', 'u12.enautomne', 'u12.enhiver', 'u12.auprintemps']
      }],
      speak: ["J'aime l'hiver.", 'Au printemps, il fait doux.']
    },
    {
      id: 'u12.l5', kind: 'story', title: 'Deux villes', topic: 'Story: weather in Tehran and Paris (guide §14)',
      items: ['u12.cheztoi', 'u12.iciaussi', 'u12.dommage', 'u12.tantmieux'],
      sentences: [
        { fr: 'Et chez toi ?', en: 'And where you are?', uses: ['u12.cheztoi'], distract: ['ici', 'demain'] },
        { fr: 'Ici aussi, il fait beau.', en: "Here too, it's nice weather.", uses: ['u12.iciaussi'], distract: ['froid', 'pluie'] },
        { fr: 'Dommage !', en: 'What a shame!', uses: ['u12.dommage'], distract: ['mieux', 'beau'] },
        { fr: 'Tant mieux !', en: 'So much the better!', uses: ['u12.tantmieux'], distract: ['dommage', 'pire'] }
      ],
      gaps: [
        { fr: 'Et ___ toi ?', ans: 'chez', opts: ['à', 'dans'], en: 'And where you are?', uses: ['u12.cheztoi'] },
        { fr: 'Ici aussi, il fait ___.', ans: 'beau', opts: ['soleil', 'pluie'], en: "Here too, it's nice weather.", uses: ['u12.iciaussi'], tags: ['meteo'] },
        { fr: '___ ! Il pleut.', ans: 'Dommage', opts: ['Tant mieux', 'Super'], en: "What a shame! It's raining.", uses: ['u12.dommage'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'À Paris, il fait beau. Et chez toi ?' }], ans: 'Ici aussi, il fait beau.', opts: ['Dommage, il fait beau.', 'Tant mieux, il pleut beaucoup.'], uses: ['u12.iciaussi', 'u12.cheztoi'] },
        { ctx: [{ s: 'Ali', fr: 'À Téhéran, il pleut.' }], ans: 'Dommage !', opts: ['Tant mieux, il pleut !', 'Il fait du soleil.'], uses: ['u12.dommage'] }
      ],
      story: {
        title: 'Paris et Téhéran',
        lines: [
          { s: 'Sara', fr: 'Ali, quel temps fait-il à Téhéran ?', en: "Ali, what's the weather like in Tehran?" },
          { s: 'Ali', fr: "Il pleut. Il n'y a pas de soleil.", en: "It's raining. There is no sun." },
          { s: 'Sara', fr: 'Dommage ! À Paris, il fait beau. Il y a du soleil.', en: "What a shame! In Paris it's nice. It's sunny." },
          { s: 'Ali', fr: 'Tant mieux ! Et demain ?', en: 'Good for you! And tomorrow?' },
          { s: 'Sara', fr: 'Demain, il va faire froid.', en: "Tomorrow it's going to be cold." },
          { s: 'Ali', fr: 'Ici aussi. Je prends un parapluie.', en: 'Here too. I take an umbrella.' }
        ],
        qs: [
          { q: 'Quel temps fait-il à Téhéran ?', ans: 'Il pleut.', opts: ['Il fait beau.', 'Il neige.'], lines: [1] },
          { q: 'Quel temps fait-il à Paris ?', ans: 'Il fait beau.', opts: ['Il pleut.', 'Il neige.'], lines: [2] },
          { q: 'Que prend Ali ?', ans: 'Un parapluie.', opts: ['Un café.', 'Le soleil.'], lines: [5] }
        ]
      },
      speak: ['Et chez toi ?', 'Dommage !']
    },
    { id: 'u12.d2', kind: 'drill', title: 'Sprint : météo', domain: 'meteomots' },
    { id: 'u12.cp', kind: 'checkpoint', title: 'Boss : météo' }
  ]
};

/* ============ UNIT 13 — Chez moi (guide §15–16) ============ */
const U13 = 'u13';
const S13 = 'guide-v3 §15';
const S16 = 'guide-v3 §16';

I(U13, 'u13.cuisine', 'la cuisine', 'kitchen', N('f', { pic: '🍳', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.salon', 'le salon', 'living room', N('m', { pic: '🛋️', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.chambre', 'la chambre', 'bedroom', N('f', { pic: '🛏️', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.sdb', 'la salle de bain', 'bathroom', N('f', { pic: '🛁', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.jardin', 'le jardin', 'garden', N('m', { pic: '🌳', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.balcon', 'le balcon', 'balcony', N('m', { pic: '🌇', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.couloir', 'le couloir', 'corridor', N('m', { pic: '🚪', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.bureau', 'le bureau', 'office / study', N('m', { pic: '🖥️', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.entree', "l'entrée", 'entrance hall', N('f', { pic: '🚪', tags: ['prep-place', 'elision'], source: S13, introducedIn: 'u13.l1' }));
I(U13, 'u13.appart', "l'appartement", 'flat', N('m', { pic: '🏢', tags: ['prep-place'], source: S13, introducedIn: 'u13.l1' }));

I(U13, 'u13.table', 'la table', 'table', N('f', { pic: '🪑', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.chaise', 'la chaise', 'chair', N('f', { pic: '🪑', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.lit', 'le lit', 'bed', N('m', { pic: '🛏️', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.canape', 'le canapé', 'sofa', N('m', { pic: '🛋️', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.armoire', "l'armoire", 'wardrobe', N('f', { pic: '🚪', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.lampe', 'la lampe', 'lamp', N('f', { pic: '💡', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.fenetre', 'la fenêtre', 'window', N('f', { pic: '🪟', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.porte', 'la porte', 'door', N('f', { pic: '🚪', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.miroir', 'le miroir', 'mirror', N('m', { pic: '🪞', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));
I(U13, 'u13.tapis', 'le tapis', 'rug', N('m', { pic: '🧶', tags: ['prep-place'], source: S13, introducedIn: 'u13.l2' }));

I(U13, 'u13.ilya', 'Il y a un salon.', 'There is a living room.', { tags: ['prep-place'], why: 'Il y a = there is / there are. The noun keeps un, une or des.', source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.ilyach', 'Il y a une chambre.', 'There is a bedroom.', { tags: ['prep-place'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.pasde', "Il n'y a pas de jardin.", 'There is no garden.', { tags: ['prep-place', 'neg-pas-de'], why: 'After a negative, un/une/des become de: il n’y a pas de jardin.', source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.pasbalcon', "Il n'y a pas de balcon.", 'There is no balcony.', { tags: ['neg-pas-de'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.deuxch', 'Il y a deux chambres.', 'There are two bedrooms.', { tags: ['prep-place'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.grand', 'grand', 'big (masculine)', { kind: 'word', fem: 'grande', tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.grande', 'grande', 'big (feminine)', { kind: 'word', tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.petit', 'petit', 'small (masculine)', { kind: 'word', fem: 'petite', tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.petite', 'petite', 'small (feminine)', { kind: 'word', tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l3' });
I(U13, 'u13.grandappart', "L'appartement est grand.", 'The flat is big.', { tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l3' });

I(U13, 'u13.dans', 'dans', 'in / inside', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.sur', 'sur', 'on', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.sous', 'sous', 'under', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.devant', 'devant', 'in front of', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.derriere', 'derrière', 'behind', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.entre', 'entre', 'between', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.chatsur', 'Le chat est sur la table.', 'The cat is on the table.', { tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.chatsous', 'Le sac est sous la chaise.', 'The bag is under the chair.', { tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.devantporte', 'Le chat est devant la porte.', 'The cat is in front of the door.', { tags: ['prep-place'], source: S13, introducedIn: 'u13.l4' });
I(U13, 'u13.ouchat', 'Où est le chat ?', 'Where is the cat?', { tags: ['prep-place', 'question-words'], source: S13, introducedIn: 'u13.l4' });

I(U13, 'u13.bleu', 'bleu', 'blue', { kind: 'word', fem: 'bleue', pic: '🔵', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.vert', 'vert', 'green', { kind: 'word', fem: 'verte', pic: '🟢', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.noir', 'noir', 'black', { kind: 'word', fem: 'noire', pic: '⚫', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.blanc', 'blanc', 'white', { kind: 'word', fem: 'blanche', pic: '⚪', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.gris', 'gris', 'grey', { kind: 'word', fem: 'grise', pic: '🩶', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.rouge', 'rouge', 'red', { kind: 'word', fem: 'rouge', pic: '🔴', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.jaune', 'jaune', 'yellow', { kind: 'word', fem: 'jaune', pic: '🟡', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.marron', 'marron', 'brown (does not change)', { kind: 'word', fem: 'marron', pic: '🟤', tags: ['adj-colour-agreement'], why: 'marron never takes an ending: des sacs marron.', source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.orange', 'orange', 'orange (does not change)', { kind: 'word', fem: 'orange', pic: '🟠', tags: ['adj-colour-agreement'], why: 'orange the colour never changes: une lampe orange.', source: S13, introducedIn: 'u13.l5' });
I(U13, 'u13.rose', 'rose', 'pink', { kind: 'word', fem: 'rose', pic: '🩷', tags: ['adj-colour-agreement'], source: S13, introducedIn: 'u13.l5' });

I(U13, 'u13.voilaappart', 'Voilà mon appartement.', 'Here is my flat.', { tags: ['prep-place', 'poss-gender'], source: S13, introducedIn: 'u13.l6' });
I(U13, 'u13.petitmais', 'Il est petit, mais j’aime.', "It's small, but I like it.", { tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l6' });
I(U13, 'u13.jolie', 'La chambre est jolie.', 'The bedroom is pretty.', { tags: ['gender-agreement'], source: S13, introducedIn: 'u13.l6' });
I(U13, 'u13.oucanap', 'Où est le canapé ?', 'Where is the sofa?', { tags: ['prep-place', 'question-words'], source: S13, introducedIn: 'u13.l6' });

I(U13, 'u13.banque', 'la banque', 'bank', N('f', { pic: '🏦', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' }));
I(U13, 'u13.poste', 'la poste', 'post office', N('f', { pic: '📮', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' }));
I(U13, 'u13.parc', 'le parc', 'park', N('m', { pic: '🌳', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' }));
I(U13, 'u13.boulangerie', 'la boulangerie', 'bakery', N('f', { pic: '🥖', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' }));
I(U13, 'u13.super', 'le supermarché', 'supermarket', N('m', { pic: '🛒', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' }));
I(U13, 'u13.ouse', 'Où se trouve la banque ?', 'Where is the bank?', { tags: ['prep-place', 'question-forms'], source: S13, introducedIn: 'u13.l7' });
I(U13, 'u13.enface', 'en face', 'opposite', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' });
I(U13, 'u13.pres', 'près de', 'near', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' });
I(U13, 'u13.loin', 'loin de', 'far from', { kind: 'word', tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' });
I(U13, 'u13.faceposte', 'La poste est en face.', 'The post office is opposite.', { tags: ['prep-place'], source: S13, introducedIn: 'u13.l7' });

I(U13, 'u13.vaisselle', 'faire la vaisselle', 'to do the dishes', { pic: '🍽️', tags: ['prep-place'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.mettretable', 'faire la lessive', 'to do the laundry', { pic: '🧺', tags: ['prep-place'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.ranger', 'ranger', 'to tidy', { kind: 'verb', pic: '🧹', tags: ['er-spelling'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.menage', 'faire le ménage', 'to do the housework', { pic: '🧹', tags: ['prep-place'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.poubelle', 'la poubelle', 'bin', N('f', { pic: '🗑️', tags: ['gender-agreement'], source: S16, introducedIn: 'u13.l8' }));
I(U13, 'u13.linge', 'le linge', 'laundry', N('m', { pic: '👕', tags: ['gender-agreement'], source: S16, introducedIn: 'u13.l8' }));
I(U13, 'u13.jemets', 'Je mets la table.', 'I set the table.', { tags: ['verb-forms'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.faisvais', 'Je fais la vaisselle.', 'I do the dishes.', { tags: ['verb-forms'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.jerange', 'Je range la chambre.', 'I tidy the bedroom.', { tags: ['er-spelling'], source: S16, introducedIn: 'u13.l8' });
I(U13, 'u13.ellamet', "Elle met le linge dans l'armoire.", 'She puts the laundry in the wardrobe.', { tags: ['verb-forms', 'prep-place'], source: S16, introducedIn: 'u13.l8' });

I(U13, 'u13.quifait', 'Qui fait la vaisselle ?', 'Who does the dishes?', { tags: ['question-words'], source: S16, introducedIn: 'u13.l9' });
I(U13, 'u13.cestmoi', "C'est moi.", "It's me.", { tags: ['prep-place'], source: S16, introducedIn: 'u13.l9' });
I(U13, 'u13.etmoi', 'Et moi, je range.', 'And I tidy.', { tags: ['er-spelling'], source: S16, introducedIn: 'u13.l9' });
I(U13, 'u13.ensemble2', 'On fait le ménage ensemble.', 'We do the housework together.', { tags: ['prep-place'], source: S16, introducedIn: 'u13.l9' });

const unit13 = {
  id: 'u13', title: 'Chez moi', emoji: '🏠', topic: 'Rooms, furniture, there is, place, colours, chores',
  can: 'Je peux décrire mon appartement, dire où sont les choses, accorder les couleurs, et dire qui fait le ménage.',
  classRef: 'Classe : unités 15 et 16',
  guide: {
    notes: [
      'Il y a un salon. Il n’y a pas de jardin (pas de, not pas un).',
      'Place: dans, sur, sous, devant, derrière, entre. Où est le chat ?',
      'Colours agree: un sac bleu, une voiture bleue. marron and orange never change.',
      'Chores with mettre: je mets, tu mets, il met, nous mettons, vous mettez, ils mettent.'
    ],
    edito: 'Édito A1 — la maison et les tâches (chapter reference only).'
  },
  nodes: [
    {
      id: 'u13.l1', kind: 'lesson', title: 'Les pièces', topic: 'Rooms in a flat',
      items: ['u13.cuisine', 'u13.salon', 'u13.chambre', 'u13.sdb', 'u13.jardin', 'u13.balcon', 'u13.couloir', 'u13.bureau', 'u13.entree', 'u13.appart'],
      sentences: [
        { fr: "L'appartement a une cuisine et un salon.", en: 'The flat has a kitchen and a living room.', uses: ['u13.appart', 'u13.cuisine', 'u13.salon'], distract: ['chambre', 'jardin'] },
        { fr: 'La chambre est à côté de la salle de bain.', en: 'The bedroom is next to the bathroom.', uses: ['u13.chambre', 'u13.sdb'], distract: ['cuisine', 'salon'] },
        { fr: 'Le jardin est derrière la cuisine.', en: 'The garden is behind the kitchen.', uses: ['u13.jardin', 'u13.cuisine'], distract: ['balcon', 'bureau'] },
        { fr: "L'entrée donne sur le couloir.", en: 'The entrance hall opens onto the corridor.', uses: ['u13.entree', 'u13.couloir'], distract: ['balcon', 'bureau'] }
      ],
      gaps: [
        { fr: 'Je travaille dans le ___.', ans: 'bureau', opts: ['jardin', 'balcon'], en: 'I work in the study.', uses: ['u13.bureau'] },
        { fr: 'On mange dans la ___.', ans: 'cuisine', opts: ['chambre', 'salle'], en: 'We eat in the kitchen.', uses: ['u13.cuisine'] },
        { fr: 'Je dors dans la ___.', ans: 'chambre', opts: ['cuisine', 'entrée'], en: 'I sleep in the bedroom.', uses: ['u13.chambre'] },
        { fr: 'Il y a un ___ petit.', ans: 'balcon', opts: ['cuisine', 'chambre'], en: 'There is a small balcony.', uses: ['u13.balcon'] }
      ],
      sorts: [{
        q: 'Dans l’appartement ou dehors ?', buckets: ['dedans', 'dehors'], tags: ['prep-place'],
        cards: [{ t: 'la cuisine', b: 0 }, { t: 'le salon', b: 0 }, { t: 'la chambre', b: 0 }, { t: 'le jardin', b: 1 }, { t: 'le balcon', b: 1 }, { t: 'le couloir', b: 0 }],
        uses: ['u13.cuisine', 'u13.salon', 'u13.chambre', 'u13.jardin', 'u13.balcon', 'u13.couloir']
      }],
      speak: ["L'appartement a une cuisine et un salon.", 'Je dors dans la chambre.']
    },
    {
      id: 'u13.l2', kind: 'lesson', title: 'Meubles', topic: 'Furniture',
      items: ['u13.table', 'u13.chaise', 'u13.lit', 'u13.canape', 'u13.armoire', 'u13.lampe', 'u13.fenetre', 'u13.porte', 'u13.miroir', 'u13.tapis'],
      sentences: [
        { fr: 'La table et la chaise sont dans la cuisine.', en: 'The table and the chair are in the kitchen.', uses: ['u13.table', 'u13.chaise'], distract: ['lit', 'canapé'] },
        { fr: 'Le lit est dans la chambre.', en: 'The bed is in the bedroom.', uses: ['u13.lit'], distract: ['table', 'porte'] },
        { fr: 'Le canapé est devant la fenêtre.', en: 'The sofa is in front of the window.', uses: ['u13.canape', 'u13.fenetre'], distract: ['lit', 'porte'] },
        { fr: "L'armoire est près de la porte.", en: 'The wardrobe is near the door.', uses: ['u13.armoire', 'u13.porte'], distract: ['lampe', 'tapis'] }
      ],
      gaps: [
        { fr: 'La ___ est dans la cuisine.', ans: 'table', opts: ['lit', 'armoire'], en: 'The table is in the kitchen.', uses: ['u13.table'] },
        { fr: 'Le ___ est dans la chambre.', ans: 'lit', opts: ['canapé', 'miroir'], en: 'The bed is in the bedroom.', uses: ['u13.lit'] },
        { fr: 'La ___ est sur la table.', ans: 'lampe', opts: ['fenêtre', 'porte'], en: 'The lamp is on the table.', uses: ['u13.lampe'] },
        { fr: 'Le ___ est sous la table.', ans: 'tapis', opts: ['miroir', 'lit'], en: 'The rug is under the table.', uses: ['u13.tapis'] },
        { fr: 'Le ___ est dans la salle de bain.', ans: 'miroir', opts: ['canapé', 'lit'], en: 'The mirror is in the bathroom.', uses: ['u13.miroir'] }
      ],
      speak: ['La table et la chaise sont dans la cuisine.', 'Le lit est dans la chambre.']
    },
    { id: 'u13.d1', kind: 'drill', title: 'Sprint : pièces', domain: 'pieces' },
    {
      id: 'u13.l3', kind: 'lesson', title: 'Il y a', topic: "il y a / il n'y a pas de",
      items: ['u13.ilya', 'u13.ilyach', 'u13.pasde', 'u13.pasbalcon', 'u13.deuxch', 'u13.grand', 'u13.grande', 'u13.petit', 'u13.petite', 'u13.grandappart'],
      sentences: [
        { fr: 'Il y a un salon.', en: 'There is a living room.', uses: ['u13.ilya'], distract: ['pas de', 'une'] },
        { fr: "Il n'y a pas de jardin.", en: 'There is no garden.', uses: ['u13.pasde'], distract: ['un', 'pas un'] },
        { fr: 'Il y a deux chambres.', en: 'There are two bedrooms.', uses: ['u13.deuxch'], distract: ['de', 'une'] },
        { fr: "L'appartement est grand.", en: 'The flat is big.', uses: ['u13.grandappart', 'u13.grand'], distract: ['grande', 'petite'] }
      ],
      gaps: [
        { fr: 'Il y a ___ chambre.', ans: 'une', opts: ['un', 'de'], en: 'There is a bedroom.', uses: ['u13.ilyach'], tags: ['gender-agreement'] },
        { fr: "Il n'y a pas ___ jardin.", ans: 'de', opts: ['un', 'du'], en: 'There is no garden.', uses: ['u13.pasde'], tags: ['neg-pas-de'] },
        { fr: "Il n'y a pas ___ balcon.", ans: 'de', opts: ['un', 'le'], en: 'There is no balcony.', uses: ['u13.pasbalcon'], tags: ['neg-pas-de'] },
        { fr: 'La chambre est ___.', ans: 'petite', opts: ['petit', 'grand'], en: 'The bedroom is small.', uses: ['u13.petite'], tags: ['gender-agreement'], why: 'chambre is feminine: petite.' },
        { fr: 'Le salon est ___.', ans: 'grand', opts: ['grande', 'petite'], en: 'The living room is big.', uses: ['u13.grand'], tags: ['gender-agreement'] }
      ],
      chooses: [
        { en: 'There is no garden.', ans: "Il n'y a pas de jardin.", opts: ["Il n'y a pas un jardin.", "Il n'y a pas du jardin."], uses: ['u13.pasde'], tags: ['neg-pas-de'] },
        { en: 'The flat is big.', ans: "L'appartement est grand.", opts: ["L'appartement est grande.", "L'appartement est petite."], uses: ['u13.grandappart'], tags: ['gender-agreement'] }
      ],
      speak: ['Il y a un salon.', "Il n'y a pas de jardin."]
    },
    {
      id: 'u13.l4', kind: 'lesson', title: 'Où est-il', topic: 'dans, sur, sous, devant, derrière, entre',
      items: ['u13.dans', 'u13.sur', 'u13.sous', 'u13.devant', 'u13.derriere', 'u13.entre', 'u13.chatsur', 'u13.chatsous', 'u13.devantporte', 'u13.ouchat'],
      sentences: [
        { fr: 'Le chat est sur la table.', en: 'The cat is on the table.', uses: ['u13.chatsur', 'u13.sur'], distract: ['dans', 'sous'] },
        { fr: 'Le sac est sous la chaise.', en: 'The bag is under the chair.', uses: ['u13.chatsous', 'u13.sous'], distract: ['sur', 'dans'] },
        { fr: 'Le chat est devant la porte.', en: 'The cat is in front of the door.', uses: ['u13.devantporte', 'u13.devant'], distract: ['derrière', 'sous'] },
        { fr: 'Où est le chat ?', en: 'Where is the cat?', uses: ['u13.ouchat'], distract: ['qui', 'quand'] }
      ],
      gaps: [
        { fr: 'Le chat est ___ la table.', ans: 'sur', opts: ['dans', 'sous'], en: 'The cat is on the table.', uses: ['u13.chatsur'], tags: ['prep-place'] },
        { fr: 'Le sac est ___ la chaise.', ans: 'sous', opts: ['sur', 'devant'], en: 'The bag is under the chair.', uses: ['u13.chatsous'], tags: ['prep-place'] },
        { fr: 'Le chat est ___ la porte.', ans: 'devant', opts: ['derrière', 'sous'], en: 'The cat is in front of the door.', uses: ['u13.devant'], tags: ['prep-place'] },
        { fr: 'La lampe est ___ la table et la chaise.', ans: 'entre', opts: ['dans', 'sur'], en: 'The lamp is between the table and the chair.', uses: ['u13.entre'], tags: ['prep-place'] },
        { fr: 'Le jardin est ___ la cuisine.', ans: 'derrière', opts: ['devant', 'sous'], en: 'The garden is behind the kitchen.', uses: ['u13.derriere'], tags: ['prep-place'] },
        { fr: 'Le livre est ___ le sac.', ans: 'dans', opts: ['sur', 'sous'], en: 'The book is in the bag.', uses: ['u13.dans'], tags: ['prep-place'] }
      ],
      chooses: [
        { en: 'Where is the cat?', ans: 'Où est le chat ?', opts: ['Où est la chat ?', 'Qui est le chat ?'], uses: ['u13.ouchat'], tags: ['question-words'] },
        { en: 'The cat is on the table.', ans: 'Le chat est sur la table.', opts: ['Le chat est dans la table.', 'Le chat est sous sur la table.'], uses: ['u13.chatsur'], tags: ['prep-place'] }
      ],
      sorts: [{
        q: 'Sur, sous ou dans ?', buckets: ['sur', 'sous', 'dans'], tags: ['prep-place'],
        cards: [{ t: 'le chat … la table', b: 0 }, { t: 'la lampe … la table', b: 0 }, { t: 'le sac … la chaise', b: 1 }, { t: 'le tapis … la table', b: 1 }, { t: 'le livre … le sac', b: 2 }, { t: 'le miroir … l’armoire', b: 2 }],
        uses: ['u13.sur', 'u13.sous', 'u13.dans']
      }],
      speak: ['Où est le chat ?', 'Le chat est sur la table.']
    },
    {
      id: 'u13.l5', kind: 'lesson', title: 'Couleurs', topic: 'Colour adjectives, including marron and orange', matchSide: 'fem',
      items: ['u13.bleu', 'u13.vert', 'u13.noir', 'u13.blanc', 'u13.gris', 'u13.rouge', 'u13.jaune', 'u13.marron', 'u13.orange', 'u13.rose'],
      sentences: [
        { fr: 'Une voiture bleue.', en: 'A blue car.', uses: ['u13.bleu'], distract: ['bleu', 'bleus'] },
        { fr: 'Un sac noir.', en: 'A black bag.', uses: ['u13.noir'], distract: ['noire', 'noirs'] },
        { fr: 'Des sacs marron.', en: 'Brown bags.', uses: ['u13.marron'], distract: ['marrons', 'marronne'] },
        { fr: 'Une lampe orange.', en: 'An orange lamp.', uses: ['u13.orange'], distract: ['oranges', 'orangee'] }
      ],
      gaps: [
        { fr: 'Une voiture ___.', ans: 'bleue', opts: ['bleu', 'bleus'], en: 'A blue car.', uses: ['u13.bleu'], tags: ['adj-colour-agreement'], why: 'voiture is feminine: bleue.' },
        { fr: 'Un sac ___.', ans: 'vert', opts: ['verte', 'verts'], en: 'A green bag.', uses: ['u13.vert'], tags: ['adj-colour-agreement'] },
        { fr: 'Une chaise ___.', ans: 'blanche', opts: ['blanc', 'blanches'], en: 'A white chair.', uses: ['u13.blanc'], tags: ['adj-colour-agreement'] },
        { fr: 'Des sacs ___.', ans: 'marron', opts: ['marrons', 'marronne'], en: 'Brown bags.', uses: ['u13.marron'], tags: ['adj-colour-agreement'], why: 'marron does not change.' },
        { fr: 'Une lampe ___.', ans: 'orange', opts: ['oranges', 'orangee'], en: 'An orange lamp.', uses: ['u13.orange'], tags: ['adj-colour-agreement'] },
        { fr: 'Un tapis ___.', ans: 'gris', opts: ['grise', 'gris e'], en: 'A grey rug.', uses: ['u13.gris'], tags: ['adj-colour-agreement'] }
      ],
      chooses: [
        { en: 'A blue car.', ans: 'Une voiture bleue.', opts: ['Une voiture bleu.', 'Une voiture bleus.'], uses: ['u13.bleu'], tags: ['adj-colour-agreement'] },
        { en: 'Brown bags.', ans: 'Des sacs marron.', opts: ['Des sacs marrons.', 'Des sacs marronne.'], uses: ['u13.marron'], tags: ['adj-colour-agreement'] },
        { en: 'A red door.', ans: 'Une porte rouge.', opts: ['Une porte rouges.', 'Un porte rouge.'], uses: ['u13.rouge'], tags: ['adj-colour-agreement'] }
      ],
      speak: ['Une voiture bleue.', 'Des sacs marron.']
    },
    {
      id: 'u13.l6', kind: 'story', title: 'Mon appart', topic: 'Story: Ali describes his flat (guide §15)',
      items: ['u13.voilaappart', 'u13.petitmais', 'u13.jolie', 'u13.oucanap'],
      sentences: [
        { fr: 'Voilà mon appartement.', en: 'Here is my flat.', uses: ['u13.voilaappart'], distract: ['maison', 'chambre'] },
        { fr: 'Il est petit, mais j’aime.', en: "It's small, but I like it.", uses: ['u13.petitmais'], distract: ['grande', 'jolie'] },
        { fr: 'La chambre est jolie.', en: 'The bedroom is pretty.', uses: ['u13.jolie'], distract: ['petit', 'grand'] },
        { fr: 'Où est le canapé ?', en: 'Where is the sofa?', uses: ['u13.oucanap'], distract: ['qui', 'quand'] }
      ],
      gaps: [
        { fr: 'Voilà ___ appartement.', ans: 'mon', opts: ['ma', 'mes'], en: 'Here is my flat.', uses: ['u13.voilaappart'], tags: ['poss-gender'] },
        { fr: 'Il est ___, mais j’aime.', ans: 'petit', opts: ['petite', 'jolie'], en: "It's small, but I like it.", uses: ['u13.petitmais'], tags: ['gender-agreement'] },
        { fr: 'La chambre est ___.', ans: 'jolie', opts: ['joli', 'petit'], en: 'The bedroom is pretty.', uses: ['u13.jolie'], tags: ['gender-agreement'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Ton appartement est grand ?' }], ans: 'Non, il est petit, mais j’aime.', opts: ['Oui, il est petite.', 'Non, il n’y a pas de salon.'], uses: ['u13.petitmais'] },
        { ctx: [{ s: 'Sara', fr: 'Où est le canapé ?' }], ans: 'Il est dans le salon.', opts: ['Il est dans la chambre, sur le lit.', 'Il est dans le jardin.'], uses: ['u13.oucanap'] }
      ],
      story: {
        title: 'L’appartement d’Ali',
        lines: [
          { s: 'Ali', fr: 'Voilà mon appartement. Il est petit, mais j’aime.', en: "Here is my flat. It's small, but I like it." },
          { s: 'Sara', fr: 'Il y a un salon ?', en: 'Is there a living room?' },
          { s: 'Ali', fr: 'Oui. Le canapé est bleu. La lampe est orange.', en: 'Yes. The sofa is blue. The lamp is orange.' },
          { s: 'Sara', fr: 'Et la chambre ?', en: 'And the bedroom?' },
          { s: 'Ali', fr: 'La chambre est jolie. Il n’y a pas de balcon.', en: "The bedroom is pretty. There is no balcony." },
          { s: 'Sara', fr: 'Où est le chat ?', en: 'Where is the cat?' },
          { s: 'Ali', fr: 'Il est sur le canapé.', en: 'He is on the sofa.' }
        ],
        qs: [
          { q: 'L’appartement est grand ?', ans: 'Non, il est petit.', opts: ['Oui, il est grand.', 'Il n’y a pas de salon.'], lines: [0] },
          { q: 'De quelle couleur est la lampe ?', ans: 'Orange.', opts: ['Bleue.', 'Marron.'], lines: [2] },
          { q: 'Où est le chat ?', ans: 'Sur le canapé.', opts: ['Dans le jardin.', 'Sous la chaise.'], lines: [6] }
        ]
      },
      speak: ['Voilà mon appartement.', 'La chambre est jolie.']
    },
    {
      id: 'u13.l7', kind: 'lesson', title: 'En ville', topic: 'Where is the bank, the post office, the park',
      items: ['u13.banque', 'u13.poste', 'u13.parc', 'u13.boulangerie', 'u13.super', 'u13.ouse', 'u13.enface', 'u13.pres', 'u13.loin', 'u13.faceposte'],
      sentences: [
        { fr: 'Où se trouve la banque ?', en: 'Where is the bank?', uses: ['u13.ouse', 'u13.banque'], distract: ['est', 'qui'] },
        { fr: 'La poste est en face.', en: 'The post office is opposite.', uses: ['u13.faceposte', 'u13.poste', 'u13.enface'], distract: ['loin', 'près'] },
        { fr: 'Le parc est près de la banque.', en: 'The park is near the bank.', uses: ['u13.parc', 'u13.pres'], distract: ['loin', 'dans'] },
        { fr: 'Le supermarché est loin de la boulangerie.', en: 'The supermarket is far from the bakery.', uses: ['u13.super', 'u13.boulangerie', 'u13.loin'], distract: ['près', 'dans'] }
      ],
      gaps: [
        { fr: 'Où se ___ la banque ?', ans: 'trouve', opts: ['trouve pas', 'est trouve'], en: 'Where is the bank?', uses: ['u13.ouse'], tags: ['prep-place'] },
        { fr: 'La poste est ___ face.', ans: 'en', opts: ['à', 'au'], en: 'The post office is opposite.', uses: ['u13.enface'], tags: ['prep-place'] },
        { fr: 'Le parc est ___ de la banque.', ans: 'près', opts: ['loin', 'dans'], en: 'The park is near the bank.', uses: ['u13.pres'], tags: ['prep-place'] },
        { fr: 'Le supermarché est ___ de la boulangerie.', ans: 'loin', opts: ['près', 'sur'], en: 'The supermarket is far from the bakery.', uses: ['u13.loin'], tags: ['prep-place'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Où se trouve la banque ?' }], ans: 'Elle est en face de la poste.', opts: ['Il est en face de la poste.', 'Elle est loin, près, oui.'], uses: ['u13.ouse', 'u13.banque'] },
        { ctx: [{ s: 'Marc', fr: 'La boulangerie est loin ?' }], ans: 'Non, elle est près du parc.', opts: ['Oui, elle est près.', 'Non, il est loin de la boulangerie.'], uses: ['u13.boulangerie', 'u13.pres'] }
      ],
      speak: ['Où se trouve la banque ?', 'La poste est en face.']
    },
    {
      id: 'u13.l8', kind: 'lesson', title: 'Le ménage', topic: 'Chores and mettre',
      items: ['u13.vaisselle', 'u13.mettretable', 'u13.ranger', 'u13.menage', 'u13.poubelle', 'u13.linge', 'u13.jemets', 'u13.faisvais', 'u13.jerange', 'u13.ellamet'],
      conj: ['mettre', 'ranger'],
      sentences: [
        { fr: 'Je mets la table.', en: 'I set the table.', uses: ['u13.jemets', 'u13.mettretable'], distract: ['mettons', 'mettent'] },
        { fr: 'Je fais la vaisselle.', en: 'I do the dishes.', uses: ['u13.faisvais', 'u13.vaisselle'], distract: ['faisons', 'mets'] },
        { fr: 'Je range la chambre.', en: 'I tidy the bedroom.', uses: ['u13.jerange', 'u13.ranger'], distract: ['ranges', 'rangeons'] },
        { fr: "Elle met le linge dans l'armoire.", en: 'She puts the laundry in the wardrobe.', uses: ['u13.ellamet', 'u13.linge'], distract: ['mets', 'mettent'] }
      ],
      gaps: [
        { fr: 'Je ___ la table.', ans: 'mets', opts: ['met', 'mettons'], en: 'I set the table.', uses: ['u13.jemets'], tags: ['verb-forms'] },
        { fr: 'Nous ___ la table.', ans: 'mettons', opts: ['mets', 'mettent'], en: 'We set the table.', uses: ['u13.jemets'], tags: ['verb-forms'] },
        { fr: 'Je fais la ___.', ans: 'lessive', opts: ['vaisselle', 'ménage'], en: 'I do the laundry.', uses: ['u13.mettretable'] },
        { fr: 'Je ___ la chambre.', ans: 'range', opts: ['ranges', 'ranger'], en: 'I tidy the bedroom.', uses: ['u13.jerange'], tags: ['er-spelling'] },
        { fr: 'Nous ___ la chambre.', ans: 'rangeons', opts: ['rangez', 'rangent'], en: 'We tidy the bedroom.', uses: ['u13.ranger'], tags: ['er-spelling'], why: 'ranger keeps the e: nous rangeons.' },
        { fr: 'Je sors la ___.', ans: 'poubelle', opts: ['linge', 'table'], en: 'I take the bin out.', uses: ['u13.poubelle'] },
        { fr: 'On fait le ___.', ans: 'ménage', opts: ['vaisselle', 'linge'], en: 'We do the housework.', uses: ['u13.menage'] }
      ],
      chooses: [
        { en: 'I do the dishes.', ans: 'Je fais la vaisselle.', opts: ['Je mets la vaisselle.', 'Je fais le vaisselle.'], uses: ['u13.faisvais'] },
        { en: 'She puts the laundry in the wardrobe.', ans: "Elle met le linge dans l'armoire.", opts: ["Elle mets le linge dans l'armoire.", "Elle met la linge dans l'armoire."], uses: ['u13.ellamet'], tags: ['verb-forms'] }
      ],
      speak: ['Je mets la table.', 'Je range la chambre.']
    },
    {
      id: 'u13.l9', kind: 'story', title: 'Qui fait', topic: 'Story: who does which chore (guide §16)',
      items: ['u13.quifait', 'u13.cestmoi', 'u13.etmoi', 'u13.ensemble2'],
      sentences: [
        { fr: 'Qui fait la vaisselle ?', en: 'Who does the dishes?', uses: ['u13.quifait'], distract: ['où', 'quand'] },
        { fr: "C'est moi.", en: "It's me.", uses: ['u13.cestmoi'], distract: ['toi', 'lui'] },
        { fr: 'Et moi, je range.', en: 'And I tidy.', uses: ['u13.etmoi'], distract: ['mets', 'fais'] },
        { fr: 'On fait le ménage ensemble.', en: 'We do the housework together.', uses: ['u13.ensemble2'], distract: ['seul', 'vaisselle'] }
      ],
      gaps: [
        { fr: '___ fait la vaisselle ?', ans: 'Qui', opts: ['Où', 'Quand'], en: 'Who does the dishes?', uses: ['u13.quifait'], tags: ['question-words'] },
        { fr: "C'est ___.", ans: 'moi', opts: ['toi', 'lui'], en: "It's me.", uses: ['u13.cestmoi'] },
        { fr: 'On fait le ménage ___.', ans: 'ensemble', opts: ['seul', 'hier'], en: 'We do the housework together.', uses: ['u13.ensemble2'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Qui fait la vaisselle ?' }], ans: "C'est moi.", opts: ["C'est le chat.", 'Je range la voiture.'], uses: ['u13.quifait', 'u13.cestmoi'] },
        { ctx: [{ s: 'Sara', fr: 'Et le ménage ?' }], ans: 'On fait le ménage ensemble.', opts: ['Je ne fais pas, c’est moi oui.', 'Le chat met la table.'], uses: ['u13.ensemble2'] }
      ],
      story: {
        title: 'Qui fait quoi',
        lines: [
          { s: 'Sara', fr: 'Qui fait la vaisselle ?', en: 'Who does the dishes?' },
          { s: 'Ali', fr: "C'est moi. Et toi ?", en: "It's me. And you?" },
          { s: 'Sara', fr: 'Moi, je mets la table.', en: 'I set the table.' },
          { s: 'Ali', fr: 'Et moi, je range la chambre.', en: 'And I tidy the bedroom.' },
          { s: 'Sara', fr: 'On fait le ménage ensemble le samedi.', en: 'We do the housework together on Saturday.' },
          { s: 'Ali', fr: 'D’accord. Je sors la poubelle.', en: 'OK. I take the bin out.' }
        ],
        qs: [
          { q: 'Qui fait la vaisselle ?', ans: 'Ali.', opts: ['Sara.', 'Le chat.'], lines: [1] },
          { q: 'Que fait Sara ?', ans: 'Elle met la table.', opts: ['Elle range la chambre.', 'Elle sort la poubelle.'], lines: [2] },
          { q: 'Quand est-ce qu’ils font le ménage ?', ans: 'Le samedi.', opts: ['Le dimanche.', 'Le matin, à six heures.'], lines: [4] }
        ]
      },
      speak: ['Qui fait la vaisselle ?', "C'est moi."]
    },
    { id: 'u13.d2', kind: 'drill', title: 'Sprint : couleurs', domain: 'couleurs' },
    { id: 'u13.cp', kind: 'checkpoint', title: 'Boss : maison' }
  ]
};

/* ============ UNIT 14 — Transports et voyage (guide §17) ============ */
const U14 = 'u14';
const S14 = 'guide-v3 §17';

I(U14, 'u14.bus', 'le bus', 'bus', N('m', { pic: '🚌', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.metro', 'le métro', 'metro', N('m', { pic: '🚇', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.train', 'le train', 'train', N('m', { pic: '🚆', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.avion', "l'avion", 'plane', N('m', { pic: '✈️', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.taxi', 'le taxi', 'taxi', N('m', { pic: '🚕', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.tram', 'le tram', 'tram', N('m', { pic: '🚊', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.gare', 'la gare', 'station', N('f', { pic: '🚉', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.aeroport', "l'aéroport", 'airport', N('m', { pic: '🛫', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.quai', 'le quai', 'platform', N('m', { pic: '🚉', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));
I(U14, 'u14.depart', 'le départ', 'departure', N('m', { pic: '🕒', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l1' }));

I(U14, 'u14.enbus', 'en bus', 'by bus', { kind: 'word', tags: ['prep-transport'], why: 'en + a vehicle you get into: en bus, en métro, en train, en avion, en taxi, en voiture.', source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.enmetro', 'en métro', 'by metro', { kind: 'word', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.entrain', 'en train', 'by train', { kind: 'word', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.enavion', 'en avion', 'by plane', { kind: 'word', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.entaxi', 'en taxi', 'by taxi', { kind: 'word', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.envoiture', 'en voiture', 'by car', { kind: 'word', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.apied', 'à pied', 'on foot', { kind: 'word', tags: ['prep-transport'], why: 'à pied and à vélo. Not « en pied ».', source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.avelo', 'à vélo', 'by bicycle', { kind: 'word', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.jevaisbus', 'Je vais au travail en bus.', 'I go to work by bus.', { tags: ['prep-transport', 'contraction-a'], source: S14, introducedIn: 'u14.l2' });
I(U14, 'u14.jevaispied', 'Je vais à la gare à pied.', 'I walk to the station.', { tags: ['prep-transport'], source: S14, introducedIn: 'u14.l2' });

I(U14, 'u14.comment', 'Comment tu vas au travail ?', 'How do you get to work?', { tags: ['prep-transport', 'question-words'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.commentvous', 'Comment vous allez au travail ?', 'How do you get to work? (polite)', { tags: ['prep-transport', 'tu-vous'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.tramwork', 'Je vais au travail en tram.', 'I go to work by tram.', { tags: ['prep-transport'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.velowork', 'Je vais au travail à vélo.', 'I cycle to work.', { tags: ['prep-transport'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.taxinuit', 'La nuit, je prends un taxi.', 'At night, I take a taxi.', { tags: ['prep-transport'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.loinwork', 'Le travail est loin.', 'Work is far.', { tags: ['prep-place'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.preswork', 'Le travail est près.', 'Work is nearby.', { tags: ['prep-place'], source: S14, introducedIn: 'u14.l3' });
I(U14, 'u14.avecmoi', 'Tu viens avec moi ?', 'Are you coming with me?', { tags: ['question-forms'], source: S14, introducedIn: 'u14.l3' });

I(U14, 'u14.voudrais', 'Je voudrais un billet.', "I'd like a ticket.", { tags: ['tu-vous', 'prep-transport'], why: 'Je voudrais is the polite way to ask. The verb stays in this form.', source: S14, introducedIn: 'u14.l4' });
I(U14, 'u14.allersimple', 'un aller simple', 'a one-way ticket', N('m', { pic: '🎫', tags: ['prep-transport'], source: S14, introducedIn: 'u14.l4' }));
I(U14, 'u14.pourlyon', 'Un aller simple pour Lyon.', 'A one-way ticket to Lyon.', { tags: ['prep-transport'], source: S14, introducedIn: 'u14.l4' });
I(U14, 'u14.quai2', 'Le train part du quai 2.', 'The train leaves from platform 2.', { tags: ['prep-transport'], source: S14, introducedIn: 'u14.l4' });
I(U14, 'u14.heuredep', 'Le départ est à dix heures.', 'Departure is at ten.', { tags: ['prep-transport', 'time-telling'], source: S14, introducedIn: 'u14.l4' });
I(U14, 'u14.alagare', 'Je suis à la gare.', "I'm at the station.", { tags: ['prep-transport', 'presence'], source: S14, introducedIn: 'u14.l4' });
I(U14, 'u14.alaero', "Je vais à l'aéroport.", "I'm going to the airport.", { tags: ['prep-transport', 'contraction-a'], source: S14, introducedIn: 'u14.l4' });
I(U14, 'u14.encoresvp', "Encore un billet, s'il vous plaît.", 'One more ticket, please.', { tags: ['tu-vous'], source: S14, introducedIn: 'u14.l4' });

I(U14, 'u14.au', 'au', 'to the (masculine)', { kind: 'word', tags: ['contraction-a'], why: 'à + le = au. à + la = à la. à + l’ stays à l’. à + les = aux.', source: S14, introducedIn: 'u14.l5' });
I(U14, 'u14.ala', 'à la', 'to the (feminine)', { kind: 'word', tags: ['contraction-a'], source: S14, introducedIn: 'u14.l5' });
I(U14, 'u14.aux', 'aux', 'to the (plural)', { kind: 'word', tags: ['contraction-a'], source: S14, introducedIn: 'u14.l5' });
I(U14, 'u14.autravail', 'au travail', 'to work', { kind: 'word', tags: ['contraction-a'], source: S14, introducedIn: 'u14.l5' });
I(U14, 'u14.alamaison', 'à la maison', 'at home', { kind: 'word', tags: ['contraction-a'], source: S14, introducedIn: 'u14.l5' });
I(U14, 'u14.auxmag', 'aux magasins', 'to the shops', { kind: 'word', tags: ['contraction-a'], source: S14, introducedIn: 'u14.l5' });
I(U14, 'u14.aumusee', 'Je vais au musée.', "I'm going to the museum.", { tags: ['contraction-a', 'futur-proche'], source: S14, introducedIn: 'u14.l5' });

I(U14, 'u14.toutdroit', 'tout droit', 'straight ahead', { kind: 'word', tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.agauche', 'à gauche', 'on the left / left', { kind: 'word', tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.adroite', 'à droite', 'on the right / right', { kind: 'word', tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.cestdroit', "C'est tout droit.", "It's straight ahead.", { tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.cestgauche', "C'est à gauche.", "It's on the left.", { tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.cestdroite', "C'est à droite.", "It's on the right.", { tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.allez', 'Allez tout droit.', 'Go straight ahead. (polite)', { tags: ['prep-place', 'tu-vous'], why: 'Allez is the vous form, used here as an instruction.', source: S14, introducedIn: 'u14.l6' });
I(U14, 'u14.puis', 'Puis à droite.', 'Then to the right.', { tags: ['prep-place'], source: S14, introducedIn: 'u14.l6' });

I(U14, 'u14.bonjourgare', 'Bonjour, je voudrais un billet.', "Hello, I'd like a ticket.", { tags: ['tu-vous'], source: S14, introducedIn: 'u14.l7' });
I(U14, 'u14.pourquand', "C'est pour quand ?", 'When is it for?', { tags: ['question-words', 'rdv-pour'], source: S14, introducedIn: 'u14.l7' });
I(U14, 'u14.voilabillet', 'Voilà votre billet.', 'Here is your ticket.', { tags: ['poss-gender'], source: S14, introducedIn: 'u14.l7' });
I(U14, 'u14.merci2', 'Merci, bonne journée !', 'Thank you, have a nice day!', { tags: ['tu-vous'], source: S14, introducedIn: 'u14.l7' });

const unit14 = {
  id: 'u14', title: 'Transports et voyage', emoji: '🚇', topic: 'Transport, en or à, the station, directions',
  can: 'Je peux dire comment je vais au travail, acheter un billet et comprendre tout droit, à gauche, à droite.',
  classRef: 'Classe : unité 17',
  guide: {
    notes: [
      'en + bus, métro, train, avion, taxi, voiture. à pied, à vélo.',
      'à + le = au (au travail). à + la = à la (à la gare). à + les = aux.',
      'Je voudrais un billet pour Lyon. Le train part du quai 2.',
      'C’est tout droit. C’est à gauche. C’est à droite. Allez tout droit.'
    ],
    edito: 'Édito A1 — transports (chapter reference only).'
  },
  nodes: [
    {
      id: 'u14.l1', kind: 'lesson', title: 'Transports', topic: 'Vehicles and the station',
      items: ['u14.bus', 'u14.metro', 'u14.train', 'u14.avion', 'u14.taxi', 'u14.tram', 'u14.gare', 'u14.aeroport', 'u14.quai', 'u14.depart'],
      sentences: [
        { fr: 'Le bus et le métro sont en ville.', en: 'The bus and the metro are in town.', uses: ['u14.bus', 'u14.metro'], distract: ['train', 'avion'] },
        { fr: 'Le train part de la gare.', en: 'The train leaves from the station.', uses: ['u14.train', 'u14.gare'], distract: ['quai', 'taxi'] },
        { fr: "L'avion part de l'aéroport.", en: 'The plane leaves from the airport.', uses: ['u14.avion', 'u14.aeroport'], distract: ['gare', 'bus'] },
        { fr: 'Le départ est sur le quai.', en: 'The departure is on the platform.', uses: ['u14.depart', 'u14.quai'], distract: ['tram', 'taxi'] }
      ],
      gaps: [
        { fr: 'Je prends le ___.', ans: 'bus', opts: ['gare', 'quai'], en: 'I take the bus.', uses: ['u14.bus'] },
        { fr: 'Je prends le ___.', ans: 'métro', opts: ['train', 'taxi'], en: 'I take the metro.', uses: ['u14.metro'] },
        { fr: 'Le ___ est à la gare.', ans: 'train', opts: ['avion', 'tram'], en: 'The train is at the station.', uses: ['u14.train'] },
        { fr: 'Le taxi attend à ___.', ans: "l'aéroport", opts: ['la gare', 'le quai'], en: 'The taxi is waiting at the airport.', uses: ['u14.taxi', 'u14.aeroport'] }
      ],
      sorts: [{
        q: 'En ville ou pour partir loin ?', buckets: ['en ville', 'pour partir'], tags: ['prep-transport'],
        cards: [{ t: 'le bus', b: 0 }, { t: 'le métro', b: 0 }, { t: 'le tram', b: 0 }, { t: 'le train', b: 1 }, { t: "l'avion", b: 1 }, { t: 'le taxi', b: 0 }],
        uses: ['u14.bus', 'u14.metro', 'u14.tram', 'u14.train', 'u14.avion', 'u14.taxi']
      }],
      speak: ['Le train part de la gare.', "L'avion part de l'aéroport."]
    },
    {
      id: 'u14.l2', kind: 'lesson', title: 'En ou à', topic: 'en bus, à pied, à vélo',
      items: ['u14.enbus', 'u14.enmetro', 'u14.entrain', 'u14.enavion', 'u14.entaxi', 'u14.envoiture', 'u14.apied', 'u14.avelo', 'u14.jevaisbus', 'u14.jevaispied'],
      sentences: [
        { fr: 'Je vais au travail en bus.', en: 'I go to work by bus.', uses: ['u14.jevaisbus', 'u14.enbus'], distract: ['à', 'au'] },
        { fr: 'Je vais à la gare à pied.', en: 'I walk to the station.', uses: ['u14.jevaispied', 'u14.apied'], distract: ['en', 'au'] },
        { fr: 'Elle va à Paris en train.', en: 'She goes to Paris by train.', uses: ['u14.entrain'], distract: ['à', 'au'] },
        { fr: 'Nous allons à Lyon en voiture.', en: 'We go to Lyon by car.', uses: ['u14.envoiture'], distract: ['à', 'au'] }
      ],
      gaps: [
        { fr: 'Je vais au travail ___ bus.', ans: 'en', opts: ['à', 'au'], en: 'I go to work by bus.', uses: ['u14.enbus'], tags: ['prep-transport'] },
        { fr: 'Je vais au travail ___ métro.', ans: 'en', opts: ['à', 'au'], en: 'I go to work by metro.', uses: ['u14.enmetro'], tags: ['prep-transport'] },
        { fr: 'Je vais à la gare ___ pied.', ans: 'à', opts: ['en', 'au'], en: 'I walk to the station.', uses: ['u14.apied'], tags: ['prep-transport'], why: 'pied takes à, not en.' },
        { fr: 'Je vais au parc ___ vélo.', ans: 'à', opts: ['en', 'au'], en: 'I go to the park by bicycle.', uses: ['u14.avelo'], tags: ['prep-transport'] },
        { fr: 'Ils vont à Rome ___ avion.', ans: 'en', opts: ['à', 'au'], en: 'They go to Rome by plane.', uses: ['u14.enavion'], tags: ['prep-transport'] },
        { fr: 'Elle rentre ___ taxi.', ans: 'en', opts: ['à', 'au'], en: 'She comes back by taxi.', uses: ['u14.entaxi'], tags: ['prep-transport'] }
      ],
      chooses: [
        { en: 'I walk to the station.', ans: 'Je vais à la gare à pied.', opts: ['Je vais à la gare en pied.', 'Je vais au gare à pied.'], uses: ['u14.jevaispied'], tags: ['prep-transport'] },
        { en: 'We go to Lyon by car.', ans: 'Nous allons à Lyon en voiture.', opts: ['Nous allons à Lyon à voiture.', 'Nous allons à Lyon en pied.'], uses: ['u14.envoiture'], tags: ['prep-transport'] }
      ],
      sorts: [{
        q: 'en ou à ?', buckets: ['en', 'à'], tags: ['prep-transport'],
        cards: [{ t: '… bus', b: 0 }, { t: '… métro', b: 0 }, { t: '… train', b: 0 }, { t: '… avion', b: 0 }, { t: '… pied', b: 1 }, { t: '… vélo', b: 1 }],
        uses: ['u14.enbus', 'u14.enmetro', 'u14.entrain', 'u14.enavion', 'u14.apied', 'u14.avelo']
      }],
      speak: ['Je vais au travail en bus.', 'Je vais à la gare à pied.']
    },
    { id: 'u14.d1', kind: 'drill', title: 'Sprint : en ou à', domain: 'entransport' },
    {
      id: 'u14.l3', kind: 'lesson', title: 'Au travail', topic: 'How do you get to work?',
      items: ['u14.comment', 'u14.commentvous', 'u14.tramwork', 'u14.velowork', 'u14.taxinuit', 'u14.loinwork', 'u14.preswork', 'u14.avecmoi'],
      sentences: [
        { fr: 'Comment tu vas au travail ?', en: 'How do you get to work?', uses: ['u14.comment'], distract: ['où', 'quand'] },
        { fr: 'Je vais au travail en tram.', en: 'I go to work by tram.', uses: ['u14.tramwork'], distract: ['à', 'au tram'] },
        { fr: 'Je vais au travail à vélo.', en: 'I cycle to work.', uses: ['u14.velowork'], distract: ['en', 'au vélo'] },
        { fr: 'La nuit, je prends un taxi.', en: 'At night, I take a taxi.', uses: ['u14.taxinuit'], distract: ['bus', 'train'] }
      ],
      gaps: [
        { fr: '___ tu vas au travail ?', ans: 'Comment', opts: ['Où', 'Quand'], en: 'How do you get to work?', uses: ['u14.comment'], tags: ['question-words'] },
        { fr: 'Comment ___ allez au travail ?', ans: 'vous', opts: ['tu', 'nous'], en: 'How do you get to work? (polite)', uses: ['u14.commentvous'], tags: ['tu-vous'] },
        { fr: 'Le travail est ___.', ans: 'loin', opts: ['près', 'dans'], en: 'Work is far.', uses: ['u14.loinwork'], tags: ['prep-place'] },
        { fr: 'Le travail est ___.', ans: 'près', opts: ['loin', 'sous'], en: 'Work is nearby.', uses: ['u14.preswork'], tags: ['prep-place'] }
      ],
      chooses: [
        { en: 'How do you get to work? (polite)', ans: 'Comment vous allez au travail ?', opts: ['Comment tu allez au travail ?', 'Comment vous vas au travail ?'], uses: ['u14.commentvous'], tags: ['tu-vous'] },
        { en: 'Are you coming with me?', ans: 'Tu viens avec moi ?', opts: ['Tu vas avec moi viens ?', 'Vous viens avec moi ?'], uses: ['u14.avecmoi'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Comment tu vas au travail ?' }], ans: 'Je vais au travail à vélo.', opts: ['Je vais au travail en vélo.', 'Je vais à le travail à pied.'], uses: ['u14.comment', 'u14.velowork'] },
        { ctx: [{ s: 'Marc', fr: 'Le travail est loin ?' }], ans: 'Non, il est près.', opts: ['Oui, il est près.', 'Non, je prends l’avion.'], uses: ['u14.preswork', 'u14.loinwork'] }
      ],
      speak: ['Comment tu vas au travail ?', 'Je vais au travail à vélo.']
    },
    {
      id: 'u14.l4', kind: 'lesson', title: 'La gare', topic: 'Buying a ticket',
      items: ['u14.voudrais', 'u14.allersimple', 'u14.pourlyon', 'u14.quai2', 'u14.heuredep', 'u14.alagare', 'u14.alaero', 'u14.encoresvp'],
      sentences: [
        { fr: 'Je voudrais un billet.', en: "I'd like a ticket.", uses: ['u14.voudrais'], distract: ['veux', 'prends'] },
        { fr: 'Un aller simple pour Lyon.', en: 'A one-way ticket to Lyon.', uses: ['u14.pourlyon', 'u14.allersimple'], distract: ['retour', 'gare'] },
        { fr: 'Le train part du quai 2.', en: 'The train leaves from platform 2.', uses: ['u14.quai2'], distract: ['à le', 'de le'] },
        { fr: "Je vais à l'aéroport.", en: "I'm going to the airport.", uses: ['u14.alaero'], distract: ['au', 'à la'] }
      ],
      gaps: [
        { fr: 'Je ___ un billet.', ans: 'voudrais', opts: ['vouloir', 'veux un'], en: "I'd like a ticket.", uses: ['u14.voudrais'], tags: ['tu-vous'] },
        { fr: 'Un aller ___ pour Lyon.', ans: 'simple', opts: ['billet', 'quai'], en: 'A one-way ticket to Lyon.', uses: ['u14.allersimple'] },
        { fr: 'Le train part ___ quai 2.', ans: 'du', opts: ['de le', 'au'], en: 'The train leaves from platform 2.', uses: ['u14.quai2'], tags: ['contraction-a'] },
        { fr: 'Je suis ___ gare.', ans: 'à la', opts: ['au', 'à le'], en: "I'm at the station.", uses: ['u14.alagare'], tags: ['contraction-a'] },
        { fr: "Je vais ___ aéroport.", ans: "à l'", opts: ['au', 'à la'], en: "I'm going to the airport.", uses: ['u14.alaero'], tags: ['elision'] }
      ],
      chooses: [
        { en: "I'd like a ticket.", ans: 'Je voudrais un billet.', opts: ['Je veux voudrais un billet.', 'Je voudrais une billet.'], uses: ['u14.voudrais'], tags: ['gender-agreement'] },
        { en: 'Departure is at ten.', ans: 'Le départ est à dix heures.', opts: ['Le départ est à dix heure.', 'La départ est à dix heures.'], uses: ['u14.heuredep'], tags: ['time-telling'] }
      ],
      replies: [
        { ctx: [{ s: 'Agent', fr: 'Bonjour !' }], ans: 'Bonjour, je voudrais un billet.', opts: ['Bonjour, je prends la gare.', 'Salut, un quai.'], uses: ['u14.voudrais'] },
        { ctx: [{ s: 'Agent', fr: 'Pour où ?' }], ans: 'Un aller simple pour Lyon.', opts: ['Un aller simple pour le quai.', 'Je suis à la gare, pour Lyon non.'], uses: ['u14.pourlyon'] }
      ],
      speak: ['Je voudrais un billet.', "Je vais à l'aéroport."]
    },
    {
      id: 'u14.l5', kind: 'lesson', title: 'Au, à la', topic: 'à + le, la, les',
      items: ['u14.au', 'u14.ala', 'u14.aux', 'u14.autravail', 'u14.alamaison', 'u14.auxmag', 'u14.aumusee'],
      sentences: [
        { fr: 'Je vais au musée.', en: "I'm going to the museum.", uses: ['u14.aumusee', 'u14.au'], distract: ['à le', 'à la'] },
        { fr: 'Je rentre à la maison.', en: 'I go back home.', uses: ['u14.alamaison', 'u14.ala'], distract: ['au', 'aux'] },
        { fr: 'Nous allons aux magasins.', en: 'We are going to the shops.', uses: ['u14.auxmag', 'u14.aux'], distract: ['au', 'à les'] },
        { fr: 'Elle va au travail.', en: 'She goes to work.', uses: ['u14.autravail'], distract: ['à le', 'à la'] }
      ],
      gaps: [
        { fr: 'Je vais ___ musée.', ans: 'au', opts: ['à le', 'à la'], en: "I'm going to the museum.", uses: ['u14.aumusee'], tags: ['contraction-a'] },
        { fr: 'Je rentre ___ maison.', ans: 'à la', opts: ['au', 'à le'], en: 'I go back home.', uses: ['u14.alamaison'], tags: ['contraction-a'] },
        { fr: 'Nous allons ___ magasins.', ans: 'aux', opts: ['à les', 'au'], en: 'We are going to the shops.', uses: ['u14.auxmag'], tags: ['contraction-a'] },
        { fr: 'Elle va ___ travail.', ans: 'au', opts: ['à le', 'à la'], en: 'She goes to work.', uses: ['u14.autravail'], tags: ['contraction-a'] }
      ],
      chooses: [
        { en: "I'm going to the museum.", ans: 'Je vais au musée.', opts: ['Je vais à le musée.', 'Je vais à la musée.'], uses: ['u14.aumusee'], tags: ['contraction-a'] },
        { en: 'We are going to the cinema.', ans: 'On va au cinéma.', opts: ['On va à le cinéma.', 'On va à la cinéma.'], uses: ['u14.au'], tags: ['contraction-a'] }
      ],
      speak: ['Je vais au musée.', 'Nous allons aux magasins.']
    },
    {
      id: 'u14.l6', kind: 'lesson', title: 'Directions', topic: 'straight, left, right',
      items: ['u14.toutdroit', 'u14.agauche', 'u14.adroite', 'u14.cestdroit', 'u14.cestgauche', 'u14.cestdroite', 'u14.allez', 'u14.puis'],
      sentences: [
        { fr: "C'est tout droit.", en: "It's straight ahead.", uses: ['u14.cestdroit', 'u14.toutdroit'], distract: ['gauche', 'droite'] },
        { fr: "C'est à gauche.", en: "It's on the left.", uses: ['u14.cestgauche', 'u14.agauche'], distract: ['droite', 'droit'] },
        { fr: "C'est à droite.", en: "It's on the right.", uses: ['u14.cestdroite', 'u14.adroite'], distract: ['gauche', 'droit'] },
        { fr: 'Allez tout droit.', en: 'Go straight ahead.', uses: ['u14.allez'], distract: ['Va', 'Allons'] }
      ],
      gaps: [
        { fr: "C'est tout ___.", ans: 'droit', opts: ['droite', 'gauche'], en: "It's straight ahead.", uses: ['u14.toutdroit'], tags: ['prep-place'] },
        { fr: "C'est à ___.", ans: 'gauche', opts: ['droite', 'droit'], en: "It's on the left.", uses: ['u14.agauche'], tags: ['prep-place'] },
        { fr: "C'est à ___.", ans: 'droite', opts: ['gauche', 'droit'], en: "It's on the right.", uses: ['u14.adroite'], tags: ['prep-place'] },
        { fr: '___ tout droit.', ans: 'Allez', opts: ['Va', 'Allons'], en: 'Go straight ahead. (polite)', uses: ['u14.allez'], tags: ['tu-vous'] },
        { fr: 'Puis à ___.', ans: 'droite', opts: ['gauche', 'droit'], en: 'Then to the right.', uses: ['u14.puis'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Où est la gare ?' }], ans: "C'est tout droit.", opts: ["C'est à le droit.", "C'est en droit."], uses: ['u14.cestdroit'] },
        { ctx: [{ s: 'Marc', fr: 'Et après ?' }], ans: 'Puis à droite.', opts: ['Puis à droit.', 'Puis en gauche.'], uses: ['u14.puis'] }
      ],
      speak: ["C'est tout droit.", 'Allez tout droit.']
    },
    {
      id: 'u14.l7', kind: 'story', title: 'Un billet', topic: 'Story: Ali buys a ticket (guide §17)',
      items: ['u14.bonjourgare', 'u14.pourquand', 'u14.voilabillet', 'u14.merci2'],
      sentences: [
        { fr: 'Bonjour, je voudrais un billet.', en: "Hello, I'd like a ticket.", uses: ['u14.bonjourgare'], distract: ['quai', 'train'] },
        { fr: "C'est pour quand ?", en: 'When is it for?', uses: ['u14.pourquand'], distract: ['où', 'qui'] },
        { fr: 'Voilà votre billet.', en: 'Here is your ticket.', uses: ['u14.voilabillet'], distract: ['mon', 'ton'] },
        { fr: 'Merci, bonne journée !', en: 'Thank you, have a nice day!', uses: ['u14.merci2'], distract: ['soirée', 'nuit'] }
      ],
      gaps: [
        { fr: "C'est pour ___ ?", ans: 'quand', opts: ['où', 'qui'], en: 'When is it for?', uses: ['u14.pourquand'], tags: ['question-words'] },
        { fr: 'Voilà ___ billet.', ans: 'votre', opts: ['ton', 'mon'], en: 'Here is your ticket.', uses: ['u14.voilabillet'], tags: ['tu-vous'] },
        { fr: 'Merci, ___ journée !', ans: 'bonne', opts: ['bon', 'bien'], en: 'Thank you, have a nice day!', uses: ['u14.merci2'] }
      ],
      replies: [
        { ctx: [{ s: 'Agent', fr: 'Bonjour !' }], ans: 'Bonjour, je voudrais un billet.', opts: ['Salut, je prends le quai.', 'Bonjour, à pied.'], uses: ['u14.bonjourgare'] },
        { ctx: [{ s: 'Agent', fr: 'Voilà votre billet. Quai 2.' }], ans: 'Merci, bonne journée !', opts: ['Voilà votre billet.', "C'est pour quand ?"], uses: ['u14.merci2', 'u14.voilabillet'] }
      ],
      story: {
        title: 'À la gare',
        lines: [
          { s: 'Ali', fr: 'Bonjour, je voudrais un billet.', en: "Hello, I'd like a ticket." },
          { s: 'Agent', fr: "C'est pour quand ?", en: 'When is it for?' },
          { s: 'Ali', fr: 'Pour samedi. Un aller simple pour Lyon.', en: 'For Saturday. A one-way ticket to Lyon.' },
          { s: 'Agent', fr: 'Le train part à dix heures, quai 2.', en: 'The train leaves at ten, platform 2.' },
          { s: 'Agent', fr: 'Voilà votre billet.', en: 'Here is your ticket.' },
          { s: 'Ali', fr: 'Merci, bonne journée !', en: 'Thank you, have a nice day!' }
        ],
        qs: [
          { q: 'Ali veut un billet pour quelle ville ?', ans: 'Lyon.', opts: ['Paris.', 'Téhéran.'], lines: [2] },
          { q: 'À quelle heure part le train ?', ans: 'À dix heures.', opts: ['À huit heures.', 'À midi.'], lines: [3] },
          { q: 'Quel quai ?', ans: 'Le quai 2.', opts: ['Le quai 1.', 'Le quai 5.'], lines: [3] }
        ]
      },
      speak: ['Bonjour, je voudrais un billet.', 'Merci, bonne journée !']
    },
    { id: 'u14.d2', kind: 'drill', title: 'Sprint : gare', domain: 'gare' },
    { id: 'u14.cp', kind: 'checkpoint', title: 'Boss : gare' }
  ]
};

/* ============ UNIT 15 — Comparer (guide §18) ============ */
const U15 = 'u15';
const S15 = 'guide-v3 §18';

I(U15, 'u15.plus', 'plus', 'more', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.moins', 'moins', 'less', { kind: 'word', tags: ['comparatif'], why: 'moins takes an s. Not « moin ».', source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.aussi', 'aussi', 'as (equally)', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.que', 'que', 'than / as', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.plusgrand', 'La ville de Téhéran est plus grande que Paris.', 'The city of Tehran is bigger than Paris.', { tags: ['comparatif', 'gender-agreement'], why: 'ville is feminine, so grande. moins is written with an s.', source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.moinsgrand', 'Paris est moins grande que Téhéran.', 'Paris is smaller than Tehran.', { tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.aussigrand', 'Lyon est aussi grande que Marseille.', 'Lyon is as big as Marseille.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.pluscher', 'Ce sac est plus cher.', 'This bag is more expensive.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.moinschere', 'Cette montre est moins chère.', 'This watch is less expensive.', { tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l1' });
I(U15, 'u15.aussifacile', "L'anglais est aussi facile.", 'English is just as easy.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l1' });

I(U15, 'u15.cher', 'cher', 'expensive (masculine)', { kind: 'word', fem: 'chère', tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.chere', 'chère', 'expensive (feminine)', { kind: 'word', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.facile', 'facile', 'easy', { kind: 'word', fem: 'facile', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.difficile', 'difficile', 'hard', { kind: 'word', fem: 'difficile', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.jeune', 'jeune', 'young', { kind: 'word', fem: 'jeune', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.vieux', 'vieux', 'old (masculine)', { kind: 'word', fem: 'vieille', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.sacplus', 'Le sac bleu est plus cher.', 'The blue bag is more expensive.', { tags: ['comparatif', 'adj-colour-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.voituremoins', 'La voiture rouge est moins chère.', 'The red car is less expensive.', { tags: ['comparatif', 'adj-colour-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.soeurjeune', 'Ma sœur est plus jeune.', 'My sister is younger.', { tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l2' });
I(U15, 'u15.persan', 'Le persan est plus difficile.', 'Persian is harder.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l2' });

I(U15, 'u15.meilleur', 'meilleur', 'better (masculine adjective)', { kind: 'word', fem: 'meilleure', tags: ['comparatif'], why: 'meilleur agrees: un café meilleur, une pizza meilleure. For a verb, use mieux.', source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.meilleure', 'meilleure', 'better (feminine adjective)', { kind: 'word', tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.mieux', 'mieux', 'better (with a verb)', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.pire', 'pire', 'worse', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.cafemeil', 'Ce café est meilleur.', 'This coffee is better.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.pizzameil', 'Cette pizza est meilleure.', 'This pizza is better.', { tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.parlemieux', 'Il parle mieux français.', 'He speaks French better.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.pirecafe', 'Ce café est pire.', 'This coffee is worse.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l3' });
I(U15, 'u15.pizza', 'la pizza', 'pizza', N('f', { pic: '🍕', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l3' }));

I(U15, 'u15.lyon', 'Lyon', 'the city of Lyon', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l4' });
I(U15, 'u15.marseille', 'Marseille', 'the city of Marseille', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l4' });
I(U15, 'u15.marque', 'la marque', 'brand', N('f', { pic: '🏷️', tags: ['gender-agreement'], source: S15, introducedIn: 'u15.l4' }));
I(U15, 'u15.cheremark', 'Cette marque est plus chère.', 'This brand is more expensive.', { tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l4' });
I(U15, 'u15.moinscheremark', 'Cette marque est moins chère.', 'This brand is less expensive.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l4' });
I(U15, 'u15.aussicher', 'Cette marque est aussi chère.', 'This brand is just as expensive.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l4' });
I(U15, 'u15.villeplus', 'Paris est une plus grande ville.', 'Paris is a bigger city.', { tags: ['comparatif', 'gender-agreement'], source: S15, introducedIn: 'u15.l4' });
I(U15, 'u15.habiter', "J'habite dans une ville plus petite.", 'I live in a smaller city.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l4' });

I(U15, 'u15.plusde', 'plus de', 'more (before a noun)', { kind: 'word', tags: ['comparatif'], why: 'plus de / moins de + noun, with no article: plus de livres, moins de café.', source: S15, introducedIn: 'u15.l5' });
I(U15, 'u15.moinsde', 'moins de', 'less / fewer (before a noun)', { kind: 'word', tags: ['comparatif'], source: S15, introducedIn: 'u15.l5' });
I(U15, 'u15.pluslivres', "J'ai plus de livres.", 'I have more books.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l5' });
I(U15, 'u15.moinspain', "J'ai moins de pain.", 'I have less bread.', { tags: ['comparatif', 'partitive'], source: S15, introducedIn: 'u15.l5' });
I(U15, 'u15.plusdetravail', 'Il a plus de travail.', 'He has more work.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l5' });
I(U15, 'u15.moinsdetemps', "J'ai moins de temps.", 'I have less time.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l5' });
I(U15, 'u15.temps', 'le temps', 'time / weather (the noun)', N('m', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l5' }));
I(U15, 'u15.pain', 'le pain', 'bread', N('m', { pic: '🍞', tags: ['partitive'], source: S15, introducedIn: 'u15.l5' }));

I(U15, 'u15.pourtoi', 'Et pour toi ?', 'And for you?', { tags: ['comparatif', 'question-forms'], source: S15, introducedIn: 'u15.l6' });
I(U15, 'u15.moiparis', "Moi, j'aime Paris.", 'I like Paris.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l6' });
I(U15, 'u15.lesdeux', "J'aime les deux.", 'I like both.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l6' });
I(U15, 'u15.peutetre', 'Peut-être.', 'Maybe.', { tags: ['comparatif'], source: S15, introducedIn: 'u15.l6' });

const unit15 = {
  id: 'u15', title: 'Comparer', emoji: '⚖️', topic: 'plus, moins, aussi, meilleur, mieux, plus de',
  can: 'Je peux comparer deux villes, deux prix et deux quantités.',
  classRef: 'Classe : unité 18',
  guide: {
    notes: [
      'plus / moins / aussi + adjective + que. moins has an s.',
      'The adjective agrees with the first noun: Paris est plus grande, ce sac est plus cher, cette montre est moins chère.',
      'meilleur / meilleure with a noun. mieux with a verb: il parle mieux. Never « plus meilleur ».',
      'plus de / moins de + noun, no article: plus de livres.'
    ],
    edito: 'Édito A1 — les comparatifs (chapter reference only).'
  },
  nodes: [
    {
      id: 'u15.l1', kind: 'lesson', title: 'Plus que', topic: 'plus, moins, aussi … que',
      items: ['u15.plus', 'u15.moins', 'u15.aussi', 'u15.que', 'u15.plusgrand', 'u15.moinsgrand', 'u15.aussigrand', 'u15.pluscher', 'u15.moinschere', 'u15.aussifacile'],
      sentences: [
        { fr: 'La ville de Téhéran est plus grande que Paris.', en: 'The city of Tehran is bigger than Paris.', uses: ['u15.plusgrand', 'u15.plus'], distract: ['moins', 'aussi'] },
        { fr: 'Paris est moins grande que Téhéran.', en: 'Paris is smaller than Tehran.', uses: ['u15.moinsgrand', 'u15.moins'], distract: ['moin', 'plus'] },
        { fr: 'Lyon est aussi grande que Marseille.', en: 'Lyon is as big as Marseille.', uses: ['u15.aussigrand', 'u15.aussi'], distract: ['plus', 'moins'] },
        { fr: 'Ce sac est plus cher.', en: 'This bag is more expensive.', uses: ['u15.pluscher'], distract: ['moins', 'aussi'] }
      ],
      gaps: [
        { fr: 'La ville de Téhéran est ___ grande que Paris.', ans: 'plus', opts: ['moins', 'aussi'], en: 'The city of Tehran is bigger than Paris.', uses: ['u15.plus'], tags: ['comparatif'] },
        { fr: 'Paris est ___ grande que Téhéran.', ans: 'moins', opts: ['moin', 'plus'], en: 'Paris is smaller than Tehran.', uses: ['u15.moins'], tags: ['comparatif'], why: 'moins has an s.' },
        { fr: 'Lyon est ___ grande que Marseille.', ans: 'aussi', opts: ['plus', 'moins'], en: 'Lyon is as big as Marseille.', uses: ['u15.aussi'], tags: ['comparatif'] },
        { fr: 'Cette montre est moins ___.', ans: 'chère', opts: ['cher', 'chères'], en: 'This watch is less expensive.', uses: ['u15.moinschere'], tags: ['gender-agreement'] },
        { fr: "L'anglais est aussi ___.", ans: 'facile', opts: ['faciles', 'difficile'], en: 'English is just as easy.', uses: ['u15.aussifacile'] }
      ],
      chooses: [
        { en: 'Paris is smaller than Tehran.', ans: 'Paris est moins grande que Téhéran.', opts: ['Paris est moin grande que Téhéran.', 'Paris est moins grand que Téhéran.'], uses: ['u15.moinsgrand'], tags: ['comparatif'] },
        { en: 'This bag is more expensive.', ans: 'Ce sac est plus cher.', opts: ['Ce sac est plus chère.', 'Ce sac est plus cher que.'], uses: ['u15.pluscher'], tags: ['gender-agreement'] }
      ],
      speak: ['Paris est moins grande que Téhéran.', 'Ce sac est plus cher.']
    },
    {
      id: 'u15.l2', kind: 'lesson', title: 'Accord', topic: 'The adjective agrees in the comparison',
      items: ['u15.cher', 'u15.chere', 'u15.facile', 'u15.difficile', 'u15.jeune', 'u15.vieux', 'u15.sacplus', 'u15.voituremoins', 'u15.soeurjeune', 'u15.persan'],
      sentences: [
        { fr: 'Le sac bleu est plus cher.', en: 'The blue bag is more expensive.', uses: ['u15.sacplus', 'u15.cher'], distract: ['chère', 'moins'] },
        { fr: 'La voiture rouge est moins chère.', en: 'The red car is less expensive.', uses: ['u15.voituremoins', 'u15.chere'], distract: ['cher', 'plus'] },
        { fr: 'Ma sœur est plus jeune.', en: 'My sister is younger.', uses: ['u15.soeurjeune', 'u15.jeune'], distract: ['vieux', 'moins'] },
        { fr: 'Le persan est plus difficile.', en: 'Persian is harder.', uses: ['u15.persan', 'u15.difficile'], distract: ['facile', 'moins'] }
      ],
      gaps: [
        { fr: 'Le sac est plus ___.', ans: 'cher', opts: ['chère', 'chers'], en: 'The bag is more expensive.', uses: ['u15.cher'], tags: ['gender-agreement'] },
        { fr: 'La voiture est moins ___.', ans: 'chère', opts: ['cher', 'chères'], en: 'The car is less expensive.', uses: ['u15.chere'], tags: ['gender-agreement'] },
        { fr: 'Ma sœur est plus ___.', ans: 'jeune', opts: ['jeunes', 'vieux'], en: 'My sister is younger.', uses: ['u15.jeune'] },
        { fr: 'Mon père est plus ___.', ans: 'vieux', opts: ['vieille', 'jeune'], en: 'My father is older.', uses: ['u15.vieux'], tags: ['gender-agreement'] },
        { fr: "L'anglais est plus ___.", ans: 'facile', opts: ['faciles', 'difficile'], en: 'English is easier.', uses: ['u15.facile'] }
      ],
      chooses: [
        { en: 'The red car is less expensive.', ans: 'La voiture rouge est moins chère.', opts: ['La voiture rouge est moins cher.', 'La voiture rouge est moins chères.'], uses: ['u15.voituremoins'], tags: ['adj-colour-agreement'] },
        { en: 'Persian is harder.', ans: 'Le persan est plus difficile.', opts: ['Le persan est plus difficile que.', 'La persan est plus difficile.'], uses: ['u15.persan'], tags: ['comparatif'] }
      ],
      speak: ['La voiture rouge est moins chère.', 'Ma sœur est plus jeune.']
    },
    { id: 'u15.d1', kind: 'drill', title: 'Sprint : plus', domain: 'plusque' },
    {
      id: 'u15.l3', kind: 'lesson', title: 'Meilleur', topic: 'meilleur, mieux, pire',
      items: ['u15.meilleur', 'u15.meilleure', 'u15.mieux', 'u15.pire', 'u15.cafemeil', 'u15.pizzameil', 'u15.parlemieux', 'u15.pirecafe', 'u15.pizza'],
      sentences: [
        { fr: 'Ce café est meilleur.', en: 'This coffee is better.', uses: ['u15.cafemeil', 'u15.meilleur'], distract: ['mieux', 'pire'] },
        { fr: 'Cette pizza est meilleure.', en: 'This pizza is better.', uses: ['u15.pizzameil', 'u15.meilleure', 'u15.pizza'], distract: ['meilleur', 'mieux'] },
        { fr: 'Il parle mieux français.', en: 'He speaks French better.', uses: ['u15.parlemieux', 'u15.mieux'], distract: ['meilleur', 'pire'] },
        { fr: 'Ce café est pire.', en: 'This coffee is worse.', uses: ['u15.pirecafe', 'u15.pire'], distract: ['meilleur', 'mieux'] }
      ],
      gaps: [
        { fr: 'Ce café est ___.', ans: 'meilleur', opts: ['meilleure', 'mieux'], en: 'This coffee is better.', uses: ['u15.meilleur'], tags: ['comparatif'] },
        { fr: 'Cette pizza est ___.', ans: 'meilleure', opts: ['meilleur', 'mieux'], en: 'This pizza is better.', uses: ['u15.meilleure'], tags: ['gender-agreement'] },
        { fr: 'Il parle ___ français.', ans: 'mieux', opts: ['meilleur', 'meilleure'], en: 'He speaks French better.', uses: ['u15.mieux'], tags: ['comparatif'], why: 'With a verb, mieux. With a noun, meilleur.' },
        { fr: 'Ce café est ___.', ans: 'pire', opts: ['mieux', 'meilleur'], en: 'This coffee is worse.', uses: ['u15.pire'], tags: ['comparatif'] }
      ],
      chooses: [
        { en: 'He speaks French better.', ans: 'Il parle mieux français.', opts: ['Il parle meilleur français.', 'Il parle meilleure français.'], uses: ['u15.parlemieux'], tags: ['comparatif'] },
        { en: 'This coffee is better.', ans: 'Ce café est meilleur.', opts: ['Ce café est plus meilleur.', 'Ce café est plus mieux.'], uses: ['u15.cafemeil'], tags: ['comparatif'] }
      ],
      sorts: [{
        q: 'Avec un nom ou avec un verbe ?', buckets: ['nom', 'verbe'], tags: ['comparatif'],
        cards: [{ t: 'meilleur', b: 0 }, { t: 'meilleure', b: 0 }, { t: 'pire', b: 0 }, { t: 'mieux', b: 1 }],
        uses: ['u15.meilleur', 'u15.meilleure', 'u15.pire', 'u15.mieux']
      }],
      speak: ['Ce café est meilleur.', 'Il parle mieux français.']
    },
    {
      id: 'u15.l4', kind: 'lesson', title: 'Villes', topic: 'Cities and brands',
      items: ['u15.lyon', 'u15.marseille', 'u15.marque', 'u15.cheremark', 'u15.moinscheremark', 'u15.aussicher', 'u15.villeplus', 'u15.habiter'],
      sentences: [
        { fr: 'Cette marque est plus chère.', en: 'This brand is more expensive.', uses: ['u15.cheremark', 'u15.marque'], distract: ['cher', 'moins'] },
        { fr: 'Cette marque est moins chère.', en: 'This brand is less expensive.', uses: ['u15.moinscheremark'], distract: ['plus', 'aussi'] },
        { fr: 'Paris est une plus grande ville.', en: 'Paris is a bigger city.', uses: ['u15.villeplus'], distract: ['petit', 'moins'] },
        { fr: "J'habite dans une ville plus petite.", en: 'I live in a smaller city.', uses: ['u15.habiter'], distract: ['grande', 'moins'] }
      ],
      gaps: [
        { fr: 'Lyon est aussi grande que ___.', ans: 'Marseille', opts: ['Lyon', 'Paris non'], en: 'Lyon is as big as Marseille.', uses: ['u15.marseille', 'u15.lyon'], tags: ['comparatif'] },
        { fr: 'Cette ___ est plus chère.', ans: 'marque', opts: ['ville', 'pizza'], en: 'This brand is more expensive.', uses: ['u15.marque'] },
        { fr: 'Cette marque est ___ chère.', ans: 'aussi', opts: ['plus de', 'moins de'], en: 'This brand is just as expensive.', uses: ['u15.aussicher'], tags: ['comparatif'] },
        { fr: "J'habite dans une ville plus ___.", ans: 'petite', opts: ['petit', 'grande'], en: 'I live in a smaller city.', uses: ['u15.habiter'], tags: ['gender-agreement'] }
      ],
      speak: ['Cette marque est plus chère.', "J'habite dans une ville plus petite."]
    },
    {
      id: 'u15.l5', kind: 'lesson', title: 'Plus de', topic: 'plus de / moins de + noun',
      items: ['u15.plusde', 'u15.moinsde', 'u15.pluslivres', 'u15.moinspain', 'u15.plusdetravail', 'u15.moinsdetemps', 'u15.temps', 'u15.pain'],
      sentences: [
        { fr: "J'ai plus de livres.", en: 'I have more books.', uses: ['u15.pluslivres', 'u15.plusde'], distract: ['des', 'du'] },
        { fr: "J'ai moins de pain.", en: 'I have less bread.', uses: ['u15.moinspain', 'u15.moinsde', 'u15.pain'], distract: ['du', 'le'] },
        { fr: 'Il a plus de travail.', en: 'He has more work.', uses: ['u15.plusdetravail'], distract: ['du', 'le'] },
        { fr: "J'ai moins de temps.", en: 'I have less time.', uses: ['u15.moinsdetemps', 'u15.temps'], distract: ['le', 'du'] }
      ],
      gaps: [
        { fr: "J'ai ___ de livres.", ans: 'plus', opts: ['moins', 'des'], en: 'I have more books.', uses: ['u15.plusde'], tags: ['comparatif'] },
        { fr: "J'ai ___ de pain.", ans: 'moins', opts: ['plus', 'du'], en: 'I have less bread.', uses: ['u15.moinsde'], tags: ['comparatif'] },
        { fr: "J'ai plus ___ livres.", ans: 'de', opts: ['des', 'du'], en: 'I have more books.', uses: ['u15.pluslivres'], tags: ['comparatif'], why: 'No article after plus de.' },
        { fr: "J'ai moins de ___.", ans: 'temps', opts: ['pain', 'livres'], en: 'I have less time.', uses: ['u15.temps'] }
      ],
      chooses: [
        { en: 'I have more books.', ans: "J'ai plus de livres.", opts: ["J'ai plus des livres.", "J'ai plus du livres."], uses: ['u15.pluslivres'], tags: ['comparatif'] },
        { en: 'He has more work.', ans: 'Il a plus de travail.', opts: ['Il a plus du travail.', 'Il a plus le travail.'], uses: ['u15.plusdetravail'], tags: ['comparatif'] }
      ],
      speak: ["J'ai plus de livres.", "J'ai moins de temps."]
    },
    {
      id: 'u15.l6', kind: 'story', title: 'Téhéran', topic: 'Story: Ali and Sara compare Tehran and Paris (guide §18)',
      items: ['u15.pourtoi', 'u15.moiparis', 'u15.lesdeux', 'u15.peutetre'],
      sentences: [
        { fr: 'Et pour toi ?', en: 'And for you?', uses: ['u15.pourtoi'], distract: ['moi', 'lui'] },
        { fr: "Moi, j'aime Paris.", en: 'I like Paris.', uses: ['u15.moiparis'], distract: ['Téhéran', 'Lyon'] },
        { fr: "J'aime les deux.", en: 'I like both.', uses: ['u15.lesdeux'], distract: ['un', 'trois'] },
        { fr: 'Peut-être.', en: 'Maybe.', uses: ['u15.peutetre'], distract: ['oui', 'non'] }
      ],
      gaps: [
        { fr: 'Et pour ___ ?', ans: 'toi', opts: ['moi', 'lui'], en: 'And for you?', uses: ['u15.pourtoi'] },
        { fr: "J'aime les ___.", ans: 'deux', opts: ['trois', 'un'], en: 'I like both.', uses: ['u15.lesdeux'] },
        { fr: '___-être.', ans: 'Peut', opts: ['Plus', 'Moins'], en: 'Maybe.', uses: ['u15.peutetre'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Paris est plus belle. Et pour toi ?' }], ans: "Moi, j'aime Paris.", opts: ["Moi, j'aime le bus.", 'Téhéran est pire que le pain.'], uses: ['u15.moiparis', 'u15.pourtoi'] },
        { ctx: [{ s: 'Ali', fr: 'Tu préfères Téhéran ou Paris ?' }], ans: "J'aime les deux.", opts: ['Je préfère le métro.', 'Peut-être le pain.'], uses: ['u15.lesdeux'] }
      ],
      story: {
        title: 'Téhéran ou Paris',
        lines: [
          { s: 'Sara', fr: 'La ville de Téhéran est plus grande que Paris.', en: 'The city of Tehran is bigger than Paris.' },
          { s: 'Ali', fr: 'Oui. Mais Paris est moins chère ?', en: 'Yes. But is Paris less expensive?' },
          { s: 'Sara', fr: 'Non. Paris est plus chère. Et pour toi ?', en: 'No. Paris is more expensive. And for you?' },
          { s: 'Ali', fr: "Moi, j'aime les deux.", en: 'I like both.' },
          { s: 'Sara', fr: 'Tu parles mieux français à Paris.', en: 'You speak French better in Paris.' },
          { s: 'Ali', fr: 'Peut-être.', en: 'Maybe.' }
        ],
        qs: [
          { q: 'Quelle ville est plus grande ?', ans: 'Téhéran.', opts: ['Paris.', 'Lyon.'], lines: [0] },
          { q: 'Paris est moins chère ?', ans: 'Non, Paris est plus chère.', opts: ['Oui.', 'Paris est aussi chère que le pain.'], lines: [2] },
          { q: 'Ali aime quelle ville ?', ans: 'Les deux.', opts: ['Seulement Paris.', 'Seulement Téhéran.'], lines: [3] }
        ]
      },
      speak: ["Moi, j'aime Paris.", "J'aime les deux."]
    },
    { id: 'u15.d2', kind: 'drill', title: 'Sprint : moins', domain: 'moinsde' },
    { id: 'u15.cp', kind: 'checkpoint', title: 'Boss : plus' }
  ]
};

/* ============ UNIT 16 — Au marché et au café (guide §19) ============ */
const U16 = 'u16';
const S19 = 'guide-v3 §19';

I(U16, 'u16.pomme', 'la pomme', 'apple', N('f', { pic: '🍎', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.banane', 'la banane', 'banana', N('f', { pic: '🍌', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.orange', 'une orange', 'an orange (the fruit)', N('f', { pic: '🍊', tags: ['partitive', 'gender-agreement'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.fraise', 'la fraise', 'strawberry', N('f', { pic: '🍓', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.tomate', 'la tomate', 'tomato', N('f', { pic: '🍅', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.carotte', 'la carotte', 'carrot', N('f', { pic: '🥕', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.salade', 'la salade', 'lettuce', N('f', { pic: '🥬', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.oignon', "l'oignon", 'onion', N('m', { pic: '🧅', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.citron', 'le citron', 'lemon', N('m', { pic: '🍋', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));
I(U16, 'u16.patate', 'la pomme de terre', 'potato', N('f', { pic: '🥔', tags: ['partitive'], source: S19, introducedIn: 'u16.l1' }));

I(U16, 'u16.fromage', 'le fromage', 'cheese', N('m', { pic: '🧀', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.lait', 'le lait', 'milk', N('m', { pic: '🥛', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.yaourt', 'le yaourt', 'yogurt', N('m', { pic: '🥛', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.beurre', 'le beurre', 'butter', N('m', { pic: '🧈', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.riz', 'le riz', 'rice', N('m', { pic: '🍚', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.pates', 'les pâtes', 'pasta', N('f', { pl: true, pic: '🍝', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.viande', 'la viande', 'meat', N('f', { pic: '🥩', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.poisson', 'le poisson', 'fish', N('m', { pic: '🐟', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.oeuf', "l'œuf", 'egg', N('m', { pic: '🥚', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));
I(U16, 'u16.poulet', 'le poulet', 'chicken', N('m', { pic: '🍗', tags: ['partitive'], source: S19, introducedIn: 'u16.l2' }));

I(U16, 'u16.eau', "l'eau", 'water', N('f', { pic: '💧', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' }));
I(U16, 'u16.jus', 'le jus', 'juice', N('m', { pic: '🧃', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' }));
I(U16, 'u16.vin', 'le vin', 'wine', N('m', { pic: '🍷', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' }));
I(U16, 'u16.biere', 'la bière', 'beer', N('f', { pic: '🍺', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' }));
I(U16, 'u16.limonade', 'la limonade', 'lemonade', N('f', { pic: '🥤', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' }));
I(U16, 'u16.chocolat', 'le chocolat', 'chocolate', N('m', { pic: '🍫', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' }));
I(U16, 'u16.ducafe', 'du café', 'some coffee', { kind: 'word', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' });
I(U16, 'u16.duthe', 'du thé', 'some tea', { kind: 'word', tags: ['partitive'], source: S19, introducedIn: 'u16.l3' });

I(U16, 'u16.du', 'du', 'some (masculine noun)', { kind: 'word', tags: ['partitive'], why: 'du pain, de la salade, de l’eau, des fraises. After pas: de.', source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.dela', 'de la', 'some (feminine noun)', { kind: 'word', tags: ['partitive'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.del', "de l'", 'some (before a vowel)', { kind: 'word', tags: ['partitive', 'elision'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.des', 'des', 'some (plural)', { kind: 'word', tags: ['partitive'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.pasde', 'pas de', 'not any', { kind: 'word', tags: ['partitive', 'neg-pas-de'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.voudpain', 'Je voudrais du pain.', "I'd like some bread.", { tags: ['partitive', 'tu-vous'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.voudsal', 'Je voudrais de la salade.', "I'd like some lettuce.", { tags: ['partitive'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.voudeau', "Je voudrais de l'eau.", "I'd like some water.", { tags: ['partitive', 'elision'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.voudfraise', 'Je voudrais des fraises.', "I'd like some strawberries.", { tags: ['partitive'], source: S19, introducedIn: 'u16.l4' });
I(U16, 'u16.pascafe', 'Je ne veux pas de café.', "I don't want any coffee.", { tags: ['partitive', 'neg-pas-de'], source: S19, introducedIn: 'u16.l4' });

I(U16, 'u16.kilo', 'un kilo', 'a kilo', N('m', { pic: '⚖️', tags: ['partitive'], source: S19, introducedIn: 'u16.l5' }));
I(U16, 'u16.bouteille', 'une bouteille', 'a bottle', N('f', { pic: '🍾', tags: ['partitive'], source: S19, introducedIn: 'u16.l5' }));
I(U16, 'u16.tranche', 'une tranche', 'a slice', N('f', { pic: '🍞', tags: ['partitive'], source: S19, introducedIn: 'u16.l5' }));
I(U16, 'u16.morceau', 'un morceau', 'a piece', N('m', { pic: '🧀', tags: ['partitive'], source: S19, introducedIn: 'u16.l5' }));
I(U16, 'u16.tasse', 'une tasse', 'a cup', N('f', { pic: '☕', tags: ['partitive'], source: S19, introducedIn: 'u16.l5' }));
I(U16, 'u16.kilopom', 'Un kilo de pommes.', 'A kilo of apples.', { tags: ['partitive'], source: S19, introducedIn: 'u16.l5' });
I(U16, 'u16.boutleau', "Une bouteille d'eau.", 'A bottle of water.', { tags: ['partitive'], source: S19, introducedIn: 'u16.l5' });
I(U16, 'u16.trancpain', 'Une tranche de pain.', 'A slice of bread.', { tags: ['partitive'], source: S19, introducedIn: 'u16.l5' });
I(U16, 'u16.morcfrom', 'Un morceau de fromage.', 'A piece of cheese.', { tags: ['partitive'], source: S19, introducedIn: 'u16.l5' });
I(U16, 'u16.tassecafe', 'Une tasse de café.', 'A cup of coffee.', { tags: ['partitive'], source: S19, introducedIn: 'u16.l5' });

I(U16, 'u16.combien', "C'est combien ?", 'How much is it?', { tags: ['num-phone-price', 'question-forms'], source: S19, introducedIn: 'u16.l6' });
I(U16, 'u16.lekilo', 'Deux euros le kilo.', 'Two euros a kilo.', { tags: ['num-phone-price'], source: S19, introducedIn: 'u16.l6' });
I(U16, 'u16.cafait', 'Ça fait quatre euros.', "That's four euros.", { tags: ['num-phone-price'], source: S19, introducedIn: 'u16.l6' });
I(U16, 'u16.monnaie', 'la monnaie', 'the change', N('f', { pic: '🪙', tags: ['num-phone-price'], source: S19, introducedIn: 'u16.l6' }));
I(U16, 'u16.voilamon', 'Voilà la monnaie.', 'Here is the change.', { tags: ['num-phone-price'], source: S19, introducedIn: 'u16.l6' });
I(U16, 'u16.tenez', 'Tenez.', 'Here you are. (polite)', { tags: ['tu-vous'], source: S19, introducedIn: 'u16.l6' });
I(U16, 'u16.svpki', "Un kilo de pommes, s'il vous plaît.", 'A kilo of apples, please.', { tags: ['tu-vous', 'partitive'], source: S19, introducedIn: 'u16.l6' });
I(U16, 'u16.audessus', "C'est un peu cher.", "It's a bit expensive.", { tags: ['comparatif', 'num-phone-price'], source: S19, introducedIn: 'u16.l6' });

I(U16, 'u16.bonpom', 'Bonjour, je voudrais des pommes.', "Hello, I'd like some apples.", { tags: ['partitive', 'tu-vous'], source: S19, introducedIn: 'u16.l7' });
I(U16, 'u16.encore', 'Encore un peu.', 'A little more.', { tags: ['partitive'], source: S19, introducedIn: 'u16.l7' });
I(U16, 'u16.vos', 'Voilà vos pommes.', 'Here are your apples.', { tags: ['poss-gender'], source: S19, introducedIn: 'u16.l7' });
I(U16, 'u16.boncafe', 'Et un café, s’il vous plaît.', 'And a coffee, please.', { tags: ['tu-vous'], source: S19, introducedIn: 'u16.l7' });

const unit16 = {
  id: 'u16', title: 'Au marché et au café', emoji: '🥖', topic: 'Food, partitives, quantities, prices',
  can: 'Je peux demander des fruits, du pain et une boisson, dire un kilo de… et demander le prix.',
  classRef: 'Classe : unité 19',
  guide: {
    notes: [
      'Partitives: du (masculine), de la (feminine), de l’ (vowel), des (plural).',
      'After a negative, all of them become de: je ne veux pas de café.',
      'Quantities: un kilo de pommes, une bouteille d’eau, une tranche de pain.',
      'Je voudrais… is the polite order. C’est combien ?'
    ],
    edito: 'Édito A1 — aliments et partitifs (chapter reference only).'
  },
  nodes: [
    {
      id: 'u16.l1', kind: 'lesson', title: 'Fruits', topic: 'Fruit and vegetables',
      items: ['u16.pomme', 'u16.banane', 'u16.orange', 'u16.fraise', 'u16.tomate', 'u16.carotte', 'u16.salade', 'u16.oignon', 'u16.citron', 'u16.patate'],
      sentences: [
        { fr: "J'achète des pommes et des bananes.", en: 'I buy apples and bananas.', uses: ['u16.pomme', 'u16.banane'], distract: ['fraises', 'citrons'] },
        { fr: 'Une orange et un citron.', en: 'An orange and a lemon.', uses: ['u16.orange', 'u16.citron'], distract: ['pomme', 'salade'] },
        { fr: 'La salade et la tomate sont fraîches.', en: 'The lettuce and the tomato are fresh.', uses: ['u16.salade', 'u16.tomate'], distract: ['carotte', 'oignon'] },
        { fr: "J'achète des carottes et des pommes de terre.", en: 'I buy carrots and potatoes.', uses: ['u16.carotte', 'u16.patate'], distract: ['fraises', 'oignons'] }
      ],
      gaps: [
        { fr: "J'achète des ___.", ans: 'fraises', opts: ['pommes', 'citrons'], en: 'I buy strawberries.', uses: ['u16.fraise'] },
        { fr: "J'achète un ___.", ans: 'oignon', opts: ['citron', 'pomme'], en: 'I buy an onion.', uses: ['u16.oignon'] },
        { fr: 'La ___ est verte.', ans: 'salade', opts: ['tomate', 'carotte'], en: 'The lettuce is green.', uses: ['u16.salade'], tags: ['adj-colour-agreement'] },
        { fr: 'Une ___ , s’il vous plaît.', ans: 'orange', opts: ['citron', 'pomme'], en: 'An orange, please.', uses: ['u16.orange'] }
      ],
      sorts: [{
        q: 'Fruit ou légume ?', buckets: ['fruit', 'légume'], tags: ['partitive'],
        cards: [{ t: 'la pomme', b: 0 }, { t: 'la banane', b: 0 }, { t: 'la fraise', b: 0 }, { t: 'la tomate', b: 1 }, { t: 'la carotte', b: 1 }, { t: "l'oignon", b: 1 }],
        uses: ['u16.pomme', 'u16.banane', 'u16.fraise', 'u16.tomate', 'u16.carotte', 'u16.oignon']
      }],
      speak: ["J'achète des pommes et des bananes.", 'Une orange et un citron.']
    },
    {
      id: 'u16.l2', kind: 'lesson', title: 'Au frais', topic: 'Dairy, starch, protein',
      items: ['u16.fromage', 'u16.lait', 'u16.yaourt', 'u16.beurre', 'u16.riz', 'u16.pates', 'u16.viande', 'u16.poisson', 'u16.oeuf', 'u16.poulet'],
      sentences: [
        { fr: 'Je prends du fromage et du lait.', en: 'I get some cheese and some milk.', uses: ['u16.fromage', 'u16.lait'], distract: ['beurre', 'riz'] },
        { fr: 'Le yaourt et le beurre sont au frais.', en: 'The yogurt and the butter are kept cold.', uses: ['u16.yaourt', 'u16.beurre'], distract: ['viande', 'poisson'] },
        { fr: 'Je mange du riz et des pâtes.', en: 'I eat rice and pasta.', uses: ['u16.riz', 'u16.pates'], distract: ['pain', 'œuf'] },
        { fr: 'Elle achète de la viande et du poisson.', en: 'She buys some meat and some fish.', uses: ['u16.viande', 'u16.poisson'], distract: ['poulet', 'œuf'] }
      ],
      gaps: [
        { fr: 'Je prends du ___.', ans: 'fromage', opts: ['lait', 'beurre'], en: 'I get some cheese.', uses: ['u16.fromage'], tags: ['partitive'] },
        { fr: 'Je bois du ___.', ans: 'lait', opts: ['riz', 'poisson'], en: 'I drink milk.', uses: ['u16.lait'] },
        { fr: 'Je mange des ___.', ans: 'pâtes', opts: ['riz', 'viande'], en: 'I eat pasta.', uses: ['u16.pates'] },
        { fr: "Je prends un ___.", ans: 'œuf', opts: ['poulet', 'fromage'], en: 'I take an egg.', uses: ['u16.oeuf'] },
        { fr: 'Le ___ est cuit.', ans: 'poulet', opts: ['lait', 'beurre'], en: 'The chicken is cooked.', uses: ['u16.poulet'] }
      ],
      speak: ['Je prends du fromage et du lait.', 'Je mange du riz et des pâtes.']
    },
    { id: 'u16.d1', kind: 'drill', title: 'Sprint : fruits', domain: 'fruits' },
    {
      id: 'u16.l3', kind: 'lesson', title: 'Boissons', topic: 'Drinks',
      items: ['u16.eau', 'u16.jus', 'u16.vin', 'u16.biere', 'u16.limonade', 'u16.chocolat', 'u16.ducafe', 'u16.duthe'],
      sentences: [
        { fr: "Je bois de l'eau.", en: 'I drink water.', uses: ['u16.eau'], distract: ['jus', 'vin'] },
        { fr: 'Il prend un jus et une bière.', en: 'He has a juice and a beer.', uses: ['u16.jus', 'u16.biere'], distract: ['vin', 'eau'] },
        { fr: 'Elle boit du café.', en: 'She drinks coffee.', uses: ['u16.ducafe'], distract: ['thé', 'vin'] },
        { fr: 'Nous prenons du thé et de la limonade.', en: 'We have tea and lemonade.', uses: ['u16.duthe', 'u16.limonade'], distract: ['vin', 'eau'] }
      ],
      gaps: [
        { fr: "Je bois de l'___.", ans: 'eau', opts: ['jus', 'vin'], en: 'I drink water.', uses: ['u16.eau'], tags: ['partitive'] },
        { fr: 'Il boit du ___.', ans: 'vin', opts: ['bière', 'jus'], en: 'He drinks wine.', uses: ['u16.vin'], tags: ['partitive'] },
        { fr: 'Elle boit de la ___.', ans: 'limonade', opts: ['bière', 'eau'], en: 'She drinks lemonade.', uses: ['u16.limonade'], tags: ['partitive'] },
        { fr: 'Je prends du ___.', ans: 'chocolat', opts: ['café', 'thé'], en: 'I have some chocolate.', uses: ['u16.chocolat'] },
        { fr: 'Une bière ou un ___ ?', ans: 'jus', opts: ['vin', 'eau'], en: 'A beer or a juice?', uses: ['u16.jus', 'u16.biere'] }
      ],
      speak: ["Je bois de l'eau.", 'Elle boit du café.']
    },
    {
      id: 'u16.l4', kind: 'lesson', title: 'Du, de la', topic: 'du, de la, de l’, des, pas de',
      items: ['u16.du', 'u16.dela', 'u16.del', 'u16.des', 'u16.pasde', 'u16.voudpain', 'u16.voudsal', 'u16.voudeau', 'u16.voudfraise', 'u16.pascafe'],
      sentences: [
        { fr: 'Je voudrais du pain.', en: "I'd like some bread.", uses: ['u16.voudpain', 'u16.du'], distract: ['de la', 'des'] },
        { fr: 'Je voudrais de la salade.', en: "I'd like some lettuce.", uses: ['u16.voudsal', 'u16.dela'], distract: ['du', 'des'] },
        { fr: "Je voudrais de l'eau.", en: "I'd like some water.", uses: ['u16.voudeau', 'u16.del'], distract: ['du', 'de la'] },
        { fr: 'Je ne veux pas de café.', en: "I don't want any coffee.", uses: ['u16.pascafe', 'u16.pasde'], distract: ['du', 'de la'] }
      ],
      gaps: [
        { fr: 'Je voudrais ___ pain.', ans: 'du', opts: ['de la', 'de le'], en: "I'd like some bread.", uses: ['u16.voudpain'], tags: ['partitive'] },
        { fr: 'Je voudrais ___ salade.', ans: 'de la', opts: ['du', 'de le'], en: "I'd like some lettuce.", uses: ['u16.voudsal'], tags: ['partitive'] },
        { fr: 'Je voudrais ___ eau.', ans: "de l'", opts: ['du', 'de la'], en: "I'd like some water.", uses: ['u16.voudeau'], tags: ['elision'] },
        { fr: 'Je voudrais ___ fraises.', ans: 'des', opts: ['du', 'de la'], en: "I'd like some strawberries.", uses: ['u16.voudfraise'], tags: ['partitive'] },
        { fr: 'Je ne veux pas ___ café.', ans: 'de', opts: ['du', 'de la'], en: "I don't want any coffee.", uses: ['u16.pascafe'], tags: ['neg-pas-de'] }
      ],
      chooses: [
        { en: "I'd like some bread.", ans: 'Je voudrais du pain.', opts: ['Je voudrais de le pain.', 'Je voudrais de la pain.'], uses: ['u16.voudpain'], tags: ['partitive'] },
        { en: "I don't want any coffee.", ans: 'Je ne veux pas de café.', opts: ['Je ne veux pas du café.', 'Je veux pas de café.'], uses: ['u16.pascafe'], tags: ['neg-pas-de'] }
      ],
      sorts: [{
        q: 'du, de la ou des ?', buckets: ['du', 'de la', 'des'], tags: ['partitive'],
        cards: [{ t: '… pain', b: 0 }, { t: '… fromage', b: 0 }, { t: '… salade', b: 1 }, { t: '… viande', b: 1 }, { t: '… fraises', b: 2 }, { t: '… pommes', b: 2 }],
        uses: ['u16.du', 'u16.dela', 'u16.des']
      }],
      speak: ['Je voudrais du pain.', "Je voudrais de l'eau."]
    },
    {
      id: 'u16.l5', kind: 'lesson', title: 'Un kilo', topic: 'kilo, bottle, slice, piece, cup',
      items: ['u16.kilo', 'u16.bouteille', 'u16.tranche', 'u16.morceau', 'u16.tasse', 'u16.kilopom', 'u16.boutleau', 'u16.trancpain', 'u16.morcfrom', 'u16.tassecafe'],
      sentences: [
        { fr: 'Un kilo de pommes.', en: 'A kilo of apples.', uses: ['u16.kilopom', 'u16.kilo'], distract: ['bouteille', 'tranche'] },
        { fr: "Une bouteille d'eau.", en: 'A bottle of water.', uses: ['u16.boutleau', 'u16.bouteille'], distract: ['tasse', 'kilo'] },
        { fr: 'Une tranche de pain.', en: 'A slice of bread.', uses: ['u16.trancpain', 'u16.tranche'], distract: ['morceau', 'kilo'] },
        { fr: 'Une tasse de café.', en: 'A cup of coffee.', uses: ['u16.tassecafe', 'u16.tasse'], distract: ['bouteille', 'kilo'] }
      ],
      gaps: [
        { fr: 'Un ___ de pommes.', ans: 'kilo', opts: ['bouteille', 'tasse'], en: 'A kilo of apples.', uses: ['u16.kilo'] },
        { fr: "Une ___ d'eau.", ans: 'bouteille', opts: ['tasse', 'tranche'], en: 'A bottle of water.', uses: ['u16.bouteille'] },
        { fr: 'Une ___ de pain.', ans: 'tranche', opts: ['kilo', 'tasse'], en: 'A slice of bread.', uses: ['u16.tranche'] },
        { fr: 'Un ___ de fromage.', ans: 'morceau', opts: ['tranche', 'bouteille'], en: 'A piece of cheese.', uses: ['u16.morceau'] },
        { fr: 'Une ___ de café.', ans: 'tasse', opts: ['bouteille', 'kilo'], en: 'A cup of coffee.', uses: ['u16.tasse'] }
      ],
      speak: ['Un kilo de pommes.', "Une bouteille d'eau."]
    },
    {
      id: 'u16.l6', kind: 'lesson', title: 'Le prix', topic: 'How much, and paying',
      items: ['u16.combien', 'u16.lekilo', 'u16.cafait', 'u16.monnaie', 'u16.voilamon', 'u16.tenez', 'u16.svpki', 'u16.audessus'],
      keypads: [{ kind: 'price', value: 250 }, { kind: 'price', value: 180 }, { kind: 'price', value: 450 }],
      sentences: [
        { fr: "C'est combien ?", en: 'How much is it?', uses: ['u16.combien'], distract: ['où', 'qui'] },
        { fr: 'Deux euros le kilo.', en: 'Two euros a kilo.', uses: ['u16.lekilo'], distract: ['trois', 'dix'] },
        { fr: 'Ça fait quatre euros.', en: "That's four euros.", uses: ['u16.cafait'], distract: ['deux', 'dix'] },
        { fr: 'Voilà la monnaie.', en: 'Here is the change.', uses: ['u16.voilamon', 'u16.monnaie'], distract: ['billet', 'kilo'] }
      ],
      gaps: [
        { fr: "C'est ___ ?", ans: 'combien', opts: ['comment', 'quand'], en: 'How much is it?', uses: ['u16.combien'], tags: ['question-forms'] },
        { fr: 'Deux euros le ___.', ans: 'kilo', opts: ['pièce', 'litre'], en: 'Two euros a kilo.', uses: ['u16.lekilo'] },
        { fr: 'Voilà la ___.', ans: 'monnaie', opts: ['pomme', 'tasse'], en: 'Here is the change.', uses: ['u16.monnaie'] },
        { fr: "C'est un peu ___.", ans: 'cher', opts: ['chère', 'moins'], en: "It's a bit expensive.", uses: ['u16.audessus'], tags: ['comparatif'] }
      ],
      replies: [
        { ctx: [{ s: 'Vendeur', fr: 'Vous désirez ?' }], ans: "Un kilo de pommes, s'il vous plaît.", opts: ['Une gare, s’il vous plaît.', 'Le quai, merci.'], uses: ['u16.svpki'] },
        { ctx: [{ s: 'Vendeur', fr: 'Ça fait quatre euros.' }], ans: 'Tenez.', opts: ['Voilà la gare.', "C'est combien le train ?"], uses: ['u16.tenez', 'u16.cafait'] }
      ],
      speak: ["C'est combien ?", 'Voilà la monnaie.']
    },
    {
      id: 'u16.l7', kind: 'story', title: 'Au marché', topic: 'Story: Ali at the market (guide §19)',
      items: ['u16.bonpom', 'u16.encore', 'u16.vos', 'u16.boncafe'],
      sentences: [
        { fr: 'Bonjour, je voudrais des pommes.', en: "Hello, I'd like some apples.", uses: ['u16.bonpom'], distract: ['pain', 'eau'] },
        { fr: 'Encore un peu.', en: 'A little more.', uses: ['u16.encore'], distract: ['moins', 'kilo'] },
        { fr: 'Voilà vos pommes.', en: 'Here are your apples.', uses: ['u16.vos'], distract: ['mes', 'tes'] },
        { fr: 'Et un café, s’il vous plaît.', en: 'And a coffee, please.', uses: ['u16.boncafe'], distract: ['thé', 'vin'] }
      ],
      gaps: [
        { fr: 'Je voudrais des ___.', ans: 'pommes', opts: ['pain', 'eau'], en: "I'd like some apples.", uses: ['u16.bonpom'], tags: ['partitive'] },
        { fr: 'Encore un ___.', ans: 'peu', opts: ['kilo', 'moins'], en: 'A little more.', uses: ['u16.encore'] },
        { fr: 'Voilà ___ pommes.', ans: 'vos', opts: ['mes', 'tes'], en: 'Here are your apples.', uses: ['u16.vos'], tags: ['poss-gender'] }
      ],
      replies: [
        { ctx: [{ s: 'Vendeur', fr: 'Bonjour !' }], ans: 'Bonjour, je voudrais des pommes.', opts: ['Bonjour, je voudrais un train.', 'Salut, la gare.'], uses: ['u16.bonpom'] },
        { ctx: [{ s: 'Vendeur', fr: 'Et avec ça ?' }], ans: 'Et un café, s’il vous plaît.', opts: ['Et un billet pour Lyon.', 'Et le quai 2.'], uses: ['u16.boncafe'] }
      ],
      story: {
        title: 'Les pommes',
        lines: [
          { s: 'Ali', fr: 'Bonjour, je voudrais des pommes.', en: "Hello, I'd like some apples." },
          { s: 'Vendeur', fr: 'Un kilo ?', en: 'A kilo?' },
          { s: 'Ali', fr: 'Oui. Et encore un peu de fromage.', en: 'Yes. And a little more cheese.' },
          { s: 'Vendeur', fr: 'Voilà vos pommes. Et le fromage.', en: 'Here are your apples. And the cheese.' },
          { s: 'Ali', fr: "C'est combien ?", en: 'How much is it?' },
          { s: 'Vendeur', fr: 'Ça fait quatre euros.', en: "That's four euros." },
          { s: 'Ali', fr: 'Tenez. Et un café, s’il vous plaît.', en: 'Here you are. And a coffee, please.' }
        ],
        qs: [
          { q: 'Ali achète quoi d’abord ?', ans: 'Des pommes.', opts: ['Du café.', 'Un billet.'], lines: [0] },
          { q: 'Combien ça fait ?', ans: 'Quatre euros.', opts: ['Deux euros.', 'Dix euros.'], lines: [5] },
          { q: 'Que prend Ali après ?', ans: 'Un café.', opts: ['Un thé.', 'Une bière.'], lines: [6] }
        ]
      },
      speak: ['Bonjour, je voudrais des pommes.', "C'est combien ?"]
    },
    { id: 'u16.d2', kind: 'drill', title: 'Sprint : du de la', domain: 'partitif' },
    { id: 'u16.cp', kind: 'checkpoint', title: 'Boss : marché' }
  ]
};

/* ============ UNIT 17 — Grande révision A1 (guide §20–21) ============ */
const U17 = 'u17';
const S20 = 'guide-v3 §20';

I(U17, 'u17.suis', 'Je suis dans le salon.', "I'm in the living room.", { tags: ['etre-avoir', 'presence'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.jai', "J'ai deux sœurs.", 'I have two sisters.', { tags: ['etre-avoir'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.vais', 'Je vais visiter le musée demain.', "I'm going to visit the museum tomorrow.", { tags: ['futur-proche'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.fais', 'Je fais le ménage le samedi.', 'I do the housework on Saturday.', { tags: ['verb-forms'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.prends', 'Je prends le métro le matin.', 'I take the metro in the morning.', { tags: ['prep-transport'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.mets', 'Nous mettons la table ensemble.', 'We set the table together.', { tags: ['verb-forms'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.aime', "J'aime lire le soir.", 'I like reading in the evening.', { tags: ['er-endings'], source: S20, introducedIn: 'u17.l1' });
I(U17, 'u17.habitons', 'Nous habitons à Téhéran.', 'We live in Tehran.', { tags: ['er-endings'], source: S20, introducedIn: 'u17.l1' });

I(U17, 'u17.negtrav', 'Je ne travaille pas le dimanche.', "I don't work on Sunday.", { tags: ['neg-ne-pas'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negjardin', "Nous n'avons pas de balcon.", "We don't have a balcony.", { tags: ['neg-pas-de'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negjam', 'Je ne voyage jamais seul.', 'I never travel alone.', { tags: ['neg-ne-pas', 'futur-proche'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negfroid', "Elle n'aime pas le froid.", "She doesn't like the cold.", { tags: ['neg-ne-pas', 'meteo'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negici', 'Ils ne sont pas à la maison.', "They aren't at home.", { tags: ['neg-ne-pas', 'etre-avoir'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negfrere', "Tu n'as pas de frère ?", "You don't have a brother?", { tags: ['neg-pas-de', 'question-forms'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negcafe', 'Je ne prends pas de café le soir.', "I don't have coffee in the evening.", { tags: ['neg-pas-de', 'partitive'], source: S20, introducedIn: 'u17.l2' });
I(U17, 'u17.negvas', 'Tu ne vas pas sortir ce soir ?', "Aren't you going to go out this evening?", { tags: ['futur-proche', 'neg-ne-pas'], source: S20, introducedIn: 'u17.l2' });

I(U17, 'u17.ougare', 'Où est la gare ?', 'Where is the station?', { tags: ['question-words', 'prep-place'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.quest', "Qu'est-ce que vous faites ?", 'What are you doing? (polite)', { tags: ['question-forms', 'tu-vous'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.pourq', 'Pourquoi tu restes ?', 'Why are you staying?', { tags: ['question-words'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.parce', 'Parce que je travaille.', 'Because I work.', { tags: ['question-words'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.quandpars', 'Tu pars quand ?', 'When are you leaving?', { tags: ['question-words'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.commentapp', "Comment tu t'appelles ?", "What's your name? (to a friend)", { tags: ['question-forms', 'tu-vous'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.kiloq', "C'est combien le kilo ?", 'How much is it per kilo?', { tags: ['question-forms', 'num-phone-price'], source: S20, introducedIn: 'u17.l3' });
I(U17, 'u17.quivient', 'Qui vient avec toi ?', 'Who is coming with you?', { tags: ['question-words'], source: S20, introducedIn: 'u17.l3' });

I(U17, 'u17.lebus', 'Je prends le bus à huit heures.', 'I take the bus at eight.', { tags: ['prep-transport', 'time-telling'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.alagare2', 'On se retrouve à la gare.', 'We meet at the station.', { tags: ['contraction-a'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.autrav2', 'Elle va au travail en métro.', 'She goes to work by metro.', { tags: ['contraction-a', 'prep-transport'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.dupain2', 'Je voudrais du pain et de l’eau.', "I'd like some bread and some water.", { tags: ['partitive'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.pasde2', "Il n'y a pas de lait.", 'There is no milk.', { tags: ['neg-pas-de'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.desnuages', "Aujourd'hui, il y a des nuages.", 'Today there are clouds.', { tags: ['meteo', 'partitive'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.auxmag2', 'Nous allons aux magasins cet après-midi.', 'We are going to the shops this afternoon.', { tags: ['contraction-a'], source: S20, introducedIn: 'u17.l4' });
I(U17, 'u17.unefraise', 'Je prends une fraise et un café.', 'I have a strawberry and a coffee.', { tags: ['gender-agreement'], source: S20, introducedIn: 'u17.l4' });

I(U17, 'u17.voiturebleue', 'Ma voiture est bleue.', 'My car is blue.', { tags: ['poss-gender', 'adj-colour-agreement'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.chatnoir', 'Leur chat est noir.', 'Their cat is black.', { tags: ['poss-son-sa', 'adj-colour-agreement'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.salongrand', 'Notre salon est grand.', 'Our living room is big.', { tags: ['poss-gender', 'gender-agreement'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.mere2', 'Sa mère est médecin.', 'His mother is a doctor.', { tags: ['poss-son-sa', 'job-no-article'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.livres', 'Mes livres sont sur la table.', 'My books are on the table.', { tags: ['poss-gender', 'prep-place'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.mieuxmoi', 'Il parle mieux que moi.', 'He speaks better than I do.', { tags: ['comparatif'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.lampeor', 'Une lampe orange est sur le bureau.', 'An orange lamp is on the desk.', { tags: ['adj-colour-agreement', 'prep-place'], source: S20, introducedIn: 'u17.l5' });
I(U17, 'u17.sachez', 'Elle a une chaise blanche.', 'She has a white chair.', { tags: ['adj-colour-agreement'], source: S20, introducedIn: 'u17.l5' });

I(U17, 'u17.souslivre', 'Le livre est dans le sac noir.', 'The book is in the black bag.', { tags: ['prep-place', 'adj-colour-agreement'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.metrodem', 'Demain, je vais au travail en métro.', "Tomorrow I'm going to work by metro.", { tags: ['futur-proche', 'prep-transport'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.piedgare', 'Ce matin, je vais à la gare à pied.', 'This morning I walk to the station.', { tags: ['prep-transport'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.hiverfroid', 'En hiver, il fait souvent froid.', 'In winter, it is often cold.', { tags: ['meteo', 'seasons'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.banqueface', 'La banque est en face de la poste.', 'The bank is opposite the post office.', { tags: ['prep-place'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.chatsur2', 'Le chat dort sur le canapé bleu.', 'The cat sleeps on the blue sofa.', { tags: ['prep-place', 'adj-colour-agreement'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.semaine2', 'La semaine prochaine, nous allons à Lyon.', 'Next week we are going to Lyon.', { tags: ['futur-proche'], source: S20, introducedIn: 'u17.l6' });
I(U17, 'u17.printemps2', 'Au printemps, il fait doux à Paris.', 'In spring, it is mild in Paris.', { tags: ['meteo', 'seasons'], source: S20, introducedIn: 'u17.l6' });

I(U17, 'u17.excuse', 'Excusez-moi.', 'Excuse me. (polite)', { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.prie', "Je t'en prie.", "You're welcome. (to a friend)", { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.tuviens', 'Tu viens avec nous ?', 'Are you coming with us? (friend)', { tags: ['tu-vous', 'question-forms'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.vousvenez', 'Vous venez avec nous ?', 'Are you coming with us? (polite)', { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.voudcafe', 'Je voudrais un café, s’il vous plaît.', "I'd like a coffee, please.", { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.repetez', 'Vous pouvez répéter, s’il vous plaît ?', 'Can you repeat that, please?', { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.salutami', 'Salut, tu vas bien ?', 'Hi, are you well? (friend)', { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });
I(U17, 'u17.bonjvous', 'Bonjour, vous allez bien ?', 'Hello, are you well? (polite)', { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l7' });

I(U17, 'u17.mangeons', 'Nous mangeons à la maison.', 'We eat at home.', { tags: ['er-spelling'], why: 'Keep the e after g: nous mangeons.', source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.achete', "J'achète du pain.", 'I buy some bread.', { tags: ['er-spelling', 'partitive'], source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.appelle2', "Je m'appelle Léa.", 'My name is Léa.', { tags: ['er-spelling', 'elision'], source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.faitbeau2', 'Demain, il va faire beau.', "Tomorrow it's going to be nice weather.", { tags: ['meteo', 'futur-proche'], source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.apied2', 'Je vais au travail à pied.', 'I walk to work.', { tags: ['prep-transport'], source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.bleue2', 'Une voiture bleue est devant la maison.', 'A blue car is in front of the house.', { tags: ['adj-colour-agreement', 'prep-place'], source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.monpere2', 'Mon père habite à Lyon.', 'My father lives in Lyon.', { tags: ['poss-gender'], source: S20, introducedIn: 'u17.l8' });
I(U17, 'u17.nevais2', "Nous n'allons pas rester seuls.", "We're not going to stay on our own.", { tags: ['futur-proche', 'neg-ne-pas'], source: S20, introducedIn: 'u17.l8' });

I(U17, 'u17.salutmsg', 'Salut Sara !', 'Hi Sara!', { tags: ['tu-vous'], source: S20, introducedIn: 'u17.l9' });
I(U17, 'u17.cavabien', 'Tu vas bien ?', 'Are you well?', { tags: ['question-forms', 'tu-vous'], source: S20, introducedIn: 'u17.l9' });
I(U17, 'u17.onva', 'Demain, on va au musée ?', 'Tomorrow, shall we go to the museum?', { tags: ['futur-proche', 'contraction-a'], source: S20, introducedIn: 'u17.l9' });
I(U17, 'u17.ademain2', 'À demain, alors !', 'See you tomorrow, then!', { tags: ['futur-proche'], source: S20, introducedIn: 'u17.l9' });

const unit17 = {
  id: 'u17', title: 'Grande révision A1', emoji: '🧭', topic: 'A1 review and the A1 band exam',
  can: 'Je peux réutiliser les verbes, la négation, les questions, les articles, l’accord, les prépositions et la politesse dans des situations simples.',
  classRef: 'Classe : unités 20 et 21',
  guide: {
    notes: [
      'Verbs you can use: être, avoir, aller, faire, prendre, mettre, and the -ER verbs.',
      'Negation: ne… pas around the verb; pas de before a noun. Near future: je ne vais pas + infinitive.',
      'Questions: où, qui, quand, comment, pourquoi, combien, qu’est-ce que.',
      'Articles and place: le, la, du, de la, au, à la, aux, dans, sur, sous, en bus, à pied.'
    ],
    edito: 'Édito A1 — révision (chapter reference only).'
  },
  nodes: [
    {
      id: 'u17.l1', kind: 'lesson', title: 'Verbes', topic: 'The A1 verbs in a sentence',
      items: ['u17.suis', 'u17.jai', 'u17.vais', 'u17.fais', 'u17.prends', 'u17.mets', 'u17.aime', 'u17.habitons'],
      conj: ['être', 'avoir', 'aller', 'faire', 'prendre', 'mettre'],
      sentences: [
        { fr: 'Je suis dans le salon.', en: "I'm in the living room.", uses: ['u17.suis'], distract: ['ai', 'vais'] },
        { fr: "J'ai deux sœurs.", en: 'I have two sisters.', uses: ['u17.jai'], distract: ['suis', 'as'] },
        { fr: 'Je vais visiter le musée demain.', en: "I'm going to visit the museum tomorrow.", uses: ['u17.vais'], distract: ['visite', 'aller'] },
        { fr: 'Nous habitons à Téhéran.', en: 'We live in Tehran.', uses: ['u17.habitons'], distract: ['habite', 'habitez'] }
      ],
      gaps: [
        { fr: 'Je ___ dans le salon.', ans: 'suis', opts: ['ai', 'es'], en: "I'm in the living room.", uses: ['u17.suis'], tags: ['etre-avoir'] },
        { fr: "J'___ deux sœurs.", ans: 'ai', opts: ['as', 'suis'], en: 'I have two sisters.', uses: ['u17.jai'], tags: ['etre-avoir'] },
        { fr: 'Je ___ le métro le matin.', ans: 'prends', opts: ['prend', 'prenez'], en: 'I take the metro in the morning.', uses: ['u17.prends'], tags: ['verb-forms'] },
        { fr: 'Nous ___ la table ensemble.', ans: 'mettons', opts: ['mets', 'mettent'], en: 'We set the table together.', uses: ['u17.mets'], tags: ['verb-forms'] },
        { fr: 'Je ___ le ménage le samedi.', ans: 'fais', opts: ['fait', 'faisons'], en: 'I do the housework on Saturday.', uses: ['u17.fais'], tags: ['verb-forms'] }
      ],
      speak: ['Je suis dans le salon.', "J'ai deux sœurs."]
    },
    {
      id: 'u17.l2', kind: 'lesson', title: 'Négation', topic: 'ne… pas and pas de',
      items: ['u17.negtrav', 'u17.negjardin', 'u17.negjam', 'u17.negfroid', 'u17.negici', 'u17.negfrere', 'u17.negcafe', 'u17.negvas'],
      sentences: [
        { fr: 'Je ne travaille pas le dimanche.', en: "I don't work on Sunday.", uses: ['u17.negtrav'], distract: ['pas travaille', 'ne pas'] },
        { fr: "Nous n'avons pas de balcon.", en: "We don't have a balcony.", uses: ['u17.negjardin'], distract: ['un', 'du'] },
        { fr: 'Je ne voyage jamais seul.', en: 'I never travel alone.', uses: ['u17.negjam'], distract: ['toujours', 'pas jamais'] },
        { fr: 'Ils ne sont pas à la maison.', en: "They aren't at home.", uses: ['u17.negici'], distract: ['ont', 'sont pas'] }
      ],
      gaps: [
        { fr: 'Je ___ travaille pas le dimanche.', ans: 'ne', opts: ['pas', 'ne pas'], en: "I don't work on Sunday.", uses: ['u17.negtrav'], tags: ['neg-ne-pas'] },
        { fr: "Nous n'avons pas ___ balcon.", ans: 'de', opts: ['un', 'du'], en: "We don't have a balcony.", uses: ['u17.negjardin'], tags: ['neg-pas-de'] },
        { fr: 'Je ne prends pas ___ café le soir.', ans: 'de', opts: ['du', 'le'], en: "I don't have coffee in the evening.", uses: ['u17.negcafe'], tags: ['neg-pas-de'] },
        { fr: "Elle n'aime pas le ___.", ans: 'froid', opts: ['chaud', 'beau'], en: "She doesn't like the cold.", uses: ['u17.negfroid'], tags: ['meteo'] },
        { fr: "Tu n'as pas de ___ ?", ans: 'frère', opts: ['sœur', 'mère'], en: "You don't have a brother?", uses: ['u17.negfrere'] }
      ],
      chooses: [
        { en: "I don't work on Sunday.", ans: 'Je ne travaille pas le dimanche.', opts: ['Je travaille pas le dimanche.', 'Je ne pas travaille le dimanche.'], uses: ['u17.negtrav'], tags: ['neg-ne-pas'] },
        { en: "Aren't you going to go out this evening?", ans: 'Tu ne vas pas sortir ce soir ?', opts: ['Tu vas pas sortir ce soir ?', 'Tu ne vas sortir pas ce soir ?'], uses: ['u17.negvas'], tags: ['futur-proche'] }
      ],
      speak: ['Je ne travaille pas le dimanche.', "Nous n'avons pas de balcon."]
    },
    { id: 'u17.d1', kind: 'drill', title: 'Sprint : verbes', domain: 'revverbes' },
    {
      id: 'u17.l3', kind: 'lesson', title: 'Questions', topic: 'où, qui, quand, comment, pourquoi, combien',
      items: ['u17.ougare', 'u17.quest', 'u17.pourq', 'u17.parce', 'u17.quandpars', 'u17.commentapp', 'u17.kiloq', 'u17.quivient'],
      sentences: [
        { fr: 'Où est la gare ?', en: 'Where is the station?', uses: ['u17.ougare'], distract: ['qui', 'quand'] },
        { fr: "Qu'est-ce que vous faites ?", en: 'What are you doing? (polite)', uses: ['u17.quest'], distract: ['où', 'qui'] },
        { fr: 'Parce que je travaille.', en: 'Because I work.', uses: ['u17.parce'], distract: ['pourquoi', 'quand'] },
        { fr: 'Tu pars quand ?', en: 'When are you leaving?', uses: ['u17.quandpars'], distract: ['où', 'qui'] }
      ],
      gaps: [
        { fr: '___ est la gare ?', ans: 'Où', opts: ['Qui', 'Quand'], en: 'Where is the station?', uses: ['u17.ougare'], tags: ['question-words'] },
        { fr: '___ tu restes ?', ans: 'Pourquoi', opts: ['Où', 'Qui'], en: 'Why are you staying?', uses: ['u17.pourq'], tags: ['question-words'] },
        { fr: '___ que je travaille.', ans: 'Parce', opts: ['Pourquoi', 'Quand'], en: 'Because I work.', uses: ['u17.parce'] },
        { fr: '___ vient avec toi ?', ans: 'Qui', opts: ['Où', 'Quand'], en: 'Who is coming with you?', uses: ['u17.quivient'], tags: ['question-words'] },
        { fr: "C'est ___ le kilo ?", ans: 'combien', opts: ['comment', 'quand'], en: 'How much is it per kilo?', uses: ['u17.kiloq'], tags: ['num-phone-price'] }
      ],
      chooses: [
        { en: "What's your name? (to a friend)", ans: "Comment tu t'appelles ?", opts: ["Comment vous t'appelles ?", "Comment tu appelez-vous ?"], uses: ['u17.commentapp'], tags: ['tu-vous'] },
        { en: 'What are you doing? (polite)', ans: "Qu'est-ce que vous faites ?", opts: ["Qu'est-ce que vous fait ?", 'Que vous faites ?'], uses: ['u17.quest'], tags: ['question-forms'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Pourquoi tu restes ?' }], ans: 'Parce que je travaille.', opts: ['Parce que où la gare.', 'Pourquoi je travaille.'], uses: ['u17.parce', 'u17.pourq'] },
        { ctx: [{ s: 'Marc', fr: 'Tu pars quand ?' }], ans: 'Demain matin.', opts: ['À la gare.', 'Parce que le bus.'], uses: ['u17.quandpars'] }
      ],
      speak: ['Où est la gare ?', 'Parce que je travaille.']
    },
    {
      id: 'u17.l4', kind: 'lesson', title: 'Articles', topic: 'le, du, au, pas de',
      items: ['u17.lebus', 'u17.alagare2', 'u17.autrav2', 'u17.dupain2', 'u17.pasde2', 'u17.desnuages', 'u17.auxmag2', 'u17.unefraise'],
      sentences: [
        { fr: 'Je prends le bus à huit heures.', en: 'I take the bus at eight.', uses: ['u17.lebus'], distract: ['la', 'du'] },
        { fr: 'Elle va au travail en métro.', en: 'She goes to work by metro.', uses: ['u17.autrav2'], distract: ['à le', 'à la'] },
        { fr: 'Je voudrais du pain et de l’eau.', en: "I'd like some bread and some water.", uses: ['u17.dupain2'], distract: ['de le', 'le'] },
        { fr: "Il n'y a pas de lait.", en: 'There is no milk.', uses: ['u17.pasde2'], distract: ['du', 'un'] }
      ],
      gaps: [
        { fr: 'On se retrouve ___ gare.', ans: 'à la', opts: ['au', 'à le'], en: 'We meet at the station.', uses: ['u17.alagare2'], tags: ['contraction-a'] },
        { fr: 'Elle va ___ travail en métro.', ans: 'au', opts: ['à le', 'à la'], en: 'She goes to work by metro.', uses: ['u17.autrav2'], tags: ['contraction-a'] },
        { fr: 'Nous allons ___ magasins cet après-midi.', ans: 'aux', opts: ['à les', 'au'], en: 'We are going to the shops this afternoon.', uses: ['u17.auxmag2'], tags: ['contraction-a'] },
        { fr: "Il n'y a pas ___ lait.", ans: 'de', opts: ['du', 'le'], en: 'There is no milk.', uses: ['u17.pasde2'], tags: ['neg-pas-de'] },
        { fr: "Aujourd'hui, il y a ___ nuages.", ans: 'des', opts: ['du', 'de la'], en: 'Today there are clouds.', uses: ['u17.desnuages'], tags: ['partitive'] }
      ],
      chooses: [
        { en: "I'd like some bread and some water.", ans: 'Je voudrais du pain et de l’eau.', opts: ['Je voudrais de le pain et du eau.', 'Je voudrais le pain et de la eau.'], uses: ['u17.dupain2'], tags: ['partitive'] },
        { en: 'I have a strawberry and a coffee.', ans: 'Je prends une fraise et un café.', opts: ['Je prends un fraise et une café.', 'Je prends de la fraise et du café un.'], uses: ['u17.unefraise'], tags: ['gender-agreement'] }
      ],
      speak: ['Je prends le bus à huit heures.', "Il n'y a pas de lait."]
    },
    {
      id: 'u17.l5', kind: 'lesson', title: 'Accords', topic: 'Possessives, colours, comparisons',
      items: ['u17.voiturebleue', 'u17.chatnoir', 'u17.salongrand', 'u17.mere2', 'u17.livres', 'u17.mieuxmoi', 'u17.lampeor', 'u17.sachez'],
      sentences: [
        { fr: 'Ma voiture est bleue.', en: 'My car is blue.', uses: ['u17.voiturebleue'], distract: ['bleu', 'bleus'] },
        { fr: 'Leur chat est noir.', en: 'Their cat is black.', uses: ['u17.chatnoir'], distract: ['noire', 'sa'] },
        { fr: 'Sa mère est médecin.', en: 'His mother is a doctor.', uses: ['u17.mere2'], distract: ['son', 'ses'] },
        { fr: 'Il parle mieux que moi.', en: 'He speaks better than I do.', uses: ['u17.mieuxmoi'], distract: ['meilleur', 'plus'] }
      ],
      gaps: [
        { fr: '___ voiture est bleue.', ans: 'Ma', opts: ['Mon', 'Mes'], en: 'My car is blue.', uses: ['u17.voiturebleue'], tags: ['poss-gender'] },
        { fr: 'Leur chat est ___.', ans: 'noir', opts: ['noire', 'noirs'], en: 'Their cat is black.', uses: ['u17.chatnoir'], tags: ['adj-colour-agreement'] },
        { fr: 'Notre salon est ___.', ans: 'grand', opts: ['grande', 'grands'], en: 'Our living room is big.', uses: ['u17.salongrand'], tags: ['gender-agreement'] },
        { fr: 'Elle a une chaise ___.', ans: 'blanche', opts: ['blanc', 'blanches'], en: 'She has a white chair.', uses: ['u17.sachez'], tags: ['adj-colour-agreement'] },
        { fr: 'Mes livres sont ___ la table.', ans: 'sur', opts: ['dans', 'sous'], en: 'My books are on the table.', uses: ['u17.livres'], tags: ['prep-place'] }
      ],
      chooses: [
        { en: 'His mother is a doctor.', ans: 'Sa mère est médecin.', opts: ['Son mère est médecin.', 'Sa mère est un médecin.'], uses: ['u17.mere2'], tags: ['poss-son-sa', 'job-no-article'] },
        { en: 'An orange lamp is on the desk.', ans: 'Une lampe orange est sur le bureau.', opts: ['Une lampe oranges est sur le bureau.', 'Un lampe orange est sur le bureau.'], uses: ['u17.lampeor'], tags: ['adj-colour-agreement'] }
      ],
      speak: ['Ma voiture est bleue.', 'Il parle mieux que moi.']
    },
    {
      id: 'u17.l6', kind: 'lesson', title: 'Lieux', topic: 'Place, transport and time',
      items: ['u17.souslivre', 'u17.metrodem', 'u17.piedgare', 'u17.hiverfroid', 'u17.banqueface', 'u17.chatsur2', 'u17.semaine2', 'u17.printemps2'],
      sentences: [
        { fr: 'Le livre est dans le sac noir.', en: 'The book is in the black bag.', uses: ['u17.souslivre'], distract: ['sur', 'sous'] },
        { fr: 'Demain, je vais au travail en métro.', en: "Tomorrow I'm going to work by metro.", uses: ['u17.metrodem'], distract: ['à', 'au métro'] },
        { fr: 'Ce matin, je vais à la gare à pied.', en: 'This morning I walk to the station.', uses: ['u17.piedgare'], distract: ['en', 'au'] },
        { fr: 'La banque est en face de la poste.', en: 'The bank is opposite the post office.', uses: ['u17.banqueface'], distract: ['dans', 'sous'] }
      ],
      gaps: [
        { fr: 'Le livre est ___ le sac noir.', ans: 'dans', opts: ['sur', 'sous'], en: 'The book is in the black bag.', uses: ['u17.souslivre'], tags: ['prep-place'] },
        { fr: 'Je vais au travail ___ métro.', ans: 'en', opts: ['à', 'au'], en: "I'm going to work by metro.", uses: ['u17.metrodem'], tags: ['prep-transport'] },
        { fr: 'Ce matin, je vais à la gare ___ pied.', ans: 'à', opts: ['en', 'au'], en: 'This morning I walk to the station.', uses: ['u17.piedgare'], tags: ['prep-transport'] },
        { fr: '___ hiver, il fait souvent froid.', ans: 'En', opts: ['Au', 'À le'], en: 'In winter, it is often cold.', uses: ['u17.hiverfroid'], tags: ['seasons'] },
        { fr: '___ printemps, il fait doux à Paris.', ans: 'Au', opts: ['En', 'À la'], en: 'In spring, it is mild in Paris.', uses: ['u17.printemps2'], tags: ['seasons'] }
      ],
      speak: ['Ce matin, je vais à la gare à pied.', 'La banque est en face de la poste.']
    },
    {
      id: 'u17.l7', kind: 'lesson', title: 'Politesse', topic: 'tu or vous, and je voudrais',
      items: ['u17.excuse', 'u17.prie', 'u17.tuviens', 'u17.vousvenez', 'u17.voudcafe', 'u17.repetez', 'u17.salutami', 'u17.bonjvous'],
      sentences: [
        { fr: 'Excusez-moi.', en: 'Excuse me.', uses: ['u17.excuse'], distract: ['Excuse', 'Salut'] },
        { fr: "Je t'en prie.", en: "You're welcome.", uses: ['u17.prie'], distract: ['vous', 'te'] },
        { fr: 'Tu viens avec nous ?', en: 'Are you coming with us?', uses: ['u17.tuviens'], distract: ['venez', 'viens-vous'] },
        { fr: 'Je voudrais un café, s’il vous plaît.', en: "I'd like a coffee, please.", uses: ['u17.voudcafe'], distract: ['veux', 'tu'] }
      ],
      gaps: [
        { fr: '___-moi.', ans: 'Excusez', opts: ['Excuse', 'Salut'], en: 'Excuse me. (polite)', uses: ['u17.excuse'], tags: ['tu-vous'] },
        { fr: "Je ___ en prie.", ans: "t'", opts: ['vous', 'te'], en: "You're welcome. (to a friend)", uses: ['u17.prie'], tags: ['tu-vous'] },
        { fr: '___ venez avec nous ?', ans: 'Vous', opts: ['Tu', 'On'], en: 'Are you coming with us? (polite)', uses: ['u17.vousvenez'], tags: ['tu-vous'] },
        { fr: '___ , tu vas bien ?', ans: 'Salut', opts: ['Bonjour madame', 'Excusez'], en: 'Hi, are you well?', uses: ['u17.salutami'], tags: ['tu-vous'] }
      ],
      chooses: [
        { en: 'Hello, are you well? (polite)', ans: 'Bonjour, vous allez bien ?', opts: ['Salut, vous allez bien ?', 'Bonjour, tu allez bien ?'], uses: ['u17.bonjvous'], tags: ['tu-vous'] },
        { en: 'Can you repeat that, please?', ans: 'Vous pouvez répéter, s’il vous plaît ?', opts: ['Tu pouvez répéter, s’il vous plaît ?', 'Vous peux répéter, s’il te plaît ?'], uses: ['u17.repetez'], tags: ['tu-vous'] }
      ],
      sorts: [{
        q: 'Ami ou politesse ?', buckets: ['ami', 'politesse'], tags: ['tu-vous'],
        cards: [{ t: 'Salut, tu vas bien ?', b: 0 }, { t: 'Tu viens avec nous ?', b: 0 }, { t: "Je t'en prie.", b: 0 }, { t: 'Bonjour, vous allez bien ?', b: 1 }, { t: 'Excusez-moi.', b: 1 }, { t: 'Je voudrais un café.', b: 1 }],
        uses: ['u17.salutami', 'u17.tuviens', 'u17.bonjvous', 'u17.excuse', 'u17.prie', 'u17.voudcafe']
      }],
      speak: ['Excusez-moi.', 'Je voudrais un café, s’il vous plaît.']
    },
    {
      id: 'u17.l8', kind: 'lesson', title: 'Bien écrit', topic: 'Pick the sentence with the right form',
      items: ['u17.mangeons', 'u17.achete', 'u17.appelle2', 'u17.faitbeau2', 'u17.apied2', 'u17.bleue2', 'u17.monpere2', 'u17.nevais2'],
      sentences: [
        { fr: 'Nous mangeons à la maison.', en: 'We eat at home.', uses: ['u17.mangeons'], distract: ['mangons', 'mangez'] },
        { fr: "J'achète du pain.", en: 'I buy some bread.', uses: ['u17.achete'], distract: ['achete', 'achette'] },
        { fr: "Je m'appelle Léa.", en: 'My name is Léa.', uses: ['u17.appelle2'], distract: ['apelle', 'appellé'] },
        { fr: 'Demain, il va faire beau.', en: "Tomorrow it's going to be nice weather.", uses: ['u17.faitbeau2'], distract: ['est', 'y a'] }
      ],
      chooses: [
        { en: 'We eat at home.', ans: 'Nous mangeons à la maison.', opts: ['Nous mangons à la maison.', 'Nous mangez à la maison.'], uses: ['u17.mangeons'], tags: ['er-spelling'] },
        { en: 'I buy some bread.', ans: "J'achète du pain.", opts: ["J'achete du pain.", "J'achète de le pain."], uses: ['u17.achete'], tags: ['er-spelling', 'partitive'] },
        { en: 'My name is Léa.', ans: "Je m'appelle Léa.", opts: ["Je m'apelle Léa.", "Je m'appellé Léa."], uses: ['u17.appelle2'], tags: ['er-spelling'] },
        { en: "Tomorrow it's going to be nice weather.", ans: 'Demain, il va faire beau.', opts: ['Demain, il est beau.', 'Demain, il fait du beau.'], uses: ['u17.faitbeau2'], tags: ['meteo'] },
        { en: 'I walk to work.', ans: 'Je vais au travail à pied.', opts: ['Je vais au travail en pied.', 'Je vais à le travail à pied.'], uses: ['u17.apied2'], tags: ['prep-transport'] },
        { en: 'A blue car is in front of the house.', ans: 'Une voiture bleue est devant la maison.', opts: ['Une voiture bleu est devant la maison.', 'Une voiture bleues est devant la maison.'], uses: ['u17.bleue2'], tags: ['adj-colour-agreement'] },
        { en: 'My father lives in Lyon.', ans: 'Mon père habite à Lyon.', opts: ['Ma père habite à Lyon.', 'Mes père habite à Lyon.'], uses: ['u17.monpere2'], tags: ['poss-gender'] },
        { en: "We're not going to stay on our own.", ans: "Nous n'allons pas rester seuls.", opts: ["Nous allons pas rester seuls.", "Nous n'allons rester pas seuls."], uses: ['u17.nevais2'], tags: ['neg-ne-pas'] }
      ],
      speak: ['Nous mangeons à la maison.', "J'achète du pain."]
    },
    {
      id: 'u17.l9', kind: 'story', title: 'Message', topic: 'Story: a short message to a friend (guide §20)',
      items: ['u17.salutmsg', 'u17.cavabien', 'u17.onva', 'u17.ademain2'],
      sentences: [
        { fr: 'Salut Sara !', en: 'Hi Sara!', uses: ['u17.salutmsg'], distract: ['Bonjour', 'Excusez'] },
        { fr: 'Tu vas bien ?', en: 'Are you well?', uses: ['u17.cavabien'], distract: ['vous', 'allez'] },
        { fr: 'Demain, on va au musée ?', en: 'Tomorrow, shall we go to the museum?', uses: ['u17.onva'], distract: ['à le', 'à la'] },
        { fr: 'À demain, alors !', en: 'See you tomorrow, then!', uses: ['u17.ademain2'], distract: ['hier', 'soir'] }
      ],
      gaps: [
        { fr: '___ Sara !', ans: 'Salut', opts: ['Bonjour madame', 'Excusez'], en: 'Hi Sara!', uses: ['u17.salutmsg'], tags: ['tu-vous'] },
        { fr: 'Tu vas ___ ?', ans: 'bien', opts: ['beau', 'cher'], en: 'Are you well?', uses: ['u17.cavabien'] },
        { fr: 'Demain, on va ___ musée ?', ans: 'au', opts: ['à le', 'à la'], en: 'Tomorrow, shall we go to the museum?', uses: ['u17.onva'], tags: ['contraction-a'] }
      ],
      replies: [
        { ctx: [{ s: 'Sara', fr: 'Salut ! Tu vas bien ?' }], ans: 'Oui, très bien. Et toi ?', opts: ['Oui, je ne vais pas.', 'Bonjour, vous allez bien ?'], uses: ['u17.cavabien'] },
        { ctx: [{ s: 'Sara', fr: 'Oui, demain, au musée.' }], ans: 'À demain, alors !', opts: ['À hier, alors !', 'Excusez-moi, madame.'], uses: ['u17.ademain2', 'u17.onva'] }
      ],
      story: {
        title: 'Un message',
        lines: [
          { s: 'Ali', fr: 'Salut Sara ! Tu vas bien ?', en: 'Hi Sara! Are you well?' },
          { s: 'Sara', fr: 'Oui, très bien. Et toi ?', en: 'Yes, very well. And you?' },
          { s: 'Ali', fr: 'Ça va. Demain, on va au musée ?', en: "I'm fine. Tomorrow, shall we go to the museum?" },
          { s: 'Sara', fr: 'Oui. Il fait beau demain.', en: "Yes. The weather will be nice tomorrow." },
          { s: 'Ali', fr: 'Super. Je prends le métro.', en: 'Great. I take the metro.' },
          { s: 'Sara', fr: 'À demain, alors !', en: 'See you tomorrow, then!' }
        ],
        qs: [
          { q: 'Sara va bien ?', ans: 'Oui.', opts: ['Non.', 'Elle est malade.'], lines: [1] },
          { q: 'Où vont-ils demain ?', ans: 'Au musée.', opts: ['À la gare.', 'Au travail.'], lines: [2] },
          { q: 'Comment Ali va au musée ?', ans: 'En métro.', opts: ['À pied.', 'En avion.'], lines: [4] }
        ]
      },
      speak: ['Salut Sara !', 'À demain, alors !']
    },
    { id: 'u17.d2', kind: 'drill', title: 'Sprint : politesse', domain: 'politesse' },
    { id: 'u17.cp', kind: 'checkpoint', title: 'Boss A1' },
    { id: 'u17.exam', kind: 'checkpoint', bandExam: 'A1', title: 'Examen A1' }
  ]
};

export const unitsA1 = [unit10, unit11, unit12, unit13, unit14, unit15, unit16, unit17];

export const drillsA1 = [
  { id: 'aqui', title: 'C’est à qui', kind: 'items', items: ['u10.aqui', 'u10.acmoi', 'u10.actoi', 'u10.aclui', 'u10.acelle', 'u10.acnous', 'u10.acvous', 'u10.aceux', 'u10.voila', 'u10.aphoto'], unlockAt: 'u10.l2' },
  { id: 'famille', title: 'La famille', kind: 'items', items: ['u10.pere', 'u10.mere', 'u10.frere', 'u10.soeur', 'u10.fils', 'u10.fille', 'u10.parents', 'u10.mari', 'u10.femme', 'u10.enfant', 'u10.mon', 'u10.ma', 'u10.mes', 'u10.son', 'u10.sa'], unlockAt: 'u10.l5' },
  { id: 'allerproch', title: 'Aller + infinitif', kind: 'conj', verbs: ['aller'], unlockAt: 'u11.l1' },
  { id: 'projets', title: 'Projets', kind: 'items', items: ['u11.vaisvoy', 'u11.vaisvis', 'u11.vaisrest', 'u11.nevais', 'u11.cesoir', 'u11.demain', 'u11.weekend', 'u11.bientot', 'u11.samedi', 'u11.simple'], unlockAt: 'u11.l5' },
  { id: 'metafait', title: 'Il fait', kind: 'choose', unlockAt: 'u12.l2', chooses: [
    { en: "It's nice weather.", ans: 'Il fait beau.', opts: ['Il est beau.', 'Il y a beau.'] },
    { en: "It's cold.", ans: 'Il fait froid.', opts: ['Il est froid.', 'Il y a froid.'] },
    { en: "It's sunny.", ans: 'Il y a du soleil.', opts: ['Il fait du soleil.', 'Il est du soleil.'] },
    { en: "It's windy.", ans: 'Il y a du vent.', opts: ['Il fait du vent.', 'Il est du vent.'] },
    { en: "It's raining.", ans: 'Il pleut.', opts: ['Il fait pleut.', 'Il est pluie.'] },
    { en: "It's snowing.", ans: 'Il neige.', opts: ['Il fait neige.', 'Il est neige.'] }
  ] },
  { id: 'meteomots', title: 'Météo', kind: 'items', items: ['u12.beau', 'u12.froid', 'u12.chaud', 'u12.ysoleil', 'u12.yvent', 'u12.pleut', 'u12.neige', 'u12.aimehiver', 'u12.parapluie', 'u12.pluie'], unlockAt: 'u12.l4' },
  { id: 'pieces', title: 'Les pièces', kind: 'items', items: ['u13.cuisine', 'u13.salon', 'u13.chambre', 'u13.sdb', 'u13.jardin', 'u13.balcon', 'u13.table', 'u13.lit', 'u13.canape', 'u13.fenetre'], unlockAt: 'u13.l2' },
  { id: 'couleurs', title: 'Couleurs', kind: 'items', matchSide: 'fem', items: ['u13.bleu', 'u13.vert', 'u13.noir', 'u13.blanc', 'u13.gris', 'u13.rouge', 'u13.jaune', 'u13.marron', 'u13.orange', 'u13.rose'], unlockAt: 'u13.l5' },
  { id: 'entransport', title: 'En ou à', kind: 'gaps', unlockAt: 'u14.l2', gaps: [
    { fr: 'Je vais au travail ___ bus.', ans: 'en', opts: ['à', 'au'], en: 'I go to work by bus.' },
    { fr: 'Je vais à la gare ___ pied.', ans: 'à', opts: ['en', 'au'], en: 'I walk to the station.' },
    { fr: 'Elle va à Lyon ___ train.', ans: 'en', opts: ['à', 'au'], en: 'She goes to Lyon by train.' },
    { fr: 'Nous allons au parc ___ vélo.', ans: 'à', opts: ['en', 'au'], en: 'We go to the park by bicycle.' }
  ] },
  { id: 'gare', title: 'À la gare', kind: 'items', items: ['u14.gare', 'u14.train', 'u14.quai', 'u14.voudrais', 'u14.allersimple', 'u14.toutdroit', 'u14.agauche', 'u14.adroite', 'u14.cestdroit', 'u14.alagare'], unlockAt: 'u14.l6' },
  { id: 'plusque', title: 'Plus, moins, aussi', kind: 'choose', unlockAt: 'u15.l1', chooses: [
    { en: 'Paris is smaller than Tehran.', ans: 'Paris est moins grande que Téhéran.', opts: ['Paris est moin grande que Téhéran.', 'Paris est moins grand que Téhéran.'] },
    { en: 'The city of Tehran is bigger than Paris.', ans: 'La ville de Téhéran est plus grande que Paris.', opts: ['La ville de Téhéran est plus grand que Paris.', 'La ville de Téhéran est moin grande que Paris.'] },
    { en: 'Lyon is as big as Marseille.', ans: 'Lyon est aussi grande que Marseille.', opts: ['Lyon est aussi grand que Marseille.', 'Lyon est plus grande que Marseille, aussi.'] },
    { en: 'This bag is more expensive.', ans: 'Ce sac est plus cher.', opts: ['Ce sac est plus chère.', 'Ce sac est moin cher.'] }
  ] },
  { id: 'moinsde', title: 'Plus de, moins de', kind: 'items', items: ['u15.plus', 'u15.moins', 'u15.aussi', 'u15.meilleur', 'u15.mieux', 'u15.pire', 'u15.plusde', 'u15.moinsde', 'u15.pluslivres', 'u15.moinspain'], unlockAt: 'u15.l5' },
  { id: 'fruits', title: 'Fruits et légumes', kind: 'items', items: ['u16.pomme', 'u16.banane', 'u16.fraise', 'u16.tomate', 'u16.carotte', 'u16.salade', 'u16.fromage', 'u16.lait', 'u15.pain', 'u16.eau'], unlockAt: 'u16.l3' },
  { id: 'partitif', title: 'du, de la, des', kind: 'gaps', unlockAt: 'u16.l4', gaps: [
    { fr: 'Je voudrais ___ pain.', ans: 'du', opts: ['de la', 'de le'], en: "I'd like some bread." },
    { fr: 'Je voudrais ___ salade.', ans: 'de la', opts: ['du', 'de le'], en: "I'd like some lettuce." },
    { fr: 'Je voudrais ___ eau.', ans: "de l'", opts: ['du', 'de la'], en: "I'd like some water." },
    { fr: 'Je ne veux pas ___ café.', ans: 'de', opts: ['du', 'de la'], en: "I don't want any coffee." }
  ] },
  { id: 'revverbes', title: 'Verbes A1', kind: 'conj', verbs: ['être', 'avoir', 'aller', 'faire', 'prendre', 'mettre'], unlockAt: 'u17.l1' },
  { id: 'politesse', title: 'Tu ou vous', kind: 'items', items: ['u17.excuse', 'u17.prie', 'u17.tuviens', 'u17.vousvenez', 'u17.voudcafe', 'u17.salutami', 'u17.bonjvous', 'u17.repetez'], unlockAt: 'u17.l7' }
];
