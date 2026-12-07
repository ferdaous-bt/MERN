# Compteur React - Séance 5

Application React avec Vite : compteur, pas de 1, 2, 5 ou 10, historique et chronomètre.

## Lancement

```bash
npm install
npm run dev
```

Ouvrir l’adresse affichée dans le terminal, généralement http://localhost:5173.

## Exercices bonus

- Le compteur reste entre -50 et +50. Une alerte apparaît si une action dépasse une limite.
- La valeur et l’historique sont conservés dans le localStorage après actualisation.
- Les flèches haut et bas ajoutent ou retirent le pas choisi. L’écouteur clavier est retiré au nettoyage de l’effet.

Le bouton Reset remet la valeur à zéro et vide l’historique. Le pas et le total des actions de la session ne sont pas sauvegardés.

Le chronomètre peut être mis en pause ou masqué. Son intervalle est arrêté au nettoyage de l’effet.

## Vérifications

```bash
npm run build
npm run lint
```

Le compte rendu est dans [docs/seance5/Compte_rendu_S5.pdf](../docs/seance5/Compte_rendu_S5.pdf).
