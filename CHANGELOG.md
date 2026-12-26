# Historique des versions


## 2.0.0-alpha.2 — 26/12/2026 — Correctifs

- **Collecte arrêtée du 28/11 au 26/12** : les tests du collecteur utilisaient des pages modèles d'octobre ; passé 60 jours, elles sortaient de la fenêtre de conservation, « npm test » échouait et bloquait chaque collecte. Les tests tournent désormais à date figée (`--now`). Collecte relancée le 26/12 : 26 villes publient des gardes.
- **Résultats introuvables quand le fichier de la veille manque** : un fichier absent servi en page HTML (repli de l'hébergeur ou du serveur de prévisualisation) était lu comme « Données de garde illisibles ». Il est maintenant traité comme absent.
- **Mohammedia** : le message de la source « liste pas encore disponible » est reconnu comme une liste vide, et non plus comme un changement de structure de la page.
- Actions GitHub `checkout` et `setup-node` passées en v5 (Node 20 déprécié).
- **Fond de carte** : vue satellite par défaut (Esri World Imagery, avec routes et noms de lieux), vue plan OpenStreetMap France au choix — bouton sur la carte et réglage « Fond de carte par défaut », mémorisés sur l'appareil.
- **Surveillance automatique** : ticket GitHub (et e-mail) si la collecte échoue deux fois de suite, si les données ont plus de 8 h ou si aucune source n'est lue ; fermeture automatique quand tout refonctionne.

## 2.0.0-alpha.1 — 22/10/2026 — Nouveaux services

- **Bouton « Urgence »** visible sur tous les écrans : SAMU 141, Protection civile 15, Police 19, Gendarmerie royale 177, Centre antipoison 0801 000 180, composables d'un geste.
- **Envoyer par WhatsApp** depuis la fiche d'une pharmacie ou d'un établissement : nom, garde, adresse, téléphone, itinéraire et rappel 141/15.
- **Interface en arabe** (bouton « عربي / FR », choix mémorisé, `?lang=ar`) : sens de lecture de droite à gauche, dates en arabe, noms arabes des villes et des localités d'OpenStreetMap quand ils existent. Un test vérifie que chaque texte a sa traduction. Les données des sources (noms de pharmacies, adresses) restent telles qu'elles sont publiées ; les pages statiques restent en français.
- **Hôpitaux publics de tout le Maroc** : liste officielle du ministère de la Santé (170 hôpitaux, data.gov.ma, ODbL), actualisée chaque semaine. 7 rattachements à OpenStreetMap vérifiés à la main et 47 automatiques (nom complet + proximité de la commune, sans ambiguïté, marqués « à confirmer ») ; les autres sont proposés sans position pour une recherche autour de leur commune. Aucune position n'est inventée.

## 2.0.0-alpha.0 — 22/10/2026 — DabaGarde (nouveau dépôt)

Refonte complète, dans un dépôt séparé ; l'app actuelle reste en ligne sans changement.

- Nouvelle identité DabaGarde (vert et blanc), en-tête, pied de page, polices hébergées avec l'application.
- Accueil : recherche instantanée de ville/commune/quartier, « Autour de moi », filtres rapides (aujourd'hui, nuit, 24 h/24), villes couvertes avec leur nombre de gardes, grandes villes, favoris, recherches récentes, fiabilité des données, FAQ.
- Couverture nationale : base géographique OpenStreetMap (régions, provinces, localités, quartiers, identifiants stables), navigation par région ; villes sans source signalées avec lien vers la page d'origine.
- Résultats : onglets Liste / Carte sur téléphone, liste et carte côte à côte sur ordinateur ; tri distance, statut ou durée ; filtre texte.
- Fiche détaillée : statut temporel à l'heure du Maroc (jamais « ouverte »), période et horaires, sources et heure de récupération, précision de la position, points d'attention ; Google Maps, Waze, partage, favori.
- Signalement d'erreur : ticket GitHub prérempli (modèle `signalement.yml`), examiné avant toute correction.
- Contrôles de qualité : téléphone, position hors du Maroc, position approximative, doublons, libellés repris à la place de l'adresse, nom incomplet.
- Référencement : pages statiques régénérées à chaque déploiement (villes couvertes, annuaire, cliniques et hôpitaux, urgences, méthode, FAQ, contact, confidentialité, mentions légales), canonical, Open Graph, données structurées, sitemap, robots, 404 ; contenu lisible sans JavaScript.
- Écran de lancement retiré du site web (contenu visible immédiatement, meilleur pour les visiteurs venant d'un moteur de recherche).
- Adresses partageables : `?ville=`, `?lieu=&lat=&lng=` (centre de ville), `?type=`, `?espace=sante` ; aucune position GPS dans l'adresse.
- Vérifications automatiques sur chaque branche (types, 59 tests, recherche de secrets, build, parcours Playwright) avec rapports sur la branche `ci-reports`.

## 1.7.0 — 21/10/2026
- **Cliniques et hôpitaux : « Calculer les trajets »**, comme pour les pharmacies : itinéraires routiers des 12 établissements les plus proches, tri par **durée de trajet**, option **« Tous les itinéraires »** sur la carte. Tri : Plus proches · Plus éloignés · Durée.
- Ergonomie (deux espaces) :
  - formulaire replié en résumé après une recherche (bouton « Modifier »), et sur téléphone la carte et les résultats viennent à l'écran ;
  - squelettes de chargement à la place du simple message d'attente ;
  - onglets « Pharmacies / Cliniques et hôpitaux » toujours visibles en haut de l'écran ;
  - fiches d'établissement plus lisibles : informations essentielles en premier, coordonnées et sources dans « Détails et sources » ;
  - liste de résultats rendue une seule fois (plus légère, défilement vers la fiche sélectionnée fiable) ;
  - retour tactile sur les boutons.


## 1.6.0 — 21/10/2026
- **Nouvel espace « Cliniques et hôpitaux »** (onglet en haut de l'écran, lien direct `#/cliniques`) : recherche par ville, position ou adresse, rayon en km, filtres par type d'établissement, service et urgences déclarées, tri par distance croissante ou décroissante, carte et liste synchronisées, itinéraire, appel.
- Données issues de la **liste officielle des hôpitaux du ministère de la Santé** (data.gov.ma) et d'**OpenStreetMap**, rapprochées à la main ; collecte automatique quotidienne.
- Quatre niveaux d'information distincts : répertorié, urgences déclarées, horaires vérifiés, désignation officielle de garde (jamais affichée sans source officielle).
- Les blocs « Position de départ », « Rayon » et la carte sont désormais partagés par les deux espaces (aucun changement pour les pharmacies).


## 1.5.3 — 15/10/2026
- Écran de lancement plus court : environ 7 s à la première ouverture (au lieu de 8), environ 2,6 s ensuite ; toucher l'écran le fait passer immédiatement, à tout moment.

## 1.5.2 — 15/10/2026
- Écran de lancement **plein écran** sur téléphone (le visuel remplit tout l'écran ; centré sur fond flou sur ordinateur et tablette).
- Visuel en **haute résolution** : agrandi ×2 par IA (Real-ESRGAN, 1882 × 3344) pour rester net sur les écrans haute densité ; la version standard est servie aux petits écrans.

## 1.5.1 — 15/10/2026
- Écran de lancement : le visuel fourni est affiché **tel quel** (en entier, sans recadrage ; fond flou sur les écrans larges), avec des animations superposées : halo et reflet sur le logo, étincelle qui suit l'anneau, ondes sous les repères de la carte, lumières de la ville qui scintillent, roue « Chargement… » qui tourne et trois points qui suivent les étapes réelles du chargement.

## 1.5.0 — 15/10/2026
- **La recherche ne démarre plus toute seule** : changer la date, le rayon, le type de garde, l'adresse ou le point sur la carte ne relance rien ; la recherche part au clic sur « Rechercher les pharmacies de garde ». Si les critères ont changé depuis les résultats affichés, un message le signale et le bouton est mis en évidence. Restent immédiats : toucher une ville et le bouton « Ma position » de l'en-tête.
- **Nouvel écran de lancement « nuit »** : tour Hassan illuminée, carte de la ville en perspective avec repères de pharmacies lumineux et itinéraire qui se dessine, villes couvertes qui défilent (Rabat, Salé, Témara), logo avec anneau d'orbite.
- **Indicateur de chargement sur mesure** : anneau de progression réelle autour d'une croix de pharmacie qui « bat », trois étapes (sources, gardes, carte). Animations réalisées avec GSAP.
- Chargement plus long à la première ouverture (environ 6,5 s, chaque étape au moins 1,5 s) ; environ 2,6 s ensuite ; toucher l'écran pour passer.

## 1.4.1 — 15/10/2026
- Écran de lancement : photo de la tour Hassan (Rabat) et rythme plus posé.

## 1.4.0 — 15/10/2026
- Nouvel **écran de lancement** animé : logo en repère qui se pose avec des ondes de localisation, titre bicolore, photo de la **tour Hassan** (Rabat), « Toujours proche de vous ».
- La barre de progression suit le vrai chargement (démarrage → sources → gardes du jour) ; l'écran disparaît dès que les données sont prêtes (environ 4 s à la première ouverture, chaque étape restant lisible ; plus court ensuite ; toucher l'écran pour passer).
- Animations réduites si l'appareil le demande (« réduire les animations ») ; fonctionne hors ligne.
- Photo : tour Hassan par Xhiliana (Unsplash, licence libre), trouvée via Orshot.

## 1.3.2 — 15/10/2026
- Suppression d'une fausse alerte « autre date » liée au planning hebdomadaire ; liens vers les sources regroupés.
- « 24h/24 » n'est plus répété ; titre lisible en entier sur téléphone.

## 1.3.1 — 14/10/2026
- « Ma position » plus fiable : GPS puis, à défaut, position réseau (Wi-Fi / antenne) ; position récente réutilisée.
- Message visible en haut de l'écran en cas d'échec, avec la marche à suivre selon l'appareil (iPhone, Android, ordinateur) et la détection des navigateurs intégrés aux applications (WhatsApp, Facebook…), où la localisation est souvent bloquée.

## 1.3.0 — 14/10/2026
- Nouvelle source **guidepharmacies.ma** : planning hebdomadaire de Rabat, Salé et Témara (avec Tamesna, Harhoura), semaine en cours **et semaine suivante** → les jours à venir s'affichent.
- Les deux sources sont croisées : une garde publiée par les deux passe en « confiance élevée » ; un désaccord est signalé.
- Positions : exacte quand une source la publie, sinon adresse géocodée, sinon centre du quartier affiché comme **approximatif** (≈, marqueur pointillé).
- Correction : la page vide d'annuaire-gratuit.ma n'est plus signalée comme une erreur de lecture ; « 9h à 00h00 » compris comme « jusqu'à minuit ».

## 1.2.0 — 13/10/2026
- Nouveau logo et nouvelle icône « repère-croix » (repère de carte + croix de pharmacie), choisis parmi 3 pistes Figma et 1 proposition Canva.
- Icônes Android (dont icône adaptative « maskable »), iPhone et favicon régénérées ; logo horizontal `public/icons/logo-horizontal.svg`.

## 1.1.0 — 13/10/2026
- Nombre de pharmacies de garde disponibles par ville (Rabat, Salé, Témara), visible dès l'ouverture ; une ville se choisit d'un geste.
- Raccourcis de date (hier → J+3) indiquant les jours pour lesquels des gardes sont connues.
- Jours à venir : import d'un tableau de garde officiel au format CSV (dossier `manual/`), complété automatiquement par les pharmacies connues.
- Carte sur téléphone : un doigt fait défiler la page, deux doigts déplacent la carte ; mode plein écran ; boutons + / −.
- Performance : données mises en cache 5 min, bibliothèques mises en cache séparément, rayon personnalisé sans recherche à chaque frappe.
- Gardes rattachées à leur date de début réelle ; parseur adapté à la structure réelle d'annuaire-gratuit.ma.
- Version de l'application et du build affichées (Paramètres → À propos, pied de page).

## 1.0.0 — 12/10/2026
- Première version : recherche par position, date, rayon et type ; carte Leaflet, rangs colorés, itinéraires OSRM ; statuts de fiabilité ; collecte planifiée et publication GitHub Pages.
