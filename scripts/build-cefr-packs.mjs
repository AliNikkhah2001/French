#!/usr/bin/env node
/**
 * Build optional A1–B2 vocabulary packs from natema/wordhoard (CC BY-SA 4.0).
 * Words are ordered by frequency and grouped into original topic packs.
 * English glosses are copied only from the app dictionary (Wiktionary, CC BY-SA).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sourceCandidates = [
  join(root, 'data/wordhoard/fr-a1b2.csv'),
  join(root, '.v4-logs/wordhoard/wordhoard-fr.csv')
];
const dict = JSON.parse(readFileSync(join(root, 'assets/data/dict.json'), 'utf8'));
const LEVELS = new Set(['A1', 'A2', 'B1', 'B2']);
const CONTENT = new Set(['NOUN', 'VERB', 'ADJ', 'ADV']);

const TOPICS = [
  { id: 'people', words: 'famille mere pere enfant ami homme femme fille garcon parent frere soeur bebe gens personne nom prenom monsieur madame mademoiselle voisin invite couple marie epoux epouse oncle tante cousin cousine grand grandmere grandpere fils neveu niece jeunesse adulte vieillard gens peuple public foule equipe membre chef roi reine prince princesse' },
  { id: 'home', words: 'maison appartement porte fenetre cuisine chambre lit table chaise cle jardin etage mur toit salon salle piece meuble canape armoire lampe tapis rideau douche bain toilette garage cave grenier loyer proprietaire locataire voisinage immeuble escalier balcon cour' },
  { id: 'food', words: 'pain eau cafe the lait fruit legume viande riz fromage sucre repas faim soif restaurant marche dejeuner diner petit souper boisson vin biere jus pomme orange banane tomate pommedeterre poulet poisson oeuf beurre huile sel poivre gateau chocolat glace soupe salade sandwich pizza boulangerie boucherie epicierie cuisine cuisiner manger boire gouter faim appétit' },
  { id: 'travel', words: 'train gare voyage avion bus voiture billet hotel valise route carte pays ville aeroport taxi metro tram bateau port quai depart arrivee retard passeport douane bagage siege place vol pilote conducteur chauffeur essence parking feu circulation pont frontiere etranger touriste visite guide' },
  { id: 'work', words: 'travail bureau metier emploi collegue reunion salaire entreprise patron ouvrier employe directeur secretaire usine atelier projet dossier ordinateur telephone courriel reunion contrat embauche chomage carriere experience competence entretien candidature' },
  { id: 'school', words: 'ecole livre cahier etudiant professeur classe lecon examen question reponse langue mot universite college lycee eleve devoir note cours matiere science histoire geographie mathematique lecture ecriture stylo crayon papier dictionnaire bibliotheque savoir apprendre etudier comprendre expliquer' },
  { id: 'health', words: 'medecin corps sante malade hopital pharmacie tete main pied coeur douleur dent oeil oreille nez bouche bras jambe dos ventre peau sang fievre rhume toux medicament ordonnance infirmier dentiste urgence accident blessure fatigue sommeil sport' },
  { id: 'time', words: 'jour heure matin soir nuit semaine mois annee temps minute seconde hier demain aujourd hui midi minuit weekend lundi mardi mercredi jeudi vendredi samedi dimanche janvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre saison printemps ete automne hiver tot tard deja encore toujours jamais souvent parfois' },
  { id: 'nature', words: 'soleil pluie arbre mer montagne fleur animal chien chat oiseau ciel terre neige vent nuage orage foret riviere lac plage ile campagne champ pierre sable feuille herbe plante jardin lune etoile air feu eau climat environnement' },
  { id: 'city', words: 'ville rue magasin banque poste musee parc pont place quartier centre cinema theatre eglise marche supermarche boulangerie police commissariat mairie trottoir carrefour feu immeuble quartier banlieue capitale village' },
  { id: 'feelings', words: 'heureux triste peur amour joie colere fatigue content inquiet triste sourire pleurer rire aimer detester preferer esperer craindre surpris calme nerveux fier honte jaloux seul ensemble gentil mechant courage peur emotion sentiment' },
  { id: 'society', words: 'pays loi argent gouvernement guerre paix journal information societe politique economie droit justice police armee election president ministre citoyen liberte egalite culture religion media television radio internet telephone nouvelle article' },
  { id: 'clothes', words: 'vetement robe pantalon chemise jupe manteau chaussure chapeau chaussette pull veste costume taille pointure mode porter habiller deshabiller' },
  { id: 'shopping', words: 'magasin prix cher bonmarche argent euro monnaie carte payer acheter vendre client vendeur caisse reduction solde ticket facture' }
];

function fold(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
}

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = [];
    let cur = '';
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i += 1; }
        else if (ch === '"') quoted = false;
        else cur += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { cols.push(cur); cur = ''; }
      else cur += ch;
    }
    cols.push(cur);
    const row = {};
    headers.forEach((h, i) => { row[h] = (cols[i] || '').trim(); });
    return row;
  });
}

const topicIndex = TOPICS.map((topic) => ({ id: topic.id, set: new Set(topic.words.split(/\s+/)) }));
function topicOf(lemma) {
  const f = fold(lemma);
  for (const topic of topicIndex) if (topic.set.has(f)) return topic.id;
  return 'core';
}

const source = sourceCandidates.find((p) => existsSync(p));
if (!source) {
  console.error('Missing wordhoard French CSV. Place data/wordhoard/fr-a1b2.csv or download the release into .v4-logs/wordhoard/.');
  process.exit(1);
}

const rows = parseCsv(readFileSync(source, 'utf8'))
  .filter((r) => LEVELS.has(r.cefr_estimate) && r.lemma)
  .filter((r) => CONTENT.has(r.pos) || Number(r.frequency_rank) <= 120)
  .filter((r) => /^[a-zàâçéèêëîïôûùüÿœ'-]+$/i.test(r.lemma))
  .sort((a, b) => Number(a.frequency_rank) - Number(b.frequency_rank));

const seen = new Set();
const words = [];
for (const row of rows) {
  const lemma = row.lemma.trim();
  const key = fold(lemma);
  if (!key || seen.has(key)) continue;
  seen.add(key);
  const gloss = dict.words?.[lemma]?.en || dict.words?.[key]?.en || '';
  words.push({
    lemma,
    pos: row.pos,
    g: row.gender || '',
    rank: Number(row.frequency_rank) || 0,
    level: row.cefr_estimate,
    topic: topicOf(lemma),
    en: gloss
  });
}

const packs = [];
for (const level of ['A1', 'A2', 'B1', 'B2']) {
  const levelWords = words.filter((w) => w.level === level);
  packs.push({
    id: 'level-' + level.toLowerCase(),
    level,
    topic: 'core',
    titleKey: 'packs.level.' + level,
    lemmas: levelWords.map((w) => w.lemma)
  });
  for (const topic of [...TOPICS.map((t) => t.id), 'core']) {
    const list = levelWords.filter((w) => w.topic === topic);
    if (list.length < 8) continue;
    packs.push({
      id: level.toLowerCase() + '-' + topic,
      level,
      topic,
      titleKey: 'packs.topic.' + topic,
      lemmas: list.map((w) => w.lemma)
    });
  }
  for (const [pos, topic] of [['VERB', 'verbs'], ['NOUN', 'nouns'], ['ADJ', 'adjectives']]) {
    const list = levelWords.filter((w) => w.pos === pos);
    if (list.length < 8) continue;
    packs.push({
      id: level.toLowerCase() + '-' + topic,
      level,
      topic,
      titleKey: 'packs.topic.' + topic,
      lemmas: list.map((w) => w.lemma)
    });
  }
}

const byLevel = {};
for (const level of ['A1', 'A2', 'B1', 'B2']) {
  byLevel[level] = words.filter((w) => w.level === level).length;
}

const out = {
  version: 1,
  licence: 'CC BY-SA 4.0',
  shareAlike: true,
  source: {
    name: 'natema/wordhoard',
    url: 'https://github.com/natema/wordhoard',
    release: 'v0.1.0',
    note: 'French CEFR labels are frequency-calibrated estimates. Dataset is CC BY-SA 4.0; this derivative stays under the same licence.'
  },
  glossSource: 'English glosses come only from the app dictionary (Wiktionary, CC BY-SA) when the lemma is already present.',
  counts: { words: words.length, packs: packs.length, byLevel, withGloss: words.filter((w) => w.en).length },
  words,
  packs
};

mkdirSync(join(root, 'assets/data'), { recursive: true });
writeFileSync(join(root, 'assets/data/cefr-packs.json'), JSON.stringify(out) + '\n');
console.log('cefr packs:', out.counts);
