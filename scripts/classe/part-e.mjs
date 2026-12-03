import { card, fill, line, mc, order, vocab, write } from './format.mjs';

const v = vocab;

/** Units 17–21 plus sticky-spot drills. */
export const partE = [
  {
    slug: 'classe-17-transports',
    title: 'Transports et voyage',
    emoji: '🚆',
    order: 67,
    duration: '25 min',
    description: '25–30 nov. : en voiture / à vélo, au resto, aller simple, 60 euros. Points difficiles : en/à et au.',
    tags: ['A1', 'classe', 'transport', 'au', 'novembre'],
    overview: `**25–30 novembre.** Comment tu vas au resto ? Acheter un billet.

🚆 train · ✈️ avion · 🚌 bus · 🚇 métro · 🚲 vélo · 🚶 à pied

**en** + voiture, bus, train, avion, métro… **à** + pied, vélo, moto, cheval. **à + le = au**.`,
    grammar: `## Moyens

le train, l'avion, le bateau, la voiture, le taxi, le bus, le métro, le tramway, le vélo, la moto, à cheval, à pied.

## Prépositions

- **en** + voiture / taxi / bus / train / avion / bateau / métro
- **à** + pied / cheval / vélo / moto

*Je vais à Téhéran en avion. Je vais en France en avion. Je vais au resto en métro. Je vais au café en bus. Je ne vais pas au travail à moto.*

Le 30 nov., le professeur souligne **en** dans *je vais au resto **en** métro*.

## Questions

*Comment tu vas au resto ? Comment vous allez au café ? Comment vous allez en France ?*

*Est-ce que tu vas au resto en métro ? Oui, je vais au resto en métro.*

## À la gare

le billet, le guichet, la gare, l'aéroport, le voyage.

*Je voudrais un aller simple pour Paris, s'il vous plaît.* *Un aller-retour pour Aix-en-Provence, s'il vous plaît.*

*Combien coûte un billet pour Chiraz ? — Ça coûte 60 euros.*

## Contractions

*à + le = **au*** (au resto, au travail, au café, au musée). *à l'école* (voyelle, pas au). *à + la = à la*. *à + les = aux*.`,
    notes: `**Point difficile — au / à la.** *au musée* (pas « à le musée »). *à la gare*. *à l'école*. *aux toilettes* si le nom est pluriel.

**en** pour un véhicule fermé, **à** pour à pied ou à califourchon — c’est le classement de la slide (deux groupes).`,
    vocabulary: [
      v('le train', 'the train', 'noun', '🚆 en'),
      v("l'avion", 'the plane', 'noun', '✈️ en'),
      v('le bus', 'the bus', 'noun', '🚌 en'),
      v('le métro', 'the metro', 'noun', '🚇 en'),
      v('le vélo', 'the bike', 'noun', '🚲 à'),
      v('à pied', 'on foot', 'expression', '🚶'),
      v('à moto', 'by motorbike', 'expression', 'à'),
      v('le billet', 'the ticket', 'noun', '🎫'),
      v('un aller simple', 'a one-way ticket', 'expression', ''),
      v('un aller-retour', 'a return ticket', 'expression', ''),
      v('Ça coûte…', 'It costs…', 'expression', '60 euros'),
      v('au', 'to the (à + le)', 'grammar', 'au resto')
    ],
    flashcards: [
      card('en métro', 'by metro', 'en'),
      card('à vélo', 'by bike', 'à'),
      card('à pied', 'on foot', 'à'),
      card('au resto', 'to the restaurant', 'à+le'),
      card('à la gare', 'to the station', 'à+la'),
      card('un aller-retour', 'a return ticket', ''),
      card('60 euros', 'Ça coûte soixante euros.', '')
    ],
    transcript: [
      line('Ali : Bonjour, monsieur. Je voudrais un aller-retour pour Paris, s’il vous plaît.', 'Hello. I would like a return ticket to Paris, please.', ''),
      line('Employé : Pour quand ?', 'For when?', ''),
      line('Ali : Pour samedi matin.', 'For Saturday morning.', ''),
      line('Employé : Il y a un train à 8 h 15.', 'There is a train at 8:15.', ''),
      line('Ali : Parfait. Combien coûte le billet ?', 'Perfect. How much is the ticket?', ''),
      line('Employé : Ça coûte 60 euros.', 'It costs 60 euros.', ''),
      line('Ali : Voilà. Et pour aller à la gare de Lyon, je prends le métro ou le bus ?', 'Here you are. To get to the Gare de Lyon, do I take the metro or the bus?', ''),
      line('Employé : Le métro ; c’est rapide. Ou à pied : c’est à dix minutes.', 'The metro; it’s fast. Or on foot: it’s ten minutes away.', 'en / à')
    ],
    exam: [
      mc('Je vais au resto ___ métro.', ['à', 'en', 'au', 'sur'], 'B', 'correction du 30 nov.'),
      mc('Je vais au travail ___ vélo.', ['en', 'à', 'dans', 'par'], 'B', 'à + vélo'),
      mc('Le billet coûte…', ['15 euros', '60 euros', '8 euros', '10 euros'], 'B', 'dialogue'),
      mc('Ali achète…', ['un aller simple', 'un aller-retour pour Paris', 'un bus', 'un café'], 'B', 'dialogue'),
      fill('Je vais ___ café en bus. (à + le)', 'au', ''),
      fill('Je vais ___ gare. (à + la)', 'à la', ''),
      fill('Je vais ___ école. (voyelle)', "à l'|à l’", 'pas au'),
      fill('en ou à : ___ avion', 'en', ''),
      fill('en ou à : ___ pied', 'à', ''),
      fill('en ou à : ___ moto', 'à', ''),
      order('Remettez dans l’ordre.', 'Je voudrais un aller simple pour Paris.', ''),
      write('Répondez : Comment vas-tu au travail ? (une phrase avec en ou à)', 'Je vais au travail en bus.', 'question du cours')
    ]
  },
  {
    slug: 'classe-18-comparatifs',
    title: 'Les comparatifs',
    emoji: '⚖️',
    order: 68,
    duration: '25 min',
    description: '30 nov. : plus / moins / aussi … que, meilleur, pire. Point difficile : moins, et l’accord.',
    tags: ['A1', 'classe', 'comparatif', 'moins', 'novembre'],
    overview: `**30 novembre.** Comparer deux choses.

⚖️ plus … que · moins … que · aussi … que · 😊 meilleur · ☹️ pire

*Téhéran est plus grande que Paris. Paris est moins grande que Téhéran.* On écrit **moins**, pas « moin ».`,
    grammar: `## Structures

- **plus** + adjectif + **que**
- **moins** + adjectif + **que**
- **aussi** + adjectif + **que**

*La pomme verte est aussi grande que la pomme rouge. La pomme est plus grande que le téléphone.*

L’adjectif s’accorde avec le **sujet** : plus grand(e), moins intéressant(e), aussi intelligent(e), plus beau / belle, moins cher / chère.

## Adjectifs de la leçon

petit, grand, joli(e), rapide (= fast), beau / belle, cher / chère, confortable.

## Irréguliers

**meilleur que** = better · **pire que** = worse.

## Noms et marques

« for names and brands we don't put le/la » : *Ferrari est plus rapide que Porsche.*

La slide écrit aussi « Porche », « moin chère », « que le Ferrari ». On retient l’orthographe **moins** et **Porsche**, et la règle dite en classe : pas d’article devant le nom de marque. (*Porsche* est une voiture ; le genre exact n’est pas fixé par une phrase corrigée. On compare comme sur le tableau : *Pride est moins chère*.)

Paires du tableau : l'éléphant / le chat · le frigo / la voiture · Paris / Téhéran · pomme verte / rouge.

Mot de classe : **allumer** = turn on. *Allumez la caméra !*`,
    notes: `**Point difficile — moins.** Deux emplois déjà vus : l’heure (*moins le quart*) et la comparaison (*moins grande que*). Les deux s’écrivent **moins**.

L’adjectif suit le sujet : *Téhéran est plus **grande*** (féminin dans l’exemple de la classe).`,
    vocabulary: [
      v('plus … que', 'more … than', 'grammar', ''),
      v('moins … que', 'less … than', 'grammar', 'orthographe'),
      v('aussi … que', 'as … as', 'grammar', ''),
      v('grand / grande', 'big', 'adjective', ''),
      v('petit / petite', 'small', 'adjective', ''),
      v('rapide', 'fast', 'adjective', ''),
      v('cher / chère', 'expensive', 'adjective', '💶'),
      v('beau / belle', 'beautiful', 'adjective', ''),
      v('meilleur que', 'better than', 'expression', '😊'),
      v('pire que', 'worse than', 'expression', '☹️'),
      v('confortable', 'comfortable', 'adjective', ''),
      v('allumer', 'to turn on', 'verb', '📷')
    ],
    flashcards: [
      card('plus grande que', 'bigger than (f.)', 'accord'),
      card('moins cher', 'less expensive', 'moins'),
      card('aussi rapide que', 'as fast as', ''),
      card('meilleur que', 'better than', 'irrégulier'),
      card('pire que', 'worse than', 'irrégulier'),
      card('moins', 'less / minus', 'pas « moin »')
    ],
    transcript: [
      line('Emma : Ali, Téhéran est plus grande que Paris ?', 'Ali, is Tehran bigger than Paris?', ''),
      line('Ali : Oui ! Téhéran est plus grande que Paris.', 'Yes! Tehran is bigger than Paris.', 'grande'),
      line('Emma : Et le métro de Téhéran est aussi rapide que le métro de Paris ?', 'And is the Tehran metro as fast as the Paris metro?', 'aussi'),
      line('Ali : Oui, il est aussi rapide. Et il est moins cher !', 'Yes, it’s as fast. And it’s less expensive!', 'moins'),
      line('Emma : Et la cuisine ? La cuisine iranienne est meilleure ?', 'And the food? Is Iranian food better?', 'meilleure'),
      line('Ali : Pour moi, oui ! Mais le pain français est très bon.', 'For me, yes! But French bread is very good.', ''),
      line('Emma : Et le trafic ?', 'And the traffic?', ''),
      line('Ali : Ah… à Téhéran, le trafic est pire !', 'Ah… in Tehran the traffic is worse!', 'pire')
    ],
    exam: [
      mc('Téhéran est ___ grande que Paris.', ['moins', 'plus', 'aussi', 'pire'], 'B', 'dialogue'),
      mc('Le métro de Téhéran est…', ['plus cher', 'moins cher', 'pire', 'petit'], 'B', 'dialogue'),
      mc('Le trafic est pire…', ['à Paris', 'à Téhéran', 'à Lyon', 'à Chiraz'], 'B', 'dialogue'),
      mc('« better than » :', ['plus bon que', 'meilleur que', 'pire que', 'moins bon que seulement'], 'B', 'irrégulier'),
      fill('Paris est ___ grande que Téhéran. (less)', 'moins', 'orthographe'),
      fill('La pomme verte est ___ grande que la pomme rouge. (same)', 'aussi', ''),
      fill('Ferrari est plus ___ que Porsche. (fast)', 'rapide', ''),
      fill('Pride est moins ___ que Porsche. (f., expensive)', 'chère|chere', 'accord'),
      fill('Ce film est ___ que ce film-là. (better)', 'meilleur', ''),
      order('Remettez dans l’ordre.', "L'éléphant est plus grand que le chat.", 'tableau'),
      order('Remettez dans l’ordre.', 'Paris est moins grande que Téhéran.', 'moins'),
      write('Comparez deux villes avec plus et avec moins.', 'Téhéran est plus grande que Paris. Paris est moins grande que Téhéran.', 'classe')
    ]
  },
  {
    slug: 'classe-19-aliments',
    title: 'Les aliments et les partitifs',
    emoji: '🍎',
    order: 69,
    duration: '30 min',
    description: '1er déc. : légumes, fruits, du / de la / de l’ / des, un / une, pas de.',
    tags: ['A1', 'classe', 'aliments', 'partitif', 'negation', 'decembre'],
    overview: `**1er décembre.** Au marché : compter ou ne pas compter.

🥕 légumes · 🍎 fruits · 🧀 lait · 🍞 pain · 🍗 poulet · 💧 eau

**du · de la · de l' · des** pour une quantité. **un / une** pour compter. *Je n'ai pas **de** pain.*`,
    grammar: `## Légumes

une carotte, une tomate, une pomme de terre, un concombre, un oignon, un poivron, une laitue, un brocoli, un chou-fleur, une aubergine.

## Fruits

une pomme, une banane, une orange, une fraise, une cerise, un raisin, une poire, une pêche, un kiwi, une pastèque.

## Laitages, féculents, protéines, boissons

du lait, du fromage, du yaourt, du beurre, de la crème, une glace, du fromage blanc, un œuf / des œufs.

du pain, du riz, des pâtes, des céréales, de la farine, un croissant, une baguette, des biscuits, des frites, une pizza.

de la viande, du poulet, du poisson, du saumon, des haricots, des lentilles, des pois chiches, des noix, un steak, un jambon.

de l'eau, du jus d'orange, du thé, du café, de la soupe, du sucre, du chocolat, du miel, de la confiture, une salade.

## Partitifs (affiches)

- **du** : masculin non comptable (*du pain, du lait*)
- **de la** : féminin (*de la viande, de la farine*)
- **de l'** : voyelle (*de l'eau*)
- **des** : pluriel (*des pâtes, des tomates*)
- **un / une** : on peut compter (*une carotte, un œuf, une banane*)

Au marché : *Je n'ai pas de pain.* (négation → **de**).`,
    notes: `**À vérifier.** L’explication parlée du 1er décembre (quand choisir *du* ou *un*, et *pas de*) n’est pas sur les deux affiches sauvegardées. Les affiches montrent les articles devant chaque aliment. Le dialogue du guide donne *des tomates, une salade, du fromage, je n'ai pas de pain*.

**Point difficile — négation.** *pas de* + nom, comme *je n'ai pas de frère* et *il n'y a pas de*.`,
    vocabulary: [
      v('une tomate', 'a tomato', 'noun', '🍅'),
      v('une carotte', 'a carrot', 'noun', '🥕'),
      v('une pomme', 'an apple', 'noun', '🍎'),
      v('une banane', 'a banana', 'noun', '🍌'),
      v('du pain', 'some bread', 'expression', '🍞'),
      v('du fromage', 'some cheese', 'expression', '🧀'),
      v('de l’eau', 'some water', 'expression', '💧'),
      v('du café', 'some coffee', 'expression', '☕'),
      v('de la viande', 'some meat', 'expression', ''),
      v('des pâtes', 'some pasta', 'expression', ''),
      v('un œuf', 'an egg', 'noun', '🥚'),
      v('une baguette', 'a baguette', 'noun', ''),
      v('pas de', 'not any', 'grammar', 'négation')
    ],
    flashcards: [
      card('du pain', 'some bread (m.)', 'du'),
      card('de la farine', 'some flour (f.)', 'de la'),
      card('de l’eau', 'some water', 'de l’'),
      card('des tomates', 'some tomatoes', 'des'),
      card('une banane', 'one banana (count)', 'une'),
      card('je n’ai pas de pain', 'I have no bread', 'de')
    ],
    transcript: [
      line('Marchand : Bonjour, monsieur ! Qu’est-ce que vous voulez ?', 'Hello, sir! What would you like?', 'marché'),
      line('Ali : Bonjour ! Je voudrais des tomates et une salade, s’il vous plaît.', 'Hello! I would like some tomatoes and a salad, please.', 'des / une'),
      line('Marchand : Voilà. Et avec ça ?', 'Here you are. Anything else?', ''),
      line('Ali : Des pommes et du raisin.', 'Some apples and some grapes.', ''),
      line('Marchand : Vous voulez du fromage aussi ? Il est très bon !', 'Would you like some cheese too? It’s very good!', 'du'),
      line('Ali : Oui, du fromage, merci. Et du pain, vous avez ?', 'Yes, some cheese, thanks. And bread, do you have any?', ''),
      line('Marchand : Non, désolé, je n’ai pas de pain. Le boulanger est à côté.', 'No, sorry, I don’t have any bread. The baker is next door.', 'pas de'),
      line('Ali : D’accord. C’est combien ?', 'OK. How much is it?', ''),
      line('Marchand : Ça fait 15 euros.', 'That comes to 15 euros.', '')
    ],
    exam: [
      mc('Ali achète comme légumes…', ['des pommes', 'des tomates et une salade', 'du pain', 'un steak'], 'B', 'dialogue'),
      mc('Le marchand a du pain ?', ['Oui', 'Non', 'Seulement du riz', '15 pains'], 'B', 'pas de pain'),
      mc('Ali paie…', ['60 euros', '15 euros', '8 euros', 'rien'], 'B', 'ça fait'),
      mc('de l’eau : article', ['du', 'de la', 'de l’', 'des'], 'C', 'voyelle'),
      fill('___ pain (m., quantité)', 'du', ''),
      fill('___ eau', "de l'", 'voyelle'),
      fill('___ viande (f.)', 'de la', ''),
      fill('___ pâtes (pluriel)', 'des', ''),
      fill('___ banane (on compte)', 'une', ''),
      fill('___ œuf (on compte)', 'un', ''),
      fill('Je n’ai pas ___ pain.', 'de', 'négation'),
      order('Remettez dans l’ordre.', "Je voudrais des tomates et une salade.", 'marché'),
      write('Dites ce que vous mangez et ce que vous buvez, avec du / de la.', 'Je mange du pain et du fromage. Je bois du thé.', 'oral')
    ]
  },
  {
    slug: 'classe-20-revision',
    title: 'Révision — les points qui reviennent',
    emoji: '🔁',
    order: 70,
    duration: '35 min',
    description: 'Grammaire transversale : verbes, négation, questions, au/en, accords, politesse.',
    tags: ['A1', 'classe', 'revision', 'sticky'],
    overview: `Récapitulatif de septembre à décembre. Les six points difficiles sont dans les leçons suivantes, avec plus d’exercices.

🔁 négation · questions · au / en / à · accords · tu / vous

Aucun temps du passé n’a été enseigné pour être produit.`,
    grammar: `## Verbes vus

être, avoir, aller, prendre, mettre, faire (en partie), verbes en -er, verbes pronominaux, futur proche.

## Négation

*ne… pas* autour du verbe conjugué : *je ne travaille pas* · *je ne suis pas disponible* · *je ne me réveille pas* · *je ne vais pas aller* · *ce n'est pas mon stylo* · *il n'y a pas de*.

## Questions

Comment · Quel / Quelle · Quand · Où · D'où · Combien · Qui · Qu'est-ce que · C'est à qui ? · Pourquoi · *Est-ce que* · intonation · inversion avec *vous*.

## Articles

un/une/des · le/la/l'/les · à + le = au · à + les = aux · de + le = du · de + les = des · partitifs · faire du / de la.

## Prépositions

en/au/aux/à (pays et villes) · à + heure · au printemps / en été · lieu · en/à + transport · chez.

## Politesse

tu / vous · Je voudrais / J'aimerais.`,
    notes: `Les exercices 20.8 du guide corrigent exactement : *je ne suis pas disponible* · *mon père* · *au café* · *moins grande* · *je n'ai pas de frère* · *à Téhéran* · *et demie* · *à pied*.`,
    vocabulary: [
      v('ne… pas', 'not', 'grammar', 'autour du verbe'),
      v('Est-ce que', 'question marker', 'grammar', ''),
      v('au', 'à + le', 'grammar', ''),
      v('du', 'de + le', 'grammar', ''),
      v('en France', 'in France', 'expression', ''),
      v('à Téhéran', 'in Tehran', 'expression', ''),
      v('chez moi', 'at my place', 'expression', ''),
      v('Je voudrais', 'I would like', 'expression', 'poli')
    ],
    flashcards: [
      card('je ne suis pas', 'I’m not', 'négation'),
      card('il n’y a pas de', 'there is no', 'de'),
      card('au café', 'à + le', ''),
      card('en été', 'in summer', 'en'),
      card('au printemps', 'in spring', 'au'),
      card('et demie', 'half past', 'féminin')
    ],
    transcript: [
      line('Ali : Salut, Marc ! Ça va ?', 'Hi, Marc! How are you?', ''),
      line('Marc : Oui, ça va bien ! Tu es où ?', 'Yes, I’m well! Where are you?', 'être'),
      line('Ali : Je suis à la maison. Je ne suis pas au café aujourd’hui.', 'I’m at home. I’m not at the café today.', 'négation + au'),
      line('Marc : Ah ! Tu vas au cours ce soir ?', 'Ah! Are you going to class tonight?', ''),
      line('Ali : Oui, je vais au cours en bus à 18 h.', 'Yes, I’m going to class by bus at 6.', 'en bus'),
      line('Marc : Tu as ton cahier ? C’est mon cahier, non ?', 'Do you have your notebook? That’s my notebook, right?', 'mon'),
      line('Ali : Ah oui ! C’est ton cahier. Je prends ton cahier ce soir.', 'Oh yes! It’s your notebook. I’ll bring your notebook tonight.', ''),
      line('Marc : Merci ! À ce soir !', 'Thanks! See you tonight!', '')
    ],
    exam: [
      mc('Elle habite à Paris → négation', ['Elle ne habite pas à Paris.', "Elle n'habite pas à Paris.", 'Elle habite pas ne à Paris.', "Elle n'habite à Paris."], 'B', 'n’ + pas'),
      mc('On va ___ café.', ['à le', 'au', 'en', 'chez le'], 'B', 'à + le'),
      mc('Ali va au cours…', ['à pied', 'en bus', 'en vélo', 'à métro'], 'B', 'dialogue'),
      mc('Le cahier est à…', ['Ali', 'Marc', 'Claire', 'personne'], 'B', 'ton cahier'),
      fill('Nous ___ sommes pas mariés. Complétez ne… pas : Nous ne sommes ___ mariés.', 'pas', 'après sommes'),
      fill('Tu ne ___ couches pas tôt. (pronom)', 'te', 'ne te … pas'),
      fill('Il n’y a pas ___ table.', 'de', ''),
      fill('faire ___ jogging', 'du', ''),
      fill('faire ___ musculation', 'de la', ''),
      fill('J’habite ___ Téhéran.', 'à', 'ville'),
      fill('Il est sept heures et ___. (:30)', 'demie', 'pas demi'),
      order('Corrigez.', 'Je ne suis pas disponible.', 'pas après suis'),
      order('Corrigez.', "Je n'ai pas de frère.", 'de'),
      write('Posez quatre questions : âge, où, heure, prix. Une phrase chacune si vous pouvez.', 'Quel âge as-tu ? Où habites-tu ? Quelle heure est-il ? Combien coûte le billet ?', 'mots interrogatifs')
    ]
  },
  {
    slug: 'classe-21-messages',
    title: 'Corriger mes messages',
    emoji: '💬',
    order: 71,
    duration: '20 min',
    description: 'Les phrases d’Ali dans le groupe : ce qui est juste, et Bojour, tu as ici, ou est vous.',
    tags: ['A1', 'classe', 'erreurs', 'apostrophe', 'etre'],
    overview: `Messages réels du groupe. Plusieurs sont déjà corrects. Quelques-uns se corrigent avec l’accent, l’apostrophe, et **être**.

✅ Avons-nous cours aujourd’hui ? · J’aurai 5 minutes de retard. · Je serai en retard… pourrais-tu… · Nous avons cours maintenant.

✏️ Bojour · Tu as ici ? · Sil vous plaît · Ca va · ou est vous ? · voila`,
    grammar: `## Déjà justes

- 11 oct. : *Avons-nous cours aujourd'hui ?* (inversion)
- 3 nov. : *J'aurai 5 minutes de retard aujourd'hui. À plus, tout le monde.* (futur simple, appris en plus du cours)
- 24 nov. : *Je serai en retard pour le cours ; pourrais-tu l'enregistrer pour moi, s'il te plaît ?*
- 1er déc. : *Nous avons cours maintenant.*

## À corriger

- *Bojour* → **Bonjour**
- *Tu as ici ?* → **Tu es là ?** / *Vous êtes ici ?* (être, pas avoir)
- *Sil vous plaît* → **S'il vous plaît**
- *Ca va.* → **Ça va.**
- *ou est vous ?* → **Où êtes-vous ?**
- *voila* → **voilà**

Aucun devoir rempli par Ali n’est dans les fichiers : on ne juge pas les fiches, seulement ces messages.`,
    notes: `**Apostrophe.** *s'il* = si + il.

**être / avoir.** Pour « est-ce que tu es là ? », c’est **être**.

**Accent.** *Où*, *êtes*, *Ça*, *voilà*.`,
    vocabulary: [
      v('Bonjour', 'Hello', 'expression', 'pas Bojour'),
      v('Tu es là ?', 'Are you there?', 'expression', 'être'),
      v("S'il vous plaît", 'Please', 'expression', 'apostrophe'),
      v('Ça va.', 'I’m fine. / How are you.', 'expression', 'ç'),
      v('Où êtes-vous ?', 'Where are you?', 'expression', 'êtes'),
      v('voilà', 'here it is / there', 'expression', 'accent'),
      v('À plus', 'See you', 'expression', 'correct dans le chat')
    ],
    flashcards: [
      card('Bojour', 'Bonjour', 'frappe'),
      card('Tu as ici ?', 'Tu es là ?', 'être'),
      card('Sil vous plaît', "S'il vous plaît", 'apostrophe'),
      card('Ca va', 'Ça va', 'cédille'),
      card('ou est vous ?', 'Où êtes-vous ?', 'où + êtes'),
      card('voila', 'voilà', 'grave')
    ],
    transcript: [
      line('Bojour', 'Bonjour', '27 sept.'),
      line('Tu as ici ?', 'Tu es là ? / Vous êtes ici ?', 'être'),
      line('Sil vous plaît', "S'il vous plaît", 'apostrophe'),
      line('Ca va.', 'Ça va.', 'ç'),
      line('Avons-nous cours aujourd’hui ?', 'Do we have class today?', 'correct'),
      line('J’aurai 5 minutes de retard.', 'I will be 5 minutes late.', 'futur simple, correct'),
      line('ou est vous ?', 'Où êtes-vous ?', '1er déc.'),
      line('Nous avons cours maintenant.', 'We have class now.', 'correct')
    ],
    exam: [
      mc('« Tu as ici ? » →', ['Tu as là ?', 'Tu es là ?', 'Tu vas ici ?', 'Tu fais ici ?'], 'B', 'être'),
      mc('« ou est vous ? » →', ['Ou est vous ?', 'Où êtes-vous ?', 'Où avez-vous ?', 'Où es vous ?'], 'B', 'où + êtes'),
      fill('Sil te plaît → ___', "S'il te plaît", 'apostrophe'),
      fill('Ca va bien. → ___', 'Ça va bien.', 'cédille'),
      fill('voila → ___', 'voilà', 'accent grave'),
      order('Remettez la forme correcte.', 'Où êtes-vous ?', ''),
      write('Réécrivez le message du 1er décembre correctement : bonsoir, ou est vous, nous avons cours.', "Bonsoir. Où êtes-vous ? Nous avons cours maintenant.", 'accents + êtes')
    ]
  },
  {
    slug: 'classe-drill-au',
    title: 'Atelier — au, à la, en, à',
    emoji: '🧭',
    order: 72,
    duration: '20 min',
    description: 'Point difficile : au / à la / à l’ / aux, en + pays, à + ville, au printemps, en métro.',
    tags: ['A1', 'classe', 'drill', 'au', 'sticky'],
    overview: `Atelier supplémentaire. Même règle, plusieurs contextes du cours.

🧭 au Canada · à la gare · à l’école · aux États-Unis · en France · à Chiraz · au printemps · en métro`,
    grammar: `## Pays et villes

- **en** : France, Allemagne, Iran, Suisse (féminin ou voyelle)
- **au** : Canada, Japon, Mexique (masculin)
- **aux** : États-Unis
- **à** : Téhéran, Chiraz, Paris, Lyon

## à + article

- à + le = **au** (au café, au musée, au resto, au travail)
- à + la = **à la** (à la gare)
- à + l' = **à l'** (à l'école)
- à + les = **aux**

## Saisons et transport

- **au** printemps · **en** été / automne / hiver
- **en** métro, bus, train, avion, voiture · **à** pied, vélo, moto`,
    examGuide: `Point difficile. Répondez sans ouvrir la grammaire. Les mauvaises réponses du cahier (*à le musée*, *en printemps*) sont celles qu’on évite.`,
    notes: `Source : slides habiter (22 sept.), saisons (8 oct.), transports (25–30 nov.), cahier (*à le musée → au musée*).`,
    vocabulary: [
      v('en France', 'in France', 'expression', 'en'),
      v('au Canada', 'in Canada', 'expression', 'au'),
      v('aux États-Unis', 'in the USA', 'expression', 'aux'),
      v('à Chiraz', 'in Shiraz', 'expression', 'à'),
      v('au musée', 'to the museum', 'expression', 'pas à le'),
      v('à la gare', 'to the station', 'expression', ''),
      v('au printemps', 'in spring', 'expression', ''),
      v('en hiver', 'in winter', 'expression', ''),
      v('en métro', 'by metro', 'expression', ''),
      v('à pied', 'on foot', 'expression', '')
    ],
    flashcards: [
      card('à + le', 'au', ''),
      card('à + les', 'aux', ''),
      card('en Iran', 'vowel country', 'en'),
      card('à Téhéran', 'city', 'à'),
      card('au printemps', 'only spring takes au', ''),
      card('en avion', 'by plane', 'en')
    ],
    transcript: [
      line('J’habite en France.', 'I live in France.', 'en'),
      line('J’habite au Canada.', 'I live in Canada.', 'au'),
      line('J’habite aux États-Unis.', 'I live in the United States.', 'aux'),
      line('J’habite à Chiraz.', 'I live in Shiraz.', 'à'),
      line('On va au musée.', 'We’re going to the museum.', 'au'),
      line('Je vais à la gare en métro.', 'I’m going to the station by metro.', 'à la + en'),
      line('Au printemps, il fait plus doux.', 'In spring, it is milder.', 'au'),
      line('En hiver, il fait froid.', 'In winter, it is cold.', 'en')
    ],
    exam: [
      mc('J’habite ___ France.', ['à', 'au', 'en', 'aux'], 'C', ''),
      mc('J’habite ___ Canada.', ['en', 'à', 'au', 'aux'], 'C', ''),
      mc('J’habite ___ États-Unis.', ['en', 'au', 'à', 'aux'], 'D', ''),
      mc('J’habite ___ Téhéran.', ['en', 'au', 'à', 'aux'], 'C', ''),
      mc('On va ___ musée.', ['à le', 'au', 'à la', 'en'], 'B', 'cahier'),
      mc('___ printemps', ['en', 'au', 'à', 'dans'], 'B', ''),
      mc('___ été', ['au', 'en', 'à le', 'aux'], 'B', ''),
      mc('Je vais au resto ___ métro.', ['à', 'en', 'au', 'par'], 'B', '30 nov.'),
      fill('à + le café = ___ café', 'au', ''),
      fill('à + la gare = ___ gare', 'à la', ''),
      fill('à + l’école = ___ école', "à l'", ''),
      fill('à + les toilettes = ___ toilettes', 'aux', 'à + les'),
      fill('Je vais ___ pied.', 'à', ''),
      fill('Je vais ___ avion.', 'en', ''),
      fill('Je ne vais pas au travail ___ moto.', 'à', 'phrase de classe'),
      order('Remettez dans l’ordre.', "J'habite à Téhéran, en Iran.", ''),
      order('Remettez dans l’ordre.', 'Je vais au café en bus.', ''),
      write('Trois phrases : un pays avec en, un pays avec au, une ville avec à.', "J'habite en Iran. Ma mère habite au Canada. J'habite à Téhéran.", 'Emma')
    ]
  },
  {
    slug: 'classe-drill-negation',
    title: 'Atelier — la négation ne… pas',
    emoji: '🚫',
    order: 73,
    duration: '20 min',
    description: 'Point difficile : place de ne et pas, n’, ne me, ne vais pas, pas de.',
    tags: ['A1', 'classe', 'drill', 'negation', 'sticky'],
    overview: `Atelier supplémentaire. **ne** avant, **pas** après le verbe conjugué.

🚫 je ne travaille pas · je ne suis pas dispo · je ne me réveille pas · je ne vais pas · ce n’est pas · il n’y a pas de · je n’ai pas de`,
    grammar: `## Place

*Je **ne** travaille **pas**.* *Je **ne** suis **pas** disponible.* Pas « je ne suis dispo pas ».

Voyelle : **n'**. *Je n'habite pas. Ce n'est pas mon stylo. Nous n'allons pas.*

## Avec un pronom

*Je **ne me** réveille **pas**.* *Tu **ne te** couches **pas**.*

## Futur proche

*Je **ne vais pas** cuisiner.* On nie *aller*.

## de

*Je n'ai pas **de** frère. Il n'y a pas **de** table. Je n'ai pas **de** pain.*`,
    examGuide: `Écrivez la phrase entière pour les questions « mettez à la forme négative ».`,
    notes: `Sources : texte métiers, cahier RDV, routine, futur proche, famille, maison, marché, révision unité 20.`,
    vocabulary: [
      v('ne… pas', 'not', 'grammar', 'place'),
      v("n'", 'ne before a vowel', 'grammar', 'apostrophe'),
      v('pas de', 'not a / not any', 'grammar', 'après négation'),
      v('je ne suis pas dispo', 'I’m not free', 'expression', ''),
      v('je ne vais pas', 'I’m not going to', 'expression', '')
    ],
    flashcards: [
      card('ne + verbe + pas', 'place fixe', ''),
      card('ne me … pas', 'pronominal', ''),
      card('ne vais pas + inf.', 'futur proche', ''),
      card('pas de + nom', 'un/une disparaît', ''),
      card("ce n'est pas", 'c’ + ne → n’', '')
    ],
    transcript: [
      line('Je ne travaille pas à l’hôpital.', 'I don’t work at the hospital.', 'métiers'),
      line('Je ne suis pas disponible.', 'I’m not available.', 'RDV'),
      line('Je ne me réveille pas à 7 h.', 'I don’t wake up at 7.', 'routine'),
      line('Je ne vais pas regarder un film.', 'I’m not going to watch a film.', 'futur'),
      line("Ce n'est pas mon stylo.", 'It isn’t my pen.', 'objet'),
      line("Il n'y a pas de garage.", 'There is no garage.', 'maison'),
      line("Je n'ai pas de frère.", 'I don’t have a brother.', 'famille'),
      line("Je n'ai pas de pain.", 'I don’t have any bread.', 'marché')
    ],
    exam: [
      mc('La place correcte :', ['Je ne suis dispo pas.', 'Je ne suis pas dispo.', 'Je suis ne pas dispo.', 'Je pas ne suis dispo.'], 'B', 'cahier'),
      mc('Après la négation, « un frère » devient :', ['un frère', 'de frère', 'le frère', 'des frère'], 'B', ''),
      fill('Je ___ travaille pas.', 'ne', ''),
      fill('Elle n’___ pas à Paris. (habiter)', 'habite', "n'habite"),
      fill('Nous ne ___ pas mariés. (être)', 'sommes', ''),
      fill('Il ne ___ pas voyager. (aller)', 'va', 'ne va pas'),
      fill('Tu ne ___ couches pas tôt.', 'te', ''),
      fill('Je ne me réveille ___ à 6 h.', 'pas', ''),
      order('Négation de : Elle habite à Paris.', "Elle n'habite pas à Paris.", ''),
      order('Négation de : Il va voyager.', 'Il ne va pas voyager.', ''),
      order('Négation de : Il y a une table.', "Il n'y a pas de table.", 'de'),
      order('Négation de : Je vais cuisiner.', 'Je ne vais pas cuisiner.', ''),
      write('Mettez au négatif : Je suis disponible. J’ai un frère. Il y a un garage.', "Je ne suis pas disponible. Je n'ai pas de frère. Il n'y a pas de garage.", 'trois structures')
    ]
  },
  {
    slug: 'classe-drill-possessifs',
    title: 'Atelier — mon, ma, mes',
    emoji: '🪪',
    order: 74,
    duration: '20 min',
    description: 'Point difficile : le possessif suit le nom (mon père, ma mère, mes parents), son = his ou her.',
    tags: ['A1', 'classe', 'drill', 'possessifs', 'sticky'],
    overview: `Atelier supplémentaire. On ne regarde pas la personne. On regarde **le nom**.

🪪 mon père · ma mère · mes parents · son frère · sa mère · leurs livres`,
    grammar: `## Tableau

| personne | masculin | féminin | pluriel |
|---|---|---|---|
| je | mon | ma | mes |
| tu | ton | ta | tes |
| il / elle | son | sa | ses |
| nous | notre | notre | nos |
| vous | votre | votre | vos |
| ils / elles | leur | leur | leurs |

*son / sa / ses* = his **ou** her.

## Erreurs du devoir Blank 15

*ma père* → **mon** père · *sa frère* → **son** frère · *son mère* → **sa** mère · *mon parents* → **mes** parents.

*C'est le stylo **de** Parsa.* Pas d’apostrophe anglaise.`,
    examGuide: `Choisissez mon, ma ou mes selon le nom possédé. Le devoir corrige ma père, sa frère, son mère, mon parents.`,
    notes: `Le tableau reprend les formes de la leçon du 26–27 octobre. On choisit la colonne du nom possédé.`,
    vocabulary: [
      v('mon', 'my (m.)', 'grammar', 'père, livre'),
      v('ma', 'my (f.)', 'grammar', 'mère, trousse'),
      v('mes', 'my (pl.)', 'grammar', 'parents'),
      v('ton / ta / tes', 'your (tu)', 'grammar', ''),
      v('son / sa / ses', 'his or her', 'grammar', ''),
      v('notre / nos', 'our', 'grammar', ''),
      v('votre / vos', 'your (vous)', 'grammar', ''),
      v('leur / leurs', 'their', 'grammar', '')
    ],
    flashcards: [
      card('père', 'mon père', 'm.'),
      card('mère', 'ma mère', 'f.'),
      card('parents', 'mes parents', 'pl.'),
      card('son', 'his or her', ''),
      card('leurs amis', 'their friends', 'pl.'),
      card('de Parsa', 'Parsa’s', 'de')
    ],
    transcript: [
      line('C’est mon livre.', 'It’s my book.', 'mon'),
      line('C’est ta voiture.', 'It’s your car.', 'ta'),
      line('C’est son chien.', 'It’s his or her dog.', 'son'),
      line('C’est sa trousse.', 'It’s his or her pencil case.', 'sa'),
      line('C’est notre maison.', 'It’s our house.', 'notre'),
      line('C’est votre téléphone.', 'It’s your phone.', 'votre'),
      line('Ce sont leurs livres.', 'They are their books.', 'leurs'),
      line('C’est le stylo de Parsa.', 'It’s Parsa’s pen.', 'de')
    ],
    exam: [
      mc('ma père →', ['ma père', 'mon père', 'mes père', 'ta père'], 'B', 'devoir'),
      mc('son mère →', ['son mère', 'sa mère', 'ses mère', 'mon mère'], 'B', 'mère f.'),
      mc('mon parents →', ['mon parents', 'ma parents', 'mes parents', 'notre parents'], 'C', 'pluriel'),
      fill('C’est ___ père. (je)', 'mon', ''),
      fill('C’est ___ sœur. (je)', 'ma', ''),
      fill('Ce sont ___ clés. (je)', 'mes', ''),
      fill('Elle téléphone à ___ mère.', 'sa', ''),
      fill('Il aime ___ frère.', 'son', ''),
      fill('Ce sont ___ amis. (ils)', 'leurs', ''),
      fill('C’est ___ téléphone. (vous, un)', 'votre', ''),
      fill('C’est le cahier ___ Marc.', 'de', 'pas ’s'),
      order('Corrigez.', "C'est mon père.", 'ma père'),
      order('Corrigez.', 'Ce sont mes parents.', 'mon parents'),
      write('Présentez deux personnes avec mon/ma/mes et son/sa.', "C'est ma sœur. Son chien s'appelle Max. Mes parents sont à Téhéran.", 'photo')
    ]
  },
  {
    slug: 'classe-drill-moins',
    title: 'Atelier — moins',
    emoji: '➖',
    order: 75,
    duration: '20 min',
    description: 'Point difficile : moins le quart, moins dix, et moins + adjectif + que. Orthographe moins.',
    tags: ['A1', 'classe', 'drill', 'moins', 'sticky'],
    overview: `Deux **moins** du cours. Même orthographe.

➖ 7:45 = huit heures **moins** le quart · 7:50 = huit heures **moins** dix

⚖️ Paris est **moins** grande que Téhéran. Le métro est **moins** cher.`,
    grammar: `## L’heure (4–11 oct.)

- :45 → heure suivante **moins le quart** (*huit heures moins le quart* = 7:45)
- :50 → **moins dix** (*huit heures moins dix* = 7:50)
- On n’écrit pas « moin ».

:15 reste **et quart**. :30 reste **et demie**.

## Le comparatif (30 nov.)

**moins** + adjectif + **que**. L’adjectif s’accorde avec le sujet.

*Paris est moins grande que Téhéran. Pride est moins chère. Il est moins cher.*

À côté : *plus … que*, *aussi … que*, *meilleur que*, *pire que*.`,
    examGuide: `Lisez l’heure avant de choisir « moins ». 8:15 n’est pas « moins ».`,
    notes: `La slide du 30 nov. écrit « moin ». La forme du guide et du français correct vu dans les corrigés est **moins**.`,
    vocabulary: [
      v('moins le quart', 'quarter to', 'expression', ':45'),
      v('moins dix', 'ten to', 'expression', ':50'),
      v('et quart', 'quarter past', 'expression', ':15'),
      v('et demie', 'half past', 'expression', ':30'),
      v('moins … que', 'less … than', 'grammar', ''),
      v('plus … que', 'more … than', 'grammar', ''),
      v('aussi … que', 'as … as', 'grammar', '')
    ],
    flashcards: [
      card('7:45', 'huit heures moins le quart', ''),
      card('6:50', 'sept heures moins dix', 'bus du dialogue'),
      card('8:15', 'huit heures et quart', 'pas moins'),
      card('moins grande', 'less big (f.)', ''),
      card('moins cher', 'less expensive (m.)', ''),
      card('moins', 'm-o-i-n-s', 'pas moin')
    ],
    transcript: [
      line('Il est sept heures moins le quart.', 'It is 6:45.', 'dialogue heure'),
      line('Le bus arrive à sept heures moins dix.', 'The bus arrives at 6:50.', ''),
      line('Il est huit heures et quart.', 'It is 8:15.', 'pas moins'),
      line('Il est dix heures et demie.', 'It is 10:30.', 'demie'),
      line('Paris est moins grande que Téhéran.', 'Paris is smaller than Tehran.', 'comparatif'),
      line('Le métro est moins cher.', 'The metro is less expensive.', ''),
      line('Téhéran est plus grande que Paris.', 'Tehran is bigger than Paris.', 'plus'),
      line('Il est aussi rapide.', 'It is as fast.', 'aussi')
    ],
    exam: [
      mc('7:45 s’écrit :', ['sept heures et quart', 'sept heures moins le quart', 'huit heures moins le quart', 'huit heures et demie'], 'C', 'heure suivante'),
      mc('6:50 :', ['six heures moins dix', 'sept heures moins dix', 'sept heures moins le quart', 'six heures et demie'], 'B', 'bus'),
      mc('8:15 :', ['huit heures moins le quart', 'neuf heures moins le quart', 'huit heures et quart', 'huit heures moins dix'], 'C', 'et quart'),
      mc('Paris / Téhéran (taille) :', ['Paris est plus grande.', 'Paris est moins grande.', 'Paris est pire.', 'Elles sont aussi grandes.'], 'B', 'classe'),
      fill('7:50 → huit heures moins ___.', 'dix', ''),
      fill('Orthographe : moin → ___', 'moins', 's'),
      fill(':30 après heure → et ___', 'demie', ''),
      fill('Le métro de Téhéran est ___ cher.', 'moins', 'dialogue'),
      fill('Pride est moins ___ . (f.)', 'chère|chere', 'accord'),
      order('Remettez dans l’ordre.', 'Il est huit heures moins le quart.', ''),
      order('Remettez dans l’ordre.', 'Paris est moins grande que Téhéran.', ''),
      write('Donnez une heure avec moins et une comparaison avec moins.', 'Il est huit heures moins dix. Ce livre est moins cher.', 'deux moins')
    ]
  },
  {
    slug: 'classe-drill-etre-avoir',
    title: 'Atelier — être ou avoir',
    emoji: '⚖️',
    order: 76,
    duration: '20 min',
    description: 'Point difficile : âge, faim, soif, famille = avoir ; nationalité, métier, présence = être.',
    tags: ['A1', 'classe', 'drill', 'etre', 'avoir', 'sticky'],
    overview: `**avoir** : l’âge, la faim, la soif, la famille, un cours, un numéro.

**être** : la nationalité, le métier, marié, le lieu (*je suis à la maison*), « tu es là ? ».

*j'ai* a une apostrophe. *je suis* n’en a pas.`,
    grammar: `## avoir

j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont.

*J'ai 25 ans. J'ai faim. J'ai soif. J'ai un frère. J'ai un cours. J'ai un numéro.*

## être

je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.

*Je suis iranien. Je suis ingénieur. Elle est infirmière. Je suis marié. Je suis à la maison. Tu es là ? Où êtes-vous ?*

## Messages

*Tu as ici ?* → **Tu es là ?** *ou est vous ?* → **Où êtes-vous ?**`,
    examGuide: `Si vous pouvez dire « I am … years old / hungry » en anglais, le français du cours utilise quand même **avoir**.`,
    notes: `Le tableau complet d’avoir est celui du guide. En classe, les formes sûres sont *j'ai, tu as, j'ai faim, j'ai soif*, et tout le tableau d’être (affiche du 20 sept.).`,
    vocabulary: [
      v("j'ai … ans", 'I am … years old', 'expression', 'avoir'),
      v("j'ai faim", 'I am hungry', 'expression', 'avoir'),
      v("j'ai soif", 'I am thirsty', 'expression', 'avoir'),
      v("j'ai un frère", 'I have a brother', 'expression', 'avoir'),
      v('je suis iranien', 'I am Iranian', 'expression', 'être'),
      v('je suis ingénieur', 'I am an engineer', 'expression', 'être'),
      v('tu es là ?', 'are you there?', 'expression', 'être'),
      v('vous êtes', 'you are', 'expression', 'être')
    ],
    flashcards: [
      card('âge', 'avoir', 'j’ai 30 ans'),
      card('faim', 'avoir', ''),
      card('nationalité', 'être', ''),
      card('métier', 'être', 'sans article'),
      card('marié', 'être', ''),
      card('être là', 'tu es là', 'pas tu as')
    ],
    transcript: [
      line('J’ai 30 ans.', 'I am 30.', 'avoir'),
      line('Je suis iranien.', 'I am Iranian.', 'être'),
      line('J’ai faim.', 'I am hungry.', 'avoir'),
      line('Elle est infirmière.', 'She is a nurse.', 'être'),
      line('Je suis à la maison.', 'I am at home.', 'être'),
      line('Tu es là ?', 'Are you there?', 'correction'),
      line('Nous avons cours maintenant.', 'We have class now.', 'avoir'),
      line('Où êtes-vous ?', 'Where are you?', 'être')
    ],
    exam: [
      mc('Je ___ 20 ans.', ['suis', 'ai', 'es', 'vais'], 'B', ''),
      mc('Il ___ allemand.', ['a', 'est', 'ai', 'as'], 'B', ''),
      mc('Nous ___ faim.', ['sommes', 'avons', 'êtes', 'allez'], 'B', ''),
      mc('« Tu as ici ? »', ['correct', 'Tu es là ?', 'Tu as là', 'Vous avez ici'], 'B', 'message'),
      fill('Tu ___ un frère ?', 'as', 'avoir'),
      fill('Elle ___ infirmière.', 'est', 'être'),
      fill('J’___ soif.', 'ai', ''),
      fill('Vous ___ où ?', 'êtes|etes', 'être'),
      fill('Nous ___ en classe. (être)', 'sommes', ''),
      fill('Ils ___ allemands.', 'sont', ''),
      fill('Je ___ marié.', 'suis', 'statut'),
      fill('J’___ un cours à 18 h.', 'ai', 'dialogue verbes'),
      order('Remettez dans l’ordre.', "J'ai faim et j'ai soif.", ''),
      order('Remettez dans l’ordre.', 'Je suis ingénieur.', 'dialogue métiers'),
      write('Quatre phrases : âge, nationalité, faim, « où êtes-vous ».', "J'ai 30 ans. Je suis iranien. J'ai faim. Où êtes-vous ?", 'mix')
    ]
  },
  {
    slug: 'classe-drill-apostrophes',
    title: 'Atelier — les apostrophes',
    emoji: '✏️',
    order: 77,
    duration: '20 min',
    description: 'Point difficile : j’ai, je m’appelle, c’est, s’il, n’, l’, d’. Et les deux p de appeler.',
    tags: ['A1', 'classe', 'drill', 'apostrophe', 'sticky'],
    overview: `Devant une voyelle ou un h, on remplace la voyelle du petit mot par **'**.

✏️ j'ai · je m'appelle · c'est · s'il · n' · l'hôpital · d'où · qu'est-ce

*je suis* ne prend pas d’apostrophe. *appeler* a **deux p**.`,
    grammar: `## Formes du cours

- *je + ai* → **j'ai**
- *je + me + appelle* → **je m'appelle**
- *ce + est* → **c'est** · négation **ce n'est pas**
- *si + il* → **s'il** vous plaît / **s'il** te plaît
- *ne* devant voyelle → **n'** (*n'habite, n'ai, n'y a, n'allons*)
- *le / la* devant voyelle → **l'** (*l'hôpital, l'école, l'eau*)
- *je + me + habille* → **je m'habille**
- *D'où viens-tu ?* · *Qu'est-ce que c'est ?*

## Pas d’apostrophe

*je suis* · *tu es* · *elle a* (le pronom ne finit pas par e muet ici : *elle* ne s’élide pas dans ces phrases du cours).

## Deux p

*Je m'appelle*, pas *je m'apelle*. *vous vous appelez* (un seul l à *appelez*).`,
    examGuide: `Retapez la forme avec l’apostrophe. « Sil » et « Ca » sont les erreurs du groupe.`,
    notes: `Sources : présentation (sept.), guide des points difficiles, messages du 27 sept. et du 1er déc., verbes en -er.`,
    vocabulary: [
      v("j'ai", 'I have', 'expression', 'je + ai'),
      v("je m'appelle", 'my name is', 'expression', 'deux p'),
      v("c'est", 'it is', 'expression', 'ce + est'),
      v("s'il vous plaît", 'please', 'expression', 'si + il'),
      v("n'", 'ne + vowel', 'grammar', ''),
      v("l'hôpital", 'the hospital', 'noun', 'l’'),
      v("d'où", 'from where', 'expression', ''),
      v("qu'est-ce que", 'what', 'expression', '')
    ],
    flashcards: [
      card('je + ai', "j'ai", ''),
      card('je + me + appelle', "je m'appelle", 'deux p'),
      card('ce + est', "c'est", ''),
      card('si + il', "s'il", ''),
      card('ne + habite', "n'habite", ''),
      card('Sil vous plaît', "S'il vous plaît", 'message')
    ],
    transcript: [
      line("Je m'appelle Ali.", 'My name is Ali.', 'm’'),
      line("J'ai 30 ans.", 'I am 30.', 'j’'),
      line("C'est mon stylo.", 'It’s my pen.', 'c’'),
      line("Ce n'est pas mon stylo.", 'It isn’t my pen.', 'n’'),
      line("S'il vous plaît.", 'Please.', 's’'),
      line("D'où viens-tu ?", 'Where do you come from?', 'd’'),
      line("Qu'est-ce que c'est ?", 'What is it?', 'qu’'),
      line("Je m'habille à 10 h.", 'I get dressed at 10.', 'm’')
    ],
    exam: [
      mc('« appeler » :', ['apeler', 'appeler', 'appeller', 'apeller'], 'B', 'deux p'),
      mc('je + suis :', ["j'suis", 'je suis', "je s'uis", 'j suis'], 'B', 'pas d’apostrophe'),
      mc('Sil vous plaît →', ['Si il vous plaît', "S'il vous plaît", 'Sil vous plait', "C'il vous plaît"], 'B', 'message'),
      fill('Je ___ Ali. (s’appeler)', "m'appelle", ''),
      fill("J'___ faim.", 'ai', "j'ai"),
      fill("ce + est = ___", "c'est", ''),
      fill("Ce ___ est pas mon stylo. (n + apostrophe)", "n'", "n'est"),
      fill('la + école = ___ école', "l'", ''),
      fill('Je ___ à 10 h. (s’habiller)', "m'habille", ''),
      fill('___ viens-tu ?', "D'où|D’où", ''),
      order('Remettez dans l’ordre.', "S'il vous plaît, je m'appelle Ali.", ''),
      order('Corrigez « Je m’apelle ».', "Je m'appelle Ali.", 'deux p'),
      write("Écrivez trois formes avec apostrophe : j’ai, c’est, s’il vous plaît, dans une mini-phrase chacune.", "J'ai faim. C'est mon livre. S'il vous plaît.", 'trois apostrophes')
    ]
  }
];
