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
  ]
}
