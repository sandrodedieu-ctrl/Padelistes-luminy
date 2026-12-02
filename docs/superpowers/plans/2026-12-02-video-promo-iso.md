# Vidéo promo 3D iso — Plan de production

> Exécuté en natif dans la session (Sandro a demandé de lancer la production directement).

**Objectif :** vidéo verticale 1080×1920, ~50 s, qui donne envie aux étudiants de découvrir le padel et de rejoindre Les Padelistes de Luminy.

**Architecture :** décors 3D isométriques générés par FLORA → scènes HyperFrames (une par fichier dans `video/compositions/`) animées avec GSAP → rendu MP4 local.

**Outils :** FLORA (Nano Banana 2.1, ElevenLabs v3), HyperFrames 0.10.8, GSAP 3.14.2 (copié en local dans `video/assets/vendor/`).

**Spec :** `docs/superpowers/specs/2026-12-02-video-promo-iso-design.md`

## Contraintes globales

- Durée 50,0 s (root `data-duration="50"`), 30 i/s.
- Infos uniquement issues du site : 7 € heures creuses, matériel offert, tournois, carte 12 €/an, @les.padelistes.de.luminy.
- Couleurs : `#071C3D` `#0E3A7A` `#1656B8` `#D9F24A` `#F4F7FB` `#B4C2DA`. Polices : Archivo (125 %), Instrument Serif italique, Inter.
- Zéro dépense hors crédits FLORA déjà disponibles.

## Points de vigilance

1. Texte lisible sur téléphone : rien sous 28 px, tout dans la zone sûre Reels/TikTok (`hyperframes check`).
2. Voix et plans synchronisés : coupes calées sur les silences de la voix (ffmpeg `silencedetect`).
3. Aucune ressource réseau au rendu (GSAP et polices en local).

## Tâches

- [x] **1. Voix off** — 2 prises ElevenLabs v3 (voix « Liam ») : `voix-1.mp3` 20,35 s, `voix-2.mp3` 25,23 s.
- [x] **2. Décors** — 14 images 9:16 2K, l'image `02-terrain.png` sert de référence de style.
- [x] **3. Son** — musique et bruitages repris du projet FLORA « vidéo groupe WhatsApp ».
- [x] **4. Scènes** — `s01`…`s16` + `balle.html` (balle qui relie les transitions). Scènes image générées par `scenes.py`/`gen.py` (scratch), scènes spéciales écrites à la main : `s09` (écran partagé), `s10` (téléphone), `s15` (carte membre), `s16` (fin).
- [x] **5. Vérification** — `npx hyperframes check` : OK (lint, runtime, layout, motion, audio).
- [x] **6. Rendu** — `npx hyperframes render -o renders/padelistes-luminy-promo.mp4` (50,0 s, 1080×1920, 30 i/s, -17,9 LUFS), plus une version allégée `-web.mp4` (21 Mo) pour Insta/WhatsApp.
