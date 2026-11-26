import type { Lecon } from '../types'

/*
 * Algorithmique — Chapitre 5 : Procédures et fonctions (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'les-fonctions',
  titre: 'Les fonctions',
  duree: '30 min',
  objectifs: [
    'Comprendre l\'intérêt des sous-programmes',
    'Écrire une fonction : paramètres, type du résultat, Retourner',
    'Appeler une fonction et utiliser son résultat',
    'Traduire une fonction en JavaScript',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les fonctions', sousTitre: 'Le résumé en 2 minutes', narration: 'Écrire et appeler une fonction, en deux minutes.' },
      {
        type: 'points',
        titre: 'Pourquoi des sous-programmes ?',
        points: ['Un même calcul utilisé à plusieurs endroits', 'Un gros algorithme difficile à lire', 'Solution : le découper en petits sous-programmes nommés'],
        narration: "Quand un même calcul revient plusieurs fois, ou qu'un algorithme devient trop long, on le découpe en petits sous-programmes qui portent un nom. Une fonction est un sous-programme qui calcule et renvoie une valeur.",
      },
      {
        type: 'code',
        titre: 'Définir puis appeler',
        lignes: ['Fonction TTC(ht : réel) : réel', 'Début', '    Retourner ht * 1.18', 'FinFonction', '', 'prix ← TTC(5000)'],
        etapes: [
          { ligne: 5, variables: { prix: '?' }, note: 'Appel avec 5000' },
          { ligne: 2, variables: { ht: '5000' }, note: 'Le paramètre ht reçoit 5000' },
          { ligne: 5, variables: { prix: '5900' }, note: 'Le résultat est rangé dans prix' },
        ],
        narration: "On appelle la fonction TTC avec cinq mille. Le paramètre ht reçoit cette valeur, la fonction calcule, puis Retourner renvoie le résultat, rangé dans prix.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des sous-programmes ?' },
    {
      type: 'texte',
      contenu:
        "Un algorithme de gestion (paie, facturation, scolarité) peut faire des centaines de lignes. Écrit d'un seul bloc, il devient **illisible** et le même calcul (un prix TTC, une moyenne) y est **recopié** plusieurs fois : une erreur dans ce calcul doit alors être corrigée partout. On découpe donc l'algorithme en **sous-programmes** : de petits algorithmes qui portent un **nom** et réalisent **une tâche précise**. Il en existe deux sortes : les **fonctions**, qui calculent et **renvoient une valeur**, et les **procédures**, qui **réalisent une action** (leçon suivante).",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Une **calculatrice** a une touche √ : tu lui donnes un nombre (le **paramètre**), elle te rend sa racine (le **résultat**). Tu n'as pas besoin de savoir comment elle calcule. Une fonction, c'est une touche que tu fabriques toi-même : « TTC », « Moyenne », « Mention »…",
    },

    { type: 'titre', contenu: '2. Écrire une fonction' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'La forme générale',
      code: `Fonction NomDeLaFonction(param1 : type, param2 : type) : typeDuRésultat
Variables
    { variables locales, utilisées seulement dans la fonction }
Début
    { instructions }
    Retourner résultat
FinFonction`,
    },
    {
      type: 'tableau',
      entetes: ['Élément', 'Rôle', 'Exemple'],
      lignes: [
        ['Nom', 'dit ce que calcule la fonction', 'TTC, Moyenne, EstPair'],
        ['Paramètres', 'les données dont elle a besoin, avec leur type', '(ht : réel)'],
        ['Type du résultat', 'le type de la valeur renvoyée', ': réel'],
        ['Retourner', 'renvoie le résultat et termine la fonction', 'Retourner ht * 1.18'],
        ['Variables locales', 'des variables de travail, qui n\'existent que dans la fonction', 'Variables s : réel'],
      ],
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Deux exemples',
      code: `Fonction TTC(ht : réel) : réel
Début
    Retourner ht * 1.18
FinFonction

Fonction Maximum(a : entier, b : entier) : entier
Début
    Si a > b Alors
        Retourner a
    Sinon
        Retourner b
    FinSi
FinFonction`,
    },

    { type: 'titre', contenu: '3. Appeler une fonction' },
    {
      type: 'texte',
      contenu:
        "On **appelle** une fonction en écrivant son nom suivi des valeurs entre parenthèses : ce sont les **paramètres effectifs** (les « vraies » valeurs), alors que ceux de la définition sont les **paramètres formels**. Ils sont associés **dans l'ordre**. Le résultat s'utilise comme une valeur : dans une affectation, un Écrire, un calcul ou une condition.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'L\'algorithme principal',
      code: `Algorithme Factures
Variables
    prixRiz, total : réel
Début
    prixRiz ← TTC(5000)                     { dans une affectation }
    Écrire("Huile : ", TTC(1500))           { dans un Écrire }
    total ← TTC(5000) + TTC(1500)           { dans un calcul }
    Si Maximum(12, 17) >= 15 Alors          { dans une condition }
        Écrire("Mention Bien")
    FinSi
Fin`,
    },
    {
      type: 'tableau',
      titre: 'En JavaScript',
      entetes: ['Algorithme', 'JavaScript'],
      lignes: [
        ['Fonction TTC(ht : réel) : réel', 'function ttc(ht) {'],
        ['    Retourner ht * 1.18', '  return ht * 1.18;'],
        ['FinFonction', '}'],
        ['prix ← TTC(5000)', 'let prix = ttc(5000);'],
      ],
      legende: 'En JavaScript, on n\'écrit pas les types des paramètres ni du résultat.',
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Une fonction appelée plusieurs fois',
      code: `function ttc(ht) {
  return ht * 1.18;
}

function maximum(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}

console.log("Riz : " + ttc(5000) + " F");
console.log("Huile : " + ttc(1500) + " F");
console.log("Le plus grand : " + maximum(12, 17));`,
      legende: 'Le taux de TVA change ? On ne modifie qu\'une ligne, dans la fonction.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Une **fonction** calcule et **renvoie une valeur** : `Fonction Nom(paramètres) : type … Retourner … FinFonction`.',
        'Appel : `Nom(valeurs)` ; le résultat s\'utilise comme une valeur.',
        'Paramètres **formels** (dans la définition) et **effectifs** (à l\'appel), associés dans l\'ordre.',
        '**Retourner** termine la fonction immédiatement.',
        'JavaScript : `function nom(p) { return … }`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Que vaut x après x ← Maximum(TTC(1000), 1200) ?',
      options: ['1000', '1180', '1200'],
      bonneReponse: 2,
      explication: 'TTC(1000) vaut 1180 ; Maximum(1180, 1200) renvoie 1200.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : écrire des fonctions',
      enonce: 'Écris les fonctions suivantes en algorithme.',
      questions: [
        'EstPair(n : entier) : booléen — renvoie Vrai si n est pair.',
        'Mention(moy : réel) : chaîne — renvoie « Très bien », « Bien », « Assez bien », « Passable » ou « Ajourné ».',
        'Puissance(x : réel, n : entier) : réel — renvoie xⁿ (n ≥ 0) avec une boucle.',
      ],
      langage: 'algo',
      solution: `Fonction EstPair(n : entier) : booléen
Début
    Retourner n MOD 2 = 0
FinFonction

Fonction Mention(moy : réel) : chaîne
Début
    Si moy >= 16 Alors Retourner "Très bien"
    SinonSi moy >= 14 Alors Retourner "Bien"
    SinonSi moy >= 12 Alors Retourner "Assez bien"
    SinonSi moy >= 10 Alors Retourner "Passable"
    Sinon Retourner "Ajourné"
    FinSi
FinFonction

Fonction Puissance(x : réel, n : entier) : réel
Variables
    i : entier
    p : réel
Début
    p ← 1
    Pour i ← 1 à n Faire
        p ← p * x
    FinPour
    Retourner p
FinFonction`,
      explication: 'Une fonction peut avoir plusieurs Retourner : le premier exécuté termine la fonction.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le prix d\'un billet de car',
      enonce:
        "Une compagnie de transport calcule le prix d'un billet ainsi : 500 F par tranche de 10 km commencée. Les étudiants paient 25 % de moins, et un bagage de plus de 20 kg coûte 1 000 F de plus.",
      questions: [
        'Écris la fonction NbTranches(distance : entier) : entier (ex. 245 km → 25 tranches).',
        'Écris la fonction PrixBillet(distance : entier, etudiant : booléen, poids : réel) : réel, qui utilise NbTranches.',
        'Écris l\'algorithme principal qui lit les informations d\'un voyageur et affiche le prix.',
        'Calcule le prix pour un étudiant qui fait 352 km (Abidjan – Bouaké) avec un bagage de 25 kg.',
      ],
      langage: 'texte',
      solution: `1. Fonction NbTranches(distance : entier) : entier
   Variables n : entier
   Début
       n ← distance DIV 10
       Si distance MOD 10 <> 0 Alors
           n ← n + 1
       FinSi
       Retourner n
   FinFonction

2. Fonction PrixBillet(distance : entier, etudiant : booléen, poids : réel) : réel
   Variables prix : réel
   Début
       prix ← NbTranches(distance) * 500
       Si etudiant Alors
           prix ← prix * 0.75
       FinSi
       Si poids > 20 Alors
           prix ← prix + 1000
       FinSi
       Retourner prix
   FinFonction

3. Algorithme Billetterie
   Variables
       d : entier
       p : réel
       rep : caractère
   Début
       Écrire("Distance, poids du bagage, étudiant (O/N) : ")
       Lire(d, p, rep)
       Écrire("Prix : ", PrixBillet(d, rep = 'O', p), " F")
   Fin

4. 352 km → 35 tranches + 1 commencée = 36 tranches → 36 × 500 = 18 000 F
   Étudiant : 18 000 × 0,75 = 13 500 F
   Bagage 25 kg : + 1 000 F → 14 500 F`,
      explication: 'DIV donne le quotient entier et MOD le reste : la tranche commencée se repère avec un reste non nul.',
    },
  ],
  exercice: {
    id: 'algo-fonction-max3',
    titre: 'Le plus grand de trois nombres',
    consigne:
      'La fonction maximum(a, b) est déjà écrite. Complète la fonction max3(a, b, c) en UTILISANT maximum, pour qu\'elle renvoie le plus grand des trois. On attend « Le plus grand : 45 ».',
    langage: 'javascript',
    codeDepart: `function maximum(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}

function max3(a, b, c) {
  // Utilise maximum deux fois
  return 0;
}

console.log("Le plus grand : " + max3(12, 45, 7));
`,
    sortieAttendue: ['Le plus grand : 45'],
    indice: 'return maximum(maximum(a, b), c);',
    solution: `function maximum(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}

function max3(a, b, c) {
  return maximum(maximum(a, b), c);
}

console.log("Le plus grand : " + max3(12, 45, 7));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'procedures-et-parametres',
  titre: 'Les procédures et le passage des paramètres',
  duree: '35 min',
  objectifs: [
    'Écrire et appeler une procédure',
    'Distinguer paramètre en entrée (par valeur) et en entrée/sortie (par variable)',
    'Distinguer variables locales et globales',
    'Choisir entre fonction et procédure',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les procédures', sousTitre: 'Le résumé en 2 minutes', narration: 'Les procédures et le passage des paramètres, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Fonction ou procédure ?',
        colonnes: [
          { nom: 'Fonction', texte: 'Calcule et RETOURNE une valeur : TTC, Moyenne' },
          { nom: 'Procédure', texte: 'RÉALISE une action : afficher un menu, échanger deux variables' },
        ],
        narration: "Une fonction calcule et renvoie une valeur. Une procédure réalise une action, comme afficher un menu ou échanger deux variables, sans renvoyer de valeur.",
      },
      {
        type: 'comparaison',
        titre: 'Les deux modes de passage',
        colonnes: [
          { nom: 'Entrée (valeur)', texte: 'La procédure reçoit une copie : l\'original ne change pas' },
          { nom: 'Entrée/Sortie (Var)', texte: 'La procédure travaille sur la variable elle-même : elle peut la modifier' },
        ],
        narration: "Un paramètre en entrée est une copie : la procédure ne peut pas modifier l'original. Un paramètre en entrée sortie, noté Var, désigne la variable elle-même : la procédure peut la modifier.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Les procédures' },
    {
      type: 'texte',
      contenu:
        "Une **procédure** est un sous-programme qui **réalise une action** (afficher, saisir, modifier des variables) **sans renvoyer de valeur**. On l'appelle comme une **instruction**, seule sur sa ligne, et non dans une expression.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Une procédure d\'affichage',
      code: `Procédure AfficherLigne(n : entier, c : caractère)
Variables
    i : entier
Début
    Pour i ← 1 à n Faire
        Écrire(c)              { sans retour à la ligne }
    FinPour
    ÉcrireLigne("")
FinProcédure

Algorithme Recu
Début
    AfficherLigne(24, '=')     { appel : une instruction seule }
    ÉcrireLigne("   BOUTIQUE LA RÉUSSITE")
    AfficherLigne(24, '=')
Fin`,
    },
    {
      type: 'tableau',
      entetes: ['', 'Fonction', 'Procédure'],
      lignes: [
        ['Rôle', 'calculer une valeur', 'réaliser une action'],
        ['Résultat', 'Retourner une valeur (un seul résultat)', 'aucun, ou plusieurs résultats par paramètres Var'],
        ['Appel', 'dans une expression : x ← Moyenne(t)', 'comme une instruction : AfficherMenu()'],
        ['Exemples', 'TTC, Maximum, EstPair, Mention', 'AfficherMenu, SaisirNotes, Echanger, Trier'],
      ],
    },

    { type: 'titre', contenu: '2. Paramètres en entrée et en entrée/sortie' },
    {
      type: 'texte',
      contenu:
        "Par défaut, un paramètre est **en entrée** (passage **par valeur**) : le sous-programme reçoit une **copie** de la valeur. S'il modifie son paramètre, l'original **ne change pas**. Quand un sous-programme doit **modifier** une variable de l'appelant, on déclare le paramètre **en entrée/sortie** (passage **par variable**, ou **par référence**), avec le mot **Var** devant : il désigne alors la variable elle-même.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'L\'échange de deux variables',
      code: `Procédure Echanger(Var a : entier, Var b : entier)
Variables
    tmp : entier
Début
    tmp ← a
    a ← b
    b ← tmp
FinProcédure

Algorithme Test
Variables
    x, y : entier
Début
    x ← 3
    y ← 8
    Echanger(x, y)
    Écrire("x = ", x, ", y = ", y)      { affiche x = 8, y = 3 }
Fin`,
      legende: 'Sans Var, Echanger travaillerait sur des copies : x et y vaudraient toujours 3 et 8 après l\'appel.',
    },
    {
      type: 'tableau',
      titre: 'Les notations selon les cours',
      entetes: ['Mode', 'Notations rencontrées', 'Pascal', 'C'],
      lignes: [
        ['Entrée (par valeur)', 'x : entier — (E) x — Donnée x', 'x : integer', 'int x'],
        ['Entrée/Sortie (par variable)', 'Var x : entier — (E/S) x — Donnée/Résultat x', 'var x : integer', 'int *x'],
        ['Sortie seulement', '(S) x — Résultat x', 'var x : integer', 'int *x'],
      ],
      legende: 'Utilise la notation de ton professeur : le principe est le même partout.',
    },
    {
      type: 'texte',
      contenu:
        "**En JavaScript**, les nombres et les chaînes sont toujours passés **par valeur** : une fonction ne peut pas modifier un nombre de l'appelant. Par contre, un **tableau** passé à une fonction n'est pas copié : la fonction peut modifier ses cases. Pour « renvoyer » plusieurs résultats, on peut aussi renvoyer un tableau ou un objet.",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Valeur et tableau en JavaScript',
      code: `function augmenter(solde) {
  solde = solde + 5000;            // modifie seulement la copie
}

function ajouterBonus(notes, bonus) {
  for (let i = 0; i < notes.length; i++) {
    notes[i] = notes[i] + bonus;   // modifie le tableau d'origine
  }
}

let monSolde = 10000;
augmenter(monSolde);
console.log("Solde : " + monSolde);

let notes = [12, 8, 15];
ajouterBonus(notes, 1);
console.log("Notes : " + notes.join(" "));`,
    },

    { type: 'titre', contenu: '3. Variables locales et globales' },
    {
      type: 'texte',
      contenu:
        "Une variable **locale** est déclarée **dans** un sous-programme : elle n'existe que pendant son exécution et n'est visible que par lui. Une variable **globale** est déclarée dans l'algorithme principal et visible par tous les sous-programmes. Il faut **limiter les globales** : n'importe quel sous-programme peut les modifier, ce qui rend les erreurs difficiles à trouver. On préfère passer les données en **paramètres**.",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '**Procédure** : réalise une action, s\'appelle comme une instruction.',
        'Paramètre **en entrée** (par valeur) : copie, l\'original ne change pas.',
        'Paramètre **en entrée/sortie** (`Var`) : la procédure modifie la variable de l\'appelant.',
        'Un seul résultat → fonction ; plusieurs résultats ou une action → procédure.',
        'Variables locales de préférence ; globales à limiter.',
      ],
    },
    {
      type: 'quiz',
      question: 'Procédure Doubler(n : entier) Début n ← n * 2 FinProcédure — après a ← 5 ; Doubler(a), que vaut a ?',
      options: ['5', '10', 'Erreur'],
      bonneReponse: 0,
      explication: 'n est en entrée (par valeur) : la procédure double sa copie, a vaut toujours 5. Il fallait Var n.',
    },
    {
      type: 'quiz',
      question: 'Pour un sous-programme qui calcule le quotient ET le reste d\'une division, que choisir ?',
      options: ['Une fonction', 'Une procédure avec deux paramètres Var', 'Une variable globale'],
      bonneReponse: 1,
      explication: 'Une fonction ne renvoie qu\'une valeur. Pour deux résultats : une procédure avec deux paramètres en entrée/sortie.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La conversion d\'une durée',
      enonce: 'Un logiciel de suivi des heures enregistre les durées en minutes.',
      questions: [
        'Écris la procédure Convertir(total : entier, Var h : entier, Var m : entier) qui calcule les heures et les minutes.',
        'Écris un algorithme principal qui lit une durée en minutes et affiche « 7 h 15 min » pour 435.',
        'Pourquoi total est-il en entrée, et h et m en entrée/sortie ?',
        'Pourrait-on écrire une fonction à la place ? Justifie.',
      ],
      langage: 'texte',
      solution: `1. Procédure Convertir(total : entier, Var h : entier, Var m : entier)
   Début
       h ← total DIV 60
       m ← total MOD 60
   FinProcédure

2. Algorithme Durees
   Variables
       duree, heures, minutes : entier
   Début
       Écrire("Durée en minutes : ")
       Lire(duree)
       Convertir(duree, heures, minutes)
       Écrire(heures, " h ", minutes, " min")
   Fin

3. total est seulement LU par la procédure : une copie suffit.
   h et m sont CALCULÉS par la procédure et doivent être récupérés par
   l'algorithme principal : ils doivent désigner ses variables (Var).

4. Non, pas directement : une fonction ne retourne qu'UNE valeur, et il
   y a deux résultats (heures et minutes). Il faudrait deux fonctions
   (Heures(total) et Minutes(total)).`,
      explication: 'La question 3 est la question type sur le passage des paramètres : on justifie toujours par « lu seulement » ou « modifié ».',
    },
  ],
  exercice: {
    id: 'algo-bonus-tableau',
    titre: 'Ajouter un bonus à toutes les notes',
    consigne:
      'Complète la fonction ajouterBonus(notes, bonus) pour qu\'elle ajoute le bonus à CHAQUE note du tableau (elle modifie le tableau, sans return). On attend « Notes : 13 9 16 11 ».',
    langage: 'javascript',
    codeDepart: `function ajouterBonus(notes, bonus) {
  // Ajoute bonus à chaque case du tableau

}

let notes = [12, 8, 15, 10];
ajouterBonus(notes, 1);
console.log("Notes : " + notes.join(" "));
`,
    sortieAttendue: ['Notes : 13 9 16 11'],
    indice: 'for (let i = 0; i < notes.length; i++) { notes[i] = notes[i] + bonus; }',
    solution: `function ajouterBonus(notes, bonus) {
  for (let i = 0; i < notes.length; i++) {
    notes[i] = notes[i] + bonus;
  }
}

let notes = [12, 8, 15, 10];
ajouterBonus(notes, 1);
console.log("Notes : " + notes.join(" "));
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'decomposer-un-probleme',
  titre: 'Décomposer un problème en sous-programmes',
  duree: '35 min',
  objectifs: [
    'Appliquer l\'analyse descendante : découper un problème en sous-problèmes',
    'Écrire des sous-programmes qui travaillent sur des tableaux',
    'Organiser un algorithme complet autour d\'un menu',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Décomposer un problème', sousTitre: 'Le résumé en 2 minutes', narration: 'Découper un problème en sous-programmes, en deux minutes.' },
      {
        type: 'points',
        titre: 'L\'analyse descendante',
        points: ['Gérer les notes d\'une classe', '→ Saisir, Calculer la moyenne, Trouver le major, Afficher', 'Chaque tâche devient un sous-programme'],
        narration: "On part du problème global, gérer les notes d'une classe, et on le découpe en tâches plus simples : saisir, calculer la moyenne, trouver le major, afficher. Chaque tâche devient un sous-programme.",
      },
      {
        type: 'points',
        titre: 'Le programme principal se lit comme un plan',
        points: ['SaisirNotes(notes, n)', 'moy ← Moyenne(notes, n)', 'AfficherResultats(…)'],
        narration: "Le programme principal se réduit alors à quelques appels, qui se lisent comme le plan de la solution.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. L\'analyse descendante' },
    {
      type: 'texte',
      contenu:
        "Face à un gros problème, on ne commence pas par écrire les instructions. On le **découpe** en sous-problèmes plus simples, eux-mêmes découpés si nécessaire, jusqu'à obtenir des tâches faciles à écrire. C'est l'**analyse descendante** (« diviser pour régner »). Chaque tâche devient un **sous-programme** ; l'algorithme principal se contente de les appeler dans le bon ordre.",
    },
    {
      type: 'tableau',
      titre: 'Exemple : gérer les notes d\'une classe',
      entetes: ['Tâche', 'Sous-programme', 'Type', 'Paramètres'],
      lignes: [
        ['Saisir les notes', 'SaisirNotes', 'Procédure', 'Var notes, n'],
        ['Calculer la moyenne', 'Moyenne', 'Fonction : réel', 'notes, n'],
        ['Compter les admis', 'NbAdmis', 'Fonction : entier', 'notes, n, seuil'],
        ['Trouver le major', 'PositionMax', 'Fonction : entier', 'notes, n'],
        ['Afficher le bulletin', 'AfficherResultats', 'Procédure', 'notes, n'],
      ],
    },

    { type: 'titre', contenu: '2. Des sous-programmes sur les tableaux' },
    {
      type: 'texte',
      contenu:
        "Un tableau se passe en paramètre comme une variable simple. On transmet aussi sa **taille utile** n. Un sous-programme qui **remplit** ou **modifie** le tableau le reçoit en **entrée/sortie** (Var) ; un sous-programme qui le **lit** seulement le reçoit en entrée. On déclare souvent un **type** pour le tableau, afin de l'écrire facilement dans les paramètres.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'La gestion des notes, découpée',
      code: `Constante NMAX = 50
Type TabNotes = Tableau[1..NMAX] de réels

Procédure SaisirNotes(Var t : TabNotes, n : entier)
Variables i : entier
Début
    Pour i ← 1 à n Faire
        Répéter
            Écrire("Note ", i, " : ")
            Lire(t[i])
        Jusqu'à t[i] >= 0 ET t[i] <= 20
    FinPour
FinProcédure

Fonction Moyenne(t : TabNotes, n : entier) : réel
Variables i : entier ; s : réel
Début
    s ← 0
    Pour i ← 1 à n Faire s ← s + t[i] FinPour
    Retourner s / n
FinFonction

Fonction NbAdmis(t : TabNotes, n : entier, seuil : réel) : entier
Variables i, nb : entier
Début
    nb ← 0
    Pour i ← 1 à n Faire
        Si t[i] >= seuil Alors nb ← nb + 1 FinSi
    FinPour
    Retourner nb
FinFonction

Algorithme GestionNotes
Variables
    notes : TabNotes
    n : entier
Début
    Lire(n)
    SaisirNotes(notes, n)
    Écrire("Moyenne : ", Moyenne(notes, n))
    Écrire("Admis : ", NbAdmis(notes, n, 10))
Fin`,
      legende: 'L\'algorithme principal tient en 4 lignes et se lit comme une phrase. Chaque sous-programme peut être écrit et testé séparément.',
    },

    { type: 'titre', contenu: '3. Organiser autour d\'un menu' },
    {
      type: 'texte',
      contenu:
        "Les logiciels de gestion proposent souvent un **menu**. Une procédure affiche le menu, une boucle **Répéter** recommence jusqu'à ce que l'utilisateur choisisse « Quitter », et un **Selon** appelle le bon sous-programme pour chaque choix.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Le squelette d\'un logiciel avec menu',
      code: `Procédure AfficherMenu()
Début
    ÉcrireLigne("1. Saisir les notes")
    ÉcrireLigne("2. Afficher la moyenne")
    ÉcrireLigne("3. Afficher le nombre d'admis")
    ÉcrireLigne("0. Quitter")
FinProcédure

Algorithme Menu
Variables choix : entier ; notes : TabNotes ; n : entier
Début
    n ← 0
    Répéter
        AfficherMenu()
        Lire(choix)
        Selon choix Faire
            1 : Lire(n)
                SaisirNotes(notes, n)
            2 : Écrire(Moyenne(notes, n))
            3 : Écrire(NbAdmis(notes, n, 10))
            0 : Écrire("Au revoir")
            Sinon : Écrire("Choix invalide")
        FinSelon
    Jusqu'à choix = 0
Fin`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Analyse descendante : découper le problème en tâches, une tâche = un sous-programme.',
        'Tableau en paramètre : avec sa taille n ; en Var s\'il est rempli ou modifié.',
        'Déclarer un type (`Type TabNotes = Tableau[1..NMAX] de réels`) simplifie les paramètres.',
        'Menu : procédure d\'affichage + `Répéter … Selon … Jusqu\'à choix = 0`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Dans SaisirNotes(Var t : TabNotes, n : entier), pourquoi t est-il en Var ?',
      options: ['Parce que c\'est un tableau', 'Parce que la procédure remplit le tableau de l\'appelant', 'Pour aller plus vite'],
      bonneReponse: 1,
      explication: 'La procédure modifie le tableau : il doit désigner celui de l\'algorithme principal.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion des ventes d\'une boutique',
      enonce:
        "Une boutique de Treichville enregistre ses ventes quotidiennes d'un mois (au plus 31 jours) dans un tableau. On veut un algorithme découpé en sous-programmes.",
      questions: [
        'Fais l\'analyse descendante : liste les tâches et le sous-programme correspondant (fonction ou procédure, paramètres).',
        'Écris la fonction Total(v : TabVentes, n : entier) : réel.',
        'Écris la procédure MeilleurJour(v : TabVentes, n : entier, Var jour : entier, Var montant : réel).',
        'Écris l\'algorithme principal.',
      ],
      langage: 'texte',
      solution: `1. - Saisir les ventes         → Procédure SaisirVentes(Var v, n)
   - Calculer le total          → Fonction Total(v, n) : réel
   - Calculer la moyenne        → Total(v, n) / n (pas besoin d'un autre
                                  sous-programme)
   - Trouver le meilleur jour   → Procédure MeilleurJour(v, n, Var jour,
                                  Var montant) : deux résultats
   - Afficher le bilan          → Procédure AfficherBilan(…)

2. Fonction Total(v : TabVentes, n : entier) : réel
   Variables i : entier ; s : réel
   Début
       s ← 0
       Pour i ← 1 à n Faire
           s ← s + v[i]
       FinPour
       Retourner s
   FinFonction

3. Procédure MeilleurJour(v : TabVentes, n : entier, Var jour : entier, Var montant : réel)
   Variables i : entier
   Début
       jour ← 1
       montant ← v[1]
       Pour i ← 2 à n Faire
           Si v[i] > montant Alors
               montant ← v[i]
               jour ← i
           FinSi
       FinPour
   FinProcédure

4. Algorithme Ventes
   Constante NMAX = 31
   Type TabVentes = Tableau[1..NMAX] de réels
   Variables
       ventes : TabVentes
       n, j : entier
       m : réel
   Début
       Écrire("Nombre de jours : ")
       Lire(n)
       SaisirVentes(ventes, n)
       Écrire("Total : ", Total(ventes, n))
       Écrire("Moyenne : ", Total(ventes, n) / n)
       MeilleurJour(ventes, n, j, m)
       Écrire("Meilleur jour : ", j, " avec ", m, " F")
   Fin`,
      explication: "La question 1 rapporte souvent beaucoup de points : elle montre que tu sais organiser une solution avant de l'écrire.",
    },
  ],
  exercice: {
    id: 'algo-fonctions-notes',
    titre: 'Des fonctions sur un tableau de notes',
    consigne:
      'Complète les fonctions moyenne(t) et nbAdmis(t, seuil). Le programme principal est déjà écrit. On attend « Moyenne : 12.5 » et « Admis : 3 ».',
    langage: 'javascript',
    codeDepart: `function moyenne(t) {
  // Renvoie la moyenne des valeurs du tableau
  return 0;
}

function nbAdmis(t, seuil) {
  // Renvoie le nombre de valeurs >= seuil
  return 0;
}

let notes = [12, 15, 9, 14];
console.log("Moyenne : " + moyenne(notes));
console.log("Admis : " + nbAdmis(notes, 10));
`,
    sortieAttendue: ['Moyenne : 12.5', 'Admis : 3'],
    indice: 'Dans moyenne : une somme avec une boucle, puis return s / t.length;. Dans nbAdmis : un compteur qui augmente quand t[i] >= seuil.',
    solution: `function moyenne(t) {
  let s = 0;
  for (let i = 0; i < t.length; i++) {
    s = s + t[i];
  }
  return s / t.length;
}

function nbAdmis(t, seuil) {
  let nb = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] >= seuil) {
      nb++;
    }
  }
  return nb;
}

let notes = [12, 15, 9, 14];
console.log("Moyenne : " + moyenne(notes));
console.log("Admis : " + nbAdmis(notes, 10));
`,
  },
}

export const leconsProceduresAlgo: Lecon[] = [lecon1, lecon2, lecon3]
