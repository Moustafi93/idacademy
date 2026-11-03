import type { Lecon } from '../types'

/*
 * Langages Pascal et C — Chapitre 4 : Tableaux et chaînes (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'les-tableaux-en-c',
  titre: 'Les tableaux à une dimension',
  duree: '35 min',
  objectifs: [
    'Déclarer et initialiser un tableau en C et en Pascal',
    'Accéder à une case par son indice (qui commence à 0 en C)',
    'Parcourir un tableau avec une boucle for',
    'Calculer une somme, une moyenne, un maximum',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les tableaux en C', sousTitre: 'Le résumé en 2 minutes', narration: 'Les tableaux à une dimension, en deux minutes.' },
      {
        type: 'points',
        titre: 'Pourquoi un tableau ?',
        points: ['30 notes = 30 variables ? Non !', 'Un tableau : un nom, plusieurs cases', 'float notes[30];', 'Chaque case a un numéro : l\'indice'],
        narration: "Pour stocker les notes de trente étudiants, on ne va pas créer trente variables. Un tableau regroupe plusieurs valeurs du même type sous un seul nom. Chaque case est repérée par un numéro, son indice.",
      },
      {
        type: 'code',
        titre: 'L\'indice commence à 0',
        lignes: ['int t[4] = {12, 8, 15, 10};', 'printf("%d", t[0]);', 'printf("%d", t[3]);'],
        etapes: [
          { ligne: 0, variables: { 't[0]': '12', 't[1]': '8', 't[2]': '15', 't[3]': '10' }, note: '4 cases : indices 0, 1, 2, 3' },
          { ligne: 1, variables: { 't[0]': '12', 't[1]': '8', 't[2]': '15', 't[3]': '10' }, sortie: '12', note: 'La première case est t[0]' },
          { ligne: 2, variables: { 't[0]': '12', 't[1]': '8', 't[2]': '15', 't[3]': '10' }, sortie: '10', note: 'La dernière est t[3], pas t[4] !' },
        ],
        narration: "Attention : en C, les indices commencent à zéro. Un tableau de quatre cases va donc de t de zéro à t de trois. La case t de quatre n'existe pas.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Déclarer un tableau' },
    {
      type: 'texte',
      contenu:
        "Un **tableau** est une suite de cases **du même type**, rangées les unes après les autres en mémoire, et désignées par **un seul nom**. Chaque case est repérée par son **indice** (sa position). En C, le premier indice est **0** : un tableau de N cases va de l'indice 0 à l'indice **N − 1**.",
    },
    {
      type: 'tableau',
      entetes: ['Algorithme', 'Pascal', 'C'],
      lignes: [
        ['notes : tableau[1..30] de réels', 'notes : array[1..30] of real;', 'float notes[30];'],
        ['Premier élément : notes[1]', 'notes[1]', 'notes[0]'],
        ['Dernier élément : notes[30]', 'notes[30]', 'notes[29]'],
        ['notes[3] ← 14', 'notes[3] := 14;', 'notes[2] = 14;'],
      ],
      legende: "En Pascal, on choisit les bornes (souvent 1..N). En C, les indices vont **toujours de 0 à N − 1**. C'est la source d'erreurs n°1 à la traduction.",
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'Déclarer et initialiser',
      code: `#define N 5
float notes[N];                        /* 5 cases, valeurs inconnues   */
int ventes[7] = {0};                   /* 7 cases, toutes à 0          */
int jours[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
char mention[4] = {'A', 'B', 'C', 'D'};`,
      legende: 'La taille se met souvent dans une constante (#define N 5) : pour passer à 40 étudiants, on change une seule ligne.',
    },

    { type: 'titre', contenu: '2. Parcourir un tableau' },
    {
      type: 'texte',
      contenu:
        "Pour remplir, afficher ou traiter toutes les cases, on utilise une boucle **for** dont le compteur sert d'indice : `for (i = 0; i < N; i++)`. Remarque bien le **< N** (et non <= N), puisque le dernier indice est N − 1.",
    },
    {
      type: 'c',
      titre: 'Saisir et afficher des notes',
      code: `#include <stdio.h>
#define N 4

int main() {
    float notes[N];
    int i;

    for (i = 0; i < N; i++) {
        printf("Note de l'etudiant %d : ", i + 1);
        scanf("%f", &notes[i]);
    }
    printf("\\n\\nRecapitulatif :\\n");
    for (i = 0; i < N; i++) {
        printf("Etudiant %d : %.2f\\n", i + 1, notes[i]);
    }
    return 0;
}`,
      entree: '12 15.5 9 14',
      legende: "On affiche i + 1 pour que l'utilisateur voie « Etudiant 1 » et non « Etudiant 0 ». Dans scanf, le & s'écrit devant la case : &notes[i].",
    },

    { type: 'titre', contenu: '3. Somme, moyenne, maximum' },
    {
      type: 'texte',
      contenu:
        "Les traitements classiques reprennent les techniques des boucles : un **accumulateur** pour la somme, un **compteur** pour compter, et pour le **maximum**, on part de la **première case**, puis on la compare à toutes les autres.",
    },
    {
      type: 'c',
      titre: 'Les ventes de la semaine',
      code: `#include <stdio.h>
#define N 7

int main() {
    int ventes[N] = {85000, 120000, 40000, 95000, 150000, 210000, 60000};
    int i, total = 0, max = ventes[0], jour_max = 0;

    for (i = 0; i < N; i++) {
        total += ventes[i];
        if (ventes[i] > max) {
            max = ventes[i];
            jour_max = i;
        }
    }
    printf("Total : %d F\\n", total);
    printf("Moyenne : %.0f F\\n", (float) total / N);
    printf("Meilleur jour : jour %d (%d F)\\n", jour_max + 1, max);
    return 0;
}`,
      legende: 'On mémorise à la fois la valeur du maximum (max) et sa position (jour_max). Modifie les ventes et exécute à nouveau.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Le débordement de tableau',
      contenu:
        "Le C ne vérifie **pas** les indices. Avec `int t[3]`, écrire `t[5]` ne provoque aucune erreur de compilation : le programme lit (ou écrit !) une zone mémoire qui ne lui appartient pas. On obtient une valeur au hasard, voire un plantage. Une boucle `for (i = 0; i <= N; i++)` déborde d'une case : c'est l'erreur classique.",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`float notes[30];` : 30 cases, indices de **0 à 29**.',
        'Initialisation : `int t[4] = {12, 8, 15, 10};` ou `int t[7] = {0};`.',
        'Parcours : `for (i = 0; i < N; i++)` — avec **<**, pas <=.',
        'Maximum : partir de `t[0]`, comparer aux autres, mémoriser la valeur et la position.',
        'Le C ne contrôle pas les indices : un débordement donne des valeurs fausses, sans message.',
      ],
    },
    {
      type: 'quiz',
      question: 'int t[10]; — quel est l\'indice de la dernière case ?',
      options: ['10', '9', '11'],
      bonneReponse: 1,
      explication: 'Les indices vont de 0 à N − 1 : de 0 à 9.',
    },
    {
      type: 'quiz',
      question: 'Pour trouver le maximum d\'un tableau de notes, par quelle valeur initialiser max ?',
      options: ['0', 'La première case t[0]', '20'],
      bonneReponse: 1,
      explication: 't[0] est toujours un bon point de départ. 0 marche pour des notes, mais pas pour des valeurs qui peuvent être négatives (températures, soldes). 20 ne marche jamais.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : compter les admis',
      enonce: 'On a float notes[6] = {12, 8.5, 15, 9.75, 10, 7}; Écris la boucle qui compte et affiche le nombre de notes supérieures ou égales à 10.',
      langage: 'c',
      solution: `int i, admis = 0;
for (i = 0; i < 6; i++) {
    if (notes[i] >= 10) {
        admis++;
    }
}
printf("Admis : %d\\n", admis);   /* affiche 3 (12, 15 et 10) */`,
      explication: 'Compteur initialisé à 0, une seule boucle, un if dans la boucle.',
    },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 2 : traduire en C',
      enonce: 'Traduis en C (attention aux indices) :\n\nPour i ← 1 à 12 Faire\n    Écrire("Mois ", i, " : ", jours[i], " jours")\nFinPour',
      langage: 'c',
      solution: `for (i = 0; i < 12; i++) {
    printf("Mois %d : %d jours\\n", i + 1, jours[i]);
}`,
      explication: "Le mois 1 est dans jours[0]. On décale l'indice de 1, mais on affiche i + 1 pour garder une numérotation naturelle.",
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les températures de la semaine à Abidjan',
      enonce:
        "La station météo de Port-Bouët relève la température maximale de chaque jour d'une semaine. On veut un programme qui saisit les 7 températures, puis affiche : la moyenne, la plus haute et la plus basse (avec le numéro du jour), et le nombre de jours au-dessus de la moyenne.",
      questions: [
        'Déclare le tableau en Pascal et en C.',
        'Écris le programme C complet.',
        'Pourquoi faut-il deux boucles pour compter les jours au-dessus de la moyenne ?',
      ],
      langage: 'texte',
      solution: `1. Pascal : temp : array[1..7] of real;
   C      : float temp[7];

2. #include <stdio.h>
   #define N 7

   int main() {
       float temp[N], somme = 0, moyenne, max, min;
       int i, jmax = 0, jmin = 0, au_dessus = 0;

       for (i = 0; i < N; i++) {
           printf("Temperature du jour %d : ", i + 1);
           scanf("%f", &temp[i]);
           somme += temp[i];
       }
       moyenne = somme / N;

       max = temp[0];
       min = temp[0];
       for (i = 1; i < N; i++) {
           if (temp[i] > max) { max = temp[i]; jmax = i; }
           if (temp[i] < min) { min = temp[i]; jmin = i; }
       }
       for (i = 0; i < N; i++) {
           if (temp[i] > moyenne) au_dessus++;
       }

       printf("Moyenne : %.1f\\n", moyenne);
       printf("Plus chaud : jour %d (%.1f)\\n", jmax + 1, max);
       printf("Plus frais : jour %d (%.1f)\\n", jmin + 1, min);
       printf("Jours au-dessus de la moyenne : %d\\n", au_dessus);
       return 0;
   }

3. On ne connaît la moyenne qu'après avoir lu TOUTES les températures.
   La première boucle calcule la somme (donc la moyenne) ; une deuxième
   boucle est nécessaire pour comparer chaque température à cette moyenne.
   C'est justement l'intérêt du tableau : garder les valeurs pour les
   relire.`,
      explication: 'La question 3 est classique : elle vérifie que tu as compris pourquoi on stocke les valeurs dans un tableau au lieu de les lire une par une.',
    },
  ],
  exercice: {
    id: 'c-meilleure-note',
    titre: 'La meilleure note',
    consigne:
      'Lis le nombre de notes n (au plus 50), puis les n notes dans un tableau. Affiche « Meilleure note : » et « Rang : » (position de la note, en comptant à partir de 1). Le test tape « 5 » puis « 12 17 9 15 11 » : on attend « Meilleure note : 17 » et « Rang : 2 ».',
    langage: 'c',
    entree: '5\n12 17 9 15 11',
    codeDepart: `#include <stdio.h>

int main() {
    float notes[50], max;
    int n, i, rang;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%f", &notes[i]);
    }
    // Cherche la meilleure note et sa position

    printf("Meilleure note : %.0f\\n", max);
    printf("Rang : %d\\n", rang);
    return 0;
}`,
    sortieAttendue: ['Meilleure note : 17', 'Rang : 2'],
    indice: 'max = notes[0]; rang = 1; puis for (i = 1; i < n; i++) : si notes[i] > max, alors max = notes[i] et rang = i + 1.',
    solution: `#include <stdio.h>

int main() {
    float notes[50], max;
    int n, i, rang;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%f", &notes[i]);
    }
    max = notes[0];
    rang = 1;
    for (i = 1; i < n; i++) {
        if (notes[i] > max) {
            max = notes[i];
            rang = i + 1;
        }
    }
    printf("Meilleure note : %.0f\\n", max);
    printf("Rang : %d\\n", rang);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'rechercher-et-trier',
  titre: 'Rechercher et trier dans un tableau',
  duree: '40 min',
  objectifs: [
    'Rechercher une valeur dans un tableau (recherche séquentielle)',
    'Échanger deux cases avec une variable temporaire',
    'Trier un tableau par sélection et par la méthode des bulles',
    'Faire la trace d\'un tri, comme au BTS',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Rechercher et trier', sousTitre: 'Le résumé en 2 minutes', narration: 'La recherche et le tri dans un tableau, en deux minutes.' },
      {
        type: 'code',
        titre: 'Échanger deux cases',
        lignes: ['tmp = t[0];', 't[0] = t[1];', 't[1] = tmp;'],
        etapes: [
          { ligne: 0, variables: { 't[0]': '40', 't[1]': '10', tmp: '40' }, note: 'On met t[0] de côté' },
          { ligne: 1, variables: { 't[0]': '10', 't[1]': '10', tmp: '40' }, note: 't[0] reçoit t[1]' },
          { ligne: 2, variables: { 't[0]': '10', 't[1]': '40', tmp: '40' }, note: 't[1] récupère l\'ancienne valeur' },
        ],
        narration: "Pour échanger deux cases, il faut une variable temporaire, comme pour échanger le contenu de deux verres : on a besoin d'un troisième verre.",
      },
      {
        type: 'points',
        titre: 'Le tri par sélection',
        points: ['On cherche le plus petit', 'On le met en 1re position', 'On recommence sur le reste', 'N − 1 passages'],
        narration: "Le tri par sélection cherche le plus petit élément et le place en première position, puis recommence avec le reste du tableau, jusqu'à l'avant-dernière case.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. La recherche séquentielle' },
    {
      type: 'texte',
      contenu:
        "Pour savoir si une valeur se trouve dans un tableau (un matricule, un code article…), on parcourt les cases **une par une** jusqu'à la trouver ou arriver à la fin. On utilise une variable **trouve** (0 ou 1) et une boucle **while**, qui permet de s'arrêter dès que la valeur est trouvée.",
    },
    {
      type: 'c',
      titre: 'Chercher un matricule',
      code: `#include <stdio.h>
#define N 6

int main() {
    int matricules[N] = {2041, 2057, 2063, 2078, 2085, 2099};
    int cherche, i = 0, trouve = 0;

    printf("Matricule recherche : ");
    scanf("%d", &cherche);

    while (i < N && !trouve) {
        if (matricules[i] == cherche) {
            trouve = 1;
        } else {
            i++;
        }
    }
    if (trouve) {
        printf("\\nTrouve a la position %d\\n", i + 1);
    } else {
        printf("\\nMatricule inconnu\\n");
    }
    return 0;
}`,
      entree: '2078',
      legende: 'Essaie 2041 (premier), 2099 (dernier) et 3000 (absent). La condition i < N empêche de déborder du tableau.',
    },

    { type: 'titre', contenu: '2. Échanger deux valeurs' },
    {
      type: 'texte',
      contenu:
        "Tous les tris reposent sur l'**échange** de deux cases. Écrire `t[i] = t[j]; t[j] = t[i];` ne marche pas : la première instruction **écrase** t[i], et les deux cases finissent avec la même valeur. Il faut une **variable temporaire**.",
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'L\'échange correct',
      code: `tmp = t[i];      /* 1. on met t[i] de côté      */
t[i] = t[j];     /* 2. t[i] reçoit t[j]         */
t[j] = tmp;      /* 3. t[j] reçoit l'ancien t[i] */`,
    },

    { type: 'titre', contenu: '3. Le tri par sélection' },
    {
      type: 'texte',
      contenu:
        "**Principe** : au 1er passage, on cherche le plus petit élément du tableau et on l'échange avec la 1re case. Au 2e passage, on cherche le plus petit parmi les cases restantes (de la 2e à la fin) et on l'échange avec la 2e case. Et ainsi de suite : après N − 1 passages, le tableau est trié.",
    },
    {
      type: 'tableau',
      titre: 'Trace du tri par sélection de {40, 10, 30, 50, 20}',
      entetes: ['Passage', 'Plus petit trouvé', 'Échange', 'Tableau après'],
      lignes: [
        ['Départ', '', '', '40  10  30  50  20'],
        ['1 (i = 0)', '10 (indice 1)', 't[0] ↔ t[1]', '10 | 40  30  50  20'],
        ['2 (i = 1)', '20 (indice 4)', 't[1] ↔ t[4]', '10  20 | 30  50  40'],
        ['3 (i = 2)', '30 (indice 2)', 'aucun', '10  20  30 | 50  40'],
        ['4 (i = 3)', '40 (indice 4)', 't[3] ↔ t[4]', '10  20  30  40 | 50'],
      ],
      legende: 'La barre | sépare la partie déjà triée (à gauche) du reste.',
    },
    {
      type: 'c',
      titre: 'Le tri par sélection',
      code: `#include <stdio.h>
#define N 5

int main() {
    int t[N] = {40, 10, 30, 50, 20};
    int i, j, imin, tmp;

    for (i = 0; i < N - 1; i++) {
        imin = i;                       /* position du plus petit */
        for (j = i + 1; j < N; j++) {
            if (t[j] < t[imin]) imin = j;
        }
        if (imin != i) {                /* échange */
            tmp = t[i];
            t[i] = t[imin];
            t[imin] = tmp;
        }
    }
    for (i = 0; i < N; i++) printf("%d ", t[i]);
    printf("\\n");
    return 0;
}`,
      legende: 'Pour un tri décroissant, il suffit de remplacer < par > dans le test : t[j] > t[imin].',
    },

    { type: 'titre', contenu: '4. Le tri à bulles' },
    {
      type: 'texte',
      contenu:
        "**Principe** : on compare chaque case avec sa **voisine** et on les échange si elles sont dans le désordre. Après un passage complet, le plus grand élément est « remonté » à la fin, comme une bulle. On recommence jusqu'à ce qu'un passage ne fasse **aucun échange** : le tableau est alors trié.",
    },
    {
      type: 'c',
      titre: 'Le tri à bulles (avec arrêt anticipé)',
      code: `#include <stdio.h>
#define N 5

int main() {
    int t[N] = {40, 10, 30, 50, 20};
    int i, tmp, echange, passage = 0;

    do {
        echange = 0;
        passage++;
        for (i = 0; i < N - 1; i++) {
            if (t[i] > t[i + 1]) {
                tmp = t[i];
                t[i] = t[i + 1];
                t[i + 1] = tmp;
                echange = 1;
            }
        }
    } while (echange);

    printf("Trie en %d passages : ", passage);
    for (i = 0; i < N; i++) printf("%d ", t[i]);
    printf("\\n");
    return 0;
}`,
      legende: 'Remplace le tableau par {10, 20, 30, 40, 50} (déjà trié) : un seul passage suffit, grâce à la variable echange.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Recherche séquentielle : `while (i < N && !trouve)` pour s\'arrêter dès que la valeur est trouvée.',
        'Échange : `tmp = a; a = b; b = tmp;` — jamais sans variable temporaire.',
        'Sélection : chercher le plus petit et l\'échanger avec la case i, pour i de 0 à N − 2.',
        'Bulles : échanger les voisines en désordre, recommencer tant qu\'il y a eu un échange.',
        'Pour trier dans l\'ordre décroissant, on inverse le sens de la comparaison.',
      ],
    },
    {
      type: 'quiz',
      question: 'Combien de passages au maximum fait le tri par sélection sur un tableau de 10 cases ?',
      options: ['10', '9', '100'],
      bonneReponse: 1,
      explication: 'N − 1 passages : quand les 9 premières cases sont à leur place, la dernière l\'est forcément.',
    },
    {
      type: 'quiz',
      question: 'a = 5, b = 8. Après a = b; b = a; que valent a et b ?',
      options: ['a = 8, b = 5', 'a = 8, b = 8', 'a = 5, b = 5'],
      bonneReponse: 1,
      explication: 'a = b met 8 dans a, et l\'ancienne valeur 5 est perdue. Puis b = a remet 8 dans b. D\'où la variable temporaire.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : trace du tri à bulles',
      enonce: 'Fais la trace du 1er passage du tri à bulles sur {7, 3, 9, 1}.',
      langage: 'texte',
      solution: `Départ        : 7  3  9  1
i = 0 : 7 > 3 → échange : 3  7  9  1
i = 1 : 7 > 9 ? non     : 3  7  9  1
i = 2 : 9 > 1 → échange : 3  7  1  9
Fin du 1er passage : 9 est à sa place (la plus grande valeur est au bout).`,
      explication: 'Il faudra encore deux passages avec échange (3 7 1 9 → 3 1 7 9 → 1 3 7 9), puis un dernier sans échange pour arrêter la boucle.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le classement d\'un concours',
      enonce:
        "Un concours d'entrée à l'INP-HB a 8 candidats, numérotés de 1 à 8. On saisit la note de chaque candidat dans un tableau notes. On veut afficher le classement, du meilleur au moins bon, avec le numéro de chaque candidat.",
      questions: [
        'Pourquoi faut-il un second tableau numeros ? Que contient-il au départ ?',
        'Écris le programme C : saisie, tri décroissant par sélection, affichage « 1er : candidat 5 (17.50) ».',
        'Comment chercher la note d\'un candidat dont on connaît le numéro, après le tri ?',
      ],
      langage: 'texte',
      solution: `1. Le tri déplace les notes : sans second tableau, on ne saurait plus
   à quel candidat appartient chaque note. numeros contient au départ
   1, 2, 3 … 8 ; à chaque échange de notes, on échange aussi les numéros.

2. #include <stdio.h>
   #define N 8

   int main() {
       float notes[N], tmpf;
       int numeros[N], i, j, imax, tmpi;

       for (i = 0; i < N; i++) {
           printf("Note du candidat %d : ", i + 1);
           scanf("%f", &notes[i]);
           numeros[i] = i + 1;
       }
       for (i = 0; i < N - 1; i++) {
           imax = i;
           for (j = i + 1; j < N; j++) {
               if (notes[j] > notes[imax]) imax = j;
           }
           tmpf = notes[i]; notes[i] = notes[imax]; notes[imax] = tmpf;
           tmpi = numeros[i]; numeros[i] = numeros[imax]; numeros[imax] = tmpi;
       }
       for (i = 0; i < N; i++) {
           printf("%d%s : candidat %d (%.2f)\\n", i + 1, i == 0 ? "er" : "e",
                  numeros[i], notes[i]);
       }
       return 0;
   }

3. Recherche séquentielle dans le tableau numeros : quand numeros[i]
   vaut le numéro cherché, sa note est notes[i] et son rang est i + 1.`,
      explication: "Ces deux tableaux qui évoluent ensemble s'appellent des tableaux parallèles. Plus tard, on les remplacera par un tableau de structures (chapitre « Les structures »).",
    },
  ],
  exercice: {
    id: 'c-tri-croissant',
    titre: 'Trier une liste de prix',
    consigne:
      'Lis n (au plus 50) puis n prix entiers dans un tableau. Trie-les dans l\'ordre croissant (par sélection ou par bulles), puis affiche-les sur une ligne, séparés par un espace. Le test tape « 5 » puis « 4500 1500 3000 7500 750 » : on attend « 750 1500 3000 4500 7500 ».',
    langage: 'c',
    entree: '5\n4500 1500 3000 7500 750',
    codeDepart: `#include <stdio.h>

int main() {
    int t[50], n, i, j, tmp;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &t[i]);

    // Trie le tableau ici

    for (i = 0; i < n; i++) printf("%d ", t[i]);
    printf("\\n");
    return 0;
}`,
    sortieAttendue: ['750 1500 3000 4500 7500'],
    indice: 'Deux boucles : for (i = 0; i < n - 1; i++) puis for (j = i + 1; j < n; j++). Si t[j] < t[i], on échange t[i] et t[j] avec tmp.',
    solution: `#include <stdio.h>

int main() {
    int t[50], n, i, j, tmp;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &t[i]);

    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (t[j] < t[i]) {
                tmp = t[i];
                t[i] = t[j];
                t[j] = tmp;
            }
        }
    }

    for (i = 0; i < n; i++) printf("%d ", t[i]);
    printf("\\n");
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'les-tableaux-a-deux-dimensions',
  titre: 'Les tableaux à deux dimensions (matrices)',
  duree: '30 min',
  objectifs: [
    'Déclarer une matrice : lignes et colonnes',
    'Parcourir une matrice avec deux boucles imbriquées',
    'Calculer des totaux par ligne et par colonne',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les matrices', sousTitre: 'Le résumé en 2 minutes', narration: 'Les tableaux à deux dimensions, en deux minutes.' },
      {
        type: 'points',
        titre: 'Lignes et colonnes',
        points: ['int m[3][4]; : 3 lignes, 4 colonnes', 'm[i][j] : ligne i, colonne j', 'Comme un tableau Excel'],
        narration: "Une matrice est un tableau à deux dimensions, comme une feuille Excel. m de trois, quatre a trois lignes et quatre colonnes, et m de i, j désigne la case de la ligne i et de la colonne j.",
      },
      {
        type: 'code',
        titre: 'Deux boucles imbriquées',
        lignes: ['for (i = 0; i < 2; i++)', '    for (j = 0; j < 3; j++)', '        printf("%d ", m[i][j]);'],
        etapes: [
          { ligne: 2, variables: { i: '0', j: '0' }, note: 'Ligne 0 : j va de 0 à 2' },
          { ligne: 2, variables: { i: '0', j: '2' } },
          { ligne: 2, variables: { i: '1', j: '0' }, note: 'Puis ligne 1 : j repart de 0' },
          { ligne: 2, variables: { i: '1', j: '2' } },
        ],
        narration: "Pour parcourir une matrice, on imbrique deux boucles : la boucle extérieure parcourt les lignes, la boucle intérieure parcourt les colonnes de chaque ligne.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Déclarer une matrice' },
    {
      type: 'texte',
      contenu:
        "Une **matrice** (tableau à deux dimensions) range les données en **lignes** et en **colonnes**, comme une feuille de calcul. Exemples : les notes de plusieurs étudiants dans plusieurs matières, les ventes de plusieurs magasins sur plusieurs mois. On accède à une case par **deux indices** : `m[ligne][colonne]`, chacun commençant à 0.",
    },
    {
      type: 'tableau',
      entetes: ['Algorithme', 'Pascal', 'C'],
      lignes: [
        ['notes : tableau[1..3, 1..4] de réels', 'notes : array[1..3, 1..4] of real;', 'float notes[3][4];'],
        ['notes[2, 3] ← 14', 'notes[2, 3] := 14;', 'notes[1][2] = 14;'],
      ],
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'Initialiser une matrice',
      code: `/* 3 étudiants (lignes) × 4 matières (colonnes) */
float notes[3][4] = {
    {12, 14, 9, 15},     /* étudiant 1 */
    {8, 11, 13, 10},     /* étudiant 2 */
    {16, 15, 17, 14}     /* étudiant 3 */
};`,
    },

    { type: 'titre', contenu: '2. Parcourir avec deux boucles' },
    {
      type: 'c',
      titre: 'Afficher un tableau de notes',
      code: `#include <stdio.h>
#define NE 3
#define NM 4

int main() {
    float notes[NE][NM] = {
        {12, 14, 9, 15},
        {8, 11, 13, 10},
        {16, 15, 17, 14}
    };
    int i, j;

    printf("\\tC\\tSQL\\tWeb\\tMaths\\n");
    for (i = 0; i < NE; i++) {
        printf("Etud %d", i + 1);
        for (j = 0; j < NM; j++) {
            printf("\\t%.0f", notes[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
      legende: 'Le printf("\\n") est placé après la boucle des colonnes : on passe à la ligne à la fin de chaque étudiant.',
    },

    { type: 'titre', contenu: '3. Totaux par ligne et par colonne' },
    {
      type: 'texte',
      contenu:
        "**Par ligne** (la moyenne de chaque étudiant) : la boucle des lignes est à l'extérieur, et on remet la somme à 0 au début de chaque ligne. **Par colonne** (la moyenne de chaque matière) : on inverse les boucles, la boucle des colonnes passe à l'extérieur.",
    },
    {
      type: 'c',
      titre: 'Moyenne par étudiant et par matière',
      code: `#include <stdio.h>
#define NE 3
#define NM 4

int main() {
    float notes[NE][NM] = {{12, 14, 9, 15}, {8, 11, 13, 10}, {16, 15, 17, 14}};
    float somme;
    int i, j;

    for (i = 0; i < NE; i++) {          /* par ligne */
        somme = 0;
        for (j = 0; j < NM; j++) somme += notes[i][j];
        printf("Etudiant %d : %.2f\\n", i + 1, somme / NM);
    }
    for (j = 0; j < NM; j++) {          /* par colonne */
        somme = 0;
        for (i = 0; i < NE; i++) somme += notes[i][j];
        printf("Matiere %d : %.2f\\n", j + 1, somme / NE);
    }
    return 0;
}`,
      legende: 'Oublier somme = 0 au début de chaque ligne est l\'erreur classique : les sommes s\'additionnent d\'un étudiant à l\'autre. Enlève cette ligne pour voir.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`float m[3][4];` : 3 lignes, 4 colonnes ; `m[i][j]` = ligne i, colonne j (à partir de 0).',
        'Parcours : boucle des lignes à l\'extérieur, boucle des colonnes à l\'intérieur.',
        'Total par ligne : remettre l\'accumulateur à 0 **au début de chaque ligne**.',
        'Total par colonne : inverser les deux boucles.',
      ],
    },
    {
      type: 'quiz',
      question: 'int m[4][6]; — combien de cases contient cette matrice ?',
      options: ['10', '24', '35'],
      bonneReponse: 1,
      explication: '4 lignes × 6 colonnes = 24 cases.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les ventes d\'une chaîne de boutiques',
      enonce:
        "Une chaîne possède 4 boutiques (Plateau, Cocody, Yopougon, Marcory). Pour chacune, on connaît le chiffre d'affaires des 3 mois du trimestre, rangé dans int ca[4][3].",
      questions: [
        'Écris les instructions qui affichent le total du trimestre pour chaque boutique.',
        'Écris les instructions qui affichent le total de chaque mois, toutes boutiques confondues.',
        'Écris les instructions qui trouvent la boutique et le mois du meilleur chiffre d\'affaires.',
      ],
      langage: 'c',
      solution: `/* 1. Total par boutique (par ligne) */
for (i = 0; i < 4; i++) {
    total = 0;
    for (j = 0; j < 3; j++) total += ca[i][j];
    printf("Boutique %d : %d F\\n", i + 1, total);
}

/* 2. Total par mois (par colonne) */
for (j = 0; j < 3; j++) {
    total = 0;
    for (i = 0; i < 4; i++) total += ca[i][j];
    printf("Mois %d : %d F\\n", j + 1, total);
}

/* 3. Maximum de toute la matrice */
max = ca[0][0]; bmax = 0; mmax = 0;
for (i = 0; i < 4; i++) {
    for (j = 0; j < 3; j++) {
        if (ca[i][j] > max) {
            max = ca[i][j]; bmax = i; mmax = j;
        }
    }
}
printf("Record : boutique %d, mois %d (%d F)\\n", bmax + 1, mmax + 1, max);`,
      explication: 'Pour le maximum d\'une matrice, on mémorise deux positions : la ligne (boutique) et la colonne (mois).',
    },
  ],
  exercice: {
    id: 'c-moyennes-etudiants',
    titre: 'La moyenne de chaque étudiant',
    consigne:
      'La matrice notes contient 3 étudiants (lignes) et 2 notes chacun (colonnes), saisies au clavier. Affiche la moyenne de chaque étudiant : « Etudiant 1 : 13.00 »… Le test tape « 14 12 », « 9 11 » puis « 16 18 ».',
    langage: 'c',
    entree: '14 12\n9 11\n16 18',
    codeDepart: `#include <stdio.h>

int main() {
    float notes[3][2], somme;
    int i, j;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 2; j++)
            scanf("%f", &notes[i][j]);

    // Pour chaque étudiant : calcule la somme de ses notes, puis affiche la moyenne

    return 0;
}`,
    sortieAttendue: ['Etudiant 1 : 13.00', 'Etudiant 2 : 10.00', 'Etudiant 3 : 17.00'],
    indice: 'for (i = 0; i < 3; i++) { somme = 0; for (j = 0; j < 2; j++) somme += notes[i][j]; printf("Etudiant %d : %.2f\\n", i + 1, somme / 2); }',
    solution: `#include <stdio.h>

int main() {
    float notes[3][2], somme;
    int i, j;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 2; j++)
            scanf("%f", &notes[i][j]);

    for (i = 0; i < 3; i++) {
        somme = 0;
        for (j = 0; j < 2; j++) somme += notes[i][j];
        printf("Etudiant %d : %.2f\\n", i + 1, somme / 2);
    }
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 4
const lecon4: Lecon = {
  slug: 'les-chaines-de-caracteres',
  titre: 'Les chaînes de caractères',
  duree: '35 min',
  objectifs: [
    'Comprendre qu\'une chaîne est un tableau de char terminé par \\0',
    'Lire une chaîne avec scanf, gets et fgets',
    'Utiliser string.h : strlen, strcpy, strcat, strcmp',
    'Parcourir une chaîne caractère par caractère',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les chaînes en C', sousTitre: 'Le résumé en 2 minutes', narration: 'Les chaînes de caractères, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une chaîne = un tableau de char',
        points: ['char nom[20] = "Awa";', 'Cases : A  w  a  \\0', '\\0 marque la fin', 'Prévoir 1 case de plus'],
        narration: "En C, une chaîne est un tableau de caractères. Le mot Awa occupe quatre cases : les trois lettres, puis un caractère spécial, antislash zéro, qui marque la fin de la chaîne. Il faut donc toujours prévoir une case de plus.",
      },
      {
        type: 'comparaison',
        titre: 'Les fonctions de string.h',
        colonnes: [
          { nom: 'strlen(s)', texte: 'longueur' },
          { nom: 'strcpy(d, s)', texte: 'copie s dans d' },
          { nom: 'strcat(d, s)', texte: 'ajoute s à la fin de d' },
          { nom: 'strcmp(a, b)', texte: '0 si identiques' },
        ],
        narration: "La bibliothèque string point h fournit strlen pour la longueur, strcpy pour copier, strcat pour coller à la suite, et strcmp pour comparer : elle renvoie zéro si les deux chaînes sont identiques.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Une chaîne est un tableau' },
    {
      type: 'texte',
      contenu:
        "Le C n'a pas de vrai type « chaîne » comme le `string` du Pascal. Une chaîne est un **tableau de char** dont la fin est marquée par le caractère spécial **'\\0'** (code ASCII 0). Une chaîne s'écrit entre **guillemets** (\"Awa\"), un caractère seul entre **apostrophes** ('A').",
    },
    {
      type: 'tableau',
      titre: 'char ville[10] = "Abidjan";',
      entetes: ['Indice', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
      lignes: [['Contenu', 'A', 'b', 'i', 'd', 'j', 'a', 'n', '\\0', '?', '?']],
      legende: '7 lettres + le \\0 = 8 cases utilisées sur 10. Règle : pour un mot de N lettres au maximum, il faut un tableau de **N + 1** cases.',
    },
    {
      type: 'tableau',
      entetes: ['Opération', 'Pascal', 'C'],
      lignes: [
        ['Déclarer', 'nom : string[30];', 'char nom[31];'],
        ['Affecter', "nom := 'Awa';", 'strcpy(nom, "Awa");'],
        ['Lire', 'readln(nom);', 'scanf("%s", nom); ou gets(nom);'],
        ['Afficher', 'writeln(nom);', 'printf("%s", nom);'],
        ['Longueur', 'length(nom)', 'strlen(nom)'],
        ['Concaténer', 'nom + prenom', 'strcat(nom, prenom);'],
        ['Comparer', "if nom = 'Awa' then", 'if (strcmp(nom, "Awa") == 0)'],
      ],
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Trois erreurs interdites avec les chaînes',
      elements: [
        '`nom = "Awa";` est **interdit** après la déclaration : on ne peut pas affecter un tableau. On écrit `strcpy(nom, "Awa");`.',
        '`if (nom == "Awa")` compare des **adresses**, pas des textes : c\'est toujours faux. On écrit `strcmp(nom, "Awa") == 0`.',
        '`scanf("%s", &nom);` : pas de & devant une chaîne, car le nom d\'un tableau est **déjà une adresse**.',
      ],
    },

    { type: 'titre', contenu: '2. Lire une chaîne au clavier' },
    {
      type: 'tableau',
      entetes: ['Instruction', 'Lit…', 'Remarque'],
      lignes: [
        ['scanf("%s", nom);', 'un seul mot (s\'arrête au premier espace)', '« Awa Kone » → seulement « Awa »'],
        ['gets(nom);', 'toute la ligne, espaces compris', 'Simple, mais dangereux : ne vérifie pas la taille (refusé par les compilateurs récents)'],
        ['fgets(nom, 30, stdin);', 'toute la ligne, au plus 29 caractères', 'Sûr ; garde le \\n final dans la chaîne'],
      ],
    },
    {
      type: 'c',
      titre: 'scanf ou gets ?',
      code: `#include <stdio.h>

int main() {
    char ville[30], nom_complet[50];

    printf("Ville : ");
    scanf("%s", ville);
    getchar();                 /* retire le retour à la ligne laissé par scanf */
    printf("Nom complet : ");
    gets(nom_complet);

    printf("\\n%s habite a %s\\n", nom_complet, ville);
    return 0;
}`,
      entree: 'Bouake\nKouame Yao Serge',
      legende: 'Remplace gets(nom_complet) par scanf("%s", nom_complet) : seul « Kouame » est lu. getchar() retire le retour à la ligne laissé par scanf, sinon gets lirait une ligne vide.',
    },

    { type: 'titre', contenu: '3. Les fonctions de string.h' },
    {
      type: 'c',
      titre: 'strlen, strcpy, strcat, strcmp',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    char nom[20] = "KONE", prenom[20] = "Awa";
    char complet[45];

    strcpy(complet, prenom);       /* complet = "Awa"      */
    strcat(complet, " ");          /* complet = "Awa "     */
    strcat(complet, nom);          /* complet = "Awa KONE" */

    printf("%s (%d caracteres)\\n", complet, (int) strlen(complet));

    if (strcmp(prenom, "Awa") == 0) printf("Bonjour Awa !\\n");
    if (strcmp("Bamba", "Kone") < 0) printf("Bamba vient avant Kone\\n");
    return 0;
}`,
      legende: "strcmp renvoie 0 si les chaînes sont égales, un nombre négatif si la première vient avant dans l'ordre alphabétique, positif sinon. Pratique pour trier des noms.",
    },

    { type: 'titre', contenu: '4. Parcourir une chaîne' },
    {
      type: 'texte',
      contenu:
        "Comme pour un tableau, on parcourt une chaîne case par case. Mais on ne connaît pas toujours sa longueur : on s'arrête quand on rencontre **'\\0'**. La bibliothèque **ctype.h** aide à traiter chaque caractère : `toupper` (en majuscule), `tolower` (en minuscule), `isdigit` (est-ce un chiffre ?).",
    },
    {
      type: 'c',
      titre: 'Mettre en majuscules et compter les voyelles',
      code: `#include <stdio.h>
#include <ctype.h>

int main() {
    char mot[30];
    int i, voyelles = 0;
    char c;

    scanf("%s", mot);
    for (i = 0; mot[i] != '\\0'; i++) {
        c = tolower(mot[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' || c == 'y') {
            voyelles++;
        }
        mot[i] = toupper(mot[i]);
    }
    printf("%s : %d voyelles\\n", mot, voyelles);
    return 0;
}`,
      entree: 'Yamoussoukro',
      legende: 'La boucle s\'arrête sur le \\0, quelle que soit la longueur du mot. Essaie avec ton prénom.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Une chaîne est un tableau de `char` terminé par `\'\\0\'` : prévoir **une case de plus**.',
        '`scanf("%s", nom)` lit un mot (sans &) ; `gets` / `fgets` lisent une ligne entière.',
        'Jamais `=` ni `==` sur des chaînes : `strcpy` pour affecter, `strcmp(...) == 0` pour comparer.',
        '`strlen` donne la longueur, `strcat` ajoute à la fin.',
        'Parcours : `for (i = 0; s[i] != \'\\0\'; i++)`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Combien de cases faut-il au minimum pour stocker "Daloa" ?',
      options: ['5', '6', '7'],
      bonneReponse: 1,
      explication: '5 lettres + le caractère de fin \\0 = 6 cases.',
    },
    {
      type: 'quiz',
      question: 'Comment tester si la chaîne rep contient "oui" ?',
      options: ['if (rep == "oui")', 'if (strcmp(rep, "oui") == 0)', 'if (strcmp(rep, "oui"))'],
      bonneReponse: 1,
      explication: 'strcmp renvoie 0 quand les chaînes sont identiques. La 3e option est un piège : elle est vraie quand les chaînes sont DIFFÉRENTES.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : corrige les erreurs',
      enonce: 'Ce programme contient 3 erreurs. Trouve-les.\n\nchar nom[5];\nscanf("%s", &nom);   // l\'utilisateur tape "Diallo"\nif (nom == "Diallo") printf("Bienvenue");',
      langage: 'texte',
      solution: `1. char nom[5] : "Diallo" a 6 lettres, il faut au moins 7 cases → char nom[30];
2. scanf("%s", &nom) : pas de & devant une chaîne → scanf("%s", nom);
3. nom == "Diallo" compare des adresses → strcmp(nom, "Diallo") == 0
   (et il faut #include <string.h>).`,
      explication: 'Ces 3 erreurs sont les plus fréquentes avec les chaînes, en TP comme à l\'examen.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Générer un identifiant de connexion',
      enonce:
        "Le service informatique d'une banque crée les identifiants des employés ainsi : la première lettre du prénom, suivie du nom, le tout en minuscules, puis l'année d'embauche. Exemple : Awa KONE, embauchée en 2024 → akone2024.",
      questions: [
        'Quelle taille donner au tableau identifiant si le nom fait au plus 30 lettres ? Justifie.',
        'Écris le programme C qui lit le prénom, le nom et l\'année, puis affiche l\'identifiant.',
        'Le mot de passe doit contenir au moins 8 caractères dont au moins un chiffre. Écris les instructions qui le vérifient.',
      ],
      langage: 'texte',
      solution: `1. 1 (initiale) + 30 (nom) + 4 (année) + 1 (\\0) = 36 cases au minimum.

2. #include <stdio.h>
   #include <ctype.h>

   int main() {
       char prenom[31], nom[31], identifiant[40];
       int annee, i, k = 0;

       printf("Prenom, nom, annee : ");
       scanf("%s %s %d", prenom, nom, &annee);

       identifiant[k++] = tolower(prenom[0]);
       for (i = 0; nom[i] != '\\0'; i++) {
           identifiant[k++] = tolower(nom[i]);
       }
       identifiant[k] = '\\0';          /* ne pas oublier la fin ! */

       printf("Identifiant : %s%d\\n", identifiant, annee);
       return 0;
   }

3. int i, chiffre = 0;
   for (i = 0; mdp[i] != '\\0'; i++) {
       if (isdigit(mdp[i])) chiffre = 1;
   }
   if (strlen(mdp) >= 8 && chiffre) printf("Mot de passe valide\\n");
   else printf("Mot de passe trop faible\\n");`,
      explication: "Quand on construit une chaîne caractère par caractère, il faut écrire soi-même le '\\0' final : sans lui, printf affiche des caractères parasites.",
    },
  ],
  exercice: {
    id: 'c-mot-majuscules',
    titre: 'Longueur et majuscules',
    consigne:
      'Lis un mot avec scanf. Affiche « Longueur : » (nombre de lettres) puis « Majuscules : » suivi du mot en majuscules. Le test tape « abidjan » : on attend « Longueur : 7 » et « Majuscules : ABIDJAN ».',
    langage: 'c',
    entree: 'abidjan',
    codeDepart: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char mot[30];
    int i;
    scanf("%s", mot);
    // Affiche la longueur, puis transforme chaque lettre en majuscule

    printf("Majuscules : %s\\n", mot);
    return 0;
}`,
    sortieAttendue: ['Longueur : 7', 'Majuscules : ABIDJAN'],
    indice: 'printf("Longueur : %d\\n", (int) strlen(mot)); puis for (i = 0; mot[i] != \'\\0\'; i++) mot[i] = toupper(mot[i]);',
    solution: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char mot[30];
    int i;
    scanf("%s", mot);
    printf("Longueur : %d\\n", (int) strlen(mot));
    for (i = 0; mot[i] != '\\0'; i++) {
        mot[i] = toupper(mot[i]);
    }
    printf("Majuscules : %s\\n", mot);
    return 0;
}`,
  },
}

export const leconsTableauxChainesC: Lecon[] = [lecon1, lecon2, lecon3, lecon4]
