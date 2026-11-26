import type { Lecon } from '../types'

/*
 * Algorithmique — Chapitre 4 : Les tableaux (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 * Les algorithmes sont écrits en pseudo-code (langage de l'examen) ;
 * les exercices s'exécutent en JavaScript dans le navigateur.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'declarer-et-parcourir-un-tableau',
  titre: 'Déclarer et parcourir un tableau',
  duree: '30 min',
  objectifs: [
    'Comprendre l\'intérêt d\'un tableau par rapport à de nombreuses variables',
    'Déclarer un tableau et accéder à un élément par son indice',
    'Remplir et afficher un tableau avec une boucle Pour',
    'Traduire un tableau en JavaScript (indices à partir de 0)',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les tableaux', sousTitre: 'Le résumé en 2 minutes', narration: 'Déclarer et parcourir un tableau, en deux minutes.' },
      {
        type: 'points',
        titre: 'Le problème',
        points: ['30 notes = 30 variables : note1, note2… note30 ?', 'Impossible de faire une boucle dessus', 'Solution : un tableau notes[1..30]'],
        narration: "Pour garder les notes de trente étudiants, il faudrait trente variables, et aucune boucle ne pourrait les parcourir. Un tableau regroupe ces trente valeurs sous un seul nom, et chaque case est repérée par un numéro : son indice.",
      },
      {
        type: 'code',
        titre: 'Remplir avec une boucle',
        lignes: ['Pour i ← 1 à 3 Faire', '    Lire(notes[i])', 'FinPour'],
        etapes: [
          { ligne: 1, variables: { i: '1', 'notes[1]': '12' } },
          { ligne: 1, variables: { i: '2', 'notes[2]': '15' } },
          { ligne: 1, variables: { i: '3', 'notes[3]': '9' }, note: 'Le compteur i sert d\'indice' },
        ],
        narration: "Le compteur de la boucle sert d'indice : à chaque tour, on remplit la case numéro i. Trois lignes suffisent, qu'il y ait trois notes ou trois cents.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des tableaux ?' },
    {
      type: 'texte',
      contenu:
        "Imagine un algorithme qui doit lire les notes de 30 étudiants, calculer la moyenne de la classe, **puis** afficher les étudiants au-dessus de la moyenne. Il faut **garder toutes les notes** (on ne connaît la moyenne qu'à la fin). Avec des variables simples, il en faudrait 30 (note1, note2… note30), et aucune boucle ne pourrait les parcourir. Un **tableau** est une variable qui contient **plusieurs valeurs du même type**, rangées dans des **cases numérotées**. Le numéro d'une case est son **indice**.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Un **immeuble** dont tous les appartements sont du même modèle : l'immeuble a un seul nom (Résidence Les Palmiers = le tableau), chaque appartement a un **numéro de porte** (l'indice), et chaque appartement a un **occupant** (la valeur). Pour rendre visite au n° 12, on n'a pas besoin du nom de l'occupant : le numéro suffit.",
    },
    {
      type: 'tableau',
      titre: 'notes : Tableau[1..5] de réels',
      entetes: ['Indice', '1', '2', '3', '4', '5'],
      lignes: [['Valeur', '12', '8.5', '15', '11', '16.5']],
      legende: 'notes[3] vaut 15. L\'indice est entre crochets ; il peut être une constante (notes[3]), une variable (notes[i]) ou une expression (notes[i + 1]).',
    },

    { type: 'titre', contenu: '2. Déclarer un tableau' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Déclarations',
      code: `Constante
    N = 30
Variables
    notes : Tableau[1..N] de réels
    noms : Tableau[1..N] de chaînes
    i : entier`,
      legende: "On indique les bornes des indices (de 1 à N) et le type des éléments. Tous les éléments d'un tableau ont le **même type**. Mettre la taille dans une constante permet de la changer en un seul endroit.",
    },
    {
      type: 'tableau',
      titre: 'Accéder aux éléments',
      entetes: ['Instruction', 'Effet'],
      lignes: [
        ['notes[1] ← 12', 'range 12 dans la première case'],
        ['Écrire(notes[3])', 'affiche le contenu de la case 3'],
        ['notes[i] ← notes[i] + 1', 'ajoute 1 point à la note n° i'],
        ['Lire(notes[i])', 'lit une valeur au clavier et la range dans la case i'],
      ],
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Le débordement',
      contenu:
        "Avec `notes : Tableau[1..30]`, l'indice doit rester **entre 1 et 30**. `notes[31]` ou `notes[0]` n'existent pas : c'est une erreur grave (débordement). Vérifie toujours les bornes de tes boucles.",
    },

    { type: 'titre', contenu: '3. Parcourir un tableau avec Pour' },
    {
      type: 'texte',
      contenu:
        "Pour traiter **toutes** les cases, on utilise une boucle **Pour** dont le compteur sert d'**indice**. C'est le schéma de base de presque tous les algorithmes sur les tableaux : remplir, afficher, calculer.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Saisir puis afficher les notes',
      code: `Algorithme NotesClasse
Constante
    N = 5
Variables
    notes : Tableau[1..N] de réels
    i : entier
Début
    Pour i ← 1 à N Faire
        Écrire("Note de l'étudiant ", i, " : ")
        Lire(notes[i])
    FinPour
    Pour i ← 1 à N Faire
        Écrire("Étudiant ", i, " : ", notes[i])
    FinPour
Fin`,
    },

    { type: 'titre', contenu: '4. En JavaScript' },
    {
      type: 'texte',
      contenu:
        "En JavaScript (comme en C), les indices commencent à **0** : un tableau de 5 cases va de `t[0]` à `t[4]`. On peut écrire directement les valeurs entre crochets, et `t.length` donne le nombre de cases. La boucle devient donc `for (let i = 0; i < t.length; i++)`.",
    },
    {
      type: 'tableau',
      entetes: ['Algorithme', 'JavaScript'],
      lignes: [
        ['notes : Tableau[1..5] de réels', 'let notes = [12, 8.5, 15, 11, 16.5];'],
        ['notes[1] (premier élément)', 'notes[0]'],
        ['notes[5] (dernier élément)', 'notes[4]   ou   notes[notes.length - 1]'],
        ['Pour i ← 1 à N Faire', 'for (let i = 0; i < notes.length; i++) {'],
      ],
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Afficher les notes',
      code: `let notes = [12, 8.5, 15, 11, 16.5];
for (let i = 0; i < notes.length; i++) {
  console.log("Étudiant " + (i + 1) + " : " + notes[i]);
}`,
      legende: 'On affiche i + 1 pour numéroter les étudiants à partir de 1, comme dans l\'algorithme.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Un tableau regroupe des valeurs **du même type**, repérées par un **indice**.',
        'Déclaration : `notes : Tableau[1..N] de réels`.',
        'Parcours : `Pour i ← 1 à N Faire … notes[i] … FinPour`.',
        'Indice hors des bornes = **débordement** (erreur).',
        'JavaScript : indices de **0** à `length − 1`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Avec T : Tableau[1..10] d\'entiers, quelle instruction est incorrecte ?',
      options: ['T[1] ← 5', 'T[10] ← T[9] + 1', 'T[11] ← 0'],
      bonneReponse: 2,
      explication: 'Les indices vont de 1 à 10 : T[11] n\'existe pas (débordement).',
    },
    {
      type: 'quiz',
      question: 'En JavaScript, let t = [4, 7, 9]; — que vaut t[1] ?',
      options: ['4', '7', '9'],
      bonneReponse: 1,
      explication: 'En JavaScript, le premier élément est t[0] = 4 ; t[1] est le deuxième : 7.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : tableau de trace',
      enonce: 'Donne le contenu du tableau T après l\'exécution :\n\nT : Tableau[1..5] d\'entiers\nPour i ← 1 à 5 Faire\n    T[i] ← i * i\nFinPour\nT[3] ← T[2] + T[4]',
      langage: 'texte',
      solution: `Après la boucle : T = [1, 4, 9, 16, 25]
T[3] ← T[2] + T[4] = 4 + 16 = 20
Résultat : T = [1, 4, 20, 16, 25]`,
      explication: 'On calcule d\'abord toute la boucle, puis la dernière instruction modifie seulement la case 3.',
    },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 2 : les jours de la semaine',
      enonce: 'Écris un algorithme qui déclare un tableau jours de 7 chaînes, le remplit avec les noms des jours, lit un numéro (1 à 7) et affiche le nom du jour correspondant, ou « Numéro invalide ».',
      langage: 'algo',
      solution: `Algorithme NomDuJour
Variables
    jours : Tableau[1..7] de chaînes
    n : entier
Début
    jours[1] ← "Lundi"      jours[2] ← "Mardi"
    jours[3] ← "Mercredi"   jours[4] ← "Jeudi"
    jours[5] ← "Vendredi"   jours[6] ← "Samedi"
    jours[7] ← "Dimanche"
    Écrire("Numéro du jour : ")
    Lire(n)
    Si n >= 1 ET n <= 7 Alors
        Écrire(jours[n])
    Sinon
        Écrire("Numéro invalide")
    FinSi
Fin`,
      explication: 'Le test des bornes avant d\'utiliser jours[n] évite le débordement. Comparé à un Selon à 7 cas, le tableau est bien plus court.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les recettes d\'un taxi communal',
      enonce: 'Un chauffeur de wôrô-wôrô note sa recette de chaque jour du mois (30 jours).',
      questions: [
        'Déclare le tableau nécessaire.',
        'Écris l\'algorithme qui saisit les 30 recettes puis affiche la recette totale du mois.',
        'Complète l\'algorithme pour afficher les numéros des jours où la recette a dépassé 20 000 F.',
        'Pourquoi un tableau est-il indispensable pour la question 3, mais pas pour la question 2 ?',
      ],
      langage: 'texte',
      solution: `1. Constante NB_JOURS = 30
   Variables recettes : Tableau[1..NB_JOURS] de réels

2. Algorithme RecettesDuMois
   Constante NB_JOURS = 30
   Variables
       recettes : Tableau[1..NB_JOURS] de réels
       i : entier
       total : réel
   Début
       total ← 0
       Pour i ← 1 à NB_JOURS Faire
           Écrire("Recette du jour ", i, " : ")
           Lire(recettes[i])
           total ← total + recettes[i]
       FinPour
       Écrire("Recette du mois : ", total, " F")

3.     Écrire("Jours au-dessus de 20 000 F :")
       Pour i ← 1 à NB_JOURS Faire
           Si recettes[i] > 20000 Alors
               Écrire(i)
           FinSi
       FinPour
   Fin

4. Pour le total, une seule variable suffit : on additionne au fur et à
   mesure de la saisie. Pour la question 3, on doit relire les recettes
   APRÈS la saisie (dans une deuxième boucle) : il faut donc les avoir
   gardées, d'où le tableau.`,
      explication: 'La question 4 est une question de cours classique : on utilise un tableau quand les valeurs doivent être conservées pour être relues plus tard.',
    },
  ],
  exercice: {
    id: 'algo-somme-tableau',
    titre: 'Somme et moyenne d\'un tableau',
    consigne:
      'Le tableau notes contient 4 notes. Avec une boucle for, calcule la somme des notes, puis affiche « Somme : 50 » et « Moyenne : 12.5 ».',
    langage: 'javascript',
    codeDepart: `let notes = [12, 15, 9, 14];
let somme = 0;

// Parcours le tableau et ajoute chaque note à somme


console.log("Somme : " + somme);
console.log("Moyenne : " + somme / notes.length);
`,
    sortieAttendue: ['Somme : 50', 'Moyenne : 12.5'],
    indice: 'for (let i = 0; i < notes.length; i++) { somme = somme + notes[i]; }',
    solution: `let notes = [12, 15, 9, 14];
let somme = 0;

for (let i = 0; i < notes.length; i++) {
  somme = somme + notes[i];
}

console.log("Somme : " + somme);
console.log("Moyenne : " + somme / notes.length);
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'traitements-classiques-sur-les-tableaux',
  titre: 'Les traitements classiques : maximum, comptage, recherche',
  duree: '40 min',
  objectifs: [
    'Trouver le maximum (ou le minimum) et sa position',
    'Compter les éléments qui vérifient une condition',
    'Rechercher une valeur avec une variable booléenne trouvé',
    'Faire le tableau de déroulement d\'un algorithme sur un tableau',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les traitements classiques', sousTitre: 'Le résumé en 2 minutes', narration: 'Maximum, comptage et recherche dans un tableau, en deux minutes.' },
      {
        type: 'code',
        titre: 'Le maximum',
        lignes: ['max ← T[1]', 'Pour i ← 2 à N Faire', '    Si T[i] > max Alors', '        max ← T[i]', '    FinSi', 'FinPour'],
        etapes: [
          { ligne: 0, variables: { max: '12' }, note: 'On part de la première case' },
          { ligne: 3, variables: { i: '2', max: '17' }, note: '17 > 12 : nouveau maximum' },
          { ligne: 2, variables: { i: '3', max: '17' }, note: '9 > 17 ? Non' },
        ],
        narration: "Pour le maximum, on part de la première case, puis on compare chaque case au maximum actuel. Si elle est plus grande, elle devient le nouveau maximum.",
      },
      {
        type: 'points',
        titre: 'La recherche',
        points: ['trouvé ← Faux, i ← 1', 'TantQue NON trouvé ET i ≤ N', 'On s\'arrête dès que la valeur est trouvée'],
        narration: "Pour rechercher une valeur, on utilise une variable booléenne trouvé et une boucle TantQue, qui s'arrête dès que la valeur est trouvée ou qu'on arrive à la fin du tableau.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Somme, moyenne et comptage' },
    {
      type: 'texte',
      contenu:
        "Deux schémas reviennent sans cesse. L'**accumulateur** additionne les valeurs : on l'initialise à 0, puis `somme ← somme + T[i]`. Le **compteur** compte les cases qui vérifient une condition : on l'initialise à 0, puis `Si condition Alors nb ← nb + 1`. Les deux s'initialisent **avant** la boucle.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Moyenne de la classe et nombre d\'admis',
      code: `somme ← 0
nbAdmis ← 0
Pour i ← 1 à N Faire
    somme ← somme + notes[i]
    Si notes[i] >= 10 Alors
        nbAdmis ← nbAdmis + 1
    FinSi
FinPour
moyenne ← somme / N
Écrire("Moyenne : ", moyenne, " — Admis : ", nbAdmis)`,
    },

    { type: 'titre', contenu: '2. Le maximum et sa position' },
    {
      type: 'texte',
      contenu:
        "Pour trouver la plus grande valeur, on **suppose** d'abord que c'est la première (`max ← T[1]`), puis on compare chaque case suivante au maximum actuel. Pour connaître aussi **où** il se trouve (le jour, l'étudiant…), on mémorise son **indice** dans une variable `pos`.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Le meilleur jour de vente',
      code: `max ← ventes[1]
pos ← 1
Pour i ← 2 à 7 Faire
    Si ventes[i] > max Alors
        max ← ventes[i]
        pos ← i
    FinSi
FinPour
Écrire("Meilleure vente : ", max, " le jour ", pos)`,
      legende: 'Pour le minimum, il suffit de remplacer > par <. Ne jamais initialiser max à 0 si les valeurs peuvent être négatives (températures, soldes) : T[1] est toujours sûr.',
    },
    {
      type: 'tableau',
      titre: 'Tableau de déroulement avec ventes = [85, 120, 40, 95, 150, 210, 60] (en milliers de F)',
      entetes: ['i', 'ventes[i]', 'ventes[i] > max ?', 'max', 'pos'],
      lignes: [
        ['(départ)', '', '', '85', '1'],
        ['2', '120', 'oui', '120', '2'],
        ['3', '40', 'non', '120', '2'],
        ['4', '95', 'non', '120', '2'],
        ['5', '150', 'oui', '150', '5'],
        ['6', '210', 'oui', '210', '6'],
        ['7', '60', 'non', '210', '6'],
      ],
      legende: 'Le tableau de déroulement (ou trace) est demandé dans presque tous les sujets : une ligne par tour, une colonne par variable.',
    },

    { type: 'titre', contenu: '3. La recherche séquentielle' },
    {
      type: 'texte',
      contenu:
        "Pour savoir si une valeur est présente (un matricule, un code produit), on parcourt le tableau **case par case**. On utilise un **booléen** `trouvé` et une boucle **TantQue** : elle s'arrête **dès** que la valeur est trouvée (inutile de continuer) **ou** quand on a dépassé la dernière case.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Rechercher un matricule',
      code: `trouvé ← Faux
i ← 1
TantQue NON trouvé ET i <= N Faire
    Si matricules[i] = cherché Alors
        trouvé ← Vrai
    Sinon
        i ← i + 1
    FinSi
FinTantQue
Si trouvé Alors
    Écrire("Trouvé à la position ", i)
Sinon
    Écrire("Matricule inconnu")
FinSi`,
      legende: 'On n\'avance i que si on n\'a pas trouvé : à la sortie, i contient la position de la valeur trouvée.',
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'La même recherche en JavaScript',
      code: `let matricules = [2041, 2057, 2063, 2078, 2085];
let cherche = 2063;
let trouve = false;
let i = 0;
while (!trouve && i < matricules.length) {
  if (matricules[i] === cherche) {
    trouve = true;
  } else {
    i++;
  }
}
if (trouve) {
  console.log("Trouvé à la position " + (i + 1));
} else {
  console.log("Matricule inconnu");
}`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Somme : `somme ← 0` puis `somme ← somme + T[i]`.',
        'Comptage : `nb ← 0` puis `Si condition Alors nb ← nb + 1`.',
        'Maximum : `max ← T[1]`, `pos ← 1`, puis comparer de 2 à N.',
        'Recherche : `TantQue NON trouvé ET i <= N`, on n\'avance que si on n\'a pas trouvé.',
        'Toujours savoir faire le **tableau de déroulement**.',
      ],
    },
    {
      type: 'quiz',
      question: 'Pourquoi utilise-t-on TantQue plutôt que Pour dans la recherche séquentielle ?',
      options: ['Parce que Pour ne marche pas avec les tableaux', 'Pour s\'arrêter dès que la valeur est trouvée', 'Parce que TantQue est plus court à écrire'],
      bonneReponse: 1,
      explication: 'Pour parcourt toujours tout le tableau. TantQue permet de s\'arrêter dès que trouvé devient Vrai.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : l\'écart à la moyenne',
      enonce: 'Écris l\'algorithme qui lit 10 températures dans un tableau, calcule la moyenne, puis affiche le nombre de jours où la température a dépassé la moyenne.',
      langage: 'algo',
      solution: `Algorithme Temperatures
Variables
    t : Tableau[1..10] de réels
    i, nb : entier
    somme, moyenne : réel
Début
    somme ← 0
    Pour i ← 1 à 10 Faire
        Lire(t[i])
        somme ← somme + t[i]
    FinPour
    moyenne ← somme / 10
    nb ← 0
    Pour i ← 1 à 10 Faire
        Si t[i] > moyenne Alors
            nb ← nb + 1
        FinSi
    FinPour
    Écrire("Moyenne : ", moyenne, " — Jours plus chauds : ", nb)
Fin`,
      explication: 'Deux boucles sont nécessaires : la moyenne n\'est connue qu\'après la première.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les résultats d\'un concours',
      enonce:
        "Un concours a 50 candidats. On dispose de deux tableaux de même taille : noms (les noms des candidats) et notes (leur note sur 20, au même indice).",
      questions: [
        'Écris l\'algorithme qui affiche le nom du major et sa note.',
        'Complète-le pour afficher le nombre de candidats admis (note ≥ 12) et le taux de réussite en pourcentage.',
        'Écris la partie qui lit un nom et affiche la note de ce candidat, ou « Candidat inconnu ».',
        'Fais le tableau de déroulement de la recherche du major avec 4 candidats : notes = [11, 14.5, 9, 14.5].',
      ],
      langage: 'texte',
      solution: `1. max ← notes[1]
   pos ← 1
   Pour i ← 2 à 50 Faire
       Si notes[i] > max Alors
           max ← notes[i]
           pos ← i
       FinSi
   FinPour
   Écrire("Major : ", noms[pos], " avec ", max)

2. nbAdmis ← 0
   Pour i ← 1 à 50 Faire
       Si notes[i] >= 12 Alors
           nbAdmis ← nbAdmis + 1
       FinSi
   FinPour
   Écrire("Admis : ", nbAdmis, " — Taux : ", nbAdmis * 100 / 50, " %")

3. Lire(nomCherché)
   trouvé ← Faux
   i ← 1
   TantQue NON trouvé ET i <= 50 Faire
       Si noms[i] = nomCherché Alors
           trouvé ← Vrai
       Sinon
           i ← i + 1
       FinSi
   FinTantQue
   Si trouvé Alors Écrire(noms[i], " : ", notes[i])
   Sinon Écrire("Candidat inconnu") FinSi

4.  i  | notes[i] | > max ? | max  | pos
   ----|----------|---------|------|----
   dép.|          |         | 11   | 1
    2  |  14.5    |  oui    | 14.5 | 2
    3  |   9      |  non    | 14.5 | 2
    4  |  14.5    |  non    | 14.5 | 2
   Le major est le candidat 2 : avec « > », en cas d'égalité, c'est le
   PREMIER qui reste major. Avec « >= », ce serait le dernier (4).`,
      explication: "Les deux tableaux « parallèles » (noms et notes) partagent le même indice : c'est l'indice pos qui fait le lien entre la note maximale et le nom du major.",
    },
  ],
  exercice: {
    id: 'algo-meilleure-vente',
    titre: 'Le meilleur jour de vente',
    consigne:
      'Le tableau ventes contient les ventes des 7 jours de la semaine. Trouve la vente maximale et le numéro du jour (de 1 à 7). On attend « Meilleure vente : 210000 » et « Jour : 6 ».',
    langage: 'javascript',
    codeDepart: `let ventes = [85000, 120000, 40000, 95000, 150000, 210000, 60000];
let max = ventes[0];
let jour = 1;

// Parcours les jours suivants et mets à jour max et jour


console.log("Meilleure vente : " + max);
console.log("Jour : " + jour);
`,
    sortieAttendue: ['Meilleure vente : 210000', 'Jour : 6'],
    indice: 'for (let i = 1; i < ventes.length; i++) { if (ventes[i] > max) { max = ventes[i]; jour = i + 1; } }',
    solution: `let ventes = [85000, 120000, 40000, 95000, 150000, 210000, 60000];
let max = ventes[0];
let jour = 1;

for (let i = 1; i < ventes.length; i++) {
  if (ventes[i] > max) {
    max = ventes[i];
    jour = i + 1;
  }
}

console.log("Meilleure vente : " + max);
console.log("Jour : " + jour);
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'tableaux-a-deux-dimensions',
  titre: 'Les tableaux à deux dimensions',
  duree: '30 min',
  objectifs: [
    'Déclarer une matrice (lignes et colonnes)',
    'Parcourir une matrice avec deux boucles Pour imbriquées',
    'Calculer des totaux par ligne et par colonne',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les matrices', sousTitre: 'Le résumé en 2 minutes', narration: 'Les tableaux à deux dimensions, en deux minutes.' },
      {
        type: 'points',
        titre: 'Lignes et colonnes',
        points: ['notes : Tableau[1..3, 1..4] de réels', 'notes[i, j] : ligne i, colonne j', 'Comme une feuille Excel'],
        narration: "Une matrice range les valeurs en lignes et en colonnes, comme une feuille Excel. notes de i, j désigne la case de la ligne i et de la colonne j.",
      },
      {
        type: 'points',
        titre: 'Deux boucles',
        points: ['Pour i (les lignes)', '    Pour j (les colonnes)', 'Total par ligne : remettre la somme à 0 à chaque ligne'],
        narration: "Pour parcourir une matrice, on imbrique deux boucles : la première pour les lignes, la seconde pour les colonnes. Pour un total par ligne, on remet la somme à zéro au début de chaque ligne.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Déclarer une matrice' },
    {
      type: 'texte',
      contenu:
        "Un tableau à **deux dimensions** (ou **matrice**) range les données en **lignes** et en **colonnes**. Exemples : les notes de plusieurs étudiants dans plusieurs matières, les ventes de plusieurs boutiques sur plusieurs mois. Une case est désignée par **deux indices** : la ligne puis la colonne.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Déclaration',
      code: `Constantes
    NE = 3      { nombre d'étudiants : les lignes }
    NM = 4      { nombre de matières : les colonnes }
Variables
    notes : Tableau[1..NE, 1..NM] de réels`,
    },
    {
      type: 'tableau',
      titre: 'notes[i, j] : la note de l\'étudiant i dans la matière j',
      entetes: ['', 'Algo (j = 1)', 'BD (j = 2)', 'Web (j = 3)', 'Anglais (j = 4)'],
      lignes: [
        ['Awa (i = 1)', '12', '14', '9', '15'],
        ['Yao (i = 2)', '8', '11', '13', '10'],
        ['Ali (i = 3)', '16', '15', '17', '14'],
      ],
      legende: 'notes[2, 3] vaut 13 : c\'est la note de Yao (ligne 2) en Web (colonne 3).',
    },

    { type: 'titre', contenu: '2. Parcourir avec deux boucles imbriquées' },
    {
      type: 'texte',
      contenu:
        "On parcourt une matrice avec **deux boucles Pour imbriquées** : la boucle extérieure parcourt les **lignes** (i), la boucle intérieure parcourt les **colonnes** (j) de la ligne en cours. Pour chaque valeur de i, j prend toutes ses valeurs : la boucle intérieure s'exécute NE × NM fois au total.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Saisir toutes les notes',
      code: `Pour i ← 1 à NE Faire
    Pour j ← 1 à NM Faire
        Écrire("Note de l'étudiant ", i, " en matière ", j, " : ")
        Lire(notes[i, j])
    FinPour
FinPour`,
    },

    { type: 'titre', contenu: '3. Totaux par ligne et par colonne' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Moyenne de chaque étudiant (par ligne)',
      code: `Pour i ← 1 à NE Faire
    somme ← 0                          { remise à zéro pour CHAQUE étudiant }
    Pour j ← 1 à NM Faire
        somme ← somme + notes[i, j]
    FinPour
    Écrire("Étudiant ", i, " : ", somme / NM)
FinPour`,
      legende: 'Oublier somme ← 0 au début de chaque ligne est l\'erreur classique : la somme du 2e étudiant contiendrait aussi celle du 1er.',
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Moyenne de chaque matière (par colonne)',
      code: `Pour j ← 1 à NM Faire                  { on inverse les boucles }
    somme ← 0
    Pour i ← 1 à NE Faire
        somme ← somme + notes[i, j]
    FinPour
    Écrire("Matière ", j, " : ", somme / NE)
FinPour`,
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'En JavaScript : un tableau de tableaux',
      code: `let notes = [
  [12, 14, 9, 15],   // Awa
  [8, 11, 13, 10],   // Yao
  [16, 15, 17, 14],  // Ali
];
for (let i = 0; i < notes.length; i++) {
  let somme = 0;
  for (let j = 0; j < notes[i].length; j++) {
    somme = somme + notes[i][j];
  }
  console.log("Étudiant " + (i + 1) + " : " + somme / notes[i].length);
}`,
      legende: 'En JavaScript, une matrice est un tableau dont chaque case est un tableau (une ligne). On écrit notes[i][j] au lieu de notes[i, j].',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Déclaration : `T : Tableau[1..NL, 1..NC] de …` ; case : `T[i, j]` (ligne, colonne).',
        'Parcours : `Pour i` (lignes) puis `Pour j` (colonnes) imbriqués.',
        'Total par ligne : boucle i à l\'extérieur et **somme ← 0 au début de chaque ligne**.',
        'Total par colonne : on **inverse** les boucles.',
        'JavaScript : tableau de tableaux, `T[i][j]`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Combien de fois s\'exécute l\'instruction de la boucle intérieure pour une matrice de 5 lignes et 8 colonnes ?',
      options: ['13', '40', '58'],
      bonneReponse: 1,
      explication: 'Pour chacune des 5 lignes, la boucle intérieure fait 8 tours : 5 × 8 = 40.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les ventes d\'une chaîne de supérettes',
      enonce:
        "Une chaîne possède 4 supérettes (Plateau, Cocody, Yopougon, Abobo). On connaît le chiffre d'affaires de chacune pour les 12 mois de l'année dans la matrice ca[1..4, 1..12].",
      questions: [
        'Écris l\'algorithme qui affiche le chiffre d\'affaires annuel de chaque supérette.',
        'Écris l\'algorithme qui affiche le mois où la chaîne entière a réalisé le meilleur chiffre d\'affaires.',
        'Écris l\'algorithme qui affiche la supérette et le mois du record absolu (la plus grande case de la matrice).',
      ],
      langage: 'texte',
      solution: `1. Pour i ← 1 à 4 Faire
       total ← 0
       Pour j ← 1 à 12 Faire
           total ← total + ca[i, j]
       FinPour
       Écrire("Supérette ", i, " : ", total, " F")
   FinPour

2. meilleurTotal ← 0
   meilleurMois ← 1
   Pour j ← 1 à 12 Faire
       totalMois ← 0
       Pour i ← 1 à 4 Faire
           totalMois ← totalMois + ca[i, j]
       FinPour
       Si totalMois > meilleurTotal Alors
           meilleurTotal ← totalMois
           meilleurMois ← j
       FinSi
   FinPour
   Écrire("Meilleur mois : ", meilleurMois)

3. max ← ca[1, 1]
   ligneMax ← 1
   colMax ← 1
   Pour i ← 1 à 4 Faire
       Pour j ← 1 à 12 Faire
           Si ca[i, j] > max Alors
               max ← ca[i, j]
               ligneMax ← i
               colMax ← j
           FinSi
       FinPour
   FinPour
   Écrire("Record : supérette ", ligneMax, ", mois ", colMax, " : ", max)`,
      explication: "La question 2 combine un total par colonne et une recherche de maximum : on calcule chaque total de mois, puis on le compare au meilleur trouvé jusque-là.",
    },
  ],
  exercice: {
    id: 'algo-moyennes-matrice',
    titre: 'La moyenne de chaque étudiant',
    consigne:
      'La matrice notes contient 3 étudiants (lignes) et 2 notes chacun. Affiche la moyenne de chaque étudiant : « Étudiant 1 : 13 », « Étudiant 2 : 10 », « Étudiant 3 : 17 ».',
    langage: 'javascript',
    codeDepart: `let notes = [
  [14, 12],
  [9, 11],
  [16, 18],
];

// Pour chaque étudiant (ligne), calcule la somme de ses notes et affiche la moyenne

`,
    sortieAttendue: ['Étudiant 1 : 13', 'Étudiant 2 : 10', 'Étudiant 3 : 17'],
    indice: 'for (let i = 0; i < notes.length; i++) { let somme = 0; for (let j = 0; j < notes[i].length; j++) { somme += notes[i][j]; } console.log("Étudiant " + (i + 1) + " : " + somme / notes[i].length); }',
    solution: `let notes = [
  [14, 12],
  [9, 11],
  [16, 18],
];

for (let i = 0; i < notes.length; i++) {
  let somme = 0;
  for (let j = 0; j < notes[i].length; j++) {
    somme = somme + notes[i][j];
  }
  console.log("Étudiant " + (i + 1) + " : " + somme / notes[i].length);
}
`,
  },
}

export const leconsTableauxAlgo: Lecon[] = [lecon1, lecon2, lecon3]
