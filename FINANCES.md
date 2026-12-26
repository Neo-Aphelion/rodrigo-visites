# Suivre tes visites et tes paiements

Pour l’essai, utilise uniquement des données fictives. Les deux classeurs se trouvent à côté de ce guide dans le ZIP extrait, ou dans `modeles/` sur GitHub. Ouvre-les dans Excel. L’onglet `START.HERE` résume les consignes.

## Faire un essai avec la démo

1. Enregistre une **copie** de `Suivi-vierge.xlsx` sous le nom `Essai.xlsx`. Garde le modèle vide.
2. Dans **Espace Rodrigo**, ouvre l’agenda, choisis une visite confirmée et clique sur **Terminer la visite**. Pour simuler un paiement, choisis **Encaisser**, la date et le mode de paiement.
3. Dans **Revenus**, clique sur **Copier pour Excel**. Si le navigateur affiche du texte sélectionné, copie-le avec Ctrl+C ou ⌘C.
4. Dans `Essai.xlsx`, onglet **Visites**, clique sur **A2** et colle uniquement les valeurs. Les six champs vont de A à F. Vérifie que les dates apparaissent bien et que **Contrôle** indique **OK** sur chaque ligne remplie.
5. Dans **Bilan**, inscris l’année dans **C5**. Le montant facturé apparaît au mois de la visite et l’argent reçu au mois du paiement. Change l’année pour voir un encaissement de janvier après une visite de décembre.

**Chaque copie reprend toutes les visites terminées.** Recommence chaque essai dans une copie vierge. Ajouter un deuxième export à la suite du premier crée des doublons. Le site et Excel ne se synchronisent pas.

## Vérifier les montants

Ouvre `Exemple-fictif.xlsx`. Dans **Bilan**, sélectionne **2026** en C5 et vérifie la ligne 21, en dollars canadiens.

| Visites | Facturé | Encaissé | Remboursé | Dépenses | Flux net |
| --- | --- | --- | --- | --- | --- |
| 6 | 720 $ | 510 $ | 25 $ | 50 $ | 435 $ |

En avril, le remboursement de 25 $ donne un flux net de −25 $. Passe à **2027** pour retrouver les 105 $ encaissés en janvier pour la visite `V-006`. **À recevoir** reste à 105 $ pour `V-003`. Cette case et **À corriger** couvrent toutes les années.

Si **À corriger** dépasse zéro, filtre **Contrôle** dans **Visites** et **Sorties**. Seules les lignes marquées **OK** alimentent le bilan. Les deux lignes d’un doublon en sont exclues.

## Tenir ton propre suivi

Crée une nouvelle copie du modèle dans un dossier privé sous ton contrôle, hors du dépôt et du dossier de démo. Garde tes justificatifs et tes sauvegardes dans ton espace privé. Ne dépose jamais de données réelles sur GitHub, dans la démo ou dans une conversation avec une IA. Utilise des références sans nom, adresse ni renseignement de santé.

- **Visites** · Une ligne par visite terminée, même convenue par texto. Remplis A à D avec une référence unique, la date, le service et le prix total, déplacement compris. Laisse E et F vides jusqu’au paiement intégral, puis inscris sa date et son mode sur la même ligne. Les kilomètres en G sont facultatifs.
- **Sorties** · Inscris une référence unique, la date de sortie, la catégorie, un montant positif et le code du justificatif en A à E. Pour un remboursement, choisis **Remboursement** et indique en F la référence de la visite payée. Conserve le paiement initial. Pour une dépense, laisse F vide.
- **Chaque mois** · Compare les montants du bilan à tes relevés et justificatifs. Sauvegarde le classeur et vérifie que tu peux le rouvrir.

Le modèle accepte 500 visites, 300 sorties et un seul paiement intégral par visite. Prévois un suivi distinct pour les acomptes et paiements partiels. Conserve les formules des colonnes H à J de **Visites** et G de **Sorties**.
