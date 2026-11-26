import type { Lecon } from '../types'

/*
 * Base de données — Chapitre 7 : Sous-requêtes (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 * Remarque : SQLite (le moteur du site) ne connaît pas ANY / ALL ; ils sont
 * montrés dans des blocs non exécutables, avec leur équivalent MIN / MAX.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'sous-requetes-dans-where',
  titre: 'Les sous-requêtes dans WHERE',
  duree: '35 min',
  objectifs: [
    'Comprendre ce qu\'est une sous-requête et dans quel ordre elle s\'exécute',
    'Comparer à une valeur calculée par une sous-requête (=, >, <)',
    'Tester l\'appartenance à une liste avec IN et NOT IN',
    'Choisir entre sous-requête et jointure',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les sous-requêtes', sousTitre: 'Le résumé en 2 minutes', narration: 'Les sous-requêtes dans WHERE, en deux minutes.' },
      {
        type: 'code',
        titre: 'Une requête dans une requête',
        lignes: ['SELECT matricule, note FROM note', 'WHERE code_matiere = \'ALGO\'', '  AND note > (SELECT AVG(note) FROM note', '              WHERE code_matiere = \'ALGO\');'],
        etapes: [
          { ligne: 2, variables: { 'sous-requête': '13.25' }, note: 'Elle s\'exécute d\'abord : la moyenne en ALGO' },
          { ligne: 0, variables: { condition: 'note > 13.25' }, note: 'Puis la requête principale' },
        ],
        narration: "Une sous-requête est une requête écrite entre parenthèses à l'intérieur d'une autre. Elle s'exécute d'abord : ici, elle calcule la moyenne en algorithmique, puis la requête principale garde les notes supérieures à cette moyenne.",
      },
      {
        type: 'points',
        titre: 'Une valeur ou une liste ?',
        points: ['Une seule valeur → =, >, <', 'Une liste de valeurs → IN, NOT IN'],
        narration: "Si la sous-requête renvoie une seule valeur, on compare avec égal, supérieur ou inférieur. Si elle renvoie une liste, on utilise IN ou NOT IN.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Le principe' },
    {
      type: 'texte',
      contenu:
        "Certaines questions demandent de comparer à une valeur **qu'il faut d'abord calculer** : « les étudiants qui ont plus que la moyenne », « le produit le plus cher ». On ne connaît pas cette valeur à l'avance : on la calcule avec une **sous-requête**, écrite **entre parenthèses** dans la clause WHERE. Le SGBD exécute d'abord la sous-requête, puis utilise son résultat dans la requête principale.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Les notes au-dessus de la moyenne en Algorithmique',
      requete: `SELECT matricule, note
FROM note
WHERE code_matiere = 'ALGO'
  AND note > (SELECT AVG(note) FROM note WHERE code_matiere = 'ALGO');`,
      legende: 'Exécute la sous-requête seule (sélectionne-la et copie-la dans une nouvelle requête) : elle renvoie 13.25.',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'La meilleure note et qui l\'a obtenue',
      requete: `SELECT matricule, code_matiere, note
FROM note
WHERE note = (SELECT MAX(note) FROM note);`,
      legende: 'Erreur classique : WHERE note = MAX(note) est interdit, car une fonction d\'agrégation ne peut pas être utilisée directement dans WHERE. La sous-requête est indispensable.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Une seule valeur avec =, > ou <',
      contenu:
        "Avec un opérateur de comparaison (=, <, >, <>), la sous-requête doit renvoyer **une seule valeur** (une ligne, une colonne) : c'est pourquoi elle contient souvent une fonction AVG, MAX, MIN, COUNT ou SUM. Si elle renvoie plusieurs lignes, la plupart des SGBD refusent la requête.",
    },

    { type: 'titre', contenu: '2. IN et NOT IN' },
    {
      type: 'texte',
      contenu:
        "Quand la sous-requête renvoie une **liste** de valeurs, on teste l'appartenance avec **IN** (« fait partie de la liste ») ou **NOT IN** (« ne fait pas partie de la liste »).",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'IN : les étudiants qui ont au moins une note supérieure à 15',
      requete: `SELECT nom, prenom
FROM etudiant
WHERE matricule IN (SELECT matricule FROM note WHERE note > 15);`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'NOT IN : les étudiants qui n\'ont aucune note en Base de données',
      requete: `SELECT nom, prenom, code_filiere
FROM etudiant
WHERE matricule NOT IN (SELECT matricule FROM note WHERE code_matiere = 'BD');`,
      legende: 'NOT IN répond aux questions « qui n\'a jamais… », « aucun… », « sans… », qu\'une simple jointure ne sait pas traiter.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Le piège de NOT IN et des valeurs NULL',
      contenu:
        "Si la liste renvoyée par la sous-requête contient une valeur **NULL**, `NOT IN` ne renvoie **aucune ligne** (car « x différent de NULL » n'est ni vrai ni faux). Par précaution, on ajoute `WHERE colonne IS NOT NULL` dans la sous-requête, ou on utilise `NOT EXISTS` (leçon suivante).",
    },

    { type: 'titre', contenu: '3. Sous-requête ou jointure ?' },
    {
      type: 'tableau',
      entetes: ['Situation', 'Outil'],
      lignes: [
        ['Afficher des colonnes de plusieurs tables', 'jointure (seule la jointure peut le faire)'],
        ['Filtrer selon une autre table (« qui a… »)', 'jointure ou IN : les deux marchent'],
        ['Négation (« qui n\'a jamais… »)', 'NOT IN ou NOT EXISTS'],
        ['Comparer à une valeur calculée (moyenne, maximum)', 'sous-requête'],
      ],
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Une sous-requête est entre parenthèses ; elle s\'exécute **avant** la requête principale.',
        'Une seule valeur → `=`, `>`, `<` (souvent avec AVG, MAX, MIN).',
        'Une liste → `IN` / `NOT IN`.',
        'Jamais de `MAX()` directement dans WHERE : on passe par une sous-requête.',
        'NOT IN et NULL ne font pas bon ménage.',
      ],
    },
    {
      type: 'quiz',
      question: 'Pourquoi « WHERE prix = MAX(prix) » est-il refusé ?',
      options: ['Parce que MAX n\'existe pas', 'Parce qu\'une fonction d\'agrégation ne s\'utilise pas directement dans WHERE', 'Parce qu\'il faut écrire MAXIMUM'],
      bonneReponse: 1,
      explication: 'On écrit WHERE prix = (SELECT MAX(prix) FROM produit).',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les ventes d\'une chaîne de pharmacies',
      enonce:
        "PHARMACIE(code_pharma, nom, commune)\nMEDICAMENT(code_med, libelle, prix)\nVENTE(num_vente, date_vente, quantite, #code_pharma, #code_med)",
      questions: [
        'Le libellé du médicament le plus cher.',
        'Les médicaments dont le prix est supérieur au prix moyen.',
        'Le nom des pharmacies de Cocody qui ont vendu du paracétamol.',
        'Les médicaments qui n\'ont jamais été vendus.',
        'Le nom des pharmacies qui n\'ont réalisé aucune vente.',
      ],
      langage: 'texte',
      solution: `1. SELECT libelle FROM medicament
   WHERE prix = (SELECT MAX(prix) FROM medicament);

2. SELECT libelle, prix FROM medicament
   WHERE prix > (SELECT AVG(prix) FROM medicament);

3. SELECT nom FROM pharmacie
   WHERE commune = 'Cocody'
     AND code_pharma IN (SELECT v.code_pharma
                         FROM vente v
                         JOIN medicament m ON v.code_med = m.code_med
                         WHERE m.libelle = 'Paracétamol');

4. SELECT libelle FROM medicament
   WHERE code_med NOT IN (SELECT code_med FROM vente);

5. SELECT nom FROM pharmacie
   WHERE code_pharma NOT IN (SELECT code_pharma FROM vente);`,
      explication: 'Les questions 4 et 5 contiennent « jamais » et « aucune » : ce sont des négations, que seule une sous-requête (NOT IN ou NOT EXISTS) sait résoudre.',
    },
  ],
  exercice: {
    id: 'sql-au-dessus-moyenne',
    titre: 'Au-dessus de la moyenne en Algorithmique',
    consigne:
      'Affiche le nom et le prénom des étudiants dont la note en Algorithmique (ALGO) est supérieure à la moyenne des notes d\'Algorithmique. Utilise une jointure entre etudiant et note, et une sous-requête pour la moyenne.',
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- Nom et prénom des étudiants au-dessus de la moyenne en ALGO\n\n',
    indice: "… WHERE n.code_matiere = 'ALGO' AND n.note > (SELECT AVG(note) FROM note WHERE code_matiere = 'ALGO');",
    solution: `SELECT e.nom, e.prenom
FROM etudiant e
JOIN note n ON e.matricule = n.matricule
WHERE n.code_matiere = 'ALGO'
  AND n.note > (SELECT AVG(note) FROM note WHERE code_matiere = 'ALGO');`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'exists-any-et-all',
  titre: 'EXISTS, NOT EXISTS, ANY et ALL',
  duree: '35 min',
  objectifs: [
    'Écrire une sous-requête corrélée avec EXISTS et NOT EXISTS',
    'Connaître ANY et ALL et leurs équivalents avec MIN et MAX',
    'Exprimer une division (« tous ») avec une double négation',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'EXISTS et NOT EXISTS', sousTitre: 'Le résumé en 2 minutes', narration: 'EXISTS, NOT EXISTS, ANY et ALL, en deux minutes.' },
      {
        type: 'points',
        titre: 'EXISTS',
        points: ['Vrai si la sous-requête renvoie au moins une ligne', 'La sous-requête dépend de la ligne en cours : elle est corrélée', 'NOT EXISTS : « il n\'y a aucune ligne »'],
        narration: "EXISTS est vrai si la sous-requête renvoie au moins une ligne. Cette sous-requête fait référence à la ligne en cours de la requête principale : on dit qu'elle est corrélée. NOT EXISTS signifie : il n'y en a aucune.",
      },
      {
        type: 'comparaison',
        titre: 'ANY et ALL',
        colonnes: [
          { nom: '> ALL (…)', texte: 'plus grand que TOUS → > (SELECT MAX …)' },
          { nom: '> ANY (…)', texte: 'plus grand qu\'AU MOINS UN → > (SELECT MIN …)' },
        ],
        narration: "Supérieur à ALL signifie supérieur à toutes les valeurs, donc au maximum. Supérieur à ANY signifie supérieur à au moins une valeur, donc au minimum.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. EXISTS et NOT EXISTS' },
    {
      type: 'texte',
      contenu:
        "**EXISTS (sous-requête)** est **vrai** si la sous-requête renvoie **au moins une ligne**, faux sinon. Ce qu'elle renvoie importe peu (on écrit souvent `SELECT *` ou `SELECT 1`). La sous-requête fait référence à la **ligne en cours** de la requête principale (ici `e.matricule`) : elle est **corrélée**, c'est-à-dire réexécutée pour **chaque** ligne de la requête principale.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'NOT EXISTS : les étudiants sans note en Base de données',
      requete: `SELECT e.nom, e.prenom
FROM etudiant e
WHERE NOT EXISTS (SELECT *
                  FROM note n
                  WHERE n.matricule = e.matricule      -- lien avec la ligne en cours
                    AND n.code_matiere = 'BD');`,
      legende: 'Pour chaque étudiant e, on cherche une note de BD qui lui appartient. S\'il n\'y en a aucune, NOT EXISTS est vrai et l\'étudiant est affiché.',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'EXISTS : les filières qui ont au moins une étudiante',
      requete: `SELECT f.libelle
FROM filiere f
WHERE EXISTS (SELECT 1
              FROM etudiant e
              WHERE e.code_filiere = f.code_filiere
                AND e.sexe = 'F');`,
    },
    {
      type: 'encadre',
      variante: 'astuce',
      titre: 'NOT EXISTS plutôt que NOT IN',
      contenu:
        "NOT EXISTS donne le même résultat que NOT IN, mais n'a pas le piège des valeurs NULL, et il est souvent plus rapide sur les grosses tables. Beaucoup de professeurs le préfèrent.",
    },

    { type: 'titre', contenu: '2. ANY et ALL' },
    {
      type: 'texte',
      contenu:
        "**ANY** (ou SOME) et **ALL** comparent une valeur à **une liste** renvoyée par une sous-requête. `x > ALL (liste)` : x est plus grand que **toutes** les valeurs. `x > ANY (liste)` : x est plus grand qu'**au moins une** valeur. Ils existent en MySQL, PostgreSQL et Oracle, et apparaissent dans les sujets. **SQLite** (le moteur de ce site) ne les connaît pas, mais on peut toujours les remplacer par MAX ou MIN.",
    },
    {
      type: 'code',
      langage: 'sql',
      titre: 'ANY / ALL (MySQL, Oracle) et leurs équivalents',
      code: `-- Les notes supérieures à TOUTES les notes d'anglais
SELECT * FROM note
WHERE note > ALL (SELECT note FROM note WHERE code_matiere = 'ANG');
-- équivalent :
WHERE note > (SELECT MAX(note) FROM note WHERE code_matiere = 'ANG');

-- Les notes supérieures à AU MOINS UNE note d'anglais
WHERE note > ANY (SELECT note FROM note WHERE code_matiere = 'ANG');
-- équivalent :
WHERE note > (SELECT MIN(note) FROM note WHERE code_matiere = 'ANG');

-- = ANY est équivalent à IN ; <> ALL est équivalent à NOT IN`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Les notes supérieures à toutes les notes d\'anglais (version SQLite)',
      requete: `SELECT matricule, code_matiere, note
FROM note
WHERE note > (SELECT MAX(note) FROM note WHERE code_matiere = 'ANG');`,
      legende: 'La meilleure note d\'anglais est 16 : seules les notes strictement supérieures (17) sont affichées.',
    },

    { type: 'titre', contenu: '3. La division avec NOT EXISTS' },
    {
      type: 'texte',
      contenu:
        "Pour les questions avec **« tous »** (la division de l'algèbre relationnelle), on utilise une **double négation** : « les étudiants notés dans **toutes** les matières de coefficient 3 » = « les étudiants pour lesquels **il n'existe pas** de matière de coefficient 3 dans laquelle **ils n'ont pas** de note ».",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Notés dans toutes les matières de coefficient 3',
      requete: `SELECT e.nom, e.prenom
FROM etudiant e
WHERE NOT EXISTS (
    SELECT *
    FROM matiere m
    WHERE m.coefficient = 3
      AND NOT EXISTS (SELECT *
                      FROM note n
                      WHERE n.matricule = e.matricule
                        AND n.code_matiere = m.code_matiere)
);`,
      legende: 'Lis-la de l\'intérieur : « une note de e dans m n\'existe pas » = m est une matière de coef 3 qui manque à e. On garde e s\'il n\'y a AUCUNE matière manquante.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`EXISTS (…)` : vrai si au moins une ligne ; `NOT EXISTS` : aucune ligne.',
        'Sous-requête **corrélée** : elle utilise une colonne de la requête principale (e.matricule).',
        '`> ALL` ≡ `> (SELECT MAX …)` ; `> ANY` ≡ `> (SELECT MIN …)` ; `= ANY` ≡ `IN`.',
        '« Tous » → double `NOT EXISTS` (ou GROUP BY … HAVING COUNT).',
      ],
    },
    {
      type: 'quiz',
      question: 'Quel est l\'équivalent de « prix < ALL (SELECT prix FROM produit WHERE categorie = \'Luxe\') » ?',
      options: ['prix < (SELECT MAX(prix) …)', 'prix < (SELECT MIN(prix) …)', 'prix IN (…)'],
      bonneReponse: 1,
      explication: 'Être plus petit que TOUS les prix revient à être plus petit que le plus petit d\'entre eux : MIN.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les clients d\'une banque',
      enonce:
        "CLIENT(num_client, nom, ville)\nCOMPTE(num_compte, type_compte, solde, #num_client)\nOPERATION(num_op, date_op, montant, sens, #num_compte)   -- sens : 'D' (dépôt) ou 'R' (retrait)",
      questions: [
        'Avec EXISTS, le nom des clients qui possèdent au moins un compte épargne.',
        'Avec NOT EXISTS, le numéro des comptes sur lesquels il n\'y a eu aucune opération.',
        'Les comptes dont le solde est supérieur à tous les soldes des comptes courants (écris la version avec ALL, puis la version avec MAX).',
        'Le nom des clients qui possèdent tous les types de comptes existants.',
      ],
      langage: 'texte',
      solution: `1. SELECT c.nom FROM client c
   WHERE EXISTS (SELECT * FROM compte k
                 WHERE k.num_client = c.num_client
                   AND k.type_compte = 'Épargne');

2. SELECT k.num_compte FROM compte k
   WHERE NOT EXISTS (SELECT * FROM operation o
                     WHERE o.num_compte = k.num_compte);

3. SELECT num_compte, solde FROM compte
   WHERE solde > ALL (SELECT solde FROM compte WHERE type_compte = 'Courant');

   SELECT num_compte, solde FROM compte
   WHERE solde > (SELECT MAX(solde) FROM compte WHERE type_compte = 'Courant');

4. SELECT c.nom FROM client c
   WHERE NOT EXISTS (
       SELECT DISTINCT t.type_compte FROM compte t
       WHERE NOT EXISTS (SELECT * FROM compte k
                         WHERE k.num_client = c.num_client
                           AND k.type_compte = t.type_compte));`,
      explication: "Question 4 : « il n'existe pas de type de compte que le client ne possède pas ». C'est le schéma de la double négation, à connaître par cœur.",
    },
  ],
  exercice: {
    id: 'sql-not-exists',
    titre: 'Les étudiants sans note en Algorithmique',
    consigne:
      'Avec NOT EXISTS, affiche le nom et le prénom des étudiants qui n\'ont aucune note en Algorithmique (ALGO).',
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- Étudiants sans note en ALGO (NOT EXISTS)\n\n',
    indice: "SELECT e.nom, e.prenom FROM etudiant e WHERE NOT EXISTS (SELECT * FROM note n WHERE n.matricule = e.matricule AND n.code_matiere = 'ALGO');",
    solution: `SELECT e.nom, e.prenom
FROM etudiant e
WHERE NOT EXISTS (SELECT *
                  FROM note n
                  WHERE n.matricule = e.matricule
                    AND n.code_matiere = 'ALGO');`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'sous-requetes-correlees-et-dans-from',
  titre: 'Sous-requêtes corrélées, dans SELECT et dans FROM',
  duree: '35 min',
  objectifs: [
    'Comparer chaque ligne à un calcul sur son propre groupe (sous-requête corrélée)',
    'Placer une sous-requête dans SELECT pour calculer une colonne',
    'Utiliser une sous-requête dans FROM (table dérivée) et dans HAVING',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Sous-requêtes avancées', sousTitre: 'Le résumé en 2 minutes', narration: 'Les sous-requêtes corrélées et les tables dérivées, en deux minutes.' },
      {
        type: 'points',
        titre: 'Corrélée',
        points: ['Le meilleur de CHAQUE matière', 'La sous-requête calcule le maximum de la matière de la ligne en cours', 'Elle est réexécutée pour chaque ligne'],
        narration: "Pour trouver le meilleur de chaque matière, la sous-requête calcule le maximum de la matière de la ligne en cours. Elle est réexécutée pour chaque ligne.",
      },
      {
        type: 'points',
        titre: 'Dans FROM',
        points: ['Une sous-requête dans FROM crée une table temporaire', 'On peut ensuite l\'interroger comme une vraie table', 'Exemple : la moyenne des moyennes'],
        narration: "Une sous-requête placée dans FROM crée une table temporaire, qu'on interroge comme une vraie table, par exemple pour calculer la moyenne des moyennes.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. La sous-requête corrélée dans WHERE' },
    {
      type: 'texte',
      contenu:
        "« La meilleure note **de chaque** matière » : on ne compare pas à un maximum global, mais au maximum de **la même matière que la ligne en cours**. La sous-requête utilise donc une colonne de la requête principale (`n.code_matiere`) : elle est **corrélée**, et le SGBD la recalcule pour chaque ligne.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Le major de chaque matière',
      requete: `SELECT n.code_matiere, n.matricule, n.note
FROM note n
WHERE n.note = (SELECT MAX(n2.note)
                FROM note n2
                WHERE n2.code_matiere = n.code_matiere)   -- même matière
ORDER BY n.code_matiere;`,
      legende: 'On utilise deux alias de la même table (n et n2) pour distinguer la ligne en cours et les lignes de la sous-requête.',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Les notes au-dessus de la moyenne de leur matière',
      requete: `SELECT n.matricule, n.code_matiere, n.note
FROM note n
WHERE n.note > (SELECT AVG(n2.note)
                FROM note n2
                WHERE n2.code_matiere = n.code_matiere)
ORDER BY n.code_matiere, n.note DESC;`,
    },

    { type: 'titre', contenu: '2. Une sous-requête dans SELECT' },
    {
      type: 'texte',
      contenu:
        "Une sous-requête qui renvoie **une seule valeur** peut aussi servir de **colonne calculée** dans SELECT. Elle est corrélée à la ligne en cours. C'est une alternative au GROUP BY, pratique quand on veut garder toutes les lignes, y compris celles qui ont un total de zéro.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Le nombre de notes de chaque étudiant',
      requete: `SELECT e.nom, e.prenom,
       (SELECT COUNT(*) FROM note n WHERE n.matricule = e.matricule) AS nb_notes,
       (SELECT ROUND(AVG(note), 2) FROM note n WHERE n.matricule = e.matricule) AS moyenne
FROM etudiant e
ORDER BY moyenne DESC;`,
    },

    { type: 'titre', contenu: '3. Une sous-requête dans FROM' },
    {
      type: 'texte',
      contenu:
        "Une sous-requête placée dans **FROM** produit une **table temporaire** (une **table dérivée**), à laquelle on donne un alias. On l'interroge ensuite comme une vraie table. Utile pour faire un calcul **sur le résultat d'un autre calcul** : la moyenne des moyennes, le nombre d'étudiants admis…",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Combien d\'étudiants ont une moyenne d\'au moins 12 ?',
      requete: `SELECT COUNT(*) AS nb_etudiants
FROM (SELECT matricule, AVG(note) AS moyenne
      FROM note
      GROUP BY matricule) AS moyennes
WHERE moyenne >= 12;`,
      legende: 'Impossible en une seule requête simple : on ne peut pas faire COUNT(AVG(note)). La table dérivée « moyennes » contient une ligne par étudiant.',
    },
    {
      type: 'texte',
      contenu:
        "Une sous-requête peut enfin servir dans **HAVING** pour comparer des **groupes** : « les filières dont la moyenne dépasse la moyenne générale ».",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Les matières dont la moyenne dépasse la moyenne générale',
      requete: `SELECT code_matiere, ROUND(AVG(note), 2) AS moyenne
FROM note
GROUP BY code_matiere
HAVING AVG(note) > (SELECT AVG(note) FROM note);`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Corrélée : la sous-requête utilise une colonne de la ligne en cours (alias différents : n, n2).',
        '« Le meilleur de chaque … » → `WHERE x = (SELECT MAX(x) … WHERE même groupe)`.',
        'Dans SELECT : une colonne calculée par ligne.',
        'Dans FROM : une table dérivée avec un alias, pour calculer sur un calcul.',
        'Dans HAVING : comparer des groupes à une valeur globale.',
      ],
    },
    {
      type: 'quiz',
      question: 'Que faut-il pour « le produit le plus cher DE CHAQUE catégorie » ?',
      options: ['Une sous-requête simple avec MAX', 'Une sous-requête corrélée sur la catégorie', 'Un NOT IN'],
      bonneReponse: 1,
      explication: 'Le maximum doit être calculé pour la catégorie de chaque ligne : la sous-requête est corrélée.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les résultats d\'un championnat de football',
      enonce:
        "Un championnat inter-écoles d'Abidjan est géré avec :\nEQUIPE(code_equipe, nom, ecole)\nJOUEUR(num_joueur, nom, poste, #code_equipe)\nBUT(num_but, minute, #num_joueur, #num_match)",
      questions: [
        'Le nom des joueurs qui ont marqué plus de buts que la moyenne des buteurs (utilise une table dérivée).',
        'Pour chaque équipe, le joueur qui a marqué le plus de buts (sous-requête corrélée).',
        'Le nom de chaque équipe avec son nombre total de buts (sous-requête dans SELECT), y compris les équipes qui n\'ont pas marqué.',
      ],
      langage: 'texte',
      solution: `1. SELECT j.nom, t.nb
   FROM (SELECT num_joueur, COUNT(*) AS nb FROM but GROUP BY num_joueur) AS t
   JOIN joueur j ON j.num_joueur = t.num_joueur
   WHERE t.nb > (SELECT AVG(nb)
                 FROM (SELECT COUNT(*) AS nb FROM but GROUP BY num_joueur) AS t2);

2. SELECT j.code_equipe, j.nom, COUNT(*) AS nb
   FROM joueur j JOIN but b ON b.num_joueur = j.num_joueur
   GROUP BY j.code_equipe, j.num_joueur, j.nom
   HAVING COUNT(*) = (SELECT MAX(nb2)
                      FROM (SELECT COUNT(*) AS nb2
                            FROM joueur j2 JOIN but b2 ON b2.num_joueur = j2.num_joueur
                            WHERE j2.code_equipe = j.code_equipe
                            GROUP BY j2.num_joueur) AS t);

3. SELECT e.nom,
          (SELECT COUNT(*) FROM but b JOIN joueur j ON b.num_joueur = j.num_joueur
           WHERE j.code_equipe = e.code_equipe) AS total_buts
   FROM equipe e;`,
      explication: "La question 3 montre l'avantage de la sous-requête dans SELECT : une équipe sans but apparaît avec 0, alors qu'une jointure avec GROUP BY la ferait disparaître.",
    },
  ],
  exercice: {
    id: 'sql-major-par-matiere',
    titre: 'Le major de chaque matière',
    consigne:
      'Avec une sous-requête corrélée, affiche pour chaque matière (code_matiere) le matricule et la note de l\'étudiant qui a la meilleure note dans cette matière.',
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- code_matiere, matricule, note : la meilleure note de chaque matière\n\n',
    indice: 'WHERE n.note = (SELECT MAX(n2.note) FROM note n2 WHERE n2.code_matiere = n.code_matiere)',
    solution: `SELECT n.code_matiere, n.matricule, n.note
FROM note n
WHERE n.note = (SELECT MAX(n2.note)
                FROM note n2
                WHERE n2.code_matiere = n.code_matiere);`,
  },
}

export const leconsSousRequetes: Lecon[] = [lecon1, lecon2, lecon3]
