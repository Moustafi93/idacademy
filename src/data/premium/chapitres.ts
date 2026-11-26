import type { Lecon } from '../types'
import { preparerLecons } from '../preparer'

/*
 * Chapitres PREMIUM rédigés, indexés par « matiere/chapitre ».
 *
 * En production (Supabase configuré), ce fichier n'est PAS inclus dans le site :
 * le script `npm run premium` l'exporte vers supabase/contenu_premium.sql, et le site
 * télécharge chaque chapitre depuis la base, seulement si l'étudiant a un accès complet.
 * En mode démo (sans Supabase), le site le charge directement.
 *
 * Pour ajouter un chapitre premium : l'ajouter ici, puis lancer `npm run premium`.
 */
export const CHAPITRES_PREMIUM: Record<string, () => Promise<Lecon[]>> = {
  'base-de-donnees/requetes-select': async () => {
    const [{ leconsSelect }, { exemplesBDPremium }] = await Promise.all([import('../bd/chapitre5-requetes-select'), import('../exemples/bd-premium')])
    return preparerLecons(leconsSelect, exemplesBDPremium)
  },
  'base-de-donnees/jointures-et-regroupements': async () => {
    const [{ leconsJointures }, { exemplesBDPremium }] = await Promise.all([import('../bd/chapitre6-jointures'), import('../exemples/bd-premium')])
    return preparerLecons(leconsJointures, exemplesBDPremium)
  },
  'langages-pascal-et-c/conditions-et-boucles': async () => {
    const [{ leconsConditionsBouclesC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre3-conditions-boucles'), import('../exemples/c-premium')])
    return preparerLecons(leconsConditionsBouclesC, exemplesCPremium)
  },
  'langages-pascal-et-c/tableaux-et-chaines': async () => {
    const [{ leconsTableauxChainesC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre4-tableaux-chaines'), import('../exemples/c-premium')])
    return preparerLecons(leconsTableauxChainesC, exemplesCPremium)
  },
  'langages-pascal-et-c/fonctions-et-procedures': async () => {
    const [{ leconsFonctionsC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre5-fonctions'), import('../exemples/c-premium')])
    return preparerLecons(leconsFonctionsC, exemplesCPremium)
  },
  'langages-pascal-et-c/les-pointeurs': async () => {
    const [{ leconsPointeursC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre6-pointeurs'), import('../exemples/c-premium')])
    return preparerLecons(leconsPointeursC, exemplesCPremium)
  },
  'langages-pascal-et-c/les-structures': async () => {
    const [{ leconsStructuresC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre7-structures'), import('../exemples/c-premium')])
    return preparerLecons(leconsStructuresC, exemplesCPremium)
  },
  'langages-pascal-et-c/les-fichiers': async () => {
    const [{ leconsFichiersC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre8-fichiers'), import('../exemples/c-premium')])
    return preparerLecons(leconsFichiersC, exemplesCPremium)
  },
  'langages-pascal-et-c/allocation-dynamique': async () => {
    const [{ leconsAllocationC }, { exemplesCPremium }] = await Promise.all([import('../c/chapitre9-allocation-dynamique'), import('../exemples/c-premium')])
    return preparerLecons(leconsAllocationC, exemplesCPremium)
  },
  'algorithmique/les-tableaux': async () => {
    const [{ leconsTableauxAlgo }, { exemplesAlgoPremium }] = await Promise.all([import('../algo/chapitre4-tableaux'), import('../exemples/algo-premium')])
    return preparerLecons(leconsTableauxAlgo, exemplesAlgoPremium)
  },
  'algorithmique/procedures-et-fonctions': async () => {
    const [{ leconsProceduresAlgo }, { exemplesAlgoPremium }] = await Promise.all([import('../algo/chapitre5-procedures-fonctions'), import('../exemples/algo-premium')])
    return preparerLecons(leconsProceduresAlgo, exemplesAlgoPremium)
  },
  'algorithmique/recursivite': async () => {
    const [{ leconsRecursiviteAlgo }, { exemplesAlgoPremium }] = await Promise.all([import('../algo/chapitre6-recursivite'), import('../exemples/algo-premium')])
    return preparerLecons(leconsRecursiviteAlgo, exemplesAlgoPremium)
  },
  'algorithmique/tris-et-recherches': async () => {
    const [{ leconsTrisAlgo }, { exemplesAlgoPremium }] = await Promise.all([import('../algo/chapitre7-tris-recherches'), import('../exemples/algo-premium')])
    return preparerLecons(leconsTrisAlgo, exemplesAlgoPremium)
  },
  'algorithmique/enregistrements-et-fichiers': async () => {
    const [{ leconsEnregistrementsAlgo }, { exemplesAlgoPremium }] = await Promise.all([import('../algo/chapitre8-enregistrements-fichiers'), import('../exemples/algo-premium')])
    return preparerLecons(leconsEnregistrementsAlgo, exemplesAlgoPremium)
  },
  'algorithmique/listes-chainees-piles-et-files': async () => {
    const [{ leconsListesAlgo }, { exemplesAlgoPremium }] = await Promise.all([import('../algo/chapitre9-listes-piles-files'), import('../exemples/algo-premium')])
    return preparerLecons(leconsListesAlgo, exemplesAlgoPremium)
  },
  'base-de-donnees/algebre-relationnelle': async () => {
    const [{ leconsAlgebreRelationnelle }, { exemplesBDPremium }] = await Promise.all([import('../bd/chapitre3-algebre-relationnelle'), import('../exemples/bd-premium')])
    return preparerLecons(leconsAlgebreRelationnelle, exemplesBDPremium)
  },
  'base-de-donnees/creer-des-tables-en-sql': async () => {
    const [{ leconsCreerTables }, { exemplesBDPremium }] = await Promise.all([import('../bd/chapitre4-creer-des-tables'), import('../exemples/bd-premium')])
    return preparerLecons(leconsCreerTables, exemplesBDPremium)
  },
  'base-de-donnees/sous-requetes': async () => {
    const [{ leconsSousRequetes }, { exemplesBDPremium }] = await Promise.all([import('../bd/chapitre7-sous-requetes'), import('../exemples/bd-premium')])
    return preparerLecons(leconsSousRequetes, exemplesBDPremium)
  },
  'base-de-donnees/mises-a-jour-contraintes-et-vues': async () => {
    const [{ leconsMisesAJourContraintesVues }, { exemplesBDPremium }] = await Promise.all([import('../bd/chapitre8-mises-a-jour-contraintes-vues'), import('../exemples/bd-premium')])
    return preparerLecons(leconsMisesAJourContraintesVues, exemplesBDPremium)
  },
}
