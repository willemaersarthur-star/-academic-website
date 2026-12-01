# Site académique — Arthur Willemaers

Projet statique complet en anglais : Home, Research, Teaching et CV. Aucune installation, compilation, base de données ou dépendance externe n'est nécessaire pour consulter le site. Ouvrir `index.html` dans un navigateur.

## État de livraison

Ce dossier contient la mise à jour du site publié : [site académique](https://willemaersarthur-star.github.io/-academic-website/). Le nouveau CV anglais est copié à l'identique et ses deux aperçus ont été régénérés. Les quatre pages HTML, le design, les textes scientifiques et le système de consentement sont inchangés.

Le dépôt existant est [willemaersarthur-star/-academic-website](https://github.com/willemaersarthur-star/-academic-website), branche `main`. Aucun nouveau dépôt n'est nécessaire. L'état de la mise à jour et les contrôles sont consignés dans `QA_REPORT.md`.

## Mettre à jour sans écrire de code

1. Ouvrir le dépôt existant ci-dessus et sélectionner la branche **main**. Ne pas créer de nouveau dépôt.
2. Choisir **Add file → Upload files**. Importer le **contenu** de ce dossier : les quatre fichiers HTML, les dossiers `css`, `js`, `assets`, les documents Markdown et `.nojekyll`. `index.html` doit rester à la racine du dépôt, sans second dossier `academic-website`. Les fichiers de même chemin seront remplacés.
3. Vérifier la présence de `.nojekyll` : dans l'Explorateur Windows, activer l'affichage des éléments masqués si nécessaire. Valider avec **Commit changes**. Pour cette mise à jour du CV seul, les trois fichiers d'`assets/documents/` suffisent ; les documents Markdown actualisés peuvent également être envoyés.
4. Conserver la configuration GitHub Pages existante. Aucun domaine personnalisé, nouveau service ni nouvelle propriété Analytics n'est nécessaire.
5. Attendre la fin du déploiement dans **Actions**, puis ouvrir le site publié et son CV. Si un ancien aperçu reste en cache, effectuer un rechargement forcé ou essayer une fenêtre privée.

Les chemins sont relatifs : le site fonctionne aussi sous un chemin de dépôt GitHub Pages. Aucun fichier ne dépend d'un chemin absolu de l'ordinateur. `.nojekyll` permet la publication directe de ces fichiers statiques.

Ne modifier aucun autre projet ou document lors de l'envoi.

## Où modifier le site

| Élément | Fichier |
| --- | --- |
| Identité, affiliations, domaines et paragraphe de recherche | `index.html` |
| Cinq travaux et deux activités de diffusion/édition | `research.html` |
| Introduction et dix matières enseignées | `teaching.html` |
| Liens et aperçu du CV | `cv.html` |
| Couleurs, typographie et mise en page des quatre pages | `css/style.css` |
| Consentement et mesure d'audience | `js/main.js` |
| Photographie actuelle | `assets/photo/arthur-willemaers.jpg` |
| Seul CV proposé sur le site | `assets/documents/CV_AW_EN.pdf` |

Les textes HTML peuvent être modifiés via le bouton crayon de GitHub, puis **Commit changes** ; aucune commande ni installation n'est requise. Conserver les balises autour du texte. La navigation et la notice de confidentialité sont présentes dans chacun des quatre fichiers HTML : une modification de leur texte doit donc être reportée dans les quatre fichiers. Le style, lui, est entièrement partagé.

### CV et photographie

`CV_AW_EN.pdf` est une copie strictement identique du fichier anglais fourni. Aucun CV analytique CNU n'est utilisé. Les liens **Open CV**, **Download CV**, l'aperçu cliquable et le lecteur PDF optionnel ouvrent tous ce même fichier. Le lien Home **Curriculum Vitae** mène à la page CV.

Les fichiers `cv-preview-1.png` et `cv-preview-2.png` sont de simples rendus des deux pages du PDF, sans modification de son contenu. Ils garantissent un aperçu même lorsque le navigateur mobile ne sait pas afficher un PDF intégré. Pour lire, sélectionner du texte, zoomer ou imprimer, utiliser **Open CV (PDF)**. Le lecteur PDF intégré reste disponible sous **Show the embedded PDF viewer**.

Lors d'une future mise à jour du CV, remplacer le PDF en conservant son nom, puis renouveler également les deux images d'aperçu à partir du nouveau PDF. Si le nombre de pages change, adapter les aperçus de `cv.html` : ne pas laisser d'anciennes images qui contrediraient le nouveau fichier. La photographie du site reste inchangée.

## Google Analytics 4 et confidentialité

L'identifiant existant **G-VFSVR7SSFW** est conservé. Aucune nouvelle propriété n'a été créée.

- Mode de consentement **basic** : aucun script Google ni appel Analytics avant acceptation. Les boutons **Decline analytics** et **Allow analytics** sont présentés au même niveau ; refuser n'empêche pas de consulter le site.
- Le choix est mémorisé localement pour au plus 180 jours. Les cookies Analytics sont configurés pour une expiration de 180 jours, sans renouvellement automatique. Sans stockage disponible, aucun consentement antérieur n'est supposé.
- Le lien **Privacy & analytics**, dans chaque pied de page, permet de modifier le choix. Le retrait désactive la mesure, efface les cookies GA accessibles au site et recharge la page pour retirer la bibliothèque autorisée précédemment.
- Le signal Global Privacy Control maintient la mesure désactivée. Sans JavaScript, tout le contenu reste accessible et Analytics n'est pas chargé.
- Analytics est désactivé pour les aperçus `file:`, `localhost` et `127.0.0.1`. Il faut donc effectuer la vérification réelle après publication, pas en ouvrant simplement le fichier local.
- Après consentement seulement : une `page_view` par document, `academic_navigation` pour les liens du menu et `academic_link_click` pour LinkedIn, Scholar, CV, La Libre et l'ouvrage. Les paramètres personnalisés sont des étiquettes fixes (`page_key`, `destination`, `link_id`), sans nom, adresse électronique ou URL individuelle.
- Les paramètres et fragments d'URL sont retirés de l'adresse de page transmise ; le référent est limité à son origine. Les fonctions publicitaires et Google Signals sont désactivés dans le code. Il ne s'agit pas d'identifier précisément les visiteurs.

La notice en anglais est intégrée aux quatre pieds de page. Son contact correspond au CV anglais fourni. Ce dispositif technique n'est pas un audit juridique : vérifier, dans la propriété existante, les réglages de conservation, de partage, les accès, les conditions applicables et les informations de confidentialité selon la situation du responsable du site.

### Vérification après publication — à faire dans la propriété existante

1. Dans GA4, **Admin → Data streams**, sélectionner le flux Web correspondant à `G-VFSVR7SSFW` et vérifier son URL avec celle réellement fournie par GitHub Pages. Ne pas créer une nouvelle propriété.
2. Vérifier les réglages de partage/conservation et les éventuelles fonctionnalités publicitaires côté propriété. Si les événements personnalisés de ce site sont utilisés, désactiver la mesure automatique des clics sortants et téléchargements pour éviter un double comptage avec Enhanced Measurement.
3. Ouvrir le site publié dans une fenêtre privée, refuser la mesure et vérifier dans les outils réseau qu'aucun appel Google Analytics n'est émis. Tous les contenus doivent rester accessibles.
4. Autoriser ensuite la mesure via **Privacy & analytics** et ouvrir **Reports → Realtime** dans la même propriété. Parcourir les quatre pages, puis essayer les liens LinkedIn, Scholar, CV, La Libre et l'ouvrage ; contrôler les événements `page_view`, `academic_navigation`, `academic_link_click`. Les identifiants de lien attendus sont respectivement `linkedin`, `scholar`, `cv`, `press`, `book`.
5. Retirer le consentement, puis vérifier l'arrêt des appels et la suppression des cookies GA. Un bloqueur de publicité peut empêcher la mesure même après acceptation.

Pour analyser ultérieurement les étiquettes dans les explorations GA4, les paramètres personnalisés peuvent être enregistrés comme dimensions de portée événement. Cela n'est pas nécessaire pour que les événements soient envoyés.

**Les contrôles locaux de consentement sont effectués ; la réception dans les rapports Temps réel n'a pas été vérifiée**, faute d'accès à l'administration GA4. Les essais ont simulé la bibliothèque Google sans envoyer d'événements à la propriété réelle. Cette mise à jour ne modifie ni `js/main.js`, ni le consentement, ni l'identifiant Analytics existant.

## Contrôles et sources

Voir `QA_REPORT.md` pour les contrôles de cette mise à jour. Les captures et scripts de test restent hors du dossier publiable, dans `tmp/cv_update_audit/` et `tmp/` du dossier de travail.

Documentation de référence : [GitHub Pages — source de publication](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Google — modes de consentement](https://developers.google.com/tag-platform/security/concepts/consent-mode), [Google — implémentation basic](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic), [Google — rapport Temps réel](https://support.google.com/analytics/answer/9333790?hl=en), [CNIL — cookies et choix du visiteur](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ).
