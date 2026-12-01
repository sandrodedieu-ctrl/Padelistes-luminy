# REVIEW — « Il nous manque 2 joueurs » (v2, 53 s)

- Ajouts demandés par Sandro : la carte membre qui donne accès au groupe WhatsApp, la réservation (créneaux sur l'appli Tennis Padel Luminy, puis formulaire Tally) et une voix plus française.
- Voix : Gemini 3.1 Flash TTS via FLORA, en fr-FR natif, voix « Puck ». Une seule prise de 42 s, découpée en 11 morceaux aux silences.
- Éléments réels : icône de l'app téléchargée depuis l'App Store (« Tennis Padel Luminy » de Gestion-Sports) ; formulaire Tally reconstruit depuis ses vrais blocs (titre, texte, champs, options, bouton « Envoyer ma demande », page « Demande envoyée ! ») et son thème (#1656B8, accent #D9F24A) ; carte membre et logo de l'asso.
- Inventé pour l'histoire : les prénoms et les messages WhatsApp ; « Alex Martin » dans le formulaire ; la liste des créneaux (illustration, pas une capture de l'app) ; l'écran « Réservé aux membres ».
- Créneau : jeudi 19 h, qui est un vrai créneau « heures pleines » en semaine dans le formulaire (17h30 / 19h / 20h30).
- Vérifié : `check` passe sans erreur ; snapshots des moments clés (0,5 · 2,8 · 6,8 · 9,6 · 12,5 · 16,5 · 18,5 · 21,4 · 21,9 · 22,9 · 25,6 · 28 · 31,5 · 34,4 · 36,2 · 37,9 · 39,8 · 41 · 43 · 45,5 · 47,7 · 49 · 51,5 s).
- Son mesuré, pas écouté : le volume global est normalisé à -15 LUFS après le rendu.
- Avertissements gardés : `dead_stretch` (faux positif : mouvements 3D pilotés par variables CSS) ; sol de 9200 px (environnement).
