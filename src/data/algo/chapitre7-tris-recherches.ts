import type { Lecon } from '../types'

/*
 * Algorithmique — Chapitre 7 : Tris et recherches (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'tri-par-selection-et-tri-a-bulles',
  titre: 'Le tri par sélection et le tri à bulles',
  duree: '40 min',
  objectifs: [
    'Comprendre pourquoi on trie des données',
    'Échanger deux cases d\'un tableau',
    'Écrire et dérouler le tri par sélection',
    'Écrire et dérouler le tri à bulles, avec arrêt anticipé',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Trier un tableau', sousTitre: 'Le résumé en 2 minutes', narration: 'Le tri par sélection et le tri à bulles, en deux minutes.' },
      {
        type: 'points',
        titre: 'Le tri par sélection',
        points: ['Chercher le plus petit élément', 'L\'échanger avec la 1re case', 'Recommencer sur le reste du tableau'],
        narration: "Le tri par sélection cherche le plus petit élément, l'échange avec la première case, puis recommence avec le reste du tableau, à partir de la deuxième case, et ainsi de suite.",
      },
      {
        type: 'points',
        titre: 'Le tri à bulles',
        points: ['Comparer chaque case à sa voisine', 'Les échanger si elles sont dans le désordre', 'Le plus grand « remonte » à la fin, comme une bulle'],
        narration: "Le tri à bulles compare chaque case à sa voisine et les échange si elles sont dans le désordre. À chaque passage, le plus grand élément remonte à la fin, comme une bulle.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi trier ?' },
    {
      type: 'texte',
      contenu:
        "**Trier**, c'est ranger les éléments d'un tableau dans un ordre : **croissant** (du plus petit au plus grand) ou **décroissant**, numérique ou alphabétique. Un tableau trié permet d'afficher un **classement** (le palmarès d'une classe), de trouver immédiatement le minimum et le maximum, et surtout de **rechercher très vite** une valeur (leçon 3). Il existe de nombreux algorithmes de tri ; le BTS demande de connaître les plus simples et de savoir les **dérouler**.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'L\'outil de base : échanger deux cases',
      code: `Procédure Echanger(Var T : TabEntiers, i : entier, j : entier)
Variables
    tmp : entier
Début
    tmp ← T[i]
    T[i] ← T[j]
    T[j] ← tmp
FinProcédure`,
      legende: "Écrire T[i] ← T[j] puis T[j] ← T[i] ne marche pas : la première instruction écrase T[i]. La variable temporaire est indispensable.",
    },

    { type: 'titre', contenu: '2. Le tri par sélection' },
    {
      type: 'texte',
      contenu:
        "**Principe** : au 1er passage, on cherche la **position du plus petit** élément de tout le tableau, et on l'échange avec la **1re case**. Au 2e passage, on cherche le plus petit parmi les cases 2 à N et on l'échange avec la **2e case**. Et ainsi de suite. Après **N − 1 passages**, le tableau est trié (la dernière case est forcément la plus grande).",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Tri par sélection (ordre croissant)',
      code: `Procédure TriSelection(Var T : TabEntiers, n : entier)
Variables
    i, j, posMin : entier
Début
    Pour i ← 1 à n - 1 Faire
        posMin ← i
        Pour j ← i + 1 à n Faire
            Si T[j] < T[posMin] Alors
                posMin ← j
            FinSi
        FinPour
        Si posMin <> i Alors
            Echanger(T, i, posMin)
        FinSi
    FinPour
FinProcédure`,
    },
    {
      type: 'tableau',
      titre: 'Déroulement sur T = [40, 10, 30, 50, 20]',
      entetes: ['Passage i', 'Plus petit de i à n', 'Échange', 'T après le passage'],
      lignes: [
        ['Départ', '', '', '40  10  30  50  20'],
        ['1', '10 (position 2)', 'T[1] ↔ T[2]', '10 | 40  30  50  20'],
        ['2', '20 (position 5)', 'T[2] ↔ T[5]', '10  20 | 30  50  40'],
        ['3', '30 (position 3)', 'aucun', '10  20  30 | 50  40'],
        ['4', '40 (position 5)', 'T[4] ↔ T[5]', '10  20  30  40 | 50'],
      ],
      legende: 'La barre | sépare la partie triée (à gauche, définitive) du reste.',
    },

    { type: 'titre', contenu: '3. Le tri à bulles' },
    {
      type: 'texte',
      contenu:
        "**Principe** : on parcourt le tableau en comparant chaque case à sa **voisine de droite** ; si elles sont dans le désordre, on les **échange**. À la fin du premier passage, le **plus grand** élément est arrivé à la dernière case (il « remonte » comme une bulle). On recommence. Amélioration : si un passage n'a fait **aucun échange**, le tableau est déjà trié et on s'arrête.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Tri à bulles avec arrêt anticipé',
      code: `Procédure TriBulles(Var T : TabEntiers, n : entier)
Variables
    i : entier
    echange : booléen
Début
    Répéter
        echange ← Faux
        Pour i ← 1 à n - 1 Faire
            Si T[i] > T[i + 1] Alors
                Echanger(T, i, i + 1)
                echange ← Vrai
            FinSi
        FinPour
    Jusqu'à NON echange
FinProcédure`,
    },
    {
      type: 'tableau',
      titre: 'Premier passage sur T = [7, 3, 9, 1]',
      entetes: ['i', 'Comparaison', 'Échange ?', 'T'],
      lignes: [
        ['1', '7 > 3', 'oui', '3  7  9  1'],
        ['2', '7 > 9', 'non', '3  7  9  1'],
        ['3', '9 > 1', 'oui', '3  7  1  9'],
      ],
      legende: 'Après ce passage, 9 (le plus grand) est à sa place définitive. Il faudra encore deux passages avec échanges, puis un passage sans échange pour s\'arrêter.',
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Les deux tris en JavaScript',
      code: `function triSelection(t) {
  for (let i = 0; i < t.length - 1; i++) {
    let posMin = i;
    for (let j = i + 1; j < t.length; j++) {
      if (t[j] < t[posMin]) posMin = j;
    }
    [t[i], t[posMin]] = [t[posMin], t[i]];   // échange
  }
}

function triBulles(t) {
  let echange, passages = 0;
  do {
    echange = false;
    passages++;
    for (let i = 0; i < t.length - 1; i++) {
      if (t[i] > t[i + 1]) {
        [t[i], t[i + 1]] = [t[i + 1], t[i]];
        echange = true;
      }
    }
  } while (echange);
  return passages;
}

let a = [40, 10, 30, 50, 20];
triSelection(a);
console.log("Sélection : " + a.join(" "));

let b = [7, 3, 9, 1];
let p = triBulles(b);
console.log("Bulles : " + b.join(" ") + " (" + p + " passages)");`,
      legende: 'En JavaScript, [x, y] = [y, x] échange deux valeurs en une ligne. Pour un tri décroissant, on inverse les comparaisons.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Échange : toujours avec une variable temporaire.',
        '**Sélection** : chercher la position du minimum de i à n, l\'échanger avec T[i] ; n − 1 passages.',
        '**Bulles** : comparer les voisines T[i] et T[i + 1], échanger si désordre ; arrêt quand un passage ne fait aucun échange.',
        'Ordre décroissant : inverser le sens des comparaisons.',
        'Savoir faire le **tableau de déroulement** passage par passage.',
      ],
    },
    {
      type: 'quiz',
      question: 'Dans le tri par sélection d\'un tableau de 8 cases, combien de passages fait la boucle principale ?',
      options: ['8', '7', '64'],
      bonneReponse: 1,
      explication: 'n − 1 = 7 passages : quand les 7 premières cases sont à leur place, la dernière l\'est aussi.',
    },
    {
      type: 'quiz',
      question: 'Combien de passages fait le tri à bulles (avec arrêt anticipé) sur un tableau déjà trié ?',
      options: ['Aucun', 'Un seul', 'n − 1'],
      bonneReponse: 1,
      explication: 'Un passage sans aucun échange suffit à constater que le tableau est trié.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : déroulement complet',
      enonce: 'Déroule le tri par sélection en ordre DÉCROISSANT sur T = [12, 45, 7, 30, 18].',
      langage: 'texte',
      solution: `En ordre décroissant, on cherche le PLUS GRAND à chaque passage.
Départ                   : 12  45   7  30  18
i = 1 : max = 45 (pos 2) : 45 | 12   7  30  18
i = 2 : max = 30 (pos 4) : 45  30 |  7  12  18
i = 3 : max = 18 (pos 5) : 45  30  18 | 12   7
i = 4 : max = 12 (pos 4) : 45  30  18  12 |  7   (aucun échange)
Résultat : 45 30 18 12 7`,
      explication: 'Seul le test change : Si T[j] > T[posMax].',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le palmarès d\'une classe',
      enonce:
        "On dispose de deux tableaux : noms[1..N] (chaînes) et moyennes[1..N] (réels), où moyennes[i] est la moyenne de l'étudiant noms[i]. On veut afficher le palmarès, du meilleur au moins bon.",
      questions: [
        'Pourquoi ne peut-on pas trier seulement le tableau moyennes ?',
        'Écris la procédure TriPalmares(Var noms : TabNoms, Var moyennes : TabMoy, n : entier) avec le tri par sélection.',
        'Écris la procédure qui affiche le palmarès sous la forme « 1er : KONE Awa (15.50) ».',
      ],
      langage: 'texte',
      solution: `1. Si on ne déplace que les moyennes, chaque moyenne ne correspond plus
   au bon nom (même indice). À chaque échange de moyennes, il faut
   échanger aussi les noms correspondants.

2. Procédure TriPalmares(Var noms : TabNoms, Var moyennes : TabMoy, n : entier)
   Variables
       i, j, posMax : entier
       tmpMoy : réel
       tmpNom : chaîne
   Début
       Pour i ← 1 à n - 1 Faire
           posMax ← i
           Pour j ← i + 1 à n Faire
               Si moyennes[j] > moyennes[posMax] Alors
                   posMax ← j
               FinSi
           FinPour
           tmpMoy ← moyennes[i]
           moyennes[i] ← moyennes[posMax]
           moyennes[posMax] ← tmpMoy
           tmpNom ← noms[i]
           noms[i] ← noms[posMax]
           noms[posMax] ← tmpNom
       FinPour
   FinProcédure

3. Procédure AfficherPalmares(noms : TabNoms, moyennes : TabMoy, n : entier)
   Variables i : entier
   Début
       Pour i ← 1 à n Faire
           Si i = 1 Alors
               Écrire("1er : ", noms[i], " (", moyennes[i], ")")
           Sinon
               Écrire(i, "e : ", noms[i], " (", moyennes[i], ")")
           FinSi
       FinPour
   FinProcédure`,
      explication: 'Les deux tableaux sont en Var dans TriPalmares (ils sont modifiés), mais en entrée dans AfficherPalmares (seulement lus).',
    },
  ],
  exercice: {
    id: 'algo-tri-selection',
    titre: 'Programmer le tri par sélection',
    consigne:
      'Complète la fonction triSelection(t) pour qu\'elle trie le tableau dans l\'ordre croissant. On attend « Trié : 10 20 30 40 50 ».',
    langage: 'javascript',
    codeDepart: `function triSelection(t) {
  for (let i = 0; i < t.length - 1; i++) {
    // 1. Cherche posMin, la position du plus petit élément entre i et la fin
    // 2. Échange t[i] et t[posMin]

  }
}

let t = [40, 10, 30, 50, 20];
triSelection(t);
console.log("Trié : " + t.join(" "));
`,
    sortieAttendue: ['Trié : 10 20 30 40 50'],
    indice: 'let posMin = i; for (let j = i + 1; j < t.length; j++) { if (t[j] < t[posMin]) posMin = j; } let tmp = t[i]; t[i] = t[posMin]; t[posMin] = tmp;',
    solution: `function triSelection(t) {
  for (let i = 0; i < t.length - 1; i++) {
    let posMin = i;
    for (let j = i + 1; j < t.length; j++) {
      if (t[j] < t[posMin]) {
        posMin = j;
      }
    }
    let tmp = t[i];
    t[i] = t[posMin];
    t[posMin] = tmp;
  }
}

let t = [40, 10, 30, 50, 20];
triSelection(t);
console.log("Trié : " + t.join(" "));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'tri-par-insertion',
  titre: 'Le tri par insertion et la comparaison des tris',
  duree: '35 min',
  objectifs: [
    'Écrire et dérouler le tri par insertion',
    'Insérer une valeur dans un tableau déjà trié',
    'Comparer les tris selon le nombre de comparaisons',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Le tri par insertion', sousTitre: 'Le résumé en 2 minutes', narration: 'Le tri par insertion, en deux minutes.' },
      {
        type: 'points',
        titre: 'Comme un jeu de cartes',
        points: ['La partie gauche est déjà triée', 'On prend l\'élément suivant', 'On décale les plus grands vers la droite', 'On l\'insère à sa place'],
        narration: "Le tri par insertion fonctionne comme quand on range des cartes dans sa main : on prend chaque carte et on la glisse à sa place parmi les cartes déjà rangées, en décalant les plus grandes.",
      },
      {
        type: 'comparaison',
        titre: 'Quel tri choisir ?',
        colonnes: [
          { nom: 'Sélection', texte: 'Toujours le même nombre de comparaisons' },
          { nom: 'Bulles / Insertion', texte: 'Très rapides si le tableau est presque trié' },
        ],
        narration: "Les trois tris font environ n au carré sur deux comparaisons dans le pire cas. Mais le tri à bulles et le tri par insertion sont très rapides quand le tableau est déjà presque trié.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Le principe' },
    {
      type: 'texte',
      contenu:
        "Le tri par **insertion** est celui qu'on utilise naturellement pour ranger des **cartes** dans sa main. La partie **gauche** du tableau est déjà triée (au départ, la seule case T[1]). On prend l'élément suivant (`x ← T[i]`), on **décale d'une case vers la droite** tous les éléments triés plus grands que x, puis on **insère** x dans la place libérée.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Tri par insertion',
      code: `Procédure TriInsertion(Var T : TabEntiers, n : entier)
Variables
    i, j, x : entier
Début
    Pour i ← 2 à n Faire
        x ← T[i]                    { l'élément à placer }
        j ← i - 1
        TantQue j >= 1 ET T[j] > x Faire
            T[j + 1] ← T[j]         { on décale vers la droite }
            j ← j - 1
        FinTantQue
        T[j + 1] ← x                { on insère dans la place libre }
    FinPour
FinProcédure`,
    },
    {
      type: 'tableau',
      titre: 'Déroulement sur T = [30, 10, 40, 20]',
      entetes: ['i', 'x', 'Décalages', 'T après insertion'],
      lignes: [
        ['Départ', '', '', '30 | 10  40  20'],
        ['2', '10', '30 décalé', '10  30 | 40  20'],
        ['3', '40', 'aucun (30 < 40)', '10  30  40 | 20'],
        ['4', '20', '40 puis 30 décalés', '10  20  30  40'],
      ],
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'L\'ordre des conditions',
      contenu:
        "Dans `TantQue j >= 1 ET T[j] > x`, il faut tester `j >= 1` **en premier** : quand j vaut 0, T[0] n'existe pas. La plupart des langages arrêtent l'évaluation dès que la première condition est fausse.",
    },

    { type: 'titre', contenu: '2. Insérer dans un tableau trié' },
    {
      type: 'texte',
      contenu:
        "Le cœur du tri par insertion sert aussi tout seul : **ajouter un nouvel élément** dans un tableau **déjà trié** sans tout retrier. On décale les éléments plus grands, puis on place la nouvelle valeur. C'est ce que fait un logiciel qui tient une liste de clients toujours classée.",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Insérer un nouveau prix dans une liste triée',
      code: `function insererTrie(t, x) {
  let j = t.length - 1;
  t.push(0);                       // une case de plus à la fin
  while (j >= 0 && t[j] > x) {
    t[j + 1] = t[j];               // décalage
    j--;
  }
  t[j + 1] = x;
}

let prix = [500, 750, 1500, 4500];
insererTrie(prix, 1000);
console.log(prix.join(" "));
insererTrie(prix, 200);
console.log(prix.join(" "));`,
    },

    { type: 'titre', contenu: '3. Comparer les tris' },
    {
      type: 'texte',
      contenu:
        "Pour comparer deux algorithmes, on compte le nombre d'**opérations** (ici, les comparaisons) en fonction de la taille n du tableau. Pour les trois tris simples, dans le pire cas, on fait environ **n² / 2** comparaisons : pour 1 000 éléments, environ 500 000. On dit que leur **complexité** est **quadratique**. Il existe des tris plus rapides (tri rapide, tri fusion) étudiés plus tard.",
    },
    {
      type: 'tableau',
      entetes: ['Tri', 'Principe', 'Tableau déjà trié', 'Pire cas'],
      lignes: [
        ['Sélection', 'chercher le minimum, l\'échanger', '≈ n²/2 comparaisons (aucun gain)', '≈ n²/2'],
        ['Bulles (arrêt anticipé)', 'échanger les voisines', 'n − 1 comparaisons (1 passage)', '≈ n²/2'],
        ['Insertion', 'insérer dans la partie triée', 'n − 1 comparaisons', '≈ n²/2'],
      ],
      legende: 'Le tri par insertion est le meilleur des trois en pratique, surtout quand les données sont déjà presque triées.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '**Insertion** : `x ← T[i]`, décaler les éléments triés plus grands que x, puis `T[j + 1] ← x`.',
        'Tester `j >= 1` avant `T[j] > x`.',
        'Insérer dans un tableau trié = une seule étape du tri par insertion.',
        'Les trois tris simples : ≈ n²/2 comparaisons dans le pire cas (complexité quadratique).',
      ],
    },
    {
      type: 'quiz',
      question: 'Dans le tri par insertion, que fait-on des éléments triés plus grands que x ?',
      options: ['On les échange avec x', 'On les décale d\'une case vers la droite', 'On les supprime'],
      bonneReponse: 1,
      explication: 'On les décale pour libérer la place où x sera inséré.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La liste d\'attente d\'une clinique',
      enonce:
        "Une clinique de Cocody classe les patients en attente par niveau d'urgence (de 1, le plus urgent, à 5). Le tableau urgences[1..n] est toujours trié par ordre croissant d'urgence.",
      questions: [
        'Écris la procédure InsererPatient(Var T : TabEntiers, Var n : entier, u : entier) qui ajoute un patient d\'urgence u à sa place.',
        'Déroule-la sur T = [1, 2, 2, 4, 5] avec u = 3.',
        'Pourquoi n est-il en Var ?',
        'Pourquoi est-il plus efficace d\'insérer à la bonne place que d\'ajouter à la fin puis de retrier tout le tableau ?',
      ],
      langage: 'texte',
      solution: `1. Procédure InsererPatient(Var T : TabEntiers, Var n : entier, u : entier)
   Variables j : entier
   Début
       j ← n
       TantQue j >= 1 ET T[j] > u Faire
           T[j + 1] ← T[j]
           j ← j - 1
       FinTantQue
       T[j + 1] ← u
       n ← n + 1
   FinProcédure

2. j = 5 : T[5] = 5 > 3 → décalage, T = [1, 2, 2, 4, 5, 5]
   j = 4 : T[4] = 4 > 3 → décalage, T = [1, 2, 2, 4, 4, 5]
   j = 3 : T[3] = 2 > 3 ? non → arrêt
   T[4] ← 3 → T = [1, 2, 2, 3, 4, 5], n = 6

3. La procédure ajoute un élément : le nombre de patients augmente, et
   l'algorithme principal doit connaître la nouvelle taille.

4. Insérer coûte au plus n décalages. Retrier tout le tableau avec un tri
   simple coûte environ n²/2 comparaisons : pour 100 patients, au plus
   100 opérations contre environ 5 000.`,
      explication: 'Remarque : le nouveau patient d\'urgence 3 passe après les patients déjà en attente avec la même urgence (on s\'arrête quand T[j] > u est faux, pas >=). C\'est le comportement attendu : à urgence égale, premier arrivé, premier servi.',
    },
  ],
  exercice: {
    id: 'algo-tri-insertion',
    titre: 'Classer des noms par ordre alphabétique',
    consigne:
      'Complète le tri par insertion pour ranger les noms par ordre alphabétique (en JavaScript, deux chaînes se comparent avec < et >). On attend « Ali Awa Mariam Serge Yao ».',
    langage: 'javascript',
    codeDepart: `function triInsertion(t) {
  for (let i = 1; i < t.length; i++) {
    let x = t[i];
    let j = i - 1;
    // Décale vers la droite les éléments plus grands que x, puis insère x

  }
}

let noms = ["Yao", "Awa", "Mariam", "Ali", "Serge"];
triInsertion(noms);
console.log(noms.join(" "));
`,
    sortieAttendue: ['Ali Awa Mariam Serge Yao'],
    indice: 'while (j >= 0 && t[j] > x) { t[j + 1] = t[j]; j--; } t[j + 1] = x;',
    solution: `function triInsertion(t) {
  for (let i = 1; i < t.length; i++) {
    let x = t[i];
    let j = i - 1;
    while (j >= 0 && t[j] > x) {
      t[j + 1] = t[j];
      j--;
    }
    t[j + 1] = x;
  }
}

let noms = ["Yao", "Awa", "Mariam", "Ali", "Serge"];
triInsertion(noms);
console.log(noms.join(" "));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'recherche-dichotomique',
  titre: 'La recherche dichotomique',
  duree: '35 min',
  objectifs: [
    'Comprendre le principe de la dichotomie (couper en deux)',
    'Écrire la recherche dichotomique itérative et récursive',
    'Comparer recherche séquentielle et dichotomique',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'La dichotomie', sousTitre: 'Le résumé en 2 minutes', narration: 'La recherche dichotomique, en deux minutes.' },
      {
        type: 'points',
        titre: 'Couper en deux',
        points: ['Le tableau doit être TRIÉ', 'On regarde l\'élément du milieu', 'Trop grand → on cherche à gauche ; trop petit → à droite', 'À chaque étape, on élimine la moitié'],
        narration: "La recherche dichotomique ne marche que sur un tableau trié. On regarde l'élément du milieu : s'il est trop grand, on cherche dans la moitié gauche, sinon dans la moitié droite. À chaque étape, on élimine la moitié des cases.",
      },
      {
        type: 'comparaison',
        titre: '1 000 000 de cases',
        colonnes: [
          { nom: 'Séquentielle', texte: 'jusqu\'à 1 000 000 de comparaisons' },
          { nom: 'Dichotomique', texte: 'au plus 20 comparaisons' },
        ],
        narration: "Sur un million de cases, la recherche séquentielle peut faire un million de comparaisons. La dichotomie en fait au plus vingt.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Le principe' },
    {
      type: 'texte',
      contenu:
        "Pour chercher un mot dans un **dictionnaire**, personne ne lit les pages une par une : on ouvre au milieu, on regarde si le mot est avant ou après, et on recommence dans la bonne moitié. C'est la **recherche dichotomique** (« couper en deux »). Condition indispensable : le tableau doit être **trié**. On garde deux bornes, **debut** et **fin**, qui délimitent la zone où la valeur peut encore se trouver.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Recherche dichotomique (version itérative)',
      code: `Fonction Dichotomie(T : TabEntiers, n : entier, x : entier) : entier
{ renvoie la position de x dans T trié, ou 0 si x est absent }
Variables
    debut, fin, milieu : entier
Début
    debut ← 1
    fin ← n
    TantQue debut <= fin Faire
        milieu ← (debut + fin) DIV 2
        Si T[milieu] = x Alors
            Retourner milieu
        SinonSi T[milieu] > x Alors
            fin ← milieu - 1          { x est à gauche }
        Sinon
            debut ← milieu + 1        { x est à droite }
        FinSi
    FinTantQue
    Retourner 0                       { zone vide : x est absent }
FinFonction`,
    },
    {
      type: 'tableau',
      titre: 'Chercher 31 dans T = [3, 8, 12, 17, 25, 31, 40, 52]',
      entetes: ['Étape', 'debut', 'fin', 'milieu', 'T[milieu]', 'Décision'],
      lignes: [
        ['1', '1', '8', '4', '17', '17 < 31 → à droite : debut ← 5'],
        ['2', '5', '8', '6', '31', 'trouvé : position 6'],
      ],
      legende: 'Seulement 2 comparaisons, contre 6 en recherche séquentielle.',
    },
    {
      type: 'tableau',
      titre: 'Chercher 10 (absent)',
      entetes: ['Étape', 'debut', 'fin', 'milieu', 'T[milieu]', 'Décision'],
      lignes: [
        ['1', '1', '8', '4', '17', '17 > 10 → à gauche : fin ← 3'],
        ['2', '1', '3', '2', '8', '8 < 10 → à droite : debut ← 3'],
        ['3', '3', '3', '3', '12', '12 > 10 → à gauche : fin ← 2'],
        ['4', '3', '2', '', '', 'debut > fin : absent, renvoie 0'],
      ],
    },

    { type: 'titre', contenu: '2. La version récursive' },
    {
      type: 'texte',
      contenu:
        "La dichotomie est naturellement **récursive** : chercher dans [debut, fin], c'est chercher dans la moitié gauche ou dans la moitié droite. Les cas de base : la zone est vide (absent) ou l'élément du milieu est celui qu'on cherche.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Version récursive',
      code: `Fonction DichoRec(T : TabEntiers, debut : entier, fin : entier, x : entier) : entier
Variables milieu : entier
Début
    Si debut > fin Alors
        Retourner 0                              { zone vide }
    FinSi
    milieu ← (debut + fin) DIV 2
    Si T[milieu] = x Alors
        Retourner milieu
    SinonSi T[milieu] > x Alors
        Retourner DichoRec(T, debut, milieu - 1, x)
    Sinon
        Retourner DichoRec(T, milieu + 1, fin, x)
    FinSi
FinFonction

{ Appel : pos ← DichoRec(T, 1, n, x) }`,
    },

    { type: 'titre', contenu: '3. Séquentielle ou dichotomique ?' },
    {
      type: 'tableau',
      entetes: ['', 'Recherche séquentielle', 'Recherche dichotomique'],
      lignes: [
        ['Condition', 'aucune', 'tableau TRIÉ'],
        ['Comparaisons (pire cas) pour n = 1 000', '1 000', '10'],
        ['Pour n = 1 000 000', '1 000 000', '20'],
        ['Complexité', 'linéaire (proportionnelle à n)', 'logarithmique (log₂ n)'],
      ],
      legende: 'Chaque comparaison divise la zone par 2 : avec 20 comparaisons, on traite 2²⁰ ≈ 1 million de cases.',
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Compter les comparaisons',
      code: `function sequentielle(t, x) {
  let comp = 0;
  for (let i = 0; i < t.length; i++) {
    comp++;
    if (t[i] === x) return comp;
  }
  return comp;
}

function dichotomie(t, x) {
  let debut = 0, fin = t.length - 1, comp = 0;
  while (debut <= fin) {
    let milieu = Math.floor((debut + fin) / 2);
    comp++;
    if (t[milieu] === x) return comp;
    if (t[milieu] > x) fin = milieu - 1;
    else debut = milieu + 1;
  }
  return comp;
}

let t = [];
for (let i = 1; i <= 100000; i++) t.push(i * 2);   // 100 000 nombres pairs triés
console.log("Séquentielle : " + sequentielle(t, 199998) + " comparaisons");
console.log("Dichotomique : " + dichotomie(t, 199998) + " comparaisons");`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Dichotomie : uniquement sur un tableau **trié**.',
        '`milieu ← (debut + fin) DIV 2` ; trop grand → `fin ← milieu − 1` ; trop petit → `debut ← milieu + 1`.',
        'Arrêt : trouvé, ou `debut > fin` (absent).',
        'Au plus log₂(n) comparaisons : 20 pour un million de cases.',
      ],
    },
    {
      type: 'quiz',
      question: 'Combien de comparaisons au maximum pour une recherche dichotomique dans 1 000 éléments ?',
      options: ['10', '500', '1 000'],
      bonneReponse: 0,
      explication: '2¹⁰ = 1 024 : 10 divisions par deux suffisent.',
    },
    {
      type: 'quiz',
      question: 'Peut-on faire une recherche dichotomique dans [12, 5, 30, 8, 21] ?',
      options: ['Oui', 'Non : le tableau n\'est pas trié', 'Oui, mais plus lentement'],
      bonneReponse: 1,
      explication: 'La dichotomie suppose que le tableau est trié : sinon, on élimine des moitiés qui peuvent contenir la valeur.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le répertoire des abonnés',
      enonce:
        "Un opérateur gère 2 millions d'abonnés. Le tableau numeros[1..n] contient leurs numéros, triés par ordre croissant. Un agent saisit un numéro pour vérifier qu'il correspond à un abonné.",
      questions: [
        'Quelle méthode de recherche choisir ? Justifie avec un ordre de grandeur.',
        'Écris la fonction de recherche dichotomique qui renvoie la position du numéro, ou 0.',
        'Déroule la recherche de 45 dans T = [5, 12, 19, 27, 33, 45, 51, 60, 72].',
        'Que faut-il faire avant la recherche si les numéros ne sont pas triés ? Est-ce intéressant pour une seule recherche ?',
      ],
      langage: 'texte',
      solution: `1. La recherche dichotomique : au plus log₂(2 000 000) ≈ 21 comparaisons,
   contre jusqu'à 2 000 000 en recherche séquentielle.

2. Fonction Chercher(T : TabNumeros, n : entier, x : entier) : entier
   Variables debut, fin, milieu : entier
   Début
       debut ← 1
       fin ← n
       TantQue debut <= fin Faire
           milieu ← (debut + fin) DIV 2
           Si T[milieu] = x Alors
               Retourner milieu
           SinonSi T[milieu] > x Alors
               fin ← milieu - 1
           Sinon
               debut ← milieu + 1
           FinSi
       FinTantQue
       Retourner 0
   FinFonction

3. debut=1, fin=9 : milieu=5, T[5]=33 < 45 → debut=6
   debut=6, fin=9 : milieu=7, T[7]=51 > 45 → fin=6
   debut=6, fin=6 : milieu=6, T[6]=45 → trouvé, position 6
   (3 comparaisons)

4. Il faudrait d'abord trier le tableau. Pour UNE seule recherche, ce
   n'est pas intéressant : un tri coûte bien plus qu'une recherche
   séquentielle. Trier n'est rentable que si on fait beaucoup de
   recherches (ce qui est le cas pour un opérateur : on trie une fois,
   on cherche des millions de fois).`,
      explication: 'La question 4 vérifie que tu as compris la condition (tableau trié) et le coût du tri : c\'est un raisonnement apprécié des correcteurs.',
    },
  ],
  exercice: {
    id: 'algo-dichotomie',
    titre: 'Programmer la recherche dichotomique',
    consigne:
      'Complète la fonction dichotomie(t, x) : elle renvoie la position de x en comptant à partir de 1, ou 0 si x est absent. On attend « 31 trouvé à la position 6 » et « 10 absent ».',
    langage: 'javascript',
    codeDepart: `function dichotomie(t, x) {
  let debut = 0;
  let fin = t.length - 1;
  // Tant que debut <= fin : calcule milieu, compare t[milieu] à x,
  // renvoie milieu + 1 si trouvé, sinon déplace debut ou fin
  return 0;
}

let t = [3, 8, 12, 17, 25, 31, 40, 52];
for (let x of [31, 10]) {
  let pos = dichotomie(t, x);
  if (pos > 0) console.log(x + " trouvé à la position " + pos);
  else console.log(x + " absent");
}
`,
    sortieAttendue: ['31 trouvé à la position 6', '10 absent'],
    indice: 'while (debut <= fin) { let milieu = Math.floor((debut + fin) / 2); if (t[milieu] === x) return milieu + 1; if (t[milieu] > x) fin = milieu - 1; else debut = milieu + 1; }',
    solution: `function dichotomie(t, x) {
  let debut = 0;
  let fin = t.length - 1;
  while (debut <= fin) {
    let milieu = Math.floor((debut + fin) / 2);
    if (t[milieu] === x) {
      return milieu + 1;
    }
    if (t[milieu] > x) {
      fin = milieu - 1;
    } else {
      debut = milieu + 1;
    }
  }
  return 0;
}

let t = [3, 8, 12, 17, 25, 31, 40, 52];
for (let x of [31, 10]) {
  let pos = dichotomie(t, x);
  if (pos > 0) console.log(x + " trouvé à la position " + pos);
  else console.log(x + " absent");
}
`,
  },
}

export const leconsTrisAlgo: Lecon[] = [lecon1, lecon2, lecon3]
