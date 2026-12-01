# SPEC — Le terrain

GOAL:    l'étudiant de Luminy comprend en 30 s comment rejoindre l'asso (carte 12 €), trouver des partenaires (WhatsApp) et réserver un terrain, et retient @les.padelistes.de.luminy.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    30 s x 30 = 900 frames. Silencieux pour l'instant (pas de source musicale).
LOOK:    sol de salle #0B3170 avec un quadrillage blanc à 4 %, terrain #1B62CF avec des lignes blanches de 6 px, bordure de dégagement #134A9E.
         Encre #F4F7FB ; accent citron #D9F24A uniquement sur les prix, la balle, le bouton WhatsApp et la carte de fin.
         Titres en Archivo Black capitales, 96–132 px, interlignage 0,95, approche -1 %. Corps en Inter 700, 30–40 px.
         Matière : maquette 3D isométrique, perspective 5000 px, rotateX 56°, rotateZ -34 à -52°.
         Ombres de contact : radial noir 45 % sous chaque objet redressé.
OBJECTS: le terrain (lignes de service à 6,95 m, filet en maille avec bande blanche, vitres du fond),
         la carte membre (design du site, recto/verso), le téléphone (conversation de groupe WhatsApp),
         le panneau de réservation (les 3 étapes du site), la balle (logo du site).
MOTION:  vols caméra de 0,9 s en power2.inOut avec un flou de 4 px au milieu ; objets redressés en power2.inOut sur 0,8 s ;
         titres mot par mot (flou 6 → 0, 0,13 s, 0,067 s d'écart) ; sorties de 0,18 s ; rebonds de balle en power2.out / power2.in.
SHOTS:   0–3,0     plan large iso, la balle tombe et rebondit ; « VIENS ESSAYER LE PADEL »
         3,0–3,9   vol vers la carte, qui se redresse
         3,9–8,9   carte membre : 12 € l'année, 8 € pour les 20 premiers ; retournement à 5,4 → avantages
         8,9–9,8   la balle passe le filet, vol vers le téléphone
         9,8–15,6  WhatsApp : 4 messages arrivent, bouton « Rejoindre le groupe WhatsApp »
         15,6–16,5 vol vers le panneau
         16,5–22,0 réservation : 3 étapes
         22,0–23,0 recul, les trois objets debout sur le terrain
         23,0–25,6 « ON SE VOIT SUR LE TERRAIN ? »
         25,0–26,15 la balle monte, plongée dedans, le citron envahit l'image
         26,15–30  carte de fin citron : la balle-logo rebondit, mot-symbole, @les.padelistes.de.luminy + adhésion 12 €
BANNED:  vide sombre avec des petits objets flottants, lueurs ou particules, trois cartes en ligne, logo dans un coin,
         titres qui dérivent après leur arrivée, entrées qui glissent toutes vers le haut.
QA:      1,0 · 2,5 · 4,6 · 7,5 · 12,0 · 15,0 · 18,5 · 21,0 · 23,8 · 25,9 · 27,5 · 29,5
