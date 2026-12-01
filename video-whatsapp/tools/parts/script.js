  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      const started = {};
      function keys(sel, group, list) {
        for (let i = 1; i < list.length; i++) {
          const [t0, v0] = list[i - 1];
          const [t1, v1, ease] = list[i];
          if (Object.keys(v1).every((k) => v0[k] === v1[k])) continue;
          const ir = !started[group];
          started[group] = true;
          tl.fromTo(sel, { ...v0 }, { ...v1, duration: t1 - t0, ease: ease || "none", immediateRender: ir }, t0);
        }
      }
      const once = (sel, from, to, t) => tl.fromTo(sel, from, { ...to }, t);
      const later = (sel, from, to, t) => tl.fromTo(sel, from, { ...to, immediateRender: false }, t);
      const so = (o) => ({ svgOrigin: o });

      // Voice anchors (film seconds), from the French voice-over cut into 11 clips in index.html:
      // 1.07 Jeudi · 1.87 dix-neuf heures · 3.22 On est chauds · 5.40 sauf qu'il nous manque deux joueurs ·
      // 8.63 de notre niveau · 11.02 On écrit aux potes · 12.38 / 13.69 Pas dispo · 15.52 Heureusement ·
      // 19.23 Pour y entrer · 21.22 ta carte membre · 22.48 Douze euros · 24.12 Un message · 25.12 les réponses tombent ·
      // 26.72 Deux joueurs · 27.65 même niveau · 28.53 même envie · 30.22 Reste le terrain · 31.34 l'appli Tennis Padel Luminy ·
      // 33.53 créneaux libres · 35.55 le formulaire de l'asso · 39.58 Quatre joueurs · 40.61 un terrain ·
      // 41.47 la partie peut commencer · 45.0 Prends ta carte · 45.84 rejoins le groupe · 48.13 Les Padelistes de Luminy

      // ================= CAMERA =================
      const C = (s, rz, cx, cy, cz, ox, oy) => ({ "--s": s, "--rx": 56, "--rz": rz, "--cx": cx, "--cy": cy, "--cz": cz, "--ox": ox, "--oy": oy });
      const PH = (s, rz) => C(s, rz, -650, 1050, 360, 330, 0);
      keys("#f-rig", "cam", [
        [0, C(0.24, -16, 0, 0, 0, 0, 30)],
        [4.7, C(0.5, -36, -120, 0, 0, 120, 60), "power2.inOut"],
        [5.5, C(1.3, -40, 650, 0, 130, 330, 60), "power2.inOut"],
        [8.55, C(1.3, -46, 650, 0, 130, 330, 60), "sine.inOut"],
        [9.3, C(0.82, -40, 0, 0, 120, 160, 80), "power2.inOut"],
        [10.15, C(0.82, -42, 0, 0, 120, 160, 80), "sine.inOut"],
        [11.0, PH(1.02, -40), "power2.inOut"],
        [15.42, PH(1.02, -42), "sine.inOut"],
        [15.75, PH(1.14, -42), "expo.out"],
        [26.3, PH(1.14, -46), "sine.inOut"],
        [27.1, C(0.8, -32, 150, -1480, 110, 0, 40), "power2.inOut"],
        [29.7, C(0.8, -35, 150, -1480, 110, 0, 40), "sine.inOut"],
        [30.5, C(1.0, -38, 1650, -500, 300, 0, 10), "power2.inOut"],
        [34.75, C(1.0, -41, 1650, -500, 300, 0, 10), "sine.inOut"],
        [35.35, C(1.0, -42, 1850, 520, 440, 260, 0), "power2.inOut"],
        [38.6, C(1.0, -44, 1850, 520, 440, 260, 0), "sine.inOut"],
        [39.5, C(0.6, -34, 0, 0, 0, 0, 100), "power2.inOut"],
        [46.9, C(0.7, -54, 0, 0, 0, 0, 100), "sine.inOut"],
        [47.6, C(1.0, -57, 200, -100, 932, 0, 0), "power2.inOut"],
      ]);
      const B = (v) => ({ "--blur": v });
      const bk = [[0, B(0)]];
      [[4.7, 5.5], [10.15, 11.0], [26.3, 27.1], [29.7, 30.5], [34.75, 35.35], [38.6, 39.5]].forEach(([a, b]) => bk.push([a, B(0)], [(a + b) / 2, B(3.5), "power2.in"], [b, B(0), "power2.out"]));
      bk.push([47.35, B(0)], [47.95, B(3), "power2.in"]);
      keys("#f-cam", "blur", bk);
      keys("#f-cam", "zoom", [[0, { "--z": 1 }], [47.5, { "--z": 1 }], [47.95, { "--z": 40 }, "power3.in"]]);
      once("#f-iris", { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, 47.62);
      once("#f-seam", { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, 47.62);

      // ================= THE WORLD BUILDS =================
      document.querySelectorAll("#f-rig .grow[data-d]").forEach((el) => {
        const d = +el.dataset.d;
        const t = 1.3 - (d - 1700) / 1200;
        if (t < 0.05) return; // the outer forest is already there at frame 0
        const sh = el.parentElement.previousElementSibling;
        if (sh && sh.classList.contains("sh")) once(sh, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, t);
        once(el, { scaleY: 0.05, scaleX: 0.6 }, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "back.out(1.7)" }, t);
      });
      once("#f-court", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "expo.out" }, 0.3);
      once("#f-runoff", { scale: 0.2, opacity: 0, z: -1 }, { scale: 1, opacity: 1, z: -1, duration: 0.7, ease: "expo.out" }, 0.38);
      once("#f-lna", { scaleY: 0, z: 2 }, { scaleY: 1, z: 2, duration: 0.45, ease: "power3.out" }, 1.0);
      once("#f-lnb", { scaleY: 0, z: 2 }, { scaleY: 1, z: 2, duration: 0.45, ease: "power3.out" }, 1.1);
      once("#f-lnm", { scaleX: 0, z: 2 }, { scaleX: 1, z: 2, duration: 0.5, ease: "power3.out" }, 1.25);
      once("#f-netin", { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "back.out(2)" }, 1.6);
      once(".wall-in", { scaleY: 0 }, { scaleY: 1, duration: 0.55, ease: "power3.out", stagger: 0.08 }, 1.8);
      once(".pole-in", { scaleY: 0 }, { scaleY: 1, duration: 0.55, ease: "back.out(1.4)", stagger: 0.07 }, 2.1);
      once(".lamp-on", { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);

      // ================= YOU AND YOUR MATE =================
      [["#f-p1", 2.45], ["#f-p2", 2.7]].forEach(([p, t]) => {
        once(p + "-in", { y: -900, scaleY: 1.15, opacity: 0 }, { y: 0, scaleY: 1.15, opacity: 1, duration: 0.42, ease: "power2.in" }, t);
        later(p + "-in", { scaleY: 1.15 }, { scaleY: 0.82, duration: 0.07, ease: "power2.out" }, t + 0.42);
        later(p + "-in", { scaleY: 0.82 }, { scaleY: 1, duration: 0.35, ease: "elastic.out(1, 0.45)" }, t + 0.49);
        once(p + "-sh", { opacity: 0 }, { opacity: 1, duration: 0.42, ease: "power2.in" }, t);
      });
      // "On est chauds": a jump, rackets up
      [["#f-p1", 3.25], ["#f-p2", 3.35]].forEach(([p, t]) => {
        later(p + "-in", { y: 0, scaleY: 1 }, { y: 0, scaleY: 0.86, duration: 0.1, ease: "power2.out" }, t);
        later(p + "-in", { y: 0, scaleY: 0.86 }, { y: -90, scaleY: 1.08, duration: 0.22, ease: "power2.out" }, t + 0.1);
        later(p + "-in", { y: -90, scaleY: 1.08 }, { y: 0, scaleY: 1, duration: 0.22, ease: "power2.in" }, t + 0.32);
      });
      once("#p1-armR", { rotation: 0, ...so("89 116") }, { rotation: -130, duration: 0.22, ease: "power3.out", ...so("89 116") }, 3.3);
      later("#p1-armR", { rotation: -130 }, { rotation: 0, duration: 0.4, ease: "power2.inOut", ...so("89 116") }, 3.8);
      once("#p2-armR", { rotation: 0, ...so("89 116") }, { rotation: -110, duration: 0.22, ease: "power3.out", ...so("89 116") }, 3.4);
      later("#p2-armR", { rotation: -110 }, { rotation: 0, duration: 0.4, ease: "power2.inOut", ...so("89 116") }, 3.9);

      // ghosts: the two missing players ("deux joueurs"), level meters ("de notre niveau")
      once("#f-g3-in", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 6.3);
      once("#f-g4-in", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 6.6);
      later(["#f-g3-in", "#f-g4-in"], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "power2.in" }, 39.75);
      once(["#p1-meter", "#p2-meter", "#g3-meter", "#g4-meter"], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out", stagger: 0.12 }, 8.6);
      once(["#p3-meter", "#p4-meter"], { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);

      // phone out, two refusals, relief
      later("#p1-armR", { rotation: 0 }, { rotation: -60, duration: 0.3, ease: "power2.out", ...so("89 116") }, 11.0);
      later("#f-p1-in", { scaleY: 1 }, { scaleY: 0.92, duration: 0.25, ease: "power2.out" }, 12.4);
      later("#f-p1-in", { scaleY: 0.92 }, { scaleY: 0.86, duration: 0.25, ease: "power2.out" }, 13.7);
      once("#p1-mouth", { attr: { d: "M53 92 Q61 99 69 92" } }, { attr: { d: "M53 96 Q61 89 69 96" }, duration: 0.15 }, 12.4);
      later("#f-p1-in", { scaleY: 0.86 }, { scaleY: 1, duration: 0.45, ease: "elastic.out(1, 0.5)" }, 15.52);
      later("#p1-mouth", { attr: { d: "M53 96 Q61 89 69 96" } }, { attr: { d: "M52 91 Q61 102 70 91" }, duration: 0.15 }, 15.52);
      later("#p1-armR", { rotation: -60 }, { rotation: 0, duration: 0.4, ease: "power2.inOut", ...so("89 116") }, 26.4);

      // ================= THE PHONE =================
      keys("#f-rig", "phone", [[0, { "--pz": -420 }], [10.4, { "--pz": -420 }], [11.0, { "--pz": 360 }, "back.out(1.3)"], [26.3, { "--pz": 360 }], [26.9, { "--pz": -420 }, "power2.in"]]);
      once(["#f-r1b", "#f-r2b"], { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);
      once(["#f-r1n", "#f-r2n"], { scale: 0 }, { scale: 0, duration: 0.01 }, 0);
      [["1", 12.38], ["2", 13.69]].forEach(([n, t]) => {
        later("#f-r" + n + "a", { opacity: 1 }, { opacity: 0, duration: 0.1 }, t);
        later("#f-r" + n + "b", { opacity: 0 }, { opacity: 1, duration: 0.12 }, t);
        later("#f-r" + n + "n", { scale: 0 }, { scale: 1, duration: 0.2, ease: "back.out(2.5)" }, t);
        once("#f-r" + n, { backgroundColor: "rgba(255,90,90,0)" }, { backgroundColor: "rgba(255,90,90,0.14)", duration: 0.12 }, t);
      });
      // "Heureusement": the group lights up… but it is for members only
      once("#f-grow-row", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out" }, 15.52);
      once("#f-lock", { yPercent: 105 }, { yPercent: 0, duration: 0.35, ease: "power3.out" }, 17.6);
      // "ta carte membre": the member card rises, taps the phone, the lock opens
      keys("#f-rig", "card", [[0, { "--kz": -320 }], [21.0, { "--kz": -320 }], [21.45, { "--kz": 200 }, "back.out(1.4)"], [23.7, { "--kz": 200 }], [24.15, { "--kz": -320 }, "power2.in"]]);
      once("#f-card-shine", { xPercent: -120 }, { xPercent: 120, duration: 0.6, ease: "power2.inOut" }, 21.35);
      once("#f-card-in", { x: 0, rotation: 0 }, { x: 175, rotation: 4, duration: 0.25, ease: "power3.in" }, 21.77);
      later("#f-card-in", { x: 175, rotation: 4 }, { x: 0, rotation: 0, duration: 0.35, ease: "power2.out" }, 22.05);
      once("#f-shackle", { rotation: 0, ...so("62 46") }, { rotation: -32, y: -12, duration: 0.22, ease: "back.out(2)", ...so("62 46") }, 22.02);
      later("#f-lock", { yPercent: 0 }, { yPercent: 105, duration: 0.3, ease: "power2.in" }, 22.2);
      once("#f-chat", { clipPath: "inset(58% 0% 26% 0% round 0px)", opacity: 0 }, { clipPath: "inset(58% 0% 26% 0% round 0px)", opacity: 0, duration: 0.01 }, 0);
      later("#f-chat", { clipPath: "inset(58% 0% 26% 0% round 0px)", opacity: 1 }, { clipPath: "inset(0% 0% 0% 0% round 48px)", opacity: 1, duration: 0.45, ease: "power3.inOut" }, 22.4);
      // the message, typed and sent; the answers come in
      once("#f-typed", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "steps(12)" }, 23.55);
      once("#f-ph", { opacity: 1 }, { opacity: 0, duration: 0.05 }, 23.55);
      later("#f-typed", { opacity: 1 }, { opacity: 0, duration: 0.06 }, 24.1);
      later("#f-ph", { opacity: 0 }, { opacity: 1, duration: 0.06 }, 24.16);
      once("#f-m1", { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power3.out" }, 24.12);
      once("#f-m2", { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power3.out" }, 25.3);
      once("#f-m3", { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power3.out" }, 25.95);

      // ================= LÉA AND HUGO =================
      const walk = (id, pts) => keys(id + "," + id + "-sh", id + "w", pts.map(([t, x, y, e]) => [t, { "--px": x, "--py": y }, e]));
      walk("#f-p3", [[0, 60, -1950], [26.6, 60, -1950], [27.5, 80, -1450, "power1.out"], [38.4, 80, -1450], [39.2, 140, -700, "none"], [40.0, 650, 300, "power1.out"]]);
      walk("#f-p4", [[0, 180, -2050], [26.75, 180, -2050], [27.65, 220, -1520, "power1.out"], [38.5, 220, -1520], [39.3, 200, -720, "none"], [40.1, 650, -300, "power1.out"]]);
      once(["#f-p3-in", "#f-p4-in", "#f-p3-sh", "#f-p4-sh"], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" }, 26.6);
      ["p3", "p4"].forEach((p, i) => {
        [[26.6 + i * 0.15, 4], [38.4 + i * 0.1, 8]].forEach(([t0, n]) => {
          tl.fromTo("#" + p + "-legL", { rotation: -22, ...so("52 194") }, { rotation: 22, duration: 0.2, ease: "sine.inOut", repeat: n * 2 - 1, yoyo: true, ...so("52 194") }, t0);
          tl.fromTo("#" + p + "-legR", { rotation: 22, ...so("69 194") }, { rotation: -22, duration: 0.2, ease: "sine.inOut", repeat: n * 2 - 1, yoyo: true, ...so("69 194") }, t0);
          tl.fromTo("#f-" + p + "-in", { y: 0 }, { y: -8, duration: 0.2, ease: "sine.inOut", repeat: n * 2 - 1, yoyo: true }, t0);
        });
      });
      // same level ("même niveau"), same drive ("même envie")
      once(["#p3-meter", "#p4-meter"], { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, 27.5);
      [".p3-dot", ".p4-dot"].forEach((d, i) => {
        document.querySelectorAll(d).forEach((el, k) => {
          if (k < 3) tl.fromTo(el, { attr: { fill: "rgba(217,242,74,0)" } }, { attr: { fill: "#D9F24A" }, duration: 0.12, ease: "none" }, 27.65 + i * 0.12 + k * 0.08);
        });
      });
      [["p3", 28.53], ["p4", 28.63]].forEach(([p, t]) => {
        once("#" + p + "-armR", { rotation: 0, ...so("89 116") }, { rotation: -140, duration: 0.22, ease: "power3.out", ...so("89 116") }, t);
        later("#" + p + "-armR", { rotation: -140 }, { rotation: 0, duration: 0.35, ease: "power2.inOut", ...so("89 116") }, t + 0.55);
      });

      // ================= THE COURT: APP, THEN THE FORM =================
      keys("#f-rig", "app", [[0, { "--az": -420 }], [29.9, { "--az": -420 }], [30.5, { "--az": 300 }, "back.out(1.2)"]]);
      once("#f-app-name", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" }, 31.34);
      once("#f-app-icon", { scale: 1 }, { scale: 0.9, duration: 0.1, ease: "power2.out" }, 32.9);
      later("#f-app-icon", { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, 33.0);
      once("#f-slots-h", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.18 }, 33.45);
      [["#f-s1", 33.6], ["#f-s2", 33.8], ["#f-s3", 34.0]].forEach(([s, t]) => once(s, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.22, ease: "power3.out" }, t));
      once("#f-s2", { boxShadow: "inset 0 0 0 2px rgba(244,247,251,0.14)", scale: 1 }, { boxShadow: "inset 0 0 0 4px #D9F24A", scale: 1.06, duration: 0.2, ease: "power3.out", immediateRender: false }, 34.35);
      keys("#f-rig", "form", [[0, { "--fz": -520 }], [34.7, { "--fz": -520 }], [35.3, { "--fz": 440 }, "back.out(1.2)"]]);
      [["#f-v1", 35.6], ["#f-v2", 35.85], ["#f-v3", 36.05], ["#f-v4", 36.3]].forEach(([s, t]) => once(s, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.2, ease: "steps(8)" }, t));
      once("#f-v5", { className: "" }, { className: "on", duration: 0.01 }, 36.5);
      once("#f-tly-in", { y: 0 }, { y: -560, duration: 0.35, ease: "power2.inOut" }, 36.65);
      once("#f-v6", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.15, ease: "power2.out" }, 37.05);
      once("#f-v7", { className: "" }, { className: "on", duration: 0.01 }, 37.25);
      once("#f-tbtn", { scale: 1 }, { scale: 0.94, duration: 0.08, ease: "power2.out" }, 37.5);
      later("#f-tbtn", { scale: 0.94 }, { scale: 1, duration: 0.15, ease: "power2.out" }, 37.58);
      once("#f-tly-done", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power2.out" }, 37.68);

      // ================= MATCH =================
      later(".lamp-on", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", stagger: 0.05 }, 40.58);
      once("#f-lit", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 40.6);
      // hits land one frame before the racket sounds (rally clips at 41.5 and 45.3)
      const H = [
        [42.12, -600, 300, 130, "p1"],
        [42.68, 600, 300, 100, "p3"],
        [43.26, -600, -300, 100, "p2"],
        [43.76, 600, -300, 100, "p4"],
        [44.3, -600, 300, 100, "p1"],
        [44.83, 600, 300, 100, "p3"],
        [45.32, -600, -300, 100, "p2"],
        [45.88, 600, -300, 100, "p4"],
        [46.46, -600, 300, 100, "p1"],
      ];
      const P = (x, y) => ({ "--bx": x, "--by": y });
      const Z = (z) => ({ "--bz": z });
      const xy = [[0, P(-600, 300)]];
      const zk = [[0, Z(120)], [3.25, Z(120)], [3.45, Z(0), "power2.in"], [3.65, Z(120), "power2.out"], [3.85, Z(0), "power2.in"], [4.05, Z(120), "power2.out"], [41.75, Z(120)], [41.95, Z(260), "power2.out"], [42.12, Z(130), "power2.in"]];
      for (let i = 0; i < H.length - 1; i++) {
        const [t0, x0, y0] = H[i];
        const [t1, x1, y1, z1] = H[i + 1];
        const tb = t0 + (t1 - t0) * 0.72;
        const xb = x0 + (x1 - x0) * 0.72, yb = y0 + (y1 - y0) * 0.72;
        xy.push([t0, P(x0, y0)], [tb, P(xb, yb), "none"], [t1, P(x1, y1), "none"]);
        zk.push([t0 + (tb - t0) * 0.45, Z(250), "power2.out"], [tb, Z(0), "power2.in"], [t1, Z(z1), "power2.out"]);
      }
      xy.push([47.6, P(200, -100), "power1.out"]);
      zk.push([47.6, Z(900), "power2.out"]);
      keys("#f-rig", "bxy", xy);
      keys("#f-rig", "bz", zk);
      H.forEach(([t, , , , p]) => {
        later("#" + p + "-armR", { rotation: 0 }, { rotation: -100, duration: 0.12, ease: "power3.out", ...so("89 116") }, t - 0.1);
        later("#" + p + "-armR", { rotation: -100 }, { rotation: 0, duration: 0.3, ease: "power2.inOut", ...so("89 116") }, t + 0.05);
      });

      // ================= TITLES =================
      const blurIn = (sel, t, d) => once(sel, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: d || 0.18, ease: "power2.out" }, t);
      const blurOut = (sel, t) => later(sel, { opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(8px)", duration: 0.18, ease: "power2.in" }, t);
      blurIn("#f-t-time-k", 1.05);
      blurIn("#f-t-time-s", 1.3);
      blurOut(["#f-t-time-k", "#f-t-time-s"], 4.45);
      once("#f-c1", { opacity: 0, scale: 0.7, transformOrigin: "0% 100%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "power4.out" }, 6.35);
      blurIn("#f-c1l", 6.55);
      blurOut(["#f-c1", "#f-c1l"], 9.95);
      once("#f-price", { opacity: 0, scale: 0.8, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.25, ease: "power4.out" }, 22.45);
      blurIn("#f-early", 22.8);
      blurOut(["#f-price", "#f-early"], 23.75);
      blurIn("#f-c2", 24.1, 0.15);
      once("#f-roll", { yPercent: 0 }, { yPercent: -33.333, duration: 0.18, ease: "power3.out" }, 25.3);
      later("#f-roll", { yPercent: -33.333 }, { yPercent: -66.666, duration: 0.18, ease: "power3.out" }, 25.95);
      blurOut("#f-c2", 26.2);
      blurIn("#f-bk-k", 37.75);
      once("#f-bk-t", { opacity: 0, scale: 0.85, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.25, ease: "power4.out" }, 37.85);
      blurOut(["#f-bk-k", "#f-bk-t"], 38.75);
      once("#f-c3", { opacity: 0, scale: 1.4, transformOrigin: "0% 0%" }, { opacity: 1, scale: 1, duration: 0.25, ease: "expo.out" }, 39.58);
      blurOut("#f-c3", 42.25);
      once("#f-btn", { opacity: 0, scale: 0.6, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" }, 45.0);
      blurOut("#f-btn", 46.7);

      window.__timelines["foret"] = tl;
    })();
  </script>
