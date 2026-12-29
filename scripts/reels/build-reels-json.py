#!/usr/bin/env python3
"""Build assets/data/reels.json from curated YouTube ids and existing Tatoeba clips.

YouTube items store only ids, timestamps, topic, level, our glossary and our questions.
Caption text is never copied. Tatoeba sentences come from listen.json (CC BY 2.0 FR).
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LISTEN = json.loads((ROOT / "assets/data/listen.json").read_text())
OUT = ROOT / "assets/data/reels.json"

TOPICS = ["cafe", "travail", "logement", "voyage", "culture", "tcf"]

# Official Easy French embeds. Titles are public video titles, not captions.
YOUTUBE = [
    {
        "id": "yt-cafe-coffee",
        "videoId": "MBK7K1Xw3Lc",
        "start": 0,
        "end": 48,
        "topic": "cafe",
        "level": "A1",
        "title": "How to Order Coffee in a French Café",
        "glossary": [
            {"fr": "un café", "en": "a coffee / a café"},
            {"fr": "commander", "en": "to order"},
            {"fr": "s'il vous plaît", "en": "please"},
            {"fr": "l'addition", "en": "the bill"},
            {"fr": "un croissant", "en": "a croissant"},
            {"fr": "une terrasse", "en": "a terrace"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "De quoi parle cette vidéo ?", "hint": "What is this clip about?", "options": ["Commander un café", "Prendre le train", "Louer un appartement"], "answer": 0, "en": "Ordering a coffee.", "why": "The clip is a café order in slow French."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Où se passe la scène ?", "hint": "Where does the scene take place?", "options": ["Dans un café", "À la gare", "Chez le médecin"], "answer": 0, "en": "In a café.", "why": "The title and the setting are a French café."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "Que veut dire « commander » ?", "hint": "What does “commander” mean?", "options": ["to order", "to sleep", "to travel"], "answer": 0, "optLang": "en", "en": "to order", "why": "Commander is the verb used when you ask for a drink."},
        ],
    },
    {
        "id": "yt-cafe-interview",
        "videoId": "PjcbR7TxxF8",
        "start": 12,
        "end": 58,
        "topic": "cafe",
        "level": "A2",
        "title": "Job Interview in French: Getting Hired at Easy Coffee",
        "glossary": [
            {"fr": "un entretien", "en": "an interview"},
            {"fr": "embaucher", "en": "to hire"},
            {"fr": "un serveur", "en": "a waiter"},
            {"fr": "le travail", "en": "work"},
            {"fr": "un café", "en": "a café"},
            {"fr": "l'expérience", "en": "experience"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "Quel est le sujet de la vidéo ?", "hint": "What is the subject?", "options": ["Un entretien pour un café", "Une recette de gâteau", "Un match de foot"], "answer": 0, "en": "A job interview at a café.", "why": "The clip is a slow French job interview at Easy Coffee."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Le poste est dans quel lieu ?", "hint": "Where is the job?", "options": ["Dans un café", "Dans un hôpital", "Dans une école"], "answer": 0, "en": "In a café.", "why": "Easy Coffee is the café in the title."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Un entretien » ici, c'est…", "hint": "Here “un entretien” means…", "options": ["a job interview", "a train ticket", "a bedroom"], "answer": 0, "optLang": "en", "en": "a job interview", "why": "In this clip entretien means a job interview."},
        ],
    },
    {
        "id": "yt-cafe-terrace",
        "videoId": "v2whO4U3S34",
        "start": 8,
        "end": 52,
        "topic": "cafe",
        "level": "A2",
        "title": "Summer Drinks & Terrace Culture",
        "glossary": [
            {"fr": "une terrasse", "en": "a terrace"},
            {"fr": "une boisson", "en": "a drink"},
            {"fr": "l'été", "en": "summer"},
            {"fr": "frais", "en": "cold / fresh"},
            {"fr": "s'asseoir", "en": "to sit down"},
            {"fr": "dehors", "en": "outside"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "La vidéo parle surtout…", "hint": "The video is mainly about…", "options": ["des boissons en terrasse", "des devoirs de maths", "du ski"], "answer": 0, "en": "Terrace drinks.", "why": "The title is about summer drinks and terrace culture."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Quelle saison est liée à ce sujet ?", "hint": "Which season is tied to this topic?", "options": ["L'été", "L'hiver", "L'automne seulement"], "answer": 0, "en": "Summer.", "why": "The clip is about summer drinks."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Une boisson », c'est…", "hint": "“Une boisson” is…", "options": ["a drink", "a chair", "a street"], "answer": 0, "optLang": "en", "en": "a drink", "why": "Boisson means a drink."},
        ],
    },
    {
        "id": "yt-cafe-food",
        "videoId": "n8ToxrNbOAI",
        "start": 20,
        "end": 68,
        "topic": "cafe",
        "level": "A2",
        "title": "Conversations About Food (Breakfast, Picnic, Pastries)",
        "glossary": [
            {"fr": "le petit-déjeuner", "en": "breakfast"},
            {"fr": "un pique-nique", "en": "a picnic"},
            {"fr": "une pâtisserie", "en": "a pastry / pastry shop"},
            {"fr": "manger", "en": "to eat"},
            {"fr": "le pain", "en": "bread"},
            {"fr": "avoir faim", "en": "to be hungry"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "Les conversations portent sur…", "hint": "The conversations are about…", "options": ["la nourriture", "les impôts", "la météo spatiale"], "answer": 0, "en": "Food.", "why": "The title lists breakfast, picnic and pastries."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Quel repas du matin est cité dans le titre ?", "hint": "Which morning meal is in the title?", "options": ["Le petit-déjeuner", "Le dîner de gala", "Le goûter de minuit"], "answer": 0, "en": "Breakfast.", "why": "Breakfast is named in the public title."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Une pâtisserie », c'est…", "hint": "“Une pâtisserie” is…", "options": ["a pastry shop or a pastry", "a bus stop", "a library card"], "answer": 0, "optLang": "en", "en": "a pastry shop or a pastry", "why": "Pâtisserie is the shop or the pastry."},
        ],
    },
    {
        "id": "yt-travail-dreams",
        "videoId": "T_vJquJ-2LM",
        "start": 10,
        "end": 55,
        "topic": "travail",
        "level": "A2",
        "title": "Jobs in French: Childhood Dreams vs. Reality",
        "glossary": [
            {"fr": "un métier", "en": "a job / occupation"},
            {"fr": "un rêve", "en": "a dream"},
            {"fr": "enfant", "en": "child"},
            {"fr": "la réalité", "en": "reality"},
            {"fr": "travailler", "en": "to work"},
            {"fr": "devenir", "en": "to become"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "Les personnes parlent…", "hint": "People talk about…", "options": ["de leurs métiers", "de leurs animaux marins", "de la Bourse"], "answer": 0, "en": "Their jobs.", "why": "The clip asks about jobs, childhood dreams and real work."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Le contraste du titre oppose le rêve d'enfant et…", "hint": "The title contrasts a childhood dream with…", "options": ["la réalité", "la lune", "un dessert"], "answer": 0, "en": "Reality.", "why": "The public title is Childhood Dreams vs. Reality."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Un métier », c'est…", "hint": "“Un métier” is…", "options": ["an occupation", "a colour", "a river"], "answer": 0, "optLang": "en", "en": "an occupation", "why": "Métier means a job or trade."},
        ],
    },
    {
        "id": "yt-travail-jobs",
        "videoId": "IxHvEOgIkGg",
        "start": 6,
        "end": 50,
        "topic": "travail",
        "level": "A2",
        "title": "Jobs and Occupations: Vocabulary and Real Conversations",
        "glossary": [
            {"fr": "un travail", "en": "a job"},
            {"fr": "un collègue", "en": "a colleague"},
            {"fr": "un bureau", "en": "an office / a desk"},
            {"fr": "chercher", "en": "to look for"},
            {"fr": "gagner", "en": "to earn"},
            {"fr": "un salaire", "en": "a salary"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "Cette leçon en rue porte sur…", "hint": "This street lesson is about…", "options": ["les métiers", "les volcans", "les timbres"], "answer": 0, "en": "Jobs.", "why": "The title is Jobs and Occupations."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "On entend surtout du vocabulaire de…", "hint": "You mainly hear vocabulary about…", "options": ["travail", "jardinage lunaire", "plongée"], "answer": 0, "en": "Work.", "why": "The clip teaches job vocabulary in real conversations."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Un collègue », c'est…", "hint": "“Un collègue” is…", "options": ["a colleague", "a suitcase", "a cloud"], "answer": 0, "optLang": "en", "en": "a colleague", "why": "Collègue means a co-worker."},
        ],
    },
    {
        "id": "yt-travail-interview",
        "videoId": "cxl-necIvrA",
        "start": 5,
        "end": 50,
        "topic": "travail",
        "level": "A1",
        "title": "French Job Interview | Super Easy French 86",
        "glossary": [
            {"fr": "un entretien", "en": "an interview"},
            {"fr": "bonjour", "en": "hello"},
            {"fr": "je m'appelle", "en": "my name is"},
            {"fr": "pourquoi", "en": "why"},
            {"fr": "ce poste", "en": "this position"},
            {"fr": "merci", "en": "thank you"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "La scène est…", "hint": "The scene is…", "options": ["un entretien d'embauche", "un cours de natation", "une visite au zoo"], "answer": 0, "en": "A job interview.", "why": "The title is French Job Interview."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Le niveau annoncé est…", "hint": "The advertised level is…", "options": ["très facile", "uniquement C2", "sans paroles"], "answer": 0, "en": "Very easy.", "why": "The series is Super Easy French."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Ce poste » veut dire…", "hint": "“Ce poste” means…", "options": ["this job / this position", "this stamp", "this soup"], "answer": 0, "optLang": "en", "en": "this job / this position", "why": "In a job interview, poste means the position."},
        ],
    },
    {
        "id": "yt-logement-11",
        "videoId": "aADdGa75fbw",
        "start": 15,
        "end": 60,
        "topic": "logement",
        "level": "B1",
        "title": "Paris by The Locals: What To See in The 11th Arrondissement?",
        "glossary": [
            {"fr": "un quartier", "en": "a neighbourhood"},
            {"fr": "habiter", "en": "to live"},
            {"fr": "un arrondissement", "en": "a city district"},
            {"fr": "un voisin", "en": "a neighbour"},
            {"fr": "un commerce", "en": "a shop"},
            {"fr": "chez moi", "en": "at my place"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 2, "stem": "Les habitants parlent de…", "hint": "Residents talk about…", "options": ["leur quartier à Paris", "une recette secrète", "un match de tennis"], "answer": 0, "en": "Their Paris neighbourhood.", "why": "The clip asks locals about the 11th arrondissement."},
            {"id": "d", "type": "choose", "tier": 2, "stem": "Quel arrondissement est au centre ?", "hint": "Which district is the focus?", "options": ["Le 11e", "Le 1er uniquement", "Aucun, c'est Lyon"], "answer": 0, "en": "The 11th.", "why": "The public title names the 11th arrondissement."},
            {"id": "m", "type": "meaning", "tier": 2, "stem": "« Un quartier », c'est…", "hint": "“Un quartier” is…", "options": ["a neighbourhood", "a suitcase", "a verb tense"], "answer": 0, "optLang": "en", "en": "a neighbourhood", "why": "Quartier means neighbourhood."},
        ],
    },
    {
        "id": "yt-logement-17",
        "videoId": "vKyMMWExyks",
        "start": 12,
        "end": 56,
        "topic": "logement",
        "level": "B1",
        "title": "What To See in the 17th Arrondissement - Paris by the Locals",
        "glossary": [
            {"fr": "visiter", "en": "to visit"},
            {"fr": "un parc", "en": "a park"},
            {"fr": "près de", "en": "near"},
            {"fr": "habiter", "en": "to live"},
            {"fr": "la rue", "en": "the street"},
            {"fr": "le quartier", "en": "the neighbourhood"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 2, "stem": "On demande aux passants…", "hint": "Passers-by are asked…", "options": ["ce qu'il faut voir dans le 17e", "comment réparer un vélo", "le prix de l'or"], "answer": 0, "en": "What to see in the 17th.", "why": "The title is What To See in the 17th Arrondissement."},
            {"id": "d", "type": "choose", "tier": 2, "stem": "La ville est…", "hint": "The city is…", "options": ["Paris", "Tokyo", "Montréal"], "answer": 0, "en": "Paris.", "why": "The series is Paris by the Locals."},
            {"id": "m", "type": "meaning", "tier": 2, "stem": "« Habiter », c'est…", "hint": "“Habiter” means…", "options": ["to live (somewhere)", "to fly", "to paint"], "answer": 0, "optLang": "en", "en": "to live (somewhere)", "why": "Habiter means to live in a place."},
        ],
    },
    {
        "id": "yt-voyage-dream",
        "videoId": "fJlGBC7OviQ",
        "start": 8,
        "end": 52,
        "topic": "voyage",
        "level": "A2",
        "title": "French People Reveal Their Dream Vacation Destinations",
        "glossary": [
            {"fr": "les vacances", "en": "holidays"},
            {"fr": "un voyage", "en": "a trip"},
            {"fr": "partir", "en": "to leave"},
            {"fr": "la mer", "en": "the sea"},
            {"fr": "un pays", "en": "a country"},
            {"fr": "rêver", "en": "to dream"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "Les passants parlent…", "hint": "People talk about…", "options": ["de destinations de vacances", "de leurs impôts", "de chimie"], "answer": 0, "en": "Holiday destinations.", "why": "The title is about dream vacation destinations."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Le thème est…", "hint": "The theme is…", "options": ["le voyage", "la dentisterie", "l'astronomie"], "answer": 0, "en": "Travel.", "why": "Vacation destinations are a travel topic."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Les vacances », c'est…", "hint": "“Les vacances” means…", "options": ["holidays", "homework", "a headache"], "answer": 0, "optLang": "en", "en": "holidays", "why": "Vacances means holidays."},
        ],
    },
    {
        "id": "yt-culture-mistakes",
        "videoId": "nDCVXdenDII",
        "start": 10,
        "end": 55,
        "topic": "culture",
        "level": "B1",
        "title": "Cultural Mistakes to Avoid in France",
        "glossary": [
            {"fr": "une erreur", "en": "a mistake"},
            {"fr": "poli", "en": "polite"},
            {"fr": "bonjour", "en": "hello"},
            {"fr": "la culture", "en": "culture"},
            {"fr": "éviter", "en": "to avoid"},
            {"fr": "en France", "en": "in France"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 2, "stem": "La vidéo prévient contre…", "hint": "The video warns against…", "options": ["des erreurs culturelles", "des pannes de train", "des virus informatiques"], "answer": 0, "en": "Cultural mistakes.", "why": "The title is Cultural Mistakes to Avoid in France."},
            {"id": "d", "type": "choose", "tier": 2, "stem": "Le pays concerné est…", "hint": "The country is…", "options": ["la France", "le Japon", "le Brésil"], "answer": 0, "en": "France.", "why": "The title names France."},
            {"id": "m", "type": "meaning", "tier": 2, "stem": "« Éviter », c'est…", "hint": "“Éviter” means…", "options": ["to avoid", "to cook", "to sing"], "answer": 0, "optLang": "en", "en": "to avoid", "why": "Éviter means to avoid."},
        ],
    },
    {
        "id": "yt-culture-season",
        "videoId": "uHufTcchpW0",
        "start": 6,
        "end": 50,
        "topic": "culture",
        "level": "A2",
        "title": "What's Your Favourite Season?",
        "glossary": [
            {"fr": "une saison", "en": "a season"},
            {"fr": "préféré", "en": "favourite"},
            {"fr": "l'hiver", "en": "winter"},
            {"fr": "le printemps", "en": "spring"},
            {"fr": "l'été", "en": "summer"},
            {"fr": "l'automne", "en": "autumn"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "On demande aux gens…", "hint": "People are asked…", "options": ["leur saison préférée", "leur code secret", "leur pointure"], "answer": 0, "en": "Their favourite season.", "why": "The title is What's Your Favourite Season?"},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Combien de saisons y a-t-il dans l'année scolaire ici ?", "hint": "How many seasons are in the school year here?", "options": ["Quatre", "Une", "Douze"], "answer": 0, "en": "Four.", "why": "French school vocabulary uses four seasons."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Le printemps », c'est…", "hint": "“Le printemps” is…", "options": ["spring", "midnight", "a spoon"], "answer": 0, "optLang": "en", "en": "spring", "why": "Printemps means spring."},
        ],
    },
    {
        "id": "yt-culture-protest",
        "videoId": "kSOeK-1fppY",
        "start": 14,
        "end": 58,
        "topic": "culture",
        "level": "B1",
        "title": "Why Are the French Protesting?",
        "glossary": [
            {"fr": "manifester", "en": "to protest / demonstrate"},
            {"fr": "une manifestation", "en": "a protest"},
            {"fr": "pourquoi", "en": "why"},
            {"fr": "la rue", "en": "the street"},
            {"fr": "les gens", "en": "people"},
            {"fr": "demander", "en": "to ask"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 2, "stem": "Le reportage se passe…", "hint": "The report takes place…", "options": ["lors d'une manifestation", "dans une piscine", "dans un laboratoire"], "answer": 0, "en": "At a demonstration.", "why": "The title asks people at a demonstration why the French protest."},
            {"id": "d", "type": "choose", "tier": 2, "stem": "La question principale est…", "hint": "The main question is…", "options": ["Pourquoi manifester ?", "Comment nager ?", "Où dormir ?"], "answer": 0, "en": "Why protest?", "why": "The public title is Why Are the French Protesting?"},
            {"id": "m", "type": "meaning", "tier": 2, "stem": "« Une manifestation », c'est…", "hint": "“Une manifestation” is…", "options": ["a protest", "a sandwich", "a password"], "answer": 0, "optLang": "en", "en": "a protest", "why": "Manifestation means a demonstration."},
        ],
    },
    {
        "id": "yt-culture-friend",
        "videoId": "og9R-J6bduk",
        "start": 8,
        "end": 52,
        "topic": "culture",
        "level": "B1",
        "title": "The French Describe Their Best Friend",
        "glossary": [
            {"fr": "un ami", "en": "a friend"},
            {"fr": "meilleur", "en": "best"},
            {"fr": "gentil", "en": "kind"},
            {"fr": "drôle", "en": "funny"},
            {"fr": "depuis", "en": "since / for"},
            {"fr": "ensemble", "en": "together"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 2, "stem": "Les personnes décrivent…", "hint": "People describe…", "options": ["leur meilleur ami", "leur voiture", "leur mot de passe"], "answer": 0, "en": "Their best friend.", "why": "The title is The French Describe Their Best Friend."},
            {"id": "d", "type": "choose", "tier": 2, "stem": "Le niveau indiqué est…", "hint": "The stated level is…", "options": ["B1", "uniquement débutant A0", "sans audio"], "answer": 0, "en": "B1.", "why": "The title marks B1 listening comprehension."},
            {"id": "m", "type": "meaning", "tier": 2, "stem": "« Drôle » veut souvent dire…", "hint": "“Drôle” often means…", "options": ["funny", "frozen", "empty"], "answer": 0, "optLang": "en", "en": "funny", "why": "Drôle commonly means funny."},
        ],
    },
    {
        "id": "yt-tcf-names",
        "videoId": "PPj7Z1y3oVU",
        "start": 0,
        "end": 45,
        "topic": "tcf",
        "level": "A1",
        "title": "Asking Parisians About Their First Names",
        "glossary": [
            {"fr": "un prénom", "en": "a first name"},
            {"fr": "comment", "en": "how"},
            {"fr": "tu t'appelles", "en": "your name is"},
            {"fr": "moi", "en": "me"},
            {"fr": "enchanté", "en": "nice to meet you"},
            {"fr": "Paris", "en": "Paris"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "On pose une question sur…", "hint": "The question is about…", "options": ["les prénoms", "les volcans", "les impôts"], "answer": 0, "en": "First names.", "why": "The short asks Parisians about their first names."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "La ville est…", "hint": "The city is…", "options": ["Paris", "Oslo", "Lima"], "answer": 0, "en": "Paris.", "why": "The title says Parisians."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Un prénom », c'est…", "hint": "“Un prénom” is…", "options": ["a first name", "a surname only", "a bus number"], "answer": 0, "optLang": "en", "en": "a first name", "why": "Prénom means first name."},
        ],
    },
    {
        "id": "yt-tcf-questions",
        "videoId": "695ludBa7sc",
        "start": 5,
        "end": 50,
        "topic": "tcf",
        "level": "A1",
        "title": "9 Beginner Questions to Get to Know Someone in French",
        "glossary": [
            {"fr": "une question", "en": "a question"},
            {"fr": "connaître", "en": "to know (someone)"},
            {"fr": "d'où", "en": "from where"},
            {"fr": "quel âge", "en": "how old"},
            {"fr": "aimer", "en": "to like"},
            {"fr": "répondre", "en": "to answer"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "La vidéo enseigne…", "hint": "The video teaches…", "options": ["des questions pour faire connaissance", "la physique nucléaire", "le code de la route lunaire"], "answer": 0, "en": "Questions to get to know someone.", "why": "The title is 9 Beginner Questions to Get to Know Someone."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Combien de questions le titre annonce-t-il ?", "hint": "How many questions does the title announce?", "options": ["Neuf", "Deux", "Cinquante"], "answer": 0, "en": "Nine.", "why": "The public title says 9 beginner questions."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Répondre », c'est…", "hint": "“Répondre” means…", "options": ["to answer", "to sleep", "to fly"], "answer": 0, "optLang": "en", "en": "to answer", "why": "Répondre means to answer."},
        ],
    },
    {
        "id": "yt-tcf-doing",
        "videoId": "5r1yJ3BKkFA",
        "start": 10,
        "end": 54,
        "topic": "tcf",
        "level": "B1",
        "title": "We Asked The French How They Are Doing",
        "glossary": [
            {"fr": "ça va", "en": "how are you / it's going"},
            {"fr": "comment", "en": "how"},
            {"fr": "aujourd'hui", "en": "today"},
            {"fr": "fatigué", "en": "tired"},
            {"fr": "content", "en": "happy"},
            {"fr": "merci", "en": "thank you"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 2, "stem": "On demande aux gens…", "hint": "People are asked…", "options": ["comment ils vont", "leur numéro de carte", "la capitale du Pérou"], "answer": 0, "en": "How they are doing.", "why": "The title is We Asked The French How They Are Doing."},
            {"id": "d", "type": "choose", "tier": 2, "stem": "C'est une question de…", "hint": "This is a question of…", "options": ["conversation quotidienne", "chimie", "jardinage spatial"], "answer": 0, "en": "Everyday conversation.", "why": "Asking how someone is is everyday talk, useful for TCF speaking."},
            {"id": "m", "type": "meaning", "tier": 2, "stem": "« Fatigué » veut dire…", "hint": "“Fatigué” means…", "options": ["tired", "hungry only", "early"], "answer": 0, "optLang": "en", "en": "tired", "why": "Fatigué means tired."},
        ],
    },
    {
        "id": "yt-tcf-likes",
        "videoId": "GP7NNcgK8H4",
        "start": 8,
        "end": 52,
        "topic": "tcf",
        "level": "A1",
        "title": "How to Talk About What You Like in French",
        "glossary": [
            {"fr": "aimer", "en": "to like / love"},
            {"fr": "j'aime", "en": "I like"},
            {"fr": "je n'aime pas", "en": "I don't like"},
            {"fr": "préférer", "en": "to prefer"},
            {"fr": "aussi", "en": "also"},
            {"fr": "beaucoup", "en": "a lot"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "On apprend à parler…", "hint": "You learn to talk about…", "options": ["de ce qu'on aime", "de la Bourse", "des dinosaures"], "answer": 0, "en": "What you like.", "why": "The title is How to Talk About What You Like."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Le verbe clé est…", "hint": "The key verb is…", "options": ["aimer", "neiger", "conduire un train"], "answer": 0, "en": "Aimer.", "why": "Likes and dislikes use aimer."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Beaucoup » veut dire…", "hint": "“Beaucoup” means…", "options": ["a lot", "never", "yesterday"], "answer": 0, "optLang": "en", "en": "a lot", "why": "Beaucoup means a lot."},
        ],
    },
    {
        "id": "yt-tcf-beginners",
        "videoId": "LXR7Z8oG7w8",
        "start": 30,
        "end": 78,
        "topic": "tcf",
        "level": "A1",
        "title": "Learn French in 30 Minutes: Slow French for Absolute Beginners",
        "glossary": [
            {"fr": "bonjour", "en": "hello"},
            {"fr": "merci", "en": "thank you"},
            {"fr": "oui", "en": "yes"},
            {"fr": "non", "en": "no"},
            {"fr": "s'il vous plaît", "en": "please"},
            {"fr": "au revoir", "en": "goodbye"},
        ],
        "qs": [
            {"id": "g", "type": "gist", "tier": 1, "stem": "Cette vidéo s'adresse…", "hint": "This video is aimed at…", "options": ["aux grands débutants", "aux pilotes de ligne", "aux chirurgiens"], "answer": 0, "en": "Absolute beginners.", "why": "The title says Slow French for Absolute Beginners."},
            {"id": "d", "type": "choose", "tier": 1, "stem": "Le débit annoncé est…", "hint": "The advertised pace is…", "options": ["lent", "très rapide seulement", "sans voix"], "answer": 0, "en": "Slow.", "why": "The title says Slow French."},
            {"id": "m", "type": "meaning", "tier": 1, "stem": "« Au revoir » veut dire…", "hint": "“Au revoir” means…", "options": ["goodbye", "please sit", "good night only"], "answer": 0, "optLang": "en", "en": "goodbye", "why": "Au revoir means goodbye."},
        ],
    },
]


def q_audio(stem, hint, options, answer, why, qid, level):
    item = {
        "id": qid,
        "type": "gist" if qid == "g" else ("meaning" if qid == "m" else "choose"),
        "tier": 1 if level == "A1" else 2,
        "stem": stem,
        "hint": hint,
        "options": options,
        "answer": answer,
        "why": why,
        "en": hint,
    }
    if qid == "m":
        item["optLang"] = "en"
    return item


AUDIO = [
    ("tat-a1-2-08", "cafe", "A1", "🍵", "Un thé préparé",
     [q_audio("Qu'est-ce qui a été préparé ?", "What was prepared?", ["du thé", "un train", "un lit"], 0, "On entend : « J'ai préparé du thé. »", "g", "A1"),
      q_audio("La phrase parle…", "The sentence is about…", ["d'une boisson", "d'un animal", "d'un pays"], 0, "Le thé est une boisson.", "d", "A1"),
      q_audio("« Du thé », c'est…", "“Du thé” is…", ["some tea", "some snow", "some paper"], 0, "Thé means tea.", "m", "A1")]),
    ("tat-a1-3-01", "cafe", "A1", "🍺", "La bière est bonne",
     [q_audio("Que dit-on de la bière ?", "What is said about the beer?", ["Elle est bonne", "Elle est bleue", "Elle est fermée"], 0, "On entend : « La bière est bonne. »", "g", "A1"),
      q_audio("La boisson citée est…", "The drink named is…", ["la bière", "le lait de coco spatial", "l'eau de mer"], 0, "La phrase nomme la bière.", "d", "A1"),
      q_audio("« Bonne » ici veut dire…", "Here “bonne” means…", ["good", "late", "empty"], 0, "Bonne is the feminine of bon.", "m", "A1")]),
    ("tat-a1-3-08", "cafe", "A1", "🍽️", "Apporte à manger",
     [q_audio("Que demande-t-on ?", "What is requested?", ["À manger", "Un billet d'avion", "Un dictionnaire"], 0, "On entend : « Apporte à manger. »", "g", "A1"),
      q_audio("On parle de…", "This is about…", ["nourriture", "météo", "musique"], 0, "Manger = food.", "d", "A1"),
      q_audio("« Apporte » veut dire…", "“Apporte” means…", ["bring", "sleep", "hide"], 0, "Apporter = to bring.", "m", "A1")]),
    ("tat-nc-a2-3-01", "cafe", "A2", "🍰", "Un peu de gâteau",
     [q_audio("Que veut d'abord la personne ?", "What does the person want first?", ["manger un peu de gâteau", "partir en fusée", "fermer la gare"], 0, "On entend : « D'abord, je veux manger un peu de gâteau. »", "g", "A2"),
      q_audio("Le gâteau est…", "The cake is…", ["à manger", "un moyen de transport", "un outil"], 0, "Gâteau is food.", "d", "A2"),
      q_audio("« D'abord » veut dire…", "“D'abord” means…", ["first", "never", "under"], 0, "D'abord = first.", "m", "A2")]),
    ("tat-nc-a2-4-02", "cafe", "A2", "🍞", "Une tranche de pain",
     [q_audio("Que demande-t-on ?", "What is asked for?", ["une tranche de pain", "une clé de voiture", "un billet"], 0, "On entend : « Peux-tu me donner une tranche de pain ? »", "g", "A2"),
      q_audio("« Une tranche », c'est…", "“Une tranche” is…", ["a slice", "a mountain", "a week"], 0, "Tranche = slice.", "d", "A2"),
      q_audio("« Pain » veut dire…", "“Pain” means…", ["bread", "pain in English", "rain"], 0, "In French pain means bread.", "m", "A2")]),
    ("tat-nc-a2-2-01", "cafe", "A2", "💧", "Seulement de l'eau",
     [q_audio("Que propose-t-on comme boisson ?", "Which drink is mentioned?", ["de l'eau", "un café glacé spatial", "du sable"], 0, "On entend : « Vous êtes sûrs de ne vouloir que de l'eau ? »", "g", "A2"),
      q_audio("« Que de l'eau » veut dire…", "“Que de l'eau” means…", ["only water", "no water", "hot soup"], 0, "Ne… que = only.", "d", "A2"),
      q_audio("« Eau » veut dire…", "“Eau” means…", ["water", "fire", "wood"], 0, "Eau = water.", "m", "A2")]),
    ("tat-a1-1-02", "travail", "A1", "👩‍🏫", "Enseignant et travail",
     [q_audio("Quel métier est nommé ?", "Which job is named?", ["enseignant", "pilote", "boulanger"], 0, "On entend : « Je suis enseignant en français. »", "g", "A1"),
      q_audio("La personne est aussi…", "The person is also…", ["en train de travailler", "à la plage", "endormie"], 0, "On entend : « Je suis en train de travailler. »", "d", "A1"),
      q_audio("« Travailler » veut dire…", "“Travailler” means…", ["to work", "to swim", "to sing"], 0, "Travailler = to work.", "m", "A1")]),
    ("tat-a1-3-07", "travail", "A1", "💼", "C'est mon métier",
     [q_audio("De quoi parle la première phrase ?", "What is the first sentence about?", ["un métier", "un dessert", "un animal"], 0, "On entend : « C'est mon métier. »", "g", "A1"),
      q_audio("« Mon métier », c'est…", "“Mon métier” is…", ["my job", "my hat", "my river"], 0, "Métier = job.", "d", "A1"),
      q_audio("« Métier » veut dire…", "“Métier” means…", ["occupation", "colour", "season"], 0, "Métier = occupation.", "m", "A1")]),
    ("tat-a1-4-06", "travail", "A1", "✅", "J'ai été engagé",
     [q_audio("Que dit la personne sur le travail ?", "What does the person say about work?", ["Elle a été engagée", "Elle a perdu un chat", "Elle a pris le bus"], 0, "On entend : « J'ai été engagé. »", "g", "A1"),
      q_audio("« Engagé » ici veut dire…", "Here “engagé” means…", ["hired", "asleep", "lost"], 0, "Être engagé = to be hired.", "d", "A1"),
      q_audio("« En retard » veut dire…", "“En retard” means…", ["late", "early", "happy"], 0, "On entend aussi « Tu es en retard. »", "m", "A1")]),
    ("tat-nc-a2-1-02", "travail", "A2", "🤒", "Pas pu aller travailler",
     [q_audio("Pourquoi la personne n'est pas allée travailler ?", "Why didn't the person go to work?", ["parce qu'elle était malade", "parce qu'il neigeait des bonbons", "parce que c'était un concert"], 0, "On entend : « Je n'ai pas pu aller travailler parce que j'étais malade. »", "g", "A2"),
      q_audio("« Malade » veut dire…", "“Malade” means…", ["ill", "rich", "early"], 0, "Malade = ill.", "d", "A2"),
      q_audio("« Travailler » veut dire…", "“Travailler” means…", ["to work", "to dance", "to paint"], 0, "Travailler = to work.", "m", "A2")]),
    ("tat-nc-a2-1-07", "travail", "A2", "📅", "Je travaille tous les jours",
     [q_audio("Quand la personne travaille-t-elle ?", "When does the person work?", ["tous les jours sauf le dimanche", "seulement en juillet", "jamais"], 0, "On entend : « Je travaille tous les jours sauf le dimanche. »", "g", "A2"),
      q_audio("Le jour de repos nommé est…", "The named day off is…", ["dimanche", "lundi", "mardi"], 0, "Sauf le dimanche.", "d", "A2"),
      q_audio("« Sauf » veut dire…", "“Sauf” means…", ["except", "always", "under"], 0, "Sauf = except.", "m", "A2")]),
    ("tat-a1-2-01", "logement", "A1", "🏠", "À la maison ?",
     [q_audio("Que demande-t-on ?", "What is asked?", ["si vous êtes à la maison", "si vous avez un avion", "si vous aimez le ski"], 0, "On entend : « Êtes-vous à la maison ? »", "g", "A1"),
      q_audio("« La maison », c'est…", "“La maison” is…", ["the house", "the train", "the cloud"], 0, "Maison = house.", "d", "A1"),
      q_audio("« Autour de vous » veut dire…", "“Autour de vous” means…", ["around you", "under the sea", "next year"], 0, "On entend aussi « Regardez autour de vous. »", "m", "A1")]),
    ("tat-a1-4-07", "logement", "A1", "🚪", "Venez chez moi",
     [q_audio("Où invite-t-on les gens ?", "Where are people invited?", ["chez moi", "à la gare", "au musée"], 0, "On entend : « Venez chez moi ! »", "g", "A1"),
      q_audio("« Chez moi » veut dire…", "“Chez moi” means…", ["at my place", "at school", "in the sky"], 0, "Chez moi = at my home.", "d", "A1"),
      q_audio("« Venez » veut dire…", "“Venez” means…", ["come", "sleep", "hide"], 0, "Venez = come (vous).", "m", "A1")]),
    ("tat-a2-2-05", "logement", "A2", "🏡", "Acheter une maison",
     [q_audio("Que veut-on acheter ?", "What do they want to buy?", ["une maison", "un bateau", "un piano"], 0, "On entend : « Nous voulons acheter une maison à Boston. »", "g", "A2"),
      q_audio("La ville nommée est…", "The named city is…", ["Boston", "Lyon", "Osaka"], 0, "La phrase nomme Boston.", "d", "A2"),
      q_audio("« Acheter » veut dire…", "“Acheter” means…", ["to buy", "to sell", "to lend"], 0, "Acheter = to buy.", "m", "A2")]),
    ("tat-nc-a1-4-07", "logement", "A1", "📷", "La porte ouverte",
     [q_audio("Qu'est-ce qui est resté ouvert ?", "What was left open?", ["la porte", "la valise", "le livre"], 0, "On entend : « J'ai laissé la porte ouverte. »", "g", "A1"),
      q_audio("« Ouverte » veut dire…", "“Ouverte” means…", ["open", "closed", "broken"], 0, "Ouverte = open.", "d", "A1"),
      q_audio("« Laissé » vient du verbe…", "“Laissé” comes from the verb…", ["laisser", "lire", "laver"], 0, "Laisser = to leave.", "m", "A1")]),
    ("tat-a2-3-01", "voyage", "A2", "✈️", "Vacances à Boston",
     [q_audio("Pourquoi la personne va-t-elle à Boston ?", "Why is the person going to Boston?", ["pour les vacances", "pour un examen de chimie", "pour vendre un piano"], 0, "On entend : « Je vais à Boston pour les vacances. »", "g", "A2"),
      q_audio("« Les vacances », c'est…", "“Les vacances” means…", ["holidays", "homework", "winter only"], 0, "Vacances = holidays.", "d", "A2"),
      q_audio("« Je vais » indique…", "“Je vais” indicates…", ["going / movement", "sleeping", "forgetting"], 0, "Aller = to go.", "m", "A2")]),
    ("tat-nc-a2-1-03", "voyage", "A2", "🚌", "Aller là-bas en bus",
     [q_audio("On demande le temps pour aller où ?", "Travel time is asked for going where?", ["là-bas en bus", "sur la Lune à pied", "dans un livre"], 0, "On entend : « Combien de temps ça prend pour aller là-bas en bus ? »", "g", "A2"),
      q_audio("Le moyen de transport est…", "The means of transport is…", ["le bus", "le cheval", "le bateau"], 0, "La phrase nomme le bus.", "d", "A2"),
      q_audio("« Combien de temps » demande…", "“Combien de temps” asks…", ["how long", "how much money", "how old"], 0, "Combien de temps = how long.", "m", "A2")]),
    ("tat-nc-a1-5-05", "voyage", "A1", "🌍", "Allée à l'étranger",
     [q_audio("Où est-elle allée ?", "Where did she go?", ["à l'étranger", "au sous-sol", "dans un tiroir"], 0, "On entend : « Elle est allée à l'étranger. »", "g", "A1"),
      q_audio("« L'étranger » ici, c'est…", "Here “l'étranger” is…", ["abroad", "a stranger only", "a shop"], 0, "À l'étranger = abroad.", "d", "A1"),
      q_audio("« Allée » indique…", "“Allée” indicates…", ["she went", "she slept", "she cooked"], 0, "Aller au passé.", "m", "A1")]),
    ("tat-a1-1-01", "culture", "A1", "🇫🇷", "Apprendre le français",
     [q_audio("De quelle langue parle-t-on ?", "Which language is discussed?", ["le français", "le japonais", "le swahili"], 0, "On entend des questions sur le français.", "g", "A1"),
      q_audio("On demande si apprendre le français est…", "Learning French is asked to be…", ["difficile", "interdit", "invisible"], 0, "On entend : « Est-il difficile d'apprendre le français ? »", "d", "A1"),
      q_audio("« Parler » veut dire…", "“Parler” means…", ["to speak", "to eat", "to run"], 0, "Parler = to speak.", "m", "A1")]),
    ("tat-nc-a1-5-07", "culture", "A1", "🎵", "Il aime la musique",
     [q_audio("Qu'est-ce qu'il aime beaucoup ?", "What does he like a lot?", ["la musique", "la pluie de sable", "les impôts"], 0, "On entend : « Il aime beaucoup la musique. »", "g", "A1"),
      q_audio("« Beaucoup » veut dire…", "“Beaucoup” means…", ["a lot", "never", "under"], 0, "Beaucoup = a lot.", "d", "A1"),
      q_audio("« Musique » veut dire…", "“Musique” means…", ["music", "bread", "train"], 0, "Musique = music.", "m", "A1")]),
    ("tat-nc-a2-2-06", "tcf", "A2", "🔤", "Épeler le nom",
     [q_audio("Que demande-t-on d'épeler ?", "What is asked to be spelled?", ["le nom de famille", "une recette", "un poème"], 0, "On entend : « Comment épelle-t-on votre nom de famille ? »", "g", "A2"),
      q_audio("« Épeler » veut dire…", "“Épeler” means…", ["to spell", "to cook", "to swim"], 0, "Épeler = to spell.", "d", "A2"),
      q_audio("Cette question sert souvent à…", "This question is often used to…", ["se présenter", "commander un train", "fermer une porte"], 0, "Spelling a surname is a TCF-style personal question.", "m", "A2")]),
    ("tat-a2-2-04", "tcf", "A2", "📚", "Le cours de français",
     [q_audio("On demande comment s'est passé…", "The question is about how something went…", ["le cours de français", "le match de hockey", "le vol spatial"], 0, "On entend : « Comment s'est passé le cours de français ? »", "g", "A2"),
      q_audio("« Un cours », c'est…", "“Un cours” is…", ["a class", "a cake", "a cloud"], 0, "Cours = class.", "d", "A2"),
      q_audio("« Comment » demande…", "“Comment” asks…", ["how", "where", "who"], 0, "Comment = how.", "m", "A2")]),
    ("tat-a1-1-03", "tcf", "A1", "🗣️", "Elle nous apprend le français",
     [q_audio("Que fait-elle ?", "What does she do?", ["Elle nous apprend le français", "Elle conduit un bus", "Elle ferme la banque"], 0, "On entend : « Elle nous apprend le français. »", "g", "A1"),
      q_audio("« Apprendre » ici veut dire…", "Here “apprendre” means…", ["to teach / learn", "to sleep", "to hide"], 0, "Apprendre can mean to teach someone.", "d", "A1"),
      q_audio("La langue nommée est…", "The named language is…", ["le français", "le latin", "le grec ancien"], 0, "La phrase nomme le français.", "m", "A1")]),
]


def index_segments():
    found = {}
    for s in LISTEN["sets"]:
        for g in s["segments"]:
            found[g["id"]] = g
    return found


def youtube_item(raw):
    vid = raw["videoId"]
    return {
        "id": raw["id"],
        "kind": "youtube",
        "videoId": vid,
        "start": raw["start"],
        "end": raw["end"],
        "topic": raw["topic"],
        "level": raw["level"],
        "title": raw["title"],
        "channel": "Easy French",
        "channelUrl": "https://www.youtube.com/@EasyFrench",
        "watchUrl": "https://www.youtube.com/watch?v=" + vid,
        "glossary": raw["glossary"],
        "qs": raw["qs"],
        "credits": [{
            "by": "Easy French",
            "licence": "YouTube embed (official IFrame player)",
            "url": "https://www.youtube.com/watch?v=" + vid,
        }],
        "note": "Played only through the official YouTube IFrame player. Video files stay on YouTube.",
    }


def audio_item(seg_id, topic, level, emoji, title, qs, segs):
    g = segs[seg_id]
    sentences = []
    for s in g["sentences"]:
        if (s.get("lang") or "fr") != "fr":
            continue
        sentences.append({"fr": s["fr"], "en": s.get("en") or "", "tatoeba": s.get("tatoeba")})
    glossary = []
    seen = set()
    for s in sentences:
        for w in s["fr"].replace("'", " ").replace("’", " ").replace("?", " ").replace("!", " ").replace(",", " ").replace(".", " ").split():
            key = w.lower()
            if len(key) < 4 or key in seen:
                continue
            seen.add(key)
            glossary.append({"fr": w, "en": ""})
            if len(glossary) >= 8:
                break
        if len(glossary) >= 8:
            break
    for extra in ("bonjour", "merci", "français", "personne", "question"):
        if len(glossary) >= 5:
            break
        if extra not in seen:
            glossary.append({"fr": extra, "en": ""})
            seen.add(extra)
    return {
        "id": "au-" + seg_id,
        "kind": "audio",
        "topic": topic,
        "level": level,
        "title": title,
        "emoji": emoji,
        "audio": g["audio"],
        "dur": g["dur"],
        "voice": g.get("voice"),
        "sentences": sentences,
        "glossary": glossary,
        "qs": qs,
        "credits": g["credits"],
        "via": g.get("via"),
        "sentenceLicence": "CC BY 2.0 FR",
    }


def main():
    segs = index_segments()
    reels = [youtube_item(y) for y in YOUTUBE]
    for row in AUDIO:
        reels.append(audio_item(*row, segs))
    topics = sorted({r["topic"] for r in reels})
    data = {
        "version": 1,
        "topics": TOPICS,
        "sources": [
            {
                "name": "Easy French (YouTube)",
                "licence": "YouTube embed via the official IFrame player",
                "url": "https://www.youtube.com/@EasyFrench",
                "note": "Video and captions stay on YouTube. The app stores ids, timestamps, our glossary and our questions only.",
            },
            {
                "name": "Tatoeba",
                "licence": "Sentences CC BY 2.0 FR; audio CC BY-SA 4.0 or CC BY-NC 4.0",
                "url": "https://tatoeba.org",
                "note": "Human recordings already bundled for Écouter. Empty-licence audio is not used.",
            },
        ],
        "reels": reels,
        "counts": {"reels": len(reels), "youtube": sum(1 for r in reels if r["kind"] == "youtube"), "audio": sum(1 for r in reels if r["kind"] == "audio"), "topics": topics},
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(f"Wrote {OUT} with {len(reels)} reels across {len(topics)} topics.")


if __name__ == "__main__":
    main()
