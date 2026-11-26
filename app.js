/* ==========================================================================
   Matica Plants — app.js
   Router, kits catalogue, pot designer (canvas) and Mati, the care bot.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     CONFIG — put your WhatsApp number here: country code + number,
     digits only. Example for Canada: "12045551234"
     --------------------------------------------------------------------- */
  const WHATSAPP_NUMBER = "12046980697";

  function waLink(text) {
    const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(text)}`;
  }
  const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>';

  /* ---------------------------------------------------------------------
     DATA (sample content for v1)
     --------------------------------------------------------------------- */
  const PLANTS = {
    pothos: {
      name: "Pothos", latin: "Epipremnum aureum", type: "trail",
      aliases: ["pothos", "devil's ivy", "potus", "poto"],
      light: ["low", "medium", "bright"], petSafe: false, care: "easy",
      lightText: "Low to bright indirect light. Avoid harsh direct sun.",
      water: "When the top 2–3 cm of soil feel dry, about every 1–2 weeks.",
      food: "Once a month in spring and summer. None in winter.",
      tip: "Droopy leaves mean it’s thirsty. It perks up a few hours after watering."
    },
    snake: {
      name: "Snake plant", latin: "Dracaena trifasciata", type: "upright",
      aliases: ["snake", "sansevieria", "lengua de suegra", "espada"],
      light: ["low", "medium", "bright"], petSafe: false, care: "easy",
      lightText: "Happy almost anywhere, from low light to a bright window.",
      water: "Only when the soil is completely dry, every 2–4 weeks. Even less in winter.",
      food: "Two or three times in spring and summer is plenty.",
      tip: "Too much water is the number one problem. When in doubt, wait."
    },
    zz: {
      name: "ZZ plant", latin: "Zamioculcas zamiifolia", type: "round",
      aliases: ["zz", "zamioculca", "zamioculcas"],
      light: ["low", "medium"], petSafe: false, care: "easy",
      lightText: "Low to medium indirect light. Great for darker rooms.",
      water: "When the soil is fully dry, every 2–3 weeks.",
      food: "Every 6–8 weeks in spring and summer.",
      tip: "It stores water in its roots, so it forgives a forgotten week."
    },
    spider: {
      name: "Spider plant", latin: "Chlorophytum comosum", type: "spider",
      aliases: ["spider", "cinta", "mala madre", "chlorophytum"],
      light: ["medium", "bright"], petSafe: true, care: "easy",
      lightText: "Medium to bright indirect light.",
      water: "When the top 2 cm are dry, about once a week.",
      food: "Once a month in spring and summer.",
      tip: "Brown tips often come from tap water. Let water sit overnight before using it."
    },
    peperomia: {
      name: "Peperomia", latin: "Peperomia obtusifolia", type: "round",
      aliases: ["peperomia", "baby rubber"],
      light: ["medium", "bright"], petSafe: true, care: "easy",
      lightText: "Medium to bright indirect light.",
      water: "When the top half of the soil is dry, every 1–2 weeks.",
      food: "Once a month in spring and summer, diluted.",
      tip: "Thick leaves hold water, so it prefers being a little dry."
    },
    hoya: {
      name: "Hoya", latin: "Hoya carnosa", type: "trail",
      aliases: ["hoya", "wax plant", "flor de cera"],
      light: ["medium", "bright"], petSafe: true, care: "easy",
      lightText: "Bright indirect light. More light, more chance of flowers.",
      water: "Let the soil dry between waterings, every 1–2 weeks.",
      food: "Once a month in spring and summer.",
      tip: "Don’t cut old flower stems. Hoyas bloom from the same spot again."
    },
    calathea: {
      name: "Calathea", latin: "Goeppertia", type: "round",
      aliases: ["calathea", "prayer plant", "goeppertia", "maranta"],
      light: ["low", "medium"], petSafe: true, care: "medium",
      lightText: "Medium indirect light. No direct sun, it fades the leaves.",
      water: "Keep the soil lightly moist, never soggy. Filtered or rested water.",
      food: "Once a month in spring and summer, diluted.",
      tip: "Crispy edges mean dry air. A tray with pebbles and water helps in winter."
    },
    xmascactus: {
      name: "Christmas cactus", latin: "Schlumbergera", type: "cactus",
      aliases: ["christmas cactus", "cactus de navidad", "schlumbergera", "cactus"],
      light: ["medium", "bright"], petSafe: true, care: "easy",
      lightText: "Bright indirect light.",
      water: "When the top 2–3 cm are dry. It’s a forest cactus, so it likes more water than desert cacti.",
      food: "Once a month from spring to late summer.",
      tip: "Cool nights and longer darkness in fall help it bloom for the holidays."
    },
    philodendron: {
      name: "Heartleaf philodendron", latin: "Philodendron hederaceum", type: "trail",
      aliases: ["philodendron", "filodendro", "heartleaf"],
      light: ["low", "medium"], petSafe: false, care: "easy",
      lightText: "Low to medium indirect light.",
      water: "When the top 2–3 cm are dry, about every 1–2 weeks.",
      food: "Once a month in spring and summer.",
      tip: "Pinch the tips to make it bushier."
    },
    palm: {
      name: "Parlor palm", latin: "Chamaedorea elegans", type: "spider",
      aliases: ["parlor palm", "parlour palm", "palm", "palma", "chamaedorea"],
      light: ["low", "medium"], petSafe: true, care: "easy",
      lightText: "Low to medium indirect light. Keep it out of direct sun.",
      water: "When the top 2–3 cm are dry, about every 1–2 weeks.",
      food: "Once a month in spring and summer, diluted.",
      tip: "A great pick for darker rooms in homes with pets."
    },
    haworthia: {
      name: "Haworthia", latin: "Haworthiopsis attenuata", type: "rosette",
      aliases: ["haworthia", "zebra plant", "suculenta", "succulent"],
      light: ["bright"], petSafe: true, care: "easy",
      lightText: "Bright light, a little gentle sun is fine.",
      water: "When the soil is completely dry, every 2–3 weeks.",
      food: "Two or three times in spring and summer, diluted.",
      tip: "A small succulent that’s happy on a sunny desk."
    }
  };

  const KITS = [
    { id: "classic-pothos", name: "Classic Kit", plant: "pothos", price: 35, pot: "#C2643F", bg: "#F6EFE4", custom: false, face: false },
    { id: "petlover-spider", name: "Pet Lover Kit", plant: "spider", price: 55, pot: "#E8CCD0", bg: "#EDF1EC", custom: true, face: true },
    { id: "personal-hoya", name: "Personalized Kit", plant: "hoya", price: 45, pot: "#F1E6D4", bg: "#F5F7EA", custom: true, face: true },
    { id: "classic-snake", name: "Classic Kit", plant: "snake", price: 35, pot: "#24392B", bg: "#F6EFE4", custom: false, face: false },
    { id: "holiday-cactus", name: "Holiday Kit", plant: "xmascactus", price: 45, pot: "#A5512E", bg: "#FBF1F3", custom: true, face: true },
    { id: "petlover-calathea", name: "Pet Lover Kit", plant: "calathea", price: 55, pot: "#C5CDA3", bg: "#F6EFE4", custom: true, face: true },
    { id: "mini-haworthia", name: "Mini Kit", plant: "haworthia", price: 28, pot: "#F1E6D4", bg: "#EDF1EC", custom: false, face: true },
    { id: "petlover-palm", name: "Pet Lover Kit", plant: "palm", price: 55, pot: "#F1E6D4", bg: "#FBF1F3", custom: true, face: true },
    { id: "classic-zz", name: "Classic Kit", plant: "zz", price: 35, pot: "#C2643F", bg: "#F5F7EA", custom: false, face: false }
  ];

  /* ---------------------------------------------------------------------
     HELPERS
     --------------------------------------------------------------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 4200);
  }

  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
    sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21V11"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 11C12 7.5 9.5 5.5 5 5.5c0 3.5 2.5 5.5 7 5.5z"/></svg>',
    paw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="10" r="2"/><circle cx="10" cy="5.5" r="2"/><circle cx="14" cy="5.5" r="2"/><circle cx="18" cy="10" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 2.5-4 2.5S8 19 8 17z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>'
  };

  /* ---------------------------------------------------------------------
     MATI (inline SVG character)
     --------------------------------------------------------------------- */
  const K = "#1B241E";
  const LEAF_L = "M110 98 C80 94 62 68 72 34 C98 46 110 70 110 98 Z";
  const LEAF_R = "M110 98 C114 72 134 56 162 60 C156 86 136 100 110 98 Z";
  const BODY = "M58 116 H162 L150 190 Q148 198 140 198 H80 Q72 198 70 190 Z";
  const SHOE_L = "M64 226 Q64 208 82 208 Q100 208 102 226 Z";
  const SHOE_R = "M118 226 Q120 208 138 208 Q156 208 156 226 Z";

  function mati(pose) {
    const P = {
      wave: {
        arms: "M60 150 Q40 160 40 178 M160 146 Q186 136 186 110", gloves: [[40, 182], [186, 108]],
        fingers: "M182 104 L176 84 M190 104 L196 86",
        eyes: `<path d="M84 148 Q95 140 106 148" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="125" cy="146" rx="11" ry="13" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="128" cy="149" r="6" fill="${K}"/><circle cx="130" cy="146" r="2" fill="#fff"/>`,
        mouth: `<path d="M100 166 Q110 182 120 166 Z" fill="${K}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
        blush: true
      },
      hello: {
        arms: "M60 150 Q42 160 56 176 M160 146 Q184 140 192 116", gloves: [[58, 178], [194, 112]],
        eyes: `<ellipse cx="95" cy="146" rx="11" ry="13" fill="#fff" stroke="${K}" stroke-width="4"/><ellipse cx="125" cy="146" rx="11" ry="13" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="98" cy="149" r="6" fill="${K}"/><circle cx="128" cy="149" r="6" fill="${K}"/><circle cx="100" cy="146" r="2" fill="#fff"/><circle cx="130" cy="146" r="2" fill="#fff"/>`,
        mouth: `<path d="M98 166 Q110 178 122 166" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
        extra: `<path d="M206 98 L214 92 M208 112 L218 112" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,
        blush: true
      },
      love: {
        arms: "M60 150 Q46 166 54 180 M160 150 Q156 176 132 172", gloves: [[56, 184], [128, 171]],
        eyes: `<path d="M86 146 Q95 152 104 146 M116 146 Q125 152 134 146" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
        mouth: `<path d="M106 162 Q114 166 106 172" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
        extra: `<g fill="#A5512E" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"><path d="M30 76 C30 70 38 70 38 76 C38 70 46 70 46 76 C46 82 38 86 38 90 C38 86 30 82 30 76 Z"/><path d="M8 104 C8 99 14 99 14 104 C14 99 20 99 20 104 C20 109 14 112 14 115 C14 112 8 109 8 104 Z"/><path d="M44 112 C44 108 49 108 49 112 C49 108 54 108 54 112 C54 116 49 118 49 121 C49 118 44 116 44 112 Z"/></g>`,
        blush: true
      },
      face: {
        noLimbs: true,
        eyes: `<ellipse cx="95" cy="146" rx="11" ry="13" fill="#fff" stroke="${K}" stroke-width="4"/><ellipse cx="125" cy="146" rx="11" ry="13" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="98" cy="149" r="6" fill="${K}"/><circle cx="128" cy="149" r="6" fill="${K}"/><circle cx="100" cy="146" r="2" fill="#fff"/><circle cx="130" cy="146" r="2" fill="#fff"/>`,
        mouth: `<path d="M98 166 Q110 178 122 166" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
        blush: true
      }
    }[pose] || {};

    const limbs = !P.noLimbs;
    const viewBox = limbs ? "-10 0 240 245" : "40 20 140 186";
    const gloveBack = (P.gloves || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("");
    const gloveFront = (P.gloves || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff"/>`).join("");
    const fingersFront = P.fingers ? `<path d="${P.fingers}" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="${P.fingers}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : "";

    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mati, the Matica pot">
      <g fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round" stroke-linecap="round">
        <path d="${LEAF_L}"/><path d="${LEAF_R}"/><rect x="50" y="96" width="120" height="22" rx="6"/><path d="${BODY}"/>
        ${limbs ? `<path d="M92 196 L86 214 M128 196 L134 214 ${P.arms || ""} ${P.fingers || ""}" fill="none"/><path d="${SHOE_L}"/><path d="${SHOE_R}"/>${gloveBack}` : ""}
      </g>
      <g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        ${limbs ? `<path d="M92 196 L86 212 M128 196 L134 212" fill="none"/><path d="${SHOE_L}" fill="#fff"/><path d="${SHOE_R}" fill="#fff"/><path d="M62 226 H104 M116 226 H158" stroke-width="6"/>` : ""}
        <path d="${LEAF_L}" fill="#6E7B34"/><path d="${LEAF_R}" fill="#C5CDA3"/>
        <path d="${BODY}" fill="#C2643F"/><rect x="50" y="96" width="120" height="22" rx="6" fill="#A5512E"/>
        ${limbs ? `<path d="${P.arms || ""}" fill="none" stroke-width="5"/>` : ""}
      </g>
      ${limbs ? fingersFront : ""}
      ${limbs ? `<g stroke="${K}" stroke-width="4">${gloveFront}</g>` : ""}
      <path d="M72 128 L76 156" stroke="#E39A72" stroke-width="5" stroke-linecap="round"/>
      ${P.eyes || ""}${P.mouth || ""}
      ${P.blush ? `<circle cx="82" cy="164" r="5" fill="#E8CCD0"/><circle cx="138" cy="164" r="5" fill="#E8CCD0"/>` : ""}
      ${P.extra || ""}
    </svg>`;
  }
  $$("[data-mati]").forEach((el) => { el.innerHTML = mati(el.dataset.mati); });

  /* ---------------------------------------------------------------------
     PRODUCT ILLUSTRATIONS
     --------------------------------------------------------------------- */
  function plantSVG(type) {
    const g1 = "#6E7B34", g2 = "#97A652", g3 = "#24392B";
    const ell = (cx, cy, rx, ry, a, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})" fill="${c}"/>`;
    switch (type) {
      case "trail":
        return [
          ell(70, 112, 13, 8, -30, g1), ell(56, 132, 12, 7, -60, g2), ell(48, 156, 11, 7, -80, g1), ell(44, 178, 10, 6, -95, g2),
          ell(130, 112, 13, 8, 30, g2), ell(144, 134, 12, 7, 60, g1), ell(152, 158, 11, 7, 80, g2),
          ell(100, 96, 14, 9, -80, g1), ell(86, 104, 12, 8, -40, g2), ell(114, 102, 12, 8, 40, g1)
        ].join("");
      case "upright":
        return `<path d="M84 128 Q74 80 88 40 Q96 82 96 128 Z" fill="${g3}"/><path d="M98 128 Q92 64 104 22 Q114 70 108 128 Z" fill="${g1}"/><path d="M110 128 Q118 84 128 50 Q128 96 120 128 Z" fill="${g3}"/><path d="M90 128 Q80 98 70 76 Q90 92 98 128 Z" fill="${g2}"/>`;
      case "spider":
        return `<g fill="none" stroke-linecap="round" stroke-width="6"><path d="M100 128 Q70 90 40 120" stroke="${g1}"/><path d="M100 128 Q80 70 66 60" stroke="${g2}"/><path d="M100 128 Q104 60 100 40" stroke="${g1}"/><path d="M100 128 Q124 70 140 58" stroke="${g2}"/><path d="M100 128 Q132 92 162 118" stroke="${g1}"/><path d="M100 128 Q60 110 36 150" stroke="${g2}"/></g>`;
      case "round":
        return `<g stroke="${g3}" stroke-width="3" fill="none"><path d="M100 128 L80 76 M100 128 L100 60 M100 128 L122 74 M100 128 L66 100 M100 128 L136 98"/></g>` +
          [ell(80, 72, 15, 13, -20, g1), ell(100, 56, 15, 14, 0, g2), ell(122, 70, 15, 13, 20, g1), ell(64, 98, 14, 12, -40, g2), ell(138, 96, 14, 12, 40, g2)].join("");
      case "cactus": {
        const seg = (x, y, a) => `<rect x="${x - 10}" y="${y - 7}" width="20" height="14" rx="6" transform="rotate(${a} ${x} ${y})" fill="${g1}"/>`;
        return [seg(90, 120, -20), seg(80, 104, -35), seg(68, 92, -55), seg(110, 120, 20), seg(120, 104, 35), seg(132, 92, 55), seg(100, 112, 0), seg(100, 96, 0), seg(100, 80, 0)].join("") +
          `<g fill="#E8CCD0" stroke="#A5512E" stroke-width="2"><path d="M58 80 l-8 -12 l12 4 z"/><path d="M142 80 l8 -12 l-12 4 z"/><path d="M100 66 l-4 -14 l8 0 z"/></g>`;
      }
      case "rosette":
        return `<g fill="${g3}"><path d="M100 128 L86 70 L104 126 Z"/><path d="M100 128 L118 72 L110 128 Z"/><path d="M100 128 L66 92 L98 128 Z"/><path d="M100 128 L136 94 L104 128 Z"/></g><g fill="${g1}"><path d="M100 128 L96 60 L106 128 Z"/><path d="M100 128 L74 82 L100 126 Z"/><path d="M100 128 L128 82 L102 128 Z"/></g><g stroke="#F6EFE4" stroke-width="1.5" opacity=".7"><path d="M94 100 h6 M96 90 h5 M108 100 h5 M80 104 h5 M118 104 h5"/></g>`;
      default: return "";
    }
  }

  function kitSVG(kit) {
    const p = PLANTS[kit.plant];
    const face = kit.face ? `<circle cx="88" cy="164" r="4.5" fill="${K}"/><circle cx="112" cy="164" r="4.5" fill="${K}"/><path d="M93 174 Q100 180 107 174" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="172" r="4" fill="#E8CCD0"/><circle cx="120" cy="172" r="4" fill="#E8CCD0"/>` : "";
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(p.name)} in a handmade pot">
      ${plantSVG(p.type)}
      <path d="M56 144 H144 L136 190 Q135 196 129 196 H71 Q65 196 64 190 Z" fill="${kit.pot}"/>
      <rect x="50" y="128" width="100" height="18" rx="5" fill="${kit.pot}"/>
      <rect x="50" y="128" width="100" height="18" rx="5" fill="#000" opacity=".12"/>
      <path d="M66 152 L69 176" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".25"/>
      ${face}
    </svg>`;
  }

  function kitTags(kit) {
    const p = PLANTS[kit.plant];
    const tags = [];
    if (p.petSafe) tags.push('<span class="badge badge-primary">Pet-friendly</span>');
    if (p.light.includes("low")) tags.push('<span class="badge badge-bosque">Low light</span>');
    if (p.care === "easy") tags.push('<span class="badge">Easy care</span>');
    if (kit.custom) tags.push('<span class="badge badge-rubor">Personalized</span>');
    return tags.join("");
  }

  function kitCard(kit) {
    const p = PLANTS[kit.plant];
    return `<article class="card">
      <div class="card-media photo"><img src="images/${kit.plant}.jpg" alt="${esc(p.name)} in a kraft paper bag" loading="lazy" width="512" height="512"></div>
      <div class="card-body">
        <div class="card-title"><h3>${esc(kit.name)} · ${esc(p.name)}</h3><span class="price">$${kit.price}</span></div>
        <div class="badges">${kitTags(kit)}</div>
        <div class="card-actions">
          ${kit.custom
            ? `<a class="btn btn-primary btn-sm" href="#design-pot" data-design="${kit.id}">Design</a>`
            : `<a class="btn btn-primary btn-sm" href="${waLink(`Hi Matica! I'd like to order the ${kit.name} · ${p.name} ($${kit.price}).`)}" target="_blank" rel="noopener">${WA_ICON}Order</a>`}
          <button class="btn btn-secondary btn-sm" data-care="${kit.plant}">Care tips</button>
        </div>
      </div>
    </article>`;
  }

  /* ---------------------------------------------------------------------
     RENDER CATALOGUE
     --------------------------------------------------------------------- */
  const kitGrid = $("#kitGrid");
  const featuredGrid = $("#featuredGrid");
  featuredGrid.innerHTML = KITS.slice(0, 3).map(kitCard).join("");

  function renderKits(filter) {
    const list = KITS.filter((k) => {
      const p = PLANTS[k.plant];
      if (filter === "pet") return p.petSafe;
      if (filter === "low") return p.light.includes("low");
      if (filter === "easy") return p.care === "easy";
      if (filter === "custom") return k.custom;
      return true;
    });
    kitGrid.innerHTML = list.map(kitCard).join("");
  }
  renderKits("all");

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    $$("#filters .chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    renderKits(b.dataset.filter);
  });

  document.addEventListener("click", (e) => {
    const care = e.target.closest("[data-care]");
    if (care) { openBot(); botCare(care.dataset.care, true); return; }
    const design = e.target.closest("[data-design]");
    if (design && window.MaticaDesigner) { window.MaticaDesigner.setKit(design.dataset.design); }
    const ob = e.target.closest("[data-open-bot]");
    if (ob) { openBot(); if (ob.dataset.openBot === "find") botFind(true); }
  });

  /* ---------------------------------------------------------------------
     ROUTER (hash views)
     --------------------------------------------------------------------- */
  const VIEWS = ["home", "kits", "design-pot", "about"];
  const nav = $("#nav");
  function route() {
    let v = (location.hash || "#home").slice(1);
    if (!VIEWS.includes(v)) v = "home";
    $$(".view").forEach((s) => s.classList.toggle("active", s.dataset.view === v));
    document.body.dataset.view = v;
    $$("#nav a").forEach((a) => { if (a.getAttribute("href") === "#" + v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    nav.classList.remove("open");
    $("#menuBtn").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0 });
    if (v === "design-pot" && window.MaticaDesigner) window.MaticaDesigner.refresh();
  }
  window.addEventListener("hashchange", route);
  $("#menuBtn").addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    $("#menuBtn").setAttribute("aria-expanded", String(open));
  });

  /* ---------------------------------------------------------------------
     SHARED WITH designer.js
     --------------------------------------------------------------------- */
  window.MATICA = { PLANTS, KITS, waLink, toast, mati, esc, WA_ICON };

  /* ---------------------------------------------------------------------
     MATI BOT
     --------------------------------------------------------------------- */
  const bot = $("#bot"), log = $("#botLog"), chipsEl = $("#botChips"), launcher = $("#botLauncher");
  let started = false;
  const quiz = {};

  function openBot() {
    bot.classList.add("open");
    launcher.classList.add("hidden");
    launcher.setAttribute("aria-expanded", "true");
    if (!started) { started = true; greet(); }
    setTimeout(() => $("#botText").focus(), 50);
  }
  function closeBot() {
    bot.classList.remove("open");
    launcher.classList.remove("hidden");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }
  launcher.addEventListener("click", openBot);
  $("#botClose").addEventListener("click", closeBot);
  bot.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBot(); });

  function scroll() { log.scrollTop = log.scrollHeight; }
  function userSay(text) {
    log.insertAdjacentHTML("beforeend", `<div class="msg user"><div class="bubble">${esc(text)}</div></div>`);
    scroll();
  }
  let queue = Promise.resolve();
  function say(html, chips) {
    queue = queue.then(() => new Promise((res) => {
      chipsEl.innerHTML = "";
      const t = document.createElement("div");
      t.className = "msg mati";
      t.innerHTML = `<span class="avatar">${mati("face")}</span><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>`;
      log.appendChild(t); scroll();
      setTimeout(() => {
        t.querySelector(".bubble").innerHTML = html;
        scroll();
        if (chips) setChips(chips);
        res();
      }, 520);
    }));
    return queue;
  }
  function setChips(list) {
    chipsEl.innerHTML = list.map((c, i) => `<button class="chip" data-i="${i}">${esc(c[0])}</button>`).join("");
    chipsEl.onclick = (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      const [label, fn] = list[+b.dataset.i];
      userSay(label);
      chipsEl.innerHTML = "";
      fn();
    };
  }

  const MAIN_CHIPS = () => [
    ["Care for my plant", () => askWhichPlant()],
    ["Find a plant for me", () => botFind()],
    ["Which ones are pet-safe?", () => petSafe()]
  ];

  function greet() {
    say("<strong>¡Hola! I’m Mati.</strong> I’m a little pot with big plant knowledge.");
    say("I can tell you how to care for your matica, or help you pick the right plant for your home.", MAIN_CHIPS());
  }

  function askWhichPlant() {
    say("Which plant do you have?", Object.keys(PLANTS).map((id) => [PLANTS[id].name, () => botCare(id)]));
  }

  function careCard(id) {
    const p = PLANTS[id];
    return `<div class="care-card">
      <h4>${esc(p.name)}</h4>
      <div class="latin">${esc(p.latin)}</div>
      <div class="care-row">${ICON.sun}<div><strong>Light.</strong> ${esc(p.lightText)}</div></div>
      <div class="care-row">${ICON.drop}<div><strong>Water.</strong> ${esc(p.water)}</div></div>
      <div class="care-row">${ICON.sprout}<div><strong>Plant food.</strong> ${esc(p.food)}</div></div>
      <div class="care-row">${ICON.paw}<div><strong>Pets.</strong> ${p.petSafe ? "Non-toxic to dogs and cats." : "Toxic to dogs and cats if eaten. Keep it out of reach."}</div></div>
      <div class="care-row">${ICON.star}<div><strong>Mati’s tip.</strong> ${esc(p.tip)}</div></div>
    </div>`;
  }

  function botCare(id, fromButton) {
    if (fromButton) userSay(`How do I care for my ${PLANTS[id].name.toLowerCase()}?`);
    say(careCard(id), [
      ["Another plant", () => askWhichPlant()],
      ["Find a plant for me", () => botFind()],
      ["See kits", () => { location.hash = "#kits"; say("Here are our kits. Tap “Care tips” on any of them and I’ll pop back in.", MAIN_CHIPS()); }]
    ]);
  }

  function botFind(fromButton) {
    if (fromButton) userSay("Help me find a plant");
    say("Let’s find your matica. Three quick questions. <strong>Do you have a dog or a cat?</strong>", [
      ["Yes, dog or cat", () => { quiz.pets = true; askLight(); }],
      ["No pets", () => { quiz.pets = false; askLight(); }]
    ]);
  }
  function askLight() {
    say("<strong>How much light does the spot get?</strong>", [
      ["Low light", () => { quiz.light = "low"; askCare(); }],
      ["Medium, no direct sun", () => { quiz.light = "medium"; askCare(); }],
      ["Bright, near a window", () => { quiz.light = "bright"; askCare(); }]
    ]);
  }
  function askCare() {
    say("<strong>How much time do you want to spend on it?</strong>", [
      ["As little as possible", () => { quiz.care = "easy"; results(); }],
      ["I enjoy plant care", () => { quiz.care = "any"; results(); }]
    ]);
  }
  function results() {
    const base = Object.entries(PLANTS).filter(([, p]) => (!quiz.pets || p.petSafe) && p.light.includes(quiz.light));
    let matches = base.filter(([, p]) => quiz.care === "any" || p.care === "easy").slice(0, 4);
    if (!matches.length && base.length) {
      matches = base.slice(0, 4);
      say("No zero-effort match for that spot, but these are close. They just need a little more attention:");
    }
    if (!matches.length) {
      say(`Hmm, none of our plants is a perfect match for ${quiz.light} light${quiz.pets ? " with pets" : ""}. A little more light opens up lots of options. Want to try again?`,
        [["Start over", () => botFind()], ["Which ones are pet-safe?", () => petSafe()]]);
      return;
    }
    const rows = matches.map(([id, p]) => `<div class="plant-pick"><strong>${esc(p.name)}</strong><span class="text-xs muted">${p.petSafe ? "Pet-friendly" : "Keep from pets"} · ${p.care === "easy" ? "Easy" : "Some care"}</span></div>`).join("");
    say(`Great matches for you:<div class="plant-list">${rows}</div>`,
      matches.map(([id, p]) => [`Care for ${p.name}`, () => botCare(id)]).concat([["See kits", () => { location.hash = "#kits"; }]]));
  }

  function petSafe() {
    const safe = Object.values(PLANTS).filter((p) => p.petSafe).map((p) => p.name);
    const not = Object.values(PLANTS).filter((p) => !p.petSafe).map((p) => p.name);
    say(`<strong>Pet-friendly:</strong> ${safe.join(", ")}.<br><br><strong>Keep away from pets:</strong> ${not.join(", ")}.<br><br>If a pet chews a plant and seems unwell, call your vet.`,
      [["Find a plant for me", () => botFind()], ["Care for my plant", () => askWhichPlant()]]);
  }

  function findPlant(t) {
    for (const [id, p] of Object.entries(PLANTS)) {
      if (p.aliases.some((a) => t.includes(a))) return id;
    }
    return null;
  }

  function reply(text) {
    const t = text.toLowerCase();
    const plant = findPlant(t);
    if (plant) return botCare(plant);
    if (/\b(hi|hello|hey|hola|buenas)\b/.test(t)) return say("¡Hola! What can I help you with?", MAIN_CHIPS());
    if (/(dog|cat|pet|perro|gato|mascota|toxic|t[oó]xic)/.test(t)) return petSafe();
    if (/(yellow|amarill)/.test(t)) return say("Yellow leaves most often mean <strong>too much water</strong>. Let the soil dry out more between waterings and make sure the pot drains. If only the oldest bottom leaf is yellow, that’s normal.", [["Care for my plant", () => askWhichPlant()]]);
    if (/(brown|crisp|seco|caf[eé]|tips|puntas)/.test(t)) return say("Brown, crispy edges usually mean dry air or tap water. Try rested or filtered water, and keep it away from heaters, which matters a lot in a Winnipeg winter.", [["Care for my plant", () => askWhichPlant()]]);
    if (/(water|riego|regar|agua)/.test(t)) return say("Golden rule: <strong>check before you water</strong>. Push a finger 2–3 cm into the soil. Dry? Water until it drains. Still damp? Wait. Tell me your plant and I’ll be more specific.", [["Care for my plant", () => askWhichPlant()]]);
    if (/(light|luz|sun|sol|dark|oscur|window|ventana)/.test(t)) return botFind();
    if (/(buy|price|order|kit|cost|comprar|precio|pedido|cu[aá]nto)/.test(t)) return say("You can see all our kits and prices in the shop. Personalized kits let you design your own pot.", [["See kits", () => { location.hash = "#kits"; }], ["Design my pot", () => { location.hash = "#design-pot"; }]]);
    if (/(recommend|suggest|which plant|recomi|suger|qu[eé] planta)/.test(t)) return botFind();
    return say("I’m still a small pot, so I didn’t quite get that. I can help with these:", MAIN_CHIPS());
  }

  $("#botForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = $("#botText");
    const v = inp.value.trim();
    if (!v) return;
    userSay(v);
    inp.value = "";
    chipsEl.innerHTML = "";
    reply(v);
  });

  /* ---------------------------------------------------------------------
     START
     --------------------------------------------------------------------- */
  route();
})();
