# Portfolio · Boris LATH

Site personnel statique (HTML, CSS, JavaScript natifs, sans build), publié sur
https://betsaleel10-cmyk.github.io

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Tout le contenu du site (textes, projets, liens) |
| `en/index.html` | Version anglaise du site (mêmes sections, mêmes identifiants) |
| `styles.css` | Mise en forme. Les couleurs sont en haut du fichier (`:root` pour le clair, `prefers-color-scheme: dark` pour le sombre) |
| `main.js` | Menu mobile, filtres des projets, boutons « Copier », apparitions au défilement |
| `assets/projets/` | Visuels des projets (WebP, 1200 px de large max, < 200 Ko) |
| `assets/fonts/` | Polices hébergées localement (aucun appel à Google) |
| `assets/og-image.png` | Image affichée quand le lien est partagé (LinkedIn, WhatsApp…) |

## Modifier un texte

Ouvrez `index.html`, cherchez la phrase (Cmd+F), modifiez-la, enregistrez.
Le site existe en deux langues : pensez à faire la même modification en anglais dans `en/index.html`.
Le bouton FR | EN en haut de page passe d'une version à l'autre.
Chaque section est précédée d'un commentaire numéroté (`<!-- 4. Projets phares -->`, etc.).

Typographie française : entre un nombre et son unité, et avant `:` `?` `%`, le site utilise
une espace insécable pour éviter les retours à la ligne disgracieux. Si vous retapez une
phrase, vous pouvez écrire `&nbsp;` à la place de l'espace (ex. `10&nbsp;300`).

## Modifier ou ajouter un projet

1. **Visuel** : convertissez l'image en WebP (largeur max 1200 px), par exemple :
   `cwebp -q 80 -resize 1200 0 mon-image.png -o assets/projets/mon-projet.webp`
2. **Carte** : dans `index.html`, section `<!-- 5. Autres projets -->`, copiez un bloc
   `<article class="card" …>` complet et adaptez :
   - `data-tools="sql python"` : outils utilisés pour les filtres (`sql`, `powerbi`, `python`, `r`, `excel`) ;
   - `id="projet-…"` : identifiant unique (sert aux liens de la section Compétences) ;
   - l'image (`src`, `width`, `height`, `alt`), le titre, le problème, le résultat clé (`key-result`),
     « Ce que j'ai fait », la mention sur l'origine des données, les badges et les boutons.
3. Si le projet prouve une compétence, ajoutez une ligne dans la section `<!-- 7. Compétences -->`.
4. Mettez à jour le bandeau de chiffres (`<!-- 3. Bandeau de preuves -->`) si le nombre de projets ou de démos change.

## Activer le bouton « Télécharger mon CV »

1. Déposez votre CV dans `assets/cv-boris-lath.pdf`.
2. Dans `index.html`, section Contact, trouvez `<li hidden data-cv>` et supprimez le mot `hidden`.

## Prévisualiser en local

```bash
python3 -m http.server 8765
```

Puis ouvrez http://localhost:8765

## Publier une modification

```bash
git add -A && git commit -m "Mise à jour du portfolio" && git push
```

GitHub Pages met le site à jour en une à deux minutes.
