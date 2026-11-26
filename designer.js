/* ==========================================================================
   Matica Plants — designer.js
   Step-by-step pot designer: plant → colour → photo → text → stickers → send.
   Elements on the pot can be moved, resized, rotated, layered and deleted.
   ========================================================================== */
(function () {
  "use strict";
  const { PLANTS, KITS, waLink, toast, mati, esc } = window.MATICA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const K = "#1B241E";

  /* ---------------- Settings ---------------- */
  const SIZE = 800; // canvas units
  // Where the paper bag starts in each photo (0–1), so the pot covers it
  const BAG_TOP = { pothos: .44, spider: .50, hoya: .43, snake: .56, xmascactus: .52, calathea: .57, haworthia: .44, palm: .60, zz: .58 };
  const POT_COLORS = [
    ["Terracotta", "#C2643F"], ["Cream", "#EFE3CF"], ["Sage", "#C5CDA3"], ["Blush", "#E8CCD0"],
    ["Forest", "#24392B"], ["Olive", "#6E7B34"], ["White", "#F7F5F0"], ["Mustard", "#D9A93F"]
  ];
  const TEXT_COLORS = [["Forest", "#24392B"], ["White", "#FFFFFF"], ["Rust", "#A5512E"], ["Olive", "#6E7B34"], ["Blush", "#E8CCD0"], ["Mustard", "#D9A93F"], ["Black", "#1C1917"]];
  const FONTS = {
    display: { css: "Fraunces", weight: 900, label: "Soft" },
    sans: { css: "Inter", weight: 800, label: "Clean" },
    hand: { css: "Caveat", weight: 700, label: "Hand" }
  };
  const STICKERS = {
    face: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="13" cy="16" r="3.5" fill="${K}"/><circle cx="27" cy="16" r="3.5" fill="${K}"/><path d="M13 25 Q20 31 27 25" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="8" cy="23" r="3" fill="#E8CCD0"/><circle cx="32" cy="23" r="3" fill="#E8CCD0"/></svg>`,
    wink: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M9 16 Q13 12 17 16" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="16" r="3.5" fill="${K}"/><path d="M13 24 Q20 33 27 24 Z" fill="${K}"/><circle cx="8" cy="23" r="3" fill="#E8CCD0"/><circle cx="32" cy="23" r="3" fill="#E8CCD0"/></svg>`,
    leaf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 30"><path fill="#6E7B34" d="M13 0 C17 5 20 10 19 15 C18 20 14 22 10 22 C5 22 1 19 1 14 C1 8 7 4 13 0 Z M12 21.5 C10 24 10 27 11 29 L8 30 C7 27 7 24 8 21 Z"/></svg>`,
    heart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#A5512E" d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>`,
    paw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${K}"><ellipse cx="6" cy="10" rx="2.2" ry="2.8"/><ellipse cx="10" cy="5.5" rx="2.2" ry="2.8"/><ellipse cx="14" cy="5.5" rx="2.2" ry="2.8"/><ellipse cx="18" cy="10" rx="2.2" ry="2.8"/><path d="M12 11c-3 0-5 3-4.5 5.5.5 2 2.5 1.8 4.5 1.8s4 .2 4.5-1.8C17 14 15 11 12 11z"/></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#D9A93F" stroke="${K}" stroke-width="1.5" stroke-linejoin="round" d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>`,
    flower: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="#E8CCD0" stroke="${K}" stroke-width="1.2"><circle cx="12" cy="6" r="4"/><circle cx="18" cy="11" r="4"/><circle cx="15.5" cy="18" r="4"/><circle cx="8.5" cy="18" r="4"/><circle cx="6" cy="11" r="4"/></g><circle cx="12" cy="13" r="3.2" fill="#D9A93F" stroke="${K}" stroke-width="1.2"/></svg>`,
    sun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke="#D9A93F" stroke-width="2" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g><circle cx="12" cy="12" r="5" fill="#D9A93F"/></svg>`,
    mati: null,   // filled from the Mati character
    matiLove: null,
    hola: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"><rect x="3" y="3" width="114" height="54" rx="27" fill="#6E7B34" stroke="#fff" stroke-width="5"/><text x="60" y="39" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="26" fill="#F6EFE4">¡hola!</text></svg>`,
    love: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"><rect x="3" y="3" width="114" height="54" rx="27" fill="#E8CCD0" stroke="#fff" stroke-width="5"/><text x="60" y="38" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="22" fill="#24392B">con amor</text></svg>`
  };
  const STICKER_SIZE = { leaf: [90, 135], hola: [180, 90], love: [180, 90], mati: [150, 153], matiLove: [150, 153] };

  /* ---------------- State ---------------- */
  const customKits = KITS.filter((k) => k.custom);
  const S = {
    step: 1, maxStep: 1,
    kit: customKits[0],
    pot: POT_COLORS[0][1], potName: POT_COLORS[0][0],
    objects: [], selected: null, nextId: 1,
    drag: null
  };

  const canvas = $("#potCanvas");
  const ctx = canvas.getContext("2d");
  const plantImgs = {};
  function plantImg(id) {
    if (!plantImgs[id]) {
      const im = new Image();
      im.onload = render;
      im.src = `images/${id}.jpg`;
      plantImgs[id] = im;
    }
    return plantImgs[id];
  }

  const stickerImgs = {};
  function loadSticker(key) {
    if (stickerImgs[key]) return stickerImgs[key];
    let svg = STICKERS[key];
    if (key === "mati" || key === "matiLove") {
      svg = mati(key === "mati" ? "wave" : "love");
      if (!/xmlns=/.test(svg)) svg = svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
    }
    const im = new Image();
    im.onload = render;
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    stickerImgs[key] = im;
    return im;
  }

  /* ---------------- Pot geometry ---------------- */
  function geom() {
    const t = Math.round((BAG_TOP[S.kit.plant] - 0.03) * SIZE);
    const rimH = 46, bottom = 740;
    return { rimTop: t, rimH, bodyTop: t + rimH, bottom, rimL: 190, rimR: 610, topL: 208, topR: 592, botL: 262, botR: 538 };
  }
  function bodyPath(g) {
    const p = new Path2D();
    const r = 26;
    p.moveTo(g.topL, g.bodyTop);
    p.lineTo(g.topR, g.bodyTop);
    p.lineTo(g.botR + 4, g.bottom - r);
    p.quadraticCurveTo(g.botR, g.bottom, g.botR - r, g.bottom);
    p.lineTo(g.botL + r, g.bottom);
    p.quadraticCurveTo(g.botL, g.bottom, g.botL - 4, g.bottom - r);
    p.closePath();
    return p;
  }
  function rimPath(g) {
    const p = new Path2D();
    if (p.roundRect) p.roundRect(g.rimL, g.rimTop, g.rimR - g.rimL, g.rimH, 12);
    else p.rect(g.rimL, g.rimTop, g.rimR - g.rimL, g.rimH);
    return p;
  }
  function designPath(g) {
    const p = new Path2D();
    p.addPath(rimPath(g));
    p.addPath(bodyPath(g));
    return p;
  }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return "#" + ((1 << 24) + (c(n >> 16) << 16) + (c((n >> 8) & 255) << 8) + c(n & 255)).toString(16).slice(1);
  }
  function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  }

  /* ---------------- Objects ---------------- */
  function fontOf(o) { const f = FONTS[o.font]; return `${f.weight} ${o.size}px "${f.css}", sans-serif`; }
  function measureText(o) {
    ctx.save(); ctx.font = fontOf(o);
    let w = 0;
    for (const ch of o.text) w += ctx.measureText(ch).width + o.spacing;
    w -= o.spacing;
    ctx.restore();
    o.w = Math.max(20, w); o.h = o.size * 1.15;
  }

  function addObject(o) {
    const g = geom();
    Object.assign(o, { id: S.nextId++, x: SIZE / 2, y: (g.bodyTop + g.bottom) / 2, rot: 0, scale: 1 });
    S.objects.push(o);
    S.selected = o;
    render(); syncControls();
    return o;
  }

  function drawObject(o) {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.rotate(o.rot);
    ctx.scale(o.scale, o.scale);
    if (o.type === "image") {
      const w = o.w, h = o.h;
      ctx.save();
      const clip = new Path2D();
      if (o.shape === "circle") clip.arc(0, 0, Math.min(w, h) / 2, 0, Math.PI * 2);
      else if (o.shape === "round" && clip.roundRect) clip.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * 0.18);
      else clip.rect(-w / 2, -h / 2, w, h);
      if (o.border) { ctx.lineWidth = 14 / o.scale; ctx.strokeStyle = "#fff"; ctx.stroke(clip); }
      ctx.clip(clip);
      // cover-crop the image into the box
      const iw = o.img.naturalWidth, ih = o.img.naturalHeight;
      const s = Math.max(w / iw, h / ih);
      const sw = w / s, sh = h / s;
      ctx.drawImage(o.img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, -w / 2, -h / 2, w, h);
      ctx.restore();
    } else if (o.type === "text") {
      ctx.font = fontOf(o);
      ctx.fillStyle = o.color;
      ctx.textBaseline = "middle";
      let x = -o.w / 2;
      for (const ch of o.text) { ctx.fillText(ch, x, 2); x += ctx.measureText(ch).width + o.spacing; }
    } else if (o.type === "sticker") {
      const im = loadSticker(o.key);
      if (im.complete && im.naturalWidth) ctx.drawImage(im, -o.w / 2, -o.h / 2, o.w, o.h);
    }
    ctx.restore();
  }

  // Corners of an object in canvas units
  function corner(o, cx, cy) {
    const x = cx * o.w / 2 * o.scale, y = cy * o.h / 2 * o.scale;
    return [o.x + x * Math.cos(o.rot) - y * Math.sin(o.rot), o.y + x * Math.sin(o.rot) + y * Math.cos(o.rot)];
  }
  function toLocal(o, px, py) {
    const dx = px - o.x, dy = py - o.y;
    const c = Math.cos(-o.rot), s = Math.sin(-o.rot);
    return [(dx * c - dy * s) / o.scale, (dx * s + dy * c) / o.scale];
  }

  function drawSelection(o) {
    const pts = [corner(o, -1, -1), corner(o, 1, -1), corner(o, 1, 1), corner(o, -1, 1)];
    ctx.save();
    ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.strokeStyle = "#24392B";
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
    ctx.setLineDash([]);
    // resize/rotate handle (bottom-right)
    const [hx, hy] = pts[2];
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#24392B"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(hx, hy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(hx, hy, 8, -Math.PI * 0.9, Math.PI * 0.4); ctx.stroke();
    // delete handle (top-right)
    const [dx, dy] = pts[1];
    ctx.fillStyle = "#B42318"; ctx.beginPath(); ctx.arc(dx, dy, 20, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.beginPath();
    ctx.moveTo(dx - 7, dy - 7); ctx.lineTo(dx + 7, dy + 7); ctx.moveTo(dx + 7, dy - 7); ctx.lineTo(dx - 7, dy + 7); ctx.stroke();
    ctx.restore();
  }

  /* ---------------- Render ---------------- */
  function render(forExport) {
    const g = geom();
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.fillStyle = "#F3EBDF"; ctx.fillRect(0, 0, SIZE, SIZE);
    const im = plantImg(S.kit.plant);
    if (im.complete && im.naturalWidth) ctx.drawImage(im, 0, 0, SIZE, SIZE);

    // ground shadow
    ctx.save(); ctx.fillStyle = "rgba(60,40,20,.16)";
    ctx.beginPath(); ctx.ellipse(SIZE / 2, g.bottom + 8, 170, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    const body = bodyPath(g), rim = rimPath(g), area = designPath(g);
    ctx.fillStyle = S.pot; ctx.fill(body);
    ctx.fillStyle = shade(S.pot, -14); ctx.fill(rim);

    ctx.save();
    ctx.clip(area);
    S.objects.forEach(drawObject);
    // light and shade so the pot reads as 3D
    const grad = ctx.createLinearGradient(g.rimL, 0, g.rimR, 0);
    grad.addColorStop(0, "rgba(0,0,0,.10)"); grad.addColorStop(0.22, "rgba(255,255,255,.10)");
    grad.addColorStop(0.55, "rgba(255,255,255,0)"); grad.addColorStop(1, "rgba(0,0,0,.16)");
    ctx.fillStyle = grad; ctx.fillRect(g.rimL, g.rimTop, g.rimR - g.rimL, g.bottom - g.rimTop);
    ctx.fillStyle = "rgba(0,0,0,.10)"; ctx.fillRect(g.rimL, g.bodyTop, g.rimR - g.rimL, 6);
    ctx.restore();
    ctx.strokeStyle = shade(S.pot, -40); ctx.lineWidth = 2; ctx.stroke(body); ctx.stroke(rim);

    if (!forExport) {
      if (S.step >= 3 && S.step <= 5 && !S.objects.length) {
        ctx.save(); ctx.setLineDash([8, 8]); ctx.lineWidth = 2;
        ctx.strokeStyle = luminance(S.pot) > 0.5 ? "rgba(36,57,43,.45)" : "rgba(255,255,255,.6)";
        ctx.stroke(body); ctx.restore();
      }
      if (S.selected) drawSelection(S.selected);
    }
  }

  /* ---------------- Pointer interaction ---------------- */
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * (SIZE / r.width), (e.clientY - r.top) * (SIZE / r.height)];
  }
  const near = (a, b, r) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= r;
  function hit(px, py) {
    for (let i = S.objects.length - 1; i >= 0; i--) {
      const o = S.objects[i];
      const [lx, ly] = toLocal(o, px, py);
      const pad = 12 / o.scale;
      if (Math.abs(lx) <= o.w / 2 + pad && Math.abs(ly) <= o.h / 2 + pad) return o;
    }
    return null;
  }
  canvas.addEventListener("pointerdown", (e) => {
    const p = pos(e);
    const sel = S.selected;
    if (sel && near(p, corner(sel, 1, -1), 30)) { removeSelected(); return; }
    if (sel && near(p, corner(sel, 1, 1), 32)) {
      S.drag = { mode: "transform", o: sel, d0: Math.hypot(p[0] - sel.x, p[1] - sel.y), a0: Math.atan2(p[1] - sel.y, p[0] - sel.x), s0: sel.scale, r0: sel.rot };
    } else {
      const o = hit(p[0], p[1]);
      S.selected = o;
      if (o) {
        S.drag = { mode: "move", o, dx: p[0] - o.x, dy: p[1] - o.y };
        if (o.type === "image" && S.step !== 3) goStep(3, true);
        if (o.type === "text" && S.step !== 4) goStep(4, true);
        if (o.type === "sticker" && S.step !== 5) goStep(5, true);
      }
      syncControls();
    }
    if (S.drag) canvas.setPointerCapture(e.pointerId);
    render();
  });
  canvas.addEventListener("pointermove", (e) => {
    const d = S.drag;
    if (!d) {
      const p = pos(e), sel = S.selected;
      canvas.style.cursor = sel && (near(p, corner(sel, 1, 1), 32) || near(p, corner(sel, 1, -1), 30)) ? "pointer" : hit(p[0], p[1]) ? "move" : "default";
      return;
    }
    const p = pos(e);
    if (d.mode === "move") { d.o.x = p[0] - d.dx; d.o.y = p[1] - d.dy; }
    else {
      const dist = Math.hypot(p[0] - d.o.x, p[1] - d.o.y);
      d.o.scale = Math.max(0.15, Math.min(3, d.s0 * dist / d.d0));
      d.o.rot = d.r0 + Math.atan2(p[1] - d.o.y, p[0] - d.o.x) - d.a0;
    }
    render(); syncSliders();
  });
  const endDrag = () => { S.drag = null; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  /* ---------------- Selected-element controls ---------------- */
  const oc = $("#objControls");
  const typeName = { image: "Photo", text: "Text", sticker: "Sticker" };
  function syncSliders() {
    const o = S.selected;
    if (!o) return;
    $("#ocSize").value = Math.round(o.scale * 100);
    let deg = Math.round(o.rot * 180 / Math.PI) % 360;
    if (deg > 180) deg -= 360; if (deg < -180) deg += 360;
    $("#ocRot").value = deg;
  }
  function syncControls() {
    const o = S.selected;
    const stepType = { 3: "image", 4: "text", 5: "sticker" }[S.step];
    const show = o && o.type === stepType;
    oc.hidden = !show;
    if (show) {
      const slot = $(`.wz-step[data-step="${S.step}"] .obj-slot`);
      if (slot && oc.parentElement !== slot) slot.appendChild(oc);
      $("#objTitle").textContent = `Selected ${typeName[o.type].toLowerCase()}`;
      syncSliders();
    }
    $("#photoControls").hidden = !(o && o.type === "image");
    $("#textControls").hidden = !(o && o.type === "text");
    if (o && o.type === "image") {
      $$("[data-shape]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shape === o.shape)));
      $("#photoBorder").checked = !!o.border;
    }
    if (o && o.type === "text") {
      $("#textInput").value = o.text;
      $$("[data-font]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.font === o.font)));
      $$("#textColors .swatch").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c === o.color)));
      $("#textSpacing").value = o.spacing;
      $("#addText").textContent = "Add";
    }
  }
  $("#ocSize").addEventListener("input", (e) => { if (S.selected) { S.selected.scale = e.target.value / 100; render(); } });
  $("#ocRot").addEventListener("input", (e) => { if (S.selected) { S.selected.rot = e.target.value * Math.PI / 180; render(); } });
  function removeSelected() {
    if (!S.selected) return;
    S.objects = S.objects.filter((x) => x !== S.selected);
    S.selected = null; syncControls(); render();
  }
  $$("[data-act]").forEach((b) => b.addEventListener("click", () => {
    const o = S.selected; if (!o) return;
    const i = S.objects.indexOf(o);
    const g = geom();
    switch (b.dataset.act) {
      case "center": o.x = SIZE / 2; o.y = (g.bodyTop + g.bottom) / 2; break;
      case "front": if (i < S.objects.length - 1) { S.objects.splice(i, 1); S.objects.splice(i + 1, 0, o); } break;
      case "back": if (i > 0) { S.objects.splice(i, 1); S.objects.splice(i - 1, 0, o); } break;
      case "dup": { const c = Object.assign({}, o, { id: S.nextId++, x: o.x + 30, y: o.y + 30 }); S.objects.push(c); S.selected = c; break; }
      case "del": removeSelected(); return;
    }
    render(); syncControls();
  }));
  document.addEventListener("keydown", (e) => {
    if (!S.selected || !$("#view-design-pot").classList.contains("active")) return;
    if (e.target.matches("input, textarea, select")) return;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); removeSelected(); }
  });

  /* ---------------- Step 1: plant ---------------- */
  const plantGrid = $("#plantGrid");
  plantGrid.innerHTML = customKits.map((k) => `
    <button class="plant-opt" role="radio" aria-checked="false" data-kit="${k.id}">
      <img src="images/${k.plant}.jpg" alt="" loading="lazy">
      <span>${esc(PLANTS[k.plant].name)} <small>$${k.price}</small></span>
    </button>`).join("");
  function setKit(id) {
    const k = KITS.find((x) => x.id === id && x.custom) || customKits[0];
    S.kit = k;
    $$(".plant-opt", plantGrid).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.kit === k.id)));
    const g = geom();
    S.objects.forEach((o) => { o.y = Math.max(g.bodyTop, Math.min(g.bottom, o.y)); });
    render();
  }
  plantGrid.addEventListener("click", (e) => { const b = e.target.closest(".plant-opt"); if (b) setKit(b.dataset.kit); });

  /* ---------------- Step 2: colour ---------------- */
  const potColors = $("#potColors");
  potColors.innerHTML = POT_COLORS.map(([n, c]) => `<button class="color-opt" role="radio" aria-checked="false" data-c="${c}" data-n="${n}"><i style="background:${c}"></i>${n}</button>`).join("");
  function setPot(c, n) {
    S.pot = c; S.potName = n;
    $$(".color-opt", potColors).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.c === c)));
    render();
  }
  potColors.addEventListener("click", (e) => { const b = e.target.closest(".color-opt"); if (b) setPot(b.dataset.c, b.dataset.n); });
  $("#potCustom").addEventListener("input", (e) => setPot(e.target.value.toUpperCase(), "Custom " + e.target.value.toUpperCase()));

  /* ---------------- Step 3: photo ---------------- */
  const input = $("#photoInput"), drop = $("#dropzone");
  function loadPhoto(file) {
    if (!file || !/^image\//.test(file.type)) { toast("Please choose an image file (JPG or PNG)"); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 240, r = img.naturalWidth / img.naturalHeight;
      const w = r >= 1 ? max : max * r, h = r >= 1 ? max / r : max;
      $("#lowResWarn").hidden = Math.min(img.naturalWidth, img.naturalHeight) >= 500;
      if (S.selected && S.selected.type === "image" && S.replacing) {
        Object.assign(S.selected, { img, w0: w, h0: h, w: S.selected.shape === "circle" ? Math.min(w, h) : w, h: S.selected.shape === "circle" ? Math.min(w, h) : h });
        S.replacing = false; render(); syncControls();
      } else {
        addObject({ type: "image", img, w, h, w0: w, h0: h, shape: "rect", border: false });
      }
    };
    img.onerror = () => toast("We couldn’t open that image. Try another one");
    img.src = url;
  }
  input.addEventListener("change", () => { loadPhoto(input.files[0]); input.value = ""; });
  ["dragenter", "dragover"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add("drag"); }));
  ["dragleave", "drop"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove("drag"); }));
  drop.addEventListener("drop", (e) => loadPhoto(e.dataTransfer.files[0]));
  $$("[data-shape]").forEach((b) => b.addEventListener("click", () => {
    const o = S.selected; if (!o || o.type !== "image") return;
    o.shape = b.dataset.shape;
    if (o.shape === "circle") { const s = Math.min(o.w0, o.h0); o.w = s; o.h = s; } else { o.w = o.w0; o.h = o.h0; }
    render(); syncControls();
  }));
  $("#photoBorder").addEventListener("change", (e) => { if (S.selected && S.selected.type === "image") { S.selected.border = e.target.checked; render(); } });

  /* ---------------- Step 4: text ---------------- */
  const textColors = $("#textColors");
  textColors.innerHTML = TEXT_COLORS.map(([n, c]) => `<button class="swatch" style="background:${c}" aria-label="${n}" aria-pressed="false" data-c="${c}"></button>`).join("");
  function autoTextColor() { return luminance(S.pot) > 0.55 ? "#24392B" : "#FFFFFF"; }
  $("#addText").addEventListener("click", () => {
    const t = $("#textInput").value.trim();
    if (!t) { toast("Type your text first"); $("#textInput").focus(); return; }
    const o = { type: "text", text: t, font: "display", color: autoTextColor(), size: 72, spacing: 0 };
    measureText(o);
    addObject(o);
    $("#textInput").value = "";
  });
  $("#textInput").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#addText").click(); } });
  $("#textInput").addEventListener("input", (e) => {
    const o = S.selected;
    if (o && o.type === "text" && e.target.value.trim()) { o.text = e.target.value; measureText(o); render(); }
  });
  $$("[data-font]").forEach((b) => b.addEventListener("click", () => {
    const o = S.selected; if (!o || o.type !== "text") return;
    o.font = b.dataset.font; measureText(o); render(); syncControls();
  }));
  textColors.addEventListener("click", (e) => {
    const b = e.target.closest(".swatch"); const o = S.selected;
    if (!b || !o || o.type !== "text") return;
    o.color = b.dataset.c; render(); syncControls();
  });
  $("#textSpacing").addEventListener("input", (e) => {
    const o = S.selected; if (!o || o.type !== "text") return;
    o.spacing = +e.target.value; measureText(o); render();
  });

  /* ---------------- Step 5: stickers ---------------- */
  const stickerKeys = ["mati", "matiLove", "face", "wink", "leaf", "heart", "paw", "flower", "star", "sun", "hola", "love"];
  const stickerGrid = $("#stickerGrid");
  stickerGrid.innerHTML = stickerKeys.map((k) => `<button class="sticker-opt" data-k="${k}" aria-label="Add ${k} sticker">${k === "mati" ? mati("wave") : k === "matiLove" ? mati("love") : STICKERS[k]}</button>`).join("");
  stickerKeys.forEach(loadSticker);
  stickerGrid.addEventListener("click", (e) => {
    const b = e.target.closest(".sticker-opt"); if (!b) return;
    const [w, h] = STICKER_SIZE[b.dataset.k] || [110, 110];
    addObject({ type: "sticker", key: b.dataset.k, w, h });
  });

  /* ---------------- Steps navigation ---------------- */
  const LABELS = { 1: "Plant", 2: "Colour", 3: "Photo", 4: "Text", 5: "Stickers", 6: "Send" };
  function goStep(n, keepSelection) {
    S.step = Math.max(1, Math.min(6, n));
    S.maxStep = Math.max(S.maxStep, S.step);
    $$(".wz-step").forEach((el) => { el.hidden = +el.dataset.step !== S.step; });
    $$("#stepper button").forEach((b) => {
      const k = +b.dataset.go;
      if (k === S.step) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      b.classList.toggle("done", k < S.step || (k <= S.maxStep && k !== S.step));
      b.disabled = k > S.maxStep;
    });
    if (!keepSelection) {
      const type = { 3: "image", 4: "text", 5: "sticker" }[S.step];
      const last = [...S.objects].reverse().find((o) => o.type === type);
      S.selected = last || null;
    }
    $("#prevStep").disabled = S.step === 1;
    $("#prevStep").style.visibility = S.step === 1 ? "hidden" : "visible";
    $("#nextStep").hidden = S.step === 6;
    if (S.step < 6) {
      const skip = (S.step >= 3 && S.step <= 5) && !S.objects.some((o) => o.type === { 3: "image", 4: "text", 5: "sticker" }[S.step]);
      $("#nextStep").textContent = skip ? `Skip to ${LABELS[S.step + 1].toLowerCase()}` : `Next: ${LABELS[S.step + 1].toLowerCase()}`;
    }
    if (S.step === 6) buildSummary();
    syncControls(); render();
  }
  $("#stepper").addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b && !b.disabled) goStep(+b.dataset.go); });
  $("#prevStep").addEventListener("click", () => { goStep(S.step - 1); scrollToPanel(); });
  $("#nextStep").addEventListener("click", () => { goStep(S.step + 1); scrollToPanel(); });
  function scrollToPanel() {
    if (window.innerWidth <= 960) $("#stepper").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------------- Step 6: review and send ---------------- */
  function counts() {
    const c = { image: 0, text: 0, sticker: 0 };
    S.objects.forEach((o) => c[o.type]++);
    return c;
  }
  function elementsLabel() {
    const c = counts(), parts = [];
    if (c.image) parts.push(`${c.image} photo${c.image > 1 ? "s" : ""}`);
    if (c.text) parts.push(`${c.text} text${c.text > 1 ? "s" : ""}: “${S.objects.filter((o) => o.type === "text").map((o) => o.text).join("”, “")}”`);
    if (c.sticker) parts.push(`${c.sticker} sticker${c.sticker > 1 ? "s" : ""}`);
    return parts.join(" · ") || "Just the colour";
  }
  function buildSummary() {
    $("#summary").innerHTML = `
      <dt>Kit</dt><dd>${esc(S.kit.name)} · ${esc(PLANTS[S.kit.plant].name)}</dd>
      <dt>Pot colour</dt><dd><span class="chip-color" style="background:${S.pot}"></span>${esc(S.potName)}</dd>
      <dt>Design</dt><dd>${esc(elementsLabel())}</dd>
      <dt>Price</dt><dd>From $${S.kit.price}</dd>`;
  }

  function exportBlob(type, q) {
    const sel = S.selected; S.selected = null; render(true);
    return new Promise((res) => canvas.toBlob((b) => { S.selected = sel; render(); res(b); }, type, q));
  }

  function details() {
    return {
      name: $("#reqName").value.trim(),
      contact: $("#reqContact").value.trim(),
      notes: $("#reqNotes").value.trim()
    };
  }
  function validate(d) {
    if (!d.name) { toast("Please add your name"); $("#reqName").focus(); return false; }
    if (!d.contact) { toast("Please add how we can reach you"); $("#reqContact").focus(); return false; }
    return true;
  }
  function waMessage(d) {
    return [
      `Hi Matica! I'm ${d.name} and I designed my pot.`,
      `Kit: ${S.kit.name} · ${PLANTS[S.kit.plant].name} ($${S.kit.price})`,
      `Pot colour: ${S.potName}`,
      `Design: ${elementsLabel()}`,
      `Contact: ${d.contact}`,
      d.notes ? `Notes: ${d.notes}` : "",
      "I'm attaching my design image."
    ].filter(Boolean).join("\n");
  }

  $("#requestForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = details();
    if (!validate(d)) return;
    const btn = $("#sendBtn");
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const blob = await exportBlob("image/jpeg", 0.86);
      const fd = new FormData();
      fd.append("form-name", "pot-order");
      fd.append("name", d.name);
      fd.append("contact", d.contact);
      fd.append("notes", d.notes);
      fd.append("kit", `${S.kit.name} · ${PLANTS[S.kit.plant].name} ($${S.kit.price})`);
      fd.append("plant", PLANTS[S.kit.plant].name);
      fd.append("pot_color", S.potName);
      fd.append("elements", elementsLabel());
      fd.append("design", blob, `matica-${d.name.replace(/\s+/g, "-").toLowerCase()}.jpg`);
      const res = await fetch("/", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Form not available");
      $("#requestForm").hidden = true;
      $("#summary").hidden = true;
      $("#successBox").hidden = false;
      $(`.wz-step[data-step="6"] .step-head p`).hidden = true;
    } catch (_) {
      // Not deployed on Netlify (or offline): fall back to WhatsApp
      openSendDialog(d);
    } finally {
      btn.disabled = false; btn.textContent = "Send";
    }
  });
  $("#waInstead").addEventListener("click", () => {
    const d = details();
    if (!validate(d)) return;
    openSendDialog(d);
  });
  $("#newDesign").addEventListener("click", () => {
    S.objects = []; S.selected = null;
    $("#requestForm").reset(); $("#requestForm").hidden = false;
    $("#summary").hidden = false; $("#successBox").hidden = true;
    $(`.wz-step[data-step="6"] .step-head p`).hidden = false;
    S.maxStep = 1; goStep(1);
  });

  /* WhatsApp dialog: save image, then open the chat */
  const dlg = $("#sendDialog");
  let dlgBlob = null, dlgFile = null;
  async function openSendDialog(d) {
    dlgBlob = await exportBlob("image/png");
    const name = `matica-design-${d.name.replace(/\s+/g, "-").toLowerCase()}.png`;
    try { dlgFile = new File([dlgBlob], name, { type: "image/png" }); } catch (_) { dlgFile = null; }
    $("#sendPreview").src = URL.createObjectURL(dlgBlob);
    $("#sendWa").href = waLink(waMessage(d));
    $("#sendShare").hidden = !(dlgFile && navigator.canShare && navigator.canShare({ files: [dlgFile] }));
    dlg.classList.add("open"); dlg.setAttribute("aria-hidden", "false");
    $("#sendSave").focus();
  }
  function closeDlg() { dlg.classList.remove("open"); dlg.setAttribute("aria-hidden", "true"); }
  $("#sendClose").addEventListener("click", closeDlg);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDlg(); });
  dlg.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDlg(); });
  $("#sendSave").addEventListener("click", () => {
    if (!dlgBlob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(dlgBlob);
    a.download = dlgFile ? dlgFile.name : "matica-design.png";
    document.body.appendChild(a); a.click(); a.remove();
    toast("Image saved. Now tap Send and attach it in WhatsApp");
  });
  $("#sendShare").addEventListener("click", async () => {
    try { await navigator.share({ files: [dlgFile], text: "My Matica pot design" }); } catch (_) { /* cancelled */ }
  });

  /* ---------------- Public API + start ---------------- */
  window.MaticaDesigner = {
    setKit: (id) => { setKit(id); goStep(S.maxStep > 1 ? S.step : 1); },
    refresh: () => render()
  };
  // refresh the Next/Skip label whenever objects change
  const origSync = syncControls;
  syncControls = function () { origSync(); if (S.step >= 3 && S.step <= 5) {
    const type = { 3: "image", 4: "text", 5: "sticker" }[S.step];
    const has = S.objects.some((o) => o.type === type);
    $("#nextStep").textContent = has ? `Next: ${LABELS[S.step + 1].toLowerCase()}` : `Skip to ${LABELS[S.step + 1].toLowerCase()}`;
  } };

  setKit(customKits[0].id);
  setPot(POT_COLORS[0][1], POT_COLORS[0][0]);
  goStep(1);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { S.objects.forEach((o) => o.type === "text" && measureText(o)); render(); });
})();
