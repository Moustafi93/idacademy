import type { Lecon } from '../types'

/*
 * Algorithmique — Chapitre 8 : Enregistrements et fichiers (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'les-enregistrements',
  titre: 'Les enregistrements',
  duree: '30 min',
  objectifs: [
    'Comprendre l\'intérêt d\'un enregistrement (structure)',
    'Déclarer un type enregistrement et ses champs',
    'Accéder aux champs avec le point, saisir et afficher un enregistrement',
    'Imbriquer des enregistrements et les traduire en JavaScript (objets)',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les enregistrements', sousTitre: 'Le résumé en 2 minutes', narration: 'Les enregistrements, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une fiche, plusieurs informations',
        points: ['Un étudiant : matricule, nom, moyenne', 'Des types différents, mais un seul objet', 'Un enregistrement regroupe ces champs'],
        narration: "Un étudiant a un matricule, un nom et une moyenne : des informations de types différents qui décrivent un seul objet. Un enregistrement les regroupe dans une seule variable, comme une fiche.",
      },
      {
        type: 'code',
        titre: 'Le point pour accéder à un champ',
        lignes: ['e.nom ← "KONE Awa"', 'e.moyenne ← 13.5', 'Écrire(e.nom, " : ", e.moyenne)'],
        etapes: [
          { ligne: 0, variables: { 'e.nom': '"KONE Awa"' } },
          { ligne: 1, variables: { 'e.nom': '"KONE Awa"', 'e.moyenne': '13.5' } },
          { ligne: 2, variables: { 'e.nom': '"KONE Awa"', 'e.moyenne': '13.5' }, sortie: 'KONE Awa : 13.5' },
        ],
        narration: "On accède à chaque champ avec un point : e point nom, e point moyenne. Chaque champ s'utilise comme une variable ordinaire.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des enregistrements ?' },
    {
      type: 'texte',
      contenu:
        "Un **tableau** regroupe des valeurs du **même type**. Mais une **fiche** (un étudiant, un produit, un client) contient des informations de **types différents** : un nom (chaîne), un âge (entier), une moyenne (réel). Un **enregistrement** (on dit aussi **structure**) regroupe ces informations sous un seul nom. Chaque information est un **champ**. C'est la traduction directe d'une **entité** de Merise ou d'une **ligne** d'une table de base de données.",
    },
    {
      type: 'encadre',
      variante: 'exemple',
      titre: 'Une comparaison',
      contenu:
        "La **fiche d'inscription** à l'école : un seul formulaire avec plusieurs cases (nom, prénoms, date de naissance, filière, téléphone). Le **modèle** de formulaire, c'est le **type** enregistrement ; chaque formulaire rempli par un étudiant est une **variable** de ce type.",
    },

    { type: 'titre', contenu: '2. Déclarer un type enregistrement' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Déclaration du type, puis des variables',
      code: `Type
    Etudiant = Enregistrement
        matricule : chaîne
        nom : chaîne
        age : entier
        moyenne : réel
    FinEnregistrement

Variables
    e1, e2 : Etudiant`,
      legende: 'On déclare d\'abord le TYPE (le modèle), puis des VARIABLES de ce type. Certains cours écrivent « Structure … FinStructure » : c\'est la même chose.',
    },
    {
      type: 'tableau',
      titre: 'Accéder aux champs',
      entetes: ['Instruction', 'Effet'],
      lignes: [
        ['e1.nom ← "KONE Awa"', 'affecte le champ nom'],
        ['Lire(e1.moyenne)', 'saisit le champ moyenne au clavier'],
        ['Écrire(e1.nom, " : ", e1.moyenne)', 'affiche deux champs'],
        ['Si e1.moyenne >= 10 Alors …', 'utilise un champ dans une condition'],
        ['e2 ← e1', 'copie TOUS les champs de e1 dans e2'],
      ],
      legende: 'On ne peut pas écrire Lire(e1) ou Écrire(e1) d\'un coup : on lit et on affiche champ par champ. En revanche, l\'affectation e2 ← e1 copie l\'enregistrement entier.',
    },

    { type: 'titre', contenu: '3. Enregistrements imbriqués' },
    {
      type: 'texte',
      contenu:
        "Un champ peut être lui-même un enregistrement. Une **date** (jour, mois, année) sert dans beaucoup de fiches : on la déclare une fois comme type, puis on l'utilise comme champ. Pour accéder à un sous-champ, on enchaîne les points : `c.naissance.annee`.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Un client avec sa date de naissance',
      code: `Type
    Date = Enregistrement
        jour, mois, annee : entier
    FinEnregistrement
    Client = Enregistrement
        nom : chaîne
        telephone : chaîne
        naissance : Date
    FinEnregistrement

Variables
    c : Client
Début
    Lire(c.nom, c.telephone)
    Lire(c.naissance.jour, c.naissance.mois, c.naissance.annee)
    Écrire(c.nom, " a ", 2026 - c.naissance.annee, " ans")
Fin`,
    },

    { type: 'titre', contenu: '4. En JavaScript : les objets' },
    {
      type: 'texte',
      contenu:
        "En JavaScript, un enregistrement s'écrit avec un **objet** : des paires `champ: valeur` entre accolades. On accède aux champs avec le **point**, exactement comme en algorithme.",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Un étudiant en JavaScript',
      code: `let e = {
  matricule: "BTS-2041",
  nom: "KONE Awa",
  naissance: { jour: 12, mois: 5, annee: 2005 },
  moyenne: 13.5,
};

e.moyenne = e.moyenne + 0.5;          // modifier un champ
console.log(e.nom + " (" + e.matricule + ")");
console.log("Née en " + e.naissance.annee + ", moyenne : " + e.moyenne);
console.log(e.moyenne >= 10 ? "Admise" : "Ajournée");`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Un enregistrement regroupe des **champs** de types différents.',
        'Déclaration : `Type Nom = Enregistrement … FinEnregistrement`, puis `Variables v : Nom`.',
        'Accès : `v.champ` ; on lit et on affiche **champ par champ**.',
        '`e2 ← e1` copie tout l\'enregistrement.',
        'Imbrication : `c.naissance.annee`. JavaScript : un objet `{ nom: …, age: … }`.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quelle instruction est incorrecte avec e : Etudiant ?',
      options: ['Lire(e.nom)', 'Écrire(e)', 'e.age ← 20'],
      bonneReponse: 1,
      explication: 'On ne peut pas afficher un enregistrement d\'un seul coup : il faut afficher ses champs un par un.',
    },

    { type: 'titre', contenu: "Exercices d'application" },
    {
      type: 'exercice-corrige',
      niveau: 'application',
      titre: 'Application 1 : définir des types',
      enonce: 'Déclare les types enregistrement suivants.',
      questions: [
        'Un produit : code, désignation, prix unitaire, quantité en stock.',
        'Un abonné de téléphonie : numéro, nom, opérateur, date d\'abonnement, crédit.',
      ],
      langage: 'algo',
      solution: `Type
    Produit = Enregistrement
        code : chaîne
        designation : chaîne
        prix : réel
        stock : entier
    FinEnregistrement

    Date = Enregistrement
        jour, mois, annee : entier
    FinEnregistrement

    Abonne = Enregistrement
        numero : chaîne          { une chaîne : il commence par 0 }
        nom : chaîne
        operateur : chaîne
        dateAbonnement : Date
        credit : réel
    FinEnregistrement`,
      explication: 'Un numéro de téléphone est une chaîne : on ne fait pas de calcul dessus, et un entier perdrait le 0 du début.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La fiche de paie',
      enonce:
        "Une PME de Marcory veut éditer la fiche de paie d'un employé. Un employé a : un matricule, un nom, un salaire de base, un nombre d'heures supplémentaires et un nombre d'enfants. Une heure supplémentaire est payée 2 500 F. Les cotisations sociales représentent 6,3 % du salaire brut. Une prime de 5 000 F est versée par enfant (au plus 6 enfants).",
      questions: [
        'Déclare le type Employe.',
        'Écris la fonction SalaireBrut(e : Employe) : réel.',
        'Écris la fonction SalaireNet(e : Employe) : réel.',
        'Écris l\'algorithme qui saisit un employé et affiche sa fiche de paie.',
      ],
      langage: 'texte',
      solution: `1. Type
       Employe = Enregistrement
           matricule : chaîne
           nom : chaîne
           salaireBase : réel
           heuresSup : entier
           enfants : entier
       FinEnregistrement

2. Fonction SalaireBrut(e : Employe) : réel
   Variables nbEnfants : entier
   Début
       nbEnfants ← e.enfants
       Si nbEnfants > 6 Alors nbEnfants ← 6 FinSi
       Retourner e.salaireBase + e.heuresSup * 2500 + nbEnfants * 5000
   FinFonction

3. Fonction SalaireNet(e : Employe) : réel
   Début
       Retourner SalaireBrut(e) * (1 - 0.063)
   FinFonction

4. Algorithme FicheDePaie
   Variables emp : Employe
   Début
       Écrire("Matricule, nom : ")
       Lire(emp.matricule, emp.nom)
       Écrire("Salaire de base, heures sup., enfants : ")
       Lire(emp.salaireBase, emp.heuresSup, emp.enfants)
       Écrire("Employé : ", emp.nom, " (", emp.matricule, ")")
       Écrire("Salaire brut : ", SalaireBrut(emp), " F")
       Écrire("Cotisations : ", SalaireBrut(emp) * 0.063, " F")
       Écrire("Salaire net : ", SalaireNet(emp), " F")
   Fin`,
      explication: 'Passer l\'enregistrement entier en paramètre (e : Employe) évite de passer cinq paramètres séparés : c\'est un des grands intérêts des enregistrements.',
    },
  ],
  exercice: {
    id: 'algo-enregistrement-article',
    titre: 'La fiche d\'un article',
    consigne:
      'L\'objet article a trois champs : nom, quantite et prix. Calcule le total (quantite × prix) en utilisant les champs, puis affiche « Riz : 13500 F ».',
    langage: 'javascript',
    codeDepart: `let article = { nom: "Riz", quantite: 3, prix: 4500 };
let total = 0;

// Calcule total à partir des champs de article, puis affiche le résultat

`,
    sortieAttendue: ['Riz : 13500 F'],
    indice: 'total = article.quantite * article.prix; console.log(article.nom + " : " + total + " F");',
    solution: `let article = { nom: "Riz", quantite: 3, prix: 4500 };
let total = 0;

total = article.quantite * article.prix;
console.log(article.nom + " : " + total + " F");
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'tableaux-d-enregistrements',
  titre: 'Les tableaux d\'enregistrements',
  duree: '35 min',
  objectifs: [
    'Déclarer et parcourir un tableau d\'enregistrements',
    'Rechercher, compter et trouver le meilleur selon un champ',
    'Trier un tableau d\'enregistrements selon un champ',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les tableaux d\'enregistrements', sousTitre: 'Le résumé en 2 minutes', narration: 'Les tableaux d\'enregistrements, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une liste de fiches',
        points: ['classe : Tableau[1..40] d\'Etudiant', 'classe[i] : la fiche n° i', 'classe[i].moyenne : un champ de cette fiche'],
        narration: "Un tableau d'enregistrements est une liste de fiches. classe de i est la fiche numéro i, et classe de i point moyenne est la moyenne de cet étudiant.",
      },
      {
        type: 'points',
        titre: 'Trier sans mélanger',
        points: ['On compare un champ (la moyenne)', 'On échange les fiches ENTIÈRES', 'Le nom reste avec sa moyenne'],
        narration: "Pour trier, on compare un champ, mais on échange les fiches entières : chaque nom reste avec sa moyenne. Plus besoin de tableaux parallèles.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Déclarer et parcourir' },
    {
      type: 'texte',
      contenu:
        "Pour gérer **plusieurs** fiches, on combine les deux outils : un **tableau** dont chaque case est un **enregistrement**. Cela remplace avantageusement les « tableaux parallèles » (un tableau de noms + un tableau de moyennes) : toutes les informations d'un étudiant restent **ensemble** dans la même case. C'est l'image en mémoire d'une **table** de base de données.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Saisir et afficher une classe',
      code: `Constante NMAX = 40
Type
    Etudiant = Enregistrement
        nom : chaîne
        moyenne : réel
    FinEnregistrement
    TabEtudiants = Tableau[1..NMAX] d'Etudiant

Variables
    classe : TabEtudiants
    n, i : entier
Début
    Lire(n)
    Pour i ← 1 à n Faire
        Lire(classe[i].nom, classe[i].moyenne)
    FinPour
    Pour i ← 1 à n Faire
        Écrire(classe[i].nom, " : ", classe[i].moyenne)
    FinPour
Fin`,
      legende: 'classe[i].moyenne : d\'abord l\'indice (quelle fiche), puis le point (quel champ).',
    },

    { type: 'titre', contenu: '2. Les traitements classiques' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Le major, le nombre d\'admis et la recherche d\'un nom',
      code: `{ Le major : on garde l'INDICE du meilleur }
pos ← 1
Pour i ← 2 à n Faire
    Si classe[i].moyenne > classe[pos].moyenne Alors
        pos ← i
    FinSi
FinPour
Écrire("Major : ", classe[pos].nom, " avec ", classe[pos].moyenne)

{ Le nombre d'admis }
nb ← 0
Pour i ← 1 à n Faire
    Si classe[i].moyenne >= 10 Alors nb ← nb + 1 FinSi
FinPour

{ La recherche d'un nom }
trouvé ← Faux
i ← 1
TantQue NON trouvé ET i <= n Faire
    Si classe[i].nom = nomCherché Alors trouvé ← Vrai
    Sinon i ← i + 1
    FinSi
FinTantQue`,
      legende: 'Garder l\'indice pos (plutôt que la valeur max) donne accès à TOUS les champs de la fiche trouvée.',
    },

    { type: 'titre', contenu: '3. Trier selon un champ' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Classement par ordre de mérite (tri par sélection)',
      code: `Pour i ← 1 à n - 1 Faire
    posMax ← i
    Pour j ← i + 1 à n Faire
        Si classe[j].moyenne > classe[posMax].moyenne Alors
            posMax ← j
        FinSi
    FinPour
    tmp ← classe[i]                 { tmp : Etudiant }
    classe[i] ← classe[posMax]      { on échange les fiches ENTIÈRES }
    classe[posMax] ← tmp
FinPour`,
      legende: 'Pour un classement alphabétique, on compare le champ nom : classe[j].nom < classe[posMin].nom.',
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'En JavaScript : un tableau d\'objets',
      code: `let classe = [
  { nom: "Awa", moyenne: 13.5 },
  { nom: "Serge", moyenne: 9.75 },
  { nom: "Ali", moyenne: 15 },
  { nom: "Mariam", moyenne: 11.25 },
];

// Tri par moyenne décroissante (sélection)
for (let i = 0; i < classe.length - 1; i++) {
  let posMax = i;
  for (let j = i + 1; j < classe.length; j++) {
    if (classe[j].moyenne > classe[posMax].moyenne) posMax = j;
  }
  let tmp = classe[i];
  classe[i] = classe[posMax];
  classe[posMax] = tmp;
}
for (let i = 0; i < classe.length; i++) {
  console.log((i + 1) + ". " + classe[i].nom + " : " + classe[i].moyenne);
}`,
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`Tableau[1..N] d\'Etudiant` : chaque case est une fiche complète.',
        'Accès : `classe[i].champ` (indice, puis champ).',
        'Meilleur : mémoriser l\'**indice** pour garder accès à toute la fiche.',
        'Tri : comparer un champ, échanger les **fiches entières** (tmp du type enregistrement).',
      ],
    },
    {
      type: 'quiz',
      question: 'Pourquoi un tableau d\'enregistrements est-il préférable à deux tableaux parallèles noms et moyennes ?',
      options: ['Il prend moins de mémoire', 'Les informations d\'un étudiant restent ensemble : impossible de les désynchroniser', 'Il est plus rapide à trier'],
      bonneReponse: 1,
      explication: 'Avec des tableaux parallèles, il faut penser à échanger les deux tableaux à chaque fois. Avec des enregistrements, la fiche se déplace en bloc.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le stock d\'une quincaillerie',
      enonce:
        "Une quincaillerie d'Adjamé gère au plus 200 articles. Un article a : une référence, une désignation, une quantité en stock, un seuil de réapprovisionnement et un prix unitaire.",
      questions: [
        'Déclare les types Article et TabArticles.',
        'Écris la procédure AfficherACommander(t : TabArticles, n : entier) qui affiche les articles dont le stock est inférieur ou égal au seuil.',
        'Écris la fonction ValeurStock(t : TabArticles, n : entier) : réel.',
        'Écris la procédure Vendre(Var t : TabArticles, n : entier, ref : chaîne, qte : entier) qui diminue le stock de l\'article de référence ref, si le stock est suffisant ; sinon elle affiche un message.',
      ],
      langage: 'texte',
      solution: `1. Constante NMAX = 200
   Type
       Article = Enregistrement
           reference : chaîne
           designation : chaîne
           stock, seuil : entier
           prix : réel
       FinEnregistrement
       TabArticles = Tableau[1..NMAX] d'Article

2. Procédure AfficherACommander(t : TabArticles, n : entier)
   Variables i : entier
   Début
       Pour i ← 1 à n Faire
           Si t[i].stock <= t[i].seuil Alors
               Écrire(t[i].reference, " ", t[i].designation, " : ", t[i].stock)
           FinSi
       FinPour
   FinProcédure

3. Fonction ValeurStock(t : TabArticles, n : entier) : réel
   Variables i : entier ; v : réel
   Début
       v ← 0
       Pour i ← 1 à n Faire
           v ← v + t[i].stock * t[i].prix
       FinPour
       Retourner v
   FinFonction

4. Procédure Vendre(Var t : TabArticles, n : entier, ref : chaîne, qte : entier)
   Variables i : entier ; trouvé : booléen
   Début
       trouvé ← Faux
       i ← 1
       TantQue NON trouvé ET i <= n Faire
           Si t[i].reference = ref Alors trouvé ← Vrai
           Sinon i ← i + 1
           FinSi
       FinTantQue
       Si NON trouvé Alors
           Écrire("Référence inconnue")
       SinonSi t[i].stock < qte Alors
           Écrire("Stock insuffisant : ", t[i].stock, " disponible(s)")
       Sinon
           t[i].stock ← t[i].stock - qte
       FinSi
   FinProcédure`,
      explication: 'Vendre modifie le tableau : il est en Var. Les deux autres sous-programmes ne font que le lire.',
    },
  ],
  exercice: {
    id: 'algo-major-objets',
    titre: 'Le major de la classe',
    consigne:
      'Le tableau classe contient des objets { nom, moyenne }. Trouve l\'indice du meilleur étudiant et compte les admis (moyenne ≥ 10). On attend « Major : Ali (15.5) » et « Admis : 3 ».',
    langage: 'javascript',
    codeDepart: `let classe = [
  { nom: "Awa", moyenne: 13.5 },
  { nom: "Yao", moyenne: 9 },
  { nom: "Ali", moyenne: 15.5 },
  { nom: "Mariam", moyenne: 11 },
];
let pos = 0;
let admis = 0;

// Parcours la classe : mets à jour pos (meilleure moyenne) et admis


console.log("Major : " + classe[pos].nom + " (" + classe[pos].moyenne + ")");
console.log("Admis : " + admis);
`,
    sortieAttendue: ['Major : Ali (15.5)', 'Admis : 3'],
    indice: 'for (let i = 0; i < classe.length; i++) { if (classe[i].moyenne > classe[pos].moyenne) pos = i; if (classe[i].moyenne >= 10) admis++; }',
    solution: `let classe = [
  { nom: "Awa", moyenne: 13.5 },
  { nom: "Yao", moyenne: 9 },
  { nom: "Ali", moyenne: 15.5 },
  { nom: "Mariam", moyenne: 11 },
];
let pos = 0;
let admis = 0;

for (let i = 0; i < classe.length; i++) {
  if (classe[i].moyenne > classe[pos].moyenne) {
    pos = i;
  }
  if (classe[i].moyenne >= 10) {
    admis++;
  }
}

console.log("Major : " + classe[pos].nom + " (" + classe[pos].moyenne + ")");
console.log("Admis : " + admis);
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'les-fichiers-sequentiels',
  titre: 'Les fichiers séquentiels',
  duree: '40 min',
  objectifs: [
    'Comprendre le rôle d\'un fichier (conserver les données)',
    'Ouvrir, lire, écrire et fermer un fichier en algorithme',
    'Parcourir un fichier jusqu\'à la fin (FDF)',
    'Ajouter, rechercher et mettre à jour des enregistrements dans un fichier',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les fichiers', sousTitre: 'Le résumé en 2 minutes', narration: 'Les fichiers séquentiels, en deux minutes.' },
      {
        type: 'points',
        titre: 'Pourquoi des fichiers ?',
        points: ['Les variables disparaissent à la fin de l\'algorithme', 'Un fichier reste sur le disque', 'Il contient une suite d\'enregistrements'],
        narration: "Les variables disparaissent quand l'algorithme se termine. Un fichier reste sur le disque : il conserve une suite d'enregistrements, qu'on retrouve au prochain lancement.",
      },
      {
        type: 'code',
        titre: 'Lire tout un fichier',
        lignes: ['Ouvrir(f, "notes.dat", Lecture)', 'TantQue NON FDF(f) Faire', '    Lire(f, e)', '    Écrire(e.nom)', 'FinTantQue', 'Fermer(f)'],
        etapes: [
          { ligne: 0, variables: { f: 'ouvert' }, note: 'Ouvrir avant tout' },
          { ligne: 2, variables: { e: 'fiche 1' }, note: 'On lit une fiche à la fois' },
          { ligne: 1, variables: { FDF: 'Vrai' }, note: 'Fin de fichier : on sort' },
          { ligne: 5, variables: { f: 'fermé' } },
        ],
        narration: "On ouvre le fichier, puis on lit les fiches une par une tant qu'on n'est pas à la fin du fichier. Enfin, on le ferme.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Pourquoi des fichiers ?' },
    {
      type: 'texte',
      contenu:
        "Les variables (et les tableaux) sont en **mémoire vive** : elles disparaissent quand l'algorithme se termine. Pour **conserver** les données (la liste des clients, l'historique des ventes), on les enregistre dans un **fichier** sur le disque. Un fichier de données est une **suite d'enregistrements** du même type. Dans un fichier **séquentiel**, on lit les enregistrements **dans l'ordre**, du premier au dernier, comme une cassette qu'on écoute du début.",
    },
    {
      type: 'tableau',
      titre: 'Les opérations sur un fichier',
      entetes: ['Opération', 'Écriture algorithmique', 'Rôle'],
      lignes: [
        ['Déclarer', 'f : Fichier de Etudiant', 'un fichier dont chaque élément est un Etudiant'],
        ['Ouvrir', 'Ouvrir(f, "notes.dat", Lecture)', 'modes : Lecture, Écriture (efface), Ajout (à la fin)'],
        ['Lire', 'Lire(f, e)', 'lit l\'enregistrement suivant et le range dans e'],
        ['Écrire', 'Écrire(f, e)', 'écrit l\'enregistrement e dans le fichier'],
        ['Fin de fichier', 'FDF(f)', 'Vrai quand il n\'y a plus rien à lire'],
        ['Fermer', 'Fermer(f)', 'termine l\'utilisation du fichier'],
      ],
      legende: 'Les notations varient selon les professeurs (EOF au lieu de FDF, OuvrirFichier, LireFichier…) : le principe est identique. Utilise celle de ton cours.',
    },

    { type: 'titre', contenu: '2. Créer et lire un fichier' },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Créer le fichier des étudiants',
      code: `Algorithme CreerFichier
Type
    Etudiant = Enregistrement
        nom : chaîne
        moyenne : réel
    FinEnregistrement
Variables
    f : Fichier de Etudiant
    e : Etudiant
    n, i : entier
Début
    Ouvrir(f, "classe.dat", Écriture)        { crée le fichier (ou l'efface) }
    Lire(n)
    Pour i ← 1 à n Faire
        Lire(e.nom, e.moyenne)
        Écrire(f, e)                         { une fiche de plus dans le fichier }
    FinPour
    Fermer(f)
Fin`,
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Lire tout le fichier et calculer la moyenne de la classe',
      code: `Algorithme LireFichier
Variables
    f : Fichier de Etudiant
    e : Etudiant
    somme : réel
    nb : entier
Début
    somme ← 0
    nb ← 0
    Ouvrir(f, "classe.dat", Lecture)
    TantQue NON FDF(f) Faire
        Lire(f, e)
        Écrire(e.nom, " : ", e.moyenne)
        somme ← somme + e.moyenne
        nb ← nb + 1
    FinTantQue
    Fermer(f)
    Si nb > 0 Alors
        Écrire("Moyenne de la classe : ", somme / nb)
    FinSi
Fin`,
      legende: "On ne connaît pas à l'avance le nombre de fiches : la boucle TantQue NON FDF(f) les lit toutes, quel que soit leur nombre.",
    },

    { type: 'titre', contenu: '3. Ajouter, rechercher, mettre à jour' },
    {
      type: 'texte',
      contenu:
        "Pour **ajouter** une fiche sans effacer les autres, on ouvre en mode **Ajout**. Pour **rechercher**, on lit le fichier jusqu'à trouver la fiche (ou jusqu'à la fin). Pour **modifier** ou **supprimer** une fiche dans un fichier séquentiel, la méthode classique utilise un **fichier temporaire** : on recopie toutes les fiches dans le nouveau fichier, en modifiant (ou en sautant) celle qui est concernée, puis le nouveau fichier remplace l'ancien.",
    },
    {
      type: 'code',
      langage: 'algo',
      titre: 'Supprimer un étudiant avec un fichier temporaire',
      code: `Procédure Supprimer(nomASupprimer : chaîne)
Variables
    f, tmp : Fichier de Etudiant
    e : Etudiant
Début
    Ouvrir(f, "classe.dat", Lecture)
    Ouvrir(tmp, "temp.dat", Écriture)
    TantQue NON FDF(f) Faire
        Lire(f, e)
        Si e.nom <> nomASupprimer Alors
            Écrire(tmp, e)                   { on recopie toutes les autres fiches }
        FinSi
    FinTantQue
    Fermer(f)
    Fermer(tmp)
    Supprimer("classe.dat")
    Renommer("temp.dat", "classe.dat")
FinProcédure`,
      legende: 'Pour MODIFIER une fiche, même principe : on change ses champs avant de l\'écrire dans le fichier temporaire.',
    },
    {
      type: 'texte',
      contenu:
        "**En JavaScript dans le navigateur**, on ne peut pas écrire sur le disque de l'étudiant. Mais un fichier texte n'est rien d'autre qu'une **suite de lignes** : on le simule avec un tableau de chaînes, et on **découpe** chaque ligne avec `split` (comme un fichier CSV exporté d'Excel, où les champs sont séparés par des points-virgules).",
    },
    {
      type: 'code',
      langage: 'javascript',
      titre: 'Lire un « fichier » CSV ligne par ligne',
      code: `let fichier = [
  "KONE Awa;Abidjan;125000",
  "YAO Serge;Bouake;48000",
  "TRAORE Ali;San Pedro;210500",
];
let total = 0;
for (let i = 0; i < fichier.length; i++) {
  let champs = fichier[i].split(";");     // découpe la ligne en champs
  let client = { nom: champs[0], ville: champs[1], achats: Number(champs[2]) };
  console.log(client.nom + " (" + client.ville + ") : " + client.achats + " F");
  total = total + client.achats;
}
console.log("Total des achats : " + total + " F");`,
      legende: 'Number() convertit le texte "125000" en nombre : dans un fichier texte, tout est d\'abord du texte.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Un fichier conserve les données après la fin de l\'algorithme : c\'est une suite d\'enregistrements.',
        '`Ouvrir(f, nom, mode)` — Lecture, Écriture (efface), Ajout ; toujours `Fermer(f)`.',
        'Lecture complète : `TantQue NON FDF(f) Faire Lire(f, e) … FinTantQue`.',
        'Ajouter : mode **Ajout**. Modifier ou supprimer : **fichier temporaire**, puis remplacer l\'ancien.',
        'Accès séquentiel : on lit dans l\'ordre, du premier au dernier.',
      ],
    },
    {
      type: 'quiz',
      question: 'Pour ajouter une nouvelle vente à un fichier ventes.dat qui en contient déjà, quel mode d\'ouverture utiliser ?',
      options: ['Lecture', 'Écriture', 'Ajout'],
      bonneReponse: 2,
      explication: 'Écriture effacerait le fichier ; Ajout écrit à la suite des fiches existantes.',
    },
    {
      type: 'quiz',
      question: 'Pourquoi utilise-t-on TantQue NON FDF(f) plutôt qu\'une boucle Pour ?',
      options: ['Parce que Pour est interdit avec les fichiers', 'Parce qu\'on ne connaît pas à l\'avance le nombre de fiches', 'Parce que c\'est plus rapide'],
      bonneReponse: 1,
      explication: 'Le nombre de fiches d\'un fichier est inconnu : on lit jusqu\'à la fin.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le fichier des adhérents d\'une mutuelle',
      enonce:
        "Une mutuelle de fonctionnaires enregistre ses adhérents dans le fichier adherents.dat. Un adhérent a : un numéro, un nom, une ville et une cotisation mensuelle (réel).",
      questions: [
        'Déclare le type Adherent et le fichier.',
        'Écris la procédure AjouterAdherent(a : Adherent).',
        'Écris la fonction TotalCotisations() : réel qui parcourt le fichier.',
        'Écris la procédure ListerVille(v : chaîne) qui affiche les adhérents d\'une ville.',
        'Écris la procédure ModifierCotisation(num : entier, nouvelle : réel) avec un fichier temporaire.',
      ],
      langage: 'texte',
      solution: `1. Type
       Adherent = Enregistrement
           numero : entier
           nom : chaîne
           ville : chaîne
           cotisation : réel
       FinEnregistrement
   Variables
       f : Fichier de Adherent

2. Procédure AjouterAdherent(a : Adherent)
   Variables f : Fichier de Adherent
   Début
       Ouvrir(f, "adherents.dat", Ajout)
       Écrire(f, a)
       Fermer(f)
   FinProcédure

3. Fonction TotalCotisations() : réel
   Variables f : Fichier de Adherent ; a : Adherent ; t : réel
   Début
       t ← 0
       Ouvrir(f, "adherents.dat", Lecture)
       TantQue NON FDF(f) Faire
           Lire(f, a)
           t ← t + a.cotisation
       FinTantQue
       Fermer(f)
       Retourner t
   FinFonction

4. Procédure ListerVille(v : chaîne)
   Variables f : Fichier de Adherent ; a : Adherent
   Début
       Ouvrir(f, "adherents.dat", Lecture)
       TantQue NON FDF(f) Faire
           Lire(f, a)
           Si a.ville = v Alors
               Écrire(a.numero, " ", a.nom)
           FinSi
       FinTantQue
       Fermer(f)
   FinProcédure

5. Procédure ModifierCotisation(num : entier, nouvelle : réel)
   Variables f, tmp : Fichier de Adherent ; a : Adherent
   Début
       Ouvrir(f, "adherents.dat", Lecture)
       Ouvrir(tmp, "temp.dat", Écriture)
       TantQue NON FDF(f) Faire
           Lire(f, a)
           Si a.numero = num Alors
               a.cotisation ← nouvelle
           FinSi
           Écrire(tmp, a)
       FinTantQue
       Fermer(f)
       Fermer(tmp)
       Supprimer("adherents.dat")
       Renommer("temp.dat", "adherents.dat")
   FinProcédure`,
      explication: "Ce sujet reprend les 4 opérations de base sur un fichier (ajouter, parcourir, filtrer, modifier) : c'est la structure type d'un exercice sur les fichiers au BTS.",
    },
  ],
  exercice: {
    id: 'algo-fichier-csv',
    titre: 'Lire un fichier de notes',
    consigne:
      'Le « fichier » est un tableau de lignes « nom;note ». Lis chaque ligne, découpe-la avec split(";"), convertis la note avec Number, puis calcule la moyenne et le nombre d\'admis (note ≥ 10). On attend « Moyenne : 12 » et « Admis : 2 ».',
    langage: 'javascript',
    codeDepart: `let fichier = ["Awa;12", "Yao;15", "Ali;9"];
let somme = 0;
let admis = 0;

// Pour chaque ligne : découpe-la, récupère la note, mets à jour somme et admis


console.log("Moyenne : " + somme / fichier.length);
console.log("Admis : " + admis);
`,
    sortieAttendue: ['Moyenne : 12', 'Admis : 2'],
    indice: 'for (let i = 0; i < fichier.length; i++) { let champs = fichier[i].split(";"); let note = Number(champs[1]); somme += note; if (note >= 10) admis++; }',
    solution: `let fichier = ["Awa;12", "Yao;15", "Ali;9"];
let somme = 0;
let admis = 0;

for (let i = 0; i < fichier.length; i++) {
  let champs = fichier[i].split(";");
  let note = Number(champs[1]);
  somme = somme + note;
  if (note >= 10) {
    admis++;
  }
}

console.log("Moyenne : " + somme / fichier.length);
console.log("Admis : " + admis);
`,
  },
}

export const leconsEnregistrementsAlgo: Lecon[] = [lecon1, lecon2, lecon3]
