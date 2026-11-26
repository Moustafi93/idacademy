import type { Lecon } from '../types'

/*
 * Algorithmique — Chapitre 9 : Listes chaînées, piles et files (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'pointeurs-et-listes-chainees',
  titre: 'Pointeurs et listes chaînées',
  duree: '40 min',
  objectifs: [
    'Comprendre la notion de pointeur en algorithme (^, Nil, Allouer, Libérer)',
    'Comprendre le principe d\'une liste chaînée : maillons, tête, Nil',
    'Insérer un élément en tête de liste',
    'Parcourir une liste pour afficher, compter, additionner',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les listes chaînées', sousTitre: 'Le résumé en 2 minutes', narration: 'Les pointeurs et les listes chaînées, en deux minutes.' },
      {
        type: 'points',
        titre: 'Le maillon',
        points: ['Une valeur', 'L\'adresse du maillon suivant (un pointeur)', 'Le dernier pointe sur Nil', 'On garde l\'adresse du premier : la tête'],
        narration: "Une liste chaînée est une suite de maillons. Chaque maillon contient une valeur et l'adresse du maillon suivant. Le dernier pointe sur Nil, c'est-à-dire sur rien, et on garde l'adresse du premier, la tête.",
      },
      {
        type: 'code',
        titre: 'Parcourir la liste',
        lignes: ['p ← tete', 'TantQue p <> Nil Faire', '    Écrire(p^.valeur)', '    p ← p^.suivant', 'FinTantQue'],
        etapes: [
          { ligne: 0, variables: { p: 'maillon 1' } },
          { ligne: 2, variables: { p: 'maillon 1' }, sortie: '10' },
          { ligne: 3, variables: { p: 'maillon 2' }, note: 'On suit le lien' },
          { ligne: 1, variables: { p: 'Nil' }, note: 'Fin de la liste' },
        ],
        narration: "Pour parcourir la liste, un pointeur p part de la tête et suit les liens, de maillon en maillon, jusqu'à arriver à Nil.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Les pointeurs en algorithme' },
    {
      type: 'texte',
      contenu:
        "Un **pointeur** est une variable qui contient l'**adresse** d'une autre variable en mémoire. Il permet de **créer des variables pendant l'exécution** (allocation dynamique), exactement quand on en a besoin. C'est la base des **listes chaînées**, dont la taille peut grandir et rétrécir librement, contrairement à un tableau.",
    },
    {
      type: 'tableau',
      titre: 'Les notations',
      entetes: ['Notation', 'Signification'],
      lignes: [
        ['p : ^entier', 'p est un pointeur sur un entier'],
        ['Allouer(p)', 'réserve une nouvelle variable en mémoire ; p contient son adresse'],
        ['p^', 'la variable pointée par p (p^ ← 15 range 15 dans cette variable)'],
        ['Nil', 'valeur spéciale : le pointeur ne pointe sur rien'],
        ['Libérer(p)', 'rend la mémoire de la variable pointée'],
      ],
      legende: 'Ce sont les notations du Pascal (^, nil, new, dispose). Certains cours écrivent Nouveau(p), NULL ou p→valeur : le principe est le même. En C : int *p, malloc, *p, NULL, free.',
    },

    { type: 'titre', contenu: '2. Le principe de la liste chaînée' },
    {
      type: 'texte',
      contenu:
        "Une **liste chaînée** est une suite de **maillons** (ou cellules). Chaque maillon contient une **valeur** et un **pointeur** vers le maillon **suivant**. Le dernier maillon pointe sur **Nil**. On ne garde dans une variable que l'adresse du **premier** maillon : la **tête** de liste. Une liste vide, c'est `tete = Nil`.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Un **jeu de piste** : chaque balise donne une information et indique où se trouve la balise suivante. Il suffit de connaître la première balise pour suivre tout le parcours. Ajouter une étape ne demande que de changer une indication, sans déplacer les autres balises.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Déclarer le type maillon',
      code: `Type
    PMaillon = ^Maillon
    Maillon = Enregistrement
        valeur : entier
        suivant : PMaillon        { adresse du maillon suivant, ou Nil }
    FinEnregistrement

Variables
    tete : PMaillon`,
      legende: 'Le maillon contient un pointeur vers un maillon du même type : c\'est une structure « auto-référencée ».',
    },
    {
      type: 'tableau',
      titre: 'Tableau ou liste chaînée ?',
      entetes: ['', 'Tableau', 'Liste chaînée'],
      lignes: [
        ['Taille', 'fixée à la déclaration', 'grandit et rétrécit librement'],
        ['Accès à l\'élément n° i', 'direct : T[i]', 'parcourir depuis la tête'],
        ['Insérer ou supprimer au milieu', 'décaler les éléments', 'modifier un ou deux pointeurs'],
      ],
    },

    { type: 'titre', contenu: '3. Insérer en tête' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Ajouter un élément en tête de liste',
      code: `Procédure InsererTete(Var tete : PMaillon, v : entier)
Variables
    nouveau : PMaillon
Début
    Allouer(nouveau)              { 1. créer le maillon }
    nouveau^.valeur ← v           { 2. y ranger la valeur }
    nouveau^.suivant ← tete       { 3. le relier à l'ancienne tête }
    tete ← nouveau                { 4. il devient la tête }
FinProcédure`,
      legende: 'tete est en Var : la procédure la modifie. L\'ordre des étapes 3 et 4 est important : si on écrit d\'abord tete ← nouveau, on perd l\'adresse de l\'ancienne liste.',
    },

    { type: 'titre', contenu: '4. Parcourir une liste' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Afficher et compter',
      code: `Procédure Afficher(tete : PMaillon)
Variables p : PMaillon
Début
    p ← tete
    TantQue p <> Nil Faire
        Écrire(p^.valeur, " → ")
        p ← p^.suivant                { on avance au maillon suivant }
    FinTantQue
    Écrire("Nil")
FinProcédure

Fonction Longueur(tete : PMaillon) : entier
Variables p : PMaillon ; n : entier
Début
    n ← 0
    p ← tete
    TantQue p <> Nil Faire
        n ← n + 1
        p ← p^.suivant
    FinTantQue
    Retourner n
FinFonction`,
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'En JavaScript : des objets reliés',
      code: `function insererTete(tete, v) {
  return { valeur: v, suivant: tete };   // le nouveau maillon pointe sur l'ancienne tête
}

let tete = null;                         // liste vide (Nil)
tete = insererTete(tete, 30);
tete = insererTete(tete, 20);
tete = insererTete(tete, 10);

let texte = "";
let p = tete;
while (p !== null) {
  texte = texte + p.valeur + " → ";
  p = p.suivant;
}
console.log(texte + "null");`,
      legende: 'En JavaScript, un maillon est un objet { valeur, suivant }, et null joue le rôle de Nil. La mémoire est libérée automatiquement.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Pointeur : `p : ^Type`, `Allouer(p)`, `p^`, `Nil`, `Libérer(p)`.',
        'Maillon : une valeur + `suivant : PMaillon`. Liste vide : `tete = Nil`.',
        'Insertion en tête : Allouer, remplir, `nouveau^.suivant ← tete`, puis `tete ← nouveau`.',
        'Parcours : `p ← tete` ; `TantQue p <> Nil` ; `p ← p^.suivant`.',
      ],
    },
    {
      type: 'quiz',
      question: 'On insère 5, puis 8, puis 2 en tête d\'une liste vide. Que donne l\'affichage ?',
      options: ['5 → 8 → 2 → Nil', '2 → 8 → 5 → Nil', '8 → 5 → 2 → Nil'],
      bonneReponse: 1,
      explication: 'Chaque nouvel élément passe devant les autres : le dernier inséré (2) est en tête.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : somme et maximum',
      enonce: 'Écris les fonctions Somme(tete : PMaillon) : entier et Maximum(tete : PMaillon) : entier (on suppose la liste non vide pour Maximum).',
      langage: 'algo',
      solution: `Fonction Somme(tete : PMaillon) : entier
Variables p : PMaillon ; s : entier
Début
    s ← 0
    p ← tete
    TantQue p <> Nil Faire
        s ← s + p^.valeur
        p ← p^.suivant
    FinTantQue
    Retourner s
FinFonction

Fonction Maximum(tete : PMaillon) : entier
Variables p : PMaillon ; m : entier
Début
    m ← tete^.valeur
    p ← tete^.suivant
    TantQue p <> Nil Faire
        Si p^.valeur > m Alors m ← p^.valeur FinSi
        p ← p^.suivant
    FinTantQue
    Retourner m
FinFonction`,
      explication: 'Ce sont les mêmes algorithmes que sur un tableau : seule la façon d\'avancer change (p ← p^.suivant au lieu de i ← i + 1).',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Questions de cours sur les listes',
      enonce: 'Réponds aux questions suivantes.',
      questions: [
        'Définis : pointeur, Nil, liste chaînée, tête de liste.',
        'Donne deux avantages et un inconvénient de la liste chaînée par rapport au tableau.',
        'Déclare le type nécessaire pour une liste chaînée de clients (nom et solde).',
        'Que se passe-t-il si, dans InsererTete, on écrit tete ← nouveau AVANT nouveau^.suivant ← tete ?',
      ],
      langage: 'texte',
      solution: `1. Pointeur : variable qui contient l'adresse d'une autre variable.
   Nil : valeur d'un pointeur qui ne pointe sur rien.
   Liste chaînée : suite de maillons, chacun contenant une valeur et
   l'adresse du maillon suivant.
   Tête de liste : pointeur vers le premier maillon (Nil si la liste est vide).

2. Avantages : taille non fixée à l'avance ; insertion et suppression
   sans décaler les éléments.
   Inconvénient : pas d'accès direct au n-ième élément (il faut parcourir
   depuis la tête) ; un pointeur de plus par maillon (mémoire).

3. Type
       PClient = ^Client
       Client = Enregistrement
           nom : chaîne
           solde : réel
           suivant : PClient
       FinEnregistrement

4. tete pointe sur le nouveau maillon, puis nouveau^.suivant ← tete fait
   pointer le nouveau maillon sur… lui-même. L'adresse de l'ancienne liste
   est perdue : tous les anciens maillons sont inaccessibles, et un
   parcours tournerait à l'infini.`,
      explication: 'La question 4 teste la compréhension réelle des pointeurs : faire un schéma avec des boîtes et des flèches permet d\'y répondre facilement.',
    },
  ],
  exercice: {
    id: 'algo-liste-longueur-somme',
    titre: 'Longueur et somme d\'une liste',
    consigne:
      'La liste est construite par insertion en tête de 10, 20, 30, 40. Complète les fonctions longueur(tete) et somme(tete) qui parcourent la liste. On attend « Liste : 40 30 20 10 », « Longueur : 4 » et « Somme : 100 ».',
    langage: 'javascript',
    codeDepart: `function insererTete(tete, v) {
  return { valeur: v, suivant: tete };
}

function longueur(tete) {
  // Parcours avec p = tete, jusqu'à p === null
  return 0;
}

function somme(tete) {
  // Même parcours, en additionnant p.valeur
  return 0;
}

let tete = null;
for (let v of [10, 20, 30, 40]) tete = insererTete(tete, v);

let valeurs = [];
for (let p = tete; p !== null; p = p.suivant) valeurs.push(p.valeur);
console.log("Liste : " + valeurs.join(" "));
console.log("Longueur : " + longueur(tete));
console.log("Somme : " + somme(tete));
`,
    sortieAttendue: ['Liste : 40 30 20 10', 'Longueur : 4', 'Somme : 100'],
    indice: 'let n = 0; let p = tete; while (p !== null) { n++; p = p.suivant; } return n;',
    solution: `function insererTete(tete, v) {
  return { valeur: v, suivant: tete };
}

function longueur(tete) {
  let n = 0;
  let p = tete;
  while (p !== null) {
    n++;
    p = p.suivant;
  }
  return n;
}

function somme(tete) {
  let s = 0;
  let p = tete;
  while (p !== null) {
    s = s + p.valeur;
    p = p.suivant;
  }
  return s;
}

let tete = null;
for (let v of [10, 20, 30, 40]) tete = insererTete(tete, v);

let valeurs = [];
for (let p = tete; p !== null; p = p.suivant) valeurs.push(p.valeur);
console.log("Liste : " + valeurs.join(" "));
console.log("Longueur : " + longueur(tete));
console.log("Somme : " + somme(tete));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'operations-sur-les-listes',
  titre: 'Insérer, rechercher et supprimer dans une liste',
  duree: '40 min',
  objectifs: [
    'Insérer un élément en fin de liste',
    'Rechercher un élément dans une liste',
    'Supprimer un élément en reliant le précédent au suivant',
    'Insérer dans une liste triée',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Opérations sur les listes', sousTitre: 'Le résumé en 2 minutes', narration: 'Insérer et supprimer dans une liste chaînée, en deux minutes.' },
      {
        type: 'points',
        titre: 'Supprimer un maillon',
        points: ['Trouver le maillon ET son précédent', 'Relier le précédent au suivant', 'Libérer le maillon'],
        narration: "Pour supprimer un maillon, on le cherche en gardant aussi le maillon précédent. On relie le précédent directement au suivant, puis on libère le maillon supprimé.",
      },
      {
        type: 'points',
        titre: 'Les cas particuliers',
        points: ['Liste vide', 'L\'élément est en tête : c\'est la tête qui change', 'L\'élément est absent'],
        narration: "Il faut toujours penser aux cas particuliers : la liste vide, l'élément en tête, où c'est la tête qui change, et l'élément absent.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Insérer en fin de liste' },
    {
      type: 'texte',
      contenu:
        "Pour ajouter **à la fin**, on parcourt la liste jusqu'au **dernier** maillon (celui dont `suivant` vaut Nil) et on le relie au nouveau maillon. **Cas particulier** : si la liste est vide, le nouveau maillon devient la tête.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Insertion en fin',
      code: `Procédure InsererFin(Var tete : PMaillon, v : entier)
Variables nouveau, p : PMaillon
Début
    Allouer(nouveau)
    nouveau^.valeur ← v
    nouveau^.suivant ← Nil                { ce sera le dernier }
    Si tete = Nil Alors
        tete ← nouveau                    { liste vide }
    Sinon
        p ← tete
        TantQue p^.suivant <> Nil Faire   { on s'arrête SUR le dernier }
            p ← p^.suivant
        FinTantQue
        p^.suivant ← nouveau
    FinSi
FinProcédure`,
      legende: 'Ici on teste p^.suivant <> Nil (et non p <> Nil) : on veut s\'arrêter sur le dernier maillon, pas après lui.',
    },

    { type: 'titre', contenu: '2. Rechercher' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'La valeur est-elle dans la liste ?',
      code: `Fonction Rechercher(tete : PMaillon, v : entier) : booléen
Variables p : PMaillon
Début
    p ← tete
    TantQue p <> Nil ET p^.valeur <> v Faire
        p ← p^.suivant
    FinTantQue
    Retourner p <> Nil            { Vrai si on s'est arrêté sur v }
FinFonction`,
    },

    { type: 'titre', contenu: '3. Supprimer un élément' },
    {
      type: 'texte',
      contenu:
        "Pour supprimer le maillon qui contient v, on le cherche en gardant un pointeur **prec** sur le maillon **précédent**. On « saute » ensuite le maillon : `prec^.suivant ← p^.suivant`, puis on le libère. **Cas particulier** : si le maillon à supprimer est la **tête**, il n'a pas de précédent, et c'est la tête elle-même qui avance.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Suppression',
      code: `Procédure Supprimer(Var tete : PMaillon, v : entier)
Variables p, prec : PMaillon
Début
    prec ← Nil
    p ← tete
    TantQue p <> Nil ET p^.valeur <> v Faire
        prec ← p
        p ← p^.suivant
    FinTantQue
    Si p <> Nil Alors                       { v trouvé }
        Si prec = Nil Alors
            tete ← p^.suivant               { c'était la tête }
        Sinon
            prec^.suivant ← p^.suivant      { on saute p }
        FinSi
        Libérer(p)
    FinSi
FinProcédure`,
    },
    {
      type: 'tableau',
      titre: 'Supprimer 30 dans 10 → 20 → 30 → 40 → Nil',
      entetes: ['Étape', 'prec', 'p', 'Action'],
      lignes: [
        ['Départ', 'Nil', '10', '10 ≠ 30, on avance'],
        ['1', '10', '20', '20 ≠ 30, on avance'],
        ['2', '20', '30', 'trouvé'],
        ['Suppression', '20', '30', '20^.suivant ← 40, Libérer(30)'],
        ['Résultat', '', '', '10 → 20 → 40 → Nil'],
      ],
    },

    { type: 'titre', contenu: '4. Insérer dans une liste triée' },
    {
      type: 'texte',
      contenu:
        "Pour garder une liste **toujours triée** (un classement, un agenda), on insère chaque nouvel élément à **sa place** : on avance tant que les valeurs sont plus petites, en gardant le précédent, puis on relie : `prec^.suivant ← nouveau` et `nouveau^.suivant ← p`. Si l'élément est le plus petit, il devient la tête.",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Une liste triée en JavaScript',
      code: `function insererTrie(tete, v) {
  let nouveau = { valeur: v, suivant: null };
  if (tete === null || v < tete.valeur) {    // devient la tête
    nouveau.suivant = tete;
    return nouveau;
  }
  let p = tete;
  while (p.suivant !== null && p.suivant.valeur < v) {
    p = p.suivant;
  }
  nouveau.suivant = p.suivant;               // d'abord relier au suivant
  p.suivant = nouveau;                       // puis au précédent
  return tete;
}

let tete = null;
for (let v of [30, 10, 40, 20, 5]) tete = insererTrie(tete, v);
let t = [];
for (let p = tete; p !== null; p = p.suivant) t.push(p.valeur);
console.log(t.join(" → "));`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Fin de liste : avancer `TantQue p^.suivant <> Nil`, puis `p^.suivant ← nouveau`.',
        'Recherche : `TantQue p <> Nil ET p^.valeur <> v`.',
        'Suppression : garder `prec` ; `prec^.suivant ← p^.suivant` ; `Libérer(p)`.',
        'Toujours traiter les cas particuliers : liste vide, élément en tête, élément absent.',
        'Faire un **schéma** (boîtes et flèches) avant d\'écrire l\'algorithme.',
      ],
    },
    {
      type: 'quiz',
      question: 'Dans Supprimer, que fait-on si le maillon à supprimer est la tête (prec = Nil) ?',
      options: ['On ne peut pas le supprimer', 'tete ← p^.suivant', 'prec^.suivant ← p^.suivant'],
      bonneReponse: 1,
      explication: 'La tête n\'a pas de précédent : c\'est la tête elle-même qui passe au maillon suivant.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La file d\'attente des patients',
      enonce:
        "Le dispensaire d'un quartier d'Abobo gère sa liste d'attente avec une liste chaînée de patients (numéro de ticket, nom). Les patients arrivent en fin de liste ; le médecin appelle le premier ; un patient peut aussi quitter la file.",
      questions: [
        'Déclare le type nécessaire.',
        'Écris la procédure Arriver(Var tete : PPatient, ticket : entier, nom : chaîne).',
        'Écris la procédure Appeler(Var tete : PPatient) qui affiche le nom du premier patient et le retire de la liste.',
        'Écris la procédure Quitter(Var tete : PPatient, ticket : entier).',
        'Écris la fonction Position(tete : PPatient, ticket : entier) : entier qui renvoie la position d\'un patient (0 s\'il est absent).',
      ],
      langage: 'texte',
      solution: `1. Type
       PPatient = ^Patient
       Patient = Enregistrement
           ticket : entier
           nom : chaîne
           suivant : PPatient
       FinEnregistrement

2. Procédure Arriver(Var tete : PPatient, ticket : entier, nom : chaîne)
   Variables n, p : PPatient
   Début
       Allouer(n)
       n^.ticket ← ticket
       n^.nom ← nom
       n^.suivant ← Nil
       Si tete = Nil Alors tete ← n
       Sinon
           p ← tete
           TantQue p^.suivant <> Nil Faire p ← p^.suivant FinTantQue
           p^.suivant ← n
       FinSi
   FinProcédure

3. Procédure Appeler(Var tete : PPatient)
   Variables p : PPatient
   Début
       Si tete = Nil Alors
           Écrire("Aucun patient")
       Sinon
           p ← tete
           Écrire("Patient appelé : ", p^.nom)
           tete ← tete^.suivant
           Libérer(p)
       FinSi
   FinProcédure

4. Procédure Quitter(Var tete : PPatient, ticket : entier)
   Variables p, prec : PPatient
   Début
       prec ← Nil
       p ← tete
       TantQue p <> Nil ET p^.ticket <> ticket Faire
           prec ← p
           p ← p^.suivant
       FinTantQue
       Si p <> Nil Alors
           Si prec = Nil Alors tete ← p^.suivant
           Sinon prec^.suivant ← p^.suivant
           FinSi
           Libérer(p)
       FinSi
   FinProcédure

5. Fonction Position(tete : PPatient, ticket : entier) : entier
   Variables p : PPatient ; pos : entier
   Début
       pos ← 1
       p ← tete
       TantQue p <> Nil Faire
           Si p^.ticket = ticket Alors Retourner pos FinSi
           pos ← pos + 1
           p ← p^.suivant
       FinTantQue
       Retourner 0
   FinFonction`,
      explication: "Arriver en fin et Appeler en tête : c'est exactement une FILE (premier arrivé, premier servi), sujet de la leçon suivante.",
    },
  ],
  exercice: {
    id: 'algo-liste-supprimer',
    titre: 'Supprimer dans une liste',
    consigne:
      'Complète la fonction supprimer(tete, v) qui retire le premier maillon contenant v et renvoie la (nouvelle) tête. La liste 10 → 20 → 30 → 40 perd 30, puis 10 (la tête). On attend « Liste : 20 40 ».',
    langage: 'javascript',
    codeDepart: `function supprimer(tete, v) {
  let prec = null;
  let p = tete;
  // 1. Avance tant que p n'est pas null et p.valeur !== v (en mettant à jour prec)
  // 2. Si p n'est pas null : si prec est null, la tête devient p.suivant ;
  //    sinon prec.suivant = p.suivant
  return tete;
}

let tete = { valeur: 10, suivant: { valeur: 20, suivant: { valeur: 30, suivant: { valeur: 40, suivant: null } } } };
tete = supprimer(tete, 30);
tete = supprimer(tete, 10);

let t = [];
for (let p = tete; p !== null; p = p.suivant) t.push(p.valeur);
console.log("Liste : " + t.join(" "));
`,
    sortieAttendue: ['Liste : 20 40'],
    indice: 'while (p !== null && p.valeur !== v) { prec = p; p = p.suivant; } if (p !== null) { if (prec === null) tete = p.suivant; else prec.suivant = p.suivant; }',
    solution: `function supprimer(tete, v) {
  let prec = null;
  let p = tete;
  while (p !== null && p.valeur !== v) {
    prec = p;
    p = p.suivant;
  }
  if (p !== null) {
    if (prec === null) {
      tete = p.suivant;
    } else {
      prec.suivant = p.suivant;
    }
  }
  return tete;
}

let tete = { valeur: 10, suivant: { valeur: 20, suivant: { valeur: 30, suivant: { valeur: 40, suivant: null } } } };
tete = supprimer(tete, 30);
tete = supprimer(tete, 10);

let t = [];
for (let p = tete; p !== null; p = p.suivant) t.push(p.valeur);
console.log("Liste : " + t.join(" "));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'les-piles-et-les-files',
  titre: 'Les piles et les files',
  duree: '35 min',
  objectifs: [
    'Distinguer pile (LIFO) et file (FIFO)',
    'Écrire les opérations Empiler, Dépiler, Sommet, EstVide',
    'Écrire les opérations Enfiler et Défiler',
    'Utiliser une pile pour vérifier les parenthèses d\'une expression',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Piles et files', sousTitre: 'Le résumé en 2 minutes', narration: 'Les piles et les files, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'LIFO ou FIFO ?',
        colonnes: [
          { nom: 'Pile (LIFO)', texte: 'Dernier entré, premier sorti : une pile d\'assiettes, le bouton Annuler' },
          { nom: 'File (FIFO)', texte: 'Premier entré, premier sorti : la file d\'attente, l\'imprimante' },
        ],
        narration: "Dans une pile, comme une pile d'assiettes, le dernier élément posé est le premier retiré. Dans une file, comme une file d'attente, le premier arrivé est le premier servi.",
      },
      {
        type: 'points',
        titre: 'Les opérations',
        points: ['Pile : Empiler, Dépiler, Sommet, EstVide', 'File : Enfiler (en queue), Défiler (en tête)'],
        narration: "Une pile s'utilise avec quatre opérations : empiler, dépiler, regarder le sommet, et tester si elle est vide. Une file s'utilise avec enfiler, en queue, et défiler, en tête.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Deux structures, deux règles' },
    {
      type: 'tableau',
      entetes: ['', 'Pile', 'File'],
      lignes: [
        ['Règle', 'LIFO : dernier entré, premier sorti', 'FIFO : premier entré, premier sorti'],
        ['Image', 'une pile d\'assiettes', 'la file d\'attente au guichet'],
        ['Ajouter', 'Empiler (au sommet)', 'Enfiler (en queue)'],
        ['Retirer', 'Dépiler (au sommet)', 'Défiler (en tête)'],
        ['Exemples', 'Ctrl + Z, retour arrière du navigateur, appels récursifs', 'impression, centre d\'appels, messages à envoyer'],
      ],
    },
    {
      type: 'texte',
      contenu:
        "Une pile et une file sont des **types abstraits** : ce qui compte, ce sont leurs **opérations** et leur **règle** (LIFO ou FIFO), pas la façon de les programmer. On peut les réaliser avec un **tableau** ou avec une **liste chaînée**. Avec une liste chaînée, la pile se fait très simplement : le **sommet** est la **tête**, Empiler = insérer en tête, Dépiler = supprimer la tête.",
    },

    { type: 'titre', contenu: '2. La pile' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Une pile avec une liste chaînée',
      code: `Fonction EstVide(pile : PMaillon) : booléen
Début
    Retourner pile = Nil
FinFonction

Procédure Empiler(Var pile : PMaillon, v : entier)
Variables n : PMaillon
Début
    Allouer(n)
    n^.valeur ← v
    n^.suivant ← pile
    pile ← n
FinProcédure

Fonction Depiler(Var pile : PMaillon) : entier
{ précondition : la pile n'est pas vide }
Variables p : PMaillon ; v : entier
Début
    p ← pile
    v ← p^.valeur
    pile ← pile^.suivant
    Libérer(p)
    Retourner v
FinFonction

Fonction Sommet(pile : PMaillon) : entier
Début
    Retourner pile^.valeur          { regarde sans retirer }
FinFonction`,
      legende: 'On doit toujours tester EstVide(pile) avant Depiler ou Sommet : dépiler une pile vide est une erreur.',
    },

    { type: 'titre', contenu: '3. La file' },
    {
      type: 'texte',
      contenu:
        "Pour une file, on retire en **tête** et on ajoute en **queue**. Pour ne pas parcourir toute la liste à chaque ajout, on garde **deux pointeurs** : `tete` (le premier, prochain servi) et `queue` (le dernier arrivé).",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Enfiler et Défiler',
      code: `Procédure Enfiler(Var tete, queue : PMaillon, v : entier)
Variables n : PMaillon
Début
    Allouer(n)
    n^.valeur ← v
    n^.suivant ← Nil
    Si queue = Nil Alors          { file vide }
        tete ← n
    Sinon
        queue^.suivant ← n
    FinSi
    queue ← n
FinProcédure

Fonction Defiler(Var tete, queue : PMaillon) : entier
{ précondition : la file n'est pas vide }
Variables p : PMaillon ; v : entier
Début
    p ← tete
    v ← p^.valeur
    tete ← tete^.suivant
    Si tete = Nil Alors queue ← Nil FinSi    { la file est devenue vide }
    Libérer(p)
    Retourner v
FinFonction`,
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Pile et file en JavaScript (avec des tableaux)',
      code: `// Pile : push ajoute au sommet, pop retire le sommet
let historique = [];
historique.push("accueil");
historique.push("cours-algo");
historique.push("chapitre-piles");
console.log("Retour à : " + historique.pop());   // dernière page visitée
console.log("Retour à : " + historique.pop());

// File : push ajoute en queue, shift retire en tête
let guichet = [];
guichet.push("Ticket 1");
guichet.push("Ticket 2");
guichet.push("Ticket 3");
console.log("On sert : " + guichet.shift());      // premier arrivé
console.log("On sert : " + guichet.shift());`,
      legende: 'En JavaScript, un tableau peut servir de pile (push / pop) ou de file (push / shift).',
    },

    { type: 'titre', contenu: '4. Application : vérifier les parenthèses' },
    {
      type: 'texte',
      contenu:
        "Un éditeur de code vérifie qu'une expression comme `(a+b)*(c-(d/e))` est bien parenthésée. Algorithme avec une **pile** : on parcourt l'expression ; chaque **(** est **empilée** ; chaque **)** **dépile** la parenthèse ouvrante correspondante (si la pile est vide à ce moment, il y a une **)** de trop). À la fin, l'expression est correcte **si et seulement si la pile est vide**.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Expression bien parenthésée ?',
      code: `Fonction BienParenthesee(expr : chaîne) : booléen
Variables
    pile : PMaillon
    i : entier
Début
    pile ← Nil
    Pour i ← 1 à Longueur(expr) Faire
        Si expr[i] = '(' Alors
            Empiler(pile, 1)
        SinonSi expr[i] = ')' Alors
            Si EstVide(pile) Alors
                Retourner Faux            { ')' sans '(' correspondante }
            FinSi
            Depiler(pile)
        FinSi
    FinPour
    Retourner EstVide(pile)               { il ne doit rester aucune '(' }
FinFonction`,
      legende: 'Pour gérer aussi [ ] et { }, on empile le symbole ouvrant et on vérifie que le symbole fermant lui correspond.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Pile = **LIFO** : Empiler, Dépiler, Sommet, EstVide — le sommet est la tête de la liste.',
        'File = **FIFO** : Enfiler en queue, Défiler en tête — on garde deux pointeurs.',
        'Toujours tester EstVide avant de dépiler ou de défiler.',
        'Parenthèses : `(` → empiler, `)` → dépiler ; correct si la pile est vide à la fin.',
        'JavaScript : pile = push/pop ; file = push/shift.',
      ],
    },
    {
      type: 'quiz',
      question: 'On enfile A, B, C dans une file, puis on défile une fois. Quel élément est sorti ?',
      options: ['A', 'B', 'C'],
      bonneReponse: 0,
      explication: 'File = FIFO : le premier entré (A) est le premier sorti.',
    },
    {
      type: 'quiz',
      question: 'L\'expression « (a+b))(c » est-elle bien parenthésée ?',
      options: ['Oui', 'Non : une « ) » arrive alors que la pile est vide', 'Non : il reste une « ( » dans la pile, et c\'est tout'],
      bonneReponse: 1,
      explication: 'Après « (a+b) », la pile est vide ; la « ) » suivante n\'a pas de « ( » correspondante : erreur immédiate.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'L\'imprimante partagée et le bouton Annuler',
      enonce:
        "Dans un cybercafé, plusieurs postes envoient des documents à une seule imprimante. Le logiciel de traitement de texte de chaque poste propose aussi un bouton « Annuler » qui annule les dernières modifications.",
      questions: [
        'Quelle structure (pile ou file) utiliser pour les documents à imprimer ? Pour l\'historique des modifications ? Justifie.',
        'On envoie à l\'imprimante, dans l\'ordre, les documents D1, D2, D3, puis l\'imprimante en imprime un, puis on envoie D4. Donne le contenu de la structure après chaque opération.',
        'Un utilisateur fait les modifications M1, M2, M3, puis clique deux fois sur Annuler, puis fait M4. Quelles modifications restent appliquées ? Donne l\'état de la structure.',
        'Écris l\'algorithme de la procédure Annuler(Var historique : PMaillon) qui affiche la modification annulée, ou « Rien à annuler ».',
      ],
      langage: 'texte',
      solution: `1. Imprimante : une FILE, car les documents doivent être imprimés dans
   l'ordre d'envoi (premier envoyé, premier imprimé).
   Historique : une PILE, car Annuler défait la DERNIÈRE modification
   faite (dernier entré, premier sorti).

2. Enfiler D1 : [D1]
   Enfiler D2 : [D1, D2]
   Enfiler D3 : [D1, D2, D3]
   Défiler    : D1 est imprimé → [D2, D3]
   Enfiler D4 : [D2, D3, D4]      (tête à gauche, queue à droite)

3. Empiler M1, M2, M3 : sommet → M3, M2, M1
   Annuler : dépile M3 ; Annuler : dépile M2 → il reste M1
   Empiler M4 : sommet → M4, M1
   Modifications appliquées : M1 et M4.

4. Procédure Annuler(Var historique : PMaillon)
   Variables p : PMaillon
   Début
       Si historique = Nil Alors
           Écrire("Rien à annuler")
       Sinon
           p ← historique
           Écrire("Annulation de : ", p^.valeur)
           historique ← historique^.suivant
           Libérer(p)
       FinSi
   FinProcédure`,
      explication: 'Le choix entre pile et file se justifie toujours par la règle de sortie : « le plus récent d\'abord » (pile) ou « le plus ancien d\'abord » (file).',
    },
  ],
  exercice: {
    id: 'algo-pile-parentheses',
    titre: 'Vérifier les parenthèses avec une pile',
    consigne:
      'Complète la fonction bienParenthesee(expr) avec une pile (un tableau avec push et pop). Pour « (a+b)*(c-d) » on attend « Correct », pour « (a*(b+c) » et « (a+b))( » on attend « Incorrect ».',
    langage: 'javascript',
    codeDepart: `function bienParenthesee(expr) {
  let pile = [];
  for (let c of expr) {
    // '(' : empiler ; ')' : si la pile est vide, renvoyer false, sinon dépiler
  }
  // À la fin : correct si la pile est vide
  return true;
}

for (let e of ["(a+b)*(c-d)", "(a*(b+c)", "(a+b))("]) {
  console.log(e + " : " + (bienParenthesee(e) ? "Correct" : "Incorrect"));
}
`,
    sortieAttendue: ['(a+b)*(c-d) : Correct', '(a*(b+c) : Incorrect', '(a+b))( : Incorrect'],
    indice: "if (c === '(') pile.push(c); else if (c === ')') { if (pile.length === 0) return false; pile.pop(); }  puis  return pile.length === 0;",
    solution: `function bienParenthesee(expr) {
  let pile = [];
  for (let c of expr) {
    if (c === "(") {
      pile.push(c);
    } else if (c === ")") {
      if (pile.length === 0) {
        return false;
      }
      pile.pop();
    }
  }
  return pile.length === 0;
}

for (let e of ["(a+b)*(c-d)", "(a*(b+c)", "(a+b))("]) {
  console.log(e + " : " + (bienParenthesee(e) ? "Correct" : "Incorrect"));
}
`,
  },
}

export const leconsListesAlgo: Lecon[] = [lecon1, lecon2, lecon3]
