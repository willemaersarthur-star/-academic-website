# Vérification — mise à jour du CV anglais

Date : 1er décembre 2026.

Site : https://willemaersarthur-star.github.io/-academic-website/

Dépôt existant : https://github.com/willemaersarthur-star/-academic-website

## Périmètre

Seuls les éléments suivants sont actualisés dans le dossier complet du site :

- `assets/documents/CV_AW_EN.pdf` : copie strictement identique du nouveau fichier de référence fourni.
- `assets/documents/cv-preview-1.png` et `cv-preview-2.png` : rendus régénérés depuis ce nouveau PDF.
- `README.md` : adresse et dépôt actuels, procédure de mise à jour du dépôt existant et suppression des mentions de l'ancienne plateforme.
- `QA_REPORT.md` : présent compte rendu de vérification.

Les quatre pages HTML, `css/style.css`, `js/main.js`, la photographie, la navigation, les textes, les liens professionnels, les métadonnées et le consentement sont conservés sans changement. Les fichiers publiés de ce périmètre ont d'abord été comparés par empreinte Git aux fichiers locaux : ils étaient identiques avant intervention.

## PDF de référence

- Deux pages, 70 028 octets. Aucun changement de contenu ni réencodage du PDF.
- SHA-256 du PDF source et du PDF intégré : `d08a3a1d75e49157e5466233064d0ca6b3e5ca7b250bae8a45b6bad494b4485e`.
- La soutenance du 26 novembre 2026 figure dans le PDF fourni. Son lien Website pointe vers l'adresse GitHub Pages ci-dessus.
- Tous les liens d'ouverture, de téléchargement, d'aperçu cliquable et le lecteur PDF optionnel utilisent `assets/documents/CV_AW_EN.pdf`. Home mène à la page CV, inchangée.
- Les deux aperçus ont été rendus avec Poppler, dans le même format qu'auparavant. Le nombre de pages étant inchangé, aucune modification de `cv.html` n'est nécessaire.
- Le deuxième aperçu régénéré est identique octet pour octet au précédent : la page 2 du PDF n'a pas changé visuellement. Le premier aperçu est actualisé.

## Recherche de l'ancienne adresse

La vérification porte sur tous les fichiers du dossier publiable, sans exception : HTML, CSS, JavaScript, Markdown, fichiers cachés de configuration, PDF, photographie et aperçus PNG. Pour le PDF, elle inclut le texte extrait, les métadonnées, les annotations/liens et les objets/flux décodables ; pour les images, les métadonnées et le contenu du PDF à l'origine des aperçus sont contrôlés, en complément de l'inspection visuelle.

Aucune occurrence de l'ancien domaine personnel dans les fichiers publiables. Aucun document non autorisé à modifier ne nécessite d'intervention. Les services Google Scholar et Google Analytics ainsi que leurs liens légitimes sont conservés.

## Vérifications fonctionnelles

- Comparaison binaire du PDF intégré avec le nouveau fichier de référence.
- Contrôle visuel des deux pages d'aperçu et de leur affichage sur ordinateur et téléphone.
- Vérification des quatre pages, des liens internes, de l'ouverture du PDF, du téléchargement et de l'absence de fichiers manquants ou de débordements horizontaux.
- Vérification des chemins relatifs sous le chemin exact `/-academic-website/`, sans dépendance à un chemin absolu de l'ordinateur.
- Vérification par empreinte que les quatre HTML, le CSS, le JavaScript et la photographie restent identiques aux fichiers du dépôt avant mise à jour. Les contenus scientifiques et les réglages Analytics n'ont donc pas été réécrits.
- Les 25 groupes de contrôles de régression ont réussi, sans erreur JavaScript. La vérification locale couvre les largeurs de 1366, 390 et 320 pixels, ainsi que l'absence de JavaScript et l'ouverture directe des fichiers locaux.

## Analytics

L'identifiant `G-VFSVR7SSFW` et le système de consentement restent inchangés. Les contrôles portent sur l'absence d'appel Google avant accord, le refus, l'acceptation, les événements attendus et le retrait. La bibliothèque Google est simulée pendant ces essais afin de ne pas envoyer de visites artificielles à la propriété réelle.

L'accès à l'administration GA4 n'est pas disponible : la réception dans les rapports Temps réel ne peut pas être certifiée ici. Aucune nouvelle propriété, modification de flux ou modification du code de suivi n'est effectuée.

## Publication

- Mise à jour du CV publiée directement sur la branche `main` du dépôt existant, commit `ecf639f718fbdf572c3bd6c2227d2ffeda23fb4c`. Le déploiement « pages build and deployment » associé s'est terminé avec succès.
- Les dix fichiers du site public (quatre HTML, CSS, JavaScript, photographie, PDF et deux PNG) ont ensuite été téléchargés et comparés par SHA-256 aux fichiers locaux : identité confirmée et réponses HTTP 200.
- Les quatre pages du site public ont également été ouvertes dans un navigateur. Aucun appel Analytics avant consentement et aucune erreur JavaScript constatés. Le clic réel sur **Download CV** télécharge exactement le nouveau PDF.
- `README.md` et ce rapport sont également fournis dans le dépôt existant comme documentation de cette mise à jour. Aucun nouveau dépôt n'est créé et aucun téléversement manuel n'est nécessaire pour le CV.
- Une copie locale complète est conservée dans `academic-website/`. Aucun autre projet ou document source n'est modifié.
