import type { Lecon } from '../types'

/*
 * Algorithmique — Chapitre 6 : Récursivité (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'principe-de-la-recursivite',
  titre: 'Le principe de la récursivité',
  duree: '35 min',
  objectifs: [
    'Comprendre ce qu\'est un sous-programme récursif',
    'Identifier le cas de base (condition d\'arrêt) et le cas général',
    'Faire la trace d\'un appel récursif (la pile des appels)',
    'Écrire une fonction récursive en algorithme et en JavaScript',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'La récursivité', sousTitre: 'Le résumé en 2 minutes', narration: 'Le principe de la récursivité, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une fonction qui s\'appelle elle-même',
        points: ['On ramène le problème au MÊME problème, en plus petit', 'Cas de base : on répond directement', 'Cas général : on s\'appelle avec un problème plus petit'],
        narration: "Une fonction récursive est une fonction qui s'appelle elle-même. Elle ramène le problème au même problème, en plus petit, jusqu'à un cas de base où elle répond directement.",
      },
      {
        type: 'code',
        titre: 'La factorielle',
        lignes: ['Fonction Fact(n : entier) : entier', '    Si n <= 1 Alors Retourner 1', '    Sinon Retourner n * Fact(n - 1)', 'FinFonction'],
        etapes: [
          { ligne: 2, variables: { appel: 'Fact(3)' }, note: '3 × Fact(2)' },
          { ligne: 2, variables: { appel: 'Fact(2)' }, note: '2 × Fact(1)' },
          { ligne: 1, variables: { appel: 'Fact(1)' }, note: 'Cas de base : 1' },
          { ligne: 2, variables: { résultat: '3 × 2 × 1 = 6' }, note: 'On remonte les résultats' },
        ],
        narration: "Factorielle de trois vaut trois fois factorielle de deux, qui vaut deux fois factorielle de un. Factorielle de un est le cas de base : elle vaut un. Les résultats remontent alors : six.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Qu\'est-ce que la récursivité ?' },
    {
      type: 'texte',
      contenu:
        "Un sous-programme **récursif** est un sous-programme qui **s'appelle lui-même**. L'idée : résoudre un problème en le ramenant au **même problème**, mais **plus petit**, jusqu'à arriver à un cas si simple qu'on connaît directement la réponse. Beaucoup de définitions mathématiques sont naturellement récursives : n! = n × (n − 1)!, avec 1! = 1.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Dans une file d'attente, tu veux savoir ta position sans te retourner. Tu demandes à la personne devant toi : « Quelle est ta position ? ». Elle pose la même question à celle de devant, et ainsi de suite. La première personne de la file répond « 1 » (**cas de base**). Chacun ajoute 1 à la réponse reçue et la transmet derrière (**cas général**) : la réponse remonte jusqu'à toi.",
    },

    { type: 'titre', contenu: '2. Les deux parties obligatoires' },
    {
      type: 'tableau',
      entetes: ['Partie', 'Rôle', 'Factorielle'],
      lignes: [
        ['Cas de base (condition d\'arrêt)', 'Un cas simple où l\'on répond SANS s\'appeler', 'Si n <= 1 : Retourner 1'],
        ['Cas général', 'On s\'appelle avec un problème PLUS PETIT, qui se rapproche du cas de base', 'Retourner n × Fact(n − 1)'],
      ],
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'La factorielle récursive',
      code: `Fonction Fact(n : entier) : entier
Début
    Si n <= 1 Alors
        Retourner 1                   { cas de base }
    Sinon
        Retourner n * Fact(n - 1)     { cas général : n diminue }
    FinSi
FinFonction`,
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Sans cas de base : appels infinis',
      contenu:
        "Si on oublie le cas de base, ou si l'appel ne se rapproche pas du cas de base (par exemple `Fact(n + 1)`), la fonction s'appelle **sans fin**. Chaque appel occupe un peu de mémoire : le programme plante avec un **débordement de pile** (stack overflow). Vérifie toujours : 1) il y a un cas de base ; 2) chaque appel s'en rapproche.",
    },

    { type: 'titre', contenu: '3. La trace : la pile des appels' },
    {
      type: 'texte',
      contenu:
        "Quand Fact(4) appelle Fact(3), Fact(4) **attend** le résultat avant de terminer son calcul. Les appels s'**empilent** jusqu'au cas de base, puis les résultats **remontent** et chaque appel termine son calcul. Au BTS, on demande souvent cette trace.",
    },
    {
      type: 'tableau',
      titre: 'Trace de Fact(4)',
      entetes: ['Étape', 'Appel', 'Ce qu\'il calcule', 'Résultat renvoyé'],
      lignes: [
        ['Descente', 'Fact(4)', '4 × Fact(3)  … attend', ''],
        ['Descente', 'Fact(3)', '3 × Fact(2)  … attend', ''],
        ['Descente', 'Fact(2)', '2 × Fact(1)  … attend', ''],
        ['Cas de base', 'Fact(1)', 'n <= 1', '1'],
        ['Remontée', 'Fact(2)', '2 × 1', '2'],
        ['Remontée', 'Fact(3)', '3 × 2', '6'],
        ['Remontée', 'Fact(4)', '4 × 6', '24'],
      ],
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'En JavaScript',
      code: `function fact(n) {
  if (n <= 1) {
    return 1;
  }
  return n * fact(n - 1);
}

for (let i = 1; i <= 6; i++) {
  console.log(i + "! = " + fact(i));
}`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Récursif = qui **s\'appelle lui-même** sur un problème **plus petit**.',
        'Toujours un **cas de base** (réponse directe) et un **cas général** (appel récursif).',
        'Chaque appel doit se **rapprocher** du cas de base, sinon : appels infinis.',
        'Trace : les appels s\'empilent (descente), puis les résultats remontent.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quel est le cas de base de : Fonction S(n) : Si n = 0 Alors Retourner 0 Sinon Retourner n + S(n − 1) ?',
      options: ['n + S(n − 1)', 'Si n = 0 Alors Retourner 0', 'S(n − 1)'],
      bonneReponse: 1,
      explication: 'Le cas de base est le cas où la fonction répond sans s\'appeler : n = 0, elle renvoie 0.',
    },
    {
      type: 'quiz',
      question: 'Que se passe-t-il avec Fonction F(n) : Retourner n * F(n + 1) ?',
      options: ['Elle renvoie n!', 'Elle s\'appelle sans fin : pas de cas de base, et n augmente', 'Elle renvoie 0'],
      bonneReponse: 1,
      explication: 'Il n\'y a pas de cas de base, et n + 1 s\'éloigne au lieu de se rapprocher d\'un cas simple.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : trace',
      enonce: 'Fais la trace de Mystere(3) et dis ce que calcule cette fonction.\n\nFonction Mystere(n : entier) : entier\nDébut\n    Si n = 0 Alors\n        Retourner 0\n    Sinon\n        Retourner 2 * n - 1 + Mystere(n - 1)\n    FinSi\nFinFonction',
      langage: 'texte',
      solution: `Mystere(3) = 5 + Mystere(2)
Mystere(2) = 3 + Mystere(1)
Mystere(1) = 1 + Mystere(0)
Mystere(0) = 0                       (cas de base)
Remontée : Mystere(1) = 1, Mystere(2) = 4, Mystere(3) = 9

La fonction calcule la somme des n premiers nombres impairs
(1 + 3 + 5 = 9), qui vaut n².`,
      explication: 'Faire la trace sur 2 ou 3 valeurs permet souvent de deviner ce que calcule une fonction inconnue.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le capital d\'un placement',
      enonce:
        "Un client place 100 000 F à la banque à 5 % d'intérêts par an. Le capital de l'année n vaut le capital de l'année n − 1 multiplié par 1,05 ; le capital de l'année 0 est le capital de départ.",
      questions: [
        'Écris la définition récursive du capital : C(0) = ? et C(n) = ?',
        'Écris la fonction récursive Capital(depart : réel, taux : réel, n : entier) : réel.',
        'Fais la trace de Capital(100000, 0.05, 3).',
        'Écris la version itérative (avec une boucle).',
      ],
      langage: 'texte',
      solution: `1. C(0) = départ          (cas de base)
   C(n) = C(n − 1) × (1 + taux)   pour n ≥ 1

2. Fonction Capital(depart : réel, taux : réel, n : entier) : réel
   Début
       Si n = 0 Alors
           Retourner depart
       Sinon
           Retourner Capital(depart, taux, n - 1) * (1 + taux)
       FinSi
   FinFonction

3. Capital(…, 3) = Capital(…, 2) × 1,05
   Capital(…, 2) = Capital(…, 1) × 1,05
   Capital(…, 1) = Capital(…, 0) × 1,05
   Capital(…, 0) = 100 000                       (cas de base)
   Remontée : 105 000 → 110 250 → 115 762,50 F

4. Fonction CapitalIteratif(depart : réel, taux : réel, n : entier) : réel
   Variables i : entier ; c : réel
   Début
       c ← depart
       Pour i ← 1 à n Faire
           c ← c * (1 + taux)
       FinPour
       Retourner c
   FinFonction`,
      explication: 'Toute suite définie par « la valeur de n dépend de celle de n − 1 » s\'écrit naturellement en récursif.',
    },
  ],
  exercice: {
    id: 'algo-somme-recursive',
    titre: 'La somme de 1 à n en récursif',
    consigne:
      'Complète la fonction récursive somme(n) qui renvoie 1 + 2 + … + n, avec somme(0) = 0. Ne fais pas de boucle : la fonction doit s\'appeler elle-même. On attend « Somme : 55 » (pour n = 10).',
    langage: 'javascript',
    codeDepart: `function somme(n) {
  // Cas de base : si n vaut 0, renvoie 0
  // Cas général : renvoie n + somme(n - 1)
  return 0;
}

console.log("Somme : " + somme(10));
`,
    sortieAttendue: ['Somme : 55'],
    indice: 'if (n === 0) { return 0; } return n + somme(n - 1);',
    solution: `function somme(n) {
  if (n === 0) {
    return 0;
  }
  return n + somme(n - 1);
}

console.log("Somme : " + somme(10));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'exemples-classiques-recursifs',
  titre: 'Les algorithmes récursifs classiques',
  duree: '35 min',
  objectifs: [
    'Écrire la puissance, le PGCD et la suite de Fibonacci en récursif',
    'Appliquer la récursivité aux nombres (somme des chiffres) et aux chaînes',
    'Écrire une procédure récursive',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les classiques', sousTitre: 'Le résumé en 2 minutes', narration: 'Les algorithmes récursifs classiques, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Trois définitions récursives',
        colonnes: [
          { nom: 'Puissance', texte: 'xⁿ = x × xⁿ⁻¹, et x⁰ = 1' },
          { nom: 'PGCD (Euclide)', texte: 'PGCD(a, b) = PGCD(b, a MOD b), et PGCD(a, 0) = a' },
          { nom: 'Fibonacci', texte: 'F(n) = F(n−1) + F(n−2), F(0) = 0, F(1) = 1' },
        ],
        narration: "Trois classiques : la puissance, x puissance n égale x fois x puissance n moins un. Le PGCD avec l'algorithme d'Euclide. Et la suite de Fibonacci, où chaque terme est la somme des deux précédents.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. La puissance' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'xⁿ = x × xⁿ⁻¹',
      code: `Fonction Puissance(x : réel, n : entier) : réel
Début
    Si n = 0 Alors
        Retourner 1
    Sinon
        Retourner x * Puissance(x, n - 1)
    FinSi
FinFonction`,
    },

    { type: 'titre', contenu: '2. Le PGCD : l\'algorithme d\'Euclide' },
    {
      type: 'texte',
      contenu:
        "Le **PGCD** (plus grand commun diviseur) de deux entiers sert par exemple à simplifier une fraction. L'algorithme d'**Euclide** dit : le PGCD de a et b est égal au PGCD de b et du **reste** de a par b ; quand le reste est nul, le PGCD est le dernier diviseur. C'est une définition récursive.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'PGCD(a, b) = PGCD(b, a MOD b)',
      code: `Fonction PGCD(a : entier, b : entier) : entier
Début
    Si b = 0 Alors
        Retourner a
    Sinon
        Retourner PGCD(b, a MOD b)
    FinSi
FinFonction`,
    },
    {
      type: 'tableau',
      titre: 'Trace de PGCD(48, 36)',
      entetes: ['Appel', 'a MOD b', 'Appel suivant'],
      lignes: [
        ['PGCD(48, 36)', '48 MOD 36 = 12', 'PGCD(36, 12)'],
        ['PGCD(36, 12)', '36 MOD 12 = 0', 'PGCD(12, 0)'],
        ['PGCD(12, 0)', 'b = 0 : cas de base', 'renvoie 12'],
      ],
      legende: '48/36 se simplifie donc en 4/3 (on divise par 12).',
    },

    { type: 'titre', contenu: '3. La suite de Fibonacci' },
    {
      type: 'texte',
      contenu:
        "Dans la suite de **Fibonacci**, chaque terme est la somme des **deux précédents** : 0, 1, 1, 2, 3, 5, 8, 13, 21… Il faut donc **deux** cas de base (F(0) et F(1)), et le cas général fait **deux** appels récursifs.",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Fibonacci en JavaScript',
      code: `function fib(n) {
  if (n === 0) return 0;     // premier cas de base
  if (n === 1) return 1;     // second cas de base
  return fib(n - 1) + fib(n - 2);
}

let suite = [];
for (let i = 0; i <= 10; i++) {
  suite.push(fib(i));
}
console.log(suite.join(", "));`,
    },

    { type: 'titre', contenu: '4. Sur les nombres et les chaînes' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'La somme des chiffres d\'un nombre',
      code: `Fonction SommeChiffres(n : entier) : entier
Début
    Si n < 10 Alors
        Retourner n                              { un seul chiffre }
    Sinon
        Retourner (n MOD 10) + SommeChiffres(n DIV 10)
    FinSi
FinFonction
{ SommeChiffres(2026) = 6 + SommeChiffres(202) = 6 + 2 + 0 + 2 = 10 }`,
      legende: 'n MOD 10 donne le dernier chiffre, n DIV 10 enlève le dernier chiffre : le nombre devient plus petit à chaque appel.',
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Inverser une chaîne',
      code: `function inverser(s) {
  if (s.length <= 1) return s;              // cas de base
  // dernier caractère + inverse du reste
  return s[s.length - 1] + inverser(s.substring(0, s.length - 1));
}

console.log(inverser("Abidjan"));
console.log(inverser("KAYAK") === "KAYAK" ? "KAYAK est un palindrome" : "Pas un palindrome");`,
    },

    { type: 'titre', contenu: '5. Une procédure récursive' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Le compte à rebours',
      code: `Procédure CompteARebours(n : entier)
Début
    Si n = 0 Alors
        Écrire("Bonne année !")
    Sinon
        Écrire(n)
        CompteARebours(n - 1)
    FinSi
FinProcédure`,
      legende: 'Si on place Écrire(n) APRÈS l\'appel récursif, les nombres s\'affichent dans l\'ordre inverse (1, 2, 3…) : les affichages se font pendant la remontée.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Puissance : `x⁰ = 1` ; `xⁿ = x × xⁿ⁻¹`.',
        'PGCD : `PGCD(a, 0) = a` ; `PGCD(a, b) = PGCD(b, a MOD b)`.',
        'Fibonacci : deux cas de base, deux appels récursifs.',
        'Nombres : `MOD 10` (dernier chiffre), `DIV 10` (enlever le dernier chiffre).',
        'Une procédure peut aussi être récursive ; l\'ordre des instructions avant/après l\'appel change l\'affichage.',
      ],
    },
    {
      type: 'quiz',
      question: 'Que renvoie PGCD(35, 14) ?',
      options: ['14', '7', '1'],
      bonneReponse: 1,
      explication: 'PGCD(35, 14) → PGCD(14, 7) → PGCD(7, 0) → 7.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Questions de récursivité',
      enonce: 'Réponds aux questions suivantes.',
      questions: [
        'Écris une fonction récursive NbChiffres(n : entier) : entier qui renvoie le nombre de chiffres de n (n ≥ 0).',
        'Écris une fonction récursive Produit(a, b : entier) : entier qui calcule a × b en n\'utilisant que des additions (b ≥ 0).',
        'Écris une fonction récursive SommeTableau(T : TabEntiers, n : entier) : entier qui renvoie la somme des n premières cases de T.',
      ],
      langage: 'texte',
      solution: `1. Fonction NbChiffres(n : entier) : entier
   Début
       Si n < 10 Alors
           Retourner 1
       Sinon
           Retourner 1 + NbChiffres(n DIV 10)
       FinSi
   FinFonction

2. Fonction Produit(a : entier, b : entier) : entier
   Début
       Si b = 0 Alors
           Retourner 0
       Sinon
           Retourner a + Produit(a, b - 1)
       FinSi
   FinFonction

3. Fonction SommeTableau(T : TabEntiers, n : entier) : entier
   Début
       Si n = 0 Alors
           Retourner 0
       Sinon
           Retourner T[n] + SommeTableau(T, n - 1)
       FinSi
   FinFonction`,
      explication: 'La méthode est toujours la même : 1) quel est le cas le plus simple ? 2) comment exprimer le cas n à partir d\'un cas plus petit ?',
    },
  ],
  exercice: {
    id: 'algo-pgcd-recursif',
    titre: 'Le PGCD par l\'algorithme d\'Euclide',
    consigne:
      'Complète la fonction récursive pgcd(a, b) : si b vaut 0, elle renvoie a ; sinon elle renvoie pgcd(b, a % b). On attend « PGCD(48, 36) = 12 » et « PGCD(17, 5) = 1 ».',
    langage: 'javascript',
    codeDepart: `function pgcd(a, b) {
  // Cas de base, puis appel récursif
  return 0;
}

console.log("PGCD(48, 36) = " + pgcd(48, 36));
console.log("PGCD(17, 5) = " + pgcd(17, 5));
`,
    sortieAttendue: ['PGCD(48, 36) = 12', 'PGCD(17, 5) = 1'],
    indice: 'if (b === 0) { return a; } return pgcd(b, a % b);',
    solution: `function pgcd(a, b) {
  if (b === 0) {
    return a;
  }
  return pgcd(b, a % b);
}

console.log("PGCD(48, 36) = " + pgcd(48, 36));
console.log("PGCD(17, 5) = " + pgcd(17, 5));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'recursif-ou-iteratif',
  titre: 'Récursif ou itératif ? Les tours de Hanoï',
  duree: '30 min',
  objectifs: [
    'Comparer une solution récursive et une solution itérative',
    'Comprendre le coût de certaines récursions (Fibonacci)',
    'Résoudre les tours de Hanoï, un problème naturellement récursif',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Récursif ou itératif ?', sousTitre: 'Le résumé en 2 minutes', narration: 'Choisir entre récursif et itératif, et les tours de Hanoï, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Avantages et inconvénients',
        colonnes: [
          { nom: 'Récursif', texte: 'Court, proche de la définition ; mais coûte de la mémoire, parfois très lent' },
          { nom: 'Itératif', texte: 'Plus long à écrire ; mais rapide et économe' },
        ],
        narration: "La version récursive est souvent plus courte et plus proche de la définition, mais elle consomme de la mémoire et peut être très lente. La version itérative, avec une boucle, est plus longue à écrire mais plus économe.",
      },
      {
        type: 'points',
        titre: 'Les tours de Hanoï',
        points: ['Déplacer n disques de A vers C', '1. n − 1 disques de A vers B', '2. le grand disque de A vers C', '3. n − 1 disques de B vers C'],
        narration: "Pour déplacer n disques, on déplace les n moins un disques du dessus sur la tour intermédiaire, puis le grand disque, puis on remet les n moins un disques par-dessus. C'est la récursivité à l'état pur.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Toute récursion a sa boucle' },
    {
      type: 'texte',
      contenu:
        "Un algorithme récursif peut presque toujours être réécrit avec une **boucle** (version **itérative**). La version récursive est souvent **plus courte** et **plus proche de la définition** ; la version itérative est souvent **plus rapide** et consomme **moins de mémoire**, car elle n'empile pas d'appels.",
    },
    {
      type: 'tableau',
      titre: 'La factorielle, deux versions',
      entetes: ['Récursive', 'Itérative'],
      lignes: [
        ['Fonction Fact(n : entier) : entier', 'Fonction Fact(n : entier) : entier'],
        ['Début', 'Variables i, f : entier'],
        ['    Si n <= 1 Alors Retourner 1', 'Début  f ← 1'],
        ['    Sinon Retourner n * Fact(n − 1)', '    Pour i ← 2 à n Faire f ← f * i FinPour'],
        ['    FinSi', '    Retourner f'],
        ['FinFonction', 'FinFonction'],
      ],
    },

    { type: 'titre', contenu: '2. Le piège de Fibonacci' },
    {
      type: 'texte',
      contenu:
        "La version récursive de Fibonacci est très élégante, mais **très lente** : fib(5) appelle fib(4) et fib(3), mais fib(4) recalcule aussi fib(3)… Les mêmes calculs sont refaits des milliers de fois. Le nombre d'appels explose. La version itérative, qui garde les deux derniers termes, fait seulement n tours de boucle.",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Compter les appels',
      code: `let nbAppels = 0;
function fib(n) {
  nbAppels++;
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

function fibIteratif(n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    let c = a + b;
    a = b;
    b = c;
  }
  return a;
}

for (let n of [10, 20, 25]) {
  nbAppels = 0;
  let r = fib(n);
  console.log("fib(" + n + ") = " + r + " : " + nbAppels + " appels récursifs, " + n + " tours en itératif");
}
console.log("Vérification itérative : fib(25) = " + fibIteratif(25));`,
      legende: 'Pour fib(25), plus de 240 000 appels contre 25 tours de boucle ! Pour fib(50), la version récursive prendrait des heures.',
    },

    { type: 'titre', contenu: '3. Les tours de Hanoï' },
    {
      type: 'texte',
      contenu:
        "Trois tiges A, B, C. Sur A, n disques de tailles décroissantes. But : tout déplacer sur C, **un disque à la fois**, sans jamais poser un disque sur un plus petit. Ce problème semble difficile, mais la solution récursive tient en trois lignes : pour déplacer n disques de A vers C, on déplace les **n − 1** disques du dessus de A vers **B** (en se servant de C), puis le **grand disque** de A vers C, puis les **n − 1** disques de B vers C (en se servant de A).",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'La solution récursive',
      code: `Procédure Hanoi(n : entier, depart : caractère, arrivee : caractère, inter : caractère)
Début
    Si n > 0 Alors
        Hanoi(n - 1, depart, inter, arrivee)
        Écrire("Déplacer un disque de ", depart, " vers ", arrivee)
        Hanoi(n - 1, inter, arrivee, depart)
    FinSi
FinProcédure

{ Appel : Hanoi(3, 'A', 'C', 'B') }`,
      legende: 'Pour n disques, il faut 2ⁿ − 1 déplacements : 7 pour 3 disques, 1 023 pour 10 disques. Le cas de base est n = 0 : rien à faire.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Récursif : court et proche de la définition ; itératif : plus rapide et économe.',
        'Certaines récursions recalculent les mêmes valeurs (Fibonacci) : elles deviennent très lentes.',
        'Hanoï : n − 1 disques vers l\'intermédiaire, le grand disque, n − 1 disques vers l\'arrivée.',
        'On choisit la récursivité quand le problème se décompose naturellement en sous-problèmes identiques.',
      ],
    },
    {
      type: 'quiz',
      question: 'Combien de déplacements faut-il pour résoudre les tours de Hanoï avec 4 disques ?',
      options: ['8', '15', '16'],
      bonneReponse: 1,
      explication: '2⁴ − 1 = 15.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Comparer deux versions',
      enonce: 'On veut calculer la somme des chiffres d\'un nombre entier positif.',
      questions: [
        'Écris la version récursive.',
        'Écris la version itérative.',
        'Fais la trace de la version récursive pour n = 4508.',
        'Laquelle des deux versions conseillerais-tu ? Justifie.',
      ],
      langage: 'texte',
      solution: `1. Fonction SommeChiffres(n : entier) : entier
   Début
       Si n < 10 Alors Retourner n
       Sinon Retourner (n MOD 10) + SommeChiffres(n DIV 10)
       FinSi
   FinFonction

2. Fonction SommeChiffresIter(n : entier) : entier
   Variables s : entier
   Début
       s ← 0
       TantQue n > 0 Faire
           s ← s + n MOD 10
           n ← n DIV 10
       FinTantQue
       Retourner s
   FinFonction

3. SommeChiffres(4508) = 8 + SommeChiffres(450)
   SommeChiffres(450)  = 0 + SommeChiffres(45)
   SommeChiffres(45)   = 5 + SommeChiffres(4)
   SommeChiffres(4)    = 4                     (cas de base)
   Remontée : 4 → 9 → 9 → 17

4. Les deux sont correctes et rapides (un appel ou un tour par chiffre).
   La version récursive est plus courte et proche de la définition ; la
   version itérative n'empile pas d'appels. Pour un nombre (au plus une
   vingtaine de chiffres), les deux conviennent : on peut choisir la plus
   lisible. Pour des données très grandes, on préfère l'itératif.`,
      explication: 'Au BTS, une réponse justifiée par la lisibilité ET par le coût en mémoire est attendue.',
    },
  ],
  exercice: {
    id: 'algo-hanoi',
    titre: 'Les tours de Hanoï',
    consigne:
      'Complète la fonction récursive hanoi(n, depart, arrivee, inter) pour qu\'elle affiche chaque déplacement sous la forme « A -> C » et compte les déplacements. Pour 3 disques, on attend les 7 déplacements A -> C, A -> B, C -> B, A -> C, B -> A, B -> C, A -> C, puis « Déplacements : 7 ».',
    langage: 'javascript',
    codeDepart: `let compteur = 0;

function hanoi(n, depart, arrivee, inter) {
  // Si n > 0 :
  //   1. déplace n - 1 disques de depart vers inter
  //   2. affiche le déplacement depart -> arrivee et ajoute 1 au compteur
  //   3. déplace n - 1 disques de inter vers arrivee
}

hanoi(3, "A", "C", "B");
console.log("Déplacements : " + compteur);
`,
    sortieAttendue: ['A -> C', 'A -> B', 'C -> B', 'A -> C', 'B -> A', 'B -> C', 'A -> C', 'Déplacements : 7'],
    indice: 'if (n > 0) { hanoi(n - 1, depart, inter, arrivee); console.log(depart + " -> " + arrivee); compteur++; hanoi(n - 1, inter, arrivee, depart); }',
    solution: `let compteur = 0;

function hanoi(n, depart, arrivee, inter) {
  if (n > 0) {
    hanoi(n - 1, depart, inter, arrivee);
    console.log(depart + " -> " + arrivee);
    compteur++;
    hanoi(n - 1, inter, arrivee, depart);
  }
}

hanoi(3, "A", "C", "B");
console.log("Déplacements : " + compteur);
`,
  },
}

export const leconsRecursiviteAlgo: Lecon[] = [lecon1, lecon2, lecon3]
