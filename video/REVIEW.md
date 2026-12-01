# REVIEW : Le terrain (30 s, 1920×1080, 30 fps)

## Choix créatifs
- Storyline A « Le terrain » : un seul monde 3D isométrique, un terrain de padel. La caméra plonge vers la carte membre, puis le groupe WhatsApp, puis la réservation. La balle (le logo du site) guide le regard. On finit en plongeant dans la balle, qui devient le fond citron de la carte de fin.
- Storylines non construites : B « Jeudi 18 h » (une journée d'étudiant, chaîne objet à objet) et C (typo géante sur le rythme). Voir `STORYLINES.md`.
- Tout le texte vient du site : 12 € l'année, 8 € pour les 20 premiers, les avantages, les 3 étapes de réservation, 7 € en heures creuses et @les.padelistes.de.luminy.
- Les messages WhatsApp sont des exemples : prénoms et textes inventés pour l'illustration.

## Vérifié
- `check` : 0 erreur. Lint, runtime, layout, motion et contraste sont OK.
- Images contrôlées par snapshot à 0 · 1 · 2,5 · 3,5 · 4,8 · 6,5 · 7 · 9,3 · 11 · 13,5 · 16 · 18,5 · 20,5 · 22,5 · 23,6 · 25 · 25,5 · 25,8 · 25,95 · 26,5 · 27,3 · 29,75 s.
- La plongée finale est vérifiée image par image : la balle est centrée sous l'iris citron et le raccord vers la carte de fin est propre.

## Avertissements gardés
- `film_silent` : pas de musique, faute de source (compte HeyGen non connecté).
- `dead_stretch` (5,4–8,6 s) : faux positif. Pendant ce temps, la caméra tourne autour de la carte et la carte se retourne, mais ces mouvements passent par des variables CSS en 3D que l'outil ne détecte pas.
- `timeline_track_too_dense` : 5 groupes de titres dans la scène « world ». C'est voulu, pour garder un plan-séquence continu.

## Plan le plus faible
- Le plan large final (23–25 s) : les objets restent petits. Avec plus de temps, j'aurais fait un léger travelling latéral pour présenter les trois objets un par un.
