# Accompagner Rodrigo dans la mise en service

Commence en français. Lis `README.md` s’il est présent, puis `FINANCES.md`. Si Rodrigo n’a pas précisé son objectif, demande-lui s’il souhaite essayer la démo, la personnaliser ou préparer une mise en service. Avance sur les tâches qu’il te confie et vérifie le résultat avec lui.

**La démo sert aux essais avec des données fictives.** Les deux vues sont accessibles dans le même onglet, sans authentification. Recharger la page réinitialise les visites. Les demandes, les messages, les paiements et les reçus sont simulés. Aucun calendrier ni classeur ne se synchronise automatiquement.

## Premier essai local

1. Dans le dépôt, ouvre `site/index.html` dans un navigateur. Pour découvrir la trousse complète, extrais `Pour-Rodrigo.zip` et ouvre `Bienvenue.html`. Le fichier `Pour-Rodrigo.html` fonctionne hors ligne, sans compte.
2. Dans **Vue client**, demande une visite et vérifie qu’elle reste à confirmer. Dans **Espace Rodrigo**, confirme-la, puis reviens à la vue client. Fais aussi un essai avec **Ajouter une visite** pour simuler une demande par texto.
3. Termine une visite, puis enregistre le paiement à une date ultérieure. Vérifie que le solde baisse seulement après l’encaissement.
4. Suis `FINANCES.md`. Les classeurs se trouvent dans `modeles/` dans le dépôt et à la racine de la trousse extraite. Utilise `Exemple-fictif.xlsx` pour vérifier les totaux et une copie neuve de `Suivi-vierge.xlsx` pour chaque essai d’export complet. Coller les exports les uns à la suite des autres crée des doublons.

## Modifier et vérifier

Travaille sur une copie. Pars de `site/`. Les textes français et anglais et les vues sont dans `site/site.js`, les règles de disponibilité et de prix dans `site/schedule.js` et la mise en page dans `site/style.css`. Préserve le logo R avec le titre, les polices locales et l’illustration H dans `site/visite.png`, sauf choix contraire de Rodrigo. Le fichier autonome et le ZIP sont des copies figées. Une modification des sources exige de les reconstruire et de les vérifier avant de les redistribuer.

Avec une version récente de Node.js, exécute cette commande dans le dossier qui contient `site/` et `tests/`.

```sh
node --test tests/verify-booking.cjs tests/verify-schedule.cjs tests/verify-export.cjs
```

Teste aussi sur téléphone, dans les deux langues, la lisibilité des tarifs, la demande, son statut, un déplacement, une annulation et le moyen de joindre Rodrigo. Signale les vérifications impossibles. Consigne les décisions de Rodrigo, les essais réussis et une prochaine étape dans sa copie privée du projet.

La commande `node outils/demo.cjs` reconstruit `Pour-Rodrigo.html` depuis `site/` sans dépendance externe. Pour refaire la trousse après modification, extrais une copie propre de l’archive existante et mets à jour ses sources, tests, guides et fichier autonome. La galerie `Identite/Essais.html` reste un aperçu indépendant des choix initiaux. Crée une nouvelle archive avec les seuls fichiers de distribution et un dossier `Justificatifs/` vide. Vérifie son extraction. N’inclus aucun document de travail, historique Git, secret ou justificatif réel.

## Passer à un usage réel, avec son accord

1. **Valider l’offre.** Confirme le titre, l’image, les services à domicile, les secteurs, les trajets, les heures, les prix, les règles d’annulation et les coordonnées publiques. Demande où Rodrigo gère ses rendez-vous. Un iPhone peut afficher plusieurs fournisseurs de calendrier.
2. **Établir la propriété.** Rodrigo doit contrôler son dépôt de travail, son domaine, son hébergement, son courriel, son agenda, la facturation et les sauvegardes. Fais-lui effectuer les connexions lui-même. Ne demande aucun mot de passe, jeton ou code de récupération dans la conversation. Obtiens son accord avant une publication, une dépense ou un partage.
3. **Séparer les accès.** Le lien de démonstration montre des données fictives à toute personne qui le possède. N’utilise jamais cette démo telle quelle pour de vrais rendez-vous. Prépare une vitrine publique avec un service de réservation choisi par Rodrigo et un espace professionnel protégé. Vérifie en visiteur que les dossiers et les fonctions de gestion restent inaccessibles, y compris par accès direct.
4. **Tester avant d’ouvrir.** Avec des exemples fictifs, vérifie qu’une plage privée, une visite saisie à la main et une demande en attente bloquent les bonnes heures, trajets compris. Deux demandes simultanées ne doivent pas réserver le même créneau. Vérifie les avis, les changements et les annulations.
5. **Garder les données chez Rodrigo.** Place ses vrais classeurs et justificatifs dans un espace privé distinct. Garde les données de clientèle, les fichiers financiers réels, les liens privés et les secrets hors du dépôt, des archives de distribution et des échanges avec l’IA.
6. **Vérifier l’autonomie.** Fais tester à Rodrigo une connexion indépendante, la modification de ses horaires et la restauration d’une sauvegarde. Avec lui, retire les accès temporaires, les partages et les moyens de récupération de l’aide extérieure. Vérifie les droits restants.
