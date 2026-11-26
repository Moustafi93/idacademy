// Fichier généré par « npm run premium » : ne pas modifier à la main.
import type { LeconMeta } from '../types'

export const META_PREMIUM: Record<string, LeconMeta[]> = {
  "base-de-donnees/requetes-select": [
    {
      "slug": "projection-et-tri",
      "titre": "SELECT : choisir les colonnes et trier",
      "duree": "25 min",
      "objectifs": [
        "Écrire une requête SELECT … FROM …",
        "Choisir les colonnes à afficher (projection)",
        "Renommer une colonne avec AS et faire des calculs",
        "Supprimer les doublons avec DISTINCT et trier avec ORDER BY"
      ],
      "exercice": {
        "id": "sql-tri-etudiants",
        "titre": "L'annuaire des étudiants",
        "langage": "sql"
      }
    },
    {
      "slug": "filtrer-avec-where",
      "titre": "WHERE : filtrer les lignes",
      "duree": "30 min",
      "objectifs": [
        "Filtrer les lignes avec WHERE et les opérateurs de comparaison",
        "Combiner des conditions avec AND, OR, NOT et des parenthèses",
        "Utiliser BETWEEN, IN et LIKE",
        "Tester les valeurs absentes avec IS NULL"
      ],
      "exercice": {
        "id": "sql-nes-en-2005",
        "titre": "Les étudiants nés en 2005",
        "langage": "sql"
      }
    },
    {
      "slug": "fonctions-d-agregation",
      "titre": "Les fonctions d'agrégation : compter, additionner, calculer une moyenne",
      "duree": "25 min",
      "objectifs": [
        "Utiliser COUNT, SUM, AVG, MIN et MAX",
        "Combiner une fonction d'agrégation avec WHERE",
        "Arrondir un résultat avec ROUND",
        "Distinguer COUNT(*), COUNT(colonne) et COUNT(DISTINCT colonne)"
      ],
      "exercice": {
        "id": "sql-stats-algo",
        "titre": "Les statistiques d'algorithmique",
        "langage": "sql"
      }
    }
  ],
  "base-de-donnees/jointures-et-regroupements": [
    {
      "slug": "jointure-interne",
      "titre": "La jointure interne : relier plusieurs tables",
      "duree": "30 min",
      "objectifs": [
        "Comprendre pourquoi on a besoin d'une jointure",
        "Écrire une jointure avec INNER JOIN … ON",
        "Utiliser des alias de tables",
        "Joindre trois tables ou plus"
      ],
      "exercice": {
        "id": "sql-releve-ida",
        "titre": "Le relevé de notes de la filière IDA",
        "langage": "sql"
      }
    },
    {
      "slug": "jointure-externe",
      "titre": "La jointure externe : garder les lignes sans correspondance",
      "duree": "25 min",
      "objectifs": [
        "Comprendre ce que la jointure interne fait disparaître",
        "Écrire une jointure externe avec LEFT JOIN",
        "Trouver les lignes « sans correspondance » avec IS NULL",
        "Placer correctement une condition dans ON ou dans WHERE"
      ],
      "exercice": {
        "id": "sql-sans-note-bd",
        "titre": "Les étudiants sans note de BD",
        "langage": "sql"
      }
    },
    {
      "slug": "group-by-et-having",
      "titre": "GROUP BY et HAVING : calculer par groupe",
      "duree": "30 min",
      "objectifs": [
        "Regrouper les lignes avec GROUP BY",
        "Respecter la règle des colonnes du SELECT",
        "Filtrer les groupes avec HAVING",
        "Calculer une moyenne pondérée par étudiant"
      ],
      "exercice": {
        "id": "sql-effectif-filiere",
        "titre": "L'effectif de chaque filière",
        "langage": "sql"
      }
    }
  ],
  "langages-pascal-et-c/conditions-et-boucles": [
    {
      "slug": "les-conditions-en-c",
      "titre": "Les conditions : if, else if, else",
      "duree": "35 min",
      "objectifs": [
        "Écrire une condition avec if et else",
        "Utiliser les opérateurs de comparaison et les opérateurs logiques && || !",
        "Enchaîner plusieurs cas avec else if",
        "Traduire Si … Alors … Sinon en Pascal et en C"
      ],
      "exercice": {
        "id": "c-mention",
        "titre": "La mention de l'étudiant",
        "langage": "c"
      }
    },
    {
      "slug": "le-choix-multiple-switch",
      "titre": "Le choix multiple : switch",
      "duree": "25 min",
      "objectifs": [
        "Écrire un choix multiple avec switch, case et default",
        "Comprendre le rôle indispensable de break",
        "Construire un menu de programme",
        "Traduire Selon … Faire en Pascal (case … of) et en C"
      ],
      "exercice": {
        "id": "c-jour-semaine",
        "titre": "Le jour de la semaine",
        "langage": "c"
      }
    },
    {
      "slug": "les-boucles-en-c",
      "titre": "Les boucles : for, while, do … while",
      "duree": "40 min",
      "objectifs": [
        "Répéter des instructions avec for, while et do … while",
        "Choisir la bonne boucle selon la situation",
        "Utiliser un compteur et un accumulateur (somme, moyenne)",
        "Contrôler une saisie et éviter les boucles infinies"
      ],
      "exercice": {
        "id": "c-moyenne-classe",
        "titre": "La moyenne de la classe",
        "langage": "c"
      }
    }
  ],
  "langages-pascal-et-c/tableaux-et-chaines": [
    {
      "slug": "les-tableaux-en-c",
      "titre": "Les tableaux à une dimension",
      "duree": "35 min",
      "objectifs": [
        "Déclarer et initialiser un tableau en C et en Pascal",
        "Accéder à une case par son indice (qui commence à 0 en C)",
        "Parcourir un tableau avec une boucle for",
        "Calculer une somme, une moyenne, un maximum"
      ],
      "exercice": {
        "id": "c-meilleure-note",
        "titre": "La meilleure note",
        "langage": "c"
      }
    },
    {
      "slug": "rechercher-et-trier",
      "titre": "Rechercher et trier dans un tableau",
      "duree": "40 min",
      "objectifs": [
        "Rechercher une valeur dans un tableau (recherche séquentielle)",
        "Échanger deux cases avec une variable temporaire",
        "Trier un tableau par sélection et par la méthode des bulles",
        "Faire la trace d'un tri, comme au BTS"
      ],
      "exercice": {
        "id": "c-tri-croissant",
        "titre": "Trier une liste de prix",
        "langage": "c"
      }
    },
    {
      "slug": "les-tableaux-a-deux-dimensions",
      "titre": "Les tableaux à deux dimensions (matrices)",
      "duree": "30 min",
      "objectifs": [
        "Déclarer une matrice : lignes et colonnes",
        "Parcourir une matrice avec deux boucles imbriquées",
        "Calculer des totaux par ligne et par colonne"
      ],
      "exercice": {
        "id": "c-moyennes-etudiants",
        "titre": "La moyenne de chaque étudiant",
        "langage": "c"
      }
    },
    {
      "slug": "les-chaines-de-caracteres",
      "titre": "Les chaînes de caractères",
      "duree": "35 min",
      "objectifs": [
        "Comprendre qu'une chaîne est un tableau de char terminé par \\0",
        "Lire une chaîne avec scanf, gets et fgets",
        "Utiliser string.h : strlen, strcpy, strcat, strcmp",
        "Parcourir une chaîne caractère par caractère"
      ],
      "exercice": {
        "id": "c-mot-majuscules",
        "titre": "Longueur et majuscules",
        "langage": "c"
      }
    }
  ],
  "langages-pascal-et-c/fonctions-et-procedures": [
    {
      "slug": "definir-et-appeler-une-fonction",
      "titre": "Définir et appeler une fonction",
      "duree": "35 min",
      "objectifs": [
        "Comprendre à quoi sert une fonction (découper, réutiliser)",
        "Écrire une fonction : type de retour, nom, paramètres, return",
        "Appeler une fonction et utiliser la valeur renvoyée",
        "Écrire un prototype et traduire FONCTION en Pascal et en C"
      ],
      "exercice": {
        "id": "c-fonction-max3",
        "titre": "Le maximum de trois nombres",
        "langage": "c"
      }
    },
    {
      "slug": "procedures-parametres-et-portee",
      "titre": "Procédures, passage des paramètres et portée",
      "duree": "40 min",
      "objectifs": [
        "Écrire une procédure (fonction void) en C et en Pascal",
        "Comprendre le passage par valeur : la fonction travaille sur une copie",
        "Modifier une variable de l'appelant : passage par adresse (C) et var (Pascal)",
        "Distinguer variables locales et variables globales"
      ],
      "exercice": {
        "id": "c-nombres-premiers",
        "titre": "Les nombres premiers",
        "langage": "c"
      }
    },
    {
      "slug": "fonctions-tableaux-et-recursivite",
      "titre": "Fonctions et tableaux, récursivité",
      "duree": "40 min",
      "objectifs": [
        "Passer un tableau ou une chaîne en paramètre",
        "Découper un programme complet en fonctions (saisie, calcul, affichage)",
        "Comprendre une fonction récursive : cas de base et appel récursif"
      ],
      "exercice": {
        "id": "c-fonctions-tableau",
        "titre": "Des fonctions sur un tableau",
        "langage": "c"
      }
    }
  ],
  "langages-pascal-et-c/les-pointeurs": [
    {
      "slug": "adresses-et-pointeurs",
      "titre": "Adresses et pointeurs",
      "duree": "35 min",
      "objectifs": [
        "Comprendre qu'une variable occupe une case mémoire qui a une adresse",
        "Obtenir une adresse avec & et déclarer un pointeur avec *",
        "Lire et modifier une variable à travers un pointeur (*p)",
        "Connaître NULL et les pointeurs en Pascal (^, @)"
      ],
      "exercice": {
        "id": "c-pointeur-stock",
        "titre": "Mettre à jour le stock par pointeur",
        "langage": "c"
      }
    },
    {
      "slug": "pointeurs-et-tableaux",
      "titre": "Pointeurs, tableaux et chaînes",
      "duree": "35 min",
      "objectifs": [
        "Comprendre que le nom d'un tableau est l'adresse de sa première case",
        "Parcourir un tableau avec un pointeur : *(p + i) et p++",
        "Parcourir une chaîne avec un pointeur jusqu'au \\0"
      ],
      "exercice": {
        "id": "c-compter-lettre",
        "titre": "Compter une lettre avec un pointeur",
        "langage": "c"
      }
    },
    {
      "slug": "pointeurs-et-fonctions",
      "titre": "Pointeurs et fonctions",
      "duree": "35 min",
      "objectifs": [
        "Renvoyer plusieurs résultats grâce à des paramètres pointeurs",
        "Écrire des fonctions sur les tableaux avec des pointeurs",
        "Renvoyer un pointeur et éviter le piège de la variable locale"
      ],
      "exercice": {
        "id": "c-stats-pointeurs",
        "titre": "Minimum, maximum et moyenne",
        "langage": "c"
      }
    }
  ],
  "langages-pascal-et-c/les-structures": [
    {
      "slug": "definir-une-structure",
      "titre": "Définir et utiliser une structure",
      "duree": "35 min",
      "objectifs": [
        "Comprendre à quoi sert une structure (regrouper des données liées)",
        "Définir une structure, déclarer une variable et accéder aux champs avec le point",
        "Simplifier l'écriture avec typedef",
        "Imbriquer des structures et traduire en Pascal (record)"
      ],
      "exercice": {
        "id": "c-structure-article",
        "titre": "La fiche d'un article",
        "langage": "c"
      }
    },
    {
      "slug": "tableaux-de-structures",
      "titre": "Les tableaux de structures",
      "duree": "40 min",
      "objectifs": [
        "Déclarer un tableau de structures",
        "Saisir et afficher une liste (étudiants, produits, clients)",
        "Rechercher, compter et trouver le meilleur selon un champ",
        "Trier un tableau de structures selon un champ"
      ],
      "exercice": {
        "id": "c-major-classe",
        "titre": "Le major de la classe",
        "langage": "c"
      }
    },
    {
      "slug": "structures-et-fonctions",
      "titre": "Structures et fonctions",
      "duree": "40 min",
      "objectifs": [
        "Passer une structure à une fonction, par valeur ou par adresse",
        "Utiliser l'opérateur flèche -> avec un pointeur sur structure",
        "Écrire une fonction qui renvoie une structure",
        "Organiser un petit logiciel de gestion avec des fonctions"
      ],
      "exercice": {
        "id": "c-compte-bancaire",
        "titre": "Le compte bancaire",
        "langage": "c"
      }
    }
  ],
  "langages-pascal-et-c/les-fichiers": [
    {
      "slug": "ecrire-et-lire-un-fichier-texte",
      "titre": "Écrire et lire un fichier texte",
      "duree": "40 min",
      "objectifs": [
        "Comprendre pourquoi on enregistre des données dans un fichier",
        "Ouvrir un fichier avec fopen et le bon mode (r, w, a), puis le fermer avec fclose",
        "Écrire avec fprintf et lire avec fscanf ou fgets jusqu'à la fin du fichier",
        "Vérifier qu'un fichier s'est bien ouvert, et traduire en Pascal"
      ],
      "exercice": {
        "id": "c-fichier-notes",
        "titre": "Enregistrer puis relire des notes",
        "langage": "c"
      }
    },
    {
      "slug": "traitements-sur-les-fichiers-texte",
      "titre": "Traitements sur les fichiers texte",
      "duree": "35 min",
      "objectifs": [
        "Ajouter des lignes à un fichier existant (journal, historique)",
        "Rechercher, compter et filtrer les lignes d'un fichier",
        "Lire un fichier CSV (champs séparés par des points-virgules)",
        "Copier un fichier caractère par caractère"
      ],
      "exercice": {
        "id": "c-journal-ventes",
        "titre": "Le journal des ventes",
        "langage": "c"
      }
    },
    {
      "slug": "fichiers-binaires-et-structures",
      "titre": "Fichiers binaires et structures",
      "duree": "40 min",
      "objectifs": [
        "Distinguer fichier texte et fichier binaire",
        "Enregistrer et relire des structures avec fwrite et fread",
        "Accéder directement au n-ième enregistrement avec fseek",
        "Modifier un enregistrement sans réécrire tout le fichier"
      ],
      "exercice": {
        "id": "c-fichier-binaire",
        "titre": "Lire une fiche par accès direct",
        "langage": "c"
      }
    }
  ],
  "langages-pascal-et-c/allocation-dynamique": [
    {
      "slug": "malloc-et-free",
      "titre": "Réserver et libérer la mémoire : malloc et free",
      "duree": "35 min",
      "objectifs": [
        "Comprendre la différence entre allocation statique et dynamique",
        "Réserver de la mémoire avec malloc et sizeof, puis la libérer avec free",
        "Créer un tableau dont la taille est connue seulement à l'exécution",
        "Utiliser calloc et realloc, et connaître new / dispose en Pascal"
      ],
      "exercice": {
        "id": "c-tableau-dynamique",
        "titre": "Un tableau de prix dynamique",
        "langage": "c"
      }
    },
    {
      "slug": "les-listes-chainees",
      "titre": "Les listes chaînées",
      "duree": "45 min",
      "objectifs": [
        "Comprendre le principe d'une liste chaînée (maillons reliés par des pointeurs)",
        "Définir un maillon et ajouter un élément en tête ou en fin de liste",
        "Parcourir une liste pour afficher, compter, rechercher",
        "Supprimer un élément et libérer toute la liste"
      ],
      "exercice": {
        "id": "c-liste-chainee",
        "titre": "Longueur et somme d'une liste",
        "langage": "c"
      }
    },
    {
      "slug": "piles-et-files",
      "titre": "Les piles et les files",
      "duree": "35 min",
      "objectifs": [
        "Distinguer une pile (dernier entré, premier sorti) et une file (premier entré, premier sorti)",
        "Implémenter une pile avec une liste chaînée : empiler, dépiler, sommet",
        "Implémenter une file : enfiler, défiler",
        "Reconnaître les situations qui utilisent une pile ou une file"
      ],
      "exercice": {
        "id": "c-pile-inverse",
        "titre": "Inverser une suite avec une pile",
        "langage": "c"
      }
    }
  ],
  "algorithmique/les-tableaux": [
    {
      "slug": "declarer-et-parcourir-un-tableau",
      "titre": "Déclarer et parcourir un tableau",
      "duree": "30 min",
      "objectifs": [
        "Comprendre l'intérêt d'un tableau par rapport à de nombreuses variables",
        "Déclarer un tableau et accéder à un élément par son indice",
        "Remplir et afficher un tableau avec une boucle Pour",
        "Traduire un tableau en JavaScript (indices à partir de 0)"
      ],
      "exercice": {
        "id": "algo-somme-tableau",
        "titre": "Somme et moyenne d'un tableau",
        "langage": "javascript"
      }
    },
    {
      "slug": "traitements-classiques-sur-les-tableaux",
      "titre": "Les traitements classiques : maximum, comptage, recherche",
      "duree": "40 min",
      "objectifs": [
        "Trouver le maximum (ou le minimum) et sa position",
        "Compter les éléments qui vérifient une condition",
        "Rechercher une valeur avec une variable booléenne trouvé",
        "Faire le tableau de déroulement d'un algorithme sur un tableau"
      ],
      "exercice": {
        "id": "algo-meilleure-vente",
        "titre": "Le meilleur jour de vente",
        "langage": "javascript"
      }
    },
    {
      "slug": "tableaux-a-deux-dimensions",
      "titre": "Les tableaux à deux dimensions",
      "duree": "30 min",
      "objectifs": [
        "Déclarer une matrice (lignes et colonnes)",
        "Parcourir une matrice avec deux boucles Pour imbriquées",
        "Calculer des totaux par ligne et par colonne"
      ],
      "exercice": {
        "id": "algo-moyennes-matrice",
        "titre": "La moyenne de chaque étudiant",
        "langage": "javascript"
      }
    }
  ],
  "algorithmique/procedures-et-fonctions": [
    {
      "slug": "les-fonctions",
      "titre": "Les fonctions",
      "duree": "30 min",
      "objectifs": [
        "Comprendre l'intérêt des sous-programmes",
        "Écrire une fonction : paramètres, type du résultat, Retourner",
        "Appeler une fonction et utiliser son résultat",
        "Traduire une fonction en JavaScript"
      ],
      "exercice": {
        "id": "algo-fonction-max3",
        "titre": "Le plus grand de trois nombres",
        "langage": "javascript"
      }
    },
    {
      "slug": "procedures-et-parametres",
      "titre": "Les procédures et le passage des paramètres",
      "duree": "35 min",
      "objectifs": [
        "Écrire et appeler une procédure",
        "Distinguer paramètre en entrée (par valeur) et en entrée/sortie (par variable)",
        "Distinguer variables locales et globales",
        "Choisir entre fonction et procédure"
      ],
      "exercice": {
        "id": "algo-bonus-tableau",
        "titre": "Ajouter un bonus à toutes les notes",
        "langage": "javascript"
      }
    },
    {
      "slug": "decomposer-un-probleme",
      "titre": "Décomposer un problème en sous-programmes",
      "duree": "35 min",
      "objectifs": [
        "Appliquer l'analyse descendante : découper un problème en sous-problèmes",
        "Écrire des sous-programmes qui travaillent sur des tableaux",
        "Organiser un algorithme complet autour d'un menu"
      ],
      "exercice": {
        "id": "algo-fonctions-notes",
        "titre": "Des fonctions sur un tableau de notes",
        "langage": "javascript"
      }
    }
  ],
  "algorithmique/recursivite": [
    {
      "slug": "principe-de-la-recursivite",
      "titre": "Le principe de la récursivité",
      "duree": "35 min",
      "objectifs": [
        "Comprendre ce qu'est un sous-programme récursif",
        "Identifier le cas de base (condition d'arrêt) et le cas général",
        "Faire la trace d'un appel récursif (la pile des appels)",
        "Écrire une fonction récursive en algorithme et en JavaScript"
      ],
      "exercice": {
        "id": "algo-somme-recursive",
        "titre": "La somme de 1 à n en récursif",
        "langage": "javascript"
      }
    },
    {
      "slug": "exemples-classiques-recursifs",
      "titre": "Les algorithmes récursifs classiques",
      "duree": "35 min",
      "objectifs": [
        "Écrire la puissance, le PGCD et la suite de Fibonacci en récursif",
        "Appliquer la récursivité aux nombres (somme des chiffres) et aux chaînes",
        "Écrire une procédure récursive"
      ],
      "exercice": {
        "id": "algo-pgcd-recursif",
        "titre": "Le PGCD par l'algorithme d'Euclide",
        "langage": "javascript"
      }
    },
    {
      "slug": "recursif-ou-iteratif",
      "titre": "Récursif ou itératif ? Les tours de Hanoï",
      "duree": "30 min",
      "objectifs": [
        "Comparer une solution récursive et une solution itérative",
        "Comprendre le coût de certaines récursions (Fibonacci)",
        "Résoudre les tours de Hanoï, un problème naturellement récursif"
      ],
      "exercice": {
        "id": "algo-hanoi",
        "titre": "Les tours de Hanoï",
        "langage": "javascript"
      }
    }
  ],
  "algorithmique/tris-et-recherches": [
    {
      "slug": "tri-par-selection-et-tri-a-bulles",
      "titre": "Le tri par sélection et le tri à bulles",
      "duree": "40 min",
      "objectifs": [
        "Comprendre pourquoi on trie des données",
        "Échanger deux cases d'un tableau",
        "Écrire et dérouler le tri par sélection",
        "Écrire et dérouler le tri à bulles, avec arrêt anticipé"
      ],
      "exercice": {
        "id": "algo-tri-selection",
        "titre": "Programmer le tri par sélection",
        "langage": "javascript"
      }
    },
    {
      "slug": "tri-par-insertion",
      "titre": "Le tri par insertion et la comparaison des tris",
      "duree": "35 min",
      "objectifs": [
        "Écrire et dérouler le tri par insertion",
        "Insérer une valeur dans un tableau déjà trié",
        "Comparer les tris selon le nombre de comparaisons"
      ],
      "exercice": {
        "id": "algo-tri-insertion",
        "titre": "Classer des noms par ordre alphabétique",
        "langage": "javascript"
      }
    },
    {
      "slug": "recherche-dichotomique",
      "titre": "La recherche dichotomique",
      "duree": "35 min",
      "objectifs": [
        "Comprendre le principe de la dichotomie (couper en deux)",
        "Écrire la recherche dichotomique itérative et récursive",
        "Comparer recherche séquentielle et dichotomique"
      ],
      "exercice": {
        "id": "algo-dichotomie",
        "titre": "Programmer la recherche dichotomique",
        "langage": "javascript"
      }
    }
  ],
  "algorithmique/enregistrements-et-fichiers": [
    {
      "slug": "les-enregistrements",
      "titre": "Les enregistrements",
      "duree": "30 min",
      "objectifs": [
        "Comprendre l'intérêt d'un enregistrement (structure)",
        "Déclarer un type enregistrement et ses champs",
        "Accéder aux champs avec le point, saisir et afficher un enregistrement",
        "Imbriquer des enregistrements et les traduire en JavaScript (objets)"
      ],
      "exercice": {
        "id": "algo-enregistrement-article",
        "titre": "La fiche d'un article",
        "langage": "javascript"
      }
    },
    {
      "slug": "tableaux-d-enregistrements",
      "titre": "Les tableaux d'enregistrements",
      "duree": "35 min",
      "objectifs": [
        "Déclarer et parcourir un tableau d'enregistrements",
        "Rechercher, compter et trouver le meilleur selon un champ",
        "Trier un tableau d'enregistrements selon un champ"
      ],
      "exercice": {
        "id": "algo-major-objets",
        "titre": "Le major de la classe",
        "langage": "javascript"
      }
    },
    {
      "slug": "les-fichiers-sequentiels",
      "titre": "Les fichiers séquentiels",
      "duree": "40 min",
      "objectifs": [
        "Comprendre le rôle d'un fichier (conserver les données)",
        "Ouvrir, lire, écrire et fermer un fichier en algorithme",
        "Parcourir un fichier jusqu'à la fin (FDF)",
        "Ajouter, rechercher et mettre à jour des enregistrements dans un fichier"
      ],
      "exercice": {
        "id": "algo-fichier-csv",
        "titre": "Lire un fichier de notes",
        "langage": "javascript"
      }
    }
  ],
  "algorithmique/listes-chainees-piles-et-files": [
    {
      "slug": "pointeurs-et-listes-chainees",
      "titre": "Pointeurs et listes chaînées",
      "duree": "40 min",
      "objectifs": [
        "Comprendre la notion de pointeur en algorithme (^, Nil, Allouer, Libérer)",
        "Comprendre le principe d'une liste chaînée : maillons, tête, Nil",
        "Insérer un élément en tête de liste",
        "Parcourir une liste pour afficher, compter, additionner"
      ],
      "exercice": {
        "id": "algo-liste-longueur-somme",
        "titre": "Longueur et somme d'une liste",
        "langage": "javascript"
      }
    },
    {
      "slug": "operations-sur-les-listes",
      "titre": "Insérer, rechercher et supprimer dans une liste",
      "duree": "40 min",
      "objectifs": [
        "Insérer un élément en fin de liste",
        "Rechercher un élément dans une liste",
        "Supprimer un élément en reliant le précédent au suivant",
        "Insérer dans une liste triée"
      ],
      "exercice": {
        "id": "algo-liste-supprimer",
        "titre": "Supprimer dans une liste",
        "langage": "javascript"
      }
    },
    {
      "slug": "les-piles-et-les-files",
      "titre": "Les piles et les files",
      "duree": "35 min",
      "objectifs": [
        "Distinguer pile (LIFO) et file (FIFO)",
        "Écrire les opérations Empiler, Dépiler, Sommet, EstVide",
        "Écrire les opérations Enfiler et Défiler",
        "Utiliser une pile pour vérifier les parenthèses d'une expression"
      ],
      "exercice": {
        "id": "algo-pile-parentheses",
        "titre": "Vérifier les parenthèses avec une pile",
        "langage": "javascript"
      }
    }
  ],
  "base-de-donnees/algebre-relationnelle": [
    {
      "slug": "selection-et-projection",
      "titre": "Sélection et projection",
      "duree": "30 min",
      "objectifs": [
        "Comprendre le rôle de l'algèbre relationnelle",
        "Appliquer la sélection (σ) pour garder certaines lignes",
        "Appliquer la projection (π) pour garder certaines colonnes",
        "Composer les opérations et les traduire en SQL"
      ],
      "exercice": {
        "id": "sql-algebre-selection-projection",
        "titre": "π nom, prenom (σ ville = 'Abidjan' (ETUDIANT))",
        "langage": "sql"
      }
    },
    {
      "slug": "operations-ensemblistes",
      "titre": "Les opérations ensemblistes",
      "duree": "30 min",
      "objectifs": [
        "Appliquer l'union, l'intersection et la différence à deux relations compatibles",
        "Comprendre le produit cartésien",
        "Traduire ces opérations en SQL (UNION, INTERSECT, EXCEPT)"
      ],
      "exercice": {
        "id": "sql-algebre-difference",
        "titre": "Notés en anglais mais pas en algorithmique",
        "langage": "sql"
      }
    },
    {
      "slug": "jointure-et-division",
      "titre": "La jointure et la division",
      "duree": "40 min",
      "objectifs": [
        "Comprendre la jointure comme produit cartésien suivi d'une sélection",
        "Écrire une jointure naturelle et une jointure avec condition",
        "Comprendre la division (« pour tous »)",
        "Écrire une requête complète en étapes et la traduire en SQL"
      ],
      "exercice": {
        "id": "sql-algebre-jointure",
        "titre": "Jointure : les étudiantes et leur filière",
        "langage": "sql"
      }
    }
  ],
  "base-de-donnees/creer-des-tables-en-sql": [
    {
      "slug": "create-table-et-types",
      "titre": "CREATE TABLE et les types de données",
      "duree": "30 min",
      "objectifs": [
        "Connaître le rôle du LDD (langage de définition des données)",
        "Créer une table avec CREATE TABLE",
        "Choisir les types de données : INT, DECIMAL, VARCHAR, CHAR, DATE",
        "Déclarer une clé primaire, NOT NULL et DEFAULT ; supprimer une table"
      ],
      "exercice": {
        "id": "sql-create-produit",
        "titre": "Créer la table produit",
        "langage": "sql"
      }
    },
    {
      "slug": "cles-etrangeres-et-contraintes",
      "titre": "Clés étrangères et contraintes d'intégrité",
      "duree": "35 min",
      "objectifs": [
        "Déclarer une clé étrangère avec FOREIGN KEY … REFERENCES",
        "Respecter l'ordre de création des tables",
        "Utiliser UNIQUE et CHECK",
        "Comprendre ON DELETE CASCADE et les contraintes d'intégrité"
      ],
      "exercice": {
        "id": "sql-cle-etrangere",
        "titre": "Relier commande à client",
        "langage": "sql"
      }
    },
    {
      "slug": "inserer-et-modifier-la-structure",
      "titre": "Remplir les tables et modifier la structure",
      "duree": "30 min",
      "objectifs": [
        "Insérer des lignes avec INSERT INTO",
        "Comprendre les erreurs d'insertion liées aux contraintes",
        "Modifier la structure d'une table avec ALTER TABLE",
        "Écrire un script complet de création et de remplissage"
      ],
      "exercice": {
        "id": "sql-creer-et-remplir",
        "titre": "Créer et remplir une table",
        "langage": "sql"
      }
    }
  ],
  "base-de-donnees/sous-requetes": [
    {
      "slug": "sous-requetes-dans-where",
      "titre": "Les sous-requêtes dans WHERE",
      "duree": "35 min",
      "objectifs": [
        "Comprendre ce qu'est une sous-requête et dans quel ordre elle s'exécute",
        "Comparer à une valeur calculée par une sous-requête (=, >, <)",
        "Tester l'appartenance à une liste avec IN et NOT IN",
        "Choisir entre sous-requête et jointure"
      ],
      "exercice": {
        "id": "sql-au-dessus-moyenne",
        "titre": "Au-dessus de la moyenne en Algorithmique",
        "langage": "sql"
      }
    },
    {
      "slug": "exists-any-et-all",
      "titre": "EXISTS, NOT EXISTS, ANY et ALL",
      "duree": "35 min",
      "objectifs": [
        "Écrire une sous-requête corrélée avec EXISTS et NOT EXISTS",
        "Connaître ANY et ALL et leurs équivalents avec MIN et MAX",
        "Exprimer une division (« tous ») avec une double négation"
      ],
      "exercice": {
        "id": "sql-not-exists",
        "titre": "Les étudiants sans note en Algorithmique",
        "langage": "sql"
      }
    },
    {
      "slug": "sous-requetes-correlees-et-dans-from",
      "titre": "Sous-requêtes corrélées, dans SELECT et dans FROM",
      "duree": "35 min",
      "objectifs": [
        "Comparer chaque ligne à un calcul sur son propre groupe (sous-requête corrélée)",
        "Placer une sous-requête dans SELECT pour calculer une colonne",
        "Utiliser une sous-requête dans FROM (table dérivée) et dans HAVING"
      ],
      "exercice": {
        "id": "sql-major-par-matiere",
        "titre": "Le major de chaque matière",
        "langage": "sql"
      }
    }
  ],
  "base-de-donnees/mises-a-jour-contraintes-et-vues": [
    {
      "slug": "insert-update-et-delete",
      "titre": "INSERT, UPDATE et DELETE",
      "duree": "35 min",
      "objectifs": [
        "Ajouter des lignes avec INSERT INTO … VALUES et INSERT INTO … SELECT",
        "Modifier des lignes avec UPDATE … SET … WHERE",
        "Supprimer des lignes avec DELETE FROM … WHERE",
        "Éviter les erreurs graves : UPDATE ou DELETE sans WHERE"
      ],
      "exercice": {
        "id": "sql-update-delete",
        "titre": "Corriger les notes",
        "langage": "sql"
      }
    },
    {
      "slug": "contraintes-d-integrite-et-alter-table",
      "titre": "Contraintes d'intégrité et ALTER TABLE",
      "duree": "35 min",
      "objectifs": [
        "Distinguer les trois grandes familles de contraintes d'intégrité",
        "Choisir le comportement d'une clé étrangère : ON DELETE CASCADE, SET NULL ou refus",
        "Modifier la structure d'une table existante avec ALTER TABLE",
        "Supprimer une table avec DROP TABLE dans le bon ordre"
      ],
      "exercice": {
        "id": "sql-on-delete-cascade",
        "titre": "Supprimer un client et ses commandes",
        "langage": "sql"
      }
    },
    {
      "slug": "vues-droits-et-transactions",
      "titre": "Les vues, les droits et les transactions",
      "duree": "35 min",
      "objectifs": [
        "Créer et interroger une vue avec CREATE VIEW",
        "Expliquer l'intérêt d'une vue : simplicité et sécurité",
        "Donner et retirer des droits avec GRANT et REVOKE",
        "Regrouper des opérations dans une transaction (COMMIT, ROLLBACK)"
      ],
      "exercice": {
        "id": "sql-creer-vue",
        "titre": "La vue des résultats",
        "langage": "sql"
      }
    }
  ]
}
