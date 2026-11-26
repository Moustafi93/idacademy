import type { Lecon } from '../types'

/*
 * Langages Pascal et C — Chapitre 8 : Les fichiers (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 *
 * Dans le navigateur, les fichiers sont créés sur un disque virtuel vide à chaque
 * exécution : un programme écrit puis relit ses fichiers pendant la même exécution.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'ecrire-et-lire-un-fichier-texte',
  titre: 'Écrire et lire un fichier texte',
  duree: '40 min',
  objectifs: [
    'Comprendre pourquoi on enregistre des données dans un fichier',
    'Ouvrir un fichier avec fopen et le bon mode (r, w, a), puis le fermer avec fclose',
    'Écrire avec fprintf et lire avec fscanf ou fgets jusqu\'à la fin du fichier',
    'Vérifier qu\'un fichier s\'est bien ouvert, et traduire en Pascal',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les fichiers texte', sousTitre: 'Le résumé en 2 minutes', narration: 'Écrire et lire un fichier texte en C, en deux minutes.' },
      {
        type: 'points',
        titre: 'Pourquoi des fichiers ?',
        points: ['Les variables disparaissent à la fin du programme', 'Un fichier reste sur le disque', 'On retrouve ses données au prochain lancement'],
        narration: "Les variables sont en mémoire vive : elles disparaissent quand le programme se termine. Un fichier, lui, est enregistré sur le disque : on retrouve les données au prochain lancement.",
      },
      {
        type: 'points',
        titre: 'Les 3 étapes',
        points: ['1. Ouvrir : f = fopen("notes.txt", "w");', '2. Écrire ou lire : fprintf / fscanf', '3. Fermer : fclose(f);'],
        narration: "Travailler avec un fichier se fait toujours en trois étapes : on l'ouvre avec fopen, on écrit ou on lit, puis on le ferme avec fclose.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des fichiers ?' },
    {
      type: 'texte',
      contenu:
        "Jusqu'ici, toutes les données (notes, stocks, soldes) étaient rangées dans des **variables**, en **mémoire vive** (RAM). Quand le programme se termine ou que l'ordinateur s'éteint, elles sont **perdues**. Pour les conserver, on les enregistre dans un **fichier** sur le **disque** : c'est ce que fait n'importe quel logiciel de gestion. Un fichier **texte** contient des caractères lisibles (on peut l'ouvrir avec le Bloc-notes) ; un fichier **binaire** contient les octets bruts de la mémoire (leçon 3).",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "La mémoire vive, c'est le **tableau noir** de la salle de classe : pratique et rapide, mais effacé à la fin du cours. Le fichier, c'est le **cahier** : on y recopie ce qu'il faut garder, et on le rouvre au cours suivant.",
    },

    { type: 'titre', contenu: '2. Ouvrir et fermer un fichier' },
    {
      type: 'texte',
      contenu:
        "En C, un fichier ouvert est manipulé à travers un **pointeur de type FILE** (défini dans stdio.h). `fopen(nom, mode)` ouvre le fichier et renvoie ce pointeur, ou **NULL** si l'ouverture échoue (fichier introuvable, droits insuffisants, disque plein…). Il faut **toujours** tester ce résultat. À la fin, `fclose(f)` ferme le fichier et enregistre réellement les données sur le disque.",
    },
    {
      type: 'tableau',
      titre: 'Les modes d\'ouverture',
      entetes: ['Mode', 'Pour…', 'Si le fichier existe', 'S\'il n\'existe pas'],
      lignes: [
        ['"r"', 'lire (read)', 'on lit depuis le début', 'échec : fopen renvoie NULL'],
        ['"w"', 'écrire (write)', 'son contenu est EFFACÉ', 'il est créé'],
        ['"a"', 'ajouter à la fin (append)', 'on écrit après le contenu existant', 'il est créé'],
        ['"r+"', 'lire et modifier', 'on lit et on écrit', 'échec'],
      ],
      legende: 'Attention au mode "w" : il efface tout le fichier existant. Pour ajouter des lignes à un journal ou à une liste, on utilise "a".',
    },
    {
      type: 'code',
      langage: 'c',
      titre: 'Le modèle à retenir',
      code: `FILE *f;

f = fopen("clients.txt", "w");
if (f == NULL) {
    printf("Impossible d'ouvrir le fichier\\n");
    return 1;                 /* on arrête le programme */
}
/* … écrire ou lire … */
fclose(f);`,
    },

    { type: 'titre', contenu: '3. Écrire avec fprintf' },
    {
      type: 'texte',
      contenu:
        "**fprintf** s'utilise exactement comme printf, avec un **premier argument en plus** : le fichier. `fprintf(f, \"%s %.2f\\n\", nom, moyenne);` écrit la ligne dans le fichier au lieu de l'écran. Bonne habitude : une fiche par ligne, les champs séparés par un espace (ou un point-virgule).",
    },
    {
      type: 'c',
      titre: 'Enregistrer les notes d\'une classe',
      code: `#include <stdio.h>

int main() {
    FILE *f;
    char nom[30];
    float note;
    int n, i;

    f = fopen("notes.txt", "w");
    if (f == NULL) {
        printf("Erreur d'ouverture\\n");
        return 1;
    }
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%s %f", nom, &note);
        fprintf(f, "%s %.2f\\n", nom, note);    /* une ligne par étudiant */
    }
    fclose(f);
    printf("%d etudiants enregistres dans notes.txt\\n", n);
    return 0;
}`,
      entree: '3\nAwa 13.5\nSerge 9.75\nAli 15',
      legende: 'Sur un vrai ordinateur, le fichier notes.txt apparaît dans le dossier du programme : ouvre-le avec le Bloc-notes, tu verras les 3 lignes.',
    },

    { type: 'titre', contenu: '4. Lire avec fscanf et fgets' },
    {
      type: 'texte',
      contenu:
        "**fscanf** lit le fichier comme scanf lit le clavier. Elle renvoie le **nombre de valeurs lues** : quand elle arrive à la fin du fichier, elle en lit moins (ou renvoie **EOF**). On lit donc **tant que** fscanf réussit à lire toutes les valeurs attendues. **fgets** lit une **ligne entière** (espaces compris) et renvoie NULL à la fin du fichier.",
    },
    {
      type: 'c',
      titre: 'Écrire puis relire le fichier',
      code: `#include <stdio.h>

int main() {
    FILE *f;
    char nom[30];
    float note, somme = 0;
    int nb = 0;

    /* 1. Écriture */
    f = fopen("notes.txt", "w");
    fprintf(f, "Awa 13.5\\nSerge 9.75\\nAli 15\\nMariam 11.25\\n");
    fclose(f);

    /* 2. Lecture jusqu'à la fin du fichier */
    f = fopen("notes.txt", "r");
    if (f == NULL) return 1;
    while (fscanf(f, "%s %f", nom, &note) == 2) {     /* 2 valeurs lues ? */
        printf("%-8s %.2f\\n", nom, note);
        somme += note;
        nb++;
    }
    fclose(f);
    printf("Moyenne de %d etudiants : %.2f\\n", nb, somme / nb);
    return 0;
}`,
      legende: "La boucle s'arrête toute seule à la fin du fichier, quel que soit le nombre de lignes : on n'a pas besoin de connaître ce nombre à l'avance.",
    },
    {
      type: 'c',
      titre: 'Lire ligne par ligne avec fgets',
      code: `#include <stdio.h>

int main() {
    FILE *f;
    char ligne[100];
    int num = 0;

    f = fopen("adresses.txt", "w");
    fprintf(f, "Pharmacie du Plateau, Avenue Chardy\\n");
    fprintf(f, "Boutique Grace, Rue 12 Cocody\\n");
    fclose(f);

    f = fopen("adresses.txt", "r");
    while (fgets(ligne, 100, f) != NULL) {
        num++;
        printf("%d. %s", num, ligne);     /* ligne contient déjà le \\n */
    }
    fclose(f);
    return 0;
}`,
      legende: "fgets lit les espaces (contrairement à fscanf avec %s) et garde le \\n de fin de ligne : c'est pour cela qu'il n'y a pas de \\n dans le printf.",
    },
    {
      type: 'tableau',
      titre: 'Les mêmes opérations en Pascal',
      entetes: ['Opération', 'Pascal', 'C'],
      lignes: [
        ['Déclarer', 'f : text;', 'FILE *f;'],
        ['Associer et ouvrir en écriture', "assign(f, 'notes.txt'); rewrite(f);", 'f = fopen("notes.txt", "w");'],
        ['Ouvrir en lecture', "assign(f, 'notes.txt'); reset(f);", 'f = fopen("notes.txt", "r");'],
        ['Ouvrir en ajout', "assign(f, 'notes.txt'); append(f);", 'f = fopen("notes.txt", "a");'],
        ['Écrire une ligne', 'writeln(f, nom, \' \', note:0:2);', 'fprintf(f, "%s %.2f\\n", nom, note);'],
        ['Lire une ligne', 'readln(f, ligne);', 'fgets(ligne, 100, f);'],
        ['Fin du fichier ?', 'while not eof(f) do', 'while (fscanf(…) == 2) ou fgets(…) != NULL'],
        ['Fermer', 'close(f);', 'fclose(f);'],
      ],
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`FILE *f = fopen("nom.txt", "mode");` puis **tester** `if (f == NULL)`.',
        'Modes : `"r"` lire, `"w"` écrire (efface), `"a"` ajouter à la fin.',
        '`fprintf(f, …)` écrit, `fscanf(f, …)` lit des valeurs, `fgets(ligne, taille, f)` lit une ligne.',
        'Boucle de lecture : `while (fscanf(f, "%s %f", nom, &note) == 2)`.',
        'Toujours `fclose(f);` à la fin.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quel mode faut-il pour ajouter une vente à la fin d\'un fichier ventes.txt sans effacer les ventes déjà enregistrées ?',
      options: ['"w"', '"r"', '"a"'],
      bonneReponse: 2,
      explication: '"a" (append) ajoute à la fin. "w" effacerait tout le fichier, "r" ne permet que la lecture.',
    },
    {
      type: 'quiz',
      question: 'Que renvoie fopen si le fichier à lire n\'existe pas ?',
      options: ['0', 'NULL', 'Un fichier vide'],
      bonneReponse: 1,
      explication: 'En mode "r", un fichier introuvable fait échouer fopen, qui renvoie NULL. D\'où le test obligatoire.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : trouve les erreurs',
      enonce: 'Ce programme contient 3 erreurs. Trouve-les.\n\nFILE f;\nf = fopen("stock.txt", w);\nfprintf("Riz %d\\n", 20);',
      langage: 'texte',
      solution: `1. FILE f; → FILE *f; (un fichier se manipule par un pointeur).
2. fopen("stock.txt", w) → le mode est une chaîne : "w".
3. fprintf("Riz %d\\n", 20) → il manque le fichier en premier argument :
   fprintf(f, "Riz %d\\n", 20);
(Il manque aussi le test if (f == NULL) et le fclose(f) à la fin.)`,
      explication: 'Ces oublis (étoile, guillemets du mode, fichier en premier argument) sont les plus fréquents en TP.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le carnet d\'adresses d\'une entreprise',
      enonce:
        "Une PME de Marcory veut enregistrer ses contacts dans un fichier contacts.txt. Chaque ligne contient : le nom, le numéro de téléphone et la ville, séparés par des espaces.",
      questions: [
        'Écris la procédure ajouterContact(char nom[], char tel[], char ville[]) qui ajoute un contact à la fin du fichier, sans effacer les autres.',
        'Écris la procédure afficherContacts() qui affiche tous les contacts du fichier.',
        'Écris la fonction int compterVille(char ville[]) qui renvoie le nombre de contacts d\'une ville.',
        'Pourquoi faut-il ouvrir le fichier avec "a" dans ajouterContact, et non avec "w" ?',
      ],
      langage: 'texte',
      solution: `1. void ajouterContact(char nom[], char tel[], char ville[]) {
       FILE *f = fopen("contacts.txt", "a");
       if (f == NULL) {
           printf("Erreur d'ouverture\\n");
           return;
       }
       fprintf(f, "%s %s %s\\n", nom, tel, ville);
       fclose(f);
   }

2. void afficherContacts() {
       char nom[30], tel[15], ville[20];
       FILE *f = fopen("contacts.txt", "r");
       if (f == NULL) {
           printf("Aucun contact\\n");
           return;
       }
       while (fscanf(f, "%s %s %s", nom, tel, ville) == 3) {
           printf("%-15s %-12s %s\\n", nom, tel, ville);
       }
       fclose(f);
   }

3. int compterVille(char ville[]) {
       char nom[30], tel[15], v[20];
       int nb = 0;
       FILE *f = fopen("contacts.txt", "r");
       if (f == NULL) return 0;
       while (fscanf(f, "%s %s %s", nom, tel, v) == 3) {
           if (strcmp(v, ville) == 0) nb++;      /* #include <string.h> */
       }
       fclose(f);
       return nb;
   }

4. Le mode "w" EFFACE le fichier à chaque ouverture : on perdrait tous les
   contacts déjà enregistrés et il ne resterait que le dernier. Le mode "a"
   écrit à la suite du contenu existant.`,
      explication: "Remarque : le numéro de téléphone est lu comme une chaîne (%s), pour garder le 0 du début. Et dans afficherContacts, un fichier absent n'est pas une erreur grave : il n'y a simplement pas encore de contact.",
    },
  ],
  exercice: {
    id: 'c-fichier-notes',
    titre: 'Enregistrer puis relire des notes',
    consigne:
      'Le programme enregistre n notes dans notes.txt (déjà écrit). Complète la deuxième partie : rouvre le fichier en lecture, affiche chaque ligne sous la forme « Awa : 12.00 », puis la moyenne. Le test tape 3 étudiants : Awa 12, Yao 15, Ali 9. On attend « Awa : 12.00 », « Yao : 15.00 », « Ali : 9.00 » et « Moyenne : 12.00 ».',
    langage: 'c',
    entree: '3\nAwa 12\nYao 15\nAli 9',
    codeDepart: `#include <stdio.h>

int main() {
    FILE *f;
    char nom[30];
    float note, somme = 0;
    int n, i, nb = 0;

    /* 1. Enregistrement (déjà écrit) */
    f = fopen("notes.txt", "w");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%s %f", nom, &note);
        fprintf(f, "%s %.2f\\n", nom, note);
    }
    fclose(f);

    /* 2. Relecture : ouvre notes.txt en lecture, affiche chaque note,
          calcule somme et nb, puis ferme le fichier */

    if (nb > 0) printf("Moyenne : %.2f\\n", somme / nb);
    return 0;
}`,
    sortieAttendue: ['Awa : 12.00', 'Yao : 15.00', 'Ali : 9.00', 'Moyenne : 12.00'],
    indice: 'f = fopen("notes.txt", "r"); while (fscanf(f, "%s %f", nom, &note) == 2) { printf("%s : %.2f\\n", nom, note); somme += note; nb++; } fclose(f);',
    solution: `#include <stdio.h>

int main() {
    FILE *f;
    char nom[30];
    float note, somme = 0;
    int n, i, nb = 0;

    /* 1. Enregistrement (déjà écrit) */
    f = fopen("notes.txt", "w");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%s %f", nom, &note);
        fprintf(f, "%s %.2f\\n", nom, note);
    }
    fclose(f);

    /* 2. Relecture */
    f = fopen("notes.txt", "r");
    if (f == NULL) return 1;
    while (fscanf(f, "%s %f", nom, &note) == 2) {
        printf("%s : %.2f\\n", nom, note);
        somme += note;
        nb++;
    }
    fclose(f);

    if (nb > 0) printf("Moyenne : %.2f\\n", somme / nb);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'traitements-sur-les-fichiers-texte',
  titre: 'Traitements sur les fichiers texte',
  duree: '35 min',
  objectifs: [
    'Ajouter des lignes à un fichier existant (journal, historique)',
    'Rechercher, compter et filtrer les lignes d\'un fichier',
    'Lire un fichier CSV (champs séparés par des points-virgules)',
    'Copier un fichier caractère par caractère',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Traiter un fichier texte', sousTitre: 'Le résumé en 2 minutes', narration: 'Rechercher, filtrer et ajouter dans un fichier texte, en deux minutes.' },
      {
        type: 'points',
        titre: 'Le schéma de tous les traitements',
        points: ['Ouvrir en "r"', 'Boucle : lire une ligne, la traiter', 'Fermer'],
        narration: "Presque tous les traitements suivent le même schéma : ouvrir le fichier en lecture, lire les lignes une par une dans une boucle en les traitant, puis fermer le fichier.",
      },
      {
        type: 'comparaison',
        titre: 'Filtrer vers un autre fichier',
        colonnes: [
          { nom: 'Entrée', texte: 'notes.txt ouvert en "r"' },
          { nom: 'Sortie', texte: 'admis.txt ouvert en "w" : on y écrit seulement les lignes retenues' },
        ],
        narration: "Pour filtrer, on ouvre deux fichiers : on lit le premier, et on écrit dans le second seulement les lignes qui nous intéressent.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Ajouter à la fin : le journal des ventes' },
    {
      type: 'texte',
      contenu:
        "Beaucoup de logiciels tiennent un **journal** : chaque vente, chaque connexion ou chaque paiement ajoute une ligne à la fin d'un fichier. On ouvre alors le fichier en mode **\"a\"** : les lignes existantes sont conservées, les nouvelles s'ajoutent à la suite.",
    },
    {
      type: 'c',
      titre: 'Un journal de caisse',
      code: `#include <stdio.h>

void enregistrerVente(char article[], int montant) {
    FILE *f = fopen("journal.txt", "a");      /* ajout à la fin */
    if (f == NULL) return;
    fprintf(f, "%s %d\\n", article, montant);
    fclose(f);
}

int main() {
    FILE *f;
    char article[30];
    int montant, total = 0, nb = 0;

    enregistrerVente("Riz", 4500);
    enregistrerVente("Huile", 1500);
    enregistrerVente("Savon", 750);

    f = fopen("journal.txt", "r");
    while (fscanf(f, "%s %d", article, &montant) == 2) {
        total += montant;
        nb++;
    }
    fclose(f);
    printf("%d ventes, total de la journee : %d F\\n", nb, total);
    return 0;
}`,
      legende: 'Chaque appel à enregistrerVente rouvre le fichier en "a" : les ventes précédentes ne sont jamais effacées.',
    },

    { type: 'titre', contenu: '2. Rechercher, compter, filtrer' },
    {
      type: 'texte',
      contenu:
        "Pour **filtrer** (garder certaines lignes), on ouvre **deux fichiers** en même temps : le fichier source en lecture et le fichier résultat en écriture. On lit chaque ligne de la source et on n'écrit dans le résultat que celles qui respectent la condition.",
    },
    {
      type: 'c',
      titre: 'Séparer les admis dans un autre fichier',
      code: `#include <stdio.h>

int main() {
    FILE *src, *dest;
    char nom[30], ligne[60];
    float note;
    int nbAdmis = 0;

    src = fopen("notes.txt", "w");
    fprintf(src, "Awa 13.5\\nSerge 9.75\\nAli 15\\nMariam 11.25\\nKoffi 8\\n");
    fclose(src);

    src = fopen("notes.txt", "r");
    dest = fopen("admis.txt", "w");
    if (src == NULL || dest == NULL) return 1;
    while (fscanf(src, "%s %f", nom, &note) == 2) {
        if (note >= 10) {
            fprintf(dest, "%s %.2f\\n", nom, note);
            nbAdmis++;
        }
    }
    fclose(src);
    fclose(dest);

    printf("%d admis. Contenu de admis.txt :\\n", nbAdmis);
    dest = fopen("admis.txt", "r");
    while (fgets(ligne, 60, dest) != NULL) printf("  %s", ligne);
    fclose(dest);
    return 0;
}`,
    },

    { type: 'titre', contenu: '3. Lire un fichier CSV' },
    {
      type: 'texte',
      contenu:
        "Un fichier **CSV** sépare les champs par un **point-virgule** (ou une virgule). C'est le format qu'exporte Excel. Il permet d'avoir des **espaces dans un champ** (« KONE Awa »). Pour le lire, on utilise le format `%[^;]` : « lire tous les caractères jusqu'au point-virgule ». L'espace au début du format `\" %[^;]\"` saute le retour à la ligne précédent.",
    },
    {
      type: 'c',
      titre: 'Les clients d\'un fichier exporté d\'Excel',
      code: `#include <stdio.h>

int main() {
    FILE *f;
    char nom[40], ville[30];
    float achats, total = 0;

    f = fopen("clients.csv", "w");
    fprintf(f, "KONE Awa;Abidjan;125000\\n");
    fprintf(f, "YAO Serge;Bouake;48000\\n");
    fprintf(f, "TRAORE Ali;San Pedro;210500\\n");
    fclose(f);

    f = fopen("clients.csv", "r");
    while (fscanf(f, " %[^;];%[^;];%f", nom, ville, &achats) == 3) {
        printf("%-12s %-10s %9.0f F\\n", nom, ville, achats);
        total += achats;
    }
    fclose(f);
    printf("Chiffre d'affaires : %.0f F\\n", total);
    return 0;
}`,
      legende: '%[^;] lit « KONE Awa » en entier, espace compris, alors que %s s\'arrêterait à « KONE ».',
    },

    { type: 'titre', contenu: '4. Copier un fichier caractère par caractère' },
    {
      type: 'texte',
      contenu:
        "**fgetc(f)** lit **un seul caractère** et renvoie **EOF** à la fin du fichier ; **fputc(c, f)** écrit un caractère. La variable qui reçoit le caractère doit être un **int** (et non un char) pour pouvoir contenir la valeur spéciale EOF. C'est la méthode la plus simple pour copier un fichier ou compter ses caractères et ses lignes.",
    },
    {
      type: 'c',
      titre: 'Copier et compter',
      code: `#include <stdio.h>

int main() {
    FILE *src, *copie;
    int c, nbCar = 0, nbLignes = 0;

    src = fopen("lettre.txt", "w");
    fprintf(src, "Monsieur le Directeur,\\nJ'ai l'honneur de solliciter un stage.\\nCordialement.\\n");
    fclose(src);

    src = fopen("lettre.txt", "r");
    copie = fopen("lettre_copie.txt", "w");
    while ((c = fgetc(src)) != EOF) {
        fputc(c, copie);
        nbCar++;
        if (c == '\\n') nbLignes++;
    }
    fclose(src);
    fclose(copie);
    printf("Copie terminee : %d caracteres, %d lignes\\n", nbCar, nbLignes);
    return 0;
}`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Journal ou historique : mode `"a"`, une ligne par événement.',
        'Filtrer : une source en `"r"`, un résultat en `"w"`, et un `if` dans la boucle de lecture.',
        'CSV : `fscanf(f, " %[^;];%[^;];%f", …)` lit des champs avec espaces.',
        '`fgetc` / `fputc` : caractère par caractère ; la variable est un **int** pour recevoir EOF.',
      ],
    },
    {
      type: 'quiz',
      question: 'Pourquoi déclare-t-on int c (et non char c) pour c = fgetc(f) ?',
      options: ['Pour aller plus vite', 'Pour pouvoir contenir la valeur spéciale EOF', 'Parce que fgetc ne lit que des chiffres'],
      bonneReponse: 1,
      explication: 'EOF (en général -1) n\'est pas un caractère : un int peut contenir tous les caractères ET la valeur EOF.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le relevé des transactions mobile money',
      enonce:
        "Un agent mobile money enregistre ses opérations dans transactions.txt. Chaque ligne contient : le type (D pour dépôt, R pour retrait), le montant et le numéro du client. Exemple : « D 25000 0707070707 ».",
      questions: [
        'Écris la procédure enregistrer(char type, int montant, char numero[]).',
        'Écris le programme qui lit le fichier et affiche le total des dépôts, le total des retraits et le solde de caisse (dépôts − retraits).',
        'Écris les instructions qui créent depots_importants.txt contenant uniquement les dépôts de plus de 100 000 F.',
      ],
      langage: 'texte',
      solution: `1. void enregistrer(char type, int montant, char numero[]) {
       FILE *f = fopen("transactions.txt", "a");
       if (f == NULL) return;
       fprintf(f, "%c %d %s\\n", type, montant, numero);
       fclose(f);
   }

2. int main() {
       FILE *f;
       char type, numero[15];
       int montant, depots = 0, retraits = 0;
       f = fopen("transactions.txt", "r");
       if (f == NULL) {
           printf("Aucune transaction\\n");
           return 0;
       }
       while (fscanf(f, " %c %d %s", &type, &montant, numero) == 3) {
           if (type == 'D') depots += montant;
           else if (type == 'R') retraits += montant;
       }
       fclose(f);
       printf("Depots : %d F\\nRetraits : %d F\\n", depots, retraits);
       printf("Solde de caisse : %d F\\n", depots - retraits);
       return 0;
   }

3. FILE *src = fopen("transactions.txt", "r");
   FILE *dest = fopen("depots_importants.txt", "w");
   while (fscanf(src, " %c %d %s", &type, &montant, numero) == 3) {
       if (type == 'D' && montant > 100000) {
           fprintf(dest, "%d %s\\n", montant, numero);
       }
   }
   fclose(src);
   fclose(dest);`,
      explication: "L'espace avant %c dans « %c %d %s » est indispensable : il saute le retour à la ligne de la ligne précédente, sinon type recevrait ce \\n.",
    },
  ],
  exercice: {
    id: 'c-journal-ventes',
    titre: 'Le journal des ventes',
    consigne:
      'Le fichier ventes.txt contient déjà 3 ventes. Lis 2 nouveaux montants au clavier et AJOUTE-les à la fin du fichier (sans effacer). Puis relis tout le fichier et affiche « Nombre de ventes : … » et « Total : … F ». Le test tape « 4500 1500 » : on attend « Nombre de ventes : 5 » et « Total : 23250 F ».',
    langage: 'c',
    entree: '4500 1500',
    codeDepart: `#include <stdio.h>

int main() {
    FILE *f;
    int montant, nb = 0, total = 0, i;

    f = fopen("ventes.txt", "w");          /* ventes déjà enregistrées */
    fprintf(f, "7500\\n2750\\n7000\\n");
    fclose(f);

    /* 1. Ouvre ventes.txt pour AJOUTER 2 montants lus au clavier */

    /* 2. Relis tout le fichier : compte les ventes et calcule le total */

    printf("Nombre de ventes : %d\\n", nb);
    printf("Total : %d F\\n", total);
    return 0;
}`,
    sortieAttendue: ['Nombre de ventes : 5', 'Total : 23250 F'],
    indice: 'f = fopen("ventes.txt", "a"); deux fois scanf puis fprintf(f, "%d\\n", montant); fclose(f); puis f = fopen("ventes.txt", "r"); while (fscanf(f, "%d", &montant) == 1) { nb++; total += montant; }',
    solution: `#include <stdio.h>

int main() {
    FILE *f;
    int montant, nb = 0, total = 0, i;

    f = fopen("ventes.txt", "w");          /* ventes déjà enregistrées */
    fprintf(f, "7500\\n2750\\n7000\\n");
    fclose(f);

    /* 1. Ajout de 2 montants */
    f = fopen("ventes.txt", "a");
    for (i = 0; i < 2; i++) {
        scanf("%d", &montant);
        fprintf(f, "%d\\n", montant);
    }
    fclose(f);

    /* 2. Relecture complète */
    f = fopen("ventes.txt", "r");
    while (fscanf(f, "%d", &montant) == 1) {
        nb++;
        total += montant;
    }
    fclose(f);

    printf("Nombre de ventes : %d\\n", nb);
    printf("Total : %d F\\n", total);
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'fichiers-binaires-et-structures',
  titre: 'Fichiers binaires et structures',
  duree: '40 min',
  objectifs: [
    'Distinguer fichier texte et fichier binaire',
    'Enregistrer et relire des structures avec fwrite et fread',
    'Accéder directement au n-ième enregistrement avec fseek',
    'Modifier un enregistrement sans réécrire tout le fichier',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les fichiers binaires', sousTitre: 'Le résumé en 2 minutes', narration: 'Enregistrer des structures dans un fichier binaire, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Texte ou binaire ?',
        colonnes: [
          { nom: 'Texte', texte: 'Lisible au Bloc-notes, une ligne par fiche : fprintf / fscanf' },
          { nom: 'Binaire', texte: 'Copie exacte de la mémoire, une structure entière d\'un coup : fwrite / fread' },
        ],
        narration: "Un fichier texte se lit avec le Bloc-notes. Un fichier binaire est une copie exacte de la mémoire : on y écrit une structure entière d'un seul coup avec fwrite, et on la relit avec fread.",
      },
      {
        type: 'points',
        titre: 'Aller directement à une fiche',
        points: ['Toutes les fiches ont la même taille', 'La fiche n° i commence à i × sizeof(Fiche)', 'fseek(f, i * sizeof(Fiche), SEEK_SET);'],
        narration: "Comme toutes les fiches ont la même taille, on peut aller directement à la fiche numéro i avec fseek, sans lire les précédentes.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Texte ou binaire ?' },
    {
      type: 'tableau',
      entetes: ['', 'Fichier texte', 'Fichier binaire'],
      lignes: [
        ['Contenu', 'des caractères lisibles', 'les octets de la mémoire, tels quels'],
        ['Lisible au Bloc-notes ?', 'oui', 'non (caractères illisibles)'],
        ['Fonctions', 'fprintf, fscanf, fgets', 'fwrite, fread'],
        ['Modes', '"r", "w", "a"', '"rb", "wb", "ab", "r+b"'],
        ['Unité', 'la ligne', 'l\'enregistrement (une structure)'],
        ['Accès à la fiche n° 500', 'lire les 499 premières lignes', 'directement, avec fseek'],
      ],
      legende: "Le fichier binaire est le mode de stockage naturel d'un tableau de structures : c'est ce qu'on appelle un **fichier d'enregistrements** (en Pascal : file of Etudiant).",
    },

    { type: 'titre', contenu: '2. fwrite et fread' },
    {
      type: 'code',
      langage: 'c',
      titre: 'Les deux fonctions',
      code: `fwrite(&adresse, sizeof(Type), nombre, f);   /* écrire  */
fread(&adresse, sizeof(Type), nombre, f);    /* lire    */
/* elles renvoient le nombre d'éléments réellement écrits ou lus */`,
      legende: 'On donne l\'adresse de la donnée, la taille d\'un élément, le nombre d\'éléments et le fichier. fread renvoie 0 à la fin du fichier.',
    },
    {
      type: 'c',
      titre: 'Enregistrer puis relire le stock',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char nom[20];
    int stock;
    float prix;
} Produit;

int main() {
    Produit p;
    FILE *f;

    /* Écriture de 3 fiches */
    f = fopen("stock.dat", "wb");
    if (f == NULL) return 1;
    strcpy(p.nom, "Riz");   p.stock = 20; p.prix = 4500; fwrite(&p, sizeof(Produit), 1, f);
    strcpy(p.nom, "Huile"); p.stock = 12; p.prix = 1500; fwrite(&p, sizeof(Produit), 1, f);
    strcpy(p.nom, "Sucre"); p.stock = 15; p.prix = 800;  fwrite(&p, sizeof(Produit), 1, f);
    fclose(f);

    /* Lecture fiche par fiche jusqu'à la fin */
    f = fopen("stock.dat", "rb");
    while (fread(&p, sizeof(Produit), 1, f) == 1) {
        printf("%-6s stock %2d  %5.0f F\\n", p.nom, p.stock, p.prix);
    }
    fclose(f);
    return 0;
}`,
      legende: 'Une seule instruction écrit ou lit toute la fiche (nom, stock et prix) : pas besoin de format comme avec fprintf.',
    },
    {
      type: 'texte',
      contenu:
        "fwrite peut aussi écrire **un tableau entier** de structures en un seul appel : `fwrite(magasin, sizeof(Produit), n, f);`. C'est la façon la plus simple de **sauvegarder** les données d'un programme avant de le quitter, puis de les **recharger** au démarrage suivant avec fread.",
    },

    { type: 'titre', contenu: '3. Accès direct avec fseek' },
    {
      type: 'texte',
      contenu:
        "Dans un fichier binaire, toutes les fiches ont **la même taille** : la fiche n° i (en comptant à partir de 0) commence à l'octet **i × sizeof(Fiche)**. `fseek(f, position, SEEK_SET)` place le « curseur » du fichier à cette position : on lit ou modifie la fiche **directement**, sans lire les précédentes. C'est l'**accès direct**, par opposition à l'**accès séquentiel** (lire du début jusqu'à la fiche voulue).",
    },
    {
      type: 'tableau',
      entetes: ['Fonction', 'Rôle'],
      lignes: [
        ['fseek(f, n, SEEK_SET)', 'place le curseur à n octets du début'],
        ['fseek(f, 0, SEEK_END)', 'place le curseur à la fin du fichier'],
        ['ftell(f)', 'renvoie la position actuelle du curseur, en octets'],
        ['rewind(f)', 'revient au début du fichier'],
      ],
    },
    {
      type: 'c',
      titre: 'Lire et modifier la fiche n° 2 directement',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char nom[20];
    int stock;
} Produit;

int main() {
    Produit t[3], p;
    FILE *f;
    long taille;

    strcpy(t[0].nom, "Riz");   t[0].stock = 20;
    strcpy(t[1].nom, "Huile"); t[1].stock = 12;
    strcpy(t[2].nom, "Sucre"); t[2].stock = 15;
    f = fopen("stock.dat", "wb");
    fwrite(t, sizeof(Produit), 3, f);           /* tout le tableau d'un coup */
    fclose(f);

    f = fopen("stock.dat", "r+b");              /* lecture ET écriture */
    fseek(f, 1 * sizeof(Produit), SEEK_SET);    /* fiche n° 1 = la 2e */
    fread(&p, sizeof(Produit), 1, f);
    printf("Avant : %s %d\\n", p.nom, p.stock);

    p.stock -= 5;                               /* vente de 5 bouteilles */
    fseek(f, 1 * sizeof(Produit), SEEK_SET);    /* on revient sur la fiche */
    fwrite(&p, sizeof(Produit), 1, f);          /* et on la réécrit */

    fseek(f, 0, SEEK_END);
    taille = ftell(f);
    printf("Le fichier contient %ld fiches\\n", taille / sizeof(Produit));
    fclose(f);

    f = fopen("stock.dat", "rb");
    while (fread(&p, sizeof(Produit), 1, f) == 1) printf("%s %d\\n", p.nom, p.stock);
    fclose(f);
    return 0;
}`,
      legende: "Après fread, le curseur a avancé d'une fiche : il faut refaire fseek avant fwrite, sinon on écrirait par-dessus la fiche suivante.",
    },
    {
      type: 'tableau',
      titre: 'Les fichiers d\'enregistrements en Pascal',
      entetes: ['Opération', 'Pascal', 'C'],
      lignes: [
        ['Déclarer', 'f : file of Produit;', 'FILE *f;'],
        ['Ouvrir', "assign(f, 'stock.dat'); reset(f);", 'f = fopen("stock.dat", "r+b");'],
        ['Écrire une fiche', 'write(f, p);', 'fwrite(&p, sizeof(Produit), 1, f);'],
        ['Lire une fiche', 'read(f, p);', 'fread(&p, sizeof(Produit), 1, f);'],
        ['Aller à la fiche n° i', 'seek(f, i);', 'fseek(f, i * sizeof(Produit), SEEK_SET);'],
        ['Nombre de fiches', 'filesize(f)', 'ftell après fseek(…, SEEK_END) / sizeof'],
      ],
      legende: "En Pascal, seek compte en **fiches** ; en C, fseek compte en **octets**, d'où la multiplication par sizeof.",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Fichier binaire : modes `"wb"`, `"rb"`, `"r+b"` ; fonctions `fwrite` et `fread`.',
        '`fwrite(&p, sizeof(Produit), 1, f)` écrit une fiche entière ; `fread` renvoie 0 à la fin.',
        'Accès direct : `fseek(f, i * sizeof(Produit), SEEK_SET)` va à la fiche n° i.',
        'Modifier une fiche : fseek, fread, modifier, **fseek à nouveau**, fwrite.',
        'Pascal : `file of Produit`, `read`, `write`, `seek(f, i)`, `filesize(f)`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Un fichier contient des fiches de 40 octets. À quel octet commence la fiche n° 3 (en comptant à partir de 0) ?',
      options: ['3', '120', '160'],
      bonneReponse: 1,
      explication: '3 × 40 = 120 : les fiches 0, 1 et 2 occupent les octets 0 à 119.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le fichier des abonnés d\'une salle de sport',
      enonce:
        "Une salle de sport de Cocody enregistre ses abonnés dans un fichier binaire abonnes.dat. Un abonné a : un numéro (de 0 à n − 1, égal à sa position dans le fichier), un nom, un forfait mensuel en F et un nombre de séances effectuées.",
      questions: [
        'Définis le type Abonne.',
        'Écris la procédure ajouterAbonne(Abonne a) qui ajoute un abonné à la fin du fichier.',
        'Écris la procédure ajouterSeance(int numero) qui augmente de 1 le nombre de séances de l\'abonné numero, par accès direct.',
        'Écris la fonction float recetteMensuelle() qui renvoie la somme des forfaits.',
        'Explique la différence entre accès séquentiel et accès direct, en t\'appuyant sur cet exemple.',
      ],
      langage: 'texte',
      solution: `1. typedef struct {
       int numero;
       char nom[30];
       float forfait;
       int seances;
   } Abonne;

2. void ajouterAbonne(Abonne a) {
       FILE *f = fopen("abonnes.dat", "ab");
       if (f == NULL) return;
       fwrite(&a, sizeof(Abonne), 1, f);
       fclose(f);
   }

3. void ajouterSeance(int numero) {
       Abonne a;
       FILE *f = fopen("abonnes.dat", "r+b");
       if (f == NULL) return;
       fseek(f, numero * sizeof(Abonne), SEEK_SET);
       if (fread(&a, sizeof(Abonne), 1, f) == 1) {
           a.seances++;
           fseek(f, numero * sizeof(Abonne), SEEK_SET);
           fwrite(&a, sizeof(Abonne), 1, f);
       }
       fclose(f);
   }

4. float recetteMensuelle() {
       Abonne a;
       float total = 0;
       FILE *f = fopen("abonnes.dat", "rb");
       if (f == NULL) return 0;
       while (fread(&a, sizeof(Abonne), 1, f) == 1) {
           total += a.forfait;
       }
       fclose(f);
       return total;
   }

5. Accès séquentiel : on lit les fiches une par une depuis le début
   (recetteMensuelle, qui a besoin de TOUTES les fiches).
   Accès direct : on va immédiatement à une fiche précise grâce à sa
   position (ajouterSeance : la fiche n° numero commence à
   numero × sizeof(Abonne)). Avec 2 000 abonnés, l'accès direct évite de
   lire 1 999 fiches pour en modifier une seule.`,
      explication: "Ce sujet combine les trois chapitres précédents (structures, fonctions, fichiers) : c'est le type de problème complet proposé en fin d'épreuve de programmation.",
    },
  ],
  exercice: {
    id: 'c-fichier-binaire',
    titre: 'Lire une fiche par accès direct',
    consigne:
      'Le programme enregistre 3 produits dans stock.dat (déjà écrit). Lis un numéro de fiche au clavier (0, 1 ou 2), va directement à cette fiche avec fseek, lis-la avec fread et affiche « Fiche 1 : Huile 1500 F ». Le test tape 1.',
    langage: 'c',
    entree: '1',
    codeDepart: `#include <stdio.h>
#include <string.h>

typedef struct {
    char nom[20];
    float prix;
} Produit;

int main() {
    Produit t[3], p;
    FILE *f;
    int num;

    strcpy(t[0].nom, "Riz");   t[0].prix = 4500;
    strcpy(t[1].nom, "Huile"); t[1].prix = 1500;
    strcpy(t[2].nom, "Sucre"); t[2].prix = 800;
    f = fopen("stock.dat", "wb");
    fwrite(t, sizeof(Produit), 3, f);
    fclose(f);

    scanf("%d", &num);
    // Ouvre stock.dat en lecture binaire, va à la fiche num, lis-la dans p

    printf("Fiche %d : %s %.0f F\\n", num, p.nom, p.prix);
    return 0;
}`,
    sortieAttendue: ['Fiche 1 : Huile 1500 F'],
    indice: 'f = fopen("stock.dat", "rb"); fseek(f, num * sizeof(Produit), SEEK_SET); fread(&p, sizeof(Produit), 1, f); fclose(f);',
    solution: `#include <stdio.h>
#include <string.h>

typedef struct {
    char nom[20];
    float prix;
} Produit;

int main() {
    Produit t[3], p;
    FILE *f;
    int num;

    strcpy(t[0].nom, "Riz");   t[0].prix = 4500;
    strcpy(t[1].nom, "Huile"); t[1].prix = 1500;
    strcpy(t[2].nom, "Sucre"); t[2].prix = 800;
    f = fopen("stock.dat", "wb");
    fwrite(t, sizeof(Produit), 3, f);
    fclose(f);

    scanf("%d", &num);
    f = fopen("stock.dat", "rb");
    fseek(f, num * sizeof(Produit), SEEK_SET);
    fread(&p, sizeof(Produit), 1, f);
    fclose(f);

    printf("Fiche %d : %s %.0f F\\n", num, p.nom, p.prix);
    return 0;
}`,
  },
}

export const leconsFichiersC: Lecon[] = [lecon1, lecon2, lecon3]
