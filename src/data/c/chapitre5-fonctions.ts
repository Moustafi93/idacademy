import type { Lecon } from '../types'

/*
 * Langages Pascal et C — Chapitre 5 : Fonctions et procédures (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'definir-et-appeler-une-fonction',
  titre: 'Définir et appeler une fonction',
  duree: '35 min',
  objectifs: [
    'Comprendre à quoi sert une fonction (découper, réutiliser)',
    'Écrire une fonction : type de retour, nom, paramètres, return',
    'Appeler une fonction et utiliser la valeur renvoyée',
    'Écrire un prototype et traduire FONCTION en Pascal et en C',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les fonctions en C', sousTitre: 'Le résumé en 2 minutes', narration: 'Définir et appeler une fonction, en deux minutes.' },
      {
        type: 'points',
        titre: 'Pourquoi des fonctions ?',
        points: ['Découper un gros programme en petites tâches', 'Écrire une fois, utiliser partout', 'Corriger un seul endroit en cas d\'erreur'],
        narration: "Une fonction est un petit programme qui réalise une tâche précise, comme calculer un prix TTC. On l'écrit une seule fois, puis on l'utilise autant de fois qu'on veut. Et s'il y a une erreur, on la corrige à un seul endroit.",
      },
      {
        type: 'code',
        titre: 'Définir puis appeler',
        lignes: ['float ttc(float ht) {', '    return ht * 1.18;', '}', '', 'prix = ttc(5000);'],
        etapes: [
          { ligne: 4, variables: { prix: '?' }, note: 'main appelle ttc avec 5000' },
          { ligne: 0, variables: { ht: '5000' }, note: 'Le paramètre ht reçoit 5000' },
          { ligne: 1, variables: { ht: '5000' }, note: 'return renvoie 5900' },
          { ligne: 4, variables: { prix: '5900' }, note: 'La valeur renvoyée arrive dans prix' },
        ],
        narration: "On appelle la fonction ttc avec cinq mille. Le paramètre ht reçoit cette valeur, la fonction calcule, et return renvoie le résultat, qui est rangé dans la variable prix.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des fonctions ?' },
    {
      type: 'texte',
      contenu:
        "Un logiciel de gestion fait des centaines de calculs. Si on écrit tout dans **main**, le programme devient vite illisible, et le même calcul (prix TTC, moyenne…) est recopié à plusieurs endroits. Une **fonction** est un **sous-programme** qui réalise **une tâche précise**. On l'écrit **une fois**, on lui donne un nom, puis on l'**appelle** chaque fois qu'on en a besoin. Tu en utilises déjà : `printf`, `scanf`, `sqrt` et `strlen` sont des fonctions.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "Au maquis, le serveur ne prépare pas lui-même chaque plat : il transmet la commande à la cuisine (**appel**), en précisant « attiéké poisson, 2 portions » (**paramètres**). La cuisine prépare et renvoie le plat (**valeur de retour**). Le serveur n'a pas besoin de savoir comment on cuisine : il sait seulement quoi demander et ce qu'il reçoit.",
    },

    { type: 'titre', contenu: '2. Écrire une fonction' },
    {
      type: 'code',
      langage: 'c',
      titre: 'Anatomie d\'une fonction',
      code: `float ttc(float ht) {       /* type renvoyé, nom, paramètre(s) */
    float resultat;         /* variable locale                  */
    resultat = ht * 1.18;
    return resultat;        /* renvoie la valeur et termine     */
}`,
    },
    {
      type: 'tableau',
      entetes: ['Élément', 'Rôle', 'Exemple'],
      lignes: [
        ['Type de retour', 'Le type de la valeur renvoyée', 'float'],
        ['Nom', 'Un nom parlant, qui dit ce que fait la fonction', 'ttc, moyenne, estPair'],
        ['Paramètres', 'Les données dont la fonction a besoin, avec leur type', '(float ht) ou (int a, int b)'],
        ['return', 'Renvoie le résultat à l\'appelant et termine la fonction', 'return resultat;'],
      ],
    },
    {
      type: 'tableau',
      titre: 'La même fonction en algorithme, Pascal et C',
      entetes: ['Algorithme', 'Pascal', 'C'],
      lignes: [
        ['Fonction TTC(ht : réel) : réel', 'function TTC(ht : real) : real;', 'float ttc(float ht) {'],
        ['Début', 'begin', ''],
        ['    Retourner ht * 1.18', '    TTC := ht * 1.18;', '    return ht * 1.18;'],
        ['FinFonction', 'end;', '}'],
      ],
      legende: 'En Pascal, on renvoie la valeur en l\'affectant au **nom de la fonction** (TTC := …). En C, on écrit **return**.',
    },

    { type: 'titre', contenu: '3. Appeler une fonction' },
    {
      type: 'texte',
      contenu:
        "Pour utiliser une fonction, on écrit son nom suivi des valeurs entre parenthèses : ce sont les **arguments**. La valeur renvoyée s'utilise comme n'importe quelle valeur : on peut la ranger dans une variable, l'afficher ou l'utiliser dans un calcul. La fonction se place **avant main**, pour que le compilateur la connaisse au moment de l'appel.",
    },
    {
      type: 'c',
      titre: 'Une fonction appelée plusieurs fois',
      code: `#include <stdio.h>

float ttc(float ht) {
    return ht * 1.18;
}

int main() {
    float prix;
    prix = ttc(5000);                                   /* dans une variable */
    printf("Riz : %.0f F TTC\\n", prix);
    printf("Huile : %.0f F TTC\\n", ttc(1500));          /* dans un printf    */
    printf("Panier : %.0f F TTC\\n", ttc(5000) + ttc(1500)); /* dans un calcul */
    return 0;
}`,
      legende: 'Le taux de TVA change ? On modifie une seule ligne, dans la fonction, et tous les calculs sont à jour.',
    },
    {
      type: 'c',
      titre: 'Une fonction à plusieurs paramètres',
      code: `#include <stdio.h>

float moyennePonderee(float note1, int coef1, float note2, int coef2) {
    return (note1 * coef1 + note2 * coef2) / (coef1 + coef2);
}

int main() {
    printf("Awa : %.2f\\n", moyennePonderee(14, 3, 11, 2));
    printf("Yao : %.2f\\n", moyennePonderee(9.5, 3, 15, 2));
    return 0;
}`,
      legende: 'Les arguments sont associés aux paramètres **dans l\'ordre** : 14 → note1, 3 → coef1, 11 → note2, 2 → coef2.',
    },

    { type: 'titre', contenu: '4. Le prototype' },
    {
      type: 'texte',
      contenu:
        "On préfère souvent écrire **main en premier**, pour lire le programme dans l'ordre. Il faut alors **annoncer** la fonction avant main avec son **prototype** : sa première ligne, suivie d'un **point-virgule**. Le compilateur sait ainsi qu'elle existe et comment l'appeler ; son code complet peut venir après main.",
    },
    {
      type: 'c',
      titre: 'Prototype, main, puis définition',
      code: `#include <stdio.h>

int maximum(int a, int b);          /* prototype : annonce la fonction */

int main() {
    printf("Le plus grand : %d\\n", maximum(17, 42));
    return 0;
}

int maximum(int a, int b) {         /* définition complète */
    if (a > b) {
        return a;
    }
    return b;
}`,
      legende: 'return termine la fonction immédiatement : si a > b, la ligne return b n\'est jamais atteinte.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Les erreurs classiques',
      elements: [
        'Oublier **return** dans une fonction qui doit renvoyer une valeur : le résultat est imprévisible.',
        'Mettre un **;** après la parenthèse de la définition : `int maximum(int a, int b); {` → erreur.',
        'Appeler avec le mauvais nombre d\'arguments : `maximum(5)` au lieu de `maximum(5, 8)`.',
        'Utiliser la fonction **avant** de l\'avoir définie ou annoncée par un prototype.',
      ],
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Une fonction : `type nom(paramètres) { … return valeur; }`.',
        'Appel : `nom(arguments)` ; la valeur renvoyée s\'utilise comme une valeur ordinaire.',
        'Arguments et paramètres sont associés **dans l\'ordre**.',
        'Prototype = première ligne + **;**, placé avant main.',
        'Pascal : `function Nom(…) : type;` et on renvoie avec `Nom := valeur;`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quelle est la valeur de x après : int x = carre(3) + 1; avec int carre(int n) { return n * n; } ?',
      options: ['4', '10', '16'],
      bonneReponse: 1,
      explication: 'carre(3) renvoie 9, puis on ajoute 1 : x vaut 10.',
    },
    {
      type: 'quiz',
      question: 'Qu\'est-ce qu\'un prototype ?',
      options: ['Une fonction sans paramètre', 'La première ligne de la fonction suivie de ;, qui l\'annonce au compilateur', 'Une fonction qui ne renvoie rien'],
      bonneReponse: 1,
      explication: 'Le prototype permet d\'appeler une fonction dont le code complet est écrit plus loin dans le fichier.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : écrire des fonctions simples',
      enonce: 'Écris les fonctions suivantes en C.',
      questions: [
        'float perimetreCercle(float r) : renvoie 2 × 3,14 × r.',
        'int estPair(int n) : renvoie 1 si n est pair, 0 sinon.',
        'float remise(float montant) : renvoie 10 % du montant s\'il dépasse 50 000 F, sinon 0.',
      ],
      langage: 'c',
      solution: `float perimetreCercle(float r) {
    return 2 * 3.14 * r;
}

int estPair(int n) {
    if (n % 2 == 0) return 1;
    return 0;
    /* plus court : return n % 2 == 0; */
}

float remise(float montant) {
    if (montant > 50000) return montant * 0.10;
    return 0;
}`,
      explication: 'Une fonction qui répond par oui ou non renvoie un entier : 1 (vrai) ou 0 (faux). On l\'utilise ensuite directement dans un if : if (estPair(n)) …',
    },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 2 : traduire en Pascal',
      enonce: 'Traduis en Pascal la fonction estPair de l\'application 1, puis un appel qui affiche « Pair » ou « Impair » pour la variable n.',
      langage: 'pascal',
      solution: `function EstPair(n : integer) : boolean;
begin
    EstPair := (n mod 2 = 0);
end;

{ appel dans le programme principal }
if EstPair(n) then
    writeln('Pair')
else
    writeln('Impair');`,
      explication: 'Pascal a un vrai type boolean (true / false), et le modulo s\'écrit mod.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La facturation d\'un cybercafé',
      enonce:
        "Un cybercafé de Cocody facture 300 F l'heure de connexion. Toute heure commencée est due. Les étudiants ont 25 % de réduction. L'impression coûte 50 F la page.",
      questions: [
        'Écris la fonction int heuresFacturees(int minutes) qui renvoie le nombre d\'heures à payer (ex. 61 minutes → 2 heures).',
        'Écris la fonction float prixConnexion(int minutes, int etudiant) qui utilise heuresFacturees.',
        'Écris le programme principal qui lit les minutes, le statut étudiant (1/0) et le nombre de pages, puis affiche le total.',
        'Calcule le total pour un étudiant connecté 95 minutes qui imprime 6 pages.',
      ],
      langage: 'texte',
      solution: `1. int heuresFacturees(int minutes) {
       int h = minutes / 60;
       if (minutes % 60 != 0) {
           h++;                 /* heure commencée = heure due */
       }
       return h;
   }

2. #define PRIX_HEURE 300

   float prixConnexion(int minutes, int etudiant) {
       float prix = heuresFacturees(minutes) * PRIX_HEURE;
       if (etudiant) {
           prix = prix * 0.75;
       }
       return prix;
   }

3. #define PRIX_PAGE 50

   int main() {
       int minutes, etudiant, pages;
       float total;
       printf("Minutes, etudiant (1/0), pages : ");
       scanf("%d %d %d", &minutes, &etudiant, &pages);
       total = prixConnexion(minutes, etudiant) + pages * PRIX_PAGE;
       printf("Total : %.0f F\\n", total);
       return 0;
   }

4. 95 minutes → 1 h 35 → 2 heures facturées → 2 × 300 = 600 F
   Étudiant : 600 × 0,75 = 450 F
   Impression : 6 × 50 = 300 F
   Total : 750 F`,
      explication: "Une fonction peut en appeler une autre : prixConnexion utilise heuresFacturees. C'est le principe du découpage : chaque fonction fait une seule chose, simple à tester.",
    },
  ],
  exercice: {
    id: 'c-fonction-max3',
    titre: 'Le maximum de trois nombres',
    consigne:
      'Complète la fonction int max3(int a, int b, int c) pour qu\'elle renvoie le plus grand des trois nombres. Le programme lit 3 entiers et affiche « Maximum : … ». Le test tape « 12 45 7 » : on attend « Maximum : 45 ».',
    langage: 'c',
    entree: '12 45 7',
    codeDepart: `#include <stdio.h>

int max3(int a, int b, int c) {
    // Renvoie le plus grand des trois
    return 0;
}

int main() {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    printf("Maximum : %d\\n", max3(x, y, z));
    return 0;
}`,
    sortieAttendue: ['Maximum : 45'],
    indice: 'int m = a; puis if (b > m) m = b; et if (c > m) m = c; et enfin return m;',
    solution: `#include <stdio.h>

int max3(int a, int b, int c) {
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}

int main() {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    printf("Maximum : %d\\n", max3(x, y, z));
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'procedures-parametres-et-portee',
  titre: 'Procédures, passage des paramètres et portée',
  duree: '40 min',
  objectifs: [
    'Écrire une procédure (fonction void) en C et en Pascal',
    'Comprendre le passage par valeur : la fonction travaille sur une copie',
    'Modifier une variable de l\'appelant : passage par adresse (C) et var (Pascal)',
    'Distinguer variables locales et variables globales',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Procédures et paramètres', sousTitre: 'Le résumé en 2 minutes', narration: 'Les procédures et le passage des paramètres, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Fonction ou procédure ?',
        colonnes: [
          { nom: 'Fonction', texte: 'Renvoie une valeur : float ttc(…)' },
          { nom: 'Procédure', texte: 'Ne renvoie rien, fait une action : void afficherMenu()' },
        ],
        narration: "Une fonction renvoie une valeur, comme un prix. Une procédure réalise une action, comme afficher un menu, sans rien renvoyer. En C, une procédure est une fonction de type void.",
      },
      {
        type: 'comparaison',
        titre: 'Par valeur ou par adresse ?',
        colonnes: [
          { nom: 'Par valeur', texte: 'f(x) : la fonction reçoit une COPIE, x ne change pas' },
          { nom: 'Par adresse', texte: 'f(&x) : la fonction reçoit l\'adresse, elle peut modifier x' },
        ],
        narration: "Par défaut, une fonction reçoit une copie de la valeur : la variable d'origine ne change pas. Pour la modifier, on passe son adresse avec l'esperluette, comme pour scanf.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Les procédures : fonctions void' },
    {
      type: 'texte',
      contenu:
        "Certains sous-programmes ne calculent rien : ils **réalisent une action** (afficher un menu, une ligne de séparation, un reçu). En algorithme et en Pascal, on les appelle des **procédures**. En C, ce sont des fonctions de type **void** (« vide ») : elles ne renvoient rien, donc pas de `return valeur;`.",
    },
    {
      type: 'tableau',
      entetes: ['Algorithme', 'Pascal', 'C'],
      lignes: [
        ['Procédure Ligne(n : entier)', 'procedure Ligne(n : integer);', 'void ligne(int n) {'],
        ['Variables i : entier', 'var i : integer;', '    int i;'],
        ['Début … Fin', 'begin … end;', '    … }'],
        ['Appel : Ligne(20)', 'Ligne(20);', 'ligne(20);'],
      ],
    },
    {
      type: 'c',
      titre: 'Un reçu avec des procédures',
      code: `#include <stdio.h>

void ligne(int n, char c) {
    int i;
    for (i = 0; i < n; i++) {
        printf("%c", c);
    }
    printf("\\n");
}

void afficherArticle(char nom[], int prix) {
    printf("%-15s %6d F\\n", nom, prix);
}

int main() {
    ligne(24, '=');
    printf("  BOUTIQUE LA REUSSITE\\n");
    ligne(24, '=');
    afficherArticle("Cahier 200 p", 1000);
    afficherArticle("Stylo bleu", 150);
    afficherArticle("Calculatrice", 7500);
    ligne(24, '-');
    afficherArticle("TOTAL", 8650);
    return 0;
}`,
      legende: '%-15s aligne le nom à gauche sur 15 caractères, %6d aligne le prix à droite sur 6. Change le caractère de la ligne (\'*\', \'#\').',
    },

    { type: 'titre', contenu: '2. Le passage par valeur' },
    {
      type: 'texte',
      contenu:
        "Quand on appelle `f(x)`, la fonction reçoit une **copie** de la valeur de x dans son paramètre. Si elle modifie ce paramètre, elle modifie **sa copie**, pas la variable x de l'appelant. C'est le **passage par valeur**, le mode par défaut en C.",
    },
    {
      type: 'c',
      titre: 'La fonction travaille sur une copie',
      code: `#include <stdio.h>

void augmenter(int solde) {
    solde = solde + 5000;
    printf("Dans la fonction : %d\\n", solde);
}

int main() {
    int monSolde = 10000;
    augmenter(monSolde);
    printf("Dans main : %d\\n", monSolde);
    return 0;
}`,
      legende: "Dans la fonction, la copie vaut 15000 ; dans main, monSolde vaut toujours 10000. Le dépôt n'a pas été enregistré !",
    },

    { type: 'titre', contenu: '3. Le passage par adresse' },
    {
      type: 'texte',
      contenu:
        "Pour qu'une fonction **modifie** une variable de l'appelant, on lui donne l'**adresse** de cette variable (`&x`), exactement comme avec scanf. Dans la fonction, le paramètre est un **pointeur** (`int *p`), et `*p` désigne **la variable d'origine**. Le chapitre « Les pointeurs » approfondit cette notion ; pour l'instant, retiens la forme.",
    },
    {
      type: 'c',
      titre: 'Le dépôt enfin enregistré',
      code: `#include <stdio.h>

void deposer(int *solde, int montant) {
    *solde = *solde + montant;      /* *solde = la variable de main */
}

int main() {
    int monSolde = 10000;
    deposer(&monSolde, 5000);       /* on donne l'adresse */
    printf("Nouveau solde : %d F\\n", monSolde);
    return 0;
}`,
    },
    {
      type: 'c',
      titre: 'L\'échange de deux variables',
      code: `#include <stdio.h>

void echanger(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main() {
    int x = 3, y = 8;
    echanger(&x, &y);
    printf("x = %d, y = %d\\n", x, y);
    return 0;
}`,
      legende: "Sans les * et les &, l'échange se ferait sur des copies et x, y ne changeraient pas. Essaie de les enlever.",
    },
    {
      type: 'tableau',
      titre: 'Le même échange en Pascal',
      entetes: ['Pascal', 'C'],
      lignes: [
        ['procedure Echanger(var a, b : integer);', 'void echanger(int *a, int *b) {'],
        ['var tmp : integer;', '    int tmp;'],
        ['begin  tmp := a;  a := b;  b := tmp;  end;', '    tmp = *a;  *a = *b;  *b = tmp; }'],
        ['Echanger(x, y);', 'echanger(&x, &y);'],
      ],
      legende: "En Pascal, le mot **var** devant le paramètre suffit : le compilateur gère l'adresse tout seul. En C, on l'écrit soi-même avec & et *.",
    },

    { type: 'titre', contenu: '4. Variables locales et globales' },
    {
      type: 'tableau',
      entetes: ['Variable', 'Déclarée…', 'Visible…', 'Durée de vie'],
      lignes: [
        ['Locale', 'dans une fonction (ou ses paramètres)', 'seulement dans cette fonction', 'détruite à la fin de la fonction'],
        ['Globale', 'en dehors de toute fonction, en haut du fichier', 'dans toutes les fonctions', 'tout le programme'],
      ],
    },
    {
      type: 'c',
      titre: 'Locale ou globale ?',
      code: `#include <stdio.h>

int nbVentes = 0;               /* globale : visible partout */

void vendre(int montant) {
    int commission;             /* locale à vendre */
    commission = montant * 5 / 100;
    nbVentes++;
    printf("Vente %d : commission %d F\\n", nbVentes, commission);
}

int main() {
    vendre(20000);
    vendre(45000);
    vendre(8000);
    printf("Total : %d ventes\\n", nbVentes);
    return 0;
}`,
      legende: "commission n'existe que dans vendre : main ne peut pas l'utiliser. nbVentes est globale : les deux fonctions la voient.",
    },
    {
      type: 'encadre',
      variante: 'astuce',
      titre: 'Limiter les variables globales',
      contenu:
        "Une variable globale peut être modifiée par **n'importe quelle** fonction : en cas d'erreur, il est difficile de trouver le coupable. Préfère passer les données en **paramètres** et récupérer les résultats par **return**. Les globales se réservent aux vraies données partagées (un compteur général, une configuration).",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Procédure = fonction **void** : elle agit, ne renvoie rien.',
        'Par défaut, passage **par valeur** : la fonction reçoit une copie, l\'original ne change pas.',
        'Pour modifier une variable : paramètre `int *p`, appel `f(&x)`, et `*p` dans la fonction. En Pascal : **var**.',
        'Variable **locale** : vit dans sa fonction ; **globale** : visible partout (à limiter).',
      ],
    },
    {
      type: 'quiz',
      question: 'void f(int n) { n = 0; } — après int a = 7; f(a); que vaut a ?',
      options: ['0', '7', 'Erreur de compilation'],
      bonneReponse: 1,
      explication: 'Passage par valeur : f modifie sa copie n, la variable a garde la valeur 7.',
    },
    {
      type: 'quiz',
      question: 'Quel est l\'équivalent C du paramètre Pascal « var total : real » ?',
      options: ['float total', 'float *total', 'float &total'],
      bonneReponse: 1,
      explication: 'Un paramètre var (modifiable) devient un pointeur en C : float *total, et on appelle avec &total.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : quotient et reste',
      enonce: 'Écris la procédure void diviser(int a, int b, int *q, int *r) qui calcule le quotient et le reste de a par b, puis son appel dans main pour a = 47 et b = 5.',
      langage: 'c',
      solution: `void diviser(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}

int main() {
    int quotient, reste;
    diviser(47, 5, &quotient, &reste);
    printf("47 = 5 x %d + %d\\n", quotient, reste);   /* 47 = 5 x 9 + 2 */
    return 0;
}`,
      explication: 'return ne renvoie qu\'une seule valeur. Pour « renvoyer » deux résultats, on passe deux adresses.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le guichet automatique',
      enonce:
        "Une banque veut simuler son guichet automatique. Le solde du client est une variable de main. Le menu propose : 1. Consulter, 2. Déposer, 3. Retirer, 4. Quitter. Un retrait est refusé si le solde est insuffisant.",
      questions: [
        'Écris la procédure afficherMenu().',
        'Écris la procédure deposer(float *solde, float montant).',
        'Écris la fonction int retirer(float *solde, float montant) qui renvoie 1 si le retrait est accepté, 0 sinon.',
        'Écris le main avec une boucle do … while et un switch.',
        'Pourquoi solde est-il passé par adresse à deposer et à retirer, mais pas à une procédure afficherSolde ?',
      ],
      langage: 'texte',
      solution: `1. void afficherMenu() {
       printf("\\n1. Consulter\\n2. Deposer\\n3. Retirer\\n4. Quitter\\nChoix : ");
   }

2. void deposer(float *solde, float montant) {
       *solde = *solde + montant;
   }

3. int retirer(float *solde, float montant) {
       if (montant > *solde) {
           return 0;               /* refusé */
       }
       *solde = *solde - montant;
       return 1;                   /* accepté */
   }

4. int main() {
       float solde = 50000, montant;
       int choix;
       do {
           afficherMenu();
           scanf("%d", &choix);
           switch (choix) {
               case 1:
                   printf("Solde : %.0f F\\n", solde);
                   break;
               case 2:
                   printf("Montant : ");
                   scanf("%f", &montant);
                   deposer(&solde, montant);
                   break;
               case 3:
                   printf("Montant : ");
                   scanf("%f", &montant);
                   if (!retirer(&solde, montant)) {
                       printf("Solde insuffisant\\n");
                   }
                   break;
               case 4:
                   printf("Au revoir\\n");
                   break;
               default:
                   printf("Choix invalide\\n");
           }
       } while (choix != 4);
       return 0;
   }

5. deposer et retirer MODIFIENT le solde : elles ont besoin de l'adresse
   de la variable de main. afficherSolde ne fait que LIRE le solde :
   une copie (passage par valeur) suffit.`,
      explication: 'La question 5 est la question de cours type : on passe par adresse uniquement quand la fonction doit modifier la variable de l\'appelant.',
    },
  ],
  exercice: {
    id: 'c-nombres-premiers',
    titre: 'Les nombres premiers',
    consigne:
      'Complète la fonction int estPremier(int n) : elle renvoie 1 si n est premier (divisible seulement par 1 et par lui-même, et n ≥ 2), 0 sinon. Le programme affiche les nombres premiers jusqu\'à N. Le test tape 20 : on attend « Premiers : 2 3 5 7 11 13 17 19 ».',
    langage: 'c',
    entree: '20',
    codeDepart: `#include <stdio.h>

int estPremier(int n) {
    // Renvoie 0 si n < 2 ou si n a un diviseur entre 2 et n - 1
    return 1;
}

int main() {
    int N, i;
    scanf("%d", &N);
    printf("Premiers :");
    for (i = 1; i <= N; i++) {
        if (estPremier(i)) printf(" %d", i);
    }
    printf("\\n");
    return 0;
}`,
    sortieAttendue: ['Premiers : 2 3 5 7 11 13 17 19'],
    indice: 'if (n < 2) return 0; puis for (d = 2; d < n; d++) if (n % d == 0) return 0; et à la fin return 1;',
    solution: `#include <stdio.h>

int estPremier(int n) {
    int d;
    if (n < 2) return 0;
    for (d = 2; d < n; d++) {
        if (n % d == 0) return 0;
    }
    return 1;
}

int main() {
    int N, i;
    scanf("%d", &N);
    printf("Premiers :");
    for (i = 1; i <= N; i++) {
        if (estPremier(i)) printf(" %d", i);
    }
    printf("\\n");
    return 0;
}`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'fonctions-tableaux-et-recursivite',
  titre: 'Fonctions et tableaux, récursivité',
  duree: '40 min',
  objectifs: [
    'Passer un tableau ou une chaîne en paramètre',
    'Découper un programme complet en fonctions (saisie, calcul, affichage)',
    'Comprendre une fonction récursive : cas de base et appel récursif',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Fonctions, tableaux et récursivité', sousTitre: 'Le résumé en 2 minutes', narration: 'Les tableaux en paramètre et la récursivité, en deux minutes.' },
      {
        type: 'points',
        titre: 'Un tableau en paramètre',
        points: ['float moyenne(float t[], int n)', 'On passe aussi la taille n', 'La fonction travaille sur le tableau d\'origine'],
        narration: "Pour passer un tableau à une fonction, on écrit des crochets vides, et on passe aussi sa taille. Attention : contrairement aux variables simples, la fonction travaille directement sur le tableau d'origine, et peut donc le modifier.",
      },
      {
        type: 'code',
        titre: 'Une fonction qui s\'appelle elle-même',
        lignes: ['int fact(int n) {', '    if (n <= 1) return 1;', '    return n * fact(n - 1);', '}'],
        etapes: [
          { ligne: 2, variables: { appel: 'fact(3)' }, note: '3 × fact(2)' },
          { ligne: 2, variables: { appel: 'fact(2)' }, note: '2 × fact(1)' },
          { ligne: 1, variables: { appel: 'fact(1)' }, note: 'Cas de base : renvoie 1' },
          { ligne: 2, variables: { résultat: '3 × 2 × 1 = 6' } },
        ],
        narration: "Une fonction récursive s'appelle elle-même avec un problème plus petit. Factorielle de trois vaut trois fois factorielle de deux, et ainsi de suite jusqu'au cas de base, factorielle de un, qui vaut un.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Passer un tableau à une fonction' },
    {
      type: 'texte',
      contenu:
        "Pour qu'une fonction traite un tableau, on écrit le paramètre avec des **crochets vides** : `float t[]`. La fonction ne connaît pas la taille du tableau : on la passe dans un **second paramètre** (`int n`). À l'appel, on écrit seulement le **nom** du tableau, sans crochets : `moyenne(notes, 5)`.",
    },
    {
      type: 'c',
      titre: 'Moyenne et maximum d\'un tableau',
      code: `#include <stdio.h>

float moyenne(float t[], int n) {
    int i;
    float somme = 0;
    for (i = 0; i < n; i++) somme += t[i];
    return somme / n;
}

float maximum(float t[], int n) {
    int i;
    float max = t[0];
    for (i = 1; i < n; i++) {
        if (t[i] > max) max = t[i];
    }
    return max;
}

int main() {
    float notes[5] = {12, 8.5, 15, 11, 16.5};
    printf("Moyenne : %.2f\\n", moyenne(notes, 5));
    printf("Meilleure note : %.2f\\n", maximum(notes, 5));
    return 0;
}`,
      legende: 'Les mêmes fonctions marchent pour n\'importe quel tableau de réels, de n\'importe quelle taille : c\'est tout l\'intérêt.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Un tableau n\'est jamais copié',
      contenu:
        "Contrairement à une variable simple, un tableau est **toujours passé par adresse** : le nom d'un tableau est déjà l'adresse de sa première case. La fonction travaille donc sur le **tableau d'origine** et peut le **modifier**, sans & ni *. C'est pratique pour une fonction de saisie ou de tri, mais il faut y penser : une fonction peut abîmer un tableau par erreur.",
    },
    {
      type: 'c',
      titre: 'Des fonctions qui remplissent et trient un tableau',
      code: `#include <stdio.h>

void saisir(int t[], int n) {
    int i;
    for (i = 0; i < n; i++) scanf("%d", &t[i]);
}

void trier(int t[], int n) {
    int i, j, tmp;
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (t[j] < t[i]) { tmp = t[i]; t[i] = t[j]; t[j] = tmp; }
}

void afficher(int t[], int n) {
    int i;
    for (i = 0; i < n; i++) printf("%d ", t[i]);
    printf("\\n");
}

int main() {
    int ventes[6];
    saisir(ventes, 6);
    trier(ventes, 6);
    printf("Ventes triees : ");
    afficher(ventes, 6);
    return 0;
}`,
      entree: '45000 12000 78000 30000 5000 61000',
      legende: 'main ne contient plus que 4 lignes lisibles comme une phrase : saisir, trier, afficher. Les détails sont rangés dans les fonctions.',
    },
    {
      type: 'texte',
      contenu:
        "Une **chaîne** se passe de la même façon : `int compterVoyelles(char s[])`. Pas besoin de passer sa longueur, puisque la fin est marquée par **'\\0'**.",
    },

    { type: 'titre', contenu: '2. La récursivité' },
    {
      type: 'texte',
      contenu:
        "Une fonction **récursive** est une fonction qui **s'appelle elle-même**. Elle résout un problème en le ramenant au **même problème, en plus petit**. Elle doit toujours avoir un **cas de base** : une situation simple où elle répond directement, sans s'appeler. Sinon, les appels ne s'arrêtent jamais et le programme plante.",
    },
    {
      type: 'tableau',
      titre: 'La factorielle : n! = n × (n − 1) × … × 1',
      entetes: ['Version itérative (boucle)', 'Version récursive'],
      lignes: [
        ['long fact(int n) {', 'long fact(int n) {'],
        ['    long f = 1; int i;', '    if (n <= 1) return 1;        /* cas de base */'],
        ['    for (i = 2; i <= n; i++) f = f * i;', '    return n * fact(n - 1);      /* appel récursif */'],
        ['    return f;  }', '}'],
      ],
    },
    {
      type: 'c',
      titre: 'Factorielle et puissance récursives',
      code: `#include <stdio.h>

long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

long puissance(int x, int n) {
    if (n == 0) return 1;              /* x^0 = 1 */
    return x * puissance(x, n - 1);    /* x^n = x × x^(n-1) */
}

int main() {
    int i;
    for (i = 1; i <= 6; i++) {
        printf("%d! = %ld\\n", i, fact(i));
    }
    printf("2^10 = %ld\\n", puissance(2, 10));
    return 0;
}`,
      legende: 'Fais la trace de fact(4) sur une feuille : 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1 = 24.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Tableau en paramètre : `float t[]` + la taille `int n` ; appel : `f(notes, 5)`.',
        'Un tableau est toujours passé **par adresse** : la fonction peut le modifier.',
        'Bien découper : une fonction = une tâche (saisir, calculer, afficher).',
        'Récursivité : un **cas de base** (sans appel) + un **appel sur un problème plus petit**.',
      ],
    },
    {
      type: 'quiz',
      question: 'Que manque-t-il à int f(int n) { return n + f(n - 1); } ?',
      options: ['Un prototype', 'Un cas de base, par exemple if (n == 0) return 0;', 'Un paramètre de plus'],
      bonneReponse: 1,
      explication: 'Sans cas de base, f s\'appelle à l\'infini (f(3), f(2), f(1), f(0), f(-1)…) et le programme plante.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : trace d\'une fonction récursive',
      enonce: 'Que renvoie somme(4) ?\n\nint somme(int n) {\n    if (n == 0) return 0;\n    return n + somme(n - 1);\n}',
      langage: 'texte',
      solution: `somme(4) = 4 + somme(3)
         = 4 + 3 + somme(2)
         = 4 + 3 + 2 + somme(1)
         = 4 + 3 + 2 + 1 + somme(0)
         = 4 + 3 + 2 + 1 + 0
         = 10`,
      explication: 'somme(n) calcule 1 + 2 + … + n. Le cas de base est somme(0) = 0.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion des notes d\'une classe',
      enonce:
        "On veut gérer les notes d'une classe de N étudiants (N ≤ 40) avec un programme découpé en sous-programmes.",
      questions: [
        'Écris la procédure saisirNotes(float t[], int n) qui contrôle que chaque note est entre 0 et 20.',
        'Écris la fonction float moyenneClasse(float t[], int n).',
        'Écris la fonction int nbAuDessus(float t[], int n, float seuil).',
        'Écris le programme principal qui lit N, appelle ces sous-programmes et affiche la moyenne et le nombre d\'admis.',
        'Écris l\'en-tête Pascal de la procédure saisirNotes. Faut-il le mot var ? Pourquoi ?',
      ],
      langage: 'texte',
      solution: `1. void saisirNotes(float t[], int n) {
       int i;
       for (i = 0; i < n; i++) {
           do {
               printf("Note %d : ", i + 1);
               scanf("%f", &t[i]);
           } while (t[i] < 0 || t[i] > 20);
       }
   }

2. float moyenneClasse(float t[], int n) {
       int i;
       float s = 0;
       for (i = 0; i < n; i++) s += t[i];
       return s / n;
   }

3. int nbAuDessus(float t[], int n, float seuil) {
       int i, nb = 0;
       for (i = 0; i < n; i++) {
           if (t[i] >= seuil) nb++;
       }
       return nb;
   }

4. int main() {
       float notes[40];
       int n;
       do {
           printf("Nombre d'etudiants (1 a 40) : ");
           scanf("%d", &n);
       } while (n < 1 || n > 40);
       saisirNotes(notes, n);
       printf("Moyenne : %.2f\\n", moyenneClasse(notes, n));
       printf("Admis : %d\\n", nbAuDessus(notes, n, 10));
       return 0;
   }

5. type TabNotes = array[1..40] of real;
   procedure SaisirNotes(var t : TabNotes; n : integer);
   Oui : la procédure REMPLIT le tableau, elle doit modifier celui du
   programme principal. Sans var, Pascal travaillerait sur une copie.
   (En C, ce n'est pas nécessaire : un tableau est toujours passé par adresse.)`,
      explication: "La question 5 souligne une vraie différence entre les deux langages : en Pascal, un tableau est copié sauf avec var ; en C, il n'est jamais copié.",
    },
  ],
  exercice: {
    id: 'c-fonctions-tableau',
    titre: 'Des fonctions sur un tableau',
    consigne:
      'Complète les fonctions moyenne et compterAdmis (notes ≥ 10). Le programme lit n puis n notes. Le test tape « 4 » puis « 12 15 9 14 » : on attend « Moyenne : 12.50 » et « Admis : 3 ».',
    langage: 'c',
    entree: '4\n12 15 9 14',
    codeDepart: `#include <stdio.h>

float moyenne(float t[], int n) {
    // Calcule et renvoie la moyenne des n notes
    return 0;
}

int compterAdmis(float t[], int n) {
    // Renvoie le nombre de notes >= 10
    return 0;
}

int main() {
    float notes[40];
    int n, i;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%f", &notes[i]);
    printf("Moyenne : %.2f\\n", moyenne(notes, n));
    printf("Admis : %d\\n", compterAdmis(notes, n));
    return 0;
}`,
    sortieAttendue: ['Moyenne : 12.50', 'Admis : 3'],
    indice: 'Dans moyenne : float s = 0; une boucle qui ajoute t[i], puis return s / n;. Dans compterAdmis : un compteur nb initialisé à 0.',
    solution: `#include <stdio.h>

float moyenne(float t[], int n) {
    int i;
    float s = 0;
    for (i = 0; i < n; i++) s += t[i];
    return s / n;
}

int compterAdmis(float t[], int n) {
    int i, nb = 0;
    for (i = 0; i < n; i++) {
        if (t[i] >= 10) nb++;
    }
    return nb;
}

int main() {
    float notes[40];
    int n, i;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%f", &notes[i]);
    printf("Moyenne : %.2f\\n", moyenne(notes, n));
    printf("Admis : %d\\n", compterAdmis(notes, n));
    return 0;
}`,
  },
}

export const leconsFonctionsC: Lecon[] = [lecon1, lecon2, lecon3]
