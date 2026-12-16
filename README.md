# vanishing point : grille typographique

CSS externe du forum, chargé en plus de la feuille du thème. Il évite la limite de taille du CSS Forumactif et garde un historique des changements.

## La grille (9 styles)

| Style | Police | Taille | Casse | Usage |
|---|---|---|---|---|
| h1 | Instrument Serif | 56 px (fluide dès 36) | normale | Titre de page, forum, sujet, grands chiffres |
| h2 | Instrument Serif | 40 px | MAJUSCULES | Territoires, lieux, blocs d'accueil |
| h3 | Instrument Serif | 28 px | italique | Noms mis en avant, auteur du post |
| h4 | Instrument Serif | 20 px | italique | Marque, taglines |
| p1 | Geist | 16 px | normale | Intro de section |
| p2 | Geist | 14 px | normale | Texte courant, posts, menu |
| p3 | Geist | 12 px | normale | Champs de profil, notes |
| meta | Geist Mono | 12 px, +0,04 em | normale | Dates, compteurs, fil d'ariane |
| meta-caps | Geist Mono | 12 px, +0,12 em | MAJUSCULES | Étiquettes, kickers, onglets |

Hors grille : Remon Demon, uniquement pour le grand titre de l'accueil (`.ur-hero__title`).

## Règles

1. Aucun texte n'a de taille, de police ou d'interlettrage écrit en dur. Il suit un style de la grille.
2. Pas de nouvelle taille sans ajouter une ligne au tableau ci-dessus.
3. Minimum 12 px. Pas de texte courant en dessous.
4. Italique = voix du monde (h3, h4, `em`). Jamais un titre structurel.
5. Capitales par CSS uniquement, jamais saisies à la main.
6. Pas de gras sur les polices serif.
7. Interlettrage : 0, 0,04 em ou 0,12 em. Interligne : 1,05, 1,5 ou 1,6.

## Variables et classes

Les valeurs de la grille sont des variables CSS (`--vp-*`), définies une seule fois dans `typo.css` :

| Variable | Valeur | |
|---|---|---|
| `--vp-h1-size` | 56 px (fluide dès 36) | titre de page |
| `--vp-h2-size` | 40 px | lieux, territoires |
| `--vp-h3-size` | 28 px | noms mis en avant |
| `--vp-h4-size` | 20 px | marque, taglines |
| `--vp-p1-size` / `p2` / `p3` | 16 / 14 / 12 px | texte |
| `--vp-meta-size` | 12 px | métadonnées |
| `--vp-track-meta` / `--vp-track-caps` | 0,04 / 0,12 em | interlettrage |
| `--vp-lh-title` / `h3` / `h4` / `meta` / `body` | 1,05 / 1,1 / 1,3 / 1,5 / 1,6 | interlignes |

Pour changer une taille, modifier la variable et nulle part ailleurs.

Des classes utilitaires appliquent un style entier : `.vp-h1`, `.vp-h2`, `.vp-h3`, `.vp-h4`, `.vp-p1`, `.vp-p2`, `.vp-p3`, `.vp-meta`, `.vp-meta-caps`, avec `.vp-strong` et `.vp-em` comme variantes. Elles ne règlent que la typographie, la couleur reste celle du contexte.

```html
<span class="vp-h2">La lisière</span>
<span class="vp-meta-caps">Dernier sujet</span>
```

## Pour les membres

Les balises `<h1>` à `<h4>` écrites dans un message prennent automatiquement le style h1 à h4 de la grille.

Les membres n'écrivent pas de CSS : le HTML et les classes sont filtrés dans les messages. Ils accèdent à la grille par des BBCodes personnalisés créés par le staff (Administration > Modules > BBCodes), qui produisent un `<span class="vp-…">`.

## Brancher sur le forum

En première ligne du CSS principal (Affichage > Images et Couleurs > CSS principal) :

```css
@import url("https://cdn.jsdelivr.net/gh/skatevibe/vanishing-point@v1.14.0/typo.css");
@import url("https://cdn.jsdelivr.net/gh/skatevibe/vanishing-point@v1.14.0/fiche.css");
@import url("https://cdn.jsdelivr.net/gh/skatevibe/vanishing-point@v1.14.0/ajustements.css");
@import url("https://cdn.jsdelivr.net/gh/skatevibe/vanishing-point@v1.27.0/aesthetic.css");
```

`@import` doit rester avant toute autre règle. Comme il passe avant les règles du thème, tous les sélecteurs de `typo.css` sont préfixés par `:root` pour gagner en spécificité : à conserver pour toute nouvelle règle. GitHub brut (`raw.githubusercontent.com`) ne convient pas : le fichier y est servi en texte brut et le navigateur le refuse comme feuille de style.

## Header et panneau de ville (accueil.css)

`accueil.css` contient le CSS du header de l'accueil (`.vph*`) et du panneau de ville (`.vpn*`), qui ne tenait plus dans le modèle overall_header. Il est chargé par un `<link>` placé dans ce modèle, à l'endroit où se trouvait le bloc `<style>` :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/skatevibe/vanishing-point@v1.4.0/accueil.css">
```

Les textes du panneau (actualités, restrictions, quartiers, événements, disparitions, rumeurs, image) restent dans le script du modèle, section « MODIFIER ICI ».

## Fiche de personnage (fiche.css)

`fiche.css` met en forme la fiche postée dans un sujet (préfixe `.vpf-*`). Il se charge après `typo.css` (voir l'import ci-dessus) et suit la largeur du message, pas celle de l'écran. La couleur suit le groupe de l'auteur (voir « Couleurs de groupe »).

`modele-fiche.html` est le HTML à coller dans le message, avec de courts commentaires au fil du code. Il ne doit contenir aucune ligne indentée : le forum transforme les espaces de début de ligne en espaces insécables, qui décalent la mise en page. Il demande le réglage « HTML non protégé » du forum.

## Couleurs de groupe (ajustements.css)

Les couleurs de groupe se règlent à un seul endroit : les variables `--grp-2` à `--grp-5` (triplets R, V, B) du CSS principal du forum, dans le bloc de variables en tête. `ajustements.css` les distribue aux pseudos, au profil de l'auteur dans chaque message, à la page de profil et à la fiche (variable `--grp`, lue par `fiche.css`). Le groupe 1 (administrateurs) n'a pas de couleur.

Pour un nouveau groupe N : ajouter `--grp-N` dans le CSS du forum, puis recopier dans `ajustements.css` les règles d'un groupe existant en changeant le numéro.

`ajustements.css` contient aussi trois réglages de mise en page : fond du modal « Associer un personnage », titre et statistiques du profil, bloc « Côté joueuse ».

## Codes aesthetic (aesthetic.css)

`aesthetic.css` donne aux membres des balises courtes pour mettre en forme leurs messages, sans `class` : `<vx>texte</vx>`. Chaque balise a un dessin à elle (24 codes : polices, décors, couleurs, blocs ; le spoiler reste celui du forum) et suit la grille de typo.css et les variables du forum. Les couleurs de groupe lisent `--grp-2` à `--grp-5`. Les balises sont listées dans le sujet « Aesthetic » du forum. Elles demandent le réglage « HTML non protégé ».

## Publier une nouvelle version

1. Modifier le CSS, commit, push.
2. Créer une étiquette : `git tag v1.27.0 && git push --tags`.
3. Changer le numéro de version dans les liens du forum.

jsDelivr garde les branches en cache jusqu'à 12 h. Les étiquettes évitent l'attente.
