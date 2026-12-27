(() => {
  "use strict";

  // Compact Kangxi 214 Radicals [num, glyph, vietName]
  const RADICALS = [
    [1,"一","Nhất"],[2,"丨","Cổn"],[3,"丶","Chủ"],[4,"丿","Phiệt"],[5,"乙","Ất"],[6,"亅","Quyết"],
    [7,"二","Nhị"],[8,"亠","Đầu"],[9,"人","Nhân"],[10,"儿","Nhi"],[11,"入","Nhập"],[12,"八","Bát"],
    [13,"冂","Quynh"],[14,"冖","Mịch"],[15,"冫","Băng"],[16,"几","Kỷ"],[17,"凵","Khảm"],[18,"刀","Đao"],
    [19,"力","Lực"],[20,"勹","Bao"],[21,"匕","Chủy"],[22,"匚","Phương"],[23,"匸","Hệ"],[24,"十","Thập"],
    [25,"卜","Bốc"],[26,"卩","Tiết"],[27,"厂","Hán"],[28,"厶","Tư"],[29,"又","Hựu"],[30,"口","Khẩu"],
    [31,"囗","Vi"],[32,"土","Thổ"],[33,"士","Sĩ"],[34,"夂","Truy"],[35,"夊","Tuy"],[36,"夕","Tịch"],
    [37,"大","Đại"],[38,"女","Nữ"],[39,"子","Tử"],[40,"宀","Miên"],[41,"寸","Thốn"],[42,"小","Tiểu"],
    [43,"尢","Uông"],[44,"尸","Thi"],[45,"屮","Triệt"],[46,"山","Sơn"],[47,"巛","Xuyên"],[48,"工","Công"],
    [49,"己","Kỷ"],[50,"巾","Cân"],[51,"干","Can"],[52,"幺","Yêu"],[53,"广","Nghiễm"],[54,"廴","Dẫn"],
    [55,"廾","Củng"],[56,"弋","Dặc"],[57,"弓","Cung"],[58,"彐","Kệ"],[59,"彡","Sam"],[60,"彳","Xích"],
    [61,"心","Tâm"],[62,"戈","Qua"],[63,"戶","Hộ"],[64,"手","Thủ"],[65,"支","Chi"],[66,"攴","Phộc"],
    [67,"文","Văn"],[68,"斗","Đẩu"],[69,"斤","Cân"],[70,"方","Phương"],[71,"无","Vô"],[72,"日","Nhật"],
    [73,"曰","Viết"],[74,"月","Nguyệt"],[75,"木","Mộc"],[76,"欠","Khiếm"],[77,"止","Chỉ"],[78,"歹","Đãi"],
    [79,"殳","Thù"],[80,"毋","Vô"],[81,"比","Tỷ"],[82,"毛","Mao"],[83,"氏","Thị"],[84,"气","Khí"],
    [85,"水","Thủy"],[86,"火","Hỏa"],[87,"爪","Trảo"],[88,"父","Phụ"],[89,"爻","Hào"],[90,"爿","Tường"],
    [91,"片","Phiến"],[92,"牙","Nha"],[93,"牛","Ngưu"],[94,"犬","Khuyển"],[95,"玄","Huyền"],[96,"玉","Ngọc"],
    [97,"瓜","Qua"],[98,"瓦","Ngõa"],[99,"甘","Cam"],[100,"生","Sinh"],[101,"用","Dụng"],[102,"田","Điền"],
    [103,"疋","Thất"],[104,"疒","Nạch"],[105,"癶","Bát"],[106,"白","Bạch"],[107,"皮","Bì"],[108,"皿","Mãnh"],
    [109,"目","Mục"],[110,"矛","Mâu"],[111,"矢","Thỉ"],[112,"石","Thạch"],[113,"示","Thị (Lễ/Thần)"],[114,"禸","Nhựu"],
    [115,"禾","Hòa"],[116,"穴","Huyệt"],[117,"立","Lập"],[118,"竹","Trúc"],[119,"米","Mễ"],[120,"糸","Mịch"],
    [121,"缶","Phẫu"],[122,"网","Võng"],[123,"羊","Dương"],[124,"羽","Vũ"],[125,"老","Lão"],[126,"而","Nhi"],
    [127,"耒","Lôi"],[128,"耳","Nhĩ"],[129,"聿","Duật"],[130,"肉","Nhục"],[131,"臣","Thần"],[132,"自","Tự"],
    [133,"至","Chí"],[134,"臼","Cữu"],[135,"舌","Thiệt"],[136,"舛","Suyễn"],[137,"舟","Chu"],[138,"艮","Cấn"],
    [139,"色","Sắc"],[140,"艸","Thảo"],[141,"虍","Hô"],[142,"虫","Trùng"],[143,"血","Huyết"],[144,"行","Hành"],
    [145,"衣","Y"],[146,"襾","Á"],[147,"見","Kiến"],[148,"角","Giác"],[149,"言","Ngôn"],[150,"谷","Cốc"],
    [151,"豆","Đậu"],[152,"豕","Thỉ"],[153,"豸","Trãi"],[154,"貝","Bối"],[155,"赤","Xích"],[156,"走","Tẩu"],
    [157,"足","Túc"],[158,"身","Thân"],[159,"車","Xa"],[160,"辛","Tân"],[161,"辰","Thần"],[162,"辵","Sước"],
    [163,"邑","Ấp"],[164,"酉","Dậu"],[165,"釆","Biện"],[166,"里","Lý"],[167,"金","Kim"],[168,"長","Trường"],
    [169,"門","Môn"],[170,"阜","Phụ"],[171,"隶","Đãi"],[172,"隹","Chuy"],[173,"雨","Vũ"],[174,"靑","Thanh"],
    [175,"非","Phi"],[176,"面","Diện"],[177,"革","Cách"],[178,"韋","Vi"],[179,"韭","Cửu"],[180,"音","Âm"],
    [181,"頁","Hiệt"],[182,"風","Phong"],[183,"飛","Phi"],[184,"食","Thực"],[185,"首","Thủ"],[186,"香","Hương"],
    [187,"馬","Mã"],[188,"骨","Cốt"],[189,"高","Cao"],[190,"髟","Bưu"],[191,"鬥","Đấu"],[192,"鬯","Sưởng"],
    [193,"鬲","Cách"],[194,"鬼","Quỷ"],[195,"魚","Ngư"],[196,"鳥","Điểu"],[197,"鹵","Lỗ"],[198,"鹿","Lộc"],
    [199,"麥","Mạch"],[200,"麻","Ma"],[201,"黃","Hoàng"],[202,"黍","Thử"],[203,"黑","Hắc"],[204,"黹","Chỉ"],
    [205,"黽","Mãnh"],[206,"鼎","Đỉnh"],[207,"鼓","Cổ"],[208,"鼠","Thử"],[209,"鼻","Tỵ"],[210,"齊","Tề"],
    [211,"齒","Xỉ"],[212,"龍","Long"],[213,"龜","Quy"],[214,"龠","Dược"]
  ];

  const DEFAULT_PERSONAL = [
    ["奉為", "phụng vị", "phung vi", "Kính dâng vì (tín chủ/người được cầu)", 0, "Sớ cá nhân", 990, "U+5949 U+70BA", 0, "Mở đầu sớ"],
    ["奉請", "phụng thỉnh", "phung thinh", "Kính cẩn thỉnh mời chư vị Thần linh, Tiên linh", 0, "Sớ cá nhân", 985, "U+5949 U+8ACB", 0, "Thỉnh mời"],
    ["就于", "tựu vu", "tuu vu", "Tại nơi, ở tại (địa điểm hành lễ)", 0, "Sớ cá nhân", 980, "U+5C31 U+4E8E", 0, "Địa danh"],
    ["證明", "chứng minh", "chung minh", "Soi xét, chứng giám lòng thành", 0, "Sớ cá nhân", 980, "U+8B49 U+660E", 0, "Khấn nguyện"],
    ["貴娘", "quý nương", "quy nuong", "Danh xưng tôn kính dành cho nữ giới / Thánh Mẫu", 0, "Sớ cá nhân", 970, "U+8CB4 U+5A18", 0, "Bài vị nữ"],
    ["神魂之靈", "thần hồn chi linh", "than hon chi linh", "Linh hồn thiêng liêng của người quá cố", 0, "Sớ cá nhân", 975, "U+795E U+9B42 U+4E4B U+9748", 0, "Bài vị"]
  ];

  const normNfc = (s) => (s || "").trim().normalize("NFC").toLowerCase().replace(/\s+/g, " ");
  const toAscii = (s) =>
    (s || "")
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLowerCase()
      .replace(/\s+/g, " ");

  const hasHanNom = (s) => {
    for (const ch of s || "") {
      const cp = ch.codePointAt(0);
      if (
        (cp >= 0x4e00 && cp <= 0x9fff) ||
        (cp >= 0x3400 && cp <= 0x4dbf) ||
        (cp >= 0x20000 && cp <= 0x323af) ||
        (cp >= 0xf900 && cp <= 0xfaff)
      ) return true;
    }
    return false;
  };

  const COMMON_CORE = new Set([
    "一","二","三","四","五","六","七","八","九","十","百","千","萬","億",
    "年","月","日","時","刻","春","夏","秋","冬","天","地","人","神","佛",
    "聖","仙","祖","宗","先","靈","魂","魄","主","心","道","德","福","壽",
    "康","寧","安","平","孝","忠","禮","義","智","信","仁","愛","和","順",
    "金","木","水","火","土","山","川","海","風","雨","雲","雷","電","光",
    "東","西","南","北","中","上","下","左","右","前","後","內","外",
    "大","小","多","少","正","名","姓","生","死","男","女","父","母",
    "夫","妻","子","孫","兄","弟","姊","妹","家","國","門","戶",
    "甲","乙","丙","丁","戊","己","庚","辛","壬","癸",
    "丑","寅","卯","辰","巳","午","未","申","酉","戌","亥",
    "奉","為","請","證","明","伏","願","謹","疏","敬","拜","祝","念","香","花","燈","茶","果",
    "𠬠","𠄩","𠀧","𦊚","𠄼","𦒹","𦉱","𠔭","𠃩","𨒒","𠊚","𡗶","𫄙"
  ]);

  function matchesPrimaryMeaning(entry, qNorm) {
    if (!qNorm || qNorm.length < 2) return false;
    const m = normNfc(entry[3]);
    if (!m) return false;
    const escaped = qNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`^(?:\\[[^\\]]+\\]\\s*)?(?:[①②③④⑤]|\\d+\\.)?\\s*${escaped}(?=[\\s,;.\\)]|$)`, "i");
    return re.test(m);
  }

  // State
  let dictEntries = [];      // Loaded from data/dict.json
  let wordBestMap = new Map(); // word -> best entry for phrase breakdown
  let strokesDb = null;      // Loaded from data/strokes.json
  let personalEntries = loadJson("hannom_personal", DEFAULT_PERSONAL);
  let pins = new Set(loadJson("hannom_pins", []));
  let historyState = loadHistory(); // { byQuery: { q: { w: {count, last} } }, byWord: { w: {count, last} } }
  let selectedEntry = null;
  let currentMode = "keyboard";
  let selectedRadical = 113;
  let openAgeWithQuery = () => {};

  // DOM
  const elStatus = document.getElementById("statusPill");
  const elSearch = document.getElementById("searchInput");
  const elClear = document.getElementById("btnClear");
  const elHanList = document.getElementById("hanList");
  const elNomList = document.getElementById("nomList");
  const elHanCount = document.getElementById("hanCount");
  const elNomCount = document.getElementById("nomCount");
  const elDetail = document.getElementById("detailCard");
  const elToast = document.getElementById("toast");

  const viewKeyboard = document.getElementById("viewKeyboard");
  const viewDraw = document.getElementById("viewDraw");
  const viewRadical = document.getElementById("viewRadical");
  const viewAge = document.getElementById("viewAge");
  const tabKeyboard = document.getElementById("tabKeyboard");
  const tabDraw = document.getElementById("tabDraw");
  const tabRadical = document.getElementById("tabRadical");
  const tabAge = document.getElementById("tabAge");

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function loadHistory() {
    const v2 = loadJson("hannom_history_v2", null);
    if (v2 && v2.byQuery && v2.byWord) return v2;
    const old = loadJson("hannom_history", {});
    const state = { byQuery: {}, byWord: {} };
    for (const [q, map] of Object.entries(old || {})) {
      if (!map || typeof map !== "object") continue;
      state.byQuery[q] = state.byQuery[q] || {};
      for (const [w, ts] of Object.entries(map)) {
        const last = typeof ts === "number" ? ts : (ts?.last || 0);
        const count = typeof ts === "number" ? 1 : (ts?.count || 1);
        state.byQuery[q][w] = { count, last };
        const prev = state.byWord[w];
        if (!prev || last > prev.last) {
          state.byWord[w] = { count: (prev?.count || 0) + count, last };
        }
      }
    }
    return state;
  }

  function saveHistory() {
    saveJson("hannom_history_v2", historyState);
  }

  async function copyClipboardSafe(txt) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        return true;
      }
    } catch {}
    try {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function recordUsage(entry, rawQuery) {
    if (!entry || !entry[0]) return;
    const w = entry[0];
    const now = Date.now();
    const curGlobal = historyState.byWord[w] || { count: 0, last: 0 };
    historyState.byWord[w] = { count: curGlobal.count + 1, last: now };

    const keys = new Set();
    const qn = normNfc(rawQuery);
    const qa = toAscii(rawQuery);
    const rn = normNfc(entry[1]);
    const ra = toAscii(entry[1]);
    if (qn && !hasHanNom(qn)) keys.add(qn);
    if (qa && !hasHanNom(qa)) keys.add(qa);
    if (rn) keys.add(rn);
    if (ra) keys.add(ra);

    for (const k of keys) {
      historyState.byQuery[k] = historyState.byQuery[k] || {};
      const curQ = historyState.byQuery[k][w] || { count: 0, last: 0 };
      historyState.byQuery[k][w] = { count: curQ.count + 1, last: now };
    }
    saveHistory();
  }

  function getUsageStat(word, qNorm, qAscii) {
    if (qNorm) {
      const mNorm = historyState.byQuery[qNorm]?.[word];
      if (mNorm) return { isQueryMatch: true, ...mNorm };
    }
    if (qAscii) {
      const mAscii = historyState.byQuery[qAscii]?.[word];
      if (mAscii) return { isQueryMatch: true, ...mAscii };
    }
    const g = historyState.byWord[word];
    if (g) return { isQueryMatch: false, ...g };
    return null;
  }

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => elToast.classList.add("hidden"), 1800);
  }

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Load Offline Data
  async function initData() {
    try {
      const [dictRes, strokeRes] = await Promise.all([
        fetch("./data/dict.json"),
        fetch("./data/strokes.json")
      ]);
      dictEntries = await dictRes.json();
      strokesDb = await strokeRes.json();

      // Build quick map for single/multi-char lookup
      for (const e of dictEntries) {
        if (!wordBestMap.has(e[0])) {
          wordBestMap.set(e[0], e);
        }
      }
      elStatus.textContent = `${dictEntries.length.toLocaleString("vi-VN")} từ • Offline`;
      runSearch();
      renderRadicals();
      selectRadical(113);
    } catch (err) {
      elStatus.textContent = "Lỗi tải dữ liệu";
      elStatus.style.color = "#a62c2b";
      console.error(err);
    }
  }

  function searchEntries(query, maxPerCol = 60) {
    const qRaw = (query || "").trim().normalize("NFC");
    const qNorm = normNfc(qRaw);
    const qAscii = toAscii(qRaw);

    const allSource = [...personalEntries, ...dictEntries];
    if (!qNorm) {
      // Empty query -> Đã ghim + Hay dùng/Mới dùng + Sớ cá nhân + Chữ phổ thông
      const candidates = [];
      const seen = new Set();
      for (const e of allSource) {
        if (seen.has(e[0])) continue;
        const g = historyState.byWord[e[0]];
        const isPinned = pins.has(e[0]);
        if (isPinned || g || e[5] === "Sớ cá nhân" || COMMON_CORE.has(e[0])) {
          seen.add(e[0]);
          candidates.push({
            e,
            isPinned: isPinned ? 1 : 0,
            last: g?.last || 0,
            count: g?.count || 0,
            isPersonal: e[5] === "Sớ cá nhân" ? 1 : 0,
            basePri: e[6] + (COMMON_CORE.has(e[0]) ? 120 : 0)
          });
        }
      }
      // Also keep filling up to 30 per column from remaining entries if needed
      let hNeed = 30, nNeed = 30;
      candidates.sort((a, b) => {
        if (b.isPinned !== a.isPinned) return b.isPinned - a.isPinned;
        if (b.last !== a.last) return b.last - a.last;
        if (b.count !== a.count) return b.count - a.count;
        if (b.isPersonal !== a.isPersonal) return b.isPersonal - a.isPersonal;
        return b.basePri - a.basePri;
      });
      const han = [], nom = [];
      for (const c of candidates) {
        if (c.e[4] === 0 && han.length < hNeed) han.push(c.e);
        else if (c.e[4] !== 0 && nom.length < nNeed) nom.push(c.e);
      }
      if (han.length < hNeed || nom.length < nNeed) {
        for (const e of allSource) {
          if (seen.has(e[0])) continue;
          seen.add(e[0]);
          if (e[4] === 0 && han.length < hNeed) han.push(e);
          else if (e[4] !== 0 && nom.length < nNeed) nom.push(e);
          if (han.length >= hNeed && nom.length >= nNeed) break;
        }
      }
      return { han, nom };
    }

    const isCjk = hasHanNom(qRaw);
    const isCp = /^(U\+|0x)?[0-9a-f]{4,6}$/i.test(qRaw) && (qRaw.startsWith("U+") || qRaw.startsWith("u+") || qRaw.startsWith("0x"));
    const cpTarget = isCp ? String.fromCodePoint(parseInt(qRaw.replace(/^(U\+|0x)/i, ""), 16)) : null;
    const qHasAccent = qNorm !== qAscii;

    const scored = [];
    const seenWords = new Set();

    for (let i = 0; i < allSource.length; i++) {
      const e = allSource[i];
      const w = e[0];
      const rNorm = normNfc(e[1]);
      const rAscii = e[2];
      let rank = 99;

      if (cpTarget) {
        if (w === cpTarget) rank = 0;
        else continue;
      } else if (isCjk) {
        if (w === qRaw) rank = 0;
        else if (w.startsWith(qRaw)) rank = 1;
        else if (w.includes(qRaw)) rank = 2;
        else continue;
      } else {
        if (rNorm === qNorm) rank = 0;
        else if (!qHasAccent && rAscii === qAscii) rank = 1;
        else if (COMMON_CORE.has(w) && matchesPrimaryMeaning(e, qNorm)) rank = 1;
        else if (qHasAccent && rAscii === qAscii) rank = 2;
        else if (rNorm.startsWith(qNorm)) rank = 3;
        else if (rAscii.startsWith(qAscii)) rank = 4;
        else if (qAscii.length >= 2 && (normNfc(e[3]).includes(qNorm) || toAscii(e[3]).includes(qAscii))) rank = 5;
        else continue;
      }

      if (seenWords.has(w)) continue;
      seenWords.add(w);

      const isPinned = pins.has(w) ? 1 : 0;
      const stat = getUsageStat(w, qNorm, qAscii);
      const qLast = stat?.isQueryMatch ? stat.last : 0;
      const qCount = stat?.isQueryMatch ? stat.count : 0;
      const gCount = stat ? stat.count : 0;
      const gLast = stat ? stat.last : 0;
      const basePri = e[6] + (COMMON_CORE.has(w) ? 120 : 0);
      scored.push({ e, rank, isPinned, qLast, qCount, gCount, gLast, basePri });
    }

    scored.sort((a, b) => {
      if (b.isPinned !== a.isPinned) return b.isPinned - a.isPinned;
      if (b.qLast !== a.qLast) return b.qLast - a.qLast;
      if (b.qCount !== a.qCount) return b.qCount - a.qCount;
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (b.gCount !== a.gCount) return b.gCount - a.gCount;
      if (b.gLast !== a.gLast) return b.gLast - a.gLast;
      if (b.basePri !== a.basePri) return b.basePri - a.basePri;
      return a.e[0].length - b.e[0].length;
    });

    const han = [];
    const nom = [];
    for (const item of scored) {
      if (item.e[4] === 0) {
        if (han.length < maxPerCol) han.push(item.e);
      } else {
        if (nom.length < maxPerCol) nom.push(item.e);
      }
      if (han.length >= maxPerCol && nom.length >= maxPerCol) break;
    }
    return { han, nom };
  }

  function renderColumn(container, entries, isNom) {
    container.innerHTML = "";
    if (entries.length === 0) {
      container.innerHTML = `<div class="empty-hint">Không có chữ ${isNom ? "Nôm" : "Hán"} phù hợp</div>`;
      return;
    }
    const qNorm = normNfc(elSearch.value);
    const qAscii = toAscii(elSearch.value);
    const frag = document.createDocumentFragment();
    for (const e of entries) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSel = selectedEntry && selectedEntry[0] === e[0] && selectedEntry[4] === e[4];
      const isPinned = pins.has(e[0]);
      const stat = getUsageStat(e[0], qNorm, qAscii);
      const isPromoted = isPinned || (stat && stat.count > 0);
      btn.className = `char-card ${isNom ? "nom-card" : ""} ${isPromoted ? "promoted" : ""} ${isSel ? "selected" : ""}`;
      const runeLen = [...e[0]].length;
      let badgeHtml = "";
      if (isPinned) {
        badgeHtml = `<span class="usage-pill pin">★ Ghim</span>`;
      } else if (stat && stat.count > 0) {
        badgeHtml = stat.count >= 2
          ? `<span class="usage-pill freq">Hay dùng ×${stat.count}</span>`
          : `<span class="usage-pill freq">Mới dùng</span>`;
      }
      btn.innerHTML = `
        <div class="char-glyph ${runeLen >= 3 ? "phrase" : ""}">${escHtml(e[0])}</div>
        <div class="char-meta">
          <div class="char-read-row">
            <span class="char-read">${escHtml(e[1])}</span>
            ${badgeHtml}
          </div>
          <div class="char-gloss-mini">${escHtml(e[3])}</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        recordUsage(e, elSearch.value);
        selectEntry(e);
        renderColumnsFromCurrent();
      });
      frag.appendChild(btn);
    }
    container.appendChild(frag);
  }

  let lastPair = { han: [], nom: [] };
  function renderColumnsFromCurrent() {
    elHanCount.textContent = lastPair.han.length;
    elNomCount.textContent = lastPair.nom.length;
    renderColumn(elHanList, lastPair.han, false);
    renderColumn(elNomList, lastPair.nom, true);
  }

  function runSearch() {
    const q = elSearch.value;
    elClear.style.display = q ? "block" : "none";
    lastPair = searchEntries(q);
    if (!selectedEntry || ![...lastPair.han, ...lastPair.nom].some(x => x[0] === selectedEntry[0])) {
      selectedEntry = lastPair.han[0] || lastPair.nom[0] || null;
    }
    renderColumnsFromCurrent();
    renderDetail(selectedEntry, q);
  }

  function selectEntry(e) {
    selectedEntry = e;
    renderDetail(e, elSearch.value);
  }

  function renderDetail(e, rawQuery) {
    if (!e) {
      const qNum = (rawQuery || "").trim();
      if (/^\d{1,4}$/.test(qNum)) {
        elDetail.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:8px;align-items:center;padding:4px;">
            <div class="empty-hint" style="padding:0;">Bạn đang nhập số <b>${escHtml(qNum)}</b> — muốn xem năm Can Chi & tuổi âm/dương?</div>
            <button id="btnJumpAge" class="btn-act primary" type="button" style="width:100%;max-width:280px;">☯ Tra Can Chi & Tuổi "${escHtml(qNum)}" →</button>
          </div>
        `;
        document.getElementById("btnJumpAge").addEventListener("click", () => openAgeWithQuery(qNum));
        return;
      }
      elDetail.innerHTML = `<div class="empty-hint" style="padding:6px;">Không tìm thấy chữ phù hợp. Thử gõ không dấu hoặc chuyển sang tab Viết tay / Bộ thủ.</div>`;
      return;
    }
    const scriptCls = e[4] === 1 ? "nom" : e[4] === 2 ? "hannom" : "han";
    const scriptLbl = e[4] === 1 ? "Chữ Nôm" : e[4] === 2 ? "Hán–Nôm" : "Chữ Hán";
    const isPinned = pins.has(e[0]);

    // Giải nghĩa từng chữ nếu người dùng dán cụm/câu chữ Hán–Nôm
    let breakdownHtml = "";
    const qTrim = (rawQuery || "").trim();
    const chars = [...(hasHanNom(qTrim) && [...qTrim].length >= 2 ? qTrim : e[0])];
    if (chars.length >= 2) {
      const items = chars
        .filter((c) => hasHanNom(c))
        .map((c) => {
          const hit = wordBestMap.get(c);
          return hit
            ? `<div class="phrase-row"><span class="pg">${escHtml(c)}</span><span><b>${escHtml(hit[1])}</b>: ${escHtml(hit[3])}</span></div>`
            : `<div class="phrase-row"><span class="pg">${escHtml(c)}</span><span>(Chưa có mục đơn)</span></div>`;
        });
      if (items.length >= 2) {
        breakdownHtml = `<div class="phrase-breakdown"><b>Giải nghĩa từng chữ:</b>${items.join("")}</div>`;
      }
    }

    const usageG = historyState.byWord[e[0]];
    const usageNote = usageG && usageG.count > 0 ? ` • Đã dùng ${usageG.count} lần` : "";

    elDetail.innerHTML = `
      <div class="detail-top">
        <div class="detail-glyph">${escHtml(e[0])}</div>
        <div class="detail-info">
          <div class="detail-head">
            <span class="detail-reading">${escHtml(e[1])}</span>
            <span class="badge ${scriptCls}">${scriptLbl}</span>
          </div>
          <div class="detail-sub">${escHtml(e[7])} • ${escHtml(e[5])}${usageNote}</div>
          <div class="detail-meaning">${escHtml(e[3])}</div>
        </div>
      </div>
      <div class="detail-actions">
        <button id="btnCopyDetail" class="btn-act primary" type="button">📋 Chép [${escHtml(e[0])}]</button>
        <button id="btnPinDetail" class="btn-act" type="button">${isPinned ? "★ Bỏ ghim" : "☆ Ghim"}</button>
        <button id="btnSaveSo" class="btn-act" type="button">➕ Sớ riêng</button>
      </div>
      ${breakdownHtml}
    `;

    document.getElementById("btnCopyDetail").addEventListener("click", async () => {
      await copyClipboardSafe(e[0]);
      recordUsage(e, elSearch.value);
      selectedEntry = e;
      if (currentMode === "keyboard") runSearch();
      else renderDetail(e, elSearch.value);
      showToast(`Đã chép [${e[0]}] • Đưa lên đầu`);
    });

    document.getElementById("btnPinDetail").addEventListener("click", () => {
      const pinnedNow = !pins.has(e[0]);
      if (pinnedNow) pins.add(e[0]);
      else pins.delete(e[0]);
      saveJson("hannom_pins", [...pins]);
      selectedEntry = e;
      if (currentMode === "keyboard") runSearch();
      else renderDetail(e, elSearch.value);
      showToast(pinnedNow ? `Đã ghim [${e[0]}] lên đầu` : `Đã bỏ ghim [${e[0]}]`);
    });

    document.getElementById("btnSaveSo").addEventListener("click", () => {
      document.getElementById("pWord").value = e[0];
      document.getElementById("pRead").value = e[1];
      document.getElementById("pScript").value = String(e[4]);
      document.getElementById("pMean").value = e[3];
      openPersonalModal();
    });
  }

  // Mode switching
  function setMode(mode) {
    currentMode = mode;
    tabKeyboard.classList.toggle("active", mode === "keyboard");
    tabDraw.classList.toggle("active", mode === "draw");
    tabRadical.classList.toggle("active", mode === "radical");
    tabAge.classList.toggle("active", mode === "age");

    viewKeyboard.classList.toggle("hidden", mode !== "keyboard");
    viewDraw.classList.toggle("hidden", mode !== "draw");
    viewRadical.classList.toggle("hidden", mode !== "radical");
    viewAge.classList.toggle("hidden", mode !== "age");
    elDetail.classList.toggle("hidden", mode === "age");
  }
  tabKeyboard.addEventListener("click", () => {
    setMode("keyboard");
    runSearch();
  });
  tabDraw.addEventListener("click", () => setMode("draw"));
  tabRadical.addEventListener("click", () => setMode("radical"));
  tabAge.addEventListener("click", () => setMode("age"));

  let searchDebounce = null;
  elSearch.addEventListener("input", () => {
    if (currentMode !== "keyboard") setMode("keyboard");
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(runSearch, 45);
  });
  elClear.addEventListener("click", () => {
    elSearch.value = "";
    runSearch();
    elSearch.focus();
  });

  // =========================================================
  // HANDWRITING RECOGNIZER (Offline Stroke Matching)
  // =========================================================
  const canvas = document.getElementById("hwCanvas");
  const ctx = canvas.getContext("2d");
  const elHwCands = document.getElementById("hwCandidates");
  const elStrokeInfo = document.getElementById("strokeInfo");

  let drawnStrokes = []; // array of arrays of [x, y]
  let activeStroke = null;

  function redrawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1b2432";
    ctx.lineWidth = 6;
    for (const st of drawnStrokes) {
      if (st.length === 0) continue;
      ctx.beginPath();
      ctx.moveTo(st[0][0], st[0][1]);
      for (let i = 1; i < st.length; i++) ctx.lineTo(st[i][0], st[i][1]);
      ctx.stroke();
    }
    elStrokeInfo.textContent = `${drawnStrokes.length} nét`;
  }

  function getCanvasPos(ev) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return [
      (ev.clientX - rect.left) * scaleX,
      (ev.clientY - rect.top) * scaleY
    ];
  }

  canvas.addEventListener("pointerdown", (ev) => {
    ev.preventDefault();
    canvas.setPointerCapture(ev.pointerId);
    activeStroke = [getCanvasPos(ev)];
    drawnStrokes.push(activeStroke);
    redrawCanvas();
  });

  canvas.addEventListener("pointermove", (ev) => {
    if (!activeStroke) return;
    ev.preventDefault();
    const pt = getCanvasPos(ev);
    const last = activeStroke[activeStroke.length - 1];
    if (Math.hypot(pt[0] - last[0], pt[1] - last[1]) >= 2) {
      activeStroke.push(pt);
      redrawCanvas();
    }
  });

  function finishStroke() {
    if (!activeStroke) return;
    activeStroke = null;
    recognizeHandwriting();
  }
  canvas.addEventListener("pointerup", finishStroke);
  canvas.addEventListener("pointercancel", finishStroke);

  document.getElementById("btnUndoStroke").addEventListener("click", () => {
    drawnStrokes.pop();
    redrawCanvas();
    recognizeHandwriting();
  });
  document.getElementById("btnClearCanvas").addEventListener("click", () => {
    drawnStrokes = [];
    redrawCanvas();
    elHwCands.innerHTML = `<span class="empty-hint" style="padding:4px 8px;">Vẽ nét vào ô bên dưới để tìm chữ Hán...</span>`;
  });

  function normalizeDrawnStrokes(strokes) {
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    for (const st of strokes) {
      for (const [x, y] of st) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    const span = Math.max(40, maxX - minX, maxY - minY);
    const offX = (span - (maxX - minX)) / 2;
    const offY = (span - (maxY - minY)) / 2;

    return strokes.map((st) => {
      const p0 = st[0];
      const pm = st[Math.floor(st.length / 2)];
      const p1 = st[st.length - 1];
      const mapPt = ([x, y]) => [
        Math.max(0, Math.min(255, Math.round(((x - minX + offX) * 255) / span))),
        Math.max(0, Math.min(255, Math.round(((y - minY + offY) * 255) / span)))
      ];
      const a = mapPt(p0), b = mapPt(pm), c = mapPt(p1);
      return [a[0], a[1], b[0], b[1], c[0], c[1]];
    });
  }

  function recognizeHandwriting() {
    if (!strokesDb || drawnStrokes.length === 0) return;
    const user = normalizeDrawnStrokes(drawnStrokes);
    const n = user.length;
    const top = [];

    for (const [ch, tmpl] of Object.entries(strokesDb)) {
      const diff = Math.abs(tmpl.length - n);
      if (diff > 1) continue;

      const cmpCount = Math.min(tmpl.length, n);
      let cost = diff * 180;
      for (let i = 0; i < cmpCount; i++) {
        const u = user[i];
        const t = tmpl[i];
        const posDist =
          Math.abs(u[0] - t[0]) + Math.abs(u[1] - t[1]) +
          Math.abs(u[2] - t[2]) + Math.abs(u[3] - t[3]) +
          Math.abs(u[4] - t[4]) + Math.abs(u[5] - t[5]);
        // Direction delta
        const dirDist = Math.abs((u[4] - u[0]) - (t[4] - t[0])) + Math.abs((u[5] - u[1]) - (t[5] - t[1]));
        cost += posDist * 0.35 + dirDist * 0.55;
      }

      if (top.length < 14 || cost < top[top.length - 1].cost) {
        top.push({ ch, cost });
        top.sort((a, b) => a.cost - b.cost);
        if (top.length > 14) top.pop();
      }
    }

    elHwCands.innerHTML = "";
    if (top.length === 0) {
      elHwCands.innerHTML = `<span class="empty-hint" style="padding:4px 8px;">Chưa tìm thấy chữ khớp, thử viết thêm nét hoặc dùng Bộ thủ.</span>`;
      return;
    }

    top.forEach((cand, idx) => {
      const entry = wordBestMap.get(cand.ch) || [cand.ch, "(chữ Hán)", "", "Chưa có giải nghĩa trong từ điển", 0, "Viết tay", 0, "", 0, ""];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `hw-chip ${idx === 0 ? "selected" : ""}`;
      chip.innerHTML = `<span class="g">${escHtml(cand.ch)}</span><span class="r">${escHtml(entry[1])}</span>`;
      chip.addEventListener("click", () => {
        for (const el of elHwCands.children) el.classList.remove("selected");
        chip.classList.add("selected");
        recordUsage(entry, entry[1]);
        selectEntry(entry);
      });
      elHwCands.appendChild(chip);
      if (idx === 0) selectEntry(entry);
    });
  }

  // =========================================================
  // 214 KANGXI RADICALS
  // =========================================================
  const elRadFilter = document.getElementById("radFilterInput");
  const elRadGrid = document.getElementById("radGrid");
  const elRadHanList = document.getElementById("radHanList");
  const elRadNomList = document.getElementById("radNomList");
  const elRadHanCount = document.getElementById("radHanCount");
  const elRadNomCount = document.getElementById("radNomCount");

  function renderRadicals() {
    const f = toAscii(elRadFilter.value);
    elRadGrid.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (const [num, glyph, name] of RADICALS) {
      if (f && !toAscii(name).includes(f) && !glyph.includes(elRadFilter.value.trim()) && String(num) !== f) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `rad-btn ${num === selectedRadical ? "active" : ""}`;
      btn.innerHTML = `<span class="rg">${glyph}</span>${name}`;
      btn.addEventListener("click", () => selectRadical(num));
      frag.appendChild(btn);
    }
    elRadGrid.appendChild(frag);
  }
  elRadFilter.addEventListener("input", renderRadicals);

  function selectRadical(num) {
    selectedRadical = num;
    renderRadicals();
    const han = [];
    const nom = [];
    const seen = new Set();
    for (const e of dictEntries) {
      if (e[8] !== num || seen.has(e[0])) continue;
      seen.add(e[0]);
      if (e[4] === 0 && han.length < 60) han.push(e);
      else if (e[4] !== 0 && nom.length < 60) nom.push(e);
      if (han.length >= 60 && nom.length >= 60) break;
    }
    elRadHanCount.textContent = han.length;
    elRadNomCount.textContent = nom.length;
    renderColumn(elRadHanList, han, false);
    renderColumn(elRadNomList, nom, true);
  }

  // =========================================================
  // PERSONAL SỚ DICTIONARY MODAL
  // =========================================================
  const personalModal = document.getElementById("personalModal");
  const elPersonalList = document.getElementById("personalList");

  function openPersonalModal() {
    renderPersonalList();
    personalModal.classList.remove("hidden");
  }
  document.getElementById("btnPersonal").addEventListener("click", openPersonalModal);
  document.getElementById("btnClosePersonal").addEventListener("click", () => personalModal.classList.add("hidden"));

  function renderPersonalList() {
    elPersonalList.innerHTML = "";
    personalEntries.forEach((e, idx) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;";
      row.innerHTML = `
        <div style="min-width:0;">
          <span style="font-family:var(--glyph-font);font-size:20px;margin-right:6px;">${escHtml(e[0])}</span>
          <b>${escHtml(e[1])}</b> — <span style="font-size:12px;color:var(--muted);">${escHtml(e[3])}</span>
        </div>
        <button class="btn-chip" type="button">Xóa</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        personalEntries.splice(idx, 1);
        saveJson("hannom_personal", personalEntries);
        renderPersonalList();
        runSearch();
      });
      elPersonalList.appendChild(row);
    });
  }

  document.getElementById("btnSavePersonal").addEventListener("click", () => {
    const w = document.getElementById("pWord").value.trim().normalize("NFC");
    const r = document.getElementById("pRead").value.trim().normalize("NFC");
    const st = parseInt(document.getElementById("pScript").value, 10) || 0;
    const m = document.getElementById("pMean").value.trim() || r;
    if (!w || !r) { showToast("Nhập đủ Chữ và Âm đọc"); return; }

    personalEntries.unshift([w, r, toAscii(r), m, st, "Sớ cá nhân", 995, "", 0, ""]);
    saveJson("hannom_personal", personalEntries);
    document.getElementById("pWord").value = "";
    document.getElementById("pRead").value = "";
    document.getElementById("pMean").value = "";
    renderPersonalList();
    runSearch();
    showToast(`Đã lưu [${w}] vào Sớ riêng`);
  });

  document.getElementById("btnExportPersonal").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(personalEntries, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "HanNom-SoCaNhan.json";
    a.click();
  });

  document.getElementById("fileImportPersonal").addEventListener("change", async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    try {
      const arr = JSON.parse(await file.text());
      if (Array.isArray(arr)) {
        personalEntries = [...arr, ...personalEntries];
        saveJson("hannom_personal", personalEntries);
        renderPersonalList();
        runSearch();
        showToast("Đã nhập dữ liệu cá nhân");
      }
    } catch {
      showToast("Tệp JSON không hợp lệ");
    }
  });

  document.getElementById("btnResetHistory").addEventListener("click", () => {
    historyState = { byQuery: {}, byWord: {} };
    pins = new Set();
    saveHistory();
    saveJson("hannom_pins", []);
    try { localStorage.removeItem("hannom_history"); } catch {}
    personalModal.classList.add("hidden");
    runSearch();
    showToast("Đã đặt lại thứ tự ưu tiên ban đầu");
  });

  function escHtml(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // =========================================================
  // CAN CHI, TÍNH TUỔI DƯƠNG / TUỔI MỤ & LỤC THẬP HOA GIÁP
  // =========================================================
  function initAgeCalculator() {
    const CAN = [
      ["Giáp", "甲"], ["Ất", "乙"], ["Bính", "丙"], ["Đinh", "丁"], ["Mậu", "戊"],
      ["Kỷ", "己"], ["Canh", "庚"], ["Tân", "辛"], ["Nhâm", "壬"], ["Quý", "癸"]
    ];
    const CHI = [
      ["Tý", "子", "Chuột", "🐭"], ["Sửu", "丑", "Trâu", "🐮"], ["Dần", "寅", "Hổ", "🐯"],
      ["Mão", "卯", "Mèo", "🐱"], ["Thìn", "辰", "Rồng", "🐲"], ["Tỵ", "巳", "Rắn", "🐍"],
      ["Ngọ", "午", "Ngựa", "🐴"], ["Mùi", "未", "Dê", "🐐"], ["Thân", "申", "Khỉ", "🐵"],
      ["Dậu", "酉", "Gà", "🐔"], ["Tuất", "戌", "Chó", "🐶"], ["Hợi", "亥", "Lợn", "🐷"]
    ];
    const NAP_AM = [
      ["Hải trung kim", "Kim"], ["Lư trung hỏa", "Hỏa"], ["Đại lâm mộc", "Mộc"],
      ["Lộ bàng thổ", "Thổ"], ["Kiếm phong kim", "Kim"], ["Sơn đầu hỏa", "Hỏa"],
      ["Giản hạ thủy", "Thủy"], ["Thành đầu thổ", "Thổ"], ["Bạch lạp kim", "Kim"],
      ["Dương liễu mộc", "Mộc"], ["Tuyền trung thủy", "Thủy"], ["Ốc thượng thổ", "Thổ"],
      ["Tích lịch hỏa", "Hỏa"], ["Tùng bách mộc", "Mộc"], ["Trường lưu thủy", "Thủy"],
      ["Sa trung kim", "Kim"], ["Sơn hạ hỏa", "Hỏa"], ["Bình địa mộc", "Mộc"],
      ["Bích thượng thổ", "Thổ"], ["Kim bạch kim", "Kim"], ["Phú đăng hỏa", "Hỏa"],
      ["Thiên hà thủy", "Thủy"], ["Đại trạch thổ", "Thổ"], ["Thoa xuyến kim", "Kim"],
      ["Tang đố mộc", "Mộc"], ["Đại khê thủy", "Thủy"], ["Sa trung thổ", "Thổ"],
      ["Thiên thượng hỏa", "Hỏa"], ["Thạch lựu mộc", "Mộc"], ["Đại hải thủy", "Thủy"]
    ];
    const SAO_NAM = ["La Hầu", "Thổ Tú", "Thủy Diệu", "Thái Bạch", "Thái Dương", "Vân Hớn", "Kế Đô", "Thái Âm", "Mộc Đức"];
    const SAO_NU  = ["Kế Đô", "Vân Hớn", "Mộc Đức", "Thái Âm", "Thổ Tú", "La Hầu", "Thái Dương", "Thái Bạch", "Thủy Diệu"];

    // Xây đủ 60 Hoa Giáp: idx 0 = Giáp Tý ... idx 59 = Quý Hợi
    const HOA_GIAP = [];
    for (let i = 0; i < 60; i++) {
      const can = CAN[i % 10];
      const chi = CHI[i % 12];
      const nap = NAP_AM[Math.floor(i / 2)];
      HOA_GIAP.push({
        idx: i,
        canIdx: i % 10,
        chiIdx: i % 12,
        han: can[1] + chi[1],
        viet: `${can[0]} ${chi[0]}`,
        ascii: toAscii(`${can[0]} ${chi[0]}`),
        animal: chi[2],
        emoji: chi[3],
        napAm: nap[0],
        hanh: nap[1]
      });
    }

    const hoaGiapForYear = (year) => HOA_GIAP[(((year - 4) % 60) + 60) % 60];

    const toHanAge = (n) => {
      if (n <= 0 || n > 199) return "";
      const D = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
      if (n < 10) return `${D[n]}歲`;
      if (n === 10) return "十歲";
      if (n < 20) return `十${D[n % 10]}歲`;
      if (n < 100) {
        const tens = Math.floor(n / 10);
        const unit = n % 10;
        return `${D[tens]}十${D[unit]}歲`;
      }
      const rem = n - 100;
      if (rem === 0) return "一百歲";
      if (rem < 10) return `一百零${D[rem]}歲`;
      if (rem === 10) return "一百一十歲";
      const tens = Math.floor(rem / 10);
      const unit = rem % 10;
      return `一百${tens === 1 ? "一" : D[tens]}十${D[unit]}歲`;
    };

    const getSaoInfo = (tuoiMu) => {
      if (tuoiMu < 10 || tuoiMu > 120) return "";
      const r = (tuoiMu - 1) % 9;
      return `Sao chiếu (năm xem): Nam ${SAO_NAM[r]} • Nữ ${SAO_NU[r]}`;
    };

    const getYearsForCanChi = (idx, baseYear) => {
      // Liệt kê từ quá khứ gần (~baseYear - 140) đến tương lai gần (baseYear + 60) để đủ cả cụ cao niên, bài vị và cháu nhỏ
      const startCycle = Math.floor((baseYear - 140 - 4) / 60) * 60 + 4 + idx;
      const years = [];
      for (let y = startCycle; y <= baseYear + 59; y += 60) {
        if (y >= baseYear - 145) years.push(y);
      }
      // Ưu tiên đưa các năm sống thực tế (tuổi 0..105) lên đầu theo thứ tự mới -> cũ, rồi đến các năm lớn hơn (gia phả/bài vị)
      const active = years.filter((y) => y <= baseYear && baseYear - y <= 105).sort((a, b) => b - a);
      const older = years.filter((y) => baseYear - y > 105).sort((a, b) => b - a);
      const future = years.filter((y) => y > baseYear).sort((a, b) => a - b);
      return [...active, ...older, ...future];
    };

    let refYear = new Date().getFullYear();
    const elAgeInput = document.getElementById("ageInput");
    const elBtnAgeClear = document.getElementById("btnAgeClear");
    const elRefLabel = document.getElementById("refYearLabel");
    const elAgeResults = document.getElementById("ageResults");

    async function copyText(txt, label) {
      await copyClipboardSafe(txt);
      showToast(label || `Đã chép [${txt}]`);
    }

    function updateRefHeader() {
      const hg = hoaGiapForYear(refYear);
      elRefLabel.textContent = `${refYear} • ${hg.viet}`;
    }

    function renderYearDetail(birthYear) {
      const hg = hoaGiapForYear(birthYear);
      const duong = refYear - birthYear;
      const mu = duong + 1;
      const isFuture = duong < 0;
      const hanMu = !isFuture ? toHanAge(mu) : "";
      const soText = hanMu ? `${hg.han}年 ${hanMu}` : `${hg.han}年`;
      const saoStr = !isFuture ? getSaoInfo(mu) : "";
      const gens = getYearsForCanChi(hg.idx, refYear);

      const duongText = isFuture ? `Còn ${-duong} năm` : `${duong} tuổi`;
      const muText = isFuture ? "Chưa sinh" : `${mu} tuổi`;

      const gensHtml = gens.map((y) => {
        const gd = refYear - y;
        const gm = gd + 1;
        const isCur = y === birthYear;
        const isAncestral = gd > 105;
        const isFut = gd < 0;
        const hanAge = !isFut ? toHanAge(gm) : "";
        let tag = "";
        if (isCur) tag = " • Đang xem";
        else if (isFut) tag = " • Tương lai";
        else if (isAncestral) tag = " • Bài vị / Gia phả";

        return `
          <button type="button" class="gen-row ${isCur ? "active" : ""} ${isAncestral ? "ancestral" : ""}" data-year="${y}">
            <div class="gen-left">
              <div class="gen-year">Năm ${y} (${hg.viet})${tag}</div>
              <div class="gen-sub">${hanAge ? `${hg.han} ${hanAge}` : hg.han} • ${hg.napAm}</div>
            </div>
            <div class="gen-right">
              <div class="gen-mu">${isFut ? "Chưa sinh" : `Tuổi mụ: ${gm}`}</div>
              <div class="gen-duong">${isFut ? `Còn ${-gd} năm` : `Tuổi dương: ${gd}`}</div>
            </div>
          </button>
        `;
      }).join("");

      elAgeResults.innerHTML = `
        <div class="age-hero-card">
          <div class="age-hero-top">
            <div class="age-han-box">${hg.han}</div>
            <div class="age-hero-meta">
              <div class="age-canchi-name">${hg.viet}</div>
              <div class="age-sub-badges">
                <span class="age-pill year">Sinh ${birthYear}</span>
                <span class="age-pill zodiac">${hg.emoji} Con ${hg.animal}</span>
                <span class="age-pill elem">${hg.napAm}</span>
              </div>
            </div>
          </div>

          <div class="age-stat-grid">
            <div class="age-stat-box">
              <div class="age-stat-lbl">Tuổi dương (${refYear})</div>
              <div class="age-stat-val">${duongText}</div>
              <div class="age-stat-sub">${isFuture ? `Tới ${birthYear}` : `${refYear} − ${birthYear}`}</div>
            </div>
            <div class="age-stat-box mu">
              <div class="age-stat-lbl">Tuổi mụ (ghi Sớ)</div>
              <div class="age-stat-val">${muText}</div>
              <div class="age-stat-sub">${hanMu ? `Chữ Hán: ${hanMu}` : "Tính theo âm lịch"}</div>
            </div>
          </div>

          <div class="age-so-line">
            <span>Mẫu chữ viết Sớ:</span>
            <span class="age-so-han">${soText}</span>
          </div>

          ${saoStr ? `<div class="age-extra-info">${saoStr}</div>` : ""}

          <div class="age-actions">
            <button id="btnCopyCanChi" class="btn-act primary" type="button">📋 Chép [${hg.han}]</button>
            <button id="btnCopySoLine" class="btn-act" type="button">📜 Chép câu Sớ</button>
          </div>
        </div>

        <div class="age-section-card">
          <div class="age-section-title">
            <span>Các thế hệ cùng tuổi ${hg.viet} (Chu kỳ 60 năm)</span>
            <span>${gens.length} mốc</span>
          </div>
          <div class="gen-list">${gensHtml}</div>
        </div>
      `;

      document.getElementById("btnCopyCanChi").addEventListener("click", () => copyText(hg.han, `Đã chép [${hg.han}] (${hg.viet})`));
      document.getElementById("btnCopySoLine").addEventListener("click", () => copyText(soText, `Đã chép [${soText}]`));
      elAgeResults.querySelectorAll(".gen-row").forEach((btn) => {
        btn.addEventListener("click", () => {
          const y = parseInt(btn.dataset.year, 10);
          elAgeInput.value = String(y);
          renderAgeResults();
        });
      });
    }

    function renderAgeNumber(ageVal) {
      const yMu = refYear - ageVal + 1;
      const yDuong = refYear - ageVal;
      const hgMu = hoaGiapForYear(yMu);
      const hgDuong = hoaGiapForYear(yDuong);
      const hanMu = toHanAge(ageVal);
      const hanDuongMu = toHanAge(ageVal + 1);

      const cardHtml = (title, tag, y, hg, duong, mu, hanAgeStr) => {
        const soText = hanAgeStr ? `${hg.han}年 ${hanAgeStr}` : hg.han;
        return `
          <div class="age-hero-card">
            <div style="font-size:12px;font-weight:700;color:var(--nom);margin-bottom:7px;">${title} <span style="color:var(--muted);font-weight:600;">(${tag})</span></div>
            <div class="age-hero-top">
              <div class="age-han-box" style="font-size:32px;padding:7px 10px;">${hg.han}</div>
              <div class="age-hero-meta">
                <div class="age-canchi-name">${hg.viet} • Sinh ${y}</div>
                <div class="age-sub-badges">
                  <span class="age-pill zodiac">${hg.emoji} Con ${hg.animal}</span>
                  <span class="age-pill elem">${hg.napAm}</span>
                </div>
                <div class="age-extra-info" style="margin-top:4px;">Tuổi dương: <b>${duong}</b> • Tuổi mụ: <b>${mu}</b> ${hanAgeStr ? `(${hanAgeStr})` : ""}</div>
              </div>
            </div>
            <div class="age-actions">
              <button class="btn-act primary btn-copy-str" data-copy="${hg.han}" type="button">📋 Chép [${hg.han}]</button>
              <button class="btn-act btn-copy-str" data-copy="${soText}" type="button">📜 Chép Sớ</button>
              <button class="btn-act btn-pick-year" data-year="${y}" type="button">Chu kỳ 60 năm</button>
            </div>
          </div>
        `;
      };

      elAgeResults.innerHTML =
        cardHtml(`Nếu ${ageVal} là TUỔI MỤ`, "phổ biến khi gửi viết Sớ", yMu, hgMu, ageVal - 1, ageVal, hanMu) +
        cardHtml(`Nếu ${ageVal} là TUỔI DƯƠNG`, "theo năm sinh giấy tờ", yDuong, hgDuong, ageVal, ageVal + 1, hanDuongMu);

      elAgeResults.querySelectorAll(".btn-copy-str").forEach((b) => {
        b.addEventListener("click", () => copyText(b.dataset.copy));
      });
      elAgeResults.querySelectorAll(".btn-pick-year").forEach((b) => {
        b.addEventListener("click", () => {
          elAgeInput.value = b.dataset.year;
          renderAgeResults();
        });
      });
    }

    function renderCanChiMatches(matches) {
      if (matches.length === 1) {
        // Khi khớp đúng 1 Can Chi (vd "Ất Dậu"), chọn năm gần nhất <= refYear để hiện đầy đủ card + toàn bộ chu kỳ 60 năm!
        const hg = matches[0];
        const gens = getYearsForCanChi(hg.idx, refYear);
        const preferredYear = gens[0] || refYear;
        renderYearDetail(preferredYear);
        return;
      }

      const rows = matches.map((hg) => {
        const gens = getYearsForCanChi(hg.idx, refYear).filter((y) => y <= refYear && refYear - y <= 115);
        const summary = gens.map((y) => `${y} (${refYear - y + 1}t mụ)`).join(" • ");
        return `
          <button type="button" class="gen-row" data-canchi="${hg.viet}">
            <div class="gen-left">
              <div class="gen-year"><span style="font-family:var(--glyph-font);color:var(--nom);margin-right:6px;">${hg.han}</span>${hg.viet} (${hg.emoji} ${hg.animal})</div>
              <div class="gen-sub">${hg.napAm} • ${summary}</div>
            </div>
            <div class="gen-right">
              <div class="gen-mu">Xem tất cả →</div>
            </div>
          </button>
        `;
      }).join("");

      elAgeResults.innerHTML = `
        <div class="age-section-card">
          <div class="age-section-title">
            <span>Tìm thấy ${matches.length} tuổi Can Chi khớp</span>
            <span>Bấm chọn</span>
          </div>
          <div class="gen-list">${rows}</div>
        </div>
      `;

      elAgeResults.querySelectorAll(".gen-row").forEach((btn) => {
        btn.addEventListener("click", () => {
          elAgeInput.value = btn.dataset.canchi;
          renderAgeResults();
        });
      });
    }

    function renderAgeHome() {
      const hgNow = hoaGiapForYear(refYear);
      const chiGrid = CHI.map((c) => `
        <button type="button" class="zodiac-tile" data-chi="${c[0]}">
          <span class="zodiac-han">${c[1]}</span>
          <span class="zodiac-vi">${c[0]}</span>
          <span class="zodiac-animal">${c[3]} ${c[2]}</span>
        </button>
      `).join("");

      elAgeResults.innerHTML = `
        <div class="age-hero-card">
          <div class="age-hero-top">
            <div class="age-han-box">${hgNow.han}</div>
            <div class="age-hero-meta">
              <div class="age-canchi-name">Năm ${refYear} • ${hgNow.viet}</div>
              <div class="age-sub-badges">
                <span class="age-pill zodiac">${hgNow.emoji} Con ${hgNow.animal}</span>
                <span class="age-pill elem">${hgNow.napAm}</span>
              </div>
              <div class="age-extra-info" style="margin-top:5px;">
                Gõ <b>năm sinh</b> (vd: 2005), <b>tuổi</b> (vd: 21 hoặc 22), hoặc <b>tên Can Chi</b> (vd: ất dậu, dậu) để tính ngay tuổi dương, tuổi mụ và cả các thế hệ lớn hơn.
              </div>
            </div>
          </div>
        </div>
        <div class="age-section-card">
          <div class="age-section-title">
            <span>Tra nhanh theo 12 Con Giáp</span>
            <span>Chạm để xem các tuổi</span>
          </div>
          <div class="zodiac-grid">${chiGrid}</div>
        </div>
      `;

      elAgeResults.querySelectorAll(".zodiac-tile").forEach((btn) => {
        btn.addEventListener("click", () => {
          elAgeInput.value = btn.dataset.chi;
          renderAgeResults();
        });
      });
    }

    function renderAgeResults() {
      const raw = (elAgeInput.value || "").trim().normalize("NFC");
      elBtnAgeClear.style.display = raw ? "block" : "none";
      updateRefHeader();

      if (!raw) {
        renderAgeHome();
        return;
      }

      // 1. Nếu là số (năm sinh hoặc số tuổi)
      const cleanNum = raw.replace(/\s*(tuổi|tuoi|t|nam|năm)\s*/gi, "").trim();
      if (/^-?\d{1,4}$/.test(cleanNum)) {
        const num = parseInt(cleanNum, 10);
        if (cleanNum.length >= 4 || num >= 1800) {
          renderYearDetail(num);
          return;
        }
        if (num >= 0 && num <= 150) {
          renderAgeNumber(num);
          return;
        }
      }

      // 2. Nếu gõ chữ Hán Can Chi (vd: 乙酉) hoặc tên tiếng Việt (vd: ất dậu, at dau, dậu, gà...)
      const qAscii = toAscii(raw);
      const qNorm = normNfc(raw);

      const exact = HOA_GIAP.filter((hg) => hg.han === raw || hg.ascii === qAscii);
      if (exact.length > 0) {
        renderCanChiMatches(exact);
        return;
      }

      const partial = HOA_GIAP.filter((hg) =>
        hg.ascii.includes(qAscii) ||
        toAscii(hg.animal) === qAscii ||
        normNfc(hg.viet).includes(qNorm)
      );
      if (partial.length > 0) {
        renderCanChiMatches(partial);
        return;
      }

      elAgeResults.innerHTML = `<div class="empty-hint">Không nhận ra năm sinh, tuổi hoặc Can Chi "${escHtml(raw)}". Thử nhập ví dụ: <b>2005</b>, <b>22</b>, <b>ất dậu</b>, hoặc <b>dậu</b>.</div>`;
    }

    elAgeInput.addEventListener("input", renderAgeResults);
    elBtnAgeClear.addEventListener("click", () => {
      elAgeInput.value = "";
      renderAgeResults();
      elAgeInput.focus();
    });
    document.getElementById("btnYearPrev").addEventListener("click", () => {
      refYear -= 1;
      renderAgeResults();
    });
    document.getElementById("btnYearNext").addEventListener("click", () => {
      refYear += 1;
      renderAgeResults();
    });
    document.getElementById("ageQuickChips").addEventListener("click", (ev) => {
      const chip = ev.target.closest(".qchip");
      if (!chip) return;
      elAgeInput.value = chip.dataset.q;
      renderAgeResults();
    });

    openAgeWithQuery = (val) => {
      setMode("age");
      elAgeInput.value = val || "";
      renderAgeResults();
    };

    renderAgeResults();
  }

  initAgeCalculator();
  initData();
})();
