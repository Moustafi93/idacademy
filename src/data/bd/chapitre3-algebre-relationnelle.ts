import type { Lecon } from '../types'

/*
 * Base de données — Chapitre 3 : Algèbre relationnelle (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 * Chaque opération est montrée avec son équivalent SQL, exécutable sur la base « scolarite ».
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'selection-et-projection',
  titre: 'Sélection et projection',
  duree: '30 min',
  objectifs: [
    'Comprendre le rôle de l\'algèbre relationnelle',
    'Appliquer la sélection (σ) pour garder certaines lignes',
    'Appliquer la projection (π) pour garder certaines colonnes',
    'Composer les opérations et les traduire en SQL',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Sélection et projection', sousTitre: 'Le résumé en 2 minutes', narration: 'La sélection et la projection, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Lignes ou colonnes ?',
        colonnes: [
          { nom: 'Sélection σ', texte: 'Garde les LIGNES qui vérifient une condition → WHERE' },
          { nom: 'Projection π', texte: 'Garde certaines COLONNES → la liste après SELECT' },
        ],
        narration: "La sélection, notée sigma, garde les lignes qui vérifient une condition : c'est le WHERE du SQL. La projection, notée pi, garde certaines colonnes : c'est la liste qui suit SELECT.",
      },
      {
        type: 'points',
        titre: 'On les combine',
        points: ['π nom, prenom (σ ville = \'Abidjan\' (ETUDIANT))', '= SELECT nom, prenom FROM etudiant WHERE ville = \'Abidjan\''],
        narration: "On combine souvent les deux : d'abord la sélection des étudiants d'Abidjan, puis la projection sur le nom et le prénom.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Qu\'est-ce que l\'algèbre relationnelle ?' },
    {
      type: 'texte',
      contenu:
        "L'**algèbre relationnelle** est un ensemble d'**opérations** sur les **relations** (les tables). Chaque opération prend une ou deux relations et **produit une nouvelle relation**. En les enchaînant, on décrit précisément une **requête**, indépendamment de tout logiciel. C'est la base théorique du **SQL** : chaque requête SQL est traduite en opérations d'algèbre par le SGBD. Au BTS, on demande souvent d'**écrire une requête en algèbre relationnelle**, puis de la **traduire en SQL**.",
    },
    {
      type: 'tableau',
      titre: 'Les opérations du chapitre',
      entetes: ['Opération', 'Symbole', 'Autre notation', 'SQL'],
      lignes: [
        ['Sélection (restriction)', 'σ condition (R)', 'SELECTION(R, condition)', 'WHERE'],
        ['Projection', 'π attributs (R)', 'PROJECTION(R, attributs)', 'SELECT attributs'],
        ['Union, intersection, différence', '∪  ∩  −', 'UNION(R, S)…', 'UNION, INTERSECT, EXCEPT'],
        ['Produit cartésien', 'R × S', 'PRODUIT(R, S)', 'FROM R, S'],
        ['Jointure', 'R ⋈ S', 'JOINTURE(R, S, condition)', 'JOIN … ON'],
        ['Division', 'R ÷ S', 'DIVISION(R, S)', '(GROUP BY / NOT EXISTS)'],
      ],
      legende: 'Selon les cours, on utilise les symboles grecs ou la notation en toutes lettres : utilise celle de ton professeur.',
    },

    { type: 'titre', contenu: '2. La sélection σ' },
    {
      type: 'texte',
      contenu:
        "La **sélection** (ou **restriction**) garde **les lignes** (n-uplets) qui vérifient une **condition**. Le résultat a **les mêmes colonnes** que la relation de départ, mais en général **moins de lignes**. La condition peut combiner des comparaisons avec **ET**, **OU**, **NON**.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Les étudiants d\'Abidjan',
      code: `R1 = σ ville = 'Abidjan' (ETUDIANT)

{ notation en toutes lettres : }
R1 = SELECTION(ETUDIANT, ville = 'Abidjan')`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'En SQL : WHERE',
      requete: `SELECT *
FROM etudiant
WHERE ville = 'Abidjan';`,
    },

    { type: 'titre', contenu: '3. La projection π' },
    {
      type: 'texte',
      contenu:
        "La **projection** garde **certaines colonnes** (attributs) d'une relation. Le résultat a **autant de lignes ou moins** : en théorie, une relation ne contient **pas de doublons**, donc les lignes identiques après projection sont fusionnées. En SQL, il faut ajouter **DISTINCT** pour obtenir ce comportement.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Les villes des étudiants',
      code: `R2 = π ville (ETUDIANT)

{ notation en toutes lettres : }
R2 = PROJECTION(ETUDIANT, ville)`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'En SQL : SELECT DISTINCT',
      requete: `SELECT DISTINCT ville
FROM etudiant;`,
      legende: 'Enlève DISTINCT : Abidjan apparaît 4 fois. En algèbre relationnelle, la projection ne garde qu\'un exemplaire de chaque ligne.',
    },

    { type: 'titre', contenu: '4. Composer les opérations' },
    {
      type: 'texte',
      contenu:
        "Le résultat d'une opération est une relation : on peut lui appliquer une autre opération. On écrit l'expression de **l'intérieur vers l'extérieur** : l'opération la plus intérieure est faite en premier. On peut aussi décomposer en **étapes nommées** (R1, R2…), ce qui est plus lisible et très apprécié des correcteurs.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Nom et prénom des étudiantes d\'Abidjan',
      code: `{ En une seule expression : }
π nom, prenom (σ sexe = 'F' ET ville = 'Abidjan' (ETUDIANT))

{ En étapes : }
R1 = σ sexe = 'F' ET ville = 'Abidjan' (ETUDIANT)
R2 = π nom, prenom (R1)`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Traduction SQL',
      requete: `SELECT nom, prenom
FROM etudiant
WHERE sexe = 'F' AND ville = 'Abidjan';`,
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'L\'ordre compte',
      contenu:
        "On fait la **sélection avant la projection** quand la condition porte sur une colonne qu'on ne garde pas. Dans π nom (σ ville = 'Abidjan' (ETUDIANT)), si on projetait d'abord sur nom, la colonne ville n'existerait plus pour la sélection !",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Algèbre relationnelle : des opérations qui transforment des relations en relations.',
        '**Sélection** σ condition (R) : garde des **lignes** → `WHERE`.',
        '**Projection** π attributs (R) : garde des **colonnes**, sans doublons → `SELECT DISTINCT`.',
        'On compose de l\'intérieur vers l\'extérieur, ou en étapes R1, R2…',
      ],
    },
    {
      type: 'quiz',
      question: 'Quelle opération correspond à la clause WHERE du SQL ?',
      options: ['La projection', 'La sélection', 'La jointure'],
      bonneReponse: 1,
      explication: 'La sélection (σ) filtre les lignes selon une condition, comme WHERE.',
    },
    {
      type: 'quiz',
      question: 'π code_filiere (ETUDIANT) donne combien de lignes avec la base scolarité (8 étudiants, 3 filières) ?',
      options: ['8', '3', '1'],
      bonneReponse: 1,
      explication: 'La projection élimine les doublons : il reste une ligne par filière différente, soit 3.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : écrire en algèbre puis en SQL',
      enonce: 'Avec MATIERE(code_matiere, libelle, coefficient) et NOTE(matricule, code_matiere, note), écris en algèbre relationnelle puis en SQL :',
      questions: [
        'Le libellé des matières de coefficient 3.',
        'Les matricules des étudiants qui ont eu au moins une note inférieure à 10.',
        'Les codes des matières où un étudiant a obtenu plus de 15.',
      ],
      langage: 'texte',
      solution: `1. π libelle (σ coefficient = 3 (MATIERE))
   SELECT libelle FROM matiere WHERE coefficient = 3;

2. π matricule (σ note < 10 (NOTE))
   SELECT DISTINCT matricule FROM note WHERE note < 10;

3. π code_matiere (σ note > 15 (NOTE))
   SELECT DISTINCT code_matiere FROM note WHERE note > 15;`,
      explication: 'Aux questions 2 et 3, DISTINCT est nécessaire : un même étudiant (ou une même matière) peut apparaître plusieurs fois.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion d\'une bibliothèque',
      enonce:
        "La bibliothèque d'un lycée de Bouaké utilise le schéma relationnel suivant :\nLIVRE(code_livre, titre, auteur, annee, genre)\nADHERENT(num_adherent, nom, classe)\nEMPRUNT(code_livre#, num_adherent#, date_emprunt, date_retour)",
      questions: [
        'Donne en algèbre relationnelle les titres des romans (genre = \'Roman\').',
        'Donne les auteurs des livres parus avant 2000 (sans doublon).',
        'Donne le nom des adhérents de la classe « Tle D ».',
        'Donne les codes des livres empruntés et pas encore rendus (date_retour vide).',
        'Traduis les quatre requêtes en SQL.',
      ],
      langage: 'texte',
      solution: `1. π titre (σ genre = 'Roman' (LIVRE))
2. π auteur (σ annee < 2000 (LIVRE))
3. π nom (σ classe = 'Tle D' (ADHERENT))
4. π code_livre (σ date_retour EST NULL (EMPRUNT))

5. SELECT titre FROM livre WHERE genre = 'Roman';
   SELECT DISTINCT auteur FROM livre WHERE annee < 2000;
   SELECT nom FROM adherent WHERE classe = 'Tle D';
   SELECT DISTINCT code_livre FROM emprunt WHERE date_retour IS NULL;`,
      explication: "En SQL, on teste une valeur vide avec IS NULL, jamais avec = NULL. Pense à DISTINCT dès qu'une projection peut créer des doublons.",
    },
  ],
  exercice: {
    id: 'sql-algebre-selection-projection',
    titre: 'π nom, prenom (σ ville = \'Abidjan\' (ETUDIANT))',
    consigne:
      'Traduis en SQL l\'expression : π nom, prenom (σ ville = \'Abidjan\' (ETUDIANT)). Affiche le nom et le prénom des étudiants qui habitent Abidjan.',
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- π nom, prenom (σ ville = \'Abidjan\' (ETUDIANT))\n\n',
    indice: "SELECT nom, prenom FROM etudiant WHERE ville = 'Abidjan';",
    solution: `SELECT nom, prenom
FROM etudiant
WHERE ville = 'Abidjan';`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'operations-ensemblistes',
  titre: 'Les opérations ensemblistes',
  duree: '30 min',
  objectifs: [
    'Appliquer l\'union, l\'intersection et la différence à deux relations compatibles',
    'Comprendre le produit cartésien',
    'Traduire ces opérations en SQL (UNION, INTERSECT, EXCEPT)',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les opérations ensemblistes', sousTitre: 'Le résumé en 2 minutes', narration: 'L\'union, l\'intersection et la différence, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Trois opérations',
        colonnes: [
          { nom: 'Union ∪', texte: 'dans R OU dans S → UNION' },
          { nom: 'Intersection ∩', texte: 'dans R ET dans S → INTERSECT' },
          { nom: 'Différence −', texte: 'dans R mais PAS dans S → EXCEPT' },
        ],
        narration: "L'union garde ce qui est dans l'une ou l'autre relation. L'intersection, ce qui est dans les deux. La différence, ce qui est dans la première mais pas dans la seconde.",
      },
      {
        type: 'points',
        titre: 'Une condition',
        points: ['Les deux relations doivent être compatibles', 'Même nombre de colonnes, de mêmes types', 'On projette souvent avant'],
        narration: "Ces opérations ne s'appliquent qu'à des relations compatibles : même nombre de colonnes, de mêmes types. On fait donc souvent une projection avant.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Union, intersection, différence' },
    {
      type: 'texte',
      contenu:
        "Ces trois opérations viennent de la théorie des **ensembles**. Elles portent sur **deux relations compatibles** (on dit aussi **union-compatibles**) : **même nombre de colonnes**, de **mêmes domaines** (types). En pratique, on **projette** d'abord les deux relations sur les mêmes attributs, par exemple sur le matricule.",
    },
    {
      type: 'tableau',
      titre: 'Avec A = {IDA001, IDA002, IDA003} et B = {IDA002, IDA003, FCG001}',
      entetes: ['Opération', 'Notation', 'Résultat', 'SQL'],
      lignes: [
        ['Union', 'A ∪ B', 'IDA001, IDA002, IDA003, FCG001', 'UNION'],
        ['Intersection', 'A ∩ B', 'IDA002, IDA003', 'INTERSECT'],
        ['Différence', 'A − B', 'IDA001', 'EXCEPT (MINUS sous Oracle)'],
        ['Différence', 'B − A', 'FCG001', 'EXCEPT'],
      ],
      legende: 'L\'union et l\'intersection sont symétriques (A ∪ B = B ∪ A) ; la différence ne l\'est pas.',
    },

    { type: 'titre', contenu: '2. En SQL' },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Intersection : les étudiants notés à la fois en ALGO et en ANG',
      requete: `SELECT matricule FROM note WHERE code_matiere = 'ALGO'
INTERSECT
SELECT matricule FROM note WHERE code_matiere = 'ANG';`,
      legende: 'Algèbre : π matricule (σ code_matiere = \'ALGO\' (NOTE)) ∩ π matricule (σ code_matiere = \'ANG\' (NOTE))',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Différence : notés en ANG mais pas en ALGO',
      requete: `SELECT matricule FROM note WHERE code_matiere = 'ANG'
EXCEPT
SELECT matricule FROM note WHERE code_matiere = 'ALGO';`,
      legende: 'Ce sont les étudiants des filières FCGE et GEC, qui n\'ont pas d\'algorithmique.',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Union : les villes des étudiants de FCGE ou de GEC',
      requete: `SELECT ville FROM etudiant WHERE code_filiere = 'FCGE'
UNION
SELECT ville FROM etudiant WHERE code_filiere = 'GEC';`,
      legende: 'UNION supprime les doublons (Abidjan n\'apparaît qu\'une fois). UNION ALL les garderait.',
    },

    { type: 'titre', contenu: '3. Le produit cartésien' },
    {
      type: 'texte',
      contenu:
        "Le **produit cartésien** R × S associe **chaque ligne de R à chaque ligne de S**. Le résultat a toutes les colonnes de R et de S, et **nb lignes(R) × nb lignes(S)** lignes. Seul, il a rarement du sens, mais c'est la base de la **jointure** (leçon suivante) : une jointure = un produit cartésien + une sélection.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'FILIERE × MATIERE : 3 × 4 = 12 lignes',
      requete: `SELECT filiere.code_filiere, matiere.code_matiere
FROM filiere, matiere;`,
      legende: 'Chaque filière est associée à chaque matière : c\'est utile par exemple pour préparer un tableau de toutes les combinaisons possibles.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Union ∪ → `UNION` ; intersection ∩ → `INTERSECT` ; différence − → `EXCEPT`.',
        'Les deux relations doivent être **compatibles** : on projette d\'abord sur les mêmes attributs.',
        'La différence n\'est pas symétrique : A − B ≠ B − A.',
        'Produit cartésien R × S : toutes les combinaisons, nb(R) × nb(S) lignes.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quelle opération donne « les clients qui ont commandé en 2025 mais pas en 2026 » ?',
      options: ['L\'union', 'L\'intersection', 'La différence'],
      bonneReponse: 2,
      explication: 'Clients 2025 − clients 2026 : ceux qui sont dans la première relation mais pas dans la seconde.',
    },
    {
      type: 'quiz',
      question: 'R a 5 lignes et S a 4 lignes. Combien de lignes a R × S ?',
      options: ['9', '20', '5'],
      bonneReponse: 1,
      explication: 'Chaque ligne de R est associée à chaque ligne de S : 5 × 4 = 20.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les clients d\'un opérateur',
      enonce:
        "Un opérateur de téléphonie a le schéma suivant :\nCLIENT(num_client, nom, ville)\nABONNEMENT_INTERNET(num_client#, forfait, date_debut)\nABONNEMENT_MOBILE(num_client#, numero, date_debut)",
      questions: [
        'Donne en algèbre relationnelle les numéros des clients qui ont un abonnement internet ET un abonnement mobile.',
        'Donne les numéros des clients qui ont un abonnement mobile mais pas d\'abonnement internet (cible d\'une campagne publicitaire).',
        'Donne les numéros de tous les clients abonnés à au moins un service.',
        'Pourquoi ne peut-on pas écrire directement ABONNEMENT_INTERNET ∩ ABONNEMENT_MOBILE ?',
        'Traduis les questions 1 et 2 en SQL.',
      ],
      langage: 'texte',
      solution: `1. π num_client (ABONNEMENT_INTERNET) ∩ π num_client (ABONNEMENT_MOBILE)

2. π num_client (ABONNEMENT_MOBILE) − π num_client (ABONNEMENT_INTERNET)

3. π num_client (ABONNEMENT_INTERNET) ∪ π num_client (ABONNEMENT_MOBILE)

4. Les deux relations ne sont pas compatibles : elles n'ont pas les mêmes
   colonnes (forfait / numero). Il faut d'abord les projeter sur
   l'attribut commun num_client.

5. SELECT num_client FROM abonnement_internet
   INTERSECT
   SELECT num_client FROM abonnement_mobile;

   SELECT num_client FROM abonnement_mobile
   EXCEPT
   SELECT num_client FROM abonnement_internet;`,
      explication: 'La question 4 est la question de cours classique sur la compatibilité des relations.',
    },
  ],
  exercice: {
    id: 'sql-algebre-difference',
    titre: 'Notés en anglais mais pas en algorithmique',
    consigne:
      'Traduis en SQL : π matricule (σ code_matiere = \'ANG\' (NOTE)) − π matricule (σ code_matiere = \'ALGO\' (NOTE)). Utilise EXCEPT.',
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- Matricules notés en ANG, sauf ceux notés en ALGO\n\n',
    indice: "SELECT matricule FROM note WHERE code_matiere = 'ANG' EXCEPT SELECT matricule FROM note WHERE code_matiere = 'ALGO';",
    solution: `SELECT matricule FROM note WHERE code_matiere = 'ANG'
EXCEPT
SELECT matricule FROM note WHERE code_matiere = 'ALGO';`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'jointure-et-division',
  titre: 'La jointure et la division',
  duree: '40 min',
  objectifs: [
    'Comprendre la jointure comme produit cartésien suivi d\'une sélection',
    'Écrire une jointure naturelle et une jointure avec condition',
    'Comprendre la division (« pour tous »)',
    'Écrire une requête complète en étapes et la traduire en SQL',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Jointure et division', sousTitre: 'Le résumé en 2 minutes', narration: 'La jointure et la division, en deux minutes.' },
      {
        type: 'points',
        titre: 'La jointure ⋈',
        points: ['Relie deux tables par une colonne commune', 'ETUDIANT ⋈ FILIERE : chaque étudiant avec sa filière', '= produit cartésien + sélection sur la clé'],
        narration: "La jointure relie deux tables par une colonne commune, en général une clé étrangère et la clé primaire qu'elle référence. C'est un produit cartésien suivi d'une sélection.",
      },
      {
        type: 'points',
        titre: 'La division ÷',
        points: ['Répond aux questions avec « tous » / « toutes »', 'Les étudiants notés dans TOUTES les matières de coefficient 3'],
        narration: "La division répond aux questions qui contiennent le mot tous ou toutes, par exemple : les étudiants notés dans toutes les matières de coefficient trois.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. La jointure' },
    {
      type: 'texte',
      contenu:
        "Les informations sont réparties dans plusieurs tables : le nom de l'étudiant dans ETUDIANT, le libellé de sa filière dans FILIERE. La **jointure** les **relie** grâce à une colonne commune : en général une **clé étrangère** (etudiant.code_filiere) et la **clé primaire** qu'elle référence (filiere.code_filiere). Une jointure, c'est un **produit cartésien** suivi d'une **sélection** qui ne garde que les lignes où les deux colonnes sont égales.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Trois façons d\'écrire la même jointure',
      code: `{ Jointure naturelle : sur les colonnes de même nom }
ETUDIANT ⋈ FILIERE

{ Jointure avec condition (thêta-jointure) }
ETUDIANT ⋈ ETUDIANT.code_filiere = FILIERE.code_filiere FILIERE

{ Notation en toutes lettres }
JOINTURE(ETUDIANT, FILIERE, ETUDIANT.code_filiere = FILIERE.code_filiere)

{ Par définition : produit + sélection }
σ ETUDIANT.code_filiere = FILIERE.code_filiere (ETUDIANT × FILIERE)`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'En SQL : JOIN … ON',
      requete: `SELECT e.nom, e.prenom, f.libelle
FROM etudiant e
JOIN filiere f ON e.code_filiere = f.code_filiere;`,
    },

    { type: 'titre', contenu: '2. Une requête complète, en étapes' },
    {
      type: 'texte',
      contenu:
        "Méthode pour les sujets d'examen : 1) repérer les **tables** qui contiennent les informations demandées et les conditions ; 2) faire les **sélections** le plus tôt possible ; 3) faire les **jointures** ; 4) terminer par la **projection** sur les colonnes demandées.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Nom, prénom et note des étudiants en Algorithmique',
      code: `R1 = σ libelle = 'Algorithmique' (MATIERE)          { la matière }
R2 = NOTE ⋈ R1                                       { ses notes }
R3 = R2 ⋈ ETUDIANT                                   { avec les étudiants }
R4 = π nom, prenom, note (R3)                        { les colonnes demandées }`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'La traduction SQL',
      requete: `SELECT e.nom, e.prenom, n.note
FROM note n
JOIN matiere m ON n.code_matiere = m.code_matiere
JOIN etudiant e ON n.matricule = e.matricule
WHERE m.libelle = 'Algorithmique';`,
    },

    { type: 'titre', contenu: '3. La division' },
    {
      type: 'texte',
      contenu:
        "La **division** R ÷ S répond aux questions qui contiennent **« tous »** ou **« toutes »** : « les étudiants notés dans **toutes** les matières de coefficient 3 », « les clients qui ont acheté **tous** les produits de la promotion ». R contient des couples (étudiant, matière) ; S contient la liste des matières exigées ; R ÷ S donne les étudiants associés à **chacune** des matières de S.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Les étudiants notés dans toutes les matières de coefficient 3',
      code: `R1 = π matricule, code_matiere (NOTE)                     { qui est noté dans quoi }
R2 = π code_matiere (σ coefficient = 3 (MATIERE))         { les matières exigées : ALGO, BD }
R3 = R1 ÷ R2                                              { les matricules associés à TOUTES }`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'En SQL : compter',
      requete: `SELECT matricule
FROM note
WHERE code_matiere IN (SELECT code_matiere FROM matiere WHERE coefficient = 3)
GROUP BY matricule
HAVING COUNT(*) = (SELECT COUNT(*) FROM matiere WHERE coefficient = 3);`,
      legende: 'SQL n\'a pas d\'opérateur de division : on compte, pour chaque étudiant, ses notes dans les matières exigées, et on garde ceux qui en ont autant que de matières exigées. (Une autre méthode utilise NOT EXISTS, vue au chapitre « Sous-requêtes ».)',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Jointure ⋈ = produit cartésien + sélection sur l\'égalité clé étrangère = clé primaire → `JOIN … ON`.',
        'Méthode : sélections tôt, puis jointures, puis projection finale ; écrire en étapes R1, R2…',
        'Division ÷ : questions avec « tous » / « toutes » ; en SQL, `GROUP BY … HAVING COUNT(*) = …`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quelle question se résout avec une division ?',
      options: ['Les étudiants qui ont au moins une note', 'Les étudiants notés dans toutes les matières', 'Les étudiants sans note'],
      bonneReponse: 1,
      explication: 'Le mot « toutes » signale une division.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion des ventes d\'une coopérative',
      enonce:
        "Une coopérative agricole de Daloa enregistre ses ventes :\nPRODUCTEUR(code_prod, nom, village)\nPRODUIT(code_produit, libelle, prix_kg)\nLIVRAISON(code_prod#, code_produit#, date_livraison, quantite_kg)",
      questions: [
        'Donne, en algèbre relationnelle en étapes, le nom des producteurs qui ont livré du cacao.',
        'Donne le nom et le village des producteurs qui ont livré plus de 500 kg en une seule livraison.',
        'Donne les codes des producteurs qui ont livré TOUS les produits de la coopérative.',
        'Traduis la question 1 en SQL.',
        'Traduis la question 3 en SQL.',
      ],
      langage: 'texte',
      solution: `1. R1 = σ libelle = 'Cacao' (PRODUIT)
   R2 = LIVRAISON ⋈ R1
   R3 = R2 ⋈ PRODUCTEUR
   R4 = π nom (R3)

2. R1 = σ quantite_kg > 500 (LIVRAISON)
   R2 = R1 ⋈ PRODUCTEUR
   R3 = π nom, village (R2)

3. R1 = π code_prod, code_produit (LIVRAISON)
   R2 = π code_produit (PRODUIT)
   R3 = R1 ÷ R2

4. SELECT DISTINCT pr.nom
   FROM livraison l
   JOIN produit p ON l.code_produit = p.code_produit
   JOIN producteur pr ON l.code_prod = pr.code_prod
   WHERE p.libelle = 'Cacao';

5. SELECT code_prod
   FROM livraison
   GROUP BY code_prod
   HAVING COUNT(DISTINCT code_produit) = (SELECT COUNT(*) FROM produit);`,
      explication: "À la question 5, COUNT(DISTINCT code_produit) est indispensable : un producteur peut livrer plusieurs fois le même produit.",
    },
  ],
  exercice: {
    id: 'sql-algebre-jointure',
    titre: 'Jointure : les étudiantes et leur filière',
    consigne:
      'Traduis en SQL : π nom, prenom, libelle (σ sexe = \'F\' (ETUDIANT) ⋈ FILIERE). Affiche le nom, le prénom et le libellé de la filière de chaque étudiante.',
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- Nom, prénom et libellé de la filière des étudiantes\n\n',
    indice: "SELECT e.nom, e.prenom, f.libelle FROM etudiant e JOIN filiere f ON e.code_filiere = f.code_filiere WHERE e.sexe = 'F';",
    solution: `SELECT e.nom, e.prenom, f.libelle
FROM etudiant e
JOIN filiere f ON e.code_filiere = f.code_filiere
WHERE e.sexe = 'F';`,
  },
}

export const leconsAlgebreRelationnelle: Lecon[] = [lecon1, lecon2, lecon3]
