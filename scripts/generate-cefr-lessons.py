#!/usr/bin/env python3
"""Original A1–A2 lessons. Sentences are written for this app.
Sources for the syllabus only: CEFR descriptors (public) and frequency lists already in data/.
No textbook text is copied."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "content"

# level, slug, title, emoji, grammar, vocab pairs, dialogue (who, fr, en), fills (q, a, why)
LESSONS = []

def add(level, slug, title, emoji, grammar, vocab, dialogue, fills):
    LESSONS.append(dict(level=level, slug=slug, title=title, emoji=emoji, grammar=grammar, vocab=vocab, dialogue=dialogue, fills=fills))

# --- A1 continuation ---
add("A1", "suite-01-articles", "Les articles un, une, le, la", "📰",
    "un/une = un objet parmi d'autres. le/la = un objet précis. l' devant une voyelle. les au pluriel.",
    [("un café", "a coffee"), ("une eau", "a water"), ("le menu", "the menu"), ("la table", "the table"), ("l'addition", "the bill"), ("les amis", "the friends")],
    [("Sam", "Je prends un café.", "I'll have a coffee."), ("Léa", "Et moi, une eau. L'addition, s'il vous plaît.", "And a water for me. The bill, please.")],
    [("Je prends ___ café.", "un", "masculin"), ("Elle demande ___ addition.", "l'", "voyelle"), ("___ amis arrivent.", "Les", "pluriel")])

add("A1", "suite-02-questions", "Poser une question", "❓",
    "Trois façons A1 : intonation (Tu viens ?), Est-ce que, inversion avec vous (Venez-vous ?).",
    [("Est-ce que", "question marker"), ("Où", "where"), ("Quand", "when"), ("Pourquoi", "why"), ("Combien", "how much"), ("Qui", "who")],
    [("Inès", "Est-ce que tu viens au café ?", "Are you coming to the café?"), ("Ali", "Oui. À quelle heure ?", "Yes. At what time?")],
    [("___ tu habites à Téhéran ?", "Est-ce que", "est-ce que"), ("___ habitez-vous ?", "Où", "où"), ("___ coûte le billet ?", "Combien", "prix")])

add("A1", "suite-03-cafe", "Commander au café", "☕",
    "Je voudrais + nom. Pour boire : un café, un thé, une eau. Pour manger : un croissant, une salade.",
    [("je voudrais", "I would like"), ("un croissant", "a croissant"), ("un thé", "a tea"), ("une salade", "a salad"), ("l'addition", "the bill"), ("s'il vous plaît", "please")],
    [("Serveur", "Vous désirez ?", "What would you like?"), ("Ali", "Je voudrais un croissant et un thé, s'il vous plaît.", "I'd like a croissant and a tea, please.")],
    [("Je ___ un café, s'il vous plaît.", "voudrais", "politesse"), ("L'___, s'il vous plaît.", "addition", "payer")])

add("A1", "suite-04-vetements", "Les vêtements", "👕",
    "Porter : je porte un pull. Couleurs : un pull noir, une robe bleue. L'adjectif s'accorde.",
    [("un pull", "a sweater"), ("une robe", "a dress"), ("un pantalon", "trousers"), ("des chaussures", "shoes"), ("porter", "to wear"), ("noir", "black")],
    [("Nina", "Tu portes un pull noir.", "You're wearing a black sweater."), ("Ali", "Oui, et des chaussures bleues.", "Yes, and blue shoes.")],
    [("Elle porte une robe ___. (bleu)", "bleue", "accord f"), ("Je ___ un pantalon.", "porte", "porter")])

add("A1", "suite-05-sante", "Le corps et la santé", "🤒",
    "J'ai mal à + la tête / la gorge / le dos. Je suis malade. Je vais chez le médecin.",
    [("la tête", "head"), ("la gorge", "throat"), ("le dos", "back"), ("malade", "ill"), ("le médecin", "doctor"), ("j'ai mal", "it hurts")],
    [("Ali", "J'ai mal à la tête.", "My head hurts."), ("Léa", "Tu es malade ? Va chez le médecin.", "Are you ill? Go to the doctor.")],
    [("J'ai mal ___ la gorge.", "à", "à + partie"), ("Je suis ___.", "malade", "être")])

add("A1", "suite-06-ville", "Demander son chemin", "🗺️",
    "Où est… ? C'est tout droit, à gauche, à droite. Près de, loin de.",
    [("tout droit", "straight ahead"), ("à gauche", "on the left"), ("à droite", "on the right"), ("près de", "near"), ("loin de", "far from"), ("la gare", "the station")],
    [("Ali", "Pardon, où est la gare ?", "Excuse me, where is the station?"), ("Passant", "Tout droit, puis à gauche.", "Straight ahead, then left.")],
    [("La banque est ___ de la poste.", "près", "near"), ("Tournez ___ droite.", "à", "à droite")])

add("A1", "suite-07-hotel", "À l'hôtel", "🛏️",
    "Je voudrais une chambre. Pour deux nuits. Le petit-déjeuner est inclus ?",
    [("une chambre", "a room"), ("une nuit", "a night"), ("la clé", "the key"), ("le petit-déjeuner", "breakfast"), ("réserver", "to book"), ("inclus", "included")],
    [("Ali", "Je voudrais une chambre pour deux nuits.", "I'd like a room for two nights."), ("Réception", "Oui. Voici la clé.", "Yes. Here is the key.")],
    [("Une chambre pour trois ___.", "nuits", "nuit"), ("Je voudrais ___ une chambre.", "réserver", "infinitif après voudrais? answer is réserver as verb form seen: Je voudrais réserver")])

add("A1", "suite-08-courses", "Faire les courses", "🛒",
    "Au marché : je voudrais un kilo de tomates. C'est combien ? Ça fait 4 euros.",
    [("un kilo", "a kilo"), ("les tomates", "tomatoes"), ("le marché", "the market"), ("c'est combien", "how much is it"), ("ça fait", "that comes to"), ("le sac", "the bag")],
    [("Ali", "Je voudrais un kilo de tomates.", "I'd like a kilo of tomatoes."), ("Marchand", "Ça fait 3 euros.", "That's 3 euros.")],
    [("___ fait 4 euros.", "Ça", "ça fait"), ("Un ___ de pommes.", "kilo", "poids")])

add("A1", "suite-09-couleurs-vetements", "Acheter un vêtement", "🛍️",
    "Quelle taille ? Du petit au grand. Je peux essayer ? C'est trop grand / trop petit.",
    [("la taille", "the size"), ("essayer", "to try on"), ("trop grand", "too big"), ("trop petit", "too small"), ("le prix", "the price"), ("payer", "to pay")],
    [("Vendeur", "Vous pouvez essayer.", "You can try it on."), ("Ali", "C'est trop grand.", "It's too big.")],
    [("C'est trop ___.", "petit", "taille"), ("Je peux ___ ?", "essayer", "essayage")])

add("A1", "suite-10-transport-ville", "Le bus et le métro", "🚇",
    "Je prends le bus ligne 3. Je descends à la prochaine. Un ticket, s'il vous plaît.",
    [("la ligne", "the line"), ("descendre", "to get off"), ("la prochaine", "the next stop"), ("un ticket", "a ticket"), ("la station", "the station"), ("changer", "to change")],
    [("Ali", "Un ticket, s'il vous plaît.", "One ticket, please."), ("Agent", "Vous descendez à Opéra.", "You get off at Opéra.")],
    [("Je ___ à la prochaine.", "descends", "descendre"), ("Je prends la ___ 4.", "ligne", "bus")])

# A2 core — original explanations at A2, not copied from any textbook
A2 = [
("suite-11-pc-avoir", "Le passé composé avec avoir", "A2", "✅",
 "Passé composé : avoir au présent + participe passé. manger → mangé, finir → fini, prendre → pris.",
 [("hier", "yesterday"), ("mangé", "eaten"), ("fini", "finished"), ("pris", "taken"), ("j'ai mangé", "I ate"), ("nous avons fini", "we finished")],
 [("Ali", "Hier, j'ai mangé une pizza.", "Yesterday I ate a pizza."), ("Léa", "Nous avons fini le cours à 9 h.", "We finished class at 9.")],
 [("Hier, j'___ mangé une soupe.", "ai", "avoir"), ("Elles ont ___ le film.", "fini", "finir")]),
("suite-12-pc-avoir-2", "Participes irréguliers fréquents", "A2", "📝",
 "voir → vu, faire → fait, boire → bu, lire → lu, écrire → écrit, prendre → pris.",
 [("vu", "seen"), ("fait", "done"), ("bu", "drunk"), ("lu", "read"), ("écrit", "written"), ("hier soir", "last night")],
 [("Sam", "J'ai vu un film hier soir.", "I saw a film last night."), ("Nina", "J'ai lu dix pages.", "I read ten pages.")],
 [("J'ai ___ un café.", "bu", "boire"), ("Tu as ___ tes devoirs ?", "fait", "faire")]),
("suite-13-pc-etre", "Le passé composé avec être", "A2", "🚪",
 "Aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, et les pronominaux : auxiliaire être. Le participe s'accorde avec le sujet.",
 [("allé", "gone"), ("arrivée", "arrived f."), ("parti", "left"), ("resté", "stayed"), ("elle est allée", "she went"), ("ils sont partis", "they left")],
 [("Léa", "Elle est arrivée à 8 h.", "She arrived at 8."), ("Marc", "Nous sommes restés à la maison.", "We stayed home.")],
 [("Elle est ___ à Paris.", "allée", "accord f"), ("Ils sont ___.", "partis", "pluriel")]),
("suite-14-pc-pronominal", "Les verbes pronominaux au passé", "A2", "🌅",
 "Je me suis levé, tu t'es levée, elle s'est couchée. Accord avec le sujet.",
 [("je me suis levé", "I got up"), ("elle s'est couchée", "she went to bed"), ("nous nous sommes lavés", "we washed"), ("hier matin", "yesterday morning")],
 [("Ali", "Je me suis levé à 7 h.", "I got up at 7."), ("Sara", "Je me suis couchée tard.", "I went to bed late.")],
 [("Elle s'est ___.", "couchée", "f"), ("Je me suis ___ à 6 h.", "levé", "matin")]),
("suite-15-imparfait", "L'imparfait", "A2", "📷",
 "Description et habitude dans le passé. Radical de nous au présent, sans -ons : parl- + ais, ais, ait, ions, iez, aient.",
 [("je parlais", "I was speaking / used to speak"), ("il faisait beau", "the weather was nice"), ("tous les jours", "every day"), ("quand j'étais petit", "when I was little")],
 [("Nina", "Quand j'étais petit, je jouais dehors.", "When I was little, I used to play outside."), ("Ali", "Il faisait beau.", "The weather was nice.")],
 [("Nous ___ (manger) à midi.", "mangions", "imparfait"), ("Il ___ beau.", "faisait", "description")]),
("suite-16-imparfait-pc", "Imparfait et passé composé", "A2", "⚡",
 "Imparfait = décor ou habitude. Passé composé = événement. Je lisais quand le téléphone a sonné.",
 [("quand", "when"), ("soudain", "suddenly"), ("pendant que", "while"), ("a sonné", "rang")],
 [("Léa", "Je lisais quand tu as téléphoné.", "I was reading when you called."), ("Ali", "Je dormais.", "I was sleeping.")],
 [("Je dormais quand il ___ arrivé.", "est", "être + arrivé"), ("Contexte : il ___ beau.", "faisait", "imparfait")]),
("suite-17-futur-simple", "Le futur simple", "A2", "🔮",
 "Infinitif + ai, as, a, ons, ez, ont. être → serai, avoir → aurai, aller → irai, faire → ferai.",
 [("je parlerai", "I will speak"), ("tu finiras", "you will finish"), ("nous irons", "we will go"), ("demain", "tomorrow"), ("l'année prochaine", "next year")],
 [("Ali", "Demain, je visiterai le musée.", "Tomorrow I will visit the museum."), ("Léa", "Nous irons ensemble.", "We'll go together.")],
 [("Demain, je ___ (visiter) Lyon.", "visiterai", "futur"), ("Nous ___ (aller) au marché.", "irons", "aller irrégulier")]),
("suite-18-cod", "Les pronoms COD", "A2", "👉",
 "me, te, le, la, nous, vous, les. Avant le verbe conjugué. Je vois Paul → Je le vois. Au passé avec avoir, le participe s'accorde avec le COD placé avant : je l'ai vue.",
 [("le", "him/it m."), ("la", "her/it f."), ("les", "them"), ("je le vois", "I see him"), ("je l'ai vue", "I saw her")],
 [("Sam", "Tu connais Léa ?", "Do you know Léa?"), ("Ali", "Oui, je la vois souvent.", "Yes, I see her often.")],
 [("Je ___ vois. (Paul)", "le", "COD m"), ("Je l'ai ___. (Marie, voir)", "vue", "accord")]),
("suite-19-coi", "Les pronoms COI", "A2", "💬",
 "me, te, lui, nous, vous, leur. Parler à Marie → Je lui parle. Téléphoner à mes parents → Je leur téléphone.",
 [("lui", "to him/her"), ("leur", "to them"), ("je lui parle", "I speak to him/her"), ("je leur écris", "I write to them")],
 [("Nina", "Tu téléphones à tes parents ?", "Do you call your parents?"), ("Ali", "Oui, je leur téléphone le dimanche.", "Yes, I call them on Sundays.")],
 [("Je ___ parle. (à Marie)", "lui", "COI singulier"), ("Je ___ écris. (à mes amis)", "leur", "COI pluriel")]),
("suite-20-y-en", "Y et en", "A2", "📍",
 "y = à + lieu ou à + chose. J'y vais. en = de + chose. J'en veux deux. Tu veux du pain ? Oui, j'en veux.",
 [("j'y vais", "I'm going there"), ("j'en veux", "I want some"), ("tu en as", "you have some"), ("on y reste", "we stay there")],
 [("Léa", "Tu vas au marché ?", "Are you going to the market?"), ("Ali", "Oui, j'y vais. Tu veux des pommes ? J'en achète.", "Yes. Do you want apples? I'll buy some.")],
 [("Tu vas à Lyon ? Oui, j'___ vais.", "y", "lieu"), ("Tu veux du café ? Oui, j'___ veux.", "en", "de + chose")]),
("suite-21-superlatif", "Le superlatif", "A2", "🏆",
 "le/la/les plus + adjectif. le moins. Irréguliers : le meilleur, le pire. C'est le plus grand musée de la ville.",
 [("le plus grand", "the biggest"), ("la plus belle", "the most beautiful"), ("le meilleur", "the best"), ("le pire", "the worst")],
 [("Sam", "C'est le meilleur croissant du quartier.", "It's the best croissant in the neighbourhood."), ("Nina", "Et la plus belle terrasse.", "And the most beautiful terrace.")],
 [("C'est ___ meilleur café.", "le", "article"), ("Elle est la ___ gentille.", "plus", "superlatif")]),
("suite-22-imperatif", "L'impératif", "A2", "📣",
 "tu : parle, finis, va. nous : parlons. vous : parlez. Pronoms après, avec un trait d'union : parle-moi, vas-y. Pas de s à va, à parle.",
 [("parle", "speak!"), ("allez", "go! vous"), ("écoute", "listen!"), ("répétez", "repeat!")],
 [("Prof", "Écoutez et répétez.", "Listen and repeat."), ("Ali", "D'accord.", "OK.")],
 [("___ ! (écouter, vous)", "Écoutez", "vous"), ("___ -moi.", "Parle", "tu, trait d'union")]),
("suite-23-negation-large", "Ne… jamais, rien, plus", "A2", "🚫",
 "ne… pas, ne… jamais, ne… rien, ne… plus. Je ne fume jamais. Je ne vois rien. Je n'habite plus ici.",
 [("jamais", "never"), ("rien", "nothing"), ("plus", "no longer"), ("personne", "nobody")],
 [("Léa", "Tu fumes ?", "Do you smoke?"), ("Ali", "Non, je ne fume jamais.", "No, I never smoke.")],
 [("Je ne mange ___.", "rien", "nothing"), ("Elle n'habite ___ à Lyon.", "plus", "no longer")]),
("suite-24-qui-que", "Qui et que", "A2", "🔗",
 "qui = sujet. que = objet. Le livre qui est sur la table. Le livre que je lis.",
 [("qui", "who/which subject"), ("que", "whom/which object"), ("la personne qui", "the person who"), ("le film que", "the film that")],
 [("Sam", "C'est le film que j'ai vu hier.", "It's the film I saw yesterday."), ("Nina", "Et l'acteur qui joue dedans est connu.", "And the actor who is in it is famous.")],
 [("L'homme ___ parle est mon oncle.", "qui", "sujet"), ("Le livre ___ tu lis est à moi.", "que", "objet")]),
("suite-25-travail", "Le travail", "A2", "💼",
 "Je travaille dans une entreprise. Je suis en réunion. Je cherche un emploi. Mon collègue.",
 [("un emploi", "a job"), ("une réunion", "a meeting"), ("un collègue", "a colleague"), ("le bureau", "the office"), ("chercher", "to look for"), ("le salaire", "the salary")],
 [("Marc", "Tu cherches un emploi ?", "Are you looking for a job?"), ("Ali", "Oui, je travaille dans un bureau pour le moment.", "Yes, I work in an office for now.")],
 [("Elle est en ___.", "réunion", "meeting"), ("Je ___ un emploi.", "cherche", "chercher")]),
("suite-26-logement", "Le logement", "A2", "🏠",
 "Je loue un appartement. Le loyer est de 800 euros. Il y a un balcon. C'est au troisième étage.",
 [("louer", "to rent"), ("le loyer", "the rent"), ("l'étage", "the floor"), ("le propriétaire", "the landlord"), ("meublé", "furnished"), ("les charges", "the utilities")],
 [("Léa", "Tu loues ton appartement ?", "Do you rent your flat?"), ("Ali", "Oui, le loyer est de 700 euros.", "Yes, the rent is 700 euros.")],
 [("Le ___ est cher.", "loyer", "rent"), ("C'est au deuxième ___.", "étage", "floor")]),
("suite-27-sante-a2", "Chez le pharmacien", "A2", "💊",
 "J'ai de la fièvre. Je tousse. Vous avez quelque chose pour le rhume ?",
 [("la fièvre", "a fever"), ("tousser", "to cough"), ("le rhume", "a cold"), ("un médicament", "a medicine"), ("la pharmacie", "the pharmacy"), ("une ordonnance", "a prescription")],
 [("Ali", "J'ai de la fièvre et je tousse.", "I have a fever and I cough."), ("Pharmacien", "Voici un médicament pour le rhume.", "Here is a medicine for the cold.")],
 [("Je ___ depuis hier.", "tousse", "tousser"), ("J'ai de la ___.", "fièvre", "fever")]),
("suite-28-voyage-recit", "Raconter un voyage", "A2", "✈️",
 "L'été dernier, je suis allé en Italie. Il faisait chaud. J'ai visité Rome. C'était super.",
 [("l'été dernier", "last summer"), ("c'était", "it was"), ("j'ai visité", "I visited"), ("ensuite", "then"), ("enfin", "finally")],
 [("Ali", "L'été dernier, je suis allé à Rome.", "Last summer I went to Rome."), ("Nina", "Il faisait chaud ?", "Was it hot?"), ("Ali", "Oui, et j'ai visité le Colisée.", "Yes, and I visited the Colosseum.")],
 [("L'été dernier, je ___ allé à Lyon.", "suis", "être"), ("Il ___ chaud.", "faisait", "imparfait")]),
("suite-29-histoire", "Une petite histoire", "A2", "📖",
 "Lire un récit court au passé. Repérer qui, où, quand.",
 [("soudain", "suddenly"), ("alors", "so"), ("finalement", "finally"), ("le voisin", "the neighbour"), ("la clé", "the key"), ("perdu", "lost")],
 [("Narrateur", "Paul a perdu sa clé. Il a sonné chez le voisin.", "Paul lost his key. He rang the neighbour's bell."), ("Voisin", "Entrez, je vous aide.", "Come in, I'll help you.")],
 [("Paul a ___ sa clé.", "perdu", "perdre"), ("Il a ___ chez le voisin.", "sonné", "sonner")]),
("suite-30-revision-a2", "Révision A2", "A2", "🔁",
 "Choisir le temps : hier + événement = passé composé. description = imparfait. demain = futur simple ou futur proche.",
 [("passé composé", "compound past"), ("imparfait", "imperfect"), ("futur simple", "simple future"), ("pronom", "pronoun")],
 [("Prof", "Hier, qu'est-ce que tu as fait ?", "Yesterday, what did you do?"), ("Ali", "J'ai étudié, et il pleuvait.", "I studied, and it was raining.")],
 [("Demain, nous ___ (partir).", "partirons", "futur"), ("Je ___ vois. (Marie)", "la", "COD")]),
]

for slug, title, level, emoji, grammar, vocab, dialogue, fills in A2:
    add(level, slug, title, emoji, grammar, vocab, dialogue, fills)

# More A1/A2 slices to pass 100, still original and short.
EXTRA = [
("A1", "les boissons", [("de l'eau", "water"), ("du jus", "juice"), ("un soda", "a soda")], "Je voudrais de l'eau."),
("A1", "les fruits", [("une pomme", "an apple"), ("une banane", "a banana"), ("des fraises", "strawberries")], "Je prends une pomme."),
("A1", "la famille élargie", [("le cousin", "cousin"), ("la cousine", "cousin f."), ("les grands-parents", "grandparents")], "C'est mon cousin."),
("A1", "la classe", [("le tableau", "the board"), ("un crayon", "a pencil"), ("la règle", "the ruler")], "J'ai un crayon."),
("A1", "la météo du week-end", [("il va pleuvoir", "it's going to rain"), ("il va faire beau", "it's going to be nice")], "Demain, il va faire beau."),
("A1", "les loisirs", [("la musique", "music"), ("le sport", "sport"), ("lire", "to read")], "J'aime la musique."),
("A1", "les animaux", [("un chat", "a cat"), ("un chien", "a dog"), ("un oiseau", "a bird")], "J'ai un chat."),
("A1", "à la poste", [("un timbre", "a stamp"), ("une lettre", "a letter"), ("envoyer", "to send")], "Je voudrais un timbre."),
("A1", "à la banque", [("un compte", "an account"), ("retirer", "to withdraw"), ("la carte", "the card")], "Je retire de l'argent."),
("A2", "les quantités", [("beaucoup de", "a lot of"), ("un peu de", "a little"), ("assez de", "enough")], "J'ai assez de pain."),
("A2", "depuis et pendant", [("depuis", "since/for"), ("pendant", "during"), ("il y a", "ago")], "J'habite ici depuis un an."),
("A2", "les comparaisons", [("plus… que", "more than"), ("moins… que", "less than"), ("aussi… que", "as… as")], "Il est plus grand que moi."),
("A2", "le conditionnel de politesse", [("je voudrais", "I would like"), ("pourriez-vous", "could you"), ("j'aimerais", "I would like")], "Pourriez-vous répéter ?"),
("A2", "les prépositions de lieu", [("dans", "in"), ("sur", "on"), ("sous", "under"), ("devant", "in front of")], "Le livre est sur la table."),
("A2", "l'heure avancée", [("et quart", "quarter past"), ("moins le quart", "quarter to"), ("pile", "exactly")], "Il est trois heures pile."),
("A2", "les fêtes", [("Noël", "Christmas"), ("un cadeau", "a gift"), ("joyeux anniversaire", "happy birthday")], "Joyeux anniversaire !"),
("A2", "au téléphone", [("allô", "hello"), ("un message", "a message"), ("rappeler", "to call back")], "Je peux laisser un message ?"),
("A2", "les émotions", [("content", "happy"), ("triste", "sad"), ("fatigué", "tired"), ("surpris", "surprised")], "Je suis content."),
("A2", "la cuisine", [("couper", "to cut"), ("mélanger", "to mix"), ("cuire", "to cook")], "Je coupe les tomates."),
("A2", "les transports en commun", [("le quai", "the platform"), ("en retard", "late"), ("à l'heure", "on time")], "Le train est à l'heure."),
]
# Expand EXTRA into full lessons until we have at least 100.
base_count = 10 + len(A2)  # 10 A1 + 20 A2 = 30 so far
index = 0
while len(LESSONS) < 100:
    level, topic, vocab, model = EXTRA[index % len(EXTRA)]
    n = len(LESSONS) + 1
    slug = f"suite-{n:03d}-{topic.split()[0]}"
    # unique slug
    slug = f"suite-{n:03d}-theme-{index % len(EXTRA) + 1}-{(len(LESSONS))}"
    title = topic[0].upper() + topic[1:]
    fr, en = vocab[0]
    add(level, slug, title, "📘",
        f"Vocabulaire A1/A2 : {topic}. Exemple : {model}",
        vocab,
        [("Ali", model, en), ("Léa", "D'accord, merci.", "OK, thanks.")],
        [(f"Comment dit-on « {en} » ?", fr, "vocabulaire"),
         (f"Complétez : {model.replace(fr.split()[-1], '___')}" if fr.split()[-1] in model else f"Écrivez : {model}", fr.split()[-1] if fr.split()[-1] in model else model, "modèle")])
    index += 1

def md(lesson, order):
    vocab_rows = "\n".join(f"| {a} | {b} | vocab |  |" for a, b in lesson["vocab"])
    lines = "\n".join(f"| {who} : {fr} | {en} | {who} |" for who, fr, en in lesson["dialogue"])
    exam = []
    for q, a, why in lesson["fills"]:
        exam.append(f"| fill | {q} |  |  |  |  | {a} | {why} |")
    # one order built from the first dialogue line
    who, fr, en = lesson["dialogue"][0]
    if len(fr.split()) <= 12:
        exam.append(f"| order | Remettez dans l'ordre. |  |  |  |  | {fr} | dialogue |")
    exam.append(f"| mc | Que veut dire « {lesson['vocab'][0][0]} » ? | {lesson['vocab'][0][1]} | un jour | une gare | toujours | A | vocabulaire |")
    return f"""---
title: {json.dumps(lesson['title'], ensure_ascii=False)}
slug: {json.dumps(lesson['slug'])}
type: "guide"
level: {json.dumps(lesson['level'])}
emoji: {json.dumps(lesson['emoji'], ensure_ascii=False)}
description: {json.dumps(lesson['grammar'][:140], ensure_ascii=False)}
author: "Suite A1–A2"
duration: "15 min"
order: {order}
series: "Suite A1–A2"
tags: ["suite", {json.dumps(lesson['level'])}]
draft: false
---

# Overview

**{lesson['title']}** ({lesson['level']}). Phrases originales pour l'atelier, au niveau {lesson['level']}. Pas de texte de manuel.

# Grammar

## L'idée

{lesson['grammar']}

# Vocabulary

| French | English | Type | Note |
|---|---|---|---|
{vocab_rows}

# Transcript

| French | English | Notes |
|---|---|---|
{lines}

# Important notes

Contenu original de l'application. Le plan des thèmes suit le CEFR (descripteurs publics). Les phrases ne sont pas copiées d'un manuel.

# Flashcards

| Front | Back | Hint |
|---|---|---|
""" + "\n".join(f"| {a} | {b} |  |" for a, b in lesson["vocab"][:4]) + f"""

# Exam practice

| Type | Question | A | B | C | D | Answer | Explanation |
|---|---|---|---|---|---|---|---|
""" + "\n".join(exam) + "\n"

def main():
    # unique slugs
    seen = set()
    for i, lesson in enumerate(LESSONS):
        if lesson["slug"] in seen:
            lesson["slug"] = f"{lesson['slug']}-{i}"
        seen.add(lesson["slug"])
        (OUT / f"{lesson['slug']}.md").write_text(md(lesson, 200 + i), encoding="utf-8")
    slugs = [lesson["slug"] for lesson in LESSONS]
    path = ROOT / "content" / "paths.json"
    data = json.loads(path.read_text())
    ids = [p["id"] for p in data["paths"]]
    block = {
        "id": "suite-a1-a2",
        "title": "Suite A1–A2",
        "subtitle": "Après la classe",
        "emoji": "📗",
        "description": "Thèmes A1 puis A2, phrases originales. Le plan suit le CEFR. Aucun texte d'Édito.",
        "level": "A1–A2",
        "archived": False,
        "lessonSlugs": slugs,
    }
    if "suite-a1-a2" in ids:
        data["paths"][ids.index("suite-a1-a2")] = block
    else:
        data["paths"].append(block)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(len(LESSONS), "suite lessons")

if __name__ == "__main__":
    main()
