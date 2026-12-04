import { card, fill, line, mc, order, vocab, write } from './format.mjs';

const v = vocab;

/** Units 8–14: time through weather (October–early November). */
export const partC = [
  {
    slug: 'classe-08-heure',
    title: "L'heure et les moments",
    emoji: '🕐',
    order: 58,
    duration: '25 min',
    description: '4–11 oct. : quelle heure est-il, et quart, et demie, moins le quart, moins dix. Point difficile : moins.',
    tags: ['A1', 'classe', 'heure', 'moins', 'octobre'],
    overview: `**4–11 octobre.** Demander et dire l’heure. Situer un cours, un film, un train.

🕐 Il est sept heures · 🕒 et quart · 🕡 et demie · 🕖 moins le quart · 🕛 midi · 🌑 minuit

**Point difficile :** *moins le quart*, *moins dix*. Après *heure*, on écrit **demie** (pas « demi »).`,
    grammar: `## Demander

- *Quelle heure est-il ?* · *Il est quelle heure ?*
- *À quelle heure est le cours ?* → *Le cours est à 7 h.*
- *Le cours commence à 10 h* → *À quelle heure commence le cours ?*

## Dire l’heure

- *Il est une heure* / *deux heures* / *sept heures*
- 4:10 *quatre heures dix* · 5:05 *cinq heures cinq* · 10:20 *dix heures vingt*
- **et quart** = :15 (*huit heures et quart*)
- **et demie** = :30 (*sept heures et demie* ou *sept heures trente*)
- **moins le quart** = :45 (*huit heures moins le quart* = 7:45)
- **moins dix** = 10 minutes avant (*huit heures moins dix* = 7:50)
- *midi* (12:00) · *minuit* (00:00)

Devoir : 12:45 *douze heures quarante-cinq* · 16:20 *seize heures vingt* · 21:50 *vingt et une heures cinquante*.

## à + heure

*Le cours commence à 9 h. Le film commence à 20 h 30. Je dîne à 21 h. Le train arrive à 14 h 15. Le restaurant ouvre à midi.*

## Moments

le matin / au matin · à midi · l'après-midi · le soir · la nuit · demain · hier · aujourd'hui.`,
    notes: `**Point difficile — moins.** On recule depuis l’heure suivante : 7:45 = *huit heures moins le quart*. 7:50 = *huit heures moins dix*.

**Diapositive.** Une slide écrit « demi ». Le féminin après *heure* est **demie** (*et demie*), comme dans le cahier.`,
    vocabulary: [
      v('Quelle heure est-il ?', 'What time is it?', 'expression', '🕐'),
      v('Il est sept heures.', 'It is seven o’clock.', 'expression', ''),
      v('et quart', 'quarter past', 'expression', ':15'),
      v('et demie', 'half past', 'expression', ':30'),
      v('moins le quart', 'quarter to', 'expression', ':45'),
      v('moins dix', 'ten to', 'expression', ':50'),
      v('midi', 'noon', 'noun', '12:00'),
      v('minuit', 'midnight', 'noun', '00:00'),
      v('le matin', 'the morning', 'noun', '🌅'),
      v('l’après-midi', 'the afternoon', 'noun', ''),
      v('le soir', 'the evening', 'noun', '🌆'),
      v('la nuit', 'the night', 'noun', '🌙'),
      v('aujourd’hui', 'today', 'adverb', ''),
      v('en retard', 'late', 'expression', 'dialogue')
    ],
    flashcards: [
      card('08:15', 'huit heures et quart', 'et quart'),
      card('07:30', 'sept heures et demie', 'demie'),
      card('07:45', 'huit heures moins le quart', 'moins'),
      card('07:50', 'huit heures moins dix', 'moins dix'),
      card('12:00', 'midi', ''),
      card('00:00', 'minuit', ''),
      card('à 9 h', 'à + heure', 'commence à')
    ],
    transcript: [
      line('Ali : Pardon, madame, quelle heure est-il ?', 'Excuse me, madam, what time is it?', ''),
      line('Dame : Il est sept heures moins le quart.', 'It is a quarter to seven.', '6:45'),
      line('Ali : Merci ! Mon cours commence à sept heures.', 'Thanks! My class starts at seven.', 'à'),
      line('Dame : Ah, vous êtes presque en retard !', 'Ah, you are almost late!', 'presque'),
      line('Ali : Oui ! Et le bus arrive à quelle heure ?', 'Yes! And what time does the bus arrive?', ''),
      line('Dame : Le bus arrive à sept heures moins dix.', 'The bus arrives at ten to seven.', '6:50'),
      line('Ali : Parfait. Merci beaucoup, madame !', 'Perfect. Thank you very much, madam!', ''),
      line('Dame : Je vous en prie. Bon cours !', 'You’re welcome. Have a good class!', 'je vous en prie')
    ],
    exam: [
      mc('7:00', ['Il est six heures.', 'Il est sept heures.', 'Il est huit heures.', 'Il est midi.'], 'B', ''),
      mc('8:15', ['huit heures et demie', 'huit heures et quart', 'neuf heures moins le quart', 'huit heures vingt'], 'B', 'et quart'),
      mc('7:45', ['sept heures et quart', 'sept heures et demie', 'huit heures moins le quart', 'sept heures moins dix'], 'C', 'moins le quart'),
      mc('Dans le dialogue, le bus arrive à', ['7:00', '6:45', '6:50', '7:15'], 'C', 'moins dix'),
      fill('10:30 → Il est dix heures et ___.', 'demie', 'pas demi'),
      fill('Le cours commence ___ 9 h.', 'à|a', 'à + heure'),
      fill('12:00 → Il est ___.', 'midi', ''),
      fill('5:05 → Il est cinq heures ___.', 'cinq', 'heures + minutes'),
      order('Remettez dans l’ordre.', 'Quelle heure est-il ?', ''),
      order('Remettez dans l’ordre.', 'À quelle heure commence le cours ?', 'transformer'),
      write('Écrivez 21:50 en lettres (devoir).', 'Il est vingt et une heures cinquante.', '24 h')
    ]
  },
  {
    slug: 'classe-09-calendrier',
    title: 'Saisons, mois, jours, dates',
    emoji: '📅',
    order: 59,
    duration: '30 min',
    description: '8 oct. : au printemps / en été, les mois, les jours, le premier, Norouz. Point difficile : au / en.',
    tags: ['A1', 'classe', 'dates', 'saisons', 'au', 'octobre'],
    overview: `**8 octobre.** Le calendrier : saisons, 12 mois, 7 jours, dates.

🌸 printemps · ☀️ été · 🍂 automne · ❄️ hiver

**au** printemps, **en** été, **en** automne, **en** hiver. Le 1er = **le premier**.`,
    grammar: `## Saisons

- **printemps** (mars–mai) : il fait plus doux, les fleurs poussent, les jours rallongent
- **été** (juin–août) : il fait chaud, souvent du soleil, vacances
- **automne** (sept.–nov.) : il fait plus frais, les feuilles tombent, les jours raccourcissent
- **hiver** (déc.–fév.) : il fait froid, il peut neiger, jours plus courts

Prépositions : **au** printemps · **en** été / automne / hiver.

## Mois et jours

janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre — masculins, **sans majuscule**.

lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.

*le jour, la semaine, le mois, l'année, la date, la saison.*

## Dates

- *le premier* janvier (pas « le un »)
- puis le nombre : *le quatorze février*, *le vingt-cinq décembre*, *le vingt et un mars*
- La slide liste aussi des ordinaux (*deuxième, troisième…*). Le cahier écrit les dates avec les nombres (*le quatorze*). On pratique la forme du cahier, et **le premier** pour le 1er.

## Questions

*Quelle est la date aujourd'hui ?* · *Quel jour sommes-nous ?* · *Quel est le mois ?* · *Quelle est la saison ?* · *Quand est ton anniversaire ?* · *En quelle saison… ?* · *Noël est le 25 décembre.* · *Il y a 12 mois. Il y a 4 saisons.* · *Quand commence le printemps ? Il commence en mars.*`,
    notes: `**Point difficile — au / en.** Seulement le printemps prend **au**. Les trois autres saisons prennent **en**.

**À vérifier.** Pour les dates autres que *le premier*, la slide montre des ordinaux et le cahier des cardinaux. Les réponses ici suivent le cahier (*le quatorze février*) et le guide (*le vingt et un mars*, Norouz).`,
    vocabulary: [
      v('le printemps', 'spring', 'noun', '🌸 au'),
      v("l'été", 'summer', 'noun', '☀️ en'),
      v("l'automne", 'autumn', 'noun', '🍂 en'),
      v("l'hiver", 'winter', 'noun', '❄️ en'),
      v('janvier', 'January', 'noun', 'pas de majuscule'),
      v('août', 'August', 'noun', ''),
      v('décembre', 'December', 'noun', ''),
      v('lundi', 'Monday', 'noun', ''),
      v('dimanche', 'Sunday', 'noun', ''),
      v('aujourd’hui', 'today', 'adverb', ''),
      v('hier', 'yesterday', 'adverb', ''),
      v('demain', 'tomorrow', 'adverb', ''),
      v('le premier', 'the first', 'expression', '1er'),
      v("l'anniversaire", 'birthday', 'noun', '🎂'),
      v('Norouz', 'Iranian New Year', 'noun', '21 mars')
    ],
    flashcards: [
      card('au printemps', 'in spring', 'au'),
      card('en été', 'in summer', 'en'),
      card('01/01', 'le premier janvier', 'premier'),
      card('14/02', 'le quatorze février', 'cahier'),
      card('25/12', 'le vingt-cinq décembre', 'Noël'),
      card('21/03', 'le vingt et un mars', 'Norouz'),
      card('12 mois', 'Il y a douze mois.', ''),
      card('après mardi', 'mercredi', '')
    ],
    transcript: [
      line('Léa : Ali, quand est ton anniversaire ?', 'Ali, when is your birthday?', ''),
      line('Ali : Mon anniversaire est le vingt et un mars.', 'My birthday is the twenty-first of March.', '21/03'),
      line('Léa : Le premier jour du printemps !', 'The first day of spring!', 'au printemps'),
      line('Ali : Oui, et c’est aussi Norouz, le Nouvel An iranien.', 'Yes, and it’s also Norouz, the Iranian New Year.', ''),
      line('Léa : Génial ! Moi, mon anniversaire est le quatorze août.', 'Great! Mine is the fourteenth of August.', ''),
      line('Ali : En été ! Quelle est ta saison préférée ?', 'In summer! What’s your favourite season?', 'en été'),
      line('Léa : L’automne, parce que les feuilles tombent. C’est joli.', 'Autumn, because the leaves fall. It’s pretty.', 'parce que'),
      line('Ali : Moi, je préfère le printemps.', 'I prefer spring.', '')
    ],
    exam: [
      mc('On dit…', ['en printemps', 'au printemps', 'à printemps', 'dans printemps'], 'B', 'seul au'),
      mc('On dit…', ['au été', 'en été', 'à été', 'aux été'], 'B', 'en'),
      mc('Les feuilles tombent en…', ['été', 'hiver', 'automne', 'printemps'], 'C', 'guide'),
      mc('L’anniversaire d’Ali est…', ['le 14 août', 'le 21 mars', 'le 25 décembre', 'le 1er janvier'], 'B', 'Norouz'),
      mc('La saison préférée de Léa :', ['le printemps', 'l’été', 'l’automne', 'l’hiver'], 'C', 'feuilles'),
      fill('01/01 → le ___ janvier', 'premier', 'pas un'),
      fill('14/02 → le quatorze ___', 'février|fevrier', ''),
      fill('25/12 → le vingt-cinq ___', 'décembre|decembre', ''),
      fill('Après lundi vient ___.', 'mardi', ''),
      fill('Avant lundi, c’est ___.', 'dimanche', ''),
      fill('Aujourd’hui jeudi → demain c’est ___.', 'vendredi', 'devoir'),
      fill('Aujourd’hui jeudi → hier c’était ___.', 'mercredi', ''),
      fill('Il y a ___ saisons.', '4|quatre', ''),
      order('Remettez dans l’ordre.', 'Mon anniversaire est le vingt et un mars.', ''),
      write('Répondez : En quelle saison est l’anniversaire de Léa ? Pourquoi aime-t-elle l’automne ?', 'En été. Elle aime l’automne parce que les feuilles tombent.', 'dialogue')
    ]
  },
  {
    slug: 'classe-10-rendez-vous',
    title: 'Rendez-vous, téléphone, sorties',
    emoji: '📞',
    order: 60,
    duration: '30 min',
    description: '11–14 oct. : je voudrais, disponible, annuler, Allô, au café. Point difficile : ne… pas.',
    tags: ['A1', 'classe', 'rendez-vous', 'negation', 'octobre'],
    overview: `**11–14 octobre.** Prendre, repousser ou annuler un rendez-vous. Téléphoner. Sortir entre amis.

📞 Je voudrais… · ✅ disponible · ❌ je ne suis pas dispo · 🎬 au cinéma

*rendez-vous **pour** mardi* — pas « de mardi ».`,
    grammar: `## Prendre un rendez-vous

- *Bonjour Madame, je voudrais prendre un rendez-vous, s'il vous plaît.*
- *Je voudrais…* / *J'aimerais…*
- *s'il vous plaît* (vous) · *s'il te plaît* (tu)
- *Oui, c'est possible.* / *Non, désolé, ce n'est pas possible.*
- *Êtes-vous disponible ? — Oui, je suis disponible. / Non, je ne suis pas disponible.*
- *dispo* = familier

## Chez le médecin

*repousser / avancer / annuler mon rendez-vous de 15 h* · *À partir de quelle heure êtes-vous disponible ?* · *Combien de temps dure le rendez-vous ?*

Dialogue M. Leroy : il termine à 18 h, il voudrait **à partir de 18 h 30**.

## Au téléphone

*Allô* · *madame Léon à l'appareil* · *Est-il possible de parler à monsieur Pirard ?* · *Ne quittez pas, je vous le passe* · *Il est absent* · *Est-ce que je peux rappeler plus tard / laisser un message ?* · *C'est noté.*

## Sorties

*On va au café / cinéma / musée / resto ?* · *On fait une balade ?* · *Oui, avec plaisir !* · *À mercredi !* · *vers 20 heures devant « le petit glouton »* · *Désolé, je ne suis pas dispo.*`,
    notes: `**Point difficile — négation.** *Je ne suis pas dispo.* Pas « je ne suis dispo pas ». *pas* est juste après le verbe conjugué.

**pour**, pas de : *rendez-vous pour mardi*.`,
    vocabulary: [
      v('un rendez-vous', 'an appointment', 'noun', '📅'),
      v('Je voudrais…', 'I would like…', 'expression', 'poli'),
      v('disponible', 'available', 'adjective', 'dispo'),
      v('annuler', 'to cancel', 'verb', ''),
      v('repousser', 'to postpone', 'verb', ''),
      v("s'il vous plaît", 'please', 'expression', 'vous'),
      v('Allô', 'Hello (phone)', 'expression', '📞'),
      v("C'est noté.", "It's noted.", 'expression', ''),
      v('avec plaisir', 'with pleasure', 'expression', '✅'),
      v('au cinéma', 'to the cinema', 'expression', '🎬 au'),
      v('une balade', 'a walk', 'noun', '🚶'),
      v('désolé', 'sorry', 'adjective', 'refus')
    ],
    flashcards: [
      card('Je ne suis pas disponible.', 'I’m not available.', 'pas après suis'),
      card('rendez-vous pour mardi', 'appointment for Tuesday', 'pour'),
      card('Ne quittez pas.', 'Hold the line.', 'téléphone'),
      card('Oui, avec plaisir !', 'Yes, I’d love to!', ''),
      card('au musée', 'to the museum', 'à + le = au'),
      card('à partir de 18 h 30', 'from 6:30 p.m.', 'Leroy')
    ],
    transcript: [
      line('Secrétaire : Cabinet du docteur Martin, bonjour !', 'Doctor Martin’s office, hello!', 'cabinet'),
      line('Ali : Bonjour, madame. Je voudrais prendre un rendez-vous, s’il vous plaît.', 'Hello. I would like to make an appointment, please.', ''),
      line('Secrétaire : Oui. Mardi à 10 h, c’est possible ?', 'Yes. Tuesday at 10, is that possible?', ''),
      line('Ali : Non, désolé, je ne suis pas disponible mardi. Je travaille.', 'No, sorry, I’m not free on Tuesday. I work.', 'négation'),
      line('Secrétaire : Mercredi à 18 h 30 ?', 'Wednesday at 6:30 p.m.?', ''),
      line('Ali : Oui, c’est parfait.', 'Yes, that’s perfect.', ''),
      line('Secrétaire : Votre nom, s’il vous plaît ?', 'Your name, please?', ''),
      line('Ali : Ali Nikkhah.', 'Ali Nikkhah.', ''),
      line('Secrétaire : C’est noté. Rendez-vous pour mercredi à 18 h 30. Bonne journée !', 'Noted. Appointment for Wednesday at 6:30. Have a good day!', 'pour')
    ],
    exam: [
      mc('Ali n’est pas libre mardi parce que…', ['il est malade', 'il travaille', 'le cabinet est fermé', 'il est à Paris'], 'B', 'dialogue'),
      mc('Le rendez-vous est…', ['mardi 10 h', 'mercredi 18 h 30', 'lundi 15 h', 'jeudi midi'], 'B', 'docteur Martin'),
      mc('On dit rendez-vous ___ mardi.', ['de', 'pour', 'dans', 'chez'], 'B', 'cahier'),
      mc('La négation correcte :', ['Je ne suis dispo pas.', 'Je ne pas suis dispo.', 'Je ne suis pas dispo.', 'Je suis ne pas dispo.'], 'C', 'pas après suis'),
      fill('Je voudrais prendre ___ rendez-vous.', 'un', ''),
      fill('Non, je ne suis pas ___.', 'disponible|dispo', ''),
      fill('On va ___ cinéma ?', 'au', 'à + le'),
      fill('Oui, avec ___ !', 'plaisir', 'accepter'),
      order('Remettez le dialogue.', 'Bonjour, je voudrais prendre rendez-vous. Est-ce que vous êtes disponible mercredi ? Oui, à 11 heures, c’est possible.', 'exercice 10.5, version courte'),
      write('Refusez poliment : Est-ce que tu es disponible mardi ?', 'Désolé, je ne suis pas dispo.', 'refus')
    ]
  },
  {
    slug: 'classe-11-routine',
    title: 'La routine et les verbes pronominaux',
    emoji: '🌅',
    order: 61,
    duration: '30 min',
    description: '18 oct. – 8 nov. : se lever, se doucher, ne me… pas, faire du / de la sport.',
    tags: ['A1', 'classe', 'pronominaux', 'negation', 'octobre'],
    overview: `**18 octobre – 8 novembre.** La journée, du réveil au coucher.

🌅 se réveiller · 🚿 se doucher · 🦷 se brosser les dents · 🏃 faire du jogging · 🛏️ se coucher

**Négation :** *Je ne me réveille pas à 7 h.* (*ne* … *pas* autour de *me* + verbe).`,
    grammar: `## La journée

- **le matin** : se réveiller, se lever, se doucher, se laver, se brosser les dents, se maquiller, s'habiller, prendre le petit-déjeuner
- **la journée** : aller au travail / à l'université, déjeuner, travailler, faire une pause, rentrer à la maison
- **le soir** : dîner, se déshabiller, se coucher, s'endormir, regarder une série

Phrases du 8 nov. : *Je prends mon petit-déjeuner. Je me réveille. Je vais au travail. Je me douche. Je me couche. Je me brosse les dents. Je rentre à la maison.*

## Pronoms

je **me** · tu **te** · il/elle **se** · nous **nous** · vous **vous** · ils/elles **se**

*se laver* : je me lave, tu te laves, il/elle se lave, nous nous lavons, vous vous lavez, ils/elles se lavent.

*s'habiller* → *je m'habille* (apostrophe).

## Négation

*Je ne me réveille pas à 7 h.* *Elle ne se couche pas à minuit.*

## faire + sport

*faire **du** jogging* · *faire **du** yoga* · *faire **de la** musculation* · *faire **de la** course à pied*`,
    notes: `**Point difficile — négation.** Le pronom reste collé au verbe : *ne me réveille pas*, pas « ne réveille me pas ».

**Point difficile — apostrophe.** *je m'habille* : *me* devient *m'* devant une voyelle. Le cours écrit aussi *s'habiller* et *s'endormir*.

**du / de la** dépend du nom : jogging et yoga sont masculins ; musculation et course sont féminines.`,
    vocabulary: [
      v('se réveiller', 'to wake up', 'verb', '🌅'),
      v('se lever', 'to get up', 'verb', ''),
      v('se doucher', 'to shower', 'verb', '🚿'),
      v('se laver', 'to wash', 'verb', ''),
      v('se brosser les dents', 'to brush one’s teeth', 'verb', '🦷'),
      v("s'habiller", 'to get dressed', 'verb', 'apostrophe'),
      v('prendre le petit-déjeuner', 'to have breakfast', 'expression', '🥐'),
      v('déjeuner', 'to have lunch', 'verb', ''),
      v('dîner', 'to have dinner', 'verb', ''),
      v('se coucher', 'to go to bed', 'verb', '🛏️'),
      v("s'endormir", 'to fall asleep', 'verb', ''),
      v('faire du jogging', 'to go jogging', 'expression', 'du'),
      v('faire de la musculation', 'to do weight training', 'expression', 'de la'),
      v('rentrer à la maison', 'to go back home', 'expression', '🏠')
    ],
    flashcards: [
      card('je + se réveiller', 'je me réveille', 'me'),
      card('tu + se doucher', 'tu te douches', 'te'),
      card('nous + se laver', 'nous nous lavons', 'nous nous'),
      card('je ne me lève pas', 'I don’t get up', 'ne me … pas'),
      card('faire du yoga', 'yoga → du', 'masculin'),
      card('faire de la course à pied', 'course → de la', 'féminin'),
      card('je m’habille', "m' devant voyelle", 'apostrophe')
    ],
    transcript: [
      line('Sara : Ali, à quelle heure tu te réveilles ?', 'Ali, what time do you wake up?', ''),
      line('Ali : Je me réveille à 6 h 30. Je me lève à 7 h.', 'I wake up at 6:30. I get up at 7.', ''),
      line('Sara : Tôt ! Et après ?', 'Early! And then?', 'tôt'),
      line('Ali : Je me douche, je m’habille et je prends le petit-déjeuner.', 'I shower, I get dressed and I have breakfast.', ''),
      line('Sara : Tu fais du sport ?', 'Do you do sport?', ''),
      line('Ali : Oui, le soir, je fais du jogging. Et toi ?', 'Yes, in the evening I go jogging. And you?', 'du'),
      line('Sara : Moi, je fais de la musculation. Je ne me couche pas tard.', 'I do weight training. I don’t go to bed late.', 'de la + négation'),
      line('Ali : Moi non plus. Je me couche à 23 h.', 'Me neither. I go to bed at 11.', 'moi non plus')
    ],
    exam: [
      mc('Le matin, je…', ['me réveille', 'te réveilles', 'se réveille', 'nous réveillons'], 'A', 'je → me'),
      mc('Elle fait…', ['de la jogging', 'du jogging', 'de jogging', 'le jogging'], 'B', 'masculin → du'),
      mc('Ali se lève à…', ['6 h 30', '7 h', '23 h', '10 h'], 'B', 'dialogue'),
      mc('Sara fait…', ['du jogging', 'de la musculation', 'de la course', 'du yoga'], 'B', 'dialogue'),
      fill('Je ___ à 7 heures. (se réveiller)', 'me réveille', ''),
      fill('Tu ___ le matin. (se doucher)', 'te douches', ''),
      fill('Il ___ à 8 heures. (se lever)', 'se lève|se leve', 'è'),
      fill('Nous ___ avant de dormir. (se laver)', 'nous nous lavons|nous lavons', 'nous nous + verbe'),
      fill('Vous vous ___ à quelle heure ? (se coucher)', 'couchez', 'après vous vous'),
      fill('Je ___ pour sortir. (s’habiller)', "m'habille", 'apostrophe'),
      fill('Je ne ___ réveille pas à 6 h. (le pronom)', 'me', 'ne me … pas'),
      order('Négation.', 'Je ne me lave pas à 8 h.', ''),
      write('Dites votre matin avec un verbe pronominal et un sport.', 'Je me douche et je fais du jogging.', 'oral du devoir')
    ]
  }
];
