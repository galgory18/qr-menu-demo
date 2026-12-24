/* Salt & Wave Roastery — multilingual QR menu demo (static site logic) */
(function () {
  "use strict";

  var I18N = window.I18N;
  var MENU = window.MENU;
  var CATEGORIES = window.CATEGORIES;
  var ALLERGEN_ICONS = window.ALLERGEN_ICONS;
  var CATEGORY_ICONS = window.CATEGORY_ICONS;
  var OPTION_PRICES = window.OPTION_PRICES;
  var LANGS = window.LANGS;

  var currentLang = "ko";
  var openSheetItemId = null;
  var sheetState = null;
  var sheetReturnFocus = null;
  var dialogState = null;
  var dialogReturnFocus = null;
  var toastTimer = null;

  var KMONG_URL = "https://kmong.com/gig/977113";

  var LINK_MODAL = {
    booking: { icon: "i-calendar", titleKey: "modal_booking_title", bodyKey: "modal_booking_body" },
    passorder: { icon: "i-bag", titleKey: "modal_passorder_title", bodyKey: "modal_passorder_body" },
    phone: { icon: "i-phone", titleKey: "modal_phone_title", bodyKey: "modal_phone_body" },
    map: { icon: "i-pin", titleKey: "modal_map_title", bodyKey: "modal_map_body" },
    instagram: { icon: "i-instagram", titleKey: "modal_instagram_title", bodyKey: "modal_instagram_body" }
  };

  function t(key) {
    var d = I18N[currentLang] || I18N.ko;
    if (d[key] !== undefined) return d[key];
    if (I18N.ko[key] !== undefined) return I18N.ko[key];
    return key;
  }

  function fmtPrice(n) {
    var d = I18N[currentLang] || I18N.ko;
    return d.currency_prefix + Number(n).toLocaleString("en-US") + d.currency_suffix;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function $(id) { return document.getElementById(id); }

  /* ---------- Language ---------- */
  function pickInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase();
    if (q) {
      if (q.indexOf("ko") === 0) return "ko";
      if (q.indexOf("en") === 0) return "en";
      if (q.indexOf("ja") === 0) return "ja";
      if (q.indexOf("zh") === 0) return "zh";
    }
    try {
      var saved = window.localStorage.getItem("saltwave_lang");
      if (saved && I18N[saved]) return saved;
    } catch (e) { /* ignore */ }
    var nav = (navigator.language || "ko").toLowerCase();
    if (nav.indexOf("ko") === 0) return "ko";
    if (nav.indexOf("ja") === 0) return "ja";
    if (nav.indexOf("zh") === 0) return "zh";
    if (nav.indexOf("en") === 0) return "en";
    return "ko";
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = "ko";
    currentLang = lang;
    var html = document.documentElement;
    html.lang = t("meta_htmlLang");
    document.title = t("meta_title");
    var desc = $("metaDesc");
    if (desc) desc.setAttribute("content", t("meta_desc"));
    var ogt = $("ogTitle");
    if (ogt) ogt.setAttribute("content", t("meta_title"));
    var ogd = $("ogDesc");
    if (ogd) ogd.setAttribute("content", t("meta_desc"));

    var i18nNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < i18nNodes.length; i++) {
      var el = i18nNodes[i];
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (typeof val === "string") el.textContent = val;
    }
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var an = ariaNodes[j];
      an.setAttribute("aria-label", t(an.getAttribute("data-i18n-aria")));
    }
    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var a = 0; a < altNodes.length; a++) {
      var al = altNodes[a];
      al.setAttribute("alt", t(al.getAttribute("data-i18n-alt")));
    }

    var heroImg = $("heroImg");
    if (heroImg) heroImg.alt = t("brand_name") + " — " + t("brand_sub");

    var langBtns = document.querySelectorAll("#langSwitch .lang-btn");
    for (var k = 0; k < langBtns.length; k++) {
      var b = langBtns[k];
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    }

    renderCategoryNav(currentCategoryId());
    renderMenu();
    if (openSheetItemId) renderSheet();
    if (dialogState) renderDialog();

    try { window.localStorage.setItem("saltwave_lang", lang); } catch (e) { /* ignore */ }
    try {
      var url = new URL(window.location.href);
      if (lang === "ko") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (e) { /* ignore */ }
  }

  /* ---------- Category nav ---------- */
  function renderCategoryNav(activeId) {
    var inner = $("catNavInner");
    if (!inner) return;
    var counts = {};
    MENU.forEach(function (m) { counts[m.cat] = (counts[m.cat] || 0) + 1; });
    inner.innerHTML = CATEGORIES.map(function (c) {
      return '<button type="button" class="chip" data-target="cat-' + c.id + '" aria-current="' +
        (activeId === c.id ? "true" : "false") + '">' + CATEGORY_ICONS[c.id] +
        "<span>" + esc(t(c.nameKey)) + "</span>" +
        '<span class="chip-count">' + counts[c.id] + "</span></button>";
    }).join("");
  }

  function setActiveChip(id) {
    var chips = document.querySelectorAll("#catNavInner .chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-current", chips[i].getAttribute("data-target") === "cat-" + id ? "true" : "false");
    }
  }

  function currentCategoryId() {
    var blocks = document.querySelectorAll(".cat-block");
    if (!blocks.length) return null;
    var threshold = 58 + 58 + 16;
    var active = blocks[0].id;
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i].getBoundingClientRect().top <= threshold) active = blocks[i].id;
    }
    return active.replace(/^cat-/, "");
  }

  var scrollRaf = null;
  function onScroll() {
    if (scrollRaf) return;
    scrollRaf = window.requestAnimationFrame(function () {
      scrollRaf = null;
      var id = currentCategoryId();
      if (id) setActiveChip(id);
    });
  }

  /* ---------- Menu rendering ---------- */
  function allergenMiniHtml(item) {
    if (!item.allergens.length) return "";
    return '<span class="menu-allergens">' + item.allergens.map(function (a) {
      var label = esc(t("allergen_" + a));
      return '<span title="' + label + '" aria-label="' + label + '">' + ALLERGEN_ICONS[a] + "</span>";
    }).join("") + "</span>";
  }

  function renderMenu() {
    var root = $("menuRoot");
    if (!root) return;
    var html = "";
    CATEGORIES.forEach(function (cat) {
      var items = MENU.filter(function (m) { return m.cat === cat.id; });
      html += '<section class="cat-block" id="cat-' + cat.id + '" aria-labelledby="catTitle-' + cat.id + '">' +
        '<div class="cat-head">' +
          '<span class="cat-ico">' + CATEGORY_ICONS[cat.id] + "</span>" +
          '<div class="cat-name-wrap">' +
            '<h3 class="cat-name" id="catTitle-' + cat.id + '">' + esc(t(cat.nameKey)) + "</h3>" +
            '<span class="cat-sub">' + esc(t(cat.subKey)) + "</span>" +
          "</div>" +
          '<span class="cat-count">' + items.length + "</span>" +
        "</div>" +
        '<div class="menu-grid">';
      items.forEach(function (m) {
        var name = m.name[currentLang];
        var desc = m.desc[currentLang];
        var badges = m.badges.map(function (b) {
          return '<span class="badge badge-' + b + '">' + esc(t("badge_" + b)) + "</span>";
        }).join("");
        html += '<button type="button" class="menu-card" data-id="' + m.id + '" aria-haspopup="dialog">' +
          '<span class="menu-thumb">' +
            '<img src="assets/img/' + m.img + '-450.webp" srcset="assets/img/' + m.img + '-450.webp 450w, assets/img/' + m.img + '-900.webp 900w" sizes="112px" alt="' + esc(name) + '" loading="lazy" decoding="async">' +
          "</span>" +
          '<span class="menu-info">' +
            '<span class="menu-badges">' + badges + "</span>" +
            '<span class="menu-name">' + esc(name) + "</span>" +
            '<span class="menu-desc">' + esc(desc) + "</span>" +
            '<span class="menu-foot">' +
              '<span class="menu-price">' + esc(fmtPrice(m.price)) + "</span>" +
              allergenMiniHtml(m) +
            "</span>" +
          "</span>" +
        "</button>";
      });
      html += "</div></section>";
    });
    root.innerHTML = html;
  }

  /* ---------- Detail sheet ---------- */
  function openSheet(id) {
    var item = MENU.filter(function (m) { return m.id === id; })[0];
    if (!item) return;
    sheetReturnFocus = document.activeElement;
    openSheetItemId = id;
    sheetState = {
      temp: item.options.temp ? "hot" : (item.options.tempFixed || null),
      decaf: false,
      shot: false,
      grind: item.options.grind ? "whole" : null
    };
    renderSheet();
    var ov = $("sheetOverlay");
    ov.hidden = false;
    document.body.style.overflow = "hidden";
    var sheet = $("sheet");
    if (sheet) sheet.scrollTop = 0;
    window.setTimeout(function () { var c = $("sheetClose"); if (c) c.focus(); }, 40);
  }

  function closeSheet() {
    var ov = $("sheetOverlay");
    if (!ov || ov.hidden) return;
    ov.hidden = true;
    openSheetItemId = null;
    sheetState = null;
    if ($("modalOverlay") && $("modalOverlay").hidden) document.body.style.overflow = "";
    if (sheetReturnFocus && sheetReturnFocus.focus) { try { sheetReturnFocus.focus(); } catch (e) {} }
    sheetReturnFocus = null;
  }

  function sheetTotal(item) {
    var total = item.price;
    if (sheetState && sheetState.decaf) total += OPTION_PRICES.decaf;
    if (sheetState && sheetState.shot) total += OPTION_PRICES.shot;
    return total;
  }

  function optChip(opt, val, label, pressed, addPrice) {
    return '<button type="button" class="opt-chip" data-opt="' + opt + '" data-val="' + val + '" aria-pressed="' +
      (pressed ? "true" : "false") + '">' + esc(label) +
      (addPrice ? '<span class="add">+' + esc(fmtPrice(addPrice)) + "</span>" : "") + "</button>";
  }

  function renderSheet() {
    var item = MENU.filter(function (m) { return m.id === openSheetItemId; })[0];
    if (!item || !sheetState) return;
    var name = item.name[currentLang];
    var desc = item.desc[currentLang];
    var badges = item.badges.map(function (b) {
      return '<span class="badge badge-' + b + '">' + esc(t("badge_" + b)) + "</span>";
    }).join("");

    var allergensHtml = item.allergens.length
      ? item.allergens.map(function (a) {
          return '<span class="allergen-chip">' + ALLERGEN_ICONS[a] + "<span>" + esc(t("allergen_" + a)) + "</span></span>";
        }).join("")
      : '<span class="allergen-chip none"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg><span>' + esc(t("allergen_none")) + "</span></span>";

    var optHtml = "";
    var hasTemp = item.options.temp || item.options.tempFixed;
    var hasExtra = item.options.decaf || item.options.shot;
    var hasGrind = !!item.options.grind;
    if (hasTemp) {
      optHtml += '<div class="opt-group-label">' + esc(t("opt_temp")) + "</div><div class=\"opt-group\">";
      if (item.options.temp) {
        optHtml += optChip("temp", "hot", t("opt_hot"), sheetState.temp === "hot", 0);
        optHtml += optChip("temp", "iced", t("opt_iced"), sheetState.temp === "iced", 0);
      } else {
        optHtml += '<span class="opt-chip static">' + esc(t("opt_iced_only")) + "</span>";
      }
      optHtml += "</div>";
    }
    if (hasExtra) {
      optHtml += '<div class="opt-group-label">' + esc(t("opt_extra")) + "</div><div class=\"opt-group\">";
      if (item.options.decaf) optHtml += optChip("decaf", "toggle", t("opt_decaf"), sheetState.decaf, OPTION_PRICES.decaf);
      if (item.options.shot) optHtml += optChip("shot", "toggle", t("opt_shot"), sheetState.shot, OPTION_PRICES.shot);
      optHtml += "</div>";
    }
    if (hasGrind) {
      optHtml += '<div class="opt-group-label">' + esc(t("opt_grind")) + "</div><div class=\"opt-group\">";
      optHtml += optChip("grind", "whole", t("opt_whole"), sheetState.grind === "whole", 0);
      optHtml += optChip("grind", "ground", t("opt_ground"), sheetState.grind === "ground", 0);
      optHtml += "</div>";
    }

    var optionsBlock = (hasTemp || hasExtra || hasGrind)
      ? '<div class="sheet-section-label">' + esc(t("sheet_options")) + "</div>" + optHtml
      : '<div class="sheet-section-label">' + esc(t("sheet_options")) + '</div><p class="opt-none">' + esc(t("opt_none")) + "</p>";

    var body = $("sheetBody");
    body.innerHTML =
      '<div class="sheet-hero">' +
        '<img src="assets/img/' + item.img + '-900.webp" alt="' + esc(name) + '" width="900" height="675">' +
        '<span class="sheet-handle" aria-hidden="true"></span>' +
      "</div>" +
      '<div class="sheet-body">' +
        '<div class="sheet-notice" id="sheetPreviewNotice" role="note"><svg aria-hidden="true"><use href="#i-info"/></svg><span>' + esc(t("sheet_preview_notice")) + "</span></div>" +
        '<div class="sheet-badges">' + badges + "</div>" +
        '<h2 class="sheet-title" id="sheetTitle">' + esc(name) + "</h2>" +
        '<p class="sheet-desc">' + esc(desc) + "</p>" +
        '<div class="sheet-price-row"><span class="sheet-price" id="sheetBasePrice">' + esc(fmtPrice(item.price)) + "</span><span class=\"sheet-unit\">KRW</span></div>" +
        '<div class="sheet-section-label">' + esc(t("sheet_allergens")) + "</div>" +
        '<div class="allergen-list">' + allergensHtml + "</div>" +
        '<p class="sheet-disclaimer">' + esc(t("allergen_disclaimer")) + "</p>" +
        optionsBlock +
        '<div class="sheet-total"><span>' + esc(t("sheet_total")) + '</span><strong id="sheetTotalPrice">' + esc(fmtPrice(sheetTotal(item))) + "</strong></div>" +
        '<p class="sheet-note">' + esc(t("sheet_note")) + "</p>" +
      "</div>";
  }

  function onSheetBodyClick(e) {
    var chip = e.target.closest ? e.target.closest(".opt-chip[data-opt]") : null;
    if (!chip || !openSheetItemId || !sheetState) return;
    var item = MENU.filter(function (m) { return m.id === openSheetItemId; })[0];
    var opt = chip.getAttribute("data-opt");
    var val = chip.getAttribute("data-val");
    if (opt === "temp" && item.options.temp) sheetState.temp = val;
    else if (opt === "decaf" && item.options.decaf) sheetState.decaf = !sheetState.decaf;
    else if (opt === "shot" && item.options.shot) sheetState.shot = !sheetState.shot;
    else if (opt === "grind" && item.options.grind) sheetState.grind = val;

    var chips = document.querySelectorAll("#sheetBody .opt-chip[data-opt]");
    for (var i = 0; i < chips.length; i++) {
      var c = chips[i];
      var o = c.getAttribute("data-opt");
      var v = c.getAttribute("data-val");
      var pressed = false;
      if (o === "temp") pressed = sheetState.temp === v;
      else if (o === "decaf") pressed = !!sheetState.decaf;
      else if (o === "shot") pressed = !!sheetState.shot;
      else if (o === "grind") pressed = sheetState.grind === v;
      c.setAttribute("aria-pressed", pressed ? "true" : "false");
    }
    var totalEl = $("sheetTotalPrice");
    if (totalEl) totalEl.textContent = fmtPrice(sheetTotal(item));
  }

  /* ---------- Info dialog ---------- */
  function openDialog(state) {
    dialogReturnFocus = document.activeElement;
    dialogState = state;
    renderDialog();
    var ov = $("modalOverlay");
    ov.hidden = false;
    ov.classList.add("center");
    document.body.style.overflow = "hidden";
    window.setTimeout(function () { var c = $("dialogClose"); if (c) c.focus(); }, 40);
  }

  function closeDialog() {
    var ov = $("modalOverlay");
    if (!ov || ov.hidden) return;
    ov.hidden = true;
    dialogState = null;
    if ($("sheetOverlay") && $("sheetOverlay").hidden) document.body.style.overflow = "";
    if (dialogReturnFocus && dialogReturnFocus.focus) { try { dialogReturnFocus.focus(); } catch (e) {} }
    dialogReturnFocus = null;
  }

  function tierHtml(nameKey, priceKey, daysKey, revKey, descKey, badgeKey) {
    var badge = badgeKey ? '<em class="tier-badge">' + esc(t(badgeKey)) + "</em>" : "";
    return '<div class="tier' + (badgeKey ? " tier-reco" : "") + '">' +
      '<div class="tier-head"><strong class="tier-name">' + esc(t(nameKey)) + badge + "</strong>" +
        '<span class="tier-price">' + esc(t(priceKey)) + "</span></div>" +
      '<div class="tier-meta"><span class="tier-days">' + esc(t(daysKey)) + '</span><span class="tier-rev">' + esc(t(revKey)) + '</span><span class="tier-desc">' + esc(t(descKey)) + "</span></div>" +
    "</div>";
  }

  function renderDialog() {
    if (!dialogState) return;
    var ico = $("dialogIco");
    var title = $("dialogTitle");
    var body = $("dialogBody");
    if (dialogState.type === "kmong") {
      ico.innerHTML = '<svg aria-hidden="true"><use href="#i-gift"/></svg>';
      title.textContent = t("kmong_modal_title");
      var items = t("kmong_modal_items");
      var list = Array.isArray(items) ? items : [];
      var tiers = '<div class="tiers">' +
        '<div class="tiers-label">' + esc(t("kmong_tiers_label")) + "</div>" +
        tierHtml("kmong_tier_basic_name", "kmong_tier_basic_price", "kmong_tier_basic_days", "kmong_tier_basic_rev", "kmong_tier_basic_desc", null) +
        tierHtml("kmong_tier_standard_name", "kmong_tier_standard_price", "kmong_tier_standard_days", "kmong_tier_standard_rev", "kmong_tier_standard_desc", "kmong_tier_standard_badge") +
        tierHtml("kmong_tier_premium_name", "kmong_tier_premium_price", "kmong_tier_premium_days", "kmong_tier_premium_rev", "kmong_tier_premium_desc", null) +
        '<p class="tiers-note">' + esc(t("kmong_price_note")) + "</p>" +
      "</div>";
      var cond = '<div class="kmong-cond">' +
        '<div class="kmong-cond-title">' + esc(t("kmong_cond_title")) + "</div>" +
        '<dl class="kmong-cond-list">' +
          "<div><dt>" + esc(t("kmong_cond_rev_label")) + "</dt><dd>" + esc(t("kmong_cond_rev_val")) + "</dd></div>" +
          "<div><dt>" + esc(t("kmong_cond_edit_label")) + "</dt><dd>" + esc(t("kmong_cond_edit_val")) + "</dd></div>" +
          "<div><dt>" + esc(t("kmong_cond_fee_label")) + "</dt><dd>" + esc(t("kmong_cond_fee_val")) + "</dd></div>" +
        "</dl></div>";
      body.innerHTML = tiers + cond + '<ul class="kmong-items">' + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
        '</ul><p class="kfoot">' + esc(t("kmong_modal_footer")) + "</p>" +
        '<div class="kmong-copy-row"><button type="button" class="dialog-back" id="kmongCopyBtn" data-action="inquire">' + esc(t("kmong_inquiry_copy_cta")) + "</button></div>" +
        '<div class="dialog-cta-bar">' +
          '<p class="kmong-stage-note" id="kmongStageNote" role="note"><svg aria-hidden="true"><use href="#i-info"/></svg><span>' + esc(t("kmong_live_notice")) + "</span></p>" +
          '<a class="dialog-cta" id="kmongInquiryBtn" href="' + KMONG_URL + '" target="_blank" rel="noopener noreferrer">' +
          '<svg aria-hidden="true"><use href="#i-external"/></svg><span>' + esc(t("kmong_inquiry_cta")) + "</span></a></div>";
    } else if (dialogState.type === "inquiry") {
      ico.innerHTML = '<svg aria-hidden="true"><use href="#i-external"/></svg>';
      title.textContent = t("kmong_inquiry_title");
      body.innerHTML = '<div class="inq-notice" id="inqStageNotice" role="note"><svg aria-hidden="true"><use href="#i-info"/></svg><span>' + esc(t("kmong_live_notice")) + "</span></div>" +
        "<p>" + esc(t("kmong_inquiry_body")) + "</p>" +
        '<div class="inq-actions">' +
          '<a class="dialog-cta" id="kmongInquiryOpen" href="' + KMONG_URL + '" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#i-external"/></svg><span>' + esc(t("kmong_inquiry_cta")) + "</span></a>" +
          '<button type="button" class="dialog-cta secondary" data-action="copy-msg"><svg aria-hidden="true"><use href="#i-copy"/></svg><span>' + esc(t("kmong_inquiry_copy_msg")) + "</span></button>" +
          '<button type="button" class="dialog-cta secondary" data-action="copy-link"><svg aria-hidden="true"><use href="#i-link"/></svg><span>' + esc(t("kmong_inquiry_copy_link")) + "</span></button>" +
          '<button type="button" class="dialog-back" data-action="back">' + esc(t("kmong_inquiry_back")) + "</button>" +
        "</div>";
    } else {
      var cfg = LINK_MODAL[dialogState.key] || LINK_MODAL.booking;
      ico.innerHTML = '<svg aria-hidden="true"><use href="#' + cfg.icon + '"/></svg>';
      title.textContent = t(cfg.titleKey);
      body.innerHTML = "<p>" + esc(t(cfg.bodyKey)) + "</p>";
    }
  }

  function onDialogBodyClick(e) {
    var el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el || !dialogState) return;
    var action = el.getAttribute("data-action");
    if (action === "inquire") {
      dialogState = { type: "inquiry" };
      renderDialog();
      var first = document.querySelector('#dialogBody [data-action="copy-msg"]');
      if (first) first.focus();
    } else if (action === "back") {
      dialogState = { type: "kmong" };
      renderDialog();
    } else if (action === "copy-msg") {
      copyText(t("kmong_inquiry_template")).then(function (ok) {
        showToast(ok ? t("kmong_inquiry_copied_msg") : t("wifi_copy_fail"));
      });
    } else if (action === "copy-link") {
      var code = $("pageUrl");
      var text = code ? code.textContent.trim() : window.location.href;
      copyText(text).then(function (ok) {
        showToast(ok ? t("kmong_inquiry_copied_link") : t("wifi_copy_fail"));
      });
    }
  }

  /* ---------- Copy & toast ---------- */
  function showToast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, function () {
          resolve(fallbackCopy(text));
        });
      } else {
        resolve(fallbackCopy(text));
      }
    });
  }

  function onWifiCopy() {
    var text = "SSID: SaltWave_Guest / PW: wave2026";
    copyText(text).then(function (ok) {
      showToast(ok ? t("wifi_copied") : t("wifi_copy_fail"));
    });
  }

  function onLinkCopy() {
    var code = $("pageUrl");
    var text = code ? code.textContent.trim() : window.location.href;
    copyText(text).then(function (ok) {
      if (ok) showToast(t("footer_link_copied"));
      else showToast(t("wifi_copy_fail"));
    });
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    var langSwitch = $("langSwitch");
    if (langSwitch) {
      langSwitch.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest(".lang-btn") : null;
        if (btn) applyLanguage(btn.getAttribute("data-lang"));
      });
    }

    var catNav = $("catNavInner");
    if (catNav) {
      catNav.addEventListener("click", function (e) {
        var chip = e.target.closest ? e.target.closest(".chip") : null;
        if (!chip) return;
        var target = document.getElementById(chip.getAttribute("data-target"));
        if (!target) return;
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        setActiveChip(chip.getAttribute("data-target").replace(/^cat-/, ""));
        var innerRect = catNav.getBoundingClientRect();
        var r = chip.getBoundingClientRect();
        if (r.left < innerRect.left || r.right > innerRect.right) {
          catNav.scrollLeft += (r.left - innerRect.left) - 16;
        }
      });
    }

    var menuRoot = $("menuRoot");
    if (menuRoot) {
      menuRoot.addEventListener("click", function (e) {
        var card = e.target.closest ? e.target.closest(".menu-card") : null;
        if (card) openSheet(card.getAttribute("data-id"));
      });
    }

    var sheetOverlay = $("sheetOverlay");
    if (sheetOverlay) {
      sheetOverlay.addEventListener("click", function (e) {
        if (e.target === sheetOverlay) closeSheet();
      });
    }
    var sheetClose = $("sheetClose");
    if (sheetClose) sheetClose.addEventListener("click", closeSheet);
    var sheetBody = $("sheetBody");
    if (sheetBody) sheetBody.addEventListener("click", onSheetBodyClick);

    var modalOverlay = $("modalOverlay");
    if (modalOverlay) {
      modalOverlay.addEventListener("click", function (e) {
        if (e.target === modalOverlay) closeDialog();
      });
    }
    var dialogClose = $("dialogClose");
    if (dialogClose) dialogClose.addEventListener("click", closeDialog);
    var dialogOk = $("dialogOk");
    if (dialogOk) dialogOk.addEventListener("click", closeDialog);
    var dialogBody = $("dialogBody");
    if (dialogBody) dialogBody.addEventListener("click", onDialogBodyClick);

    var linkBtns = document.querySelectorAll(".link-btn[data-link]");
    for (var i = 0; i < linkBtns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          openDialog({ type: "link", key: btn.getAttribute("data-link") });
        });
      })(linkBtns[i]);
    }

    var kmongBtn = $("kmongBtn");
    if (kmongBtn) kmongBtn.addEventListener("click", function () { openDialog({ type: "kmong" }); });

    var wifiCopy = $("wifiCopy");
    if (wifiCopy) wifiCopy.addEventListener("click", onWifiCopy);
    var copyLink = $("copyLink");
    if (copyLink) copyLink.addEventListener("click", onLinkCopy);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (modalOverlay && !modalOverlay.hidden) closeDialog();
        else if (sheetOverlay && !sheetOverlay.hidden) closeSheet();
      }
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindEvents();
    applyLanguage(pickInitialLang());
    onScroll();
  });
})();
