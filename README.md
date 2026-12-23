# Démo Numerity par profils (bits & bots)

Démo pour les tablettes du stand bits & bots au salon Numerity (Liège, 26 janvier 2027).
Profils actifs : 1 Population & État civil, 2 Accueil citoyen, 3 Communication, 4 Urbanisme, 5 Secrétariat, 6 Directeur·rice général·e, 7 Directeur·rice financier·ère, 8 Direction du CPAS, 9 Bourgmestre, 10 Échevin·e, 11 Mandataire provincial·e, 12 Responsable IT, 13 DPO, 14 Conseiller·ère en sécurité, 15 CPAS (assistante sociale), 16 ADL, 17 Office du tourisme, 18 Régies, 19 Intercommunales, 20 Zones de police. Les 20 profils sont disponibles.

Tout est fictif (commune inspirée de La Calamine / Kelmis). Aucune action ne quitte l'écran.

## Ouvrir la démo
`index.html` contient toute la démo, sans build. L'ouvrir dans un navigateur suffit.

## Paramètres d'adresse
- `?lang=fr` / `?lang=de` : langue (FR par défaut).
- `?ds=bb` / `?ds=clair` / `?ds=mix` : design. bits & bots (par défaut), clair (charte sur fond blanc), ou mélange (bits & bots pour l'accueil, clair pour la plateforme).
- `?kiosque=1` ou `#kiosque` : mode salon. Cache le bouton Design et les profils pas encore prêts.

## Dossiers
- `index.html` : la démo.
- `skill/SKILL.md` : la méthode pour ajouter un profil (skill « numerity-profil-demo »).
- `propositions-dashboard/` : les 3 pistes de tableau de bord du 17/12. La piste B « Un dossier à la fois » a été retenue le 18/12.
- `versions/` : versions précédentes, gardées en sauvegarde (dont l'original de Boris du 17/12).
- `captures/` : captures de contrôle.
- `logo-ivoire.png`, `logo-vert.png` : logo officiel extrait de la charte (pas redessiné).

## Structure du code (dans index.html)
- `T` : textes de l'interface, FR et DE.
- `GROUPS` : les 20 profils (numéros fixes).
- `PROF[id]` : données d'un profil (TASKS0, DEADL, RDV, QA, INTS, MOB, LOAD, PHONE, PM, t, keep). Un profil est actif dès que `PROF[id]` existe.
- `SHEETS[id]` : la feuille de chaque dossier du tableau de bord (ce qui a été vérifié, ce qui est proposé).
- `SEC_P[id]` : les textes de la page Sécurité propres à chaque profil.
- `loadProfile(id)` charge un profil ; `fresh()` remet l'état à zéro.
- Feuilles de style : `#ds-bb` (charte bits & bots), `#ds-clair` (se superpose à la première), `#ui-common` (tailles et tablette).
- Formulaire PDF : leads stockés seulement dans le navigateur de l'appareil (clé `nm-leads`).

## À confirmer (Boris)
Profil 4 : en Communauté germanophone, l'urbanisme relève de la Communauté depuis 2020 (code GRE, pas de fonctionnaire délégué) ; couplage iA.Urban à confirmer avec IMIO ; délais de complétude et de décision à faire relire par un agent urbanisme.

Profil 5 : convocation du conseil 7 jours francs avant (CDLD L1122-13 ; en Communauté germanophone, décret communal du 23 avril 2018) ; signature des extraits et entrée en vigueur des règlements (L1132-3, L1133-1 et -2) à faire relire par un directeur général ; accès à iA.Délib à confirmer avec IMIO.

Page Sécurité : hébergeur et pays, fournisseur du modèle et accès, chiffrement, journal des accès, connexion (itsme n'est plus annoncé), rien de stocké sur le téléphone, hébergement CPAS selon les règles de la Banque Carrefour. Autres points : délai de 6 mois pour le mariage, FixMyStreet pour une commune germanophone, Wallonie en poche, nom allemand de la BAEC.

## Règles de contenu (à partir du 21/12)

- Sécurité des données : pas de promesse absolue (« jamais copié », « à tout moment », « restent en Europe »). Dire ce qui est prévu et renvoyer au contrat.
- Jour de démo figé : mardi 26 janvier 2027 (jour du salon). Tous les jours, J-x et « demain » en partent.
- L'immersion ne pose que des problèmes que le tableau de bord traite ou signale.
- Chiffres cohérents de l'immersion à la file et aux échéances.
- Réponses de l'assistant : article précis, avec l'équivalent en Communauté germanophone.
- Logiciels métier : IMIO et Civadis (ou « selon la commune »).
- Pas de nom de personne ni de rue réutilisé par erreur d'un profil à l'autre.

## Utiliser la démo sans réseau (tablettes du salon)

1. Avec internet, ouvrir https://numeritydemoprofils.netlify.app/?kiosque=1 sur la tablette.
2. Menu du navigateur : « Ajouter à l'écran d'accueil » (Chrome Android, Safari iPad) pour l'ouvrir en plein écran.
3. Ensuite, la démo marche aussi sans réseau : la page, les polices et les icônes sont gardées sur la tablette.
4. Après une mise à jour du site, rouvrir la démo une fois avec internet pour récupérer la nouvelle version.

Polices : fichiers dans `fonts/` (latin), plus aucun appel à Google Fonts.
