import type { Lecon } from '../types'

/*
 * Langages Pascal et C — Chapitre 7 : Les structures (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 *
 * Limite de l'interpréteur du site : l'initialisation d'une structure avec
 * des accolades (struct E e = {"Awa", 20};) est refusée. Les exemples
 * exécutables remplissent donc les champs un par un ; l'écriture avec
 * accolades est montrée dans des blocs non exécutables.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'definir-une-structure',
  titre: 'Définir et utiliser une structure',
  duree: '35 min',
  objectifs: [
    'Comprendre à quoi sert une structure (regrouper des données liées)',
    'Définir une structure, déclarer une variable et accéder aux champs avec le point',
    'Simplifier l\'écriture avec typedef',
    'Imbriquer des structures et traduire en Pascal (record)',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les structures', sousTitre: 'Le résumé en 2 minutes', narration: 'Définir et utiliser une structure, en deux minutes.' },
      {
        type: 'points',
        titre: 'Pourquoi une structure ?',
        points: ['Un étudiant = un nom, un âge, une moyenne', 'Des types différents, mais une seule « fiche »', 'struct Etudiant regroupe tout'],
        narration: "Un étudiant a un nom, un âge et une moyenne : trois informations de types différents, mais qui vont ensemble. Une structure les regroupe en une seule variable, comme une fiche.",
      },
      {
        type: 'code',
        titre: 'Le point pour accéder à un champ',
        lignes: ['struct Etudiant e;', 'e.age = 20;', 'e.moyenne = 13.5;', 'printf("%d", e.age);'],
        etapes: [
          { ligne: 0, variables: { 'e.age': '?', 'e.moyenne': '?' } },
          { ligne: 1, variables: { 'e.age': '20', 'e.moyenne': '?' } },
          { ligne: 2, variables: { 'e.age': '20', 'e.moyenne': '13.5' } },
          { ligne: 3, variables: { 'e.age': '20', 'e.moyenne': '13.5' }, sortie: '20' },
        ],
        narration: "On accède à chaque champ de la structure avec un point : e point age, e point moyenne. Chaque champ s'utilise comme une variable ordinaire.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des structures ?' },
    {
      type: 'texte',
      contenu:
        "Un **tableau** regroupe plusieurs valeurs du **même type**. Mais une fiche d'étudiant contient des informations de **types différents** : un nom (chaîne), un âge (entier), une moyenne (réel). Avec des variables séparées, il faudrait trois tableaux parallèles, faciles à désynchroniser. Une **structure** (en algorithme et en Pascal : un **enregistrement**) regroupe ces informations sous **un seul nom**. Chaque information est un **champ**.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "La **carte nationale d'identité** est une structure : un seul document qui regroupe nom, prénoms, date de naissance, lieu de naissance, taille… Le modèle de la carte (les cases à remplir) est la **définition** de la structure ; ta carte, remplie avec tes informations, est une **variable** de ce type.",
    },

    { type: 'titre', contenu: '2. Définir et déclarer' },
    {
      type: 'code',
      langage: 'c',
      titre: 'Définition puis déclaration',
      code: `/* 1. Définition du modèle (avant main, se termine par ;) */
struct Etudiant {
    char nom[30];
    int age;
    float moyenne;
};

/* 2. Déclaration de variables de ce type (dans main) */
struct Etudiant e1, e2;`,
      legende: 'La définition ne crée aucune variable : elle décrit seulement le modèle. N\'oublie pas le **point-virgule** après l\'accolade fermante.',
    },
    {
      type: 'tableau',
      entetes: ['Algorithme', 'Pascal', 'C'],
      lignes: [
        ['Type Etudiant = Enregistrement', 'type Etudiant = record', 'struct Etudiant {'],
        ['    nom : chaîne', '    nom : string[30];', '    char nom[30];'],
        ['    age : entier', '    age : integer;', '    int age;'],
        ['    moyenne : réel', '    moyenne : real;', '    float moyenne;'],
        ['FinEnregistrement', 'end;', '};'],
        ['e : Etudiant', 'var e : Etudiant;', 'struct Etudiant e;'],
        ['e.age ← 20', 'e.age := 20;', 'e.age = 20;'],
      ],
    },

    { type: 'titre', contenu: '3. Accéder aux champs' },
    {
      type: 'texte',
      contenu:
        "On accède à un champ avec le **point** : `e.age`, `e.moyenne`. Un champ s'utilise exactement comme une variable de son type : on peut l'affecter, le lire avec scanf (avec & sauf pour une chaîne), l'afficher, l'utiliser dans un calcul. Pour un champ chaîne, on utilise **strcpy**.",
    },
    {
      type: 'c',
      titre: 'Remplir et afficher une fiche',
      code: `#include <stdio.h>
#include <string.h>

struct Etudiant {
    char nom[30];
    int age;
    float moyenne;
};

int main() {
    struct Etudiant e;

    strcpy(e.nom, "KONE Awa");      /* champ chaîne : strcpy */
    e.age = 20;
    e.moyenne = 13.5;

    printf("Nom : %s\\n", e.nom);
    printf("Age : %d ans\\n", e.age);
    printf("Moyenne : %.2f\\n", e.moyenne);
    if (e.moyenne >= 10) printf("Admise\\n");
    return 0;
}`,
      legende: 'Change les valeurs des champs et exécute à nouveau.',
    },
    {
      type: 'c',
      titre: 'Saisir une structure au clavier',
      code: `#include <stdio.h>

struct Article {
    char nom[30];
    int quantite;
    float prix;
};

int main() {
    struct Article a;
    printf("Nom, quantite, prix : ");
    scanf("%s %d %f", a.nom, &a.quantite, &a.prix);
    printf("\\n%d x %s = %.0f F\\n", a.quantite, a.nom, a.quantite * a.prix);
    return 0;
}`,
      entree: 'Attieke 4 500',
      legende: 'Pas de & devant a.nom (c\'est une chaîne), mais un & devant a.quantite et a.prix.',
    },
    {
      type: 'texte',
      contenu:
        "Une structure peut être **initialisée** dès sa déclaration avec des accolades, dans l'ordre des champs. Cette écriture est correcte en C et appréciée à l'examen. **Attention** : l'interpréteur de ce site ne l'accepte pas ; dans les programmes exécutables, on remplit donc les champs un par un.",
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'Initialisation avec accolades (C standard, gcc)',
      code: `struct Etudiant e = {"KONE Awa", 20, 13.5};
struct Etudiant classe[2] = { {"KONE Awa", 20, 13.5}, {"YAO Serge", 21, 9.75} };`,
    },
    {
      type: 'texte',
      contenu:
        "On peut **copier** une structure entière en une seule affectation : `e2 = e1;` copie tous les champs, chaîne comprise. En revanche, on ne peut **pas comparer** deux structures avec `==` : il faut comparer champ par champ.",
    },

    { type: 'titre', contenu: '4. typedef : un nom plus court' },
    {
      type: 'texte',
      contenu:
        "Écrire `struct Etudiant` à chaque déclaration est un peu long. **typedef** donne un **nouveau nom** au type : on écrit ensuite simplement `Etudiant e;`. C'est la forme la plus utilisée en pratique.",
    },
    {
      type: 'c',
      titre: 'Avec typedef',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char code[10];
    char libelle[30];
    int stock;
    float prix;
} Produit;

int main() {
    Produit p;
    strcpy(p.code, "RZ05");
    strcpy(p.libelle, "Riz parfume 5 kg");
    p.stock = 42;
    p.prix = 4500;
    printf("[%s] %s : %d en stock a %.0f F\\n", p.code, p.libelle, p.stock, p.prix);
    printf("Valeur du stock : %.0f F\\n", p.stock * p.prix);
    return 0;
}`,
    },

    { type: 'titre', contenu: '5. Structures imbriquées' },
    {
      type: 'texte',
      contenu:
        "Un champ peut lui-même être une structure. Par exemple, une **date** (jour, mois, année) est utile dans beaucoup de fiches : naissance, embauche, commande… On la définit une fois, puis on l'utilise comme champ. On accède alors aux sous-champs avec **deux points** : `c.naissance.annee`.",
    },
    {
      type: 'c',
      titre: 'Un client et sa date de naissance',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    int jour, mois, annee;
} Date;

typedef struct {
    char nom[30];
    Date naissance;
    char ville[20];
} Client;

int main() {
    Client c;
    strcpy(c.nom, "BAMBA Moussa");
    c.naissance.jour = 7;
    c.naissance.mois = 8;
    c.naissance.annee = 2003;
    strcpy(c.ville, "Bouake");

    printf("%s, ne le %02d/%02d/%d a %s\\n", c.nom,
           c.naissance.jour, c.naissance.mois, c.naissance.annee, c.ville);
    printf("Age en 2026 : %d ans\\n", 2026 - c.naissance.annee);
    return 0;
}`,
      legende: '%02d affiche un nombre sur 2 chiffres, avec un 0 devant si besoin : 7 devient 07.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Une structure regroupe des **champs** de types différents : `struct Nom { … };` (point-virgule final).',
        'Accès à un champ : `variable.champ` ; chaîne → `strcpy`, scanf → `&` sauf pour une chaîne.',
        '`typedef struct { … } Nom;` permet d\'écrire `Nom v;`.',
        'Copie : `e2 = e1;` est permise ; comparaison `e1 == e2` interdite (champ par champ).',
        'Pascal : `record … end;` — Algorithme : Enregistrement.',
      ],
    },
    {
      type: 'quiz',
      question: 'Comment affecter le nom « Yao » au champ nom (char nom[30]) de la structure e ?',
      options: ['e.nom = "Yao";', 'strcpy(e.nom, "Yao");', 'e->nom = "Yao";'],
      bonneReponse: 1,
      explication: 'Un champ chaîne est un tableau : on ne peut pas l\'affecter avec =. Il faut strcpy.',
    },
    {
      type: 'quiz',
      question: 'Dans c.naissance.annee, que représente naissance ?',
      options: ['Une variable globale', 'Un champ de c, qui est lui-même une structure', 'Une fonction'],
      bonneReponse: 1,
      explication: 'naissance est un champ de type Date dans la structure Client ; annee est un champ de Date.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : définir des structures',
      enonce: 'Définis en C (avec typedef) et en Pascal les structures suivantes.',
      questions: [
        'Un livre de la bibliothèque : code, titre, auteur, année de parution, disponible (oui/non).',
        'Un abonné mobile : numéro (10 chiffres), nom, opérateur, crédit en F.',
      ],
      langage: 'texte',
      solution: `C :
typedef struct {
    char code[10];
    char titre[50];
    char auteur[30];
    int annee;
    int disponible;        /* 1 = oui, 0 = non */
} Livre;

typedef struct {
    char numero[11];       /* 10 chiffres + '\\0' : une chaîne, pas un int */
    char nom[30];
    char operateur[10];
    float credit;
} Abonne;

Pascal :
type
    Livre = record
        code : string[10];
        titre : string[50];
        auteur : string[30];
        annee : integer;
        disponible : boolean;
    end;
    Abonne = record
        numero : string[10];
        nom : string[30];
        operateur : string[10];
        credit : real;
    end;`,
      explication: "Un numéro de téléphone se stocke dans une chaîne : il commence par 0 (07…) et on ne fait pas de calcul dessus. Un int perdrait le 0 du début.",
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le bulletin d\'un étudiant',
      enonce:
        "Une école veut éditer le bulletin d'un étudiant. Un étudiant a : un matricule, un nom, une date de naissance (jour, mois, année), et trois notes : Algorithmique (coefficient 3), Base de données (coefficient 2), Anglais (coefficient 1).",
      questions: [
        'Définis les types Date et Etudiant.',
        'Écris le programme qui saisit un étudiant et affiche sa moyenne pondérée et sa mention (Passable ≥ 10, Assez bien ≥ 12, Bien ≥ 14, Très bien ≥ 16).',
        'Pourquoi est-il préférable de regrouper les notes dans un tableau float notes[3] à l\'intérieur de la structure ?',
      ],
      langage: 'texte',
      solution: `1. typedef struct {
       int jour, mois, annee;
   } Date;

   typedef struct {
       char matricule[10];
       char nom[30];
       Date naissance;
       float algo, bd, anglais;
   } Etudiant;

2. int main() {
       Etudiant e;
       float moy;
       printf("Matricule et nom : ");
       scanf("%s %s", e.matricule, e.nom);
       printf("Date de naissance (j m a) : ");
       scanf("%d %d %d", &e.naissance.jour, &e.naissance.mois, &e.naissance.annee);
       printf("Notes algo, BD, anglais : ");
       scanf("%f %f %f", &e.algo, &e.bd, &e.anglais);

       moy = (e.algo * 3 + e.bd * 2 + e.anglais * 1) / 6;
       printf("%s (%s) : moyenne %.2f\\n", e.nom, e.matricule, moy);
       if (moy >= 16) printf("Tres bien\\n");
       else if (moy >= 14) printf("Bien\\n");
       else if (moy >= 12) printf("Assez bien\\n");
       else if (moy >= 10) printf("Passable\\n");
       else printf("Ajourne\\n");
       return 0;
   }

3. Avec float notes[3] et un tableau de coefficients int coef[3] = {3, 2, 1},
   la moyenne se calcule avec une boucle. Ajouter une matière ne demande
   alors que d'agrandir les tableaux, sans réécrire la formule.`,
      explication: "Une structure peut contenir un tableau, et un tableau peut contenir des structures (leçon suivante) : ces combinaisons permettent de représenter n'importe quelle donnée de gestion.",
    },
  ],
  exercice: {
    id: 'c-structure-article',
    titre: 'La fiche d\'un article',
    consigne:
      'Déclare une variable a de type Article, saisis son nom, sa quantité et son prix avec un seul scanf, puis affiche « Article : … » et « Total : … F » (quantité × prix, sans décimales). Le test tape « Riz 3 4500 » : on attend « Article : Riz » et « Total : 13500 F ».',
    langage: 'c',
    entree: 'Riz 3 4500',
    codeDepart: `#include <stdio.h>

typedef struct {
    char nom[30];
    int quantite;
    float prix;
} Article;

int main() {
    // Déclare a, saisis ses 3 champs, puis affiche le résultat

    return 0;
}`,
    sortieAttendue: ['Article : Riz', 'Total : 13500 F'],
    indice: 'Article a; scanf("%s %d %f", a.nom, &a.quantite, &a.prix); puis printf("Total : %.0f F\\n", a.quantite * a.prix);',
    solution: `#include <stdio.h>

typedef struct {
    char nom[30];
    int quantite;
    float prix;
} Article;

int main() {
    Article a;
    scanf("%s %d %f", a.nom, &a.quantite, &a.prix);
    printf("Article : %s\\n", a.nom);
    printf("Total : %.0f F\\n", a.quantite * a.prix);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'tableaux-de-structures',
  titre: 'Les tableaux de structures',
  duree: '40 min',
  objectifs: [
    'Déclarer un tableau de structures',
    'Saisir et afficher une liste (étudiants, produits, clients)',
    'Rechercher, compter et trouver le meilleur selon un champ',
    'Trier un tableau de structures selon un champ',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les tableaux de structures', sousTitre: 'Le résumé en 2 minutes', narration: 'Les tableaux de structures, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une liste de fiches',
        points: ['Etudiant classe[40];', 'classe[i] : la fiche n° i', 'classe[i].moyenne : un champ de cette fiche'],
        narration: "Un tableau de structures, c'est une liste de fiches. classe de i désigne la fiche numéro i, et classe de i point moyenne, la moyenne de cet étudiant.",
      },
      {
        type: 'points',
        titre: 'Trier des fiches',
        points: ['On compare un champ : classe[j].moyenne > classe[i].moyenne', 'On échange les fiches entières', 'tmp = classe[i]; classe[i] = classe[j]; classe[j] = tmp;'],
        narration: "Pour trier, on compare un champ, par exemple la moyenne, mais on échange les fiches entières, pour que le nom suive la note.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Une liste de fiches' },
    {
      type: 'texte',
      contenu:
        "Une seule structure représente **une** fiche. Pour gérer une classe, un stock ou une liste de clients, on utilise un **tableau de structures** : `Etudiant classe[40];`. `classe[i]` est l'étudiant n° i (une structure entière) et `classe[i].moyenne` est un champ de cet étudiant. C'est l'équivalent en mémoire d'une **table** de base de données : chaque case est une ligne, chaque champ une colonne.",
    },
    {
      type: 'tableau',
      titre: 'Etudiant classe[3];',
      entetes: ['Case', '.nom', '.age', '.moyenne'],
      lignes: [
        ['classe[0]', 'KONE Awa', '20', '13.50'],
        ['classe[1]', 'YAO Serge', '21', '9.75'],
        ['classe[2]', 'TRAORE Ali', '19', '15.00'],
      ],
    },
    {
      type: 'c',
      titre: 'Saisir puis afficher une classe',
      code: `#include <stdio.h>

typedef struct {
    char nom[30];
    float moyenne;
} Etudiant;

int main() {
    Etudiant classe[40];
    int n, i;

    printf("Nombre d'etudiants : ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Nom et moyenne de l'etudiant %d : ", i + 1);
        scanf("%s %f", classe[i].nom, &classe[i].moyenne);
    }

    printf("\\n\\n--- Liste de la classe ---\\n");
    for (i = 0; i < n; i++) {
        printf("%d. %-10s %6.2f %s\\n", i + 1, classe[i].nom, classe[i].moyenne,
               classe[i].moyenne >= 10 ? "Admis" : "Ajourne");
    }
    return 0;
}`,
      entree: '4\nAwa 13.5\nSerge 9.75\nAli 15\nMariam 11.25',
      legende: "condition ? a : b est l'opérateur ternaire : il vaut a si la condition est vraie, b sinon. Pratique dans un printf.",
    },

    { type: 'titre', contenu: '2. Rechercher, compter, trouver le meilleur' },
    {
      type: 'texte',
      contenu:
        "Les traitements des tableaux s'appliquent tels quels : on compare simplement **un champ**. Pour trouver le **meilleur**, on mémorise l'**indice** de la meilleure fiche plutôt que la valeur seule : on a ainsi accès à tous ses champs (nom, moyenne…).",
    },
    {
      type: 'c',
      titre: 'Le major de la classe et la recherche d\'un nom',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char nom[30];
    float moyenne;
} Etudiant;

int main() {
    Etudiant classe[5];
    int n = 5, i, imax = 0, admis = 0, trouve = -1;
    char cherche[30];

    for (i = 0; i < n; i++) scanf("%s %f", classe[i].nom, &classe[i].moyenne);
    scanf("%s", cherche);

    for (i = 0; i < n; i++) {
        if (classe[i].moyenne > classe[imax].moyenne) imax = i;
        if (classe[i].moyenne >= 10) admis++;
        if (strcmp(classe[i].nom, cherche) == 0) trouve = i;
    }
    printf("Major : %s (%.2f)\\n", classe[imax].nom, classe[imax].moyenne);
    printf("Admis : %d sur %d\\n", admis, n);
    if (trouve >= 0) printf("%s a %.2f de moyenne\\n", cherche, classe[trouve].moyenne);
    else printf("%s n'est pas dans la liste\\n", cherche);
    return 0;
}`,
      entree: 'Awa 13.5\nSerge 9.75\nAli 15\nMariam 11.25\nKoffi 8\nMariam',
      legende: 'La dernière ligne de l\'entrée clavier est le nom recherché. Remplace Mariam par Fatou.',
    },

    { type: 'titre', contenu: '3. Trier selon un champ' },
    {
      type: 'texte',
      contenu:
        "On trie avec les mêmes algorithmes qu'au chapitre 4 (sélection, bulles). La différence : on **compare un champ**, mais on **échange les structures entières**. Ainsi, le nom reste attaché à sa moyenne. La variable temporaire est donc du **type de la structure**.",
    },
    {
      type: 'c',
      titre: 'Le classement par ordre de mérite',
      code: `#include <stdio.h>

typedef struct {
    char nom[30];
    float moyenne;
} Etudiant;

int main() {
    Etudiant classe[5], tmp;
    int n = 5, i, j;

    for (i = 0; i < n; i++) scanf("%s %f", classe[i].nom, &classe[i].moyenne);

    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (classe[j].moyenne > classe[i].moyenne) {   /* ordre décroissant */
                tmp = classe[i];
                classe[i] = classe[j];
                classe[j] = tmp;
            }
        }
    }
    for (i = 0; i < n; i++) {
        printf("%d%s %-8s %.2f\\n", i + 1, i == 0 ? "er" : "e ", classe[i].nom, classe[i].moyenne);
    }
    return 0;
}`,
      entree: 'Awa 13.5\nSerge 9.75\nAli 15\nMariam 11.25\nKoffi 8',
      legende: 'Pour trier par ordre alphabétique, on compare les noms : if (strcmp(classe[j].nom, classe[i].nom) < 0).',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`Etudiant classe[40];` : `classe[i]` est une fiche, `classe[i].champ` un de ses champs.',
        'scanf dans un tableau de structures : `&classe[i].moyenne` (pas de & pour une chaîne).',
        'Pour le meilleur, mémoriser l\'**indice** : on garde accès à tous les champs.',
        'Tri : comparer un champ, **échanger les structures entières** (tmp du type de la structure).',
      ],
    },
    {
      type: 'quiz',
      question: 'Pour trier une liste de produits par prix croissant, que doit-on échanger ?',
      options: ['Seulement les prix', 'Les structures entières (produit complet)', 'Les indices'],
      bonneReponse: 1,
      explication: 'Si on n\'échangeait que les prix, chaque prix se retrouverait associé au mauvais produit.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion du stock d\'une pharmacie',
      enonce:
        "Une pharmacie gère au plus 100 médicaments. Chaque médicament a : un code, un nom, une quantité en stock, un seuil d'alerte et un prix unitaire.",
      questions: [
        'Définis le type Medicament.',
        'Écris les instructions qui saisissent n médicaments.',
        'Écris les instructions qui affichent les médicaments à commander (stock inférieur ou égal au seuil).',
        'Écris les instructions qui calculent la valeur totale du stock.',
        'Écris les instructions qui affichent le prix d\'un médicament dont l\'utilisateur saisit le code, ou « Code inconnu ».',
      ],
      langage: 'texte',
      solution: `1. typedef struct {
       char code[10];
       char nom[40];
       int stock, seuil;
       float prix;
   } Medicament;

   Medicament pharma[100];
   int n, i, trouve;
   float valeur = 0;
   char code[10];

2. for (i = 0; i < n; i++) {
       printf("Code, nom, stock, seuil, prix : ");
       scanf("%s %s %d %d %f", pharma[i].code, pharma[i].nom,
             &pharma[i].stock, &pharma[i].seuil, &pharma[i].prix);
   }

3. printf("A commander :\\n");
   for (i = 0; i < n; i++) {
       if (pharma[i].stock <= pharma[i].seuil) {
           printf("- %s (stock %d, seuil %d)\\n", pharma[i].nom,
                  pharma[i].stock, pharma[i].seuil);
       }
   }

4. for (i = 0; i < n; i++) {
       valeur += pharma[i].stock * pharma[i].prix;
   }
   printf("Valeur du stock : %.0f F\\n", valeur);

5. printf("Code : ");
   scanf("%s", code);
   trouve = -1;
   for (i = 0; i < n && trouve == -1; i++) {
       if (strcmp(pharma[i].code, code) == 0) trouve = i;
   }
   if (trouve >= 0) printf("%s : %.0f F\\n", pharma[trouve].nom, pharma[trouve].prix);
   else printf("Code inconnu\\n");`,
      explication: "Ce sujet reprend toutes les techniques du chapitre : saisie, filtre (if dans une boucle), accumulateur et recherche avec strcmp. C'est la structure type d'un sujet de programmation au BTS.",
    },
  ],
  exercice: {
    id: 'c-major-classe',
    titre: 'Le major de la classe',
    consigne:
      'Le programme lit n, puis n lignes « nom moyenne » dans un tableau de structures. Affiche le major : « Major : … (moyenne avec 2 décimales) ». Le test tape « 3 », « Awa 13.5 », « Yao 9 », « Ali 15.5 » : on attend « Major : Ali (15.50) ».',
    langage: 'c',
    entree: '3\nAwa 13.5\nYao 9\nAli 15.5',
    codeDepart: `#include <stdio.h>

typedef struct {
    char nom[30];
    float moyenne;
} Etudiant;

int main() {
    Etudiant classe[40];
    int n, i, imax = 0;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%s %f", classe[i].nom, &classe[i].moyenne);

    // Cherche l'indice imax de la meilleure moyenne

    printf("Major : %s (%.2f)\\n", classe[imax].nom, classe[imax].moyenne);
    return 0;
}`,
    sortieAttendue: ['Major : Ali (15.50)'],
    indice: 'for (i = 1; i < n; i++) if (classe[i].moyenne > classe[imax].moyenne) imax = i;',
    solution: `#include <stdio.h>

typedef struct {
    char nom[30];
    float moyenne;
} Etudiant;

int main() {
    Etudiant classe[40];
    int n, i, imax = 0;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%s %f", classe[i].nom, &classe[i].moyenne);

    for (i = 1; i < n; i++) {
        if (classe[i].moyenne > classe[imax].moyenne) imax = i;
    }

    printf("Major : %s (%.2f)\\n", classe[imax].nom, classe[imax].moyenne);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'structures-et-fonctions',
  titre: 'Structures et fonctions',
  duree: '40 min',
  objectifs: [
    'Passer une structure à une fonction, par valeur ou par adresse',
    'Utiliser l\'opérateur flèche -> avec un pointeur sur structure',
    'Écrire une fonction qui renvoie une structure',
    'Organiser un petit logiciel de gestion avec des fonctions',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Structures et fonctions', sousTitre: 'Le résumé en 2 minutes', narration: 'Les structures dans les fonctions, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Lire ou modifier ?',
        colonnes: [
          { nom: 'Lire', texte: 'void afficher(Compte c) : une copie suffit' },
          { nom: 'Modifier', texte: 'void deposer(Compte *c, …) : il faut l\'adresse' },
        ],
        narration: "Pour seulement lire une structure, on peut la passer par valeur : la fonction reçoit une copie. Pour la modifier, il faut passer son adresse.",
      },
      {
        type: 'code',
        titre: 'La flèche',
        lignes: ['void deposer(Compte *c, float m) {', '    c->solde += m;', '}'],
        etapes: [
          { ligne: 1, variables: { 'c->solde': '50000 → 70000' }, note: 'c->solde = (*c).solde' },
        ],
        narration: "Avec un pointeur sur structure, on accède aux champs avec une flèche : c flèche solde, qui est une écriture plus simple de étoile c, point solde.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Passer une structure par valeur' },
    {
      type: 'texte',
      contenu:
        "Une structure se passe à une fonction comme une variable simple : **par valeur**, la fonction reçoit une **copie** de toute la structure. C'est parfait pour une fonction qui **lit** seulement les champs (affichage, calcul), mais une modification ne serait pas visible dans main.",
    },
    {
      type: 'c',
      titre: 'Afficher et calculer à partir d\'une structure',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char titulaire[30];
    float solde;
} Compte;

void afficher(Compte c) {
    printf("%s : %.0f F\\n", c.titulaire, c.solde);
}

float interets(Compte c, float taux) {
    return c.solde * taux / 100;
}

int main() {
    Compte cpt;
    strcpy(cpt.titulaire, "DIALLO Fatou");
    cpt.solde = 250000;
    afficher(cpt);
    printf("Interets annuels a 3,5 %% : %.0f F\\n", interets(cpt, 3.5));
    return 0;
}`,
    },

    { type: 'titre', contenu: '2. Modifier une structure : pointeur et flèche' },
    {
      type: 'texte',
      contenu:
        "Pour qu'une fonction **modifie** une structure, on lui passe son **adresse** (`&cpt`) et le paramètre est un **pointeur** (`Compte *c`). Pour accéder à un champ, on pourrait écrire `(*c).solde`, mais on utilise une écriture plus simple : la **flèche** `c->solde`. Passer l'adresse évite aussi de copier une grosse structure à chaque appel.",
    },
    {
      type: 'tableau',
      entetes: ['Tu as…', 'Accès au champ', 'Exemple'],
      lignes: [
        ['une structure', 'le point .', 'cpt.solde'],
        ['un pointeur sur structure', 'la flèche ->', 'c->solde   (≡ (*c).solde)'],
      ],
    },
    {
      type: 'c',
      titre: 'Dépôt et retrait sur un compte',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char titulaire[30];
    float solde;
} Compte;

void deposer(Compte *c, float montant) {
    c->solde += montant;
}

int retirer(Compte *c, float montant) {
    if (montant > c->solde) return 0;     /* refusé */
    c->solde -= montant;
    return 1;                             /* accepté */
}

int main() {
    Compte cpt;
    strcpy(cpt.titulaire, "DIALLO Fatou");
    cpt.solde = 50000;

    deposer(&cpt, 20000);
    printf("Apres depot : %.0f F\\n", cpt.solde);
    if (!retirer(&cpt, 100000)) printf("Retrait de 100000 F refuse\\n");
    if (retirer(&cpt, 30000)) printf("Retrait de 30000 F accepte\\n");
    printf("Solde final : %.0f F\\n", cpt.solde);
    return 0;
}`,
      legende: 'Remplace Compte *c par Compte c et c-> par c. dans deposer : le dépôt ne sera plus enregistré.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Point ou flèche ?',
      contenu:
        "La règle est simple : **variable structure → point**, **pointeur sur structure → flèche**. Écrire `c.solde` quand c est un pointeur, ou `cpt->solde` quand cpt est une structure, provoque une erreur de compilation.",
    },

    { type: 'titre', contenu: '3. Renvoyer une structure, tableaux de structures' },
    {
      type: 'texte',
      contenu:
        "Une fonction peut **renvoyer** une structure entière : c'est pratique pour une fonction de **saisie** ou de **création**. Et un tableau de structures se passe comme n'importe quel tableau : `void afficherTous(Produit t[], int n)`. La fonction travaille sur le tableau d'origine.",
    },
    {
      type: 'c',
      titre: 'Un mini-logiciel de stock découpé en fonctions',
      code: `#include <stdio.h>

typedef struct {
    char nom[20];
    int stock;
    float prix;
} Produit;

Produit saisirProduit() {
    Produit p;
    scanf("%s %d %f", p.nom, &p.stock, &p.prix);
    return p;
}

void afficherTous(Produit t[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("%-10s stock %3d   %6.0f F\\n", t[i].nom, t[i].stock, t[i].prix);
    }
}

float valeurStock(Produit t[], int n) {
    int i;
    float total = 0;
    for (i = 0; i < n; i++) total += t[i].stock * t[i].prix;
    return total;
}

void vendre(Produit *p, int quantite) {
    if (quantite <= p->stock) p->stock -= quantite;
}

int main() {
    Produit magasin[10];
    int n = 3, i;
    for (i = 0; i < n; i++) magasin[i] = saisirProduit();

    vendre(&magasin[1], 4);           /* on vend 4 sacs de sucre */
    afficherTous(magasin, n);
    printf("Valeur du stock : %.0f F\\n", valeurStock(magasin, n));
    return 0;
}`,
      entree: 'Riz 20 4500\nSucre 15 800\nHuile 12 1500',
      legende: 'main tient en quelques lignes lisibles : saisir, vendre, afficher, calculer. Chaque fonction fait une seule chose.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Par valeur `f(Compte c)` : copie, pour **lire** seulement.',
        'Par adresse `f(Compte *c)` + appel `f(&cpt)` : pour **modifier**.',
        'Pointeur sur structure → **flèche** : `c->solde` ≡ `(*c).solde`.',
        'Une fonction peut renvoyer une structure : `Produit saisirProduit()`.',
        'Tableau de structures en paramètre : `Produit t[], int n`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Dans void f(Etudiant *e), comment modifier la moyenne ?',
      options: ['e.moyenne = 12;', 'e->moyenne = 12;', '*e.moyenne = 12;'],
      bonneReponse: 1,
      explication: 'e est un pointeur : on utilise la flèche. (*e).moyenne marcherait aussi, mais *e.moyenne est faux à cause de la priorité des opérateurs.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion des locations d\'un loueur de voitures',
      enonce:
        "Un loueur de voitures à Abidjan gère son parc. Une voiture a : une immatriculation, une marque, un prix de location par jour et un état (1 = disponible, 0 = louée).",
      questions: [
        'Définis le type Voiture.',
        'Écris la procédure louer(Voiture *v) qui marque la voiture comme louée si elle est disponible, et affiche un message sinon.',
        'Écris la fonction float prixLocation(Voiture v, int jours) : au-delà de 7 jours, 15 % de réduction sur le total.',
        'Écris la fonction int nbDisponibles(Voiture parc[], int n).',
        'Pourquoi louer reçoit-elle un pointeur, et prixLocation une copie ?',
      ],
      langage: 'texte',
      solution: `1. typedef struct {
       char immat[12];
       char marque[20];
       float prixJour;
       int disponible;     /* 1 = disponible, 0 = louée */
   } Voiture;

2. void louer(Voiture *v) {
       if (v->disponible) {
           v->disponible = 0;
           printf("%s louee\\n", v->immat);
       } else {
           printf("%s deja louee\\n", v->immat);
       }
   }

3. float prixLocation(Voiture v, int jours) {
       float total = v.prixJour * jours;
       if (jours > 7) total = total * 0.85;
       return total;
   }

4. int nbDisponibles(Voiture parc[], int n) {
       int i, nb = 0;
       for (i = 0; i < n; i++) {
           if (parc[i].disponible) nb++;
       }
       return nb;
   }

5. louer MODIFIE la voiture (champ disponible) : elle a besoin de son
   adresse, sinon elle modifierait une copie. prixLocation ne fait que
   LIRE prixJour : une copie suffit. (Appels : louer(&parc[i]);
   prixLocation(parc[i], 10);)`,
      explication: "La question 5 revient dans presque tous les sujets avec des structures : justifier le choix entre passage par valeur et passage par adresse.",
    },
  ],
  exercice: {
    id: 'c-compte-bancaire',
    titre: 'Le compte bancaire',
    consigne:
      'Complète deposer et retirer (refus si le solde est insuffisant, la fonction renvoie alors 0). Le test tape le solde initial 50000, un dépôt de 20000 puis un retrait de 80000. On attend « Apres depot : 70000 F », « Retrait refuse » et « Solde final : 70000 F ».',
    langage: 'c',
    entree: '50000 20000 80000',
    codeDepart: `#include <stdio.h>

typedef struct {
    float solde;
} Compte;

void deposer(Compte *c, float montant) {
    // Ajoute le montant au solde
}

int retirer(Compte *c, float montant) {
    // Renvoie 0 si le solde est insuffisant, sinon retire et renvoie 1
    return 1;
}

int main() {
    Compte cpt;
    float depot, retrait;
    scanf("%f %f %f", &cpt.solde, &depot, &retrait);
    deposer(&cpt, depot);
    printf("Apres depot : %.0f F\\n", cpt.solde);
    if (retirer(&cpt, retrait)) printf("Retrait accepte\\n");
    else printf("Retrait refuse\\n");
    printf("Solde final : %.0f F\\n", cpt.solde);
    return 0;
}`,
    sortieAttendue: ['Apres depot : 70000 F', 'Retrait refuse', 'Solde final : 70000 F'],
    indice: 'Dans deposer : c->solde += montant; Dans retirer : if (montant > c->solde) return 0; puis c->solde -= montant; return 1;',
    solution: `#include <stdio.h>

typedef struct {
    float solde;
} Compte;

void deposer(Compte *c, float montant) {
    c->solde += montant;
}

int retirer(Compte *c, float montant) {
    if (montant > c->solde) return 0;
    c->solde -= montant;
    return 1;
}

int main() {
    Compte cpt;
    float depot, retrait;
    scanf("%f %f %f", &cpt.solde, &depot, &retrait);
    deposer(&cpt, depot);
    printf("Apres depot : %.0f F\\n", cpt.solde);
    if (retirer(&cpt, retrait)) printf("Retrait accepte\\n");
    else printf("Retrait refuse\\n");
    printf("Solde final : %.0f F\\n", cpt.solde);
    return 0;
}`,
  },
}

export const leconsStructuresC: Lecon[] = [lecon1, lecon2, lecon3]
