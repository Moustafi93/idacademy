import type { Lecon } from '../types'

/*
 * Base de données — Chapitre 8 : Mises à jour, contraintes et vues (PREMIUM)
 * Ce fichier n'est jamais inclus dans le site public en production :
 * il est exporté vers Supabase par `npm run premium`.
 * Remarque : la base est recréée à neuf à chaque exécution, l'étudiant peut
 * donc tester UPDATE et DELETE sans rien casser.
 */

// ───────────────────────────────────────────────────────────── Leçon 1
const lecon1: Lecon = {
  slug: 'insert-update-et-delete',
  titre: 'INSERT, UPDATE et DELETE',
  duree: '35 min',
  objectifs: [
    'Ajouter des lignes avec INSERT INTO … VALUES et INSERT INTO … SELECT',
    'Modifier des lignes avec UPDATE … SET … WHERE',
    'Supprimer des lignes avec DELETE FROM … WHERE',
    'Éviter les erreurs graves : UPDATE ou DELETE sans WHERE',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Modifier les données', sousTitre: 'Le résumé en 2 minutes', narration: 'INSERT, UPDATE et DELETE, en deux minutes.' },
      {
        type: 'comparaison',
        titre: 'Les trois commandes',
        colonnes: [
          { nom: 'INSERT INTO', texte: 'ajoute des lignes' },
          { nom: 'UPDATE … SET', texte: 'modifie des lignes existantes' },
          { nom: 'DELETE FROM', texte: 'supprime des lignes' },
        ],
        narration: "Trois commandes modifient les données : INSERT ajoute des lignes, UPDATE modifie des lignes existantes, DELETE supprime des lignes.",
      },
      {
        type: 'points',
        titre: 'Le WHERE, toujours',
        points: ['UPDATE sans WHERE → toutes les lignes modifiées', 'DELETE sans WHERE → la table vidée', 'Teste d\'abord ton WHERE avec un SELECT'],
        narration: "Attention : sans WHERE, UPDATE modifie toutes les lignes et DELETE vide toute la table. Le bon réflexe : tester d'abord la condition avec un SELECT.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. INSERT : ajouter des lignes' },
    {
      type: 'texte',
      contenu:
        "Tu connais déjà `INSERT INTO table VALUES (…)`, où l'on donne une valeur pour **chaque** colonne, dans l'ordre de la table. Il est plus sûr de **nommer les colonnes** : on peut alors les donner dans l'ordre que l'on veut et **omettre** celles qui sont facultatives (elles prennent la valeur NULL ou leur valeur par défaut).",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Inscrire un nouvel étudiant (colonnes nommées)',
      requete: `INSERT INTO etudiant (matricule, nom, prenom, sexe, code_filiere)
VALUES ('IDA005', 'Coulibaly', 'Salif', 'M', 'IDA');

SELECT * FROM etudiant WHERE code_filiere = 'IDA';`,
      legende: 'La date de naissance et la ville n\'ont pas été données : elles valent NULL.',
    },
    {
      type: 'texte',
      contenu:
        "**INSERT INTO … SELECT** ajoute d'un coup toutes les lignes renvoyées par une requête. Pas de mot-clé VALUES dans ce cas : le SELECT fournit les valeurs.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Inscrire tous les étudiants FCGE en Algorithmique avec une note provisoire de 10',
      requete: `INSERT INTO note (matricule, code_matiere, note)
SELECT matricule, 'ALGO', 10
FROM etudiant
WHERE code_filiere = 'FCGE';

SELECT * FROM note WHERE code_matiere = 'ALGO';`,
    },

    { type: 'titre', contenu: '2. UPDATE : modifier des lignes' },
    {
      type: 'code',
      langage: 'sql',
      titre: 'Syntaxe',
      code: `UPDATE nom_table
SET colonne1 = valeur1, colonne2 = valeur2
WHERE condition;`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Un point de bonus aux notes d\'anglais inférieures à 10',
      requete: `UPDATE note
SET note = note + 1
WHERE code_matiere = 'ANG' AND note < 10;

SELECT matricule, note FROM note WHERE code_matiere = 'ANG';`,
      legende: 'La nouvelle valeur peut être calculée à partir de l\'ancienne : note = note + 1. Seules IDA003 (8.5) et FCG002 (9) sont concernées.',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Un étudiant déménage et change de filière',
      requete: `UPDATE etudiant
SET ville = 'Daloa', code_filiere = 'GEC'
WHERE matricule = 'IDA002';

SELECT * FROM etudiant WHERE matricule = 'IDA002';`,
    },
    {
      type: 'texte',
      contenu: "La valeur peut aussi venir d'une **sous-requête** :",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Aligner la note de BD de Diallo Fatou sur la meilleure note de BD',
      requete: `UPDATE note
SET note = (SELECT MAX(note) FROM note WHERE code_matiere = 'BD')
WHERE matricule = 'IDA004' AND code_matiere = 'BD';

SELECT * FROM note WHERE code_matiere = 'BD';`,
    },

    { type: 'titre', contenu: '3. DELETE : supprimer des lignes' },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Supprimer les notes inférieures à 10',
      requete: `DELETE FROM note
WHERE note < 10;

SELECT COUNT(*) AS notes_restantes FROM note;`,
      legende: 'Il y avait 18 notes ; les 4 notes inférieures à 10 sont supprimées.',
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'DELETE avec une sous-requête : les notes des étudiants de GEC',
      requete: `DELETE FROM note
WHERE matricule IN (SELECT matricule FROM etudiant WHERE code_filiere = 'GEC');

SELECT COUNT(*) AS notes_gec FROM note WHERE matricule LIKE 'GEC%';`,
      legende: 'Les 2 notes des étudiants de GEC ont été supprimées : le compte vaut 0.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Le WHERE oublié',
      contenu:
        "`UPDATE etudiant SET ville = 'Abidjan';` met **tous** les étudiants à Abidjan. `DELETE FROM note;` **vide toute la table**. Dans une vraie entreprise, ces erreurs sont irréparables sans sauvegarde. Le bon réflexe : écrire d'abord `SELECT * FROM … WHERE …` pour vérifier quelles lignes seront touchées, puis remplacer le SELECT par l'UPDATE ou le DELETE.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Les contraintes protègent la base',
      requete: `-- Refusé : la note de 25 viole la contrainte CHECK (note BETWEEN 0 AND 20)
UPDATE note SET note = 25 WHERE matricule = 'IDA001';`,
      legende: 'Essaie aussi : DELETE FROM etudiant WHERE matricule = \'IDA001\'; (refusé, car IDA001 a encore des notes qui le référencent).',
    },
    {
      type: 'encadre',
      variante: 'astuce',
      titre: 'TRUNCATE',
      contenu:
        "En MySQL et Oracle, `TRUNCATE TABLE note;` vide une table plus rapidement que DELETE (sans WHERE possible, et en général sans retour arrière). SQLite, le moteur du site, ne le connaît pas : on y écrit `DELETE FROM note;`.",
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`INSERT INTO t (col1, col2) VALUES (…)` : nommer les colonnes est plus sûr.',
        '`INSERT INTO t (…) SELECT …` : insère le résultat d\'une requête.',
        '`UPDATE t SET col = valeur WHERE …` : la valeur peut être un calcul ou une sous-requête.',
        '`DELETE FROM t WHERE …` : supprime des lignes (la table, elle, reste).',
        'Sans WHERE, UPDATE et DELETE touchent **toutes** les lignes.',
      ],
    },
    {
      type: 'quiz',
      question: 'Quelle est la différence entre « DELETE FROM produit; » et « DROP TABLE produit; » ?',
      options: [
        'Aucune',
        'DELETE vide la table mais la garde ; DROP supprime la table elle-même',
        'DELETE supprime la table ; DROP vide seulement les lignes',
      ],
      bonneReponse: 1,
      explication: 'Après DELETE, la table existe toujours (vide) ; après DROP TABLE, elle n\'existe plus du tout.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La gestion d\'un hôtel à Grand-Bassam',
      enonce:
        "CHAMBRE(num_chambre, type_chambre, prix_nuit)\nCLIENT(num_client, nom, telephone)\nSEJOUR(num_sejour, date_arrivee, nb_nuits, #num_client, #num_chambre)",
      questions: [
        'Enregistre la chambre 12, de type « Suite », à 45 000 F la nuit.',
        'Augmente de 10 % le prix de toutes les chambres de type « Standard ».',
        'Le client 7 a changé de numéro : enregistre le nouveau numéro 0707080910.',
        'Supprime les séjours terminés avant le 1er janvier 2024.',
        'Supprime les clients qui n\'ont jamais effectué de séjour.',
        'Que se passe-t-il si l\'on exécute « DELETE FROM chambre WHERE num_chambre = 12; » alors que la chambre 12 a des séjours ?',
      ],
      langage: 'texte',
      solution: `1. INSERT INTO chambre (num_chambre, type_chambre, prix_nuit)
   VALUES (12, 'Suite', 45000);

2. UPDATE chambre SET prix_nuit = prix_nuit * 1.10
   WHERE type_chambre = 'Standard';

3. UPDATE client SET telephone = '0707080910'
   WHERE num_client = 7;

4. DELETE FROM sejour
   WHERE date_arrivee < '2024-01-01';

5. DELETE FROM client
   WHERE num_client NOT IN (SELECT num_client FROM sejour);

6. La suppression est refusée : des séjours référencent encore
   la chambre 12 (contrainte d'intégrité référentielle).
   Il faut d'abord supprimer ces séjours, ou avoir prévu
   ON DELETE CASCADE sur la clé étrangère (leçon suivante).`,
      explication: "Question 4 : on garde la condition demandée (date d'arrivée avant 2024). Pour être exact sur « terminés », on pourrait aussi tenir compte de nb_nuits, mais le correcteur accepte cette réponse si elle est justifiée.",
    },
  ],
  exercice: {
    id: 'sql-update-delete',
    titre: 'Corriger les notes',
    consigne:
      "1. Ajoute 1 point à toutes les notes d'Anglais (ANG) inférieures à 10.\n2. Supprime les notes de Comptabilité (COMPTA) inférieures à 12.\n3. Garde le SELECT final pour afficher le résultat.",
    langage: 'sql',
    base: 'scolarite',
    codeDepart: `-- 1. UPDATE …

-- 2. DELETE …

-- 3. Vérification (ne pas modifier)
SELECT matricule, code_matiere, note
FROM note
WHERE code_matiere IN ('ANG', 'COMPTA')
ORDER BY matricule, code_matiere;
`,
    indice: "UPDATE note SET note = note + 1 WHERE code_matiere = 'ANG' AND note < 10;  puis  DELETE FROM note WHERE code_matiere = 'COMPTA' AND note < 12;",
    solution: `UPDATE note SET note = note + 1
WHERE code_matiere = 'ANG' AND note < 10;

DELETE FROM note
WHERE code_matiere = 'COMPTA' AND note < 12;

SELECT matricule, code_matiere, note
FROM note
WHERE code_matiere IN ('ANG', 'COMPTA')
ORDER BY matricule, code_matiere;`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 2
const lecon2: Lecon = {
  slug: 'contraintes-d-integrite-et-alter-table',
  titre: 'Contraintes d\'intégrité et ALTER TABLE',
  duree: '35 min',
  objectifs: [
    'Distinguer les trois grandes familles de contraintes d\'intégrité',
    'Choisir le comportement d\'une clé étrangère : ON DELETE CASCADE, SET NULL ou refus',
    'Modifier la structure d\'une table existante avec ALTER TABLE',
    'Supprimer une table avec DROP TABLE dans le bon ordre',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Les contraintes', sousTitre: 'Le résumé en 2 minutes', narration: 'Les contraintes d\'intégrité et ALTER TABLE, en deux minutes.' },
      {
        type: 'points',
        titre: 'Que faire quand on supprime le parent ?',
        points: ['Par défaut : refuser la suppression', 'ON DELETE CASCADE : supprimer aussi les enfants', 'ON DELETE SET NULL : vider la clé étrangère des enfants'],
        narration: "Quand on supprime une ligne référencée par une autre table, il y a trois comportements possibles : refuser, supprimer aussi les lignes qui en dépendent avec CASCADE, ou mettre leur clé étrangère à NULL avec SET NULL.",
      },
      {
        type: 'points',
        titre: 'ALTER TABLE',
        points: ['ADD : ajouter une colonne', 'DROP COLUMN : supprimer une colonne', 'MODIFY / ALTER COLUMN : changer un type (MySQL, Oracle)'],
        narration: "ALTER TABLE modifie une table qui existe déjà : ajouter une colonne, en supprimer une, ou changer son type.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Les contraintes d\'intégrité' },
    {
      type: 'texte',
      contenu:
        "Une **contrainte d'intégrité** est une règle que le SGBD fait respecter **à chaque** INSERT, UPDATE ou DELETE : toute opération qui la violerait est refusée. Ce sont elles qui garantissent que les données restent cohérentes, même si le programme qui les utilise a un bug.",
    },
    {
      type: 'tableau',
      entetes: ['Famille', 'Rôle', 'En SQL'],
      lignes: [
        ['Intégrité de domaine', 'chaque valeur est du bon type et dans les bonnes limites', 'type, NOT NULL, CHECK, DEFAULT'],
        ['Intégrité d\'entité', 'chaque ligne est unique et identifiable', 'PRIMARY KEY, UNIQUE'],
        ['Intégrité référentielle', 'chaque clé étrangère pointe vers une ligne qui existe', 'FOREIGN KEY … REFERENCES'],
      ],
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'Une question de cours fréquente',
      contenu:
        "« Citez les types de contraintes d'intégrité » : domaine, entité (clé primaire) et référentielle (clé étrangère). Donne un exemple SQL pour chacune.",
    },

    { type: 'titre', contenu: '2. Clé étrangère : que faire quand on supprime le parent ?' },
    {
      type: 'texte',
      contenu:
        "Une commande appartient à un client. Que doit faire le SGBD si l'on supprime ce client ? On le précise sur la clé étrangère, avec **ON DELETE** (et de même **ON UPDATE** si la clé du parent change) :",
    },
    {
      type: 'tableau',
      entetes: ['Option', 'Effet sur les lignes qui référencent le parent'],
      lignes: [
        ['(rien) / RESTRICT / NO ACTION', 'la suppression du parent est **refusée**'],
        ['ON DELETE CASCADE', 'elles sont **supprimées aussi**'],
        ['ON DELETE SET NULL', 'leur clé étrangère passe à **NULL**'],
      ],
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'ON DELETE CASCADE : on supprime un client et ses commandes',
      requete: `CREATE TABLE client (
  num_client INTEGER PRIMARY KEY,
  nom        VARCHAR(40) NOT NULL
);

CREATE TABLE commande (
  num_cde    INTEGER PRIMARY KEY,
  date_cde   DATE,
  num_client INTEGER,
  FOREIGN KEY (num_client) REFERENCES client(num_client) ON DELETE CASCADE
);

INSERT INTO client VALUES (1, 'Boutique Kassi'), (2, 'Super Ivoire');
INSERT INTO commande VALUES (101, '2026-03-02', 1), (102, '2026-03-05', 2), (103, '2026-03-09', 1);

DELETE FROM client WHERE num_client = 1;

SELECT * FROM commande;`,
      legende: 'Les commandes 101 et 103 du client 1 ont disparu automatiquement. Remplace CASCADE par SET NULL et relance : elles restent, mais sans client.',
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'CASCADE, avec prudence',
      contenu:
        "CASCADE est pratique pour les lignes qui n'ont pas de sens sans leur parent (les lignes d'une facture). Mais sur un client, il effacerait tout l'historique des ventes : en gestion, on préfère souvent **refuser** la suppression, ou marquer le client comme inactif.",
    },

    { type: 'titre', contenu: '3. ALTER TABLE : modifier la structure' },
    {
      type: 'texte',
      contenu:
        "**ALTER TABLE** modifie une table qui existe déjà, sans perdre ses données. Les possibilités varient un peu d'un SGBD à l'autre :",
    },
    {
      type: 'code',
      langage: 'sql',
      titre: 'Les formes à connaître (MySQL / Oracle)',
      code: `-- Ajouter une colonne
ALTER TABLE etudiant ADD telephone VARCHAR(15);

-- Supprimer une colonne
ALTER TABLE etudiant DROP COLUMN telephone;

-- Changer le type d'une colonne
ALTER TABLE etudiant MODIFY ville VARCHAR(60);          -- MySQL, Oracle
ALTER TABLE etudiant ALTER COLUMN ville VARCHAR(60);    -- SQL Server

-- Ajouter une contrainte nommée
ALTER TABLE note ADD CONSTRAINT ck_note CHECK (note BETWEEN 0 AND 20);
ALTER TABLE etudiant ADD CONSTRAINT fk_filiere
  FOREIGN KEY (code_filiere) REFERENCES filiere(code_filiere);

-- Supprimer une contrainte
ALTER TABLE note DROP CONSTRAINT ck_note;

-- Renommer une table
ALTER TABLE etudiant RENAME TO apprenant;`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Ce que SQLite (le moteur du site) accepte : ADD COLUMN, RENAME, DROP COLUMN',
      requete: `ALTER TABLE etudiant ADD COLUMN telephone VARCHAR(15);
UPDATE etudiant SET telephone = '0707070707' WHERE matricule = 'IDA001';
ALTER TABLE etudiant RENAME COLUMN ville TO commune;

SELECT matricule, nom, commune, telephone FROM etudiant;`,
      legende: 'La nouvelle colonne vaut NULL pour les lignes existantes, sauf si on lui donne une valeur par défaut (DEFAULT).',
    },

    { type: 'titre', contenu: '4. DROP TABLE' },
    {
      type: 'texte',
      contenu:
        "`DROP TABLE nom;` supprime la table, sa structure et toutes ses données. Une table **référencée** par une autre ne peut pas être supprimée en premier : on supprime d'abord les tables « enfants » (celles qui ont les clés étrangères), puis les « parents ». C'est **l'ordre inverse** de la création.",
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Supprimer les tables dans le bon ordre',
      requete: `DROP TABLE note;       -- l'enfant d'abord
DROP TABLE etudiant;
DROP TABLE matiere;
DROP TABLE filiere;    -- le parent en dernier

SELECT COUNT(*) AS tables_restantes FROM sqlite_master WHERE type = 'table';`,
      legende: 'Essaie de commencer par DROP TABLE filiere : c\'est refusé, des étudiants y sont encore rattachés. À la fin, il ne reste aucune table.',
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        'Trois familles : intégrité de **domaine**, d\'**entité**, **référentielle**.',
        'Sans option, supprimer un parent référencé est refusé ; `ON DELETE CASCADE` supprime les enfants ; `ON DELETE SET NULL` les détache.',
        '`ALTER TABLE … ADD`, `DROP COLUMN`, `MODIFY`, `ADD CONSTRAINT` modifient une table existante.',
        '`DROP TABLE` : les enfants d\'abord, les parents ensuite.',
      ],
    },
    {
      type: 'quiz',
      question: 'Une LIGNE_FACTURE n\'a aucun sens sans sa FACTURE. Quelle option choisir sur sa clé étrangère ?',
      options: ['ON DELETE SET NULL', 'ON DELETE CASCADE', 'Aucune : il faut refuser la suppression'],
      bonneReponse: 1,
      explication: 'Si la facture est supprimée, ses lignes doivent disparaître avec elle : CASCADE.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'Les abonnés d\'une salle de sport',
      enonce:
        "ABONNE(num_abonne, nom, prenom, date_inscription)\nFORMULE(code_formule, libelle, tarif_mensuel)\nABONNEMENT(num_abonnement, date_debut, duree_mois, #num_abonne, #code_formule)",
      questions: [
        'Citez les trois types de contraintes d\'intégrité et illustrez chacun par un exemple tiré de ce schéma.',
        'Écrivez la création de la table ABONNEMENT : les abonnements d\'un abonné supprimé doivent être supprimés automatiquement ; une formule utilisée ne doit pas pouvoir être supprimée ; la durée est comprise entre 1 et 12 mois.',
        'Ajoutez à la table ABONNE une colonne telephone de 15 caractères.',
        'Ajoutez une contrainte nommée ck_tarif qui impose un tarif mensuel positif.',
        'Dans quel ordre faut-il supprimer les trois tables ? Justifiez.',
      ],
      langage: 'texte',
      solution: `1. Domaine : tarif_mensuel > 0, duree_mois entre 1 et 12 (CHECK).
   Entité : num_abonne est la clé primaire de ABONNE (unique, non nulle).
   Référentielle : ABONNEMENT.num_abonne doit exister dans ABONNE.

2. CREATE TABLE abonnement (
     num_abonnement INT PRIMARY KEY,
     date_debut     DATE NOT NULL,
     duree_mois     INT CHECK (duree_mois BETWEEN 1 AND 12),
     num_abonne     INT NOT NULL,
     code_formule   VARCHAR(5) NOT NULL,
     FOREIGN KEY (num_abonne) REFERENCES abonne(num_abonne)
       ON DELETE CASCADE,
     FOREIGN KEY (code_formule) REFERENCES formule(code_formule)
   );

3. ALTER TABLE abonne ADD telephone VARCHAR(15);

4. ALTER TABLE formule
   ADD CONSTRAINT ck_tarif CHECK (tarif_mensuel > 0);

5. DROP TABLE abonnement;   -- elle référence les deux autres
   DROP TABLE abonne;
   DROP TABLE formule;
   ABONNEMENT contient les clés étrangères : tant qu'elle existe,
   ABONNE et FORMULE sont référencées et ne peuvent pas être supprimées.`,
      explication: "Question 2 : sur la clé vers FORMULE, on ne met aucune option, ce qui correspond au comportement par défaut (refus de la suppression).",
    },
  ],
  exercice: {
    id: 'sql-on-delete-cascade',
    titre: 'Supprimer un client et ses commandes',
    consigne:
      "La suppression du client 1 est refusée, car il a encore des commandes. Modifie la clé étrangère de la table commande pour que les commandes d'un client supprimé soient supprimées automatiquement. Ne change pas le reste du code.",
    langage: 'sql',
    base: 'vide',
    codeDepart: `CREATE TABLE client (
  num_client INTEGER PRIMARY KEY,
  nom        VARCHAR(40) NOT NULL
);

CREATE TABLE commande (
  num_cde    INTEGER PRIMARY KEY,
  date_cde   DATE,
  num_client INTEGER,
  FOREIGN KEY (num_client) REFERENCES client(num_client)
);

INSERT INTO client VALUES (1, 'Boutique Kassi'), (2, 'Super Ivoire');
INSERT INTO commande VALUES (101, '2026-03-02', 1), (102, '2026-03-05', 2), (103, '2026-03-09', 1);

DELETE FROM client WHERE num_client = 1;

SELECT * FROM commande;
`,
    indice: 'Ajoute ON DELETE CASCADE à la fin de la ligne FOREIGN KEY.',
    solution: `CREATE TABLE client (
  num_client INTEGER PRIMARY KEY,
  nom        VARCHAR(40) NOT NULL
);

CREATE TABLE commande (
  num_cde    INTEGER PRIMARY KEY,
  date_cde   DATE,
  num_client INTEGER,
  FOREIGN KEY (num_client) REFERENCES client(num_client) ON DELETE CASCADE
);

INSERT INTO client VALUES (1, 'Boutique Kassi'), (2, 'Super Ivoire');
INSERT INTO commande VALUES (101, '2026-03-02', 1), (102, '2026-03-05', 2), (103, '2026-03-09', 1);

DELETE FROM client WHERE num_client = 1;

SELECT * FROM commande;`,
  },
}

// ───────────────────────────────────────────────────────────── Leçon 3
const lecon3: Lecon = {
  slug: 'vues-droits-et-transactions',
  titre: 'Les vues, les droits et les transactions',
  duree: '35 min',
  objectifs: [
    'Créer et interroger une vue avec CREATE VIEW',
    'Expliquer l\'intérêt d\'une vue : simplicité et sécurité',
    'Donner et retirer des droits avec GRANT et REVOKE',
    'Regrouper des opérations dans une transaction (COMMIT, ROLLBACK)',
  ],
  resume: {
    duree: '2 min',
    scenes: [
      { type: 'titre', titre: 'Vues et transactions', sousTitre: 'Le résumé en 2 minutes', narration: 'Les vues, les droits et les transactions, en deux minutes.' },
      {
        type: 'points',
        titre: 'Une vue',
        points: ['Une requête enregistrée avec un nom', 'On l\'interroge comme une table', 'Elle ne stocke pas de données : toujours à jour'],
        narration: "Une vue est une requête enregistrée sous un nom. On l'interroge comme une table, mais elle ne stocke aucune donnée : elle est recalculée à chaque fois, donc toujours à jour.",
      },
      {
        type: 'points',
        titre: 'Une transaction',
        points: ['Tout ou rien', 'COMMIT : valider', 'ROLLBACK : tout annuler'],
        narration: "Une transaction regroupe plusieurs opérations qui doivent réussir ensemble ou pas du tout. COMMIT valide, ROLLBACK annule tout.",
      },
    ],
  },
  blocs: [
    { type: 'titre', contenu: '1. Les vues' },
    {
      type: 'texte',
      contenu:
        "Une **vue** est une **requête SELECT enregistrée sous un nom**. On l'utilise ensuite comme une table : `SELECT … FROM nom_vue`. Elle ne contient **aucune donnée** : à chaque utilisation, le SGBD réexécute sa requête. Elle est donc toujours à jour. On dit que c'est une **table virtuelle**.",
    },
    {
      type: 'code',
      langage: 'sql',
      titre: 'Syntaxe',
      code: `CREATE VIEW nom_vue AS
SELECT …;

DROP VIEW nom_vue;`,
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Une vue des moyennes, puis une requête dessus',
      requete: `CREATE VIEW v_moyennes AS
SELECT e.matricule, e.nom, e.prenom, ROUND(AVG(n.note), 2) AS moyenne
FROM etudiant e
JOIN note n ON n.matricule = e.matricule
GROUP BY e.matricule, e.nom, e.prenom;

-- On l'interroge comme une table
SELECT * FROM v_moyennes
WHERE moyenne < 12
ORDER BY moyenne;`,
      legende: 'Une jointure et un regroupement écrits une fois pour toutes : le secrétariat n\'a plus qu\'à écrire SELECT * FROM v_moyennes.',
    },
    {
      type: 'tableau',
      entetes: ['Intérêt', 'Explication'],
      lignes: [
        ['Simplicité', 'une requête compliquée (jointures, GROUP BY) est cachée derrière un nom simple'],
        ['Sécurité / confidentialité', 'on donne accès à la vue, pas à la table : certaines colonnes ou lignes restent cachées'],
        ['Indépendance', 'si la structure des tables change, on adapte la vue et les programmes qui l\'utilisent ne changent pas'],
      ],
    },
    {
      type: 'sql',
      base: 'scolarite',
      titre: 'Sécurité : une vue sans les données personnelles',
      requete: `CREATE VIEW v_annuaire_ida AS
SELECT nom, prenom
FROM etudiant
WHERE code_filiere = 'IDA';     -- ni date de naissance, ni ville, ni autres filières

SELECT * FROM v_annuaire_ida;`,
    },
    {
      type: 'encadre',
      variante: 'attention',
      titre: 'Peut-on modifier une vue ?',
      contenu:
        "En MySQL et Oracle, on peut faire INSERT, UPDATE ou DELETE sur une vue **simple** (une seule table, sans GROUP BY, ni DISTINCT, ni calcul) : la modification est reportée sur la table. Sur une vue avec jointure ou regroupement, c'est impossible. SQLite, lui, refuse toute modification de vue.",
    },

    { type: 'titre', contenu: '2. Les droits : GRANT et REVOKE' },
    {
      type: 'texte',
      contenu:
        "Sur un serveur (MySQL, Oracle, PostgreSQL), chaque utilisateur n'a que les **droits** qu'on lui a donnés. **GRANT** accorde un droit, **REVOKE** le retire. Les droits possibles : SELECT, INSERT, UPDATE, DELETE, ou ALL PRIVILEGES. Avec les vues, c'est l'outil de base de la **confidentialité**. (SQLite, une base dans un simple fichier, n'a pas d'utilisateurs : ces commandes ne s'exécutent pas sur le site.)",
    },
    {
      type: 'code',
      langage: 'sql',
      titre: 'GRANT et REVOKE (MySQL / Oracle)',
      code: `-- La secrétaire peut lire les étudiants et en ajouter
GRANT SELECT, INSERT ON etudiant TO secretaire;

-- Les enseignants peuvent lire et modifier les notes
GRANT SELECT, UPDATE ON note TO enseignant;

-- Le service communication ne voit que l'annuaire (la vue)
GRANT SELECT ON v_annuaire_ida TO communication;

-- On retire un droit
REVOKE INSERT ON etudiant FROM secretaire;

-- L'administrateur a tous les droits, et peut les transmettre
GRANT ALL PRIVILEGES ON scolarite.* TO directeur WITH GRANT OPTION;`,
    },

    { type: 'titre', contenu: '3. Les transactions' },
    {
      type: 'texte',
      contenu:
        "Un virement Wave de 10 000 F, c'est **deux** opérations : retirer 10 000 F d'un compte et ajouter 10 000 F sur l'autre. Si une panne survient entre les deux, l'argent disparaît. Une **transaction** regroupe ces opérations en un bloc **tout ou rien** : soit tout est validé (**COMMIT**), soit tout est annulé (**ROLLBACK**).",
    },
    {
      type: 'sql',
      base: 'vide',
      titre: 'Un virement annulé avec ROLLBACK',
      requete: `CREATE TABLE compte (num TEXT PRIMARY KEY, titulaire TEXT, solde INTEGER CHECK (solde >= 0));
INSERT INTO compte VALUES ('C1', 'Koné Awa', 50000), ('C2', 'Traoré Moussa', 20000);

BEGIN TRANSACTION;
UPDATE compte SET solde = solde - 10000 WHERE num = 'C1';
UPDATE compte SET solde = solde + 10000 WHERE num = 'C2';
ROLLBACK;     -- remplace par COMMIT pour valider le virement

SELECT * FROM compte;`,
      legende: 'Avec ROLLBACK, les soldes reviennent à 50 000 et 20 000. Avec COMMIT, ils passent à 40 000 et 30 000.',
    },
    {
      type: 'tableau',
      entetes: ['Propriété ACID', 'Signification'],
      lignes: [
        ['Atomicité', 'tout ou rien : la transaction n\'est jamais exécutée à moitié'],
        ['Cohérence', 'la base passe d\'un état valide à un autre état valide (contraintes respectées)'],
        ['Isolation', 'deux transactions simultanées ne se gênent pas'],
        ['Durabilité', 'une fois validée (COMMIT), la modification survit à une panne'],
      ],
    },
    {
      type: 'encadre',
      variante: 'retenir',
      titre: 'À retenir',
      elements: [
        '`CREATE VIEW v AS SELECT …` : une table virtuelle, sans données propres, toujours à jour.',
        'Intérêts d\'une vue : simplicité, sécurité (confidentialité), indépendance.',
        '`GRANT droit ON objet TO utilisateur` / `REVOKE droit ON objet FROM utilisateur`.',
        'Transaction : `BEGIN` … `COMMIT` (valider) ou `ROLLBACK` (annuler) ; propriétés ACID.',
      ],
    },
    {
      type: 'quiz',
      question: 'On ajoute une note dans la table note. Que devient la vue v_moyennes ?',
      options: [
        'Elle n\'est pas modifiée : il faut la recréer',
        'Elle tient compte de la nouvelle note dès la prochaine requête',
        'Elle est supprimée',
      ],
      bonneReponse: 1,
      explication: 'Une vue ne stocke pas de données : sa requête est réexécutée à chaque utilisation.',
    },

    { type: 'titre', contenu: 'Sujet type BTS' },
    {
      type: 'exercice-corrige',
      niveau: 'bts',
      titre: 'La paie d\'une PME de Yopougon',
      enonce:
        "SERVICE(code_service, libelle)\nEMPLOYE(matricule, nom, prenom, fonction, salaire, #code_service)",
      questions: [
        'Créez une vue v_effectifs donnant, pour chaque service, son libellé et son nombre d\'employés.',
        'Créez une vue v_annuaire (matricule, nom, prenom, fonction) sans les salaires. Quel est l\'intérêt de cette vue ?',
        'Donnez à l\'utilisateur « accueil » le droit de consulter v_annuaire, et seulement elle.',
        'Donnez au comptable le droit de lire et de modifier la table EMPLOYE, puis retirez-lui le droit de modification.',
        'Le comptable augmente les salaires du service « VENTE » de 5 % puis se rend compte d\'une erreur. Quelle instruction lui permet d\'annuler, à condition d\'avoir travaillé dans une transaction ?',
      ],
      langage: 'texte',
      solution: `1. CREATE VIEW v_effectifs AS
   SELECT s.libelle, COUNT(e.matricule) AS nb_employes
   FROM service s
   LEFT JOIN employe e ON e.code_service = s.code_service
   GROUP BY s.code_service, s.libelle;

2. CREATE VIEW v_annuaire AS
   SELECT matricule, nom, prenom, fonction FROM employe;
   Intérêt : confidentialité. On donne accès à la vue
   et non à la table : les salaires restent cachés.

3. GRANT SELECT ON v_annuaire TO accueil;

4. GRANT SELECT, UPDATE ON employe TO comptable;
   REVOKE UPDATE ON employe FROM comptable;

5. BEGIN;
   UPDATE employe SET salaire = salaire * 1.05
   WHERE code_service = 'VENTE';
   ROLLBACK;   -- annule l'augmentation (COMMIT l'aurait validée)`,
      explication: "Question 1 : le LEFT JOIN et COUNT(e.matricule) font apparaître aussi les services sans employé, avec 0.",
    },
  ],
  exercice: {
    id: 'sql-creer-vue',
    titre: 'La vue des résultats',
    consigne:
      "Crée une vue v_resultats qui donne, pour chaque étudiant noté, son matricule, son nom, son prénom et sa moyenne arrondie à 2 décimales (colonne moyenne). Puis affiche, à partir de la vue, les étudiants qui ont au moins 12 de moyenne, de la meilleure moyenne à la moins bonne.",
    langage: 'sql',
    base: 'scolarite',
    codeDepart: '-- 1. CREATE VIEW v_resultats AS …\n\n-- 2. SELECT … FROM v_resultats …\n\n',
    indice: 'CREATE VIEW v_resultats AS SELECT e.matricule, e.nom, e.prenom, ROUND(AVG(n.note), 2) AS moyenne FROM etudiant e JOIN note n ON … GROUP BY …;  puis  SELECT * FROM v_resultats WHERE moyenne >= 12 ORDER BY moyenne DESC;',
    solution: `CREATE VIEW v_resultats AS
SELECT e.matricule, e.nom, e.prenom, ROUND(AVG(n.note), 2) AS moyenne
FROM etudiant e
JOIN note n ON n.matricule = e.matricule
GROUP BY e.matricule, e.nom, e.prenom;

SELECT * FROM v_resultats
WHERE moyenne >= 12
ORDER BY moyenne DESC;`,
  },
}

export const leconsMisesAJourContraintesVues: Lecon[] = [lecon1, lecon2, lecon3]
