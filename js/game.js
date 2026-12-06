(() => {
  // ============================================================
  // 3. GAME STATE & PERSISTENCE
  // ============================================================
  const SAVE_KEY = "warung_pojok_save_v1";

  const state = {
    day: 1,
    money: 30000,
    clockMinutes: 7 * 60, // 07:00 to 21:00 (14 hours = 840 game mins)
    running: false,
    paused: false,
    dayEnded: false,
    stock: { mie: 8, teh: 8, kopi: 8, kerupuk: 8, telur: 6, chiki: 8 },
    upgrades: { lamp: 0, fridge: 0, shelf: 0, catbowl: 0, supplier: 0, promo: 0 },
    currentCustomer: null,
    customerQueue: [], // waiting customers (max 2)
    tray: [], // array of product ids
    arrivalTimer: 1.2,
    dayStats: {
      served: 0,
      missed: 0,
      revenue: 0,
      cost: 0
    },
    weekStats: {
      totalServed: 0,
      totalRevenue: 0,
      starSum: 0,
      daysCompleted: 0
    },
    endingShown: false,
    pettedCurrentCat: false,
    skyMode: "auto", // "auto" | "night" | "day"
    freezeTime: false
  };

  let mainInterval = null;
  let lastTick = 0;
  let customerUidCounter = 0;

  function saveProgress() {
    try {
      const payload = {
        day: state.day,
        money: state.money,
        stock: state.stock,
        upgrades: state.upgrades,
        weekStats: state.weekStats,
        endingShown: state.endingShown
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function loadSavedProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function formatRp(num) {
    return "Rp " + Math.max(0, Math.round(num)).toLocaleString("id-ID");
  }

  function normalizeUpgrades(raw) {
    const base = { lamp: 0, fridge: 0, shelf: 0, catbowl: 0, supplier: 0, promo: 0 };
    if (!raw || typeof raw !== "object") return base;
    Object.keys(base).forEach((k) => {
      const val = raw[k];
      if (typeof val === "boolean") {
        base[k] = val ? 1 : 0;
      } else if (typeof val === "number" && Number.isFinite(val)) {
        base[k] = Math.max(0, Math.min(3, Math.floor(val)));
      }
    });
    return base;
  }

  function getUpgradeLevel(id) {
    const val = state.upgrades[id];
    if (typeof val === "boolean") return val ? 1 : 0;
    return Math.max(0, Math.min(3, Number(val) || 0));
  }

  function getWarungRank() {
    const totalLv = Object.keys(state.upgrades).reduce((sum, k) => sum + getUpgradeLevel(k), 0);
    if (totalLv >= 18) return "Warung Legenda Komplek";
    if (totalLv >= 13) return "Warung Favorit Komplek";
    if (totalLv >= 8) return "Warung Andalan";
    if (totalLv >= 4) return "Warung Rame";
    return "Warung Pemula";
  }

  function getMaxStock() {
    return [9, 12, 16, 22][getUpgradeLevel("shelf")];
  }

  function getSellPrice(prod) {
    let p = prod.price;
    if (prod.cat === "drink") {
      p += [0, 1000, 2500, 4500][getUpgradeLevel("fridge")];
    }
    return p;
  }

  function getRestockCost(prod) {
    const disc = [0, 0.1, 0.2, 0.3][getUpgradeLevel("supplier")];
    return Math.max(500, Math.round((prod.cost * (1 - disc)) / 50) * 50);
  }

  const MAX_QUEUE_WAIT = 2; // 1 di depan meja + maks 2 mengantre = 3 total

  function getCurrentDayName() {
    return DAY_NAMES[(state.day - 1) % DAY_NAMES.length];
  }

  function getCurrentDayEvent() {
    return DAY_EVENTS[(state.day - 1) % DAY_EVENTS.length];
  }

  function getNextArrivalInterval() {
    const base = 8.5 + Math.random() * 3.0; // 8.5 - 11.5 detik
    const promoMult = [1.0, 0.8, 0.65, 0.5][getUpgradeLevel("promo")];
    const dayMult = getCurrentDayEvent().speedMult || 1.0;
    return Number((base * promoMult * dayMult).toFixed(2));
  }

  // ============================================================
  // 4. DOM ELEMENTS
  // ============================================================
  const el = {
    hudDay: document.getElementById("hud-day"),
    hudClock: document.getElementById("hud-clock"),
    hudPhaseIcon: document.getElementById("hud-phase-icon"),
    hudMoney: document.getElementById("hud-money"),
    hudServed: document.getElementById("hud-served"),
    shopBadge: document.getElementById("shop-badge"),
    timeTint: document.getElementById("time-tint"),
    bgWarungNight: document.getElementById("bg-warung-night-img"),
    fgCounterNight: document.getElementById("fg-counter-night-img"),
    btnDebug: document.getElementById("btn-debug"),
    panelDebug: document.getElementById("panel-debug"),
    btnCloseDebug: document.getElementById("btn-close-debug"),
    dbgTimeMorning: document.getElementById("dbg-time-morning"),
    dbgTimeSunset: document.getElementById("dbg-time-sunset"),
    dbgTimeNight: document.getElementById("dbg-time-night"),
    dbgTimeAuto: document.getElementById("dbg-time-auto"),
    dbgFreezeTime: document.getElementById("dbg-freeze-time"),
    dbgEndDay: document.getElementById("dbg-end-day"),
    dbgSpawnIbu: document.getElementById("dbg-spawn-ibu"),
    dbgSpawnBocil: document.getElementById("dbg-spawn-bocil"),
    dbgSpawnOjol: document.getElementById("dbg-spawn-ojol"),
    dbgSpawnKucing: document.getElementById("dbg-spawn-kucing"),
    dbgSpawnPakrt: document.getElementById("dbg-spawn-pakrt"),
    dbgSpawnKost: document.getElementById("dbg-spawn-kost"),
    dbgAddMoney: document.getElementById("dbg-add-money"),
    dbgFillStock: document.getElementById("dbg-fill-stock"),
    dbgUnlockAll: document.getElementById("dbg-unlock-all"),
    dbgEndingLegend: document.getElementById("dbg-ending-legend"),
    dbgEndingTrusted: document.getElementById("dbg-ending-trusted"),
    dbgEndingCozy: document.getElementById("dbg-ending-cozy"),
    lampOverlay: document.getElementById("lamp-overlay"),
    stageUpgrades: document.getElementById("stage-upgrades"),
    toastBox: document.getElementById("toast-box"),
    fxLayer: document.getElementById("fx-layer"),

    orderArea: document.getElementById("order-area"),
    custName: document.getElementById("cust-name"),
    custRole: document.getElementById("cust-role"),
    custMoodIcon: document.getElementById("cust-mood-icon"),
    patienceBar: document.getElementById("patience-bar"),
    custDialog: document.getElementById("cust-dialog"),
    orderItemsList: document.getElementById("order-items-list"),

    customerWrapper: document.getElementById("customer-wrapper"),
    customerSprite: document.getElementById("customer-sprite"),
    btnPetCat: document.getElementById("btn-pet-cat"),
    waitingBanner: document.getElementById("waiting-banner"),
    queueStage: document.getElementById("queue-stage"),

    traySlots: document.getElementById("tray-slots"),
    trayTotalPrice: document.getElementById("tray-total-price"),
    btnServe: document.getElementById("btn-serve"),
    btnClearTray: document.getElementById("btn-clear-tray"),
    shelfGrid: document.getElementById("shelf-grid"),

    modalStart: document.getElementById("modal-start"),
    btnStartGame: document.getElementById("btn-start-game"),
    btnContinueGame: document.getElementById("btn-continue-game"),
    savedDayNum: document.getElementById("saved-day-num"),
    modalConfirmNew: document.getElementById("modal-confirm-new"),
    confirmNewDayNum: document.getElementById("confirm-new-day-num"),
    btnCancelNew: document.getElementById("btn-cancel-new"),
    btnConfirmNew: document.getElementById("btn-confirm-new"),
    btnSettings: document.getElementById("btn-settings"),
    modalSettings: document.getElementById("modal-settings"),
    btnCloseSettings: document.getElementById("btn-close-settings"),
    settingVolume: document.getElementById("setting-volume"),
    settingVolumeLabel: document.getElementById("setting-volume-label"),
    btnSettingMute: document.getElementById("btn-setting-mute"),
    btnToggleFullscreen: document.getElementById("btn-toggle-fullscreen"),
    btnOpenHowTo: document.getElementById("btn-open-howto"),
    modalHowTo: document.getElementById("modal-howto"),
    btnCloseHowTo: document.getElementById("btn-close-howto"),
    btnHowToPlayNow: document.getElementById("btn-howto-play-now"),
    btnBackHome: document.getElementById("btn-back-home"),

    modalShop: document.getElementById("modal-shop"),
    btnShop: document.getElementById("btn-shop"),
    btnCloseShop: document.getElementById("btn-close-shop"),
    shopMoneyDisplay: document.getElementById("shop-money-display"),
    tabRestock: document.getElementById("tab-restock"),
    tabUpgrades: document.getElementById("tab-upgrades"),
    panelRestock: document.getElementById("panel-restock"),
    panelUpgrades: document.getElementById("panel-upgrades"),
    shopRestockList: document.getElementById("shop-restock-list"),
    shopUpgradeList: document.getElementById("shop-upgrade-list"),
    btnRestockAll: document.getElementById("btn-restock-all"),

    modalRecap: document.getElementById("modal-recap"),
    recapTitle: document.getElementById("recap-title"),
    recapSubtitle: document.getElementById("recap-subtitle"),
    recapServed: document.getElementById("recap-served"),
    recapRevenue: document.getElementById("recap-revenue"),
    recapCost: document.getElementById("recap-cost"),
    recapMoney: document.getElementById("recap-money"),
    recapStars: document.getElementById("recap-stars"),
    recapNextNum: document.getElementById("recap-next-num"),
    btnRecapShop: document.getElementById("btn-recap-shop"),
    btnNextDay: document.getElementById("btn-next-day"),

    modalEnding: document.getElementById("modal-ending"),
    endingCg: document.getElementById("ending-cg"),
    endingCgDim: document.getElementById("ending-cg-dim"),
    endingCutscene: document.getElementById("ending-cutscene"),
    endingCutsceneBadge: document.getElementById("ending-cutscene-badge"),
    endingCutsceneTitle: document.getElementById("ending-cutscene-title"),
    btnEndingSkip: document.getElementById("btn-ending-skip"),
    endingDialogueBox: document.getElementById("ending-dialogue-box"),
    endingSpeakerAvatar: document.getElementById("ending-speaker-avatar"),
    endingSpeakerName: document.getElementById("ending-speaker-name"),
    endingSpeakerRole: document.getElementById("ending-speaker-role"),
    endingDialogueStep: document.getElementById("ending-dialogue-step"),
    endingDialogueText: document.getElementById("ending-dialogue-text"),
    endingDialogueHint: document.getElementById("ending-dialogue-hint"),
    endingShowcase: document.getElementById("ending-showcase"),
    endingSummary: document.getElementById("ending-summary"),
    endingBadge: document.getElementById("ending-badge"),
    endingTitle: document.getElementById("ending-title"),
    endingStory: document.getElementById("ending-story"),
    endingServed: document.getElementById("ending-served"),
    endingRevenue: document.getElementById("ending-revenue"),
    endingStars: document.getElementById("ending-stars"),
    endingRank: document.getElementById("ending-rank"),
    btnEndingReplay: document.getElementById("btn-ending-replay"),
    btnEndingHome: document.getElementById("btn-ending-home"),
    btnEndingEndless: document.getElementById("btn-ending-endless"),

    modalPause: document.getElementById("modal-pause"),
    btnPause: document.getElementById("btn-pause"),
    btnResume: document.getElementById("btn-resume"),
    btnAudio: document.getElementById("btn-audio"),
    iconAudioImg: document.getElementById("icon-audio-img")
  };

  // ============================================================
  // 5. VISUAL FX & TOASTS
  // ============================================================
  function showToast(msg, tone = "warm") {
    const div = document.createElement("div");
    const colors = tone === "good"
      ? "bg-[#2d6b43] border-[#8ce0a4] text-white"
      : tone === "warn"
        ? "bg-[#b54230] border-[#ffaea0] text-white"
        : "bg-[#4a2812]/95 border-[#d9a773] text-[#fff6e5]";
    div.className = `${colors} border text-xs font-extrabold px-3 py-1.5 rounded-xl shadow-lg transition-opacity duration-300`;
    div.textContent = msg;
    el.toastBox.appendChild(div);
    setTimeout(() => {
      div.style.opacity = "0";
      setTimeout(() => div.remove(), 320);
    }, 2100);
  }

  function spawnFloatingText(text, color = "#ffe57f", xPct = 50, yPct = 44, iconSrc = null) {
    const span = document.createElement("div");
    span.className = "floating-reward absolute flex items-center gap-1.5 font-black text-base sm:text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] whitespace-nowrap";
    span.style.left = xPct + "%";
    span.style.top = yPct + "%";
    span.style.color = color;
    if (iconSrc) {
      const img = document.createElement("img");
      img.src = iconSrc;
      img.alt = "";
      img.className = "w-5 h-5 ui-icon inline-block";
      span.appendChild(img);
    }
    span.appendChild(document.createTextNode(text));
    el.fxLayer.appendChild(span);
    setTimeout(() => span.remove(), 2250);
  }

  // ============================================================
  // 6. RENDERING UI
  // ============================================================
  function renderHud() {
    el.hudDay.textContent = `Hari ${state.day} • ${getCurrentDayName()}${state.day > 7 ? " ∞" : ""}`;
    el.hudMoney.textContent = formatRp(state.money);
    el.hudServed.textContent = `${state.dayStats.served} pelanggan`;
    el.shopMoneyDisplay.textContent = formatRp(state.money);

    // Cozy 1-hour display steps (e.g. 07:00 -> 08:00 -> 09:00 ... -> 21:00)
    const h = Math.floor(state.clockMinutes / 60);
    const m = 0;
    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");

    let phase = "Pagi";
    let iconKey = "sun";
    let tint = "rgba(255, 226, 155, 0.06)";
    let nightAlpha = 0;
    const lampLv = getUpgradeLevel("lamp");
    let lampOpacity = lampLv > 0 ? Math.min(0.35, 0.15 + lampLv * 0.06) : 0;

    if (h >= 11 && h < 15) {
      phase = "Siang";
      iconKey = "sun";
      tint = "rgba(255, 248, 220, 0.02)";
      nightAlpha = 0;
    } else if (h >= 15 && h < 18) {
      phase = "Sore";
      iconKey = "sunset";
      // Smooth golden-hour into twilight transition (16:30 to 18:00)
      const duskProgress = Math.max(0, Math.min(1, (state.clockMinutes - 16.5 * 60) / 90));
      tint = `rgba(235, 128, 52, ${(0.18 * (1 - duskProgress * 0.5)).toFixed(2)})`;
      nightAlpha = duskProgress * 0.65;
      lampOpacity = lampLv > 0 ? Math.min(0.55, 0.32 + lampLv * 0.08) : 0.15;
    } else if (h >= 18) {
      phase = "Malam";
      iconKey = "moon";
      const nightProgress = Math.max(0, Math.min(1, (state.clockMinutes - 18 * 60) / 35));
      tint = "rgba(18, 22, 48, 0.04)";
      nightAlpha = 0.65 + nightProgress * 0.35;
      lampOpacity = lampLv > 0 ? Math.min(0.75, 0.48 + lampLv * 0.09) : 0.2;
    }

    // Manual preview override if user toggles sky mode
    if (state.skyMode === "night") {
      nightAlpha = 1;
      tint = "rgba(18, 22, 48, 0.04)";
      iconKey = "moon";
      lampOpacity = lampLv > 0 ? Math.min(0.75, 0.48 + lampLv * 0.09) : 0.2;
    } else if (state.skyMode === "day") {
      nightAlpha = 0;
      tint = "rgba(255, 248, 220, 0.03)";
      iconKey = "sun";
    }

    el.hudClock.textContent = `${hh}:${mm} ${phase}`;
    if (el.hudPhaseIcon.dataset.iconKey !== iconKey) {
      el.hudPhaseIcon.src = ASSETS.ui[iconKey];
      el.hudPhaseIcon.dataset.iconKey = iconKey;
    }
    el.timeTint.style.background = tint;
    el.bgWarungNight.style.opacity = nightAlpha.toFixed(2);
    el.fgCounterNight.style.opacity = nightAlpha.toFixed(2);
    el.lampOverlay.style.opacity = String(lampOpacity);

    // Low stock warning badge
    const hasLowStock = PRODUCTS.some(p => (state.stock[p.id] || 0) <= 2);
    el.shopBadge.classList.toggle("hidden", !hasLowStock);

    // Stage upgrade badges
    el.stageUpgrades.innerHTML = "";
    UPGRADES.forEach(u => {
      const lv = getUpgradeLevel(u.id);
      if (lv > 0) {
        const curInfo = u.levels[lv - 1];
        const b = document.createElement("div");
        b.className = "bg-[#3a200e]/85 text-[#ffebb8] border border-[#d9a773]/50 text-xs font-extrabold px-2.5 py-1 rounded-full backdrop-blur-sm shadow flex items-center gap-1.5";
        b.innerHTML = `<img src="${u.iconImg}" alt="" class="w-4 h-4 ui-icon" /><span>${curInfo.name}</span><span class="text-[10px] bg-[#e59f24] text-[#3a200c] px-1.5 rounded-full font-black">Lv.${lv}</span>`;
        el.stageUpgrades.appendChild(b);
      }
    });
  }

  function renderShelves() {
    el.shelfGrid.innerHTML = "";
    const maxS = getMaxStock();
    PRODUCTS.forEach(prod => {
      const qty = state.stock[prod.id] || 0;
      const sellPrice = getSellPrice(prod);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = qty <= 0;
      btn.className = "shelf-btn relative rounded-2xl p-1.5 sm:p-2 flex flex-col items-center justify-between text-center cursor-pointer";
      btn.dataset.prodId = prod.id;

      const lowBadgeClass = qty === 0
        ? "bg-[#c94c38] text-white"
        : qty <= 2
          ? "bg-[#e59f24] text-[#3a200c]"
          : "bg-[#3c8c5c] text-white";

      btn.innerHTML = `
        <span class="hidden sm:inline-block absolute top-1 left-1.5 text-[10px] font-black text-[#8c5832]/80 bg-[#fff3dc] px-1.5 rounded">${prod.key}</span>
        <span class="absolute top-1 right-1.5 text-[10px] font-black px-1.5 py-0.5 rounded-full ${lowBadgeClass}">${qty}/${maxS}</span>
        <div class="h-12 w-full flex items-center justify-center">
          <img src="${prod.img}" alt="${prod.name}" class="max-h-full max-w-full object-contain item-shadow pointer-events-none" />
        </div>
        <div class="w-full leading-tight">
          <div class="text-[11px] sm:text-xs font-black text-[#4a2610] truncate">${prod.name}</div>
          <div class="text-[10px] sm:text-[11px] font-extrabold text-[#2e7348]">${formatRp(sellPrice)}</div>
        </div>
      `;

      btn.addEventListener("click", () => addToTray(prod.id));
      el.shelfGrid.appendChild(btn);
    });
  }

  function renderTray() {
    el.traySlots.innerHTML = "";
    let total = 0;

    if (state.tray.length === 0) {
      el.traySlots.innerHTML = "";
    } else {
      state.tray.forEach((pid, idx) => {
        const prod = PRODUCTS.find(p => p.id === pid);
        if (!prod) return;
        total += getSellPrice(prod);
        const itemBtn = document.createElement("button");
        itemBtn.type = "button";
        itemBtn.title = `Kembalikan ${prod.name}`;
        itemBtn.className = "tray-item-pop relative bg-[#fff7e6] hover:bg-[#ffe9c4] border-2 border-[#c9975b] rounded-xl p-1 h-11 w-11 sm:h-12 sm:w-12 flex items-center justify-center shadow cursor-pointer transition";
        itemBtn.innerHTML = `<img src="${prod.img}" alt="${prod.name}" class="max-h-full max-w-full object-contain item-shadow" />`;
        itemBtn.addEventListener("click", () => removeFromTray(idx));
        el.traySlots.appendChild(itemBtn);
      });
    }

    el.trayTotalPrice.textContent = formatRp(total);
    el.btnServe.disabled = !state.currentCustomer || state.currentCustomer.served || state.tray.length === 0;

    // Highlight Serve button when tray matches current customer order
    if (state.currentCustomer && !state.currentCustomer.served && isTrayMatchingOrder()) {
      el.btnServe.classList.add("ring-2", "ring-[#ffe57f]", "scale-[1.03]");
    } else {
      el.btnServe.classList.remove("ring-2", "ring-[#ffe57f]", "scale-[1.03]");
    }
  }

  function renderCustomer() {
    const c = state.currentCustomer;
    if (!c) {
      el.orderArea.style.opacity = "0";
      el.orderArea.style.pointerEvents = "none";
      el.customerWrapper.classList.remove("customer-enter", "customer-happy", "customer-shake");
      el.customerWrapper.style.opacity = "0";
      el.btnPetCat.classList.add("hidden");
      el.waitingBanner.classList.toggle("hidden", !state.running || state.dayEnded);
      return;
    }

    el.waitingBanner.classList.add("hidden");
    el.orderArea.style.opacity = "1";
    el.orderArea.style.pointerEvents = "auto";
    el.customerWrapper.style.opacity = "1";

    el.custName.textContent = c.template.name;
    el.custRole.textContent = c.template.role;
    el.custDialog.textContent = `"${c.dialog}"`;

    if (el.customerSprite.dataset.charId !== c.template.id) {
      el.customerSprite.src = c.template.img;
      el.customerSprite.dataset.charId = c.template.id;
    }

    el.btnPetCat.classList.toggle("hidden", !c.template.isCat || state.pettedCurrentCat);
    if (c.template.isCat) {
      el.customerWrapper.style.height = "235px";
      el.customerWrapper.style.marginBottom = "128px";
    } else {
      el.customerWrapper.style.height = "";
      el.customerWrapper.style.marginBottom = "";
    }

    // Render requested order chips with real item sprites
    el.orderItemsList.innerHTML = "";
    const counts = {};
    c.order.forEach(pid => { counts[pid] = (counts[pid] || 0) + 1; });

    // Also check how many of each are already on tray
    const trayCounts = {};
    state.tray.forEach(pid => { trayCounts[pid] = (trayCounts[pid] || 0) + 1; });

    Object.entries(counts).forEach(([pid, need]) => {
      const prod = PRODUCTS.find(p => p.id === pid);
      if (!prod) return;
      const have = trayCounts[pid] || 0;
      const done = have >= need;

      const chip = document.createElement("div");
      chip.className = `flex items-center gap-1.5 px-2.5 py-1 rounded-xl border-2 transition ${
        done
          ? "bg-[#def7e5] border-[#3c8c5c] text-[#1e5c35]"
          : "bg-[#fff8ec] border-[#d4ae78] text-[#4a2610]"
      }`;
      chip.innerHTML = `
        <img src="${prod.img}" alt="${prod.name}" class="h-7 w-7 object-contain item-shadow" />
        <span class="text-xs font-black">${need}x ${prod.name}</span>
        ${done ? '<span class="text-xs">✓</span>' : ""}
      `;
      el.orderItemsList.appendChild(chip);
    });

    updatePatienceUI();
  }

  function updatePatienceUI() {
    const c = state.currentCustomer;
    if (!c) return;
    const pct = Math.max(0, Math.min(100, (c.patienceLeft / c.patienceMax) * 100));
    el.patienceBar.style.width = pct + "%";
    let moodAsset = ASSETS.ui.moodHappy;
    if (pct > 55) {
      el.patienceBar.style.backgroundColor = "#45a05a";
      moodAsset = ASSETS.ui.moodHappy;
    } else if (pct > 25) {
      el.patienceBar.style.backgroundColor = "#e59f24";
      moodAsset = ASSETS.ui.moodNeutral;
    } else {
      el.patienceBar.style.backgroundColor = "#c94c38";
      moodAsset = ASSETS.ui.moodAngry;
    }
    el.custMoodIcon.innerHTML = `<img src="${moodAsset}" alt="" class="w-5 h-5 ui-icon inline-block" />`;
  }

  function ensureQueueStage() {
    if (el.customerWrapper) el.customerWrapper.style.zIndex = "10";
    if (el.queueStage) {
      el.queueStage.style.zIndex = "0";
      return true;
    }
    const slot = document.getElementById("customer-slot");
    if (!slot) return false;
    const existing = document.getElementById("queue-stage");
    if (existing) {
      existing.style.zIndex = "0";
      el.queueStage = existing;
      return true;
    }
    const stageDiv = document.createElement("div");
    stageDiv.id = "queue-stage";
    stageDiv.className = "absolute inset-0 z-0 pointer-events-none";
    stageDiv.style.zIndex = "0";
    slot.insertBefore(stageDiv, slot.firstChild);
    el.queueStage = stageDiv;
    return true;
  }

  function renderQueue() {
    if (!ensureQueueStage()) return;
    const legacyPanel = document.getElementById("queue-panel");
    if (legacyPanel) legacyPanel.classList.add("hidden");

    const q = state.customerQueue;
    if (!state.running || state.dayEnded || q.length === 0) {
      el.queueStage.innerHTML = "";
      return;
    }

    // Balanced silhouette slots standing behind the wooden counter (right & left)
    const slotPresets = [
      {
        offsetX: 210,
        humanH: 290,
        catH: 185,
        bottom: 108,
        catBottom: 132,
        filter: "brightness(0.32) contrast(1.1) sepia(0.22) drop-shadow(0 6px 8px rgba(24,12,4,0.45))",
        opacity: 0.86,
        zIndex: 2
      },
      {
        offsetX: -215,
        humanH: 275,
        catH: 175,
        bottom: 112,
        catBottom: 134,
        filter: "brightness(0.26) contrast(1.1) sepia(0.22) drop-shadow(0 5px 7px rgba(24,12,4,0.4))",
        opacity: 0.78,
        zIndex: 1
      }
    ];

    // 1) Remove ONLY silhouettes that are no longer in the queue (preserves existing DOM & CSS animations!)
    const activeUids = new Set(q.map(c => String(c.uid)));
    Array.from(el.queueStage.children).forEach(child => {
      if (!activeUids.has(child.dataset.uid)) {
        child.remove();
      }
    });

    // 2) Add ONLY newly arrived queued customers without touching existing ones
    q.forEach((cust, idx) => {
      const uidStr = String(cust.uid);
      if (el.queueStage.querySelector(`[data-uid="${uidStr}"]`)) return;

      const slotIdx = typeof cust.queueSlot === "number" ? cust.queueSlot : idx;
      const p = slotPresets[slotIdx] || slotPresets[0];
      const h = cust.template.isCat ? p.catH : p.humanH;
      const btm = cust.template.isCat ? p.catBottom : p.bottom;

      const wrap = document.createElement("div");
      wrap.dataset.uid = uidStr;
      wrap.className = "absolute pointer-events-none";
      wrap.style.left = `calc(50% + ${p.offsetX}px)`;
      wrap.style.transform = "translateX(-50%)";
      wrap.style.bottom = `${btm}px`;
      wrap.style.zIndex = String(p.zIndex);

      wrap.innerHTML = `
        <div class="customer-enter flex flex-col items-center justify-end" style="height: ${h}px;">
          <img src="${cust.template.img}" alt="${cust.template.name}"
               class="h-full w-auto object-contain customer-idle"
               style="filter: ${p.filter}; opacity: ${p.opacity}; animation-delay: ${slotIdx * 0.6}s;" />
        </div>
      `;
      el.queueStage.appendChild(wrap);
    });
  }

  function updateQueuePatienceUI() {
    // Patience bar hidden on silhouettes for a clean visual
  }

  // ============================================================
  // 7. GAMEPLAY LOGIC
  // ============================================================
  function createCustomerData(forcedId = null) {
    let tpl = null;
    if (forcedId) {
      tpl = CUSTOMERS.find(c => c.id === forcedId) || null;
    }
    if (!tpl) {
      // Weighted selection (Oyen appears more often with catbowl upgrade)
      const pool = [];
      CUSTOMERS.forEach(c => {
        const weight = c.isCat ? [1, 2, 3, 4][getUpgradeLevel("catbowl")] : 4;
        for (let i = 0; i < weight; i++) pool.push(c);
      });
      tpl = pool[Math.floor(Math.random() * pool.length)];
    }

    // Order size scales gently with day (1-2 on Day 1, up to 3 on Day 2+)
    const maxItems = tpl.isCat ? 1 : (state.day === 1 ? 2 : 3);
    const count = tpl.isCat ? 1 : (1 + Math.floor(Math.random() * maxItems));

    // Prefer in-stock items most of the time so gameplay stays cozy & fair
    const inStock = PRODUCTS.filter(p => (state.stock[p.id] || 0) > 0).map(p => p.id);
    const preferredInStock = tpl.prefs.filter(id => inStock.includes(id));

    const order = [];
    for (let i = 0; i < count; i++) {
      const evFav = (getCurrentDayEvent().favItems || []).filter(id => inStock.includes(id));
      let pickPool = preferredInStock.length > 0 ? preferredInStock : tpl.prefs;
      if (evFav.length > 0 && Math.random() < 0.4) {
        pickPool = evFav;
      } else if (Math.random() < 0.25 && inStock.length > 0) {
        pickPool = inStock;
      }
      const pid = pickPool[Math.floor(Math.random() * pickPool.length)];
      order.push(pid);
    }

    const patienceBonus = [1.0, 1.15, 1.3, 1.5][getUpgradeLevel("lamp")];
    const pMax = tpl.patience * patienceBonus;
    const dialog = tpl.greetings[Math.floor(Math.random() * tpl.greetings.length)];

    return {
      uid: ++customerUidCounter,
      template: tpl,
      order,
      dialog,
      patienceMax: pMax,
      patienceLeft: pMax,
      served: false
    };
  }

  function setActiveCustomer(cust) {
    state.currentCustomer = cust;
    state.pettedCurrentCat = false;

    el.customerWrapper.classList.remove("customer-enter", "customer-happy", "customer-shake");
    void el.customerWrapper.offsetWidth;
    el.customerWrapper.classList.add("customer-enter");

    if (cust.template.isCat) AudioEngine.sfxMeow();
    renderCustomer();
    renderTray();
    renderQueue();
  }

  function spawnCustomer(forcedId = null) {
    const cust = createCustomerData(forcedId);
    if (forcedId || !state.currentCustomer) {
      setActiveCustomer(cust);
      return;
    }
    if (state.customerQueue.length < MAX_QUEUE_WAIT) {
      const usedSlots = new Set(state.customerQueue.map(c => c.queueSlot));
      cust.queueSlot = !usedSlots.has(0) ? 0 : 1;
      cust._enteredQueue = false;
      state.customerQueue.push(cust);
      AudioEngine.playTone(620, 0.07, "sine", 0.05);
      renderQueue();
      return;
    }
    // Queue is full (1 active + 2 waiting)
    state.dayStats.missed++;
    showToast(`${cust.template.name} lewat dulu karena antrean penuh~`, "warn");
  }

  function advanceQueue() {
    if (state.customerQueue.length > 0) {
      const nextCust = state.customerQueue.shift();
      setActiveCustomer(nextCust);
      return;
    }
    state.currentCustomer = null;
    state.customerQueue = [];
    renderCustomer();
    renderTray();
    renderQueue();
    if (state.clockMinutes >= 21 * 60) {
      finishDay();
    }
  }

  function addToTray(prodId) {
    if (!state.running || state.paused || state.dayEnded) return;
    if (!state.currentCustomer || state.currentCustomer.served) {
      showToast("Tunggu pelanggan datang dulu ya~", "warm");
      return;
    }
    if ((state.stock[prodId] || 0) <= 0) {
      showToast("Stok habis! Klik Kulakan untuk isi ulang.", "warn");
      AudioEngine.sfxWrong();
      return;
    }
    if (state.tray.length >= 4) {
      showToast("Nampan penuh! Klik barang di nampan untuk kembalikan.", "warm");
      return;
    }

    state.stock[prodId]--;
    state.tray.push(prodId);
    AudioEngine.sfxPick();
    renderShelves();
    renderTray();
    renderCustomer();
    renderHud();
  }

  function removeFromTray(index) {
    if (index < 0 || index >= state.tray.length) return;
    const [pid] = state.tray.splice(index, 1);
    state.stock[pid] = (state.stock[pid] || 0) + 1;
    AudioEngine.sfxRemove();
    renderShelves();
    renderTray();
    renderCustomer();
    renderHud();
  }

  function clearTray() {
    if (state.tray.length === 0) return;
    while (state.tray.length > 0) {
      const pid = state.tray.pop();
      state.stock[pid] = (state.stock[pid] || 0) + 1;
    }
    AudioEngine.sfxRemove();
    renderShelves();
    renderTray();
    renderCustomer();
    renderHud();
  }

  function isTrayMatchingOrder() {
    const c = state.currentCustomer;
    if (!c || state.tray.length !== c.order.length) return false;
    const a = [...state.tray].sort();
    const b = [...c.order].sort();
    return a.every((v, i) => v === b[i]);
  }

  function serveCustomer() {
    const c = state.currentCustomer;
    if (!c || c.served || !state.running || state.paused) return;

    if (!isTrayMatchingOrder()) {
      AudioEngine.sfxWrong();
      el.customerWrapper.classList.remove("customer-shake");
      void el.customerWrapper.offsetWidth;
      el.customerWrapper.classList.add("customer-shake");
      el.custDialog.textContent = c.template.isCat
        ? '"Meong? (Oyen mengendus bingung, sepertinya bukan itu yang dia mau)"'
        : '"Eh, kayaknya pesananku kurang pas deh, cek lagi ya!"';
      return;
    }

    c.served = true;

    // Calculate Earnings + Fast Tip + Upgrades
    let baseTotal = 0;
    c.order.forEach(pid => {
      const prod = PRODUCTS.find(p => p.id === pid);
      if (prod) baseTotal += getSellPrice(prod);
    });

    const speedRatio = c.patienceLeft / c.patienceMax;
    let tip = speedRatio > 0.55 ? 1000 : (speedRatio > 0.3 ? 500 : 0);
    tip += [0, 300, 700, 1200][getUpgradeLevel("shelf")];
    tip += getCurrentDayEvent().tipBonus || 0;
    if (c.template.isCat) {
      tip += [1500, 2250, 3750, 6000][getUpgradeLevel("catbowl")];
    }

    const earned = baseTotal + tip;
    state.money += earned;
    state.dayStats.served++;
    state.dayStats.revenue += earned;
    state.tray = [];

    // Happy feedback
    if (c.template.isCat) {
      AudioEngine.sfxMeow();
    }
    AudioEngine.sfxCash();

    el.customerWrapper.classList.remove("customer-happy");
    void el.customerWrapper.offsetWidth;
    el.customerWrapper.classList.add("customer-happy");

    const thanks = c.template.thanks[Math.floor(Math.random() * c.template.thanks.length)];
    el.custDialog.textContent = `"${thanks}"`;
    spawnFloatingText(`+${formatRp(earned)}`, "#a6ffbe", 50, 42);
    if (tip > 0) {
      setTimeout(() => {
        spawnFloatingText(
          c.template.isCat ? `Hoki Oyen +${formatRp(tip)}` : `Tip +${formatRp(tip)}`,
          "#ffe57f",
          54,
          34,
          c.template.isCat ? ASSETS.ui.star : ASSETS.ui.heart
        );
      }, 180);
    }

    renderHud();
    renderTray();
    saveProgress();

    // Let the happy message show briefly before customer leaves
    const leavingRef = c;
    setTimeout(() => {
      if (state.currentCustomer === leavingRef) {
        advanceQueue();
      }
    }, 850);
  }

  function petCat() {
    const c = state.currentCustomer;
    if (!c || c.served || !c.template.isCat || state.pettedCurrentCat) return;
    state.pettedCurrentCat = true;
    c.patienceLeft = c.patienceMax;
    const bonus = [1000, 1500, 2500, 4000][getUpgradeLevel("catbowl")];
    state.money += bonus;
    state.dayStats.revenue += bonus;
    AudioEngine.sfxMeow();
    el.btnPetCat.classList.add("hidden");
    el.customerWrapper.classList.remove("customer-happy");
    void el.customerWrapper.offsetWidth;
    el.customerWrapper.classList.add("customer-happy");
    spawnFloatingText(`Prrr~ +${formatRp(bonus)}`, "#ffd88a", 50, 38, ASSETS.ui.paw);
    renderHud();
    updatePatienceUI();
  }

  // ============================================================
  // 8. SHOP (KULAKAN & UPGRADES)
  // ============================================================
  function openShop(tab = "restock") {
    el.modalShop.classList.remove("hidden");
    switchShopTab(tab);
    renderShop();
  }

  function closeShop() {
    el.modalShop.classList.add("hidden");
  }

  function switchShopTab(tab) {
    const isRestock = tab === "restock";
    el.panelRestock.classList.toggle("hidden", !isRestock);
    el.panelUpgrades.classList.toggle("hidden", isRestock);

    if (isRestock) {
      el.tabRestock.className = "px-4 py-2 text-xs sm:text-sm font-black rounded-t-xl border-t-2 border-x-2 border-[#8c5832] bg-[#fffaf0] text-[#4a2610] -mb-[2px]";
      el.tabUpgrades.className = "px-4 py-2 text-xs sm:text-sm font-extrabold rounded-t-xl text-[#7b4b2a] hover:text-[#4a2610]";
    } else {
      el.tabUpgrades.className = "px-4 py-2 text-xs sm:text-sm font-black rounded-t-xl border-t-2 border-x-2 border-[#8c5832] bg-[#fffaf0] text-[#4a2610] -mb-[2px]";
      el.tabRestock.className = "px-4 py-2 text-xs sm:text-sm font-extrabold rounded-t-xl text-[#7b4b2a] hover:text-[#4a2610]";
    }
  }

  function renderShop() {
    el.shopMoneyDisplay.textContent = formatRp(state.money);
    const maxS = getMaxStock();

    // Restock cards
    el.shopRestockList.innerHTML = "";
    PRODUCTS.forEach(prod => {
      const cur = state.stock[prod.id] || 0;
      const missing = Math.max(0, maxS - cur);
      const unitCost = getRestockCost(prod);
      const packQty = Math.min(3, missing);
      const packCost = packQty * unitCost;

      const card = document.createElement("div");
      card.className = "bg-[#fffaf0] border-2 border-[#d4ae78] rounded-2xl p-2.5 flex items-center justify-between gap-2";
      card.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${prod.img}" alt="${prod.name}" class="h-11 w-11 object-contain item-shadow shrink-0" />
          <div class="min-w-0 leading-tight">
            <div class="text-xs sm:text-sm font-black text-[#4a2610] truncate">${prod.name}</div>
            <div class="text-[11px] font-bold text-[#7c4d2b]">Stok: <b>${cur}/${maxS}</b></div>
            <div class="text-[10px] font-bold text-[#2e7348]">Kulak: ${formatRp(unitCost)}/pcs${unitCost < prod.cost ? ` <span class="text-[#c94c38]">(-${[0,10,20,30][getUpgradeLevel("supplier")]}%)</span>` : ""}</div>
          </div>
        </div>
        <button type="button" ${missing === 0 || state.money < packCost ? "disabled" : ""}
          class="shrink-0 bg-[#3c8c5c] hover:bg-[#46a16a] disabled:opacity-45 disabled:cursor-not-allowed text-white font-black text-xs px-3 py-1.5 rounded-xl border border-[#1e4d31] transition">
          ${missing === 0 ? "Penuh" : `+${packQty} (${formatRp(packCost)})`}
        </button>
      `;

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        if (packQty <= 0 || state.money < packCost) return;
        state.money -= packCost;
        state.dayStats.cost += packCost;
        state.stock[prod.id] = cur + packQty;
        AudioEngine.sfxPick();
        saveProgress();
        renderHud();
        renderShelves();
        renderShop();
      });

      el.shopRestockList.appendChild(card);
    });

    // Restock All button label
    let totalMissingCost = 0;
    PRODUCTS.forEach(p => {
      const miss = Math.max(0, maxS - (state.stock[p.id] || 0));
      totalMissingCost += miss * getRestockCost(p);
    });
    el.btnRestockAll.textContent = totalMissingCost > 0
      ? `Restok Semua (${formatRp(totalMissingCost)})`
      : "Semua Rak Penuh";
    el.btnRestockAll.disabled = totalMissingCost === 0 || state.money < totalMissingCost;

    // Upgrade cards (Leveled Lv. 1 -> 3)
    el.shopUpgradeList.innerHTML = "";
    const rankBanner = document.createElement("div");
    const totalLv = Object.keys(state.upgrades).reduce((s, k) => s + getUpgradeLevel(k), 0);
    const maxTotalLv = UPGRADES.reduce((s, u) => s + u.levels.length, 0);
    rankBanner.className = "sm:col-span-2 bg-[#fff5e2] border border-[#dec194] rounded-xl px-3 py-2 flex items-center justify-between text-xs font-extrabold text-[#4a2610]";
    rankBanner.innerHTML = `<span>Status: <b class="text-[#2e7348]">${getWarungRank()}</b></span><span class="bg-[#f1d5a5] text-[#6b3a17] px-2.5 py-0.5 rounded-full font-black">Upgrade ${totalLv}/${maxTotalLv}</span>`;
    el.shopUpgradeList.appendChild(rankBanner);

    UPGRADES.forEach(u => {
      const lv = getUpgradeLevel(u.id);
      const maxLv = u.levels.length;
      const isMax = lv >= maxLv;
      const locked = state.day < (u.unlockDay || 1) && lv === 0;
      const displayInfo = isMax ? u.levels[maxLv - 1] : u.levels[lv];
      const canBuy = !isMax && !locked && state.money >= displayInfo.price;

      const pips = Array.from({ length: maxLv }, (_, i) =>
        `<span class="inline-block w-3.5 h-1.5 rounded-full ${i < lv ? "bg-[#3c8c5c]" : "bg-[#dfc397]"}"></span>`
      ).join("");

      const card = document.createElement("div");
      card.className = `rounded-2xl p-3 border-2 flex flex-col justify-between gap-2 ${
        isMax
          ? "bg-[#e7f7ec] border-[#3c8c5c]"
          : locked
            ? "bg-[#f4ead7] border-[#d4ae78] opacity-75"
            : "bg-[#fffaf0] border-[#d4ae78]"
      }`;
      card.innerHTML = `
        <div class="flex items-start gap-2.5">
          <div class="bg-[#f5e1be] p-1.5 rounded-xl border border-[#d4ae78] shrink-0"><img src="${u.iconImg}" alt="" class="w-8 h-8 ui-icon" /></div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[10px] font-black uppercase tracking-wider text-[#8c5832]">${u.category}</span>
              <span class="text-[10px] font-black px-1.5 py-0.5 rounded-full ${isMax ? "bg-[#3c8c5c] text-white" : "bg-[#f1d5a5] text-[#6b3a17]"}">Lv.${lv}/${maxLv}</span>
            </div>
            <div class="text-xs sm:text-sm font-black text-[#4a2610] leading-tight mt-0.5">${displayInfo.name}</div>
            <div class="flex items-center gap-1 mt-1">${pips}</div>
            <p class="text-[11px] font-bold text-[#6e4122] leading-snug mt-1">${displayInfo.desc}</p>
          </div>
        </div>
        <button type="button" ${!canBuy ? "disabled" : ""}
          class="w-full py-1.5 rounded-xl font-black text-xs border transition ${
            isMax
              ? "bg-[#3c8c5c] text-white border-[#1e4d31] opacity-90 cursor-default"
              : locked
                ? "bg-[#d9c3a0] text-[#6e4122] border-[#b59469] cursor-not-allowed"
                : "bg-[#e59f24] hover:bg-[#f0ad34] disabled:opacity-45 disabled:cursor-not-allowed text-[#3a200c] border-[#6b3c0b]"
          }">
          ${isMax ? "✓ Level Maksimal" : locked ? `Terbuka di Hari ${u.unlockDay}` : `Upgrade Lv.${lv + 1} — ${formatRp(displayInfo.price)}`}
        </button>
      `;

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        if (isMax || locked || state.money < displayInfo.price) return;
        state.money -= displayInfo.price;
        state.upgrades[u.id] = lv + 1;
        AudioEngine.sfxUpgrade();
        showToast(`${displayInfo.name} (Lv.${lv + 1}) terpasang!`, "good");
        saveProgress();
        renderHud();
        renderShelves();
        renderShop();
      });

      el.shopUpgradeList.appendChild(card);
    });
  }

  // ============================================================
  // 9. DAY LOOP & RECAP
  // ============================================================
  function startDay(isFresh = false) {
    if (isFresh) {
      state.day = 1;
      state.money = 30000;
      state.stock = { mie: 8, teh: 8, kopi: 8, kerupuk: 8, telur: 6, chiki: 8 };
      state.upgrades = normalizeUpgrades();
      state.weekStats = { totalServed: 0, totalRevenue: 0, starSum: 0, daysCompleted: 0 };
      state.endingShown = false;
    }
    state.clockMinutes = 7 * 60;
    state.running = true;
    state.paused = false;
    state.dayEnded = false;
    state.currentCustomer = null;
    state.customerQueue = [];
    state.tray = [];
    state.arrivalTimer = 1.2;
    state.dayStats = { served: 0, missed: 0, revenue: 0, cost: 0 };

    el.modalStart.classList.add("hidden");
    showScene("warung");
    el.modalPause.classList.add("hidden");

    renderHud();
    renderShelves();
    renderTray();
    renderCustomer();
    renderQueue();

    if (mainInterval) clearInterval(mainInterval);
    lastTick = performance.now();
    mainInterval = setInterval(gameTick, 100);
    const todayEv = getCurrentDayEvent();
    showToast(`☀️ ${todayEv.title} — ${todayEv.desc}`, "good");
    if (getUpgradeLevel("catbowl") >= 3) {
      state.money += 3000;
      state.dayStats.revenue += 3000;
      renderHud();
      setTimeout(() => showToast("🐾 Oyen bawa koin hoki pagi +Rp 3.000!", "good"), 900);
    }
  }

  function finishDay() {
    if (state.dayEnded) return;
    state.dayEnded = true;
    state.paused = true;
    clearTray();
    state.currentCustomer = null;
    state.customerQueue = [];
    renderCustomer();
    renderQueue();

    const totalAttempt = state.dayStats.served + state.dayStats.missed;
    const ratio = totalAttempt > 0 ? state.dayStats.served / totalAttempt : 1;
    const starsCount = Math.max(1, Math.min(5, Math.round(ratio * 5)));

    el.recapTitle.textContent = `Tutup Warung — Hari ${state.day}`;
    el.recapSubtitle.textContent = starsCount >= 4
      ? "Tetangga komplek puas banget sama pelayananmu!"
      : "Lumayan ramai! Besok kita siapkan stok lebih rapi lagi.";
    el.recapServed.textContent = `${state.dayStats.served} orang`;
    el.recapRevenue.textContent = formatRp(state.dayStats.revenue);
    el.recapCost.textContent = `-${formatRp(state.dayStats.cost)}`;
    el.recapMoney.textContent = formatRp(state.money);
    el.recapStars.innerHTML = Array.from({ length: 5 }, (_, i) =>
      `<img src="${ASSETS.ui.star}" alt="" class="inline-block w-5 h-5 ui-icon ${i < starsCount ? "" : "opacity-25 grayscale"}" />`
    ).join("");
    el.recapNextNum.textContent = String(state.day + 1);

    state.weekStats.totalServed += state.dayStats.served;
    state.weekStats.totalRevenue += state.dayStats.revenue;
    state.weekStats.starSum += starsCount;
    state.weekStats.daysCompleted++;

    const reachedWeekEnding = state.day === 7 && !state.endingShown;
    if (reachedWeekEnding) state.endingShown = true;

    state.day++;
    saveProgress();
    showScene("rest");
    if (reachedWeekEnding) {
      showEndingModal();
    } else {
      el.modalRecap.classList.remove("hidden");
    }
  }

  const endingState = {
    key: "cozy",
    step: 0,
    phase: "cutscene" // "cutscene" | "showcase" | "summary"
  };

  function resolveEndingKey() {
    const daysDone = Math.max(1, state.weekStats.daysCompleted);
    const avgStars = state.weekStats.starSum / daysDone;
    const totalLv = Object.keys(state.upgrades).reduce((s, k) => s + getUpgradeLevel(k), 0);
    if (totalLv >= 10 && avgStars >= 4) return "legend";
    if (totalLv >= 5 && avgStars >= 3) return "trusted";
    return "cozy";
  }

  function renderEndingDialogue() {
    const ending = ENDINGS[endingState.key] || ENDINGS.cozy;
    const lines = ending.dialogues || [];
    const line = lines[endingState.step];
    if (!line) {
      showEndingSummary();
      return;
    }

    el.endingSpeakerName.textContent = line.speaker;
    el.endingSpeakerRole.textContent = line.role || "";
    el.endingDialogueStep.textContent = `${endingState.step + 1} / ${lines.length}`;
    el.endingDialogueText.textContent = `"${line.text}"`;
    el.endingDialogueHint.textContent = endingState.step >= lines.length - 1
      ? "Klik atau tekan Spasi untuk nikmati ilustrasi ▸"
      : "Klik atau tekan Spasi untuk lanjut ▸";

    const avatarSrc = ASSETS.chars && ASSETS.chars[line.charId];
    if (avatarSrc) {
      el.endingSpeakerAvatar.src = avatarSrc;
      el.endingSpeakerAvatar.alt = line.speaker;
    }

    el.endingDialogueBox.classList.remove("ending-dialogue-enter");
    void el.endingDialogueBox.offsetWidth;
    el.endingDialogueBox.classList.add("ending-dialogue-enter");

    if (line.charId === "kucing") {
      AudioEngine.sfxMeow();
    }
  }

  function startEndingCutscene() {
    const ending = ENDINGS[endingState.key] || ENDINGS.cozy;
    endingState.step = 0;
    endingState.phase = "cutscene";

    if (el.endingCg) {
      el.endingCg.src = ending.cg || "";
      el.endingCg.classList.remove("ending-cg-pan");
      void el.endingCg.offsetWidth;
      el.endingCg.classList.add("ending-cg-pan");
    }
    if (el.endingCgDim) {
      el.endingCgDim.style.background =
        "linear-gradient(180deg, rgba(28, 14, 5, 0) 0%, rgba(28, 14, 5, 0) 72%, rgba(28, 14, 5, 0.25) 100%)";
      el.endingCgDim.style.backdropFilter = "none";
    }
    el.endingCutsceneBadge.textContent = ending.badge;
    el.endingCutsceneTitle.textContent = ending.title;
    if (el.endingShowcase) el.endingShowcase.classList.add("hidden");
    el.endingSummary.classList.add("hidden");
    el.endingCutscene.classList.remove("hidden");

    renderEndingDialogue();
  }

  function showEndingShowcase() {
    endingState.phase = "showcase";
    el.endingCutscene.classList.add("hidden");
    el.endingSummary.classList.add("hidden");
    if (el.endingShowcase) el.endingShowcase.classList.remove("hidden");
    if (el.endingCgDim) {
      el.endingCgDim.style.background = "transparent";
      el.endingCgDim.style.backdropFilter = "none";
    }
  }

  function showEndingSummary() {
    endingState.phase = "summary";
    el.endingCutscene.classList.add("hidden");
    if (el.endingShowcase) el.endingShowcase.classList.add("hidden");
    el.endingSummary.classList.remove("hidden");
    if (el.endingCgDim) {
      el.endingCgDim.style.background = "rgba(28, 14, 5, 0.28)";
      el.endingCgDim.style.backdropFilter = "blur(2px)";
    }
  }

  function advanceEndingDialogue() {
    if (endingState.phase !== "cutscene") return;
    const ending = ENDINGS[endingState.key] || ENDINGS.cozy;
    const lines = ending.dialogues || [];
    AudioEngine.sfxPick();
    if (endingState.step < lines.length - 1) {
      endingState.step++;
      renderEndingDialogue();
    } else {
      showEndingShowcase();
    }
  }

  function showEndingModal(forcedKey = null) {
    if (!el.modalEnding) {
      el.modalRecap.classList.remove("hidden");
      return;
    }
    const daysDone = Math.max(1, state.weekStats.daysCompleted);
    const avgStars = state.weekStats.daysCompleted > 0 ? state.weekStats.starSum / daysDone : 5.0;
    const key = forcedKey && ENDINGS[forcedKey] ? forcedKey : resolveEndingKey();
    const ending = ENDINGS[key] || ENDINGS.cozy;

    endingState.key = key;
    el.endingBadge.textContent = ending.badge;
    el.endingTitle.textContent = ending.title;
    el.endingStory.textContent = ending.story;
    el.endingServed.textContent = `${state.weekStats.totalServed} orang`;
    el.endingRevenue.textContent = formatRp(state.weekStats.totalRevenue);
    el.endingStars.textContent = `${avgStars.toFixed(1)} ★`;
    el.endingRank.textContent = getWarungRank();

    el.modalEnding.classList.remove("hidden");
    startEndingCutscene();
    AudioEngine.sfxUpgrade();
  }

  function gameTick() {
    const now = performance.now();
    const dt = Math.min(0.25, (now - lastTick) / 1000);
    lastTick = now;

    if (!state.running || state.paused || state.dayEnded) return;

    // Advance clock smoothly (~7.5 game mins/sec -> calm 10-minute ticks every ~1.35s)
    if (!state.freezeTime) {
      state.clockMinutes += dt * 5.0;
    }
    renderHud();

    // If past 21:00 and counter + queue are empty, close the warung
    if (state.clockMinutes >= 21 * 60 && !state.currentCustomer && state.customerQueue.length === 0) {
      finishDay();
      return;
    }

    // Independent customer arrival timer (creates natural queue when busy, breather when fast)
    if (!state.freezeTime && state.clockMinutes < 20 * 60 + 35) {
      state.arrivalTimer -= dt;
      if (state.arrivalTimer <= 0) {
        spawnCustomer();
        state.arrivalTimer = getNextArrivalInterval();
      }
    }

    // Drain patience gently (30% speed) for queued customers
    if (!state.freezeTime && state.customerQueue.length > 0) {
      let queueChanged = false;
      for (let i = state.customerQueue.length - 1; i >= 0; i--) {
        state.customerQueue[i].patienceLeft -= dt * 0.3;
        if (state.customerQueue[i].patienceLeft <= 0) {
          const leftName = state.customerQueue[i].template.name;
          state.customerQueue.splice(i, 1);
          state.dayStats.missed++;
          AudioEngine.sfxWrong();
          showToast(`${leftName} batal ngantre karena kelamaan~`, "warn");
          queueChanged = true;
        }
      }
      if (queueChanged) {
        renderQueue();
      } else {
        updateQueuePatienceUI();
      }
      if (queueChanged && !state.currentCustomer && state.clockMinutes >= 21 * 60 && state.customerQueue.length === 0) {
        finishDay();
        return;
      }
    }

    if (!state.currentCustomer || state.currentCustomer.served) return;

    // Drain active customer patience (paused when clock is frozen in debug)
    if (!state.freezeTime) {
      state.currentCustomer.patienceLeft -= dt;
    }
    updatePatienceUI();

    if (state.currentCustomer.patienceLeft <= 0) {
      const leftName = state.currentCustomer.template.name;
      state.dayStats.missed++;
      AudioEngine.sfxWrong();
      showToast(`${leftName} pamit duluan karena kelamaan nunggu~`, "warn");
      clearTray();
      advanceQueue();
    }
  }

  // ============================================================
  // 10. EVENT LISTENERS & KEYBOARD SHORTCUTS
  // ============================================================
  const sceneRest = document.getElementById("scene-rest");

  const sceneCtx = {
    el,
    state,
    AudioEngine,
    loadSavedProgress,
    saveProgress,
    normalizeUpgrades,
    startDay,
    transitionScene,
    showScene,
    renderHud,
    renderShelves,
    renderTray,
    renderCustomer,
    sceneRest,
    stopMainLoop: () => {
      if (mainInterval) {
        clearInterval(mainInterval);
        mainInterval = null;
      }
    }
  };

  function showScene(sceneName) {
    el.modalPause.classList.add("hidden");
    el.modalShop.classList.add("hidden");
    el.modalRecap.classList.add("hidden");
    if (el.modalEnding) el.modalEnding.classList.add("hidden");
    el.panelDebug.classList.add("hidden");
    if (el.fxLayer) el.fxLayer.innerHTML = "";
    if (sceneName === "home") {
      state.customerQueue = [];
      renderQueue();
    }

    const scene = window.WarungScenes && window.WarungScenes[sceneName];
    if (scene && typeof scene.enter === "function") {
      scene.enter(sceneCtx);
    }
  }

  function transitionScene(callback) {
    const overlay = document.getElementById("scene-transition");
    if (!overlay) {
      callback();
      return;
    }
    overlay.classList.remove("opacity-0");
    overlay.classList.add("opacity-100");
    setTimeout(() => {
      callback();
      setTimeout(() => {
        overlay.classList.remove("opacity-100");
        overlay.classList.add("opacity-0");
      }, 60);
    }, 280);
  }

  if (window.WarungScenes) {
    if (window.WarungScenes.home) window.WarungScenes.home.init(sceneCtx);
    if (window.WarungScenes.rest) window.WarungScenes.rest.init(sceneCtx);
  }

  el.btnServe.addEventListener("click", serveCustomer);
  el.btnClearTray.addEventListener("click", clearTray);
  el.btnPetCat.addEventListener("click", petCat);

  el.btnShop.addEventListener("click", () => openShop("restock"));
  el.btnCloseShop.addEventListener("click", closeShop);
  el.tabRestock.addEventListener("click", () => switchShopTab("restock"));
  el.tabUpgrades.addEventListener("click", () => switchShopTab("upgrades"));

  el.btnRestockAll.addEventListener("click", () => {
    const maxS = getMaxStock();
    let cost = 0;
    PRODUCTS.forEach(p => {
      cost += Math.max(0, maxS - (state.stock[p.id] || 0)) * getRestockCost(p);
    });
    if (cost <= 0 || state.money < cost) return;
    state.money -= cost;
    state.dayStats.cost += cost;
    PRODUCTS.forEach(p => { state.stock[p.id] = maxS; });
    AudioEngine.sfxCash();
    showToast("Semua rak sudah terisi penuh!", "good");
    saveProgress();
    renderHud();
    renderShelves();
    renderShop();
  });

  el.btnRecapShop.addEventListener("click", () => {
    el.modalRecap.classList.add("hidden");
    openShop("restock");
  });



  el.btnPause.addEventListener("click", () => {
    if (!state.running || state.dayEnded) return;
    state.paused = true;
    el.modalPause.classList.remove("hidden");
  });

  el.btnResume.addEventListener("click", () => {
    el.modalPause.classList.add("hidden");
    state.paused = false;
  });

  function syncAudioUI(muted) {
    el.iconAudioImg.classList.toggle("audio-muted-img", muted);
    el.btnAudio.title = muted ? "Audio Dimatikan (Klik untuk Nyalakan)" : "Suara & Musik Aktif";
    if (el.settingVolume && el.settingVolumeLabel) {
      const pct = muted ? 0 : Math.round(AudioEngine.volume * 100);
      el.settingVolume.value = String(pct);
      el.settingVolumeLabel.textContent = `${pct}%`;
    }
    if (el.btnSettingMute) {
      el.btnSettingMute.textContent = muted ? "Nyalakan" : "Senyapkan";
      el.btnSettingMute.classList.toggle("bg-[#c94c38]", muted);
      el.btnSettingMute.classList.toggle("hover:bg-[#d85a46]", muted);
      el.btnSettingMute.classList.toggle("bg-[#7b4b2a]", !muted);
      el.btnSettingMute.classList.toggle("hover:bg-[#8d5833]", !muted);
    }
  }

  el.btnAudio.addEventListener("click", () => {
    syncAudioUI(AudioEngine.toggle());
  });

  function syncFullscreenUI() {
    if (!el.btnToggleFullscreen) return;
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    el.btnToggleFullscreen.textContent = isFs ? "Nonaktifkan" : "Aktifkan";
    el.btnToggleFullscreen.classList.toggle("bg-[#3c8c5c]", isFs);
    el.btnToggleFullscreen.classList.toggle("text-white", isFs);
    el.btnToggleFullscreen.classList.toggle("border-[#1e4d31]", isFs);
    el.btnToggleFullscreen.classList.toggle("bg-[#e59f24]", !isFs);
    el.btnToggleFullscreen.classList.toggle("text-[#3a200c]", !isFs);
    el.btnToggleFullscreen.classList.toggle("border-[#6b3c0b]", !isFs);
  }

  el.btnSettings.addEventListener("click", () => {
    AudioEngine.sfxPick();
    syncAudioUI(AudioEngine.muted);
    syncFullscreenUI();
    el.modalSettings.classList.remove("hidden");
  });

  el.btnCloseSettings.addEventListener("click", () => {
    AudioEngine.sfxPick();
    el.modalSettings.classList.add("hidden");
  });

  el.settingVolume.addEventListener("input", () => {
    const val = Number(el.settingVolume.value) / 100;
    AudioEngine.setVolume(val);
    syncAudioUI(AudioEngine.muted);
  });

  el.btnSettingMute.addEventListener("click", () => {
    const muted = AudioEngine.toggle();
    if (!muted) AudioEngine.sfxPick();
    syncAudioUI(muted);
  });

  el.btnToggleFullscreen.addEventListener("click", () => {
    AudioEngine.sfxPick();
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (!isFs) {
      const req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (req) req.call(document.documentElement).catch(() => {});
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document).catch(() => {});
    }
  });

  document.addEventListener("fullscreenchange", syncFullscreenUI);
  document.addEventListener("webkitfullscreenchange", syncFullscreenUI);

  el.btnOpenHowTo.addEventListener("click", () => {
    AudioEngine.sfxPick();
    el.modalSettings.classList.add("hidden");
    el.modalHowTo.classList.remove("hidden");
  });

  el.btnCloseHowTo.addEventListener("click", () => {
    el.modalHowTo.classList.add("hidden");
  });

  el.btnHowToPlayNow.addEventListener("click", () => {
    el.modalHowTo.classList.add("hidden");
  });



  el.btnDebug.addEventListener("click", () => {
    el.panelDebug.classList.toggle("hidden");
  });

  el.btnCloseDebug.addEventListener("click", () => {
    el.panelDebug.classList.add("hidden");
  });

  el.dbgTimeMorning.addEventListener("click", () => {
    state.skyMode = "auto";
    state.clockMinutes = 8 * 60;
    renderHud();
    showToast("Debug: Pagi (08:00)", "warm");
  });

  el.dbgTimeSunset.addEventListener("click", () => {
    state.skyMode = "auto";
    state.clockMinutes = 17 * 60;
    renderHud();
    showToast("Debug: Sore Senja (17:00)", "warm");
  });

  el.dbgTimeNight.addEventListener("click", () => {
    state.skyMode = "night";
    state.clockMinutes = 19 * 60;
    renderHud();
    showToast("Debug: Malam (19:00)", "warm");
  });

  el.dbgTimeAuto.addEventListener("click", () => {
    state.skyMode = "auto";
    renderHud();
    showToast("Debug: Latar mengikuti jam otomatis", "warm");
  });

  el.dbgFreezeTime.addEventListener("click", () => {
    state.freezeTime = !state.freezeTime;
    el.dbgFreezeTime.textContent = state.freezeTime ? "▶️ Jalankan Jam" : "⏱️ Bekukan Jam";
    showToast(state.freezeTime ? "Debug: Jam & kesabaran dibekukan" : "Debug: Jam berjalan normal", "warm");
  });

  el.dbgEndDay.addEventListener("click", () => {
    if (!state.running) startDay(false);
    el.panelDebug.classList.add("hidden");
    finishDay();
  });

  function debugSpawn(charId) {
    if (!state.running) startDay(false);
    clearTray();
    spawnCustomer(charId);
    showToast(`Debug: Spawn ${state.currentCustomer.template.name}`, "good");
  }

  el.dbgSpawnIbu.addEventListener("click", () => debugSpawn("ibu"));
  el.dbgSpawnBocil.addEventListener("click", () => debugSpawn("bocil"));
  el.dbgSpawnOjol.addEventListener("click", () => debugSpawn("ojol"));
  el.dbgSpawnKucing.addEventListener("click", () => debugSpawn("kucing"));
  el.dbgSpawnPakrt?.addEventListener("click", () => debugSpawn("pakrt"));
  el.dbgSpawnKost?.addEventListener("click", () => debugSpawn("kost"));

  el.dbgAddMoney.addEventListener("click", () => {
    state.money += 50000;
    AudioEngine.sfxCash();
    saveProgress();
    renderHud();
    if (!el.modalShop.classList.contains("hidden")) renderShop();
    showToast("Debug: +Rp 50.000 ditambahkan", "good");
  });

  el.dbgFillStock.addEventListener("click", () => {
    const maxS = getMaxStock();
    PRODUCTS.forEach(p => { state.stock[p.id] = maxS; });
    AudioEngine.sfxPick();
    saveProgress();
    renderHud();
    renderShelves();
    if (!el.modalShop.classList.contains("hidden")) renderShop();
    showToast("Debug: Semua stok rak penuh!", "good");
  });

  el.dbgUnlockAll.addEventListener("click", () => {
    UPGRADES.forEach(u => { state.upgrades[u.id] = u.levels.length; });
    AudioEngine.sfxUpgrade();
    saveProgress();
    renderHud();
    renderShelves();
    if (!el.modalShop.classList.contains("hidden")) renderShop();
    showToast("Debug: Semua upgrade aktif!", "good");
  });

  function debugTriggerEnding(key) {
    el.panelDebug.classList.add("hidden");
    state.paused = true;
    showEndingModal(key);
  }

  el.dbgEndingLegend?.addEventListener("click", () => debugTriggerEnding("legend"));
  el.dbgEndingTrusted?.addEventListener("click", () => debugTriggerEnding("trusted"));
  el.dbgEndingCozy?.addEventListener("click", () => debugTriggerEnding("cozy"));

  el.endingCutscene?.addEventListener("click", (e) => {
    if (e.target.closest("#btn-ending-skip")) return;
    advanceEndingDialogue();
  });

  el.endingShowcase?.addEventListener("click", () => {
    AudioEngine.sfxPick();
    showEndingSummary();
  });

  el.btnEndingSkip?.addEventListener("click", (e) => {
    e.stopPropagation();
    AudioEngine.sfxPick();
    showEndingSummary();
  });

  el.btnEndingReplay?.addEventListener("click", () => {
    AudioEngine.sfxPick();
    startEndingCutscene();
  });

  el.btnEndingHome?.addEventListener("click", () => {
    AudioEngine.sfxPick();
    el.modalEnding.classList.add("hidden");
    saveProgress();
    transitionScene(() => showScene("home"));
  });

  el.btnEndingEndless?.addEventListener("click", () => {
    AudioEngine.sfxPick();
    el.modalEnding.classList.add("hidden");
    if (state.day <= 7) state.day = 8;
    state.endingShown = true;
    saveProgress();
    transitionScene(() => startDay(false));
  });

  window.addEventListener("keydown", (e) => {
    if (el.modalEnding && !el.modalEnding.classList.contains("hidden")) {
      if (endingState.phase === "cutscene") {
        if (e.code === "Space" || e.key === "Enter") {
          e.preventDefault();
          advanceEndingDialogue();
        } else if (e.key === "Escape") {
          AudioEngine.sfxPick();
          showEndingSummary();
        }
      } else if (endingState.phase === "showcase") {
        if (e.code === "Space" || e.key === "Enter" || e.key === "Escape") {
          e.preventDefault();
          AudioEngine.sfxPick();
          showEndingSummary();
        }
      }
      return;
    }
    if (!el.modalShop.classList.contains("hidden")) {
      if (e.key === "Escape") closeShop();
      return;
    }
    if (!state.running || state.paused || state.dayEnded) return;
    if (e.key >= "1" && e.key <= "6") {
      const prod = PRODUCTS[Number(e.key) - 1];
      if (prod) addToTray(prod.id);
    } else if (e.code === "Space") {
      e.preventDefault();
      serveCustomer();
    } else if (e.key === "Escape") {
      clearTray();
    }
  });

  // ============================================================
  // 11. BOOTSTRAP ON LOAD
  // ============================================================
  const gameFrame = document.getElementById("game-frame");
  function resizeGameFrame() {
    if (!gameFrame) return;
    const isTouchLandscape =
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth > window.innerHeight;

    if (isTouchLandscape) {
      const scale = window.innerHeight / 720;
      const frameW = Math.max(1280, Math.ceil(window.innerWidth / scale));
      gameFrame.style.width = `${frameW}px`;
      gameFrame.style.height = "720px";
      gameFrame.style.borderRadius = "0";
      gameFrame.style.borderWidth = "0";
      gameFrame.style.transform = `scale(${scale})`;
      return;
    }

    gameFrame.style.width = "";
    gameFrame.style.height = "";
    gameFrame.style.borderRadius = "";
    gameFrame.style.borderWidth = "";
    const pad = 12;
    const availW = Math.max(320, window.innerWidth - pad);
    const availH = Math.max(180, window.innerHeight - pad);
    const scale = Math.min(availW / 1280, availH / 720);
    gameFrame.style.transform = `scale(${scale})`;
  }
  window.addEventListener("resize", resizeGameFrame);

  window.addEventListener("load", () => {
    resizeGameFrame();
    document.querySelectorAll("[data-asset]").forEach(img => {
      const parts = img.getAttribute("data-asset").split(".");
      let val = ASSETS;
      for (const p of parts) val = val && val[p];
      if (val) img.src = val;
    });
    const saved = loadSavedProgress();
    if (saved && saved.day && saved.day > 1) {
      el.savedDayNum.textContent = String(saved.day);
      el.btnContinueGame.classList.remove("hidden");
    }
    renderHud();
    renderShelves();
    renderTray();
  });
})();