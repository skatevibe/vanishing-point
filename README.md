# vanishing point : grille typographique

CSS externe du forum, chargé en plus de la feuille du thème. Il évite la limite de taille du CSS Forumactif et garde un historique des changements.

## La grille (9 styles)

| Style | Police | Taille | Casse | Usage |
|---|---|---|---|---|
| h1 | Instrument Serif | 56 px (fluide dès 36) | normale | Titre de page, forum, sujet, grands chiffres |
| h2 | Instrument Serif | 40 px | MAJUSCULES | Territoires, lieux, blocs d'accueil |
| h3 | Instrument Serif | 28 px | italique | Noms mis en avant, auteur du post |
| h4 | Instrument Serif | 20 px | italique | Marque, taglines |
| p1 | Manrope | 16 px | normale | Intro de section |
| p2 | Manrope | 14 px | normale | Texte courant, posts, menu |
| p3 | Manrope | 12 px | normale | Champs de profil, notes |
| meta | IBM Plex Mono | 12 px, +0,04 em | normale | Dates, compteurs, fil d'ariane |
| meta-caps | IBM Plex Mono | 12 px, +0,12 em | MAJUSCULES | Étiquettes, kickers, onglets |

Hors grille : Remon Demon, uniquement pour le grand titre de l'accueil (`.ur-hero__title`).

## Règles

1. Aucun texte n'a de taille, de police ou d'interlettrage écrit en dur. Il suit un style de la grille.
2. Pas de nouvelle taille sans ajouter une ligne au tableau ci-dessus.
3. Minimum 12 px. Pas de texte courant en dessous.
4. Italique = voix du monde (h3, h4, `em`). Jamais un titre structurel.
5. Capitales par CSS uniquement, jamais saisies à la main.
6. Pas de gras sur les polices serif.
7. Interlettrage : 0, 0,04 em ou 0,12 em. Interligne : 1,05, 1,5 ou 1,6.

## Brancher sur le forum

En première ligne du CSS principal (Affichage > Images et Couleurs > CSS principal) :

```css
@import url("https://cdn.jsdelivr.net/gh/skatevibe/vanishing-point@v1.1.0/typo.css");
```

`@import` doit rester avant toute autre règle. Comme il passe avant les règles du thème, tous les sélecteurs de `typo.css` sont préfixés par `:root` pour gagner en spécificité : à conserver pour toute nouvelle règle. GitHub brut (`raw.githubusercontent.com`) ne convient pas : le fichier y est servi en texte brut et le navigateur le refuse comme feuille de style.

## Publier une nouvelle version

1. Modifier `typo.css`, commit, push.
2. Créer une étiquette : `git tag v1.2.0 && git push --tags`.
3. Changer `@v1.1.0` en `@v1.2.0` dans le lien du forum.

jsDelivr garde les branches en cache jusqu'à 12 h. Les étiquettes évitent l'attente.
