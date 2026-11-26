import type { Lecon } from '../types'

/*
 * Langages Pascal et C — Chapitre 6 : Les pointeurs (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 *
 * Limites de l'interpréteur du site (les exemples exécutables les évitent) :
 * « t + i » sur un NOM de tableau et la comparaison de pointeurs (p < q)
 * sont refusés ; on passe par un pointeur p = t, puis *(p + i) ou p++.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'adresses-et-pointeurs',
  titre: 'Adresses et pointeurs',
  duree: '35 min',
  objectifs: [
    'Comprendre qu\'une variable occupe une case mémoire qui a une adresse',
    'Obtenir une adresse avec & et déclarer un pointeur avec *',
    'Lire et modifier une variable à travers un pointeur (*p)',
    'Connaître NULL et les pointeurs en Pascal (^, @)',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les pointeurs', sousTitre: 'Le résumé en 2 minutes', narration: 'Les adresses et les pointeurs, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une variable a une adresse',
        points: ['La mémoire = des cases numérotées', 'Chaque variable occupe une case', 'Son numéro = son adresse : &x', 'Un pointeur = une variable qui contient une adresse'],
        narration: "La mémoire de l'ordinateur est une longue suite de cases numérotées. Chaque variable occupe une case, et le numéro de cette case est son adresse, qu'on obtient avec l'esperluette. Un pointeur est simplement une variable qui contient une adresse.",
      },
      {
        type: 'code',
        titre: '& et *',
        lignes: ['int x = 5;', 'int *p = &x;', '*p = 12;'],
        etapes: [
          { ligne: 0, variables: { x: '5' } },
          { ligne: 1, variables: { x: '5', p: '&x' }, note: 'p contient l\'adresse de x : p pointe sur x' },
          { ligne: 2, variables: { x: '12', p: '&x' }, note: '*p = « la variable pointée » : on modifie x' },
        ],
        narration: "p reçoit l'adresse de x : on dit que p pointe sur x. Ensuite, étoile p désigne la variable pointée. Écrire étoile p égal douze modifie donc x.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. La mémoire et les adresses' },
    {
      type: 'texte',
      contenu:
        "La **mémoire vive** (RAM) est une immense suite de cases, chacune repérée par un **numéro** : son **adresse**. Quand tu déclares `int age = 20;`, le système réserve une case pour age et y range 20. Le nom `age` est pour toi ; la machine, elle, ne connaît que l'**adresse** de la case. L'opérateur **&** donne cette adresse : `&age`. Tu l'utilises déjà depuis le début avec `scanf(\"%d\", &age)`.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Une cité universitaire : chaque chambre (case mémoire) a un **numéro** (adresse) et un **occupant** (valeur). « La chambre de Yao » est le nom de la variable ; « chambre B214 » est son adresse. Un **pointeur**, c'est le papier sur lequel est écrit « B214 » : il ne contient pas Yao, mais il permet d'aller le trouver.",
    },
    {
      type: 'tableau',
      titre: 'int age = 20;  int *p = &age;',
      entetes: ['Variable', 'Adresse (exemple)', 'Contenu'],
      lignes: [
        ['age', '0x1000', '20'],
        ['p', '0x1008', '0x1000 (l\'adresse de age)'],
      ],
      legende: 'Les adresses s\'écrivent en hexadécimal (0x…) et changent à chaque exécution : leur valeur exacte n\'a pas d\'importance, seul compte « qui pointe sur qui ».',
    },

    { type: 'titre', contenu: '2. Déclarer et utiliser un pointeur' },
    {
      type: 'tableau',
      entetes: ['Écriture', 'Signification'],
      lignes: [
        ['int *p;', 'p est un pointeur sur un int (il contiendra l\'adresse d\'un int)'],
        ['p = &x;', 'p reçoit l\'adresse de x : « p pointe sur x »'],
        ['*p', 'la variable pointée par p (ici : x). On dit « contenu de p »'],
        ['*p = 12;', 'met 12 dans la variable pointée (x vaut maintenant 12)'],
        ['p = NULL;', 'p ne pointe sur rien'],
      ],
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Les deux sens de l\'étoile',
      elements: [
        'Dans une **déclaration**, `int *p;` veut dire « p est un pointeur ».',
        'Dans une **instruction**, `*p` veut dire « la variable pointée par p ».',
        'Un pointeur a un **type** : un `int *` pointe sur un int, un `float *` sur un float. On ne mélange pas.',
      ],
    },
    {
      type: 'c',
      titre: 'Modifier une variable à travers un pointeur',
      code: `#include <stdio.h>

int main() {
    int stock = 120;
    int *p;

    p = &stock;                      /* p pointe sur stock */
    printf("stock = %d, *p = %d\\n", stock, *p);

    *p = *p - 35;                    /* on vend 35 articles via p */
    printf("Apres la vente : stock = %d\\n", stock);

    *p += 50;                        /* livraison de 50 */
    printf("Apres la livraison : stock = %d\\n", stock);
    return 0;
}`,
      legende: 'On n\'a jamais écrit « stock = … » après le début, et pourtant stock change : *p et stock désignent la même case.',
    },
    {
      type: 'c',
      titre: 'Un pointeur peut changer de cible',
      code: `#include <stdio.h>

int main() {
    float prixRiz = 18500, prixHuile = 9000;
    float *p;

    p = &prixRiz;
    *p = *p * 1.05;          /* +5 % sur le riz */

    p = &prixHuile;          /* p pointe maintenant sur l'huile */
    *p = *p * 1.10;          /* +10 % sur l'huile */

    printf("Riz : %.0f F, Huile : %.0f F\\n", prixRiz, prixHuile);
    printf("Adresse de prixRiz : %p\\n", (void *) &prixRiz);
    return 0;
}`,
      legende: '%p affiche une adresse, en hexadécimal. Elle peut être différente chez toi et sur un autre ordinateur : c\'est normal.',
    },

    { type: 'titre', contenu: '3. Le pointeur NULL' },
    {
      type: 'texte',
      contenu:
        "Un pointeur déclaré sans valeur contient une adresse **au hasard** : écrire `*p = 5;` modifierait une case inconnue et ferait planter le programme. Bonne habitude : initialiser un pointeur **à NULL** (« pointe sur rien ») tant qu'il n'a pas de cible, et **tester** `if (p != NULL)` avant de l'utiliser.",
    },
    {
      type: 'c',
      titre: 'L\'erreur du pointeur sans cible',
      code: `#include <stdio.h>

int main() {
    int note = 14;
    int *p = NULL;

    if (p != NULL) {
        printf("Valeur : %d\\n", *p);
    } else {
        printf("p ne pointe sur rien pour l'instant\\n");
    }
    p = &note;
    printf("Valeur : %d\\n", *p);
    return 0;
}`,
      legende: 'Supprime la ligne p = &note; et le test if : le programme s\'arrête avec un message d\'erreur sur le pointeur.',
    },

    { type: 'titre', contenu: '4. Les pointeurs en Pascal' },
    {
      type: 'tableau',
      entetes: ['Notion', 'Pascal', 'C'],
      lignes: [
        ['Déclarer', 'p : ^integer;', 'int *p;'],
        ['Adresse de x', '@x', '&x'],
        ['Variable pointée', 'p^', '*p'],
        ['Affecter via p', 'p^ := 12;', '*p = 12;'],
        ['Rien', 'nil', 'NULL'],
      ],
      legende: 'En Pascal, le chapeau ^ se place **devant** le type à la déclaration, et **après** le pointeur pour accéder à la variable.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Toute variable a une **adresse** : `&x`.',
        'Un **pointeur** contient une adresse : `int *p = &x;`.',
        '`*p` est la variable pointée : lire ou modifier `*p`, c\'est lire ou modifier x.',
        'Initialise un pointeur à **NULL** et teste-le avant usage.',
        'Pascal : `^integer`, `@x`, `p^`, `nil`.',
      ],
    },
    {
      type: 'quiz',
      question: 'int a = 4; int *p = &a; *p = *p * 3; — que vaut a ?',
      options: ['4', '12', 'L\'adresse de a multipliée par 3'],
      bonneReponse: 1,
      explication: '*p désigne a : *p * 3 vaut 12, rangé dans a.',
    },
    {
      type: 'quiz',
      question: 'Que contient p après int *p = &x; ?',
      options: ['La valeur de x', 'L\'adresse de x', 'Rien (NULL)'],
      bonneReponse: 1,
      explication: '& donne l\'adresse : p contient l\'adresse de x. La valeur de x s\'obtient avec *p.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : tableau de trace',
      enonce: 'Donne la valeur de a, b et de la variable pointée après chaque ligne.\n\nint a = 3, b = 10;\nint *p = &a;\n*p = 7;\np = &b;\n*p = *p + a;',
      langage: 'texte',
      solution: `Ligne                | a | b  | p pointe sur | *p
int a = 3, b = 10;   | 3 | 10 |      —       | —
int *p = &a;         | 3 | 10 |      a       | 3
*p = 7;              | 7 | 10 |      a       | 7
p = &b;              | 7 | 10 |      b       | 10
*p = *p + a;         | 7 | 17 |      b       | 17`,
      explication: 'À la dernière ligne, *p est b (10) et a vaut 7 : b reçoit 17. Les tableaux de trace avec pointeurs sont classiques au BTS : ajoute toujours une colonne « pointe sur ».',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Questions de cours sur les pointeurs',
      enonce: 'Réponds aux questions suivantes.',
      questions: [
        'Définis : adresse, pointeur, pointeur NULL.',
        'Explique la différence entre p, *p et &p pour int *p = &x;.',
        'Pourquoi écrit-on scanf("%d", &n) mais printf("%d", n) ?',
        'Que fait ce code et quel est le risque ? int *p; *p = 10;',
        'Traduis en Pascal : int x = 5; int *p = &x; *p = *p + 1;',
      ],
      langage: 'texte',
      solution: `1. Adresse : numéro de la case mémoire où est rangée une variable.
   Pointeur : variable dont le contenu est une adresse.
   Pointeur NULL : pointeur qui ne désigne aucune variable (valeur spéciale).

2. p   : le contenu du pointeur, c'est-à-dire l'adresse de x.
   *p  : la variable pointée, c'est-à-dire x lui-même (sa valeur).
   &p  : l'adresse du pointeur p lui-même (p est aussi une variable).

3. scanf doit RANGER une valeur dans n : il a besoin de son adresse.
   printf doit seulement LIRE la valeur de n : la valeur suffit.

4. p n'est pas initialisé : il contient une adresse au hasard.
   *p = 10 écrit 10 dans une case inconnue : plantage du programme ou
   corruption d'une autre variable. Il faut d'abord écrire p = &une_variable;

5. var
       x : integer;
       p : ^integer;
   begin
       x := 5;
       p := @x;
       p^ := p^ + 1;      { x vaut 6 }
   end.`,
      explication: 'La question 3 relie les pointeurs à ce que tu utilises depuis le premier chapitre : c\'est souvent ce qui fait comprendre l\'intérêt du &.',
    },
  ],
  exercice: {
    id: 'c-pointeur-stock',
    titre: 'Mettre à jour le stock par pointeur',
    consigne:
      'Le programme lit le stock initial et la quantité vendue. Fais pointer p sur stock, puis retire la quantité vendue EN PASSANT PAR p (*p). Le test tape « 120 35 » : on attend « Stock restant : 85 ».',
    langage: 'c',
    entree: '120 35',
    codeDepart: `#include <stdio.h>

int main() {
    int stock, vendu;
    int *p = NULL;
    scanf("%d %d", &stock, &vendu);

    // 1. Fais pointer p sur stock
    // 2. Retire vendu en passant par *p

    printf("Stock restant : %d\\n", stock);
    return 0;
}`,
    sortieAttendue: ['Stock restant : 85'],
    indice: 'p = &stock; puis *p = *p - vendu;',
    solution: `#include <stdio.h>

int main() {
    int stock, vendu;
    int *p = NULL;
    scanf("%d %d", &stock, &vendu);

    p = &stock;
    *p = *p - vendu;

    printf("Stock restant : %d\\n", stock);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'pointeurs-et-tableaux',
  titre: 'Pointeurs, tableaux et chaînes',
  duree: '35 min',
  objectifs: [
    'Comprendre que le nom d\'un tableau est l\'adresse de sa première case',
    'Parcourir un tableau avec un pointeur : *(p + i) et p++',
    'Parcourir une chaîne avec un pointeur jusqu\'au \\0',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Pointeurs et tableaux', sousTitre: 'Le résumé en 2 minutes', narration: 'Le lien entre pointeurs et tableaux, en deux minutes.' },
      {
        type: 'points',
        titre: 'Le nom d\'un tableau est une adresse',
        points: ['t vaut &t[0]', 't[i] est la même chose que *(t + i)', 'p + 1 avance d\'UNE case, pas d\'un octet'],
        narration: "Le nom d'un tableau est l'adresse de sa première case. Ainsi, t de i est exactement la même chose que étoile de t plus i. Et ajouter un à un pointeur le fait avancer d'une case entière.",
      },
      {
        type: 'code',
        titre: 'Avancer avec p++',
        lignes: ['int t[3] = {4, 7, 9};', 'int *p = t;', 'p++;', 'printf("%d", *p);'],
        etapes: [
          { ligne: 1, variables: { p: '&t[0]', '*p': '4' } },
          { ligne: 2, variables: { p: '&t[1]', '*p': '7' }, note: 'p avance d\'une case' },
          { ligne: 3, variables: { p: '&t[1]', '*p': '7' }, sortie: '7' },
        ],
        narration: "p pointe d'abord sur la première case. p plus plus le fait avancer sur la case suivante : étoile p vaut maintenant sept.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Le nom d\'un tableau est une adresse' },
    {
      type: 'texte',
      contenu:
        "Les cases d'un tableau sont rangées **côte à côte** en mémoire. Le **nom** du tableau, utilisé seul, vaut l'**adresse de sa première case** : `t` est équivalent à `&t[0]`. C'est pour cela qu'on écrit `scanf(\"%s\", nom)` sans & pour une chaîne, et qu'une fonction reçoit le tableau d'origine (chapitre 5).",
    },
    {
      type: 'tableau',
      titre: 'int t[4] = {10, 20, 30, 40};  int *p = t;',
      entetes: ['Écriture indice', 'Écriture pointeur', 'Valeur'],
      lignes: [
        ['t[0]', '*p   ou   *t', '10'],
        ['t[1]', '*(p + 1)', '20'],
        ['t[2]', '*(p + 2)', '30'],
        ['t[i]', '*(p + i)   ou   *(t + i)', 'la case i'],
        ['&t[i]', 'p + i', 'l\'adresse de la case i'],
      ],
      legende: "**p + 1** ne veut pas dire « adresse + 1 octet » mais « **case suivante** » : le compilateur tient compte de la taille du type (4 octets pour un int). C'est l'**arithmétique des pointeurs**.",
    },
    {
      type: 'c',
      titre: 'Deux écritures, le même résultat',
      code: `#include <stdio.h>

int main() {
    int ventes[5] = {12000, 8500, 15000, 9000, 20000};
    int *p = ventes;          /* p pointe sur ventes[0] */
    int i;

    for (i = 0; i < 5; i++) {
        printf("Jour %d : %d F  (indice) | %d F  (pointeur)\\n",
               i + 1, ventes[i], *(p + i));
    }
    return 0;
}`,
      legende: 'ventes[i] et *(p + i) affichent la même valeur : ce sont deux façons d\'écrire la même chose.',
    },

    { type: 'titre', contenu: '2. Parcourir avec p++' },
    {
      type: 'texte',
      contenu:
        "Au lieu d'utiliser un indice, on peut faire **avancer le pointeur** d'une case à chaque tour avec `p++`. Cette écriture est très utilisée en C, en particulier pour les chaînes.",
    },
    {
      type: 'c',
      titre: 'Somme et maximum avec un pointeur qui avance',
      code: `#include <stdio.h>
#define N 6

int main() {
    float notes[N] = {12, 8.5, 15, 11, 17.5, 9};
    float *p = notes;
    float somme = 0, max = *p;
    int i;

    for (i = 0; i < N; i++) {
        somme += *p;
        if (*p > max) max = *p;
        p++;                       /* case suivante */
    }
    printf("Moyenne : %.2f\\n", somme / N);
    printf("Meilleure note : %.2f\\n", max);
    return 0;
}`,
      legende: 'Après la boucle, p pointe juste après la dernière case : il ne faut plus utiliser *p sans le replacer (p = notes;).',
    },

    { type: 'titre', contenu: '3. Les chaînes et les pointeurs' },
    {
      type: 'texte',
      contenu:
        "Une chaîne est un tableau de char terminé par **'\\0'** : on la parcourt avec un pointeur **tant que** `*p != '\\0'`. On peut aussi déclarer une chaîne constante directement avec un pointeur : `char *ville = \"Abidjan\";`. Attention : une chaîne déclarée ainsi ne doit **pas** être modifiée ; pour la modifier, on utilise un tableau `char ville[20]`.",
    },
    {
      type: 'c',
      titre: 'Longueur et majuscules avec un pointeur',
      code: `#include <stdio.h>
#include <ctype.h>

int main() {
    char ville[30] = "Grand-Bassam";
    char *p = ville;
    int longueur = 0;

    while (*p != '\\0') {
        *p = toupper(*p);     /* modifie la case pointée */
        longueur++;
        p++;
    }
    printf("%s : %d caracteres\\n", ville, longueur);
    return 0;
}`,
      legende: 'C\'est exactement ce que fait strlen à l\'intérieur : avancer jusqu\'au \\0 en comptant.',
    },
    {
      type: 'c',
      titre: 'Un tableau de chaînes',
      code: `#include <stdio.h>

int main() {
    char *jours[7] = {"Lundi", "Mardi", "Mercredi", "Jeudi",
                      "Vendredi", "Samedi", "Dimanche"};
    int n;
    printf("Numero du jour (1 a 7) : ");
    scanf("%d", &n);
    if (n >= 1 && n <= 7) {
        printf("\\nC'est %s\\n", jours[n - 1]);
    }
    return 0;
}`,
      entree: '5',
      legende: 'jours est un tableau de 7 pointeurs, chacun pointant sur une chaîne. Plus simple qu\'un switch à 7 cas !',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Le nom d\'un tableau vaut l\'adresse de sa 1re case : `t == &t[0]`.',
        '`t[i]` ≡ `*(t + i)` ≡ `*(p + i)` avec `p = t`.',
        '`p + 1` avance d\'**une case** (pas d\'un octet) ; `p++` déplace le pointeur.',
        'Parcours d\'une chaîne : `while (*p != \'\\0\') { … p++; }`.',
        '`char *s = "…"` : chaîne constante, à ne pas modifier.',
      ],
    },
    {
      type: 'quiz',
      question: 'int t[3] = {5, 8, 2}; int *p = t; — que vaut *(p + 2) ?',
      options: ['7', '2', 'L\'adresse de t[2]'],
      bonneReponse: 1,
      explication: '*(p + 2) est la case d\'indice 2 : t[2] = 2. (*p + 2 sans parenthèses vaudrait 5 + 2 = 7 : attention aux parenthèses !)',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : réécrire avec des pointeurs',
      enonce: 'Réécris cette boucle avec un pointeur p qui avance (sans utiliser t[i]) :\n\nfor (i = 0; i < n; i++) {\n    if (t[i] < 0) t[i] = 0;\n}',
      langage: 'c',
      solution: `int *p = t;
for (i = 0; i < n; i++) {
    if (*p < 0) *p = 0;
    p++;
}`,
      explication: 'On garde un compteur i pour savoir quand s\'arrêter, et p pour accéder aux cases.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Analyse d\'un numéro de téléphone',
      enonce:
        "En Côte d'Ivoire, un numéro mobile a 10 chiffres. Les deux premiers indiquent l'opérateur : 07 pour Orange, 05 pour MTN, 01 pour Moov. On saisit le numéro dans une chaîne char num[15].",
      questions: [
        'Écris, avec un pointeur, la boucle qui vérifie que la chaîne ne contient que des chiffres et compte ses caractères.',
        'Écris les instructions qui affichent l\'opérateur à partir des deux premiers caractères.',
        'Pourquoi peut-on écrire *(num + 1) pour le deuxième caractère ?',
      ],
      langage: 'texte',
      solution: `1. char *p = num;
   int n = 0, valide = 1;
   while (*p != '\\0') {
       if (!isdigit(*p)) valide = 0;   /* #include <ctype.h> */
       n++;
       p++;
   }
   if (valide && n == 10) printf("Numero valide\\n");
   else printf("Numero invalide\\n");

2. if (num[0] == '0' && num[1] == '7') printf("Orange\\n");
   else if (num[0] == '0' && num[1] == '5') printf("MTN\\n");
   else if (num[0] == '0' && num[1] == '1') printf("Moov\\n");
   else printf("Operateur inconnu\\n");

3. num est l'adresse du premier caractère (num[0]). num + 1 est l'adresse
   de la case suivante, et *(num + 1) est donc son contenu : num[1].
   Les deux écritures sont équivalentes en C.`,
      explication: "Attention : les chiffres d'une chaîne sont des caractères. On compare avec '7' (entre apostrophes) et non avec le nombre 7.",
    },
  ],
  exercice: {
    id: 'c-compter-lettre',
    titre: 'Compter une lettre avec un pointeur',
    consigne:
      'Le programme lit un mot puis une lettre. Parcours le mot avec le pointeur p jusqu\'au \\0 et compte les apparitions de la lettre. Le test tape « Yamoussoukro o » : on attend « Nombre de o : 3 ».',
    langage: 'c',
    entree: 'Yamoussoukro o',
    codeDepart: `#include <stdio.h>

int main() {
    char mot[40], lettre;
    char *p;
    int nb = 0;
    scanf("%s %c", mot, &lettre);

    p = mot;
    // Parcours avec p jusqu'au '\\0' et compte les lettres identiques

    printf("Nombre de %c : %d\\n", lettre, nb);
    return 0;
}`,
    sortieAttendue: ['Nombre de o : 3'],
    indice: "while (*p != '\\0') { if (*p == lettre) nb++; p++; }",
    solution: `#include <stdio.h>

int main() {
    char mot[40], lettre;
    char *p;
    int nb = 0;
    scanf("%s %c", mot, &lettre);

    p = mot;
    while (*p != '\\0') {
        if (*p == lettre) nb++;
        p++;
    }

    printf("Nombre de %c : %d\\n", lettre, nb);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'pointeurs-et-fonctions',
  titre: 'Pointeurs et fonctions',
  duree: '35 min',
  objectifs: [
    'Renvoyer plusieurs résultats grâce à des paramètres pointeurs',
    'Écrire des fonctions sur les tableaux avec des pointeurs',
    'Renvoyer un pointeur et éviter le piège de la variable locale',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Pointeurs et fonctions', sousTitre: 'Le résumé en 2 minutes', narration: 'Les pointeurs dans les fonctions, en deux minutes.' },
      {
        type: 'points',
        titre: 'Plusieurs résultats',
        points: ['return ne renvoie qu\'une valeur', 'Pour plus : des paramètres pointeurs', 'stats(t, n, &min, &max, &moy);'],
        narration: "Une fonction ne peut renvoyer qu'une seule valeur avec return. Pour en produire plusieurs, comme un minimum, un maximum et une moyenne, on lui donne l'adresse des variables où ranger les résultats.",
      },
      {
        type: 'points',
        titre: 'Le piège',
        points: ['Ne jamais renvoyer l\'adresse d\'une variable locale', 'Elle est détruite à la fin de la fonction'],
        narration: "Attention au piège : une fonction ne doit jamais renvoyer l'adresse d'une de ses variables locales, car cette variable est détruite dès que la fonction se termine.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Renvoyer plusieurs résultats' },
    {
      type: 'texte',
      contenu:
        "`return` ne renvoie **qu'une seule valeur**. Quand une fonction doit produire **plusieurs résultats** (le minimum ET le maximum ET la moyenne), on lui passe l'**adresse** des variables où elle doit les ranger. On appelle ces paramètres des **paramètres de sortie**. C'est exactement ce que fait `scanf(\"%d %d\", &a, &b)` : remplir plusieurs variables.",
    },
    {
      type: 'c',
      titre: 'Les statistiques d\'une classe en un seul appel',
      code: `#include <stdio.h>

void statistiques(float t[], int n, float *min, float *max, float *moy) {
    int i;
    float somme = 0;
    *min = t[0];
    *max = t[0];
    for (i = 0; i < n; i++) {
        somme += t[i];
        if (t[i] < *min) *min = t[i];
        if (t[i] > *max) *max = t[i];
    }
    *moy = somme / n;
}

int main() {
    float notes[6] = {12, 8.5, 15, 11, 17.5, 9};
    float plusBasse, plusHaute, moyenne;

    statistiques(notes, 6, &plusBasse, &plusHaute, &moyenne);
    printf("Min : %.2f | Max : %.2f | Moyenne : %.2f\\n",
           plusBasse, plusHaute, moyenne);
    return 0;
}`,
      legende: 'Les trois variables de main sont remplies par une seule fonction. Sans les &, elles resteraient vides.',
    },

    { type: 'titre', contenu: '2. Des fonctions qui travaillent avec des pointeurs' },
    {
      type: 'texte',
      contenu:
        "Un paramètre `int t[]` et un paramètre `int *t` sont **identiques** en C : la fonction reçoit l'adresse de la première case. Beaucoup de fonctions de la bibliothèque standard s'écrivent avec des pointeurs. Voici comment on pourrait écrire nous-mêmes `strcpy` (copier une chaîne).",
    },
    {
      type: 'c',
      titre: 'Notre propre strcpy',
      code: `#include <stdio.h>

void copier(char *dest, char *source) {
    while (*source != '\\0') {
        *dest = *source;      /* copie le caractère */
        dest++;
        source++;
    }
    *dest = '\\0';             /* ne pas oublier la fin ! */
}

int main() {
    char original[30] = "Korhogo";
    char copie[30];
    copier(copie, original);
    printf("Copie : %s\\n", copie);
    return 0;
}`,
      legende: 'Retire la ligne *dest = \'\\0\'; : la copie n\'a plus de fin et printf peut afficher des caractères parasites.',
    },

    { type: 'titre', contenu: '3. Renvoyer un pointeur' },
    {
      type: 'texte',
      contenu:
        "Une fonction peut renvoyer une **adresse** : son type de retour est alors un pointeur (`int *`). C'est utile pour désigner **une case précise** d'un tableau (la plus grande valeur, l'élément cherché), ou pour renvoyer **NULL** quand rien n'est trouvé.",
    },
    {
      type: 'c',
      titre: 'Trouver un article et le modifier',
      code: `#include <stdio.h>

int *chercher(int codes[], int n, int code) {
    int i;
    for (i = 0; i < n; i++) {
        if (codes[i] == code) return &codes[i];   /* adresse de la case */
    }
    return NULL;                                  /* pas trouvé */
}

int main() {
    int codes[5] = {101, 205, 330, 412, 590};
    int *trouve;

    trouve = chercher(codes, 5, 330);
    if (trouve != NULL) {
        *trouve = 333;                 /* on corrige le code directement */
        printf("Code corrige : %d\\n", codes[2]);
    }
    if (chercher(codes, 5, 999) == NULL) {
        printf("Code 999 introuvable\\n");
    }
    return 0;
}`,
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Le piège de la variable locale',
      contenu:
        "Ne renvoie **jamais** l'adresse d'une **variable locale** : `int *f() { int x = 5; return &x; }`. La variable x est détruite à la fin de la fonction ; l'adresse renvoyée désigne une case libérée, que le programme réutilisera pour autre chose. On peut renvoyer l'adresse d'une case d'un tableau **reçu en paramètre** (comme chercher), d'une variable globale, ou d'une zone créée avec malloc (chapitre « Allocation dynamique »).",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Plusieurs résultats : des paramètres pointeurs (`float *min`) et un appel avec `&`.',
        '`int t[]` et `int *t` sont équivalents en paramètre.',
        'Une fonction peut renvoyer un pointeur, et **NULL** si elle ne trouve rien.',
        'Jamais l\'adresse d\'une variable locale en retour.',
      ],
    },
    {
      type: 'quiz',
      question: 'Pourquoi passe-t-on &min à la fonction statistiques ?',
      options: ['Pour aller plus vite', 'Pour que la fonction puisse ranger le résultat dans la variable min de main', 'Parce que min est un tableau'],
      bonneReponse: 1,
      explication: 'Avec l\'adresse, la fonction écrit directement dans la variable de main (*min = …).',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La conversion d\'une durée',
      enonce:
        "Un logiciel de suivi des heures de cours enregistre les durées en minutes. On veut une procédure convertir(int total, int *heures, int *minutes).",
      questions: [
        'Écris la procédure convertir.',
        'Écris un appel pour 435 minutes et l\'affichage « 7 h 15 min ».',
        'Que se passerait-il si on écrivait l\'en-tête void convertir(int total, int heures, int minutes) ? Justifie.',
        'Écris l\'en-tête équivalent en Pascal.',
      ],
      langage: 'texte',
      solution: `1. void convertir(int total, int *heures, int *minutes) {
       *heures = total / 60;
       *minutes = total % 60;
   }

2. int h, m;
   convertir(435, &h, &m);
   printf("%d h %d min\\n", h, m);       /* 7 h 15 min */

3. heures et minutes seraient passés par valeur : la procédure calculerait
   7 et 15 dans ses COPIES locales, qui disparaissent à la fin. Les
   variables h et m de main ne seraient jamais remplies (valeurs au hasard).

4. procedure Convertir(total : integer; var heures, minutes : integer);`,
      explication: 'Les questions 3 et 4 sont les questions classiques : un paramètre de sortie est un pointeur en C, un paramètre var en Pascal.',
    },
  ],
  exercice: {
    id: 'c-stats-pointeurs',
    titre: 'Minimum, maximum et moyenne',
    consigne:
      'Complète la procédure stats qui calcule le minimum, le maximum et la moyenne de n notes et les range grâce aux pointeurs mn, mx et moy. Le test tape « 4 » puis « 12 8.5 17 10.5 » : on attend « Min : 8.50 », « Max : 17.00 » et « Moyenne : 12.00 ».',
    langage: 'c',
    entree: '4\n12 8.5 17 10.5',
    codeDepart: `#include <stdio.h>

void stats(float t[], int n, float *mn, float *mx, float *moy) {
    // Range le minimum dans *mn, le maximum dans *mx, la moyenne dans *moy

}

int main() {
    float notes[40], a = 0, b = 0, c = 0;
    int n, i;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%f", &notes[i]);
    stats(notes, n, &a, &b, &c);
    printf("Min : %.2f\\n", a);
    printf("Max : %.2f\\n", b);
    printf("Moyenne : %.2f\\n", c);
    return 0;
}`,
    sortieAttendue: ['Min : 8.50', 'Max : 17.00', 'Moyenne : 12.00'],
    indice: '*mn = t[0]; *mx = t[0]; puis une boucle qui ajoute t[i] à une somme et met à jour *mn et *mx ; à la fin *moy = somme / n;',
    solution: `#include <stdio.h>

void stats(float t[], int n, float *mn, float *mx, float *moy) {
    int i;
    float somme = 0;
    *mn = t[0];
    *mx = t[0];
    for (i = 0; i < n; i++) {
        somme += t[i];
        if (t[i] < *mn) *mn = t[i];
        if (t[i] > *mx) *mx = t[i];
    }
    *moy = somme / n;
}

int main() {
    float notes[40], a = 0, b = 0, c = 0;
    int n, i;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%f", &notes[i]);
    stats(notes, n, &a, &b, &c);
    printf("Min : %.2f\\n", a);
    printf("Max : %.2f\\n", b);
    printf("Moyenne : %.2f\\n", c);
    return 0;
}`,
  },
}

export const leconsPointeursC: Lecon[] = [lecon1, lecon2, lecon3]
