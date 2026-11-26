import type { Lecon } from '../types'

/*
 * Base de données — Chapitre 4 : Créer des tables en SQL (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 * Les exemples partent de la base « vide » : l'étudiant crée lui-même ses tables.
 * Les exercices vérifient la structure créée grâce à pragma_table_info (SQLite).
 */

const VERIF_PRODUIT = `-- Vérification (ne pas modifier) : structure de la table produit
SELECT name AS colonne, type, pk AS cle_primaire, "notnull" AS obligatoire
FROM pragma_table_info('produit');`

const VERIF_COMMANDE = `-- Vérification (ne pas modifier) : clé étrangère de la table commande
SELECT "table" AS table_referencee, "from" AS colonne, "to" AS colonne_referencee
FROM pragma_foreign_key_list('commande');`

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'create-table-et-types',
  titre: 'CREATE TABLE et les types de données',
  duree: '30 min',
  objectifs: [
    'Connaître le rôle du LDD (langage de définition des données)',
    'Créer une table avec CREATE TABLE',
    'Choisir les types de données : INT, DECIMAL, VARCHAR, CHAR, DATE',
    'Déclarer une clé primaire, NOT NULL et DEFAULT ; supprimer une table',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Créer une table', sousTitre: 'Le résumé en 2 minutes', narration: 'L\'instruction CREATE TABLE, en deux minutes.' },
      {
        type: 'code',
        titre: 'CREATE TABLE',
        lignes: ['CREATE TABLE produit (', '  code     VARCHAR(10) PRIMARY KEY,', '  libelle  VARCHAR(40) NOT NULL,', '  prix     DECIMAL(10,2),', '  stock    INT DEFAULT 0', ');'],
        etapes: [
          { ligne: 1, variables: { code: 'clé primaire' }, note: 'Identifie chaque produit' },
          { ligne: 2, variables: { libelle: 'obligatoire' }, note: 'NOT NULL : jamais vide' },
          { ligne: 4, variables: { stock: '0 par défaut' }, note: 'DEFAULT : valeur si on ne précise rien' },
        ],
        narration: "On donne le nom de la table, puis chaque colonne avec son type. La clé primaire identifie chaque ligne, NOT NULL rend une colonne obligatoire, et DEFAULT donne une valeur par défaut.",
      },
      {
        type: 'points',
        titre: 'Les types courants',
        points: ['INT : entier', 'DECIMAL(10,2) : montant', 'VARCHAR(n) : texte de longueur variable', 'DATE : date'],
        narration: "Les types les plus courants : INT pour un entier, DECIMAL pour un montant, VARCHAR pour un texte, et DATE pour une date.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Le langage de définition des données' },
    {
      type: 'texte',
      contenu:
        "Le SQL se divise en plusieurs parties. Le **LDD** (langage de définition des données, en anglais DDL) sert à **créer la structure** de la base : `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`. Le **LMD** (langage de manipulation des données) sert à travailler sur le **contenu** : `SELECT`, `INSERT`, `UPDATE`, `DELETE`. Créer les tables est la dernière étape de la conception : on passe du **MCD** (Merise) au **MLD** (le schéma relationnel), puis du MLD au **script SQL**.",
    },
    {
      type: 'tableau',
      entetes: ['Partie', 'Rôle', 'Instructions'],
      lignes: [
        ['LDD (définition)', 'créer et modifier la structure', 'CREATE, ALTER, DROP'],
        ['LMD (manipulation)', 'lire et modifier les données', 'SELECT, INSERT, UPDATE, DELETE'],
        ['LCD (contrôle)', 'gérer les droits des utilisateurs', 'GRANT, REVOKE'],
      ],
    },

    { type: 'titre', contenu: '2. La syntaxe de CREATE TABLE' },
    {
      type: 'code',
      langage: 'console',
      titre: 'Forme générale',
      code: `CREATE TABLE nom_table (
    colonne1  TYPE  [contraintes],
    colonne2  TYPE  [contraintes],
    ...
    [contraintes de table]
);`,
      legende: 'Les colonnes sont séparées par des virgules ; la dernière n\'en a pas. Le tout se termine par un point-virgule.',
    },
    {
      type: 'tableau',
      titre: 'Les types de données courants',
      entetes: ['Type', 'Contient', 'Exemple'],
      lignes: [
        ['INT (INTEGER)', 'un nombre entier', 'quantité, âge, nombre de places'],
        ['DECIMAL(p, d)', 'un nombre décimal exact : p chiffres dont d après la virgule', 'DECIMAL(10,2) pour un prix : 12345678.90'],
        ['FLOAT / REAL', 'un nombre réel approché', 'une mesure, une moyenne'],
        ['VARCHAR(n)', 'un texte de longueur variable, au plus n caractères', 'VARCHAR(40) pour un nom'],
        ['CHAR(n)', 'un texte de longueur fixe n', 'CHAR(1) pour le sexe, CHAR(10) pour un numéro'],
        ['DATE', 'une date (format AAAA-MM-JJ)', '2026-11-26'],
        ['BOOLEAN', 'vrai ou faux', 'disponible, payé'],
      ],
      legende: 'Pour un montant en francs CFA, DECIMAL est préférable à FLOAT, qui fait des erreurs d\'arrondi. Un numéro de téléphone est un VARCHAR (il commence par 0).',
    },
    {
      type: 'tableau',
      titre: 'Les contraintes de colonne',
      entetes: ['Contrainte', 'Effet'],
      lignes: [
        ['PRIMARY KEY', 'la colonne identifie chaque ligne : valeurs uniques et non vides'],
        ['NOT NULL', 'la colonne est obligatoire'],
        ['DEFAULT valeur', 'valeur utilisée si on n\'en donne pas à l\'insertion'],
        ['UNIQUE', 'deux lignes ne peuvent pas avoir la même valeur (leçon 2)'],
        ['CHECK (condition)', 'la valeur doit respecter la condition (leçon 2)'],
      ],
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Créer la table des produits',
      requete: `CREATE TABLE produit (
  code     VARCHAR(10) PRIMARY KEY,
  libelle  VARCHAR(40) NOT NULL,
  prix     DECIMAL(10,2),
  stock    INT DEFAULT 0
);

-- Pour voir la structure créée (spécifique à SQLite) :
SELECT name, type, pk, "notnull", dflt_value
FROM pragma_table_info('produit');`,
      legende: 'La base repart à vide à chaque exécution. Ajoute une colonne categorie VARCHAR(20) et exécute à nouveau. (En MySQL, on écrirait DESCRIBE produit;)',
    },

    { type: 'titre', contenu: '3. La clé primaire composée' },
    {
      type: 'texte',
      contenu:
        "Quand la clé primaire est formée de **plusieurs colonnes** (souvent une table issue d'une association Merise), on ne peut pas écrire PRIMARY KEY sur chaque colonne. On la déclare **en fin de table** : `PRIMARY KEY (col1, col2)`. C'est la **combinaison** des deux valeurs qui doit être unique.",
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Une clé primaire sur deux colonnes',
      requete: `CREATE TABLE note (
  matricule     VARCHAR(10),
  code_matiere  VARCHAR(10),
  note          DECIMAL(4,2),
  PRIMARY KEY (matricule, code_matiere)
);

INSERT INTO note VALUES ('IDA001', 'ALGO', 15);
INSERT INTO note VALUES ('IDA001', 'BD', 13.5);      -- même étudiant, autre matière : OK
INSERT INTO note VALUES ('IDA001', 'ALGO', 12);      -- même couple : refusé !`,
      legende: 'Le dernier INSERT est refusé : le couple (IDA001, ALGO) existe déjà. Supprime-le pour que le script passe.',
    },

    { type: 'titre', contenu: '4. Supprimer une table' },
    {
      type: 'texte',
      contenu:
        "`DROP TABLE nom_table;` supprime la table **et toutes ses données**, définitivement. `DROP TABLE IF EXISTS nom_table;` évite une erreur si la table n'existe pas : on le met souvent au début d'un script de création, pour pouvoir le relancer.",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'LDD : `CREATE`, `ALTER`, `DROP` ; LMD : `SELECT`, `INSERT`, `UPDATE`, `DELETE`.',
        '`CREATE TABLE t (col TYPE contraintes, … );` — virgules entre les colonnes.',
        'Types : `INT`, `DECIMAL(p,d)`, `VARCHAR(n)`, `CHAR(n)`, `DATE`.',
        'Contraintes : `PRIMARY KEY`, `NOT NULL`, `DEFAULT` ; clé composée : `PRIMARY KEY (a, b)` en fin de table.',
        '`DROP TABLE` supprime la table et ses données.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quel type choisir pour le prix d\'un article en francs CFA ?',
      options: ['VARCHAR(10)', 'DECIMAL(10,2)', 'CHAR(10)'],
      bonneReponse: 1,
      explication: 'Un prix est un nombre sur lequel on calcule : DECIMAL, exact et sans erreur d\'arrondi.',
    },
    {
      type: 'quiz',
      question: 'Comment déclarer la clé primaire (num_commande, code_produit) ?',
      options: ['PRIMARY KEY après chaque colonne', 'PRIMARY KEY (num_commande, code_produit) en fin de table', 'Deux UNIQUE'],
      bonneReponse: 1,
      explication: 'Une clé composée se déclare en contrainte de table, avec la liste de ses colonnes.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Du MLD au script SQL : une auto-école',
      enonce:
        "Une auto-école de Yopougon a le modèle logique suivant :\nMONITEUR(num_moniteur, nom, telephone, date_embauche)\nVEHICULE(immatriculation, marque, annee_achat, kilometrage)\nELEVE(num_eleve, nom, prenom, date_inscription, forfait_heures)",
      questions: [
        'Écris le script SQL de création des trois tables, en choisissant des types adaptés.',
        'Le nom de l\'élève et du moniteur sont obligatoires ; le forfait vaut 20 heures par défaut. Ajoute ces contraintes.',
        'Pourquoi le téléphone est-il de type VARCHAR et non INT ?',
      ],
      langage: 'texte',
      solution: `1. et 2.
CREATE TABLE moniteur (
  num_moniteur   INT PRIMARY KEY,
  nom            VARCHAR(40) NOT NULL,
  telephone      VARCHAR(15),
  date_embauche  DATE
);

CREATE TABLE vehicule (
  immatriculation  VARCHAR(12) PRIMARY KEY,
  marque           VARCHAR(20),
  annee_achat      INT,
  kilometrage      INT
);

CREATE TABLE eleve (
  num_eleve         INT PRIMARY KEY,
  nom               VARCHAR(40) NOT NULL,
  prenom            VARCHAR(40),
  date_inscription  DATE,
  forfait_heures    INT DEFAULT 20
);

3. Un numéro de téléphone commence par 0 (07…), qu'un entier supprimerait.
   Il peut contenir des espaces ou un +225. Et on ne fait jamais de calcul
   dessus : c'est une chaîne de caractères.`,
      explication: "Une immatriculation (« 1234 AB 01 ») mélange chiffres et lettres : c'est aussi un VARCHAR.",
    },
  ],
  exercice: {
    id: 'sql-create-produit',
    titre: 'Créer la table produit',
    consigne:
      'Crée la table produit avec exactement : code VARCHAR(10) clé primaire, libelle VARCHAR(40) NOT NULL, prix DECIMAL(10,2) et stock INT. Garde la requête de vérification à la fin : elle affiche la structure de ta table.',
    langage: 'sql',
    base: 'vide',
    codeDepart: `-- Écris ici ton CREATE TABLE produit (…);


${VERIF_PRODUIT}
`,
    indice: 'CREATE TABLE produit (code VARCHAR(10) PRIMARY KEY, libelle VARCHAR(40) NOT NULL, prix DECIMAL(10,2), stock INT);',
    solution: `CREATE TABLE produit (
  code     VARCHAR(10) PRIMARY KEY,
  libelle  VARCHAR(40) NOT NULL,
  prix     DECIMAL(10,2),
  stock    INT
);

${VERIF_PRODUIT}
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'cles-etrangeres-et-contraintes',
  titre: 'Clés étrangères et contraintes d\'intégrité',
  duree: '35 min',
  objectifs: [
    'Déclarer une clé étrangère avec FOREIGN KEY … REFERENCES',
    'Respecter l\'ordre de création des tables',
    'Utiliser UNIQUE et CHECK',
    'Comprendre ON DELETE CASCADE et les contraintes d\'intégrité',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les clés étrangères', sousTitre: 'Le résumé en 2 minutes', narration: 'Les clés étrangères et les contraintes, en deux minutes.' },
      {
        type: 'code',
        titre: 'FOREIGN KEY',
        lignes: ['CREATE TABLE commande (', '  num_cmde   INT PRIMARY KEY,', '  num_client INT,', '  FOREIGN KEY (num_client)', '    REFERENCES client(num_client)', ');'],
        etapes: [
          { ligne: 3, variables: { num_client: 'clé étrangère' }, note: 'Doit exister dans CLIENT' },
        ],
        narration: "Une clé étrangère relie une table à une autre. Ici, chaque commande doit appartenir à un client qui existe vraiment dans la table client.",
      },
      {
        type: 'points',
        titre: 'Les contraintes d\'intégrité',
        points: ['PRIMARY KEY : identifiant unique', 'FOREIGN KEY : référence valide', 'UNIQUE : pas de doublon', 'CHECK : condition à respecter'],
        narration: "Les contraintes protègent la base contre les données incohérentes : identifiant unique, référence valide, pas de doublon, et des conditions comme un prix positif.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. La clé étrangère' },
    {
      type: 'texte',
      contenu:
        "Dans le MLD, une **clé étrangère** (notée # ou en italique) est une colonne qui **fait référence** à la clé primaire d'une autre table : `COMMANDE(num_cmde, date_cmde, #num_client)`. En SQL, on la déclare avec **FOREIGN KEY … REFERENCES**. Le SGBD garantit alors l'**intégrité référentielle** : on ne peut pas créer une commande pour un client qui n'existe pas.",
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Clients et commandes',
      requete: `CREATE TABLE client (
  num_client  INT PRIMARY KEY,
  nom         VARCHAR(40) NOT NULL,
  ville       VARCHAR(30)
);

CREATE TABLE commande (
  num_cmde    INT PRIMARY KEY,
  date_cmde   DATE,
  num_client  INT NOT NULL,
  FOREIGN KEY (num_client) REFERENCES client(num_client)
);

INSERT INTO client VALUES (1, 'Boutique Grâce', 'Abidjan');
INSERT INTO commande VALUES (100, '2026-11-20', 1);    -- client 1 existe : OK
INSERT INTO commande VALUES (101, '2026-11-21', 9);    -- client 9 n'existe pas : refusé !`,
      legende: 'Le dernier INSERT est refusé par la clé étrangère. Remplace 9 par 1 et exécute à nouveau.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'L\'ordre de création',
      contenu:
        "Une table ne peut faire référence qu'à une table **déjà créée**. On crée donc d'abord les tables **sans clé étrangère** (CLIENT, PRODUIT), puis celles qui les référencent (COMMANDE), puis les tables d'association (LIGNE_COMMANDE). Pour supprimer, c'est l'**ordre inverse**.",
    },

    { type: 'titre', contenu: '2. UNIQUE et CHECK' },
    {
      type: 'texte',
      contenu:
        "**UNIQUE** interdit les doublons dans une colonne qui n'est pas la clé primaire (un e-mail, un numéro de téléphone, un numéro de CNI). **CHECK** impose une **condition** à chaque valeur (un prix positif, une note entre 0 et 20, un sexe M ou F).",
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Des contraintes sur les étudiants',
      requete: `CREATE TABLE etudiant (
  matricule  VARCHAR(10) PRIMARY KEY,
  nom        VARCHAR(40) NOT NULL,
  sexe       CHAR(1) CHECK (sexe IN ('M', 'F')),
  email      VARCHAR(60) UNIQUE,
  moyenne    DECIMAL(4,2) CHECK (moyenne BETWEEN 0 AND 20)
);

INSERT INTO etudiant VALUES ('IDA001', 'Koné', 'F', 'awa@mail.ci', 13.5);
INSERT INTO etudiant VALUES ('IDA002', 'Traoré', 'M', 'awa@mail.ci', 11);   -- e-mail en double
-- INSERT INTO etudiant VALUES ('IDA003', 'Yao', 'X', 'yao@mail.ci', 25);   -- sexe et moyenne invalides`,
      legende: 'Corrige l\'e-mail du 2e étudiant, puis décommente la 3e ligne pour voir la contrainte CHECK.',
    },

    { type: 'titre', contenu: '3. Nommer les contraintes et ON DELETE' },
    {
      type: 'code',
      langage: 'console',
      titre: 'Une table d\'association complète',
      code: `CREATE TABLE ligne_commande (
  num_cmde      INT,
  code_produit  VARCHAR(10),
  quantite      INT NOT NULL CHECK (quantite > 0),
  CONSTRAINT pk_ligne PRIMARY KEY (num_cmde, code_produit),
  CONSTRAINT fk_ligne_cmde FOREIGN KEY (num_cmde)
      REFERENCES commande(num_cmde) ON DELETE CASCADE,
  CONSTRAINT fk_ligne_produit FOREIGN KEY (code_produit)
      REFERENCES produit(code_produit)
);`,
      legende: 'CONSTRAINT nom donne un nom à la contrainte (utile pour la supprimer plus tard, et pour comprendre les messages d\'erreur).',
    },
    {
      type: 'tableau',
      titre: 'Que faire quand on supprime la ligne référencée ?',
      entetes: ['Option', 'Effet si on supprime une commande'],
      lignes: [
        ['(par défaut) RESTRICT / NO ACTION', 'suppression refusée tant qu\'il existe des lignes de commande'],
        ['ON DELETE CASCADE', 'ses lignes de commande sont supprimées automatiquement'],
        ['ON DELETE SET NULL', 'la clé étrangère des lignes concernées devient NULL'],
      ],
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`FOREIGN KEY (col) REFERENCES autre_table(cle)` : la valeur doit exister dans l\'autre table.',
        'Créer d\'abord les tables référencées ; supprimer dans l\'ordre inverse.',
        '`UNIQUE` : pas de doublon ; `CHECK (condition)` : valeurs contrôlées.',
        '`ON DELETE CASCADE` : supprime aussi les lignes dépendantes.',
        'Les 3 contraintes d\'intégrité : de **domaine** (types, CHECK), d\'**entité** (clé primaire), **référentielle** (clé étrangère).',
      ],
    },
    {
      type: 'quiz',
      question: 'Dans quel ordre créer CLIENT, COMMANDE (#num_client) et LIGNE_COMMANDE (#num_cmde) ?',
      options: ['LIGNE_COMMANDE, COMMANDE, CLIENT', 'CLIENT, COMMANDE, LIGNE_COMMANDE', 'L\'ordre n\'a pas d\'importance'],
      bonneReponse: 1,
      explication: 'Une table référencée doit exister avant la table qui la référence.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion d\'un hôtel',
      enonce:
        "Un hôtel de Grand-Bassam a le MLD suivant :\nCATEGORIE(code_cat, libelle, prix_nuit)\nCHAMBRE(num_chambre, etage, #code_cat)\nCLIENT(num_client, nom, telephone, email)\nRESERVATION(num_resa, date_arrivee, nb_nuits, #num_client, #num_chambre)",
      questions: [
        'Dans quel ordre faut-il créer les tables ? Justifie.',
        'Écris le script SQL complet.',
        'Ajoute les contraintes : le prix par nuit est positif ; l\'e-mail d\'un client est unique ; le nombre de nuits est au moins 1 ; l\'étage est entre 0 et 5.',
        'Que se passe-t-il si on essaie de supprimer une catégorie utilisée par des chambres ?',
      ],
      langage: 'texte',
      solution: `1. CATEGORIE et CLIENT d'abord (elles ne référencent rien), puis CHAMBRE
   (référence CATEGORIE), puis RESERVATION (référence CLIENT et CHAMBRE).

2. et 3.
CREATE TABLE categorie (
  code_cat   VARCHAR(5) PRIMARY KEY,
  libelle    VARCHAR(30) NOT NULL,
  prix_nuit  DECIMAL(10,2) CHECK (prix_nuit > 0)
);

CREATE TABLE client (
  num_client  INT PRIMARY KEY,
  nom         VARCHAR(40) NOT NULL,
  telephone   VARCHAR(15),
  email       VARCHAR(60) UNIQUE
);

CREATE TABLE chambre (
  num_chambre  INT PRIMARY KEY,
  etage        INT CHECK (etage BETWEEN 0 AND 5),
  code_cat     VARCHAR(5) NOT NULL,
  FOREIGN KEY (code_cat) REFERENCES categorie(code_cat)
);

CREATE TABLE reservation (
  num_resa      INT PRIMARY KEY,
  date_arrivee  DATE NOT NULL,
  nb_nuits      INT CHECK (nb_nuits >= 1),
  num_client    INT NOT NULL,
  num_chambre   INT NOT NULL,
  FOREIGN KEY (num_client) REFERENCES client(num_client),
  FOREIGN KEY (num_chambre) REFERENCES chambre(num_chambre)
);

4. La suppression est refusée (intégrité référentielle) : des chambres
   font référence à cette catégorie. Il faut d'abord changer la catégorie
   de ces chambres, ou prévoir ON DELETE CASCADE / SET NULL.`,
      explication: 'Les clés étrangères en NOT NULL traduisent les cardinalités minimales 1 du MCD : une chambre a obligatoirement une catégorie.',
    },
  ],
  exercice: {
    id: 'sql-cle-etrangere',
    titre: 'Relier commande à client',
    consigne:
      'La table client est déjà créée. Crée la table commande avec : num_cmde INT clé primaire, date_cmde DATE, num_client INT, et une clé étrangère num_client qui référence client(num_client). La requête de vérification affiche la clé étrangère.',
    langage: 'sql',
    base: 'vide',
    codeDepart: `CREATE TABLE client (
  num_client  INT PRIMARY KEY,
  nom         VARCHAR(40) NOT NULL
);

-- Écris ici ton CREATE TABLE commande (…);


${VERIF_COMMANDE}
`,
    indice: 'CREATE TABLE commande (num_cmde INT PRIMARY KEY, date_cmde DATE, num_client INT, FOREIGN KEY (num_client) REFERENCES client(num_client));',
    solution: `CREATE TABLE client (
  num_client  INT PRIMARY KEY,
  nom         VARCHAR(40) NOT NULL
);

CREATE TABLE commande (
  num_cmde    INT PRIMARY KEY,
  date_cmde   DATE,
  num_client  INT,
  FOREIGN KEY (num_client) REFERENCES client(num_client)
);

${VERIF_COMMANDE}
`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'inserer-et-modifier-la-structure',
  titre: 'Remplir les tables et modifier la structure',
  duree: '30 min',
  objectifs: [
    'Insérer des lignes avec INSERT INTO',
    'Comprendre les erreurs d\'insertion liées aux contraintes',
    'Modifier la structure d\'une table avec ALTER TABLE',
    'Écrire un script complet de création et de remplissage',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'INSERT et ALTER', sousTitre: 'Le résumé en 2 minutes', narration: 'Remplir les tables et modifier leur structure, en deux minutes.' },
      {
        type: 'code',
        titre: 'INSERT INTO',
        lignes: ['INSERT INTO client (num_client, nom)', 'VALUES (1, \'Boutique Grâce\');'],
        etapes: [
          { ligne: 1, variables: { num_client: '1', nom: 'Boutique Grâce', ville: 'NULL' }, note: 'Colonne non citée : NULL ou DEFAULT' },
        ],
        narration: "INSERT INTO ajoute une ligne. On peut citer les colonnes à remplir : les autres prennent leur valeur par défaut, ou restent vides.",
      },
      {
        type: 'points',
        titre: 'ALTER TABLE',
        points: ['ADD : ajouter une colonne', 'DROP COLUMN : en supprimer une', 'RENAME : renommer'],
        narration: "ALTER TABLE modifie la structure d'une table existante : ajouter une colonne, en supprimer une, ou renommer.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Insérer des lignes' },
    {
      type: 'tableau',
      entetes: ['Forme', 'Exemple', 'Remarque'],
      lignes: [
        ['Toutes les colonnes, dans l\'ordre', "INSERT INTO client VALUES (1, 'Grâce', 'Abidjan');", 'une valeur par colonne, dans l\'ordre de CREATE TABLE'],
        ['En citant les colonnes', "INSERT INTO client (num_client, nom) VALUES (2, 'Sika');", 'les colonnes non citées valent NULL ou DEFAULT'],
        ['Plusieurs lignes', "INSERT INTO client VALUES (3, 'A', 'Bouaké'), (4, 'B', 'Man');", 'une seule instruction'],
      ],
      legende: "Les textes et les dates sont entre apostrophes. Une apostrophe dans un texte se double : 'N''Guessan'.",
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Créer et remplir',
      requete: `CREATE TABLE client (
  num_client  INT PRIMARY KEY,
  nom         VARCHAR(40) NOT NULL,
  ville       VARCHAR(30) DEFAULT 'Abidjan'
);

INSERT INTO client VALUES (1, 'Boutique Grâce', 'Bouaké');
INSERT INTO client (num_client, nom) VALUES (2, 'Maquis Chez Tantie');
INSERT INTO client VALUES (3, 'Pharmacie N''Guessan', 'Daloa'), (4, 'Cyber Étoile', 'Man');

SELECT * FROM client;`,
      legende: 'Le client 2 a la ville par défaut, Abidjan. Remarque l\'apostrophe doublée dans N\'\'Guessan.',
    },
    {
      type: 'tableau',
      titre: 'Les refus classiques à l\'insertion',
      entetes: ['Cause', 'Exemple', 'Contrainte violée'],
      lignes: [
        ['Clé primaire en double', 'deux clients numéro 1', 'PRIMARY KEY'],
        ['Colonne obligatoire vide', 'nom non renseigné', 'NOT NULL'],
        ['Référence inexistante', 'commande pour le client 99', 'FOREIGN KEY'],
        ['Valeur hors règle', 'note de 25', 'CHECK'],
        ['Doublon', 'deux fois le même e-mail', 'UNIQUE'],
      ],
    },

    { type: 'titre', contenu: '2. Modifier la structure : ALTER TABLE' },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Faire évoluer une table',
      requete: `CREATE TABLE client (
  num_client  INT PRIMARY KEY,
  nom         VARCHAR(40) NOT NULL
);

ALTER TABLE client ADD COLUMN telephone VARCHAR(15);   -- ajouter
ALTER TABLE client ADD COLUMN fidele BOOLEAN DEFAULT 0;
ALTER TABLE client RENAME COLUMN nom TO raison_sociale; -- renommer une colonne
ALTER TABLE client RENAME TO entreprise;                -- renommer la table

SELECT name, type FROM pragma_table_info('entreprise');`,
    },
    {
      type: 'tableau',
      titre: 'ALTER TABLE selon le SGBD',
      entetes: ['Action', 'Standard / SQLite', 'MySQL', 'Oracle'],
      lignes: [
        ['Ajouter une colonne', 'ADD COLUMN col TYPE', 'ADD col TYPE', 'ADD col TYPE'],
        ['Supprimer une colonne', 'DROP COLUMN col', 'DROP COLUMN col', 'DROP COLUMN col'],
        ['Changer le type', '(non pris en charge par SQLite)', 'MODIFY col TYPE', 'MODIFY col TYPE'],
        ['Ajouter une contrainte', 'ADD CONSTRAINT nom …', 'ADD CONSTRAINT nom …', 'ADD CONSTRAINT nom …'],
      ],
      legende: 'Les syntaxes varient un peu selon les logiciels. Au BTS, la forme standard (ADD, DROP COLUMN, MODIFY) est acceptée.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`INSERT INTO t VALUES (…);` ou `INSERT INTO t (col1, col2) VALUES (…);`',
        'Textes et dates entre apostrophes ; apostrophe doublée dans un texte.',
        'Une insertion est refusée si elle viole une contrainte (PK, NOT NULL, FK, CHECK, UNIQUE).',
        '`ALTER TABLE t ADD …`, `DROP COLUMN …`, `RENAME …`, `MODIFY …` (MySQL, Oracle).',
      ],
    },
    {
      type: 'quiz',
      question: 'INSERT INTO client (num_client, nom) VALUES (5, \'Sika\'); — que vaut ville si elle a DEFAULT \'Abidjan\' ?',
      options: ['NULL', 'Abidjan', 'Erreur'],
      bonneReponse: 1,
      explication: 'Une colonne non citée prend sa valeur par défaut, si elle en a une.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Le script d\'une école de formation',
      enonce:
        "Une école de formation professionnelle de Cocody gère ses sessions :\nFORMATEUR(code_form, nom, specialite)\nFORMATION(code_formation, intitule, duree_jours, prix, #code_form)",
      questions: [
        'Écris le script de création des deux tables (la durée est d\'au moins 1 jour, le prix est positif).',
        'Insère le formateur F01 (KOUAME Serge, Réseaux) et la formation « Câblage réseau » (CAB, 5 jours, 150 000 F) qu\'il anime.',
        'Que se passe-t-il si on insère d\'abord la formation, avant le formateur ? Pourquoi ?',
        'L\'école veut enregistrer le nombre de places de chaque formation (20 par défaut). Écris l\'instruction.',
      ],
      langage: 'texte',
      solution: `1. CREATE TABLE formateur (
     code_form   VARCHAR(5) PRIMARY KEY,
     nom         VARCHAR(40) NOT NULL,
     specialite  VARCHAR(30)
   );

   CREATE TABLE formation (
     code_formation  VARCHAR(5) PRIMARY KEY,
     intitule        VARCHAR(60) NOT NULL,
     duree_jours     INT CHECK (duree_jours >= 1),
     prix            DECIMAL(10,2) CHECK (prix > 0),
     code_form       VARCHAR(5),
     FOREIGN KEY (code_form) REFERENCES formateur(code_form)
   );

2. INSERT INTO formateur VALUES ('F01', 'KOUAME Serge', 'Réseaux');
   INSERT INTO formation VALUES ('CAB', 'Câblage réseau', 5, 150000, 'F01');

3. L'insertion de la formation est refusée : le formateur F01 n'existe pas
   encore, la clé étrangère est violée (intégrité référentielle). Il faut
   insérer les lignes référencées en premier.

4. ALTER TABLE formation ADD nb_places INT DEFAULT 20;`,
      explication: "L'ordre d'insertion suit le même principe que l'ordre de création : d'abord ce qui est référencé.",
    },
  ],
  exercice: {
    id: 'sql-creer-et-remplir',
    titre: 'Créer et remplir une table',
    consigne:
      'Crée la table matiere (code VARCHAR(10) clé primaire, libelle VARCHAR(40) NOT NULL, coefficient INT), insère ALGO (Algorithmique, 3), BD (Base de données, 3) et ANG (Anglais, 1), puis affiche toute la table.',
    langage: 'sql',
    base: 'vide',
    codeDepart: '-- 1. CREATE TABLE matiere\n-- 2. INSERT des 3 matières\n-- 3. SELECT * FROM matiere;\n\n',
    indice: "INSERT INTO matiere VALUES ('ALGO', 'Algorithmique', 3), ('BD', 'Base de données', 3), ('ANG', 'Anglais', 1);",
    solution: `CREATE TABLE matiere (
  code         VARCHAR(10) PRIMARY KEY,
  libelle      VARCHAR(40) NOT NULL,
  coefficient  INT
);

INSERT INTO matiere VALUES
  ('ALGO', 'Algorithmique', 3),
  ('BD', 'Base de données', 3),
  ('ANG', 'Anglais', 1);

SELECT * FROM matiere;`,
  },
}

export const leconsCreerTables: Lecon[] = [lecon1, lecon2, lecon3]
