import { card, fill, line, mc, order, vocab, write } from './format.mjs';

const v = vocab;

/** Units 12–16: family, near future, weather, house, chores. */
export const partD = [
  {
    slug: 'classe-12-famille',
    title: 'Objets, possession, famille',
    emoji: '👨‍👩‍👧',
    order: 62,
    duration: '30 min',
    description: '26–27 oct. : c’est à qui, mon/ma/mes, la famille. Points difficiles : possessifs, être/avoir, négation de.',
    tags: ['A1', 'classe', 'famille', 'possessifs', 'octobre'],
    overview: `**26–27 octobre.** Les objets, « à qui », les possessifs, la famille.

📱 le téléphone · 🖊️ le stylo · 🔑 les clés · 👨‍👩‍👧 les parents · 🐶 le chien

Le possessif s’accorde avec **la chose**, pas avec la personne. *ma père* est faux : **mon père**.`,
    grammar: `## Objets

la montre, le téléphone, le stylo, le cahier, le sac, la valise, les clés, la trousse, le livre, la voiture, le chien.

*C'est quoi ? / Qu'est-ce que c'est ? → C'est un / une…* · *Est-ce que tu as un stylo ?*

## À qui ?

*C'est à qui ?* · *C'est le stylo **de** Parsa* (pas de 's). *Est-ce que c'est ton stylo ? Oui, c'est mon stylo. / Non, ce n'est pas mon stylo.*

## Possessifs

- je → **mon / ma / mes**
- tu → ton / ta / tes
- il/elle → son / sa / ses (his **ou** her)
- nous → notre / nos
- vous → votre / vos
- ils/elles → leur / leurs

*C'est mon livre. C'est ta voiture. C'est son chien. C'est sa trousse. C'est notre maison. C'est votre téléphone. Ce sont leurs amis.*

Le cours corrige surtout le genre : **mon** père (masculin), pas *ma père*.

## Famille

mère, père, parents, frère, sœur, grands-parents, fils, fille, femme / mari, oncle, tante, cousin / cousine, petit frère, fils unique / fille unique.

*Est-ce que tu as un frère ? Oui, j'ai un frère. Non, je n'ai pas **de** frère.*

Statut avec **être** : célibataire, marié(e), divorcé(e). *Qui est-ce ?*

Texte Alice : sœur Elisabeth, tante Louise, oncle Édouard, petit frère Julien, « nos parents », « ses 10 ans ».`,
    notes: `**Point difficile — mon / ma / mes.** On regarde le nom : *mon père* (masculin), *ma mère* (féminin), *mes parents* (pluriel). *son* peut dire his ou her.

**Point difficile — être / avoir.** *Je suis marié.* *J'ai un frère.*

**Point difficile — négation.** Après *ne… pas*, *un/une* devient **de** : *je n'ai pas de frère*. Une slide écrit « je n'ai pas un frère » ; ailleurs le cours écrit *il n'y a pas de*. On retient **pas de**.

Erreurs du devoir : *ma père → mon père* · *sa frère → son frère* · *son mère → sa mère* · *mon parents → mes parents*.`,
    vocabulary: [
      v('le stylo', 'the pen', 'noun', '🖊️ un'),
      v('la trousse', 'the pencil case', 'noun', 'une'),
      v('les clés', 'the keys', 'noun', '🔑'),
      v('le père', 'the father', 'noun', 'mon père'),
      v('la mère', 'the mother', 'noun', 'ma mère'),
      v('les parents', 'the parents', 'noun', 'mes'),
      v('le frère / la sœur', 'brother / sister', 'noun', ''),
      v('l’oncle / la tante', 'uncle / aunt', 'noun', ''),
      v('le cousin / la cousine', 'cousin', 'noun', ''),
      v('célibataire', 'single', 'adjective', 'être'),
      v('marié(e)', 'married', 'adjective', 'être'),
      v('divorcé(e)', 'divorced', 'adjective', 'être'),
      v('mon / ma / mes', 'my', 'grammar', 'selon le nom'),
      v('de', 'of (possession)', 'preposition', 'le stylo de Parsa')
    ],
    flashcards: [
      card('mon père', 'my father', 'masculin → mon'),
      card('ma mère', 'my mother', 'féminin → ma'),
      card('mes parents', 'my parents', 'pluriel'),
      card('son chien', 'his or her dog', 'son = his/her'),
      card('je n’ai pas de frère', 'I don’t have a brother', 'de'),
      card('le stylo de Parsa', 'Parsa’s pen', 'de, pas ’s'),
      card('Je suis marié.', 'I am married.', 'être')
    ],
    transcript: [
      line('Léa : C’est ta famille sur la photo ?', 'Is that your family in the photo?', '📷'),
      line('Ali : Oui ! Là, ce sont mes parents.', 'Yes! There, those are my parents.', 'mes'),
      line('Léa : Et la fille à côté de ta mère ?', 'And the girl next to your mother?', ''),
      line('Ali : C’est ma sœur, Nina. Elle est mariée.', 'That’s my sister, Nina. She is married.', 'être'),
      line('Léa : Et ce garçon, c’est ton frère ?', 'And that boy, is that your brother?', ''),
      line('Ali : Non, je n’ai pas de frère. C’est mon cousin, Amir.', 'No, I don’t have a brother. That’s my cousin, Amir.', 'pas de'),
      line('Léa : Et ce chien ? C’est à qui ?', 'And this dog? Whose is it?', ''),
      line('Ali : C’est le chien de ma sœur. C’est son chien, il s’appelle Max.', 'It’s my sister’s dog. It’s her dog, his name is Max.', 'de + son')
    ],
    exam: [
      mc('« ma père » se corrige en :', ['ma père', 'mon père', 'mes père', 'son père'], 'B', 'père masculin'),
      mc('Ali a un frère ?', ['Oui, Amir', 'Non', 'Oui, Nina', 'Oui, Max'], 'B', 'pas de frère'),
      mc('Le chien est…', ['à Léa', 'le chien de la sœur', 'le chien du père', 'à Amir'], 'B', 'son chien'),
      mc('« son » veut dire :', ['seulement his', 'seulement her', 'his ou her', 'my'], 'C', 'selon le nom'),
      fill('C’est ___ livre. (je, livre m.)', 'mon', ''),
      fill('C’est ___ trousse. (je, f.)', 'ma', ''),
      fill('Ce sont ___ parents. (je)', 'mes', ''),
      fill('C’est ___ mère. (elle)', 'sa', 'pas son mère'),
      fill('Il aime ___ frère. (il)', 'son', ''),
      fill('C’est ___ maison. (nous)', 'notre', ''),
      fill('Ce sont ___ livres. (vous)', 'vos', ''),
      fill('Je n’ai pas ___ frère.', 'de', 'pas un'),
      fill('Le père de ma mère est mon ___.', 'grand-père|grand-pere', 'devoir'),
      order('Corrigez.', "Ce n'est pas mon stylo.", 'négation + apostrophe'),
      write('Présentez un membre de la famille avec deux possessifs.', "C'est ma sœur. Elle aime son chien.", 'voix du devoir')
    ]
  },
  {
    slug: 'classe-13-futur',
    title: 'Le futur proche',
    emoji: '⏭️',
    order: 63,
    duration: '25 min',
    description: '1er nov. : aller + infinitif, négation autour de aller, demain / prochain.',
    tags: ['A1', 'classe', 'futur', 'negation', 'novembre'],
    overview: `**1er novembre.** Le futur proche = **aller** au présent + infinitif.

⏭️ je vais manger · tu vas sortir · nous allons visiter · je ne vais pas regarder

Marqueurs : demain, ce soir, ce week-end, la semaine prochaine, cet été.`,
    grammar: `## Forme

je **vais**, tu **vas**, il/elle **va**, nous **allons**, vous **allez**, ils/elles **vont** + infinitif.

*Je vais voyager. Tu vas sortir. Elle va dormir. Nous allons jouer. Vous allez visiter Paris. Ils vont travailler.*

*Je vais cuisiner après la classe. Je vais faire une promenade.* (Une slide écrit « promonade » : la graphie correcte est **promenade**.)

## Négation

*ne… pas* autour de **aller** : *Je ne vais pas regarder un film.* *Je ne vais pas aller.* *Nous n'allons pas voyager.*

## Questions

*Est-ce que tu vas regarder un film ?* *Qu'est-ce que tu vas faire le week-end ?* *Tu vas travailler ce week-end ?* *Où est-ce que tu vas aller pendant les vacances ?* *Qu'est-ce que tu vas manger ce soir ?* *À quelle heure tu vas te coucher ?*

## Temps

demain · ce soir · ce week-end · samedi · **prochain / prochaine** (*le week-end prochain, le mois prochain, la semaine prochaine*) · cet été.

Vocabulaire incident : *la tour Eiffel*, *une étoile* (star), *quelque chose*.

Le futur simple (*je mangerai*) reste en lecture seule. En A1-1 on dit *je vais manger*.`,
    notes: `**Point difficile — négation.** *Je ne vais pas cuisiner.* On nie **vais**, pas l’infinitif (*pas « je vais ne pas »*).

**prochain** s’accorde : *la semaine prochaine* (féminin), *le mois prochain* (masculin).`,
    vocabulary: [
      v('aller + infinitif', 'near future', 'grammar', 'je vais manger'),
      v('demain', 'tomorrow', 'adverb', ''),
      v('ce soir', 'tonight', 'adverb', '🌙'),
      v('ce week-end', 'this weekend', 'adverb', ''),
      v('la semaine prochaine', 'next week', 'expression', 'prochaine'),
      v('le mois prochain', 'next month', 'expression', 'prochain'),
      v('cet été', 'this summer', 'expression', ''),
      v('voyager', 'to travel', 'verb', ''),
      v('visiter', 'to visit', 'verb', '🗼'),
      v('la tour Eiffel', 'the Eiffel Tower', 'noun', 'Paris'),
      v('une promenade', 'a walk', 'noun', 'pas « promonade »'),
      v('quelque chose', 'something', 'pronoun', '')
    ],
    flashcards: [
      card('je vais manger', 'I’m going to eat', 'aller + inf.'),
      card('elle va regarder', 'she is going to watch', ''),
      card('nous n’allons pas', 'we are not going to', 'négation'),
      card('la semaine prochaine', 'next week', 'e'),
      card('le mois prochain', 'next month', 'sans e'),
      card('une promenade', 'a walk', 'orthographe')
    ],
    transcript: [
      line('Nina : Qu’est-ce que tu vas faire ce week-end ?', 'What are you going to do this weekend?', ''),
      line('Ali : Samedi, je vais faire les courses. Et dimanche, je vais visiter ma grand-mère.', 'On Saturday I’m going to do the shopping. On Sunday I’m going to visit my grandmother.', ''),
      line('Nina : Tu vas voyager cet été ?', 'Are you going to travel this summer?', ''),
      line('Ali : Oui ! Je vais aller en France, à Paris.', 'Yes! I’m going to go to France, to Paris.', 'en + à'),
      line('Nina : Super ! Tu vas visiter la tour Eiffel ?', 'Great! Are you going to visit the Eiffel Tower?', '🗼'),
      line('Ali : Bien sûr ! Et je vais parler français !', 'Of course! And I’m going to speak French!', 'bien sûr'),
      line('Nina : Moi, je ne vais pas voyager. Je vais travailler.', 'I’m not going to travel. I’m going to work.', 'négation'),
      line('Ali : Pas de chance !', 'Bad luck!', '')
    ],
    exam: [
      mc('Le futur proche, c’est :', ['infinitif + ais', 'aller + infinitif', 'être + infinitif', 'avoir + é'], 'B', ''),
      mc('Nina va voyager ?', ['Oui, à Paris', 'Non, elle va travailler', 'Oui, dimanche', 'Elle va à la tour Eiffel'], 'B', 'dialogue'),
      mc('Dimanche, Ali va…', ['faire les courses', 'visiter sa grand-mère', 'travailler', 'neiger'], 'B', 'dialogue'),
      mc('la semaine ___', ['prochain', 'prochaine', 'prochains', 'prochaines'], 'B', 'féminin'),
      fill('Je ___ manger une pizza. (futur proche)', 'vais', ''),
      fill('Elle ___ regarder la télévision.', 'va', ''),
      fill('Nous ___ faire les courses.', 'allons', ''),
      fill('Tu ___ visiter Paris.', 'vas', ''),
      fill('Ils ___ jouer au football.', 'vont', ''),
      fill('Vous ___ étudier.', 'allez', ''),
      order('Négation.', 'Je ne vais pas cuisiner.', 'autour de vais'),
      order('Négation.', "Nous n'allons pas voyager.", 'n’'),
      write('Dites deux projets : demain et cet été.', 'Demain, je vais étudier. Cet été, je vais aller à Paris.', 'oral')
    ]
  },
  {
    slug: 'classe-14-meteo',
    title: 'La météo',
    emoji: '🌤️',
    order: 64,
    duration: '25 min',
    description: '3–8 nov. : quel temps fait-il, il fait, il y a du/de la, il pleut. Futur proche + météo.',
    tags: ['A1', 'classe', 'meteo', 'partitif', 'novembre'],
    overview: `**3–8 novembre.** Le temps à Téhéran, à Chiraz, à Lyon.

☀️ soleil · ☁️ nuage · 🌧️ pluie · ❄️ neige · 🌬️ vent · 🌈 arc-en-ciel

*Il fait beau.* *Il y a du soleil.* *Il pleut.* Demain : *il va faire beau*.`,
    grammar: `## Questions

*Quel temps fait-il ?* · *Quel temps fait-il à Téhéran / à Chiraz ?* · *Quelle est votre météo préférée ?*

## Il fait + adjectif

*Il fait beau. Il fait chaud. Il fait froid.* Le cahier ajoute aussi *mauvais, frais, doux* dans les saisons.

## Il y a + du / de la / de l' / des

*Il y a du soleil / du vent / du brouillard / des nuages / de l'orage / de la pluie / de la neige.*

Rappel de la slide : **de + le = du**, **de + la = de la**, **de + l' = de l'**.

## Verbes

*Il pleut* (= il y a de la pluie). *Il neige* (= il y a de la neige). *Il grêle.*

## Adjectifs

*C'est nuageux. C'est venteux. C'est brumeux. C'est orageux.*

## J'aime + infinitif

*Quand il pleut, j'aime rester à la maison / cuisiner / jouer / manger à la maison / boire du café.*

## Futur proche

*Demain, il va faire beau. Nous allons aller au parc. Samedi il va pleuvoir. Je vais rester à la maison. Il va neiger.*`,
    notes: `Noms vus : le soleil, le nuage, la pluie, l'orage, le verglas, la neige, l'arc-en-ciel, le vent, la chaleur, le froid, le brouillard, la grêle.

**du / de la** revient avec les aliments (1er décembre). Ici : *du soleil* (m.), *de la pluie* (f.), *de l'orage* (voyelle).`,
    vocabulary: [
      v('Quel temps fait-il ?', 'What’s the weather like?', 'expression', '🌤️'),
      v('Il fait beau.', 'It’s nice weather.', 'expression', '☀️'),
      v('Il fait chaud.', 'It’s hot.', 'expression', '🥵'),
      v('Il fait froid.', 'It’s cold.', 'expression', '🥶'),
      v('le soleil', 'the sun', 'noun', 'du soleil'),
      v('la pluie', 'the rain', 'noun', '🌧️ de la'),
      v('la neige', 'the snow', 'noun', '❄️'),
      v('le vent', 'the wind', 'noun', 'du vent'),
      v('le brouillard', 'the fog', 'noun', '🌫️'),
      v('l’orage', 'the storm', 'noun', 'de l’'),
      v('Il pleut.', 'It’s raining.', 'expression', ''),
      v('Il neige.', 'It’s snowing.', 'expression', ''),
      v('nuageux', 'cloudy', 'adjective', 'c’est'),
      v('rester à la maison', 'to stay home', 'expression', '🏠')
    ],
    flashcards: [
      card('Il fait beau.', 'nice weather', 'il fait'),
      card('Il y a du soleil.', 'it’s sunny', 'du'),
      card('Il y a de la pluie.', 'there is rain', 'de la'),
      card('Il pleut.', 'it’s raining', '= de la pluie'),
      card('Il va neiger.', 'it’s going to snow', 'futur proche'),
      card('C’est venteux.', 'it’s windy', 'adjectif')
    ],
    transcript: [
      line('Emma : Allô, Ali ? Quel temps fait-il à Téhéran ?', 'Hello, Ali? What’s the weather like in Tehran?', ''),
      line('Ali : Aujourd’hui, il fait beau. Il y a du soleil, mais il fait froid.', 'Today it’s nice. There’s sun, but it’s cold.', 'du'),
      line('Emma : Ici, à Lyon, il pleut ! Il y a du vent aussi.', 'Here in Lyon it’s raining! There’s wind too.', ''),
      line('Ali : Oh non ! Qu’est-ce que tu fais quand il pleut ?', 'Oh no! What do you do when it rains?', ''),
      line('Emma : Quand il pleut, j’aime rester à la maison et boire du café.', 'When it rains, I like to stay home and drink coffee.', ''),
      line('Ali : Moi, j’aime cuisiner.', 'I like to cook.', ''),
      line('Emma : Et demain ?', 'And tomorrow?', ''),
      line('Ali : Demain, il va neiger à Téhéran !', 'Tomorrow it’s going to snow in Tehran!', 'futur')
    ],
    exam: [
      mc('À Téhéran, aujourd’hui :', ['il pleut', 'il fait beau et froid', 'il neige déjà', 'il y a du brouillard'], 'B', 'dialogue'),
      mc('À Lyon :', ['il fait beau', 'il pleut et il y a du vent', 'il neige', 'il fait chaud'], 'B', 'dialogue'),
      mc('Demain à Téhéran :', ['il va faire beau', 'il va pleuvoir', 'il va neiger', 'il va grêler'], 'C', 'dialogue'),
      mc('Il y a ___ soleil.', ['de la', 'du', 'de l’', 'des'], 'B', 'masculin'),
      fill('Il fait ___. (hot)', 'chaud', ''),
      fill('Il y a ___ pluie.', 'de la', 'féminin'),
      fill('Il y a ___ orage.', "de l'|de l’", 'voyelle'),
      fill('Il y a ___ nuages.', 'des', 'pluriel'),
      fill('Il y a de la pluie → Il ___.', 'pleut', ''),
      fill('C’est ___. (windy)', 'venteux', ''),
      fill('Demain, il ___ faire beau.', 'va', 'futur proche'),
      order('Remettez dans l’ordre.', 'Quel temps fait-il à Téhéran ?', ''),
      write('Dites le temps aujourd’hui et un projet si il pleut.', 'Aujourd’hui il fait beau. Quand il pleut, je vais rester à la maison.', 'oral')
    ]
  },
  {
    slug: 'classe-15-maison',
    title: 'La maison, les lieux, les couleurs',
    emoji: '🏠',
    order: 65,
    duration: '30 min',
    description: '15–19 nov. : sur, sous, pièces, il y a / il n’y a pas de, couleurs. Points difficiles : du/des et la négation.',
    tags: ['A1', 'classe', 'maison', 'couleurs', 'negation', 'novembre'],
    overview: `**15–19 novembre.** Où sont les choses ? Décrire la maison et les couleurs.

🏠 chambre · 🛋️ canapé · 🛏️ lit · 🔵 bleu · ⚪ blanc

*à droite **du** canapé* (de + le = du). *Il n'y a pas **de** garage.*`,
    grammar: `## Prépositions

à gauche (de) · à droite (de) · sur · sous · devant · derrière · à côté (de) · en face (de) · entre · dans

**de + le = du**, **de + les = des** : *à droite du canapé* · *à côté des fenêtres*.

*Mon laptop est sur la table. Le chat est sous le canapé. La pharmacie est à côté de la banque.*

## Pièces

la chambre, la cuisine, le salon, la salle à manger, la salle de bains, les toilettes, le balcon, la véranda, le garage, le jardin.

*Où se trouve la cuisine ?*

## Meubles et parties

l'armoire (f.), le bureau, le canapé, la chaise, le fauteuil, le lit, la table. le plafond, la fenêtre, la porte, le mur, le sol.

Pluriel : la maison → les maisons · le mur → les murs · le bus → **les bus** (invariable).

## Il y a

*Il y a un / une / des…* · *Est-ce qu'il y a une cuisine ?* · **il n'y a pas de** + nom.

## Couleurs

bleu/bleue · blanc/blanche · rouge · jaune · vert/verte · orange · marron · rose · noir/noire · gris/grise · violet/violette.

*Le livre est blanc. La maison est blanche. La voiture est grise.* Le cahier traite *orange, marron, rose* comme invariables (ce sont des noms). Une copie d’un camarade écrit « roses » : ce n’est pas une clé vérifiée.

*De quelle couleur est… ? Il est noir. / Elle est blanche.*

## En ville

à côté de · en face de · loin de · près de : pharmacie, banque, cinéma, gare, école, aéroport, supermarché, parc, centre-ville.`,
    notes: `**Point difficile — du / des.** *de + le = du*, *de + les = des*. *loin du centre* (de + le).

**Point difficile — négation.** *Il n'y a pas de table.* *Il n'y a pas d'armoire.* L’article *un/une/des* disparaît.

**Couleurs.** L’adjectif s’accorde : *une maison blanche, des chaussures bleues*.`,
    vocabulary: [
      v('la chambre', 'the bedroom', 'noun', '🛏️'),
      v('la cuisine', 'the kitchen', 'noun', '🍳'),
      v('le salon', 'the living room', 'noun', '🛋️'),
      v('la salle de bains', 'the bathroom', 'noun', '🚿'),
      v('le lit', 'the bed', 'noun', ''),
      v('le canapé', 'the sofa', 'noun', ''),
      v("l'armoire", 'the wardrobe', 'noun', 'f.'),
      v('la fenêtre', 'the window', 'noun', '🪟'),
      v('sur', 'on', 'preposition', ''),
      v('sous', 'under', 'preposition', ''),
      v('à côté de', 'next to', 'preposition', ''),
      v('en face de', 'opposite', 'preposition', ''),
      v('blanc / blanche', 'white', 'adjective', '⚪'),
      v('bleu / bleue', 'blue', 'adjective', '🔵'),
      v('il n’y a pas de', 'there isn’t any', 'expression', 'négation')
    ],
    flashcards: [
      card('sur la table', 'on the table', '💻'),
      card('sous le canapé', 'under the sofa', '🐱'),
      card('à droite du canapé', 'to the right of the sofa', 'du'),
      card('il n’y a pas de garage', 'there is no garage', 'de'),
      card('la maison est blanche', 'the house is white', 'e'),
      card('les bus', 'buses (no extra s)', 'invariable'),
      card('loin du centre', 'far from the centre', 'de+le')
    ],
    transcript: [
      line('Léa : Ton appartement est grand ?', 'Is your flat big?', ''),
      line('Ali : Non, il est petit. Il y a un salon, une cuisine, une chambre et une salle de bains.', 'No, it’s small. There’s a living room, a kitchen, a bedroom and a bathroom.', ''),
      line('Léa : Il y a un balcon ?', 'Is there a balcony?', ''),
      line('Ali : Oui ! Et il n’y a pas de garage.', 'Yes! And there is no garage.', 'pas de'),
      line('Léa : Et dans ta chambre ?', 'And in your bedroom?', ''),
      line('Ali : Il y a un lit, une armoire et un bureau. Le bureau est à côté de la fenêtre.', 'There’s a bed, a wardrobe and a desk. The desk is next to the window.', ''),
      line('Léa : De quelle couleur sont les murs ?', 'What colour are the walls?', ''),
      line('Ali : Les murs sont blancs et la porte est bleue.', 'The walls are white and the door is blue.', 'accord')
    ],
    exam: [
      mc('Le chat est ___ le canapé. (under)', ['sur', 'sous', 'dans', 'entre'], 'B', ''),
      mc('Il y a un garage dans le dialogue ?', ['Oui', 'Non', 'Deux', 'À côté'], 'B', 'pas de garage'),
      mc('La porte est…', ['blanche', 'bleue', 'noire', 'grise'], 'B', 'dialogue'),
      mc('de + le =', ['de la', 'des', 'du', 'de l’'], 'C', 'rappel'),
      fill('La maison est ___. (blanc, f.)', 'blanche', 'accord'),
      fill('Le livre est ___. (noir, m.)', 'noir', 'pas noire'),
      fill('La voiture est ___. (gris, f.)', 'grise', ''),
      fill('Des chaussures ___. (bleu)', 'bleues', 'pluriel'),
      fill('Il n’y a pas ___ table.', 'de', 'article disparaît'),
      fill('Il n’y a pas ___ armoire.', "d'|d’", 'voyelle'),
      fill('à droite ___ canapé. (de + le)', 'du', ''),
      fill('à côté ___ fenêtres. (de + les)', 'des', ''),
      fill('le mur → les ___', 'murs', ''),
      fill('le bus → les ___', 'bus', 'invariable'),
      order('Remettez dans l’ordre.', 'Le chat est sous le canapé.', ''),
      write('Décrivez votre chambre : il y a… et il n’y a pas de…', "Dans ma chambre, il y a un lit et un bureau. Il n'y a pas de canapé.", 'devoir')
    ]
  },
  {
    slug: 'classe-16-menage',
    title: 'Les tâches ménagères et mettre',
    emoji: '🧹',
    order: 66,
    duration: '20 min',
    description: '22 nov. : faire le lit, la vaisselle, les courses ; le verbe mettre ; j’ai faim / soif.',
    tags: ['A1', 'classe', 'menage', 'mettre', 'avoir', 'novembre'],
    overview: `**22 novembre.** Qui fait quoi à la maison ?

🧹 passer l’aspirateur · 🍽️ faire la vaisselle · 🛏️ faire le lit · 🛒 faire les courses · 🗑️ sortir les poubelles

*J'ai faim ! J'ai soif !* — avec **avoir**, pas être.`,
    grammar: `## Tâches (affiche)

passer l'aspirateur · laver le sol · dépoussiérer · nettoyer la table / les vitres · faire le lit · changer les draps · faire la lessive · étendre / plier le linge · repasser · ranger le linge / les vêtements · faire la vaisselle · vider le lave-vaisselle · cuisiner · mettre la table · débarrasser la table · faire les courses · sortir les poubelles · trier les déchets · arroser les plantes.

## mettre

je **mets**, tu **mets**, il/elle **met**, nous **mettons**, vous **mettez**, ils/elles **mettent**.

*mettre la table* · *faire le ménage* · *préparer un sandwich* · *le linge*.

## Phrases de classe

*Chez moi, c'est à moi de faire le lit.* *Est-ce que vous faites la vaisselle chez vous ?*

**avoir** : *J'ai faim. J'ai soif.*`,
    notes: `**Point difficile — être / avoir.** On a **faim** et on a **soif**. *Je suis faim* n’est pas la phrase du cours.

Le dialogue de l’unité dit *je sors les poubelles* (*sortir*). Le poster dit *sortir les poubelles*. On ne conjugue pas tout *sortir* en classe : la forme du dialogue est *je sors*.`,
    vocabulary: [
      v('faire le lit', 'to make the bed', 'expression', '🛏️'),
      v('faire la vaisselle', 'to do the dishes', 'expression', '🍽️'),
      v('faire la lessive', 'to do the laundry', 'expression', ''),
      v('faire les courses', 'to do the shopping', 'expression', '🛒'),
      v('mettre la table', 'to set the table', 'expression', 'mettre'),
      v('passer l’aspirateur', 'to vacuum', 'expression', '🧹'),
      v('sortir les poubelles', 'to take out the rubbish', 'expression', '🗑️'),
      v('repasser', 'to iron', 'verb', ''),
      v('cuisiner', 'to cook', 'verb', ''),
      v('arroser les plantes', 'to water the plants', 'expression', '🌱'),
      v("j'ai faim", "I'm hungry", 'expression', 'avoir'),
      v("j'ai soif", "I'm thirsty", 'expression', 'avoir')
    ],
    flashcards: [
      card('je mets', 'I put', 'mettre'),
      card('nous mettons', 'we put', ''),
      card('ils mettent', 'they put', 'deux t'),
      card('j’ai faim', 'I’m hungry', 'avoir'),
      card('faire la vaisselle', 'do the dishes', ''),
      card('faire les courses', 'do the shopping', '')
    ],
    transcript: [
      line('Sara : Ali, chez toi, qui fait la vaisselle ?', 'Ali, at your place, who does the dishes?', ''),
      line('Ali : C’est moi ! Et ma sœur fait la lessive.', 'I do! And my sister does the laundry.', ''),
      line('Sara : Et qui fait les courses ?', 'And who does the shopping?', ''),
      line('Ali : Mon père. Et ma mère cuisine. Elle cuisine très bien !', 'My father. And my mother cooks. She cooks very well!', ''),
      line('Sara : Et toi, tu mets la table ?', 'And you, do you set the table?', 'mettre'),
      line('Ali : Oui, je mets la table et je sors les poubelles.', 'Yes, I set the table and I take out the rubbish.', ''),
      line('Sara : Bravo ! Moi, je fais le lit le matin. C’est tout !', 'Well done! I make the bed in the morning. That’s all!', ''),
      line('Ali : Ha ha ! J’ai faim maintenant…', 'Ha ha! I’m hungry now…', 'avoir')
    ],
    exam: [
      mc('Qui fait la vaisselle chez Ali ?', ['sa sœur', 'Ali', 'son père', 'Sara'], 'B', 'dialogue'),
      mc('Qui fait les courses ?', ['Ali', 'la mère', 'le père', 'Sara'], 'C', 'dialogue'),
      mc('Sara, le matin :', ['fait la lessive', 'fait le lit', 'cuit', 'sort les poubelles'], 'B', 'dialogue'),
      mc('« I’m hungry » :', ['Je suis faim.', 'J’ai faim.', 'Je fais faim.', 'Je vais faim.'], 'B', 'avoir'),
      fill('Je ___ la table. (mettre)', 'mets', ''),
      fill('Nous ___ la table. (mettre)', 'mettons', ''),
      fill('Ils ___ la table. (mettre)', 'mettent', ''),
      fill('Vous ___ la table. (mettre)', 'mettez', ''),
      fill('Tu ___ soif. (avoir)', 'as', ''),
      fill('Nous ___ faim. (avoir)', 'avons', ''),
      order('Remettez dans l’ordre.', "J'ai faim et j'ai soif.", 'avoir'),
      write('Dites deux tâches que vous faites à la maison.', 'Je fais la vaisselle et je mets la table.', 'chez moi')
    ]
  }
];
