import type { Lecon } from '../types'

/*
 * Langages Pascal et C — Chapitre 9 : Allocation dynamique (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'malloc-et-free',
  titre: 'Réserver et libérer la mémoire : malloc et free',
  duree: '35 min',
  objectifs: [
    'Comprendre la différence entre allocation statique et dynamique',
    'Réserver de la mémoire avec malloc et sizeof, puis la libérer avec free',
    'Créer un tableau dont la taille est connue seulement à l\'exécution',
    'Utiliser calloc et realloc, et connaître new / dispose en Pascal',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'L\'allocation dynamique', sousTitre: 'Le résumé en 2 minutes', narration: 'Réserver et libérer la mémoire avec malloc et free, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Statique ou dynamique ?',
        colonnes: [
          { nom: 'Statique', texte: 'float notes[40]; : taille fixée en écrivant le programme' },
          { nom: 'Dynamique', texte: 'notes = malloc(n * sizeof(float)); : taille choisie pendant l\'exécution' },
        ],
        narration: "Un tableau statique a une taille fixée quand on écrit le programme : quarante cases, ni plus ni moins. Avec l'allocation dynamique, on demande pendant l'exécution exactement la place nécessaire.",
      },
      {
        type: 'points',
        titre: 'La règle d\'or',
        points: ['malloc réserve, et renvoie NULL en cas d\'échec', 'On teste toujours le résultat', 'Chaque malloc a son free'],
        narration: "La règle d'or : malloc réserve de la mémoire et renvoie NULL si elle échoue, donc on teste toujours le résultat. Et chaque malloc doit avoir son free, pour rendre la mémoire quand on n'en a plus besoin.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Les limites des tableaux statiques' },
    {
      type: 'texte',
      contenu:
        "Jusqu'ici, la taille d'un tableau était fixée **à l'écriture du programme** : `float notes[40];`. Si la classe a 25 étudiants, 15 cases sont gaspillées ; si elle en a 45, le programme ne peut pas les enregistrer. C'est l'**allocation statique**. L'**allocation dynamique** permet de réserver la mémoire **pendant l'exécution**, exactement de la taille voulue, puis de la **rendre** quand on n'en a plus besoin.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Pour une cérémonie, réserver d'avance 40 chaises (statique), c'est risquer d'en avoir trop ou pas assez. Louer les chaises **après avoir compté les invités** (dynamique), puis les **rendre** au loueur à la fin (free), c'est payer exactement ce qu'il faut. Celui qui oublie de rendre les chaises bloque le stock du loueur : c'est la **fuite de mémoire**.",
    },
    {
      type: 'tableau',
      entetes: ['', 'Allocation statique', 'Allocation dynamique'],
      lignes: [
        ['Taille fixée', 'à l\'écriture du programme', 'pendant l\'exécution'],
        ['Écriture', 'float t[40];', 't = malloc(n * sizeof(float));'],
        ['Libération', 'automatique', 'manuelle, avec free(t);'],
        ['Zone mémoire', 'la pile (variables locales)', 'le tas (heap)'],
      ],
    },

    { type: 'titre', contenu: '2. malloc et free' },
    {
      type: 'texte',
      contenu:
        "**malloc** (memory allocation, dans **stdlib.h**) réserve un nombre d'**octets** et renvoie l'**adresse** de la zone réservée, ou **NULL** si la mémoire manque. On calcule le nombre d'octets avec **sizeof** : pour n réels, `n * sizeof(float)`. On range l'adresse dans un pointeur du bon type. **free** rend la zone au système quand on n'en a plus besoin.",
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'Le modèle à retenir',
      code: `#include <stdlib.h>

float *notes;
notes = (float *) malloc(n * sizeof(float));   /* réserve n réels */
if (notes == NULL) {
    printf("Memoire insuffisante\\n");
    return 1;
}
/* … notes s'utilise comme un tableau : notes[i] … */
free(notes);                                   /* on rend la mémoire */
notes = NULL;                                  /* bonne habitude */`,
      legende: "Le (float *) devant malloc (le « cast ») est facultatif en C, mais souvent demandé à l'examen. Après free, mettre le pointeur à NULL évite de réutiliser par erreur une zone rendue.",
    },
    {
      type: 'c',
      titre: 'Un tableau exactement de la bonne taille',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, i, imax = 0;
    float *notes, somme = 0;

    printf("Nombre d'etudiants : ");
    scanf("%d", &n);

    notes = (float *) malloc(n * sizeof(float));
    if (notes == NULL) {
        printf("Memoire insuffisante\\n");
        return 1;
    }
    for (i = 0; i < n; i++) {
        scanf("%f", &notes[i]);
        somme += notes[i];
        if (notes[i] > notes[imax]) imax = i;
    }
    printf("\\nMoyenne : %.2f\\n", somme / n);
    printf("Meilleure note : %.2f (etudiant %d)\\n", notes[imax], imax + 1);

    free(notes);
    return 0;
}`,
      entree: '5\n12 8.5 15 11 16.5',
      legende: 'Change le premier nombre (et ajoute des notes) : le tableau s\'adapte. Avec un tableau statique, il aurait fallu prévoir une taille maximale.',
    },

    { type: 'titre', contenu: '3. calloc et realloc' },
    {
      type: 'tableau',
      entetes: ['Fonction', 'Rôle', 'Exemple'],
      lignes: [
        ['malloc(taille)', 'réserve, contenu au hasard', 'malloc(n * sizeof(int))'],
        ['calloc(n, taille)', 'réserve ET met toutes les cases à 0', 'calloc(n, sizeof(int))'],
        ['realloc(p, nouvelleTaille)', 'agrandit (ou réduit) une zone, en gardant son contenu', 'realloc(t, 2 * n * sizeof(int))'],
        ['free(p)', 'rend la zone', 'free(t);'],
      ],
    },
    {
      type: 'c',
      titre: 'Un panier qui grandit avec realloc',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int capacite = 2, nb = 0, prix, i, total = 0;
    int *panier = (int *) malloc(capacite * sizeof(int));

    while (scanf("%d", &prix) == 1 && prix > 0) {      /* 0 = fin du panier */
        if (nb == capacite) {
            capacite = capacite * 2;
            panier = (int *) realloc(panier, capacite * sizeof(int));
            printf("Panier agrandi a %d places\\n", capacite);
        }
        panier[nb] = prix;
        nb++;
    }
    for (i = 0; i < nb; i++) total += panier[i];
    printf("%d articles, total : %d F\\n", nb, total);
    free(panier);
    return 0;
}`,
      entree: '4500 1500 750 3000 200 0',
      legende: "On ne connaît pas à l'avance le nombre d'articles : le panier double de taille quand il est plein. C'est le principe des listes des langages modernes.",
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Les trois erreurs graves',
      elements: [
        '**Oublier free** : la mémoire n\'est jamais rendue (fuite de mémoire). Un serveur qui tourne des jours finit par manquer de mémoire.',
        '**Utiliser une zone après free** : elle ne t\'appartient plus, le résultat est imprévisible.',
        '**Libérer deux fois** la même zone : plantage. D\'où l\'habitude de mettre le pointeur à NULL après free.',
      ],
    },
    {
      type: 'tableau',
      titre: 'L\'allocation dynamique en Pascal',
      entetes: ['Opération', 'Pascal', 'C'],
      lignes: [
        ['Type pointeur', 'type PEntier = ^integer;', 'int *'],
        ['Réserver une variable', 'new(p);', 'p = malloc(sizeof(int));'],
        ['Utiliser', 'p^ := 5;', '*p = 5;'],
        ['Libérer', 'dispose(p);', 'free(p);'],
        ['Pointeur vide', 'nil', 'NULL'],
      ],
      legende: 'En Pascal, new connaît tout seul la taille à réserver grâce au type du pointeur : pas besoin de sizeof.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`#include <stdlib.h>` ; `t = (float *) malloc(n * sizeof(float));`',
        'Toujours tester `if (t == NULL)` après malloc.',
        'La zone s\'utilise comme un tableau : `t[i]`.',
        'Chaque malloc a son `free(t);` — puis `t = NULL;`.',
        '`calloc` met à zéro, `realloc` agrandit. Pascal : `new(p)` / `dispose(p)`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Combien d\'octets réserve malloc(10 * sizeof(int)) si un int occupe 4 octets ?',
      options: ['10', '14', '40'],
      bonneReponse: 2,
      explication: '10 × 4 = 40 octets : la place de 10 entiers.',
    },
    {
      type: 'quiz',
      question: 'Que se passe-t-il si on oublie free dans une fonction appelée des milliers de fois ?',
      options: ['Rien, la mémoire est rendue automatiquement', 'Une fuite de mémoire : le programme consomme de plus en plus de mémoire', 'Une erreur de compilation'],
      bonneReponse: 1,
      explication: 'La mémoire allouée par malloc n\'est rendue qu\'avec free (ou à la fin du programme). Sans free, elle s\'accumule.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les relevés d\'une station météo',
      enonce:
        "Une station météo de Korhogo enregistre un nombre variable de relevés de température par jour (il dépend des pannes de courant). Le nombre de relevés n'est connu qu'au moment de la saisie.",
      questions: [
        'Pourquoi un tableau dynamique est-il adapté ici ?',
        'Écris la fonction float *saisirReleves(int n) qui réserve un tableau de n réels, le remplit au clavier et renvoie son adresse (ou NULL en cas d\'échec).',
        'Écris la procédure stats(float t[], int n, float *min, float *max, float *moy).',
        'Écris le main qui utilise ces deux sous-programmes puis libère la mémoire.',
      ],
      langage: 'texte',
      solution: `1. Le nombre de relevés change chaque jour : un tableau statique devrait
   prévoir le maximum (gaspillage), un tableau dynamique réserve exactement
   n cases une fois n connu.

2. float *saisirReleves(int n) {
       int i;
       float *t = (float *) malloc(n * sizeof(float));
       if (t == NULL) return NULL;
       for (i = 0; i < n; i++) {
           printf("Releve %d : ", i + 1);
           scanf("%f", &t[i]);
       }
       return t;          /* zone du tas : elle existe encore après return */
   }

3. void stats(float t[], int n, float *min, float *max, float *moy) {
       int i;
       float s = 0;
       *min = t[0];
       *max = t[0];
       for (i = 0; i < n; i++) {
           s += t[i];
           if (t[i] < *min) *min = t[i];
           if (t[i] > *max) *max = t[i];
       }
       *moy = s / n;
   }

4. int main() {
       int n;
       float *releves, mn, mx, moy;
       printf("Nombre de releves : ");
       scanf("%d", &n);
       releves = saisirReleves(n);
       if (releves == NULL) {
           printf("Memoire insuffisante\\n");
           return 1;
       }
       stats(releves, n, &mn, &mx, &moy);
       printf("Min %.1f / Max %.1f / Moyenne %.1f\\n", mn, mx, moy);
       free(releves);
       return 0;
   }`,
      explication: "Remarque la question 2 : contrairement à une variable locale, une zone obtenue par malloc continue d'exister après la fin de la fonction. On peut donc renvoyer son adresse, et c'est main qui la libère.",
    },
  ],
  exercice: {
    id: 'c-tableau-dynamique',
    titre: 'Un tableau de prix dynamique',
    consigne:
      'Lis n, réserve avec malloc un tableau de n entiers, remplis-le, puis affiche « Total : … F » et « Plus cher : … F ». N\'oublie pas free. Le test tape « 4 » puis « 4500 1500 7500 750 » : on attend « Total : 14250 F » et « Plus cher : 7500 F ».',
    langage: 'c',
    entree: '4\n4500 1500 7500 750',
    codeDepart: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, i, total = 0, max;
    int *prix = NULL;
    scanf("%d", &n);

    // Réserve n entiers avec malloc (et teste NULL)

    for (i = 0; i < n; i++) scanf("%d", &prix[i]);
    max = prix[0];
    for (i = 0; i < n; i++) {
        total += prix[i];
        if (prix[i] > max) max = prix[i];
    }
    printf("Total : %d F\\n", total);
    printf("Plus cher : %d F\\n", max);
    // Libère la mémoire

    return 0;
}`,
    sortieAttendue: ['Total : 14250 F', 'Plus cher : 7500 F'],
    indice: 'prix = (int *) malloc(n * sizeof(int)); if (prix == NULL) return 1; … et à la fin free(prix);',
    solution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, i, total = 0, max;
    int *prix = NULL;
    scanf("%d", &n);

    prix = (int *) malloc(n * sizeof(int));
    if (prix == NULL) return 1;

    for (i = 0; i < n; i++) scanf("%d", &prix[i]);
    max = prix[0];
    for (i = 0; i < n; i++) {
        total += prix[i];
        if (prix[i] > max) max = prix[i];
    }
    printf("Total : %d F\\n", total);
    printf("Plus cher : %d F\\n", max);
    free(prix);

    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'les-listes-chainees',
  titre: 'Les listes chaînées',
  duree: '45 min',
  objectifs: [
    'Comprendre le principe d\'une liste chaînée (maillons reliés par des pointeurs)',
    'Définir un maillon et ajouter un élément en tête ou en fin de liste',
    'Parcourir une liste pour afficher, compter, rechercher',
    'Supprimer un élément et libérer toute la liste',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les listes chaînées', sousTitre: 'Le résumé en 2 minutes', narration: 'Les listes chaînées, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une chaîne de maillons',
        points: ['Chaque maillon = une valeur + l\'adresse du suivant', 'Le dernier pointe sur NULL', 'On garde seulement l\'adresse du premier : la tête'],
        narration: "Une liste chaînée est une suite de maillons. Chaque maillon contient une valeur et l'adresse du maillon suivant. Le dernier pointe sur NULL, et on garde seulement l'adresse du premier, qu'on appelle la tête.",
      },
      {
        type: 'code',
        titre: 'Parcourir la liste',
        lignes: ['p = tete;', 'while (p != NULL) {', '    printf("%d ", p->valeur);', '    p = p->suivant;', '}'],
        etapes: [
          { ligne: 0, variables: { p: 'maillon 1' } },
          { ligne: 2, variables: { p: 'maillon 1' }, sortie: '10' },
          { ligne: 3, variables: { p: 'maillon 2' }, note: 'On suit le lien vers le suivant' },
          { ligne: 3, variables: { p: 'NULL' }, note: 'Fin de la liste : on sort' },
        ],
        narration: "Pour parcourir la liste, on part de la tête, et on suit les liens de maillon en maillon jusqu'à arriver à NULL.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Le principe' },
    {
      type: 'texte',
      contenu:
        "Dans un tableau, les cases sont **côte à côte** en mémoire : insérer un élément au milieu oblige à décaler toutes les cases suivantes, et la taille est limitée. Une **liste chaînée** est faite de **maillons** (ou nœuds) créés un par un avec malloc, **n'importe où** en mémoire. Chaque maillon contient une **valeur** et l'**adresse du maillon suivant**. Le dernier maillon pointe sur **NULL**. On ne garde que l'adresse du premier : la **tête** de liste.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Une **chasse au trésor** : chaque indice (maillon) donne une information et indique où trouver l'indice suivant. On n'a besoin de connaître que l'emplacement du premier indice (la tête). Pour ajouter une étape, il suffit de modifier une seule indication, sans déplacer les autres indices.",
    },
    {
      type: 'tableau',
      titre: 'Tableau ou liste chaînée ?',
      entetes: ['', 'Tableau', 'Liste chaînée'],
      lignes: [
        ['Taille', 'fixe (ou realloc)', 'grandit et rétrécit librement'],
        ['Accès à l\'élément n° i', 'direct : t[i]', 'il faut parcourir depuis la tête'],
        ['Insérer / supprimer au milieu', 'décaler les éléments', 'modifier deux pointeurs'],
        ['Mémoire', 'un bloc d\'un seul tenant', 'des maillons dispersés + un pointeur par maillon'],
      ],
    },

    { type: 'titre', contenu: '2. Définir un maillon' },
    {
      type: 'code',
      langage: 'c',
      titre: 'La structure auto-référencée',
      code: `typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;   /* adresse du maillon suivant (ou NULL) */
} Maillon;

Maillon *tete = NULL;          /* liste vide au départ */`,
      legende: "La structure contient un pointeur vers une structure du **même type** : on doit donc lui donner un nom (struct Maillon) pour pouvoir y faire référence à l'intérieur.",
    },
    {
      type: 'tableau',
      titre: 'La même chose en Pascal',
      entetes: ['Pascal', 'C'],
      lignes: [
        ['type PMaillon = ^Maillon;', 'typedef struct Maillon {'],
        ['     Maillon = record', '    int valeur;'],
        ['         valeur : integer;', '    struct Maillon *suivant;'],
        ['         suivant : PMaillon;', '} Maillon;'],
        ['     end;', ''],
        ['new(p); p^.valeur := 10;', 'p = malloc(sizeof(Maillon)); p->valeur = 10;'],
      ],
    },

    { type: 'titre', contenu: '3. Ajouter en tête et parcourir' },
    {
      type: 'texte',
      contenu:
        "**Ajouter en tête** est l'opération la plus simple : on crée le maillon, on le fait pointer sur l'ancienne tête, et il **devient** la nouvelle tête. La fonction renvoie la nouvelle tête. Pour **parcourir**, on part de la tête avec un pointeur p et on avance avec `p = p->suivant` jusqu'à NULL.",
    },
    {
      type: 'c',
      titre: 'Construire et afficher une liste',
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

Maillon *ajouterTete(Maillon *tete, int v) {
    Maillon *nouveau = (Maillon *) malloc(sizeof(Maillon));
    if (nouveau == NULL) return tete;
    nouveau->valeur = v;
    nouveau->suivant = tete;      /* il pointe sur l'ancienne tête */
    return nouveau;               /* et devient la nouvelle tête */
}

void afficher(Maillon *tete) {
    Maillon *p = tete;
    while (p != NULL) {
        printf("%d -> ", p->valeur);
        p = p->suivant;
    }
    printf("NULL\\n");
}

int longueur(Maillon *tete) {
    int n = 0;
    Maillon *p;
    for (p = tete; p != NULL; p = p->suivant) n++;
    return n;
}

int main() {
    Maillon *liste = NULL;
    liste = ajouterTete(liste, 30);
    liste = ajouterTete(liste, 20);
    liste = ajouterTete(liste, 10);
    afficher(liste);
    printf("Longueur : %d\\n", longueur(liste));
    return 0;
}`,
      legende: "On ajoute 30, puis 20, puis 10 en tête : la liste se lit 10 -> 20 -> 30. Ajouter en tête inverse l'ordre de saisie.",
    },

    { type: 'titre', contenu: '4. Ajouter en fin, rechercher, supprimer' },
    {
      type: 'texte',
      contenu:
        "Pour **ajouter en fin**, on parcourt la liste jusqu'au **dernier** maillon (celui dont `suivant` vaut NULL) et on le relie au nouveau. Pour **supprimer** un maillon, on garde un pointeur sur le maillon **précédent** pendant le parcours : on le relie directement au maillon d'après, puis on libère le maillon supprimé avec **free**.",
    },
    {
      type: 'c',
      titre: 'La file d\'attente d\'un guichet',
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Client {
    int ticket;
    struct Client *suivant;
} Client;

Client *ajouterFin(Client *tete, int t) {
    Client *nouveau = (Client *) malloc(sizeof(Client)), *p;
    nouveau->ticket = t;
    nouveau->suivant = NULL;              /* ce sera le dernier */
    if (tete == NULL) return nouveau;     /* liste vide */
    p = tete;
    while (p->suivant != NULL) p = p->suivant;   /* on va au dernier */
    p->suivant = nouveau;
    return tete;
}

Client *supprimer(Client *tete, int t) {
    Client *p = tete, *prec = NULL;
    while (p != NULL && p->ticket != t) {
        prec = p;
        p = p->suivant;
    }
    if (p == NULL) return tete;               /* pas trouvé */
    if (prec == NULL) tete = p->suivant;      /* c'était la tête */
    else prec->suivant = p->suivant;          /* on « saute » p */
    free(p);
    return tete;
}

void afficher(Client *tete) {
    Client *p;
    for (p = tete; p != NULL; p = p->suivant) printf("[%d] ", p->ticket);
    printf("\\n");
}

int main() {
    Client *file = NULL;
    int i;
    for (i = 101; i <= 105; i++) file = ajouterFin(file, i);
    afficher(file);
    file = supprimer(file, 103);       /* le client 103 est parti */
    file = supprimer(file, 101);       /* le client 101 a été servi */
    afficher(file);
    return 0;
}`,
      legende: 'Fais un schéma sur papier avec des boîtes et des flèches : c\'est la meilleure façon de comprendre (et de réussir) les listes chaînées.',
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'Libérer toute la liste',
      code: `void liberer(Maillon *tete) {
    Maillon *p;
    while (tete != NULL) {
        p = tete;               /* on garde le maillon à libérer */
        tete = tete->suivant;   /* on avance AVANT de libérer */
        free(p);
    }
}`,
      legende: "On avance avant de libérer : après free(p), on n'a plus le droit de lire p->suivant.",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Maillon : `typedef struct Maillon { int valeur; struct Maillon *suivant; } Maillon;`',
        'Liste vide : `tete = NULL`. Le dernier maillon pointe sur NULL.',
        'Parcours : `for (p = tete; p != NULL; p = p->suivant)`.',
        'Ajout en tête : `nouveau->suivant = tete; tete = nouveau;`',
        'Suppression : garder le précédent, `prec->suivant = p->suivant; free(p);`',
        'Pascal : `^Maillon`, `new(p)`, `p^.suivant`, `dispose(p)`, `nil`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Comment sait-on qu\'on est arrivé au dernier maillon d\'une liste ?',
      options: ['Son champ valeur vaut 0', 'Son champ suivant vaut NULL', 'On compte les maillons'],
      bonneReponse: 1,
      explication: 'Le dernier maillon ne pointe sur rien : suivant == NULL.',
    },
    {
      type: 'quiz',
      question: 'On ajoute 1, puis 2, puis 3 EN TÊTE d\'une liste vide. Dans quel ordre s\'affiche-t-elle ?',
      options: ['1 2 3', '3 2 1', '2 1 3'],
      bonneReponse: 1,
      explication: 'Chaque nouvel élément se place devant les autres : le dernier ajouté (3) est en tête.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La liste des commandes d\'un restaurant',
      enonce:
        "Un restaurant de Yopougon gère les commandes en cours dans une liste chaînée. Une commande a : un numéro de table, un plat et un montant. Les nouvelles commandes s'ajoutent en fin de liste.",
      questions: [
        'Définis le type Commande (maillon de la liste).',
        'Écris la fonction Commande *nouvelleCommande(Commande *tete, int table, char plat[], int montant).',
        'Écris la fonction int totalTable(Commande *tete, int table) qui renvoie le montant total d\'une table.',
        'Écris la fonction Commande *encaisserTable(Commande *tete, int table) qui supprime toutes les commandes d\'une table (elle a payé).',
        'Donne deux avantages de la liste chaînée par rapport à un tableau pour ce problème.',
      ],
      langage: 'texte',
      solution: `1. typedef struct Commande {
       int table;
       char plat[30];
       int montant;
       struct Commande *suivant;
   } Commande;

2. Commande *nouvelleCommande(Commande *tete, int table, char plat[], int montant) {
       Commande *n = (Commande *) malloc(sizeof(Commande)), *p;
       if (n == NULL) return tete;
       n->table = table;
       strcpy(n->plat, plat);
       n->montant = montant;
       n->suivant = NULL;
       if (tete == NULL) return n;
       for (p = tete; p->suivant != NULL; p = p->suivant) ;
       p->suivant = n;
       return tete;
   }

3. int totalTable(Commande *tete, int table) {
       int total = 0;
       Commande *p;
       for (p = tete; p != NULL; p = p->suivant) {
           if (p->table == table) total += p->montant;
       }
       return total;
   }

4. Commande *encaisserTable(Commande *tete, int table) {
       Commande *p = tete, *prec = NULL, *aSupprimer;
       while (p != NULL) {
           if (p->table == table) {
               aSupprimer = p;
               if (prec == NULL) tete = p->suivant;
               else prec->suivant = p->suivant;
               p = p->suivant;
               free(aSupprimer);
           } else {
               prec = p;
               p = p->suivant;
           }
       }
       return tete;
   }

5. - Le nombre de commandes varie sans cesse : la liste grandit et
     rétrécit exactement selon les besoins, sans taille maximale.
   - Supprimer les commandes payées ne demande pas de décaler les
     autres : on modifie seulement des pointeurs.`,
      explication: "Dans la question 4, attention à ne pas avancer prec quand on supprime : le précédent reste le même, seul p avance.",
    },
  ],
  exercice: {
    id: 'c-liste-chainee',
    titre: 'Longueur et somme d\'une liste',
    consigne:
      'La liste est construite à partir des nombres lus (ajout en tête) et affichée. Complète les fonctions longueur et somme qui parcourent la liste. Le test tape « 4 » puis « 10 20 30 40 » : on attend « Liste : 40 30 20 10 », « Longueur : 4 » et « Somme : 100 ».',
    langage: 'c',
    entree: '4\n10 20 30 40',
    codeDepart: `#include <stdio.h>
#include <stdlib.h>

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

Maillon *ajouterTete(Maillon *tete, int v) {
    Maillon *n = (Maillon *) malloc(sizeof(Maillon));
    n->valeur = v;
    n->suivant = tete;
    return n;
}

int longueur(Maillon *tete) {
    // Parcours la liste et compte les maillons
    return 0;
}

int somme(Maillon *tete) {
    // Parcours la liste et additionne les valeurs
    return 0;
}

int main() {
    Maillon *liste = NULL, *p;
    int n, i, v;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%d", &v);
        liste = ajouterTete(liste, v);
    }
    printf("Liste :");
    for (p = liste; p != NULL; p = p->suivant) printf(" %d", p->valeur);
    printf("\\n");
    printf("Longueur : %d\\n", longueur(liste));
    printf("Somme : %d\\n", somme(liste));
    return 0;
}`,
    sortieAttendue: ['Liste : 40 30 20 10', 'Longueur : 4', 'Somme : 100'],
    indice: 'Maillon *p; int n = 0; for (p = tete; p != NULL; p = p->suivant) n++; return n; (même chose avec s += p->valeur pour la somme)',
    solution: `#include <stdio.h>
#include <stdlib.h>

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

Maillon *ajouterTete(Maillon *tete, int v) {
    Maillon *n = (Maillon *) malloc(sizeof(Maillon));
    n->valeur = v;
    n->suivant = tete;
    return n;
}

int longueur(Maillon *tete) {
    Maillon *p;
    int n = 0;
    for (p = tete; p != NULL; p = p->suivant) n++;
    return n;
}

int somme(Maillon *tete) {
    Maillon *p;
    int s = 0;
    for (p = tete; p != NULL; p = p->suivant) s += p->valeur;
    return s;
}

int main() {
    Maillon *liste = NULL, *p;
    int n, i, v;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%d", &v);
        liste = ajouterTete(liste, v);
    }
    printf("Liste :");
    for (p = liste; p != NULL; p = p->suivant) printf(" %d", p->valeur);
    printf("\\n");
    printf("Longueur : %d\\n", longueur(liste));
    printf("Somme : %d\\n", somme(liste));
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'piles-et-files',
  titre: 'Les piles et les files',
  duree: '35 min',
  objectifs: [
    'Distinguer une pile (dernier entré, premier sorti) et une file (premier entré, premier sorti)',
    'Implémenter une pile avec une liste chaînée : empiler, dépiler, sommet',
    'Implémenter une file : enfiler, défiler',
    'Reconnaître les situations qui utilisent une pile ou une file',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Piles et files', sousTitre: 'Le résumé en 2 minutes', narration: 'Les piles et les files, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'LIFO ou FIFO ?',
        colonnes: [
          { nom: 'Pile (LIFO)', texte: 'Dernier entré, premier sorti : une pile d\'assiettes' },
          { nom: 'File (FIFO)', texte: 'Premier entré, premier sorti : la file d\'attente à la banque' },
        ],
        narration: "Dans une pile, comme une pile d'assiettes, c'est la dernière posée qu'on reprend en premier. Dans une file, comme la file d'attente à la banque, le premier arrivé est le premier servi.",
      },
      {
        type: 'points',
        titre: 'Où les trouve-t-on ?',
        points: ['Pile : le bouton Annuler, le retour arrière du navigateur', 'File : l\'impression de documents, les tickets d\'un guichet'],
        narration: "On utilise une pile pour le bouton annuler ou le retour arrière du navigateur, et une file pour les documents en attente d'impression ou les tickets d'un guichet.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Deux façons de ranger' },
    {
      type: 'tableau',
      entetes: ['', 'Pile (stack)', 'File (queue)'],
      lignes: [
        ['Principe', 'LIFO : Last In, First Out (dernier entré, premier sorti)', 'FIFO : First In, First Out (premier entré, premier sorti)'],
        ['Image', 'une pile d\'assiettes', 'la file d\'attente à la caisse'],
        ['Ajouter', 'empiler (push), au sommet', 'enfiler, en queue (à la fin)'],
        ['Retirer', 'dépiler (pop), au sommet', 'défiler, en tête (au début)'],
        ['Exemples', 'Annuler (Ctrl + Z), retour arrière du navigateur, appels de fonctions', 'impression, tickets d\'un guichet, messages à envoyer'],
      ],
    },

    { type: 'titre', contenu: '2. La pile avec une liste chaînée' },
    {
      type: 'texte',
      contenu:
        "Une pile se réalise très simplement avec une liste chaînée : le **sommet** de la pile est la **tête** de la liste. **Empiler**, c'est ajouter en tête ; **dépiler**, c'est retirer la tête (et la libérer). La fonction depiler doit modifier la tête de la pile : on lui passe donc **l'adresse du pointeur de tête** (un pointeur de pointeur, `Maillon **pile`).",
    },
    {
      type: 'c',
      titre: 'L\'historique d\'un navigateur',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Page {
    char adresse[40];
    struct Page *suivant;
} Page;

void empiler(Page **pile, char adresse[]) {
    Page *n = (Page *) malloc(sizeof(Page));
    strcpy(n->adresse, adresse);
    n->suivant = *pile;          /* au-dessus de l'ancien sommet */
    *pile = n;                   /* nouveau sommet */
}

int depiler(Page **pile, char adresse[]) {
    Page *sommet = *pile;
    if (sommet == NULL) return 0;     /* pile vide */
    strcpy(adresse, sommet->adresse);
    *pile = sommet->suivant;
    free(sommet);
    return 1;
}

int main() {
    Page *historique = NULL;
    char page[40];

    empiler(&historique, "accueil");
    empiler(&historique, "cours-langage-c");
    empiler(&historique, "chapitre-pointeurs");

    printf("Retour arriere :\\n");
    while (depiler(&historique, page)) {
        printf("  <- %s\\n", page);
    }
    return 0;
}`,
      legende: 'Les pages ressortent dans l\'ordre inverse de la visite : la dernière visitée est la première retrouvée. C\'est exactement le bouton « Précédent » du navigateur.',
    },

    { type: 'titre', contenu: '3. La file avec une liste chaînée' },
    {
      type: 'texte',
      contenu:
        "Pour une file, on retire en **tête** et on ajoute en **queue**. Pour ne pas parcourir toute la liste à chaque ajout, on garde **deux pointeurs** : la tête et la queue. On les regroupe dans une petite structure File.",
    },
    {
      type: 'c',
      titre: 'Les tickets d\'un guichet',
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Ticket {
    int numero;
    struct Ticket *suivant;
} Ticket;

typedef struct {
    Ticket *tete;     /* premier servi */
    Ticket *queue;    /* dernier arrivé */
} File;

void enfiler(File *f, int numero) {
    Ticket *n = (Ticket *) malloc(sizeof(Ticket));
    n->numero = numero;
    n->suivant = NULL;
    if (f->queue == NULL) f->tete = n;     /* file vide */
    else f->queue->suivant = n;
    f->queue = n;
}

int defiler(File *f) {
    Ticket *premier = f->tete;
    int num;
    if (premier == NULL) return -1;        /* file vide */
    num = premier->numero;
    f->tete = premier->suivant;
    if (f->tete == NULL) f->queue = NULL;
    free(premier);
    return num;
}

int main() {
    File guichet;
    int i, t;
    guichet.tete = NULL;
    guichet.queue = NULL;

    for (i = 1; i <= 3; i++) enfiler(&guichet, i);   /* 3 clients arrivent */
    printf("On sert le ticket %d\\n", defiler(&guichet));
    enfiler(&guichet, 4);                             /* un 4e arrive */
    while ((t = defiler(&guichet)) != -1) printf("On sert le ticket %d\\n", t);
    return 0;
}`,
      legende: 'Les clients sont servis dans leur ordre d\'arrivée : 1, 2, 3, puis 4, même si le 4 est arrivé pendant le service.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Pile = **LIFO** : empiler et dépiler au **sommet** (la tête de la liste).',
        'File = **FIFO** : enfiler en **queue**, défiler en **tête** ; on garde deux pointeurs.',
        'Une fonction qui modifie la tête reçoit son adresse : `Maillon **pile`, appel `empiler(&pile, …)`.',
        'Dépiler / défiler une structure vide : à prévoir (renvoyer 0, -1 ou NULL).',
      ],
    },
    {
      type: 'quiz',
      question: 'On empile A, B, C, puis on dépile deux fois. Quel élément reste dans la pile ?',
      options: ['A', 'B', 'C'],
      bonneReponse: 0,
      explication: 'On dépile C puis B (dernier entré, premier sorti) : il reste A.',
    },
    {
      type: 'quiz',
      question: 'Quelle structure convient pour gérer les documents envoyés à une imprimante partagée ?',
      options: ['Une pile', 'Une file', 'Les deux conviennent'],
      bonneReponse: 1,
      explication: 'Les documents doivent être imprimés dans l\'ordre d\'envoi : premier envoyé, premier imprimé (FIFO).',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Vérifier les parenthèses d\'une expression',
      enonce:
        "Un éditeur de code doit vérifier qu'une expression est bien parenthésée, par exemple « (a+b)*(c-(d/e)) ». On utilise une pile de caractères.",
      questions: [
        'Explique l\'algorithme à l\'aide d\'une pile.',
        'Fais la trace pour « (a*(b+c) » et pour « (a+b))(c ».',
        'Écris la fonction int bienParenthesee(char expr[]) en utilisant empiler et depiler.',
      ],
      langage: 'texte',
      solution: `1. On parcourt l'expression caractère par caractère :
   - '(' : on l'empile ;
   - ')' : si la pile est vide, il manque une '(' → erreur ;
           sinon on dépile (cette ')' ferme la dernière '(' ouverte).
   À la fin : l'expression est correcte si et seulement si la pile est vide.

2. "(a*(b+c)" : ( empilé, ( empilé, ) dépile → il reste une '('
   dans la pile à la fin → INCORRECTE (parenthèse non fermée).
   "(a+b))(c" : ( empilé, ) dépile, ) pile vide → INCORRECTE dès ce
   moment (parenthèse fermée sans avoir été ouverte).

3. int bienParenthesee(char expr[]) {
       Maillon *pile = NULL;        /* pile de char (champ valeur de type char) */
       char c;
       int i;
       for (i = 0; expr[i] != '\\0'; i++) {
           if (expr[i] == '(') {
               empiler(&pile, '(');
           } else if (expr[i] == ')') {
               if (!depiler(&pile, &c)) return 0;   /* pile vide */
           }
       }
       if (pile != NULL) {
           while (depiler(&pile, &c)) ;            /* on libère le reste */
           return 0;
       }
       return 1;
   }`,
      explication: "Cet algorithme est utilisé par tous les éditeurs de code et les compilateurs. Il se généralise aux crochets et aux accolades : on empile le symbole ouvrant et on vérifie que le fermant lui correspond.",
    },
  ],
  exercice: {
    id: 'c-pile-inverse',
    titre: 'Inverser une suite avec une pile',
    consigne:
      'Le programme lit n entiers et les empile. Complète empiler et depiler (qui renvoie 0 si la pile est vide), pour que la boucle finale affiche les nombres dans l\'ordre inverse. Le test tape « 5 » puis « 1 2 3 4 5 » : on attend « Inverse : 5 4 3 2 1 ».',
    langage: 'c',
    entree: '5\n1 2 3 4 5',
    codeDepart: `#include <stdio.h>
#include <stdlib.h>

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

void empiler(Maillon **pile, int v) {
    // Crée un maillon avec malloc et place-le au sommet

}

int depiler(Maillon **pile, int *v) {
    // Si la pile est vide, renvoie 0. Sinon : range la valeur du sommet
    // dans *v, retire le sommet (free) et renvoie 1
    return 0;
}

int main() {
    Maillon *pile = NULL;
    int n, i, x;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%d", &x);
        empiler(&pile, x);
    }
    printf("Inverse :");
    while (depiler(&pile, &x)) printf(" %d", x);
    printf("\\n");
    return 0;
}`,
    sortieAttendue: ['Inverse : 5 4 3 2 1'],
    indice: 'empiler : Maillon *m = malloc(sizeof(Maillon)); m->valeur = v; m->suivant = *pile; *pile = m;  —  depiler : Maillon *s = *pile; if (s == NULL) return 0; *v = s->valeur; *pile = s->suivant; free(s); return 1;',
    solution: `#include <stdio.h>
#include <stdlib.h>

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

void empiler(Maillon **pile, int v) {
    Maillon *m = (Maillon *) malloc(sizeof(Maillon));
    if (m == NULL) return;
    m->valeur = v;
    m->suivant = *pile;
    *pile = m;
}

int depiler(Maillon **pile, int *v) {
    Maillon *s = *pile;
    if (s == NULL) return 0;
    *v = s->valeur;
    *pile = s->suivant;
    free(s);
    return 1;
}

int main() {
    Maillon *pile = NULL;
    int n, i, x;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%d", &x);
        empiler(&pile, x);
    }
    printf("Inverse :");
    while (depiler(&pile, &x)) printf(" %d", x);
    printf("\\n");
    return 0;
}`,
  },
}

export const leconsAllocationC: Lecon[] = [lecon1, lecon2, lecon3]
