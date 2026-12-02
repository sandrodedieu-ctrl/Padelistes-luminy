# Vidéo promo 3D isométrique — Les Padelistes de Luminy

Date : 2026-12-02 · Statut : en attente de validation

## Intention

Refaire la vidéo de l'asso en version plus riche et plus animée. L'ancienne vidéo
(« vidéo groupe WhatsApp », ~45 s) parlait surtout aux joueurs qui ont déjà un
niveau. La nouvelle doit **donner envie aux étudiants qui n'ont jamais joué de
découvrir le padel**, montrer **ce que le sport apporte** (facile, fun, on se fait
des potes) et présenter l'asso comme **ce qui rassemble les étudiants de Luminy
autour d'une même passion**.

## Objectifs

- ~50 s (cible 48–52 s), pas plus.
- Beaucoup plus de lieux et d'images que l'ancienne : ~13 décors différents,
  un changement de plan toutes les ~3 s, transitions animées.
- Style **3D isométrique** avec des **personnages réalistes** (proportions
  humaines, matières crédibles), pas cartoon.
- Garder la trame de l'ancienne vidéo (il manque 2 joueurs → groupe WhatsApp →
  la partie commence) mais la précéder d'une partie « découverte ».
- **Gratuit** : aucun achat en plus. Images et voix sur les crédits FLORA déjà
  disponibles (6,15 $), animation et rendu avec HyperFrames (open source, local).

## Non-objectifs

- Pas de clips vidéo générés par IA (option C écartée : trop cher).
- Pas de vraies photos des membres.
- Pas de tutoriel de réservation détaillé (trop long pour 50 s).

## Anti-objectifs (échec même si « ça marche »)

- Look enfantin ou dessin animé.
- Infos fausses (prix, avantages) : seule source = le site `index.html`.
- Textes illisibles sur un téléphone, ou vidéo qui traîne au-delà de 55 s.
- Images qui ne se ressemblent pas d'un plan à l'autre (styles mélangés).

## Approches envisagées

| | Approche | Pour | Contre |
|---|---|---|---|
| A | Tout dessiné en code (SVG/CSS 3D) dans HyperFrames | Gratuit, net, cohérent | Rendu simple, peu de lieux riches |
| **B ✅** | **Décors 3D iso générés par FLORA + animés dans HyperFrames** | Beaucoup de lieux, rendu pro, contrôle du rythme, ~1 $ de crédits | Les personnages ne bougent pas vraiment (mouvement = caméra + effets) |
| C | B + chaque image transformée en clip vidéo IA | Le plus vivant | 7–18 $, défauts fréquents, styles incohérents |

**Choisi par Sandro : B**, avec personnages réalistes et sans dépense supplémentaire.

## Infos à afficher (vérifiées sur le site)

- Partie à **7 €** en heures creuses (au lieu de 11 €).
- **Raquette + balles offertes** (« tu viens juste avec tes baskets »).
- **Événements et tournois** toute l'année.
- **Carte membre : 12 € l'année.**
- Groupe WhatsApp pour trouver des partenaires.
- Instagram : **@les.padelistes.de.luminy**.
- Phrase de fin du site : « On se voit sur le terrain ? »

## Charte (reprise du site)

- Couleurs : navy `#071C3D`, ink `#030A18`, blue `#0E3A7A`, court `#1656B8`,
  balle `#D9F24A`, white `#F4F7FB`, muted `#B4C2DA`.
- Polices : **Archivo** extra-large 800–900 (titres), **Instrument Serif**
  italique (accents), **Inter** (petits textes).

## Script voix off (~115 mots, à ajuster selon la durée réelle)

**1 · Découverte (0–16 s)**
« Le padel, t'as jamais essayé ? Quatre joueurs, une raquette, des vitres… et
des fous rires. Pas besoin d'être un pro : en dix minutes, tu marques tes
premiers points. Et la raquette, on te la prête. »

**2 · L'histoire (16–39 s)**
« Jeudi, dix-huit heures. Le terrain est réservé… mais il manque deux joueurs.
Les potes ? Pas dispo. Heureusement, il y a le groupe WhatsApp des Padelistes de
Luminy. Un message… et les réponses tombent. Quatre sur le terrain : la partie
commence. Et après le match, on refait le monde ensemble. »

**3 · Appel à l'action (39–50 s)**
« Partie à sept euros, matériel offert, tournois toute l'année. La carte
membre : douze euros. Les Padelistes de Luminy… on se voit sur le terrain ! »

## Découpage (~16 plans, format vertical)

| # | Temps | Plan | Source |
|---|---|---|---|
| 1 | 0–3 | Campus de Luminy vu du ciel, calanques derrière. Titre « Le padel, t'as jamais essayé ? » | FLORA |
| 2 | 3–6 | Terrain de padel vitré, 4 étudiants en plein échange | FLORA |
| 3 | 6–8 | Balle qui frappe la vitre, joueur qui rit | FLORA |
| 4 | 8–11 | Débutante qui marque son 1er point, high five | FLORA |
| 5 | 11–16 | Bord du terrain : on tend une raquette + balles à un nouveau. Badge « Matériel offert » | FLORA |
| 6 | 16–19 | Amphi / fin de cours, étudiant regarde son téléphone. Texte « Jeudi 18h » | FLORA |
| 7 | 19–22 | Écran partagé : deux potes « pas dispo » (voiture sur le parking / bibliothèque) | FLORA |
| 8 | 22–26 | Téléphone 3D, groupe WhatsApp, bulles qui arrivent (son « pop ») | HyperFrames |
| 9 | 26–29 | Deux étudiants répondent depuis la cafét' | FLORA |
| 10 | 29–32 | Arrivée au terrain au coucher du soleil, les 4 se saluent | FLORA |
| 11 | 32–36 | Match sous les projecteurs, smash | FLORA |
| 12 | 36–39 | Après le match : terrasse, rires, boissons | FLORA |
| 13 | 39–42 | Tournoi de l'asso : plusieurs terrains, public, banderole | FLORA |
| 14 | 42–45 | Cartes de prix animées : 7 € · matériel offert · tournois | HyperFrames |
| 15 | 45–48 | Carte membre 12 €/an (reprise du design du site) | HyperFrames |
| 16 | 48–50 | Logo « Les Padelistes de Luminy » + « On se voit sur le terrain ? » + @Instagram | HyperFrames |

## Production

**Images (FLORA)** — 12 décors, format vertical 9:16.
- Style commun dans chaque prompt : *rendu 3D isométrique façon diorama, vue en
  plongée à 45°, personnages réalistes aux proportions humaines, lumière douce
  du sud de la France, palette navy / bleu terrain / jaune balle, effet
  tilt-shift léger, sans texte dans l'image*.
- Le plan 2, une fois validé, sert d'image de référence (images-to-image) pour
  les suivants, afin de garder le même style.
- Modèle : Nano Banana 2.1 (~0,05 $ l'image). Budget : 12 images + ~10
  recommencées ≈ 1,10 $.

**Voix (FLORA)** — nouvelle voix off FR à partir du script ci-dessus. On
l'écoute et on ajuste le texte si elle dépasse 50 s.

**Son repris de l'ancien projet FLORA (déjà payé)** — musique indie-pop 112 BPM,
bruitages : échange de balles, whoosh, notif « pop », montée + impact.

**Animation (HyperFrames)** — composition HTML rendue en MP4.
- Chaque décor : zoom lent + léger déplacement (effet caméra) pour donner du
  relief.
- Transitions sur le tempo de la musique (whip pan avec whoosh, wipe en forme de
  balle, flash jaune balle).
- Textes en typographie animée (mots qui arrivent un par un) aux polices du site.
- Balle de padel animée qui traverse certains plans pour relier les scènes.
- Plans 8, 14, 15, 16 entièrement en motion design (pas d'image IA).

**Livrable** — MP4 1080×1920, 30 i/s, H.264 + AAC, 48–52 s. Envoyé à Sandro ;
le code source HyperFrames est rangé dans `video/` dans le repo (le MP4 n'est
pas commité).

## Mes choix (à corriger si besoin)

- **Format vertical 9:16** : pensé pour Instagram (Reels, stories) et WhatsApp.
- Voix : celle d'ElevenLabs v3 déjà utilisée dans l'ancien projet, si la voix
  rend bien en français ; sinon Gemini TTS « Puck ».
- Pas d'infos de réservation détaillées (l'app et l'adresse mail ne sont pas
  encore définitives sur le site).
- Pas de mention « 8 € pour les 20 premiers » (offre limitée qui va expirer).
- Personnages variés et anonymes ; pas les membres du bureau.

## Laissé au constructeur

- Les prompts exacts de chaque image et le choix entre les variantes.
- Le timing précis de chaque coupe, calé sur la voix et le tempo.
- Le choix et le dosage des effets de transition.
